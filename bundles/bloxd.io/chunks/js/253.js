export const id = 253;
export const ids = [253];
export const modules = {
  37375: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      h: () => Es,
      k: () => cs
    });
    var us = Gs(67);
    const ns = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ss) {
        var ws;
        return null !== (ws = this.inFlight.get(ss)) && void 0 !== ws ? ws : 0
      }
      setInFlight(ss, ws) {
        this.getInFlight(ss) !== ws && (this.inFlight.set(ss, ws), this.notify())
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      getLanding(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.landings.get(ss)) || void 0 === Gs ? void 0 : Gs.at(-1)) && void 0 !== ws ? ws : null
      }
      hasLanding(ss, ws) {
        var Gs, us;
        return null !== (Gs = null === (us = this.landings.get(ss)) || void 0 === us ? void 0 : us.includes(ws)) && void 0 !== Gs && Gs
      }
      addLanding(ss, ws) {
        var Gs;
        const us = null !== (Gs = this.landings.get(ss)) && void 0 !== Gs ? Gs : [];
        return this.landings.set(ss, [...us, ws]), this.notify(), () => {
          this.landings.set(ss, this.landings.get(ss).filter((ss => ss !== ws))), this.notify()
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    };

    function cs(ss, ws) {
      const [Gs, cs] = (0, us.useState)((() => ns.getInFlight(ss)));
      return (0, us.useLayoutEffect)((() => {
        const ws = () => {
          cs(ns.getInFlight(ss))
        };
        return ws(), ns.subscribe(ws)
      }), [ss]), Math.max(0, ws - Gs)
    }

    function Es(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, us.useLayoutEffect)((() => {
        if (Gs) return ns.addLanding(ss, ws.current)
      }), [ss, ws, Gs])
    }
  },
  43644: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(43646);
    async function ns() {
      const {
        averageColors: ss
      } = await Gs.e(268).then((() => Gs(37562)));
      return new us.b(ss)
    }
  },
  43612: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(40696),
      ns = Gs(1389),
      cs = Gs(1436),
      Es = Gs(42474),
      Ks = Gs(42540);
    class bs {
      constructor(ss, ws) {
        var Gs;
        this.classes = ss, this.distanceKey = ws, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.SP = !1, this.ZC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZC), null === (Gs = window.visualViewport) || void 0 === Gs || Gs.addEventListener("resize", this.ZC)
      }
      bindMarker(ss) {
        const ws = this.refs.get(ss);
        if (ws) return ws;
        const Gs = ws => {
          var us;
          null === (us = this.markers.get(ss)) || void 0 === us || us.stopObserving(), this.markers.delete(ss), ws && !this.SP ? (this.markers.set(ss, this.mount(ws)), this.refs.set(ss, Gs)) : this.refs.delete(ss)
        };
        return this.refs.set(ss, Gs), Gs
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ss) {
        this.render = ss
      }
      update(ss, ws, Gs, us, ns) {
        const cs = this.markers.get(ss);
        cs && (cs.target ??= [0, 0, 0], cs.target[0] = ws, cs.target[1] = Gs, cs.target[2] = us, this.place(cs), this.Ew(cs, ns && Math.hypot(ws - ns[0], Gs - ns[1], us - ns[2])))
      }
      toggleClass(ss, ws, Gs) {
        var us;
        null === (us = this.markers.get(ss)) || void 0 === us || us.root.classList.toggle(ws, Gs)
      }
      dispose() {
        var ss;
        this.SP = !0, window.removeEventListener("resize", this.ZC), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.ZC);
        for (const ws of this.markers.values()) ws.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ss) {
        const {
          render: ws,
          viewport: Gs
        } = this;
        if (!ws || !ss.target) return;
        const us = (50 - ws.screenBandPct.y) / 100 * Gs.height,
          ns = {
            x: ss.halfSize.width + 8,
            top: ss.halfSize.height + 8,
            bottom: ss.halfSize.height + ss.labelsBelow + us
          },
          cs = ws.projectWorldPosToViewport(ss.target),
          bs = null !== cs && void 0 !== cs ? cs : ws.projectWorldPosToScreenPos(ss.target),
          os = (0, Ks.d)({
            x: bs.x,
            y: bs.y,
            text: cs
          }, ns, Gs);
        (0, Es.c)(ss.root, Math.round(100 * os.x) / 100, Math.round(100 * os.y) / 100)
      }
      Ew(ss, ws) {
        if (null === ws) return void(null !== ss.metres && (ss.metres = null, ss.oU.textContent = ""));
        const Gs = Date.now();
        (null === ss.metres || (0, us.c)(ws, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ws), ss.metresShownAt = Gs, ss.oU.textContent = (0, ns.z)(cs.f.get().getCurrentLanguageCode(), this.distanceKey, {
          oU: String(ss.metres)
        }))
      }
      mount(ss) {
        const ws = {
            root: ss,
            oU: ss.querySelector(`.${this.classes.oU}`),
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
          Gs = ss.querySelector(`.${this.classes.labels}`),
          us = new ResizeObserver((() => {
            ws.halfSize = {
              width: Math.max(ss.offsetWidth, Gs.offsetWidth) / 2,
              height: ss.offsetHeight / 2
            }, ws.labelsBelow = Gs.offsetTop + Gs.offsetHeight - ss.offsetHeight, this.place(ws)
          }));
        return us.observe(ss, {
          box: "border-box"
        }), us.observe(Gs, {
          box: "border-box"
        }), ws.stopObserving = () => {
          us.disconnect()
        }, ws
      }
    }
  },
  43627: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => sJ
    });
    const us = ["market", "demolition", "mining", "woodcutting", "farming"];
    var ns = Gs(67),
      cs = Gs(25),
      Es = Gs(42690),
      Ks = Gs(3932),
      bs = Gs(3925),
      os = Gs(43612),
      Zs = Gs(4507);
    const Us = "greenvilleBackpackView";
    class Ps {
      constructor(ss, ws) {
        this.bo = ss, this.onCentredBurst = ws, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Wo(ss) {
        if ("hide" === ss[0]) this.view = null;
        else if ("show" === ss[0]) {
          var ws, Gs;
          const [, us, ns, cs, Es] = ss;
          this.view = {
            bag: us,
            capacity: ns,
            shardsPerItem: cs,
            pile: Es.flatMap((ss => {
              let [ws, Gs] = ss;
              return Array(Gs).fill(ws)
            })),
            total: Es.reduce(((ss, ws) => {
              let [, Gs] = ws;
              return ss + Gs
            }), 0),
            contents: Es,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (ws = null === (Gs = this.view) || void 0 === Gs ? void 0 : Gs.unload) && void 0 !== ws ? ws : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ss[0]} with no backpack shown`);
          if ("unload" === ss[0]) {
            const ws = this.view.total >= this.view.capacity && !(0, Zs.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ss[1],
                bursting: ws
              }
            }, ws && this.startBurst()
          } else {
            var us, ns;
            const ws = ss[1],
              Gs = this.view.contents.find((ss => {
                let [Gs] = ss;
                return Gs === ws
              })),
              cs = this.view.contents.filter((ss => {
                let [Gs] = ss;
                return Gs !== ws
              })),
              Es = null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== us ? us : 0,
              Ks = null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs[2]) && void 0 !== ns ? ns : 0;
            "shard" === ss[0] ? this.view = {
              ...this.view,
              contents: [...cs, [ws, Es, Ks + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...cs, [ws, Es + 1, 0]],
              pile: [...this.view.pile, ws],
              arrival: {
                item: ws,
                token: ++this.arrivalToken,
                fromShards: Ks > 0
              }
            }
          }
        }
        this.bo(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ss;
          this.burstTimer = null;
          const ws = null === (ss = this.view) || void 0 === ss ? void 0 : ss.unload;
          ws && (this.view = {
            ...this.view,
            unload: {
              ...ws,
              bursting: !1
            }
          }, this.bo(this.view))
        }), 900)
      }
    }
    var xs = Gs(1294),
      qs = Gs.n(xs),
      ks = Gs(40631),
      Qs = Gs(2437),
      Ms = Gs(4772),
      ls = Gs(1730);
    const Cs = Gs.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const ms = Gs.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var gs = Gs(1481);
    const rs = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Cs,
          front: ms
        }
      },
      Ds = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      ys = (0, ns.forwardRef)((function(ss, ws) {
        let {
          bag: Gs,
          contents: us,
          pile: ns,
          capacity: cs,
          full: Es,
          children: Ks
        } = ss;
        const bs = rs[Gs];
        return (0, gs.jsxs)("div", {
          ref: ws,
          className: qs()("GreenvilleBackpackBag", bs.className, {
            Full: Es
          }),
          children: [Ks, (0, gs.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: bs.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Gs && (0, gs.jsx)(zs, {
            contents: us,
            capacity: cs
          }), "basket" === Gs && (0, gs.jsx)(Os, {
            pile: ns
          }), null !== bs.front && (0, gs.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: bs.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Fs() {
      for (const {
          back: ss,
          front: ws
        }
        of Object.values(rs))
        for (const Gs of null === ws ? [ss] : [ss, ws]) {
          const ss = new Image;
          ss.src = Gs, ss.decode().catch((ss => {
            console.error("[greenville] bag art failed to load", Gs, ss)
          }))
        }
    }

    function zs(ss) {
      let {
        contents: ws,
        capacity: Gs
      } = ss;
      const us = [...ws].sort(((ss, ws) => {
        let [Gs] = ss, [us] = ws;
        return Gs.localeCompare(us)
      }));
      let ns = 0;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: us.map((ss => {
          let [ws, us] = ss;
          const cs = Math.min(1 - ns, us / Gs),
            Es = (0, gs.jsx)(Is, {
              item: ws,
              below: ns,
              share: cs
            }, ws);
          return ns += cs, Es
        }))
      })
    }

    function Os(ss) {
      let {
        pile: ws
      } = ss;
      return (0, gs.jsx)(gs.Fragment, {
        children: ws.map(((ss, ws) => {
          const [Gs, us, ns] = Ds[ws];
          return (0, gs.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Gs}%`,
              top: `${us}%`,
              rotate: `${ns}deg`
            },
            children: (0, gs.jsx)(Qs.e, {
              itemName: ss,
              amount: 0
            })
          }, ws)
        }))
      })
    }
    const Is = (0, ns.memo)((function(ss) {
      let {
        item: ws,
        below: Gs,
        share: us
      } = ss;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Gs})`,
          height: `calc(var(--rise) * ${us} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ss, Gs) => (0, gs.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, gs.jsx)(Qs.e, {
            itemName: ws,
            amount: 0
          })
        }, Gs)))
      })
    }));
    var es = Gs(81),
      Bs = Gs(22),
      Hs = Gs(2280),
      Ts = Gs(1389);
    const hs = [{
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

    function Ss(ss, ws) {
      const Gs = ss.getBoundingClientRect(),
        us = ws.left + ws.width / 2 - (Gs.left + Gs.width / 2);
      return ss.animate([{
        transform: `translate(${us}px, ${ws.bottom-Gs.bottom}px) scale(${ws.width/Gs.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function ts(ss) {
      let {
        view: ws,
        bursting: Gs,
        leaving: us,
        bagRef: cs,
        cornerBag: Es,
        leftFrom: Ks
      } = ss;
      const {
        t: bs
      } = (0, Ts.B)(), {
        isTouchScreen: os
      } = (0, Bs.t)(["isTouchScreen"]), Us = (0, ns.useRef)(null), Ps = (0, ns.useRef)(Gs).current;
      return (0, ns.useLayoutEffect)((() => {
        const ss = Us.current,
          ws = Ps || (0, Zs.b)() ? null : Ss(ss, Es.current.getBoundingClientRect());
        return () => {
          Ks.current = ss.getBoundingClientRect(), null === ws || void 0 === ws || ws.cancel()
        }
      }), [Ps, Es, Ks]), (0, ns.useLayoutEffect)((() => {
        if (!Gs || (0, Zs.b)()) return;
        const ss = cs.current.animate(hs, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ss.cancel()
        }
      }), [Gs, cs]), (0, es.createPortal)((0, gs.jsxs)("div", {
        className: qs()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === ws.bag,
          Bursting: Gs,
          Leaving: us
        }),
        role: "status",
        children: [(0, gs.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: bs("basket" === ws.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, gs.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, gs.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, gs.jsx)("div", {
            ref: Us,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, gs.jsx)(ys, {
              ref: cs,
              bag: ws.bag,
              contents: ws.contents,
              pile: ws.pile,
              capacity: ws.capacity,
              full: !Gs
            })
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === ws.bag && bs("greenvilleGame:basketReturnClerk"), "rucksack" === ws.bag && os && bs("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === ws.bag && !os && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)(Hs.c, {
              noaAction: "SpecialAction2"
            }), bs("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Rs = Gs(2309),
      Ws = Gs(43629);
    const Vs = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Ls = 1;

    function ps(ss) {
      let {
        x: ws,
        y: Gs
      } = ss;
      return {
        x: Math.min(Math.max(ws, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Gs, 32), window.innerHeight - 32)
      }
    }

    function vs(ss) {
      let {
        unload: ws,
        from: Gs
      } = ss;
      const us = (0, Ms.e)(),
        [cs, Es] = (0, ns.useState)([]),
        [Ks, bs] = (0, ns.useState)([]),
        os = (0, ns.useRef)(null),
        Us = (0, ns.useRef)(null === ws || void 0 === ws ? void 0 : ws.token);
      (0, ns.useLayoutEffect)((() => {
        if (null !== ws && ws.token !== Us.current && (Us.current = ws.token, !us && !(0, Zs.b)())) {
          const ss = function(ss, ws) {
            const Gs = Math.max(1, Math.min(4, Math.floor(14 / ss.items.length))),
              us = [];
            for (const [cs, Es] of ss.items) {
              const ss = Math.min(Es, Gs);
              for (let ws = 0; ws < ss; ws++) us.push({
                item: cs,
                gain: ws === ss - 1 ? Es : null
              })
            }
            const ns = {
              x: ws.left + ws.width / 2,
              y: ws.top + .55 * ws.height
            };
            return us.map(((ss, Gs) => {
              let {
                item: cs,
                gain: Es
              } = ss;
              const Ks = (240 * (Gs + .5) / us.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                bs = ws.height * (.6 + .35 * Math.random());
              return {
                id: Ls++,
                item: cs,
                order: Gs,
                from: ns,
                burstTo: ps({
                  x: ns.x + Math.cos(Ks) * bs,
                  y: ns.y + Math.sin(Ks) * bs
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Es
              }
            }))
          }(ws, Gs.current.getBoundingClientRect());
          Es((ws => [...ws, ...ss]))
        }
      }), [ws]), (0, ns.useEffect)((() => () => {
        var ss;
        null === (ss = os.current) || void 0 === ss || ss.cancel()
      }), []);
      const Ps = (0, ns.useCallback)(((ss, ws) => {
          var Gs;
          null !== ws && void 0 !== ws && ws.slot && (null === (Gs = os.current) || void 0 === Gs || Gs.cancel(), os.current = ws.element.animate(Vs, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== ws && null !== ss.gain) {
            const Gs = ws.element.getBoundingClientRect(),
              us = {
                id: ss.id,
                item: ss.item,
                count: ss.gain,
                at: {
                  x: Gs.left + Gs.width / 2,
                  y: Gs.top
                }
              };
            bs((ss => [...ss, us]))
          }
          Es((ws => ws.filter((ws => ws.id !== ss.id))))
        }), []),
        xs = (0, ns.useCallback)((ss => {
          bs((ws => ws.filter((ws => ws.id !== ss))))
        }), []);
      return (0, es.createPortal)((0, gs.jsxs)(gs.Fragment, {
        children: [cs.map((ss => (0, gs.jsx)(as, {
          flight: ss,
          onLanded: Ps
        }, ss.id))), Ks.map((ss => (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ss.at.x,
            top: ss.at.y
          },
          onAnimationEnd: () => {
            xs(ss.id)
          },
          children: ["+", ss.count, (0, gs.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, gs.jsx)(Qs.e, {
              itemName: ss.item,
              amount: 0
            })
          })]
        }, ss.id)))]
      }), document.body)
    }

    function Ys(ss, ws, Gs) {
      let {
        x: us,
        y: ns
      } = ss;
      return `translate(${us}px, ${ns}px) scale(${ws}) rotate(${Gs}deg)`
    }

    function as(ss) {
      let {
        flight: ws,
        onLanded: Gs
      } = ss;
      const us = (0, ns.useRef)(null);
      return (0, ns.useEffect)((() => {
        const {
          from: ss,
          burstTo: ns,
          spinDeg: cs,
          order: Es
        } = ws, Ks = us.current, bs = Ks.animate([{
          transform: Ys(ss, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: Ys(ns, 1.3, cs),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Es,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let os = null;
        return bs.onfinish = () => {
          const ss = function(ss) {
            const ws = Rs.gameBridge.latest("hotbar").items.findIndex((ws => (null === ws || void 0 === ws ? void 0 : ws.name) === ss)),
              Gs = -1 === ws ? null : (0, Ws.c)(ws);
            if (null !== Gs) return {
              element: Gs,
              slot: !0
            };
            const us = document.querySelector(".HotBar");
            return null === us ? null : {
              element: us,
              slot: !1
            }
          }(ws.item);
          if (null === ss) return void Gs(ws, null);
          const us = ss.element.getBoundingClientRect();
          os = Ks.animate([{
            transform: Ys(ns, 1.3, cs),
            easing: "ease-out"
          }, {
            transform: Ys({
              x: ns.x,
              y: ns.y - 24
            }, 1.4, 1.1 * cs),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: Ys({
              x: us.left + us.width / 2,
              y: us.top + us.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Es,
            fill: "both"
          }), os.onfinish = () => {
            Gs(ws, ss)
          }
        }, () => {
          bs.onfinish = null, bs.cancel(), null !== os && (os.onfinish = null, os.cancel())
        }
      }), [ws, Gs]), (0, gs.jsx)("div", {
        ref: us,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, gs.jsx)(Qs.e, {
          itemName: ws.item,
          amount: 0
        })
      })
    }
    const fs = 1800,
      Ns = [{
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
      Xs = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let As = 1;

    function ds(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(Us, null), (0, ns.useEffect)(Fs, []);
      const Gs = ws.getView();
      return null === Gs ? null : (0, gs.jsx)(ks.h, {
        placement: "bottomLeft",
        children: (0, gs.jsx)(is, {
          view: Gs
        })
      })
    }

    function is(ss) {
      let {
        view: ws
      } = ss;
      const Gs = (0, Ms.e)(),
        [us, cs] = (0, ns.useState)([]),
        Es = (0, ns.useRef)(null),
        Ks = (0, ns.useRef)(null),
        bs = (0, ns.useRef)(null),
        os = (0, ns.useRef)(null),
        Us = (0, ns.useRef)([]),
        Ps = (0, ns.useRef)({
          arrival: ws.arrival,
          showToken: ws.showToken
        }),
        {
          arrival: xs,
          showToken: ks,
          unload: ls
        } = ws,
        Cs = null !== ls && ls.bursting;
      (0, ns.useLayoutEffect)((() => {
        var ss;
        if (ks !== Ps.current.showToken) cs([]);
        else if (null !== xs && xs.token !== (null === (ss = Ps.current.arrival) || void 0 === ss ? void 0 : ss.token) && !(0, Zs.b)()) {
          const ss = {
            id: As++,
            item: xs.item,
            fromShards: xs.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          cs((ws => ws.length < 6 ? [...ws, ss] : ws))
        }
        Ps.current = {
          arrival: xs,
          showToken: ks
        }
      }), [xs, ks]), (0, ns.useEffect)((() => () => {
        for (const ss of Us.current) ss.cancel()
      }), []);
      const ms = (0, ns.useCallback)((() => {
          for (const ss of Us.current) ss.cancel();
          Us.current = [Es.current.animate(Ns, {
            duration: 300,
            easing: "ease-out"
          }), os.current.animate(Xs, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        rs = (0, ns.useCallback)((ss => {
          cs((ws => ws.filter((ws => ws.id !== ss)))), ms()
        }), [ms]),
        Ds = ws.total - us.length,
        Fs = Ds >= ws.capacity,
        zs = function(ss) {
          const [ws, Gs] = (0, ns.useState)(null);
          return (0, ns.useLayoutEffect)((() => {
            if (!ss) return void Gs(null);
            Gs("shown");
            const ws = window.setTimeout((() => {
                Gs("leaving")
              }), fs),
              us = window.setTimeout((() => {
                Gs(null)
              }), 2050);
            return () => {
              window.clearTimeout(ws), window.clearTimeout(us)
            }
          }), [ss]), ws
        }("basket" === ws.bag && Fs),
        Os = !Gs && ("basket" === ws.bag ? null !== zs : Fs || Cs);
      (0, ns.useLayoutEffect)((() => {
        const ss = bs.current;
        if (Os || null === ss) return;
        if (bs.current = null, (0, Zs.b)()) return;
        const ws = Ss(Es.current, ss);
        return () => {
          ws.cancel()
        }
      }), [Os]);
      const Is = ws.contents.map((ss => {
          let [Gs, ns, cs] = ss;
          const Es = us.filter((ss => ss.item === Gs)),
            Ks = Es.some((ss => ss.fromShards));
          return [Gs, ns - Es.length, Ks ? ws.shardsPerItem : cs]
        })),
        es = Is.filter((ss => {
          let [, ws, Gs] = ss;
          return ws > 0 || Gs > 0
        })).reverse().slice(0, 4);
      return (0, gs.jsxs)("div", {
        className: qs()("GreenvilleBackpack", {
          Basket: "basket" === ws.bag,
          Away: Os
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, gs.jsx)("span", {
            ref: os,
            className: qs()("GreenvilleBackpackTotal", {
              Full: Fs
            }),
            children: Ds
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", ws.capacity]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, gs.jsx)(ys, {
            ref: Es,
            bag: ws.bag,
            contents: Is,
            pile: ws.pile.slice(0, ws.pile.length - us.length),
            capacity: ws.capacity,
            full: Fs,
            children: us.map((ss => (0, gs.jsx)(ww, {
              drop: ss,
              onLanded: rs
            }, ss.id)))
          }), Os && (0, gs.jsx)(ts, {
            view: ws,
            bursting: Cs,
            leaving: "leaving" === zs,
            bagRef: Ks,
            cornerBag: Es,
            leftFrom: bs
          }), (0, gs.jsx)(vs, {
            unload: ls,
            from: Os ? Ks : Es
          }), (0, gs.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: es.length > 0 && (0, gs.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: es.map((ss => {
                let [Gs, us, ns] = ss;
                return (0, gs.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, gs.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, gs.jsx)(Qs.e, {
                      itemName: Gs,
                      amount: 0
                    })
                  }), us > 0 && (0, gs.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", us]
                  }), ns > 0 && (0, gs.jsx)(sw, {
                    shards: ns,
                    shardsPerItem: ws.shardsPerItem
                  })]
                }, Gs)
              }))
            })
          })]
        })]
      })
    }

    function sw(ss) {
      let {
        shards: ws,
        shardsPerItem: Gs
      } = ss;
      return (0, gs.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Gs
        }, ((ss, Gs) => (0, gs.jsx)("span", {
          className: qs()("GreenvilleBackpackShard", {
            Filled: Gs < ws
          })
        }, Gs)))
      })
    }

    function ww(ss) {
      let {
        drop: ws,
        onLanded: Gs
      } = ss;
      const us = (0, ns.useRef)(null);
      return (0, ns.useLayoutEffect)((() => {
        const {
          driftEm: ss,
          spinDeg: ns
        } = ws, cs = us.current.animate([{
          transform: `translate(${ss}em, -3.2em) rotate(${ns}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ss}em, -2.4em) rotate(${.7*ns}deg) scale(1.1)`,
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
        return cs.onfinish = () => {
          Gs(ws.id)
        }, () => {
          cs.onfinish = null, cs.cancel()
        }
      }), [ws, Gs]), (0, gs.jsx)("div", {
        ref: us,
        className: "GreenvilleBackpackFalling",
        children: (0, gs.jsx)(Qs.e, {
          itemName: ws.item,
          amount: 0
        })
      })
    }
    var Gw = Gs(37389),
      uw = Gs(3882),
      nw = Gs(37375);
    const Ew = "gold",
      Jw = "Gold Coin";

    function Kw() {
      var ss, ws;
      return null !== (ss = null === (ws = (0, uw.i)("currencyAmounts")) || void 0 === ws ? void 0 : ws[Ew].amount) && void 0 !== ss ? ss : 0
    }
    const jw = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      bw = [{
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
    let ow = 1;

    function Zw(ss) {
      var ws;
      let {
        sounds: Gs
      } = ss;
      const us = null === (ws = (0, uw.i)("currencyAmounts")) || void 0 === ws ? void 0 : ws[Ew];
      return !us || us.hidden ? null : (0, gs.jsx)(Uw, {
        gold: us.amount,
        sounds: Gs
      })
    }

    function Uw(ss) {
      let {
        gold: ws,
        sounds: Gs
      } = ss;
      const us = (0, Ms.e)(),
        [cs, Es] = (0, ns.useState)([]),
        Ks = (0, ns.useRef)(null),
        bs = (0, ns.useRef)(null),
        os = (0, ns.useRef)(null),
        Us = (0, ns.useRef)(null),
        Ps = (0, ns.useRef)(ws);
      (0, ns.useLayoutEffect)((() => {
        const ss = ws - Ps.current;
        if (Ps.current = ws, !(ss <= 0) && (Gs.onGain(), !us && !(0, Zs.b)())) {
          const ws = function(ss) {
            const ws = Math.max(1, Math.min(8, Math.floor(ss))),
              Gs = Math.floor(ss / ws),
              us = [];
            for (let ns = 0; ns < ws; ns++) {
              const cs = -Math.PI / 2 + (1 === ws ? 0 : 2.4 * (ns / (ws - 1) - .5)) + .3 * (Math.random() - .5),
                Es = 40 + 35 * Math.random();
              us.push({
                id: ow++,
                burst: {
                  x: Math.cos(cs) * Es,
                  y: Math.sin(cs) * Es
                },
                gold: ns === ws - 1 ? ss - Gs * (ws - 1) : Gs,
                delayMs: 45 * ns,
                step: ns,
                steps: ws
              })
            }
            return us
          }(ss);
          Es((ss => [...ss, ...ws.slice(0, Math.max(0, 24 - ss.length))]))
        }
      }), [ws]), (0, ns.useEffect)((() => () => {
        var ss;
        null === (ss = os.current) || void 0 === ss || ss.cancel()
      }), []), (0, ns.useLayoutEffect)((() => () => {
        nw.d.setInFlight(Ew, 0)
      }), []);
      const xs = (0, ns.useCallback)(((ss, ws) => {
          Us.current = ws, Gs.onCoinLanded(ss.step, ss.steps), Es((ws => ws.filter((ws => {
            let {
              id: Gs
            } = ws;
            return Gs !== ss.id
          }))))
        }), [Gs]),
        qs = cs.length,
        ks = (0, ns.useRef)(qs);
      (0, ns.useEffect)((() => {
        var ss, ws;
        qs < ks.current && (null === (ss = os.current) || void 0 === ss || ss.cancel(), os.current = (null !== (ws = Us.current) && void 0 !== ws ? ws : Ks.current).animate(0 === qs ? bw : jw, {
          duration: 0 === qs ? 380 : 160,
          easing: "ease-out"
        }));
        ks.current = qs
      }), [qs]);
      const ls = cs.reduce(((ss, ws) => ss + ws.gold), 0);
      return (0, ns.useLayoutEffect)((() => {
        nw.d.setInFlight(Ew, ls)
      }), [ls]), (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, gs.jsxs)("div", {
            ref: Ks,
            className: "GreenvilleGoldPurseBody",
            children: [(0, gs.jsx)("span", {
              ref: bs,
              className: "GreenvilleGoldPurseIcon",
              children: (0, gs.jsx)(Qs.e, {
                itemName: Jw,
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Gw.e)(Math.max(0, ws - ls))
            })]
          })
        }), (0, es.createPortal)(cs.map((ss => (0, gs.jsx)(Pw, {
          coin: ss,
          target: bs,
          onLanded: xs
        }, ss.id))), document.body)]
      })
    }

    function Pw(ss) {
      let {
        coin: ws,
        target: Gs,
        onLanded: us
      } = ss;
      const cs = (0, ns.useRef)(null),
        [Es] = (0, ns.useState)((() => nw.d.getLanding(Ew))),
        [Ks, bs] = (0, ns.useState)(null !== Es);
      return (0, ns.useEffect)((() => {
        const ss = (null !== Es && void 0 !== Es ? Es : Gs.current).getBoundingClientRect(),
          {
            burst: ns
          } = ws,
          Ks = window.innerWidth / 2,
          os = window.innerHeight / 2,
          Zs = ss.left + ss.width / 2,
          Us = ss.top + ss.height / 2,
          Ps = cs.current.animate([{
            transform: `translate(${Ks}px, ${os}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Ks+.7*ns.x}px, ${os+.7*ns.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Ks+ns.x}px, ${os+ns.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Ks+ns.x}px, ${os+ns.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Zs}px, ${Us}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: ws.delayMs,
            fill: "both"
          });
        let xs = Ps;
        xs.onfinish = () => {
          us(ws, Es)
        };
        const qs = nw.d.subscribe((() => {
          var ss;
          if (null === Es || xs !== Ps || nw.d.hasLanding(Ew, Es)) return;
          const ns = Gs.current.getBoundingClientRect();
          Ps.commitStyles(), xs = cs.current.animate([{
            transform: `translate(${ns.left+ns.width/2}px, ${ns.top+ns.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + ws.delayMs - Number(null !== (ss = Ps.currentTime) && void 0 !== ss ? ss : 0)),
            easing: "ease-in",
            fill: "both"
          }), xs.onfinish = () => {
            us(ws, null)
          }, Ps.onfinish = null, Ps.cancel(), bs(!1)
        }));
        return () => {
          qs(), xs.onfinish = null, xs.cancel()
        }
      }), [ws, Gs, Es, us]), (0, gs.jsx)("div", {
        ref: cs,
        className: qs()("GreenvilleGoldCoin", {
          IntoMenu: Ks
        }),
        children: (0, gs.jsx)(Qs.e, {
          itemName: Jw,
          amount: 0
        })
      })
    }
    var xw = Gs(42455);
    class qw {
      constructor(ss) {
        this.onTimedOut = ss, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xw.b;
        this.timer ??= setTimeout(this.onTimeout, ss)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class kw {
      constructor(ss, ws) {
        this.send = ss, this.onAnswersTimedOut = ws, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ss = performance.now();
          for (; this.unanswered.length > 0 && ss - this.unanswered[0].sentAtMs >= xw.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new qw(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ss => {
          let {
            request: ws
          } = ss;
          return ws
        }))
      }
      eo() {
        return 0 === this.unanswered.length
      }
      push(ss) {
        const ws = this.nextId++;
        this.unanswered.push({
          request: ss,
          id: ws,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ss, ws)
      }
      takeAnswer(ss) {
        const ws = this.unanswered.findIndex((ws => ws.id === ss));
        if (-1 === ws) return null;
        const {
          request: Gs
        } = this.unanswered[ws];
        return this.unanswered.splice(0, ws + 1), this.waitForOldest(), Gs
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + xw.b - performance.now()))
      }
    }
    class Qw {
      constructor(ss, ws, Gs) {
        this.confirmed = ss, this.send = ws, this.onAnswersTimedOut = Gs, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new qw(this.onAnswerTimeout)
      }
      confirm(ss) {
        this.confirmed = ss
      }
      getLastPending() {
        var ss, ws;
        return null !== (ss = this.held) && void 0 !== ss ? ss : null === (ws = this.sent) || void 0 === ws ? void 0 : ws.IU
      }
      getLatest() {
        var ss;
        return null !== (ss = this.getLastPending()) && void 0 !== ss ? ss : this.confirmed
      }
      eo() {
        return void 0 === this.sent
      }
      push(ss) {
        void 0 === this.sent ? this.sendPick(ss) : this.held = ss
      }
      takeAnswer(ss, ws) {
        var Gs;
        this.confirmed = ws, ss === (null === (Gs = this.sent) || void 0 === Gs ? void 0 : Gs.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ss) {
        this.sent = {
          IU: ss,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ss, this.sent.id)
      }
      sendHeld() {
        const ss = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ss && ss !== this.confirmed && (this.sendPick(ss), !0)
      }
    }
    class Mw {
      constructor(ss, ws, Gs) {
        this.closed = ss, this.bo = ws, this.menu = Gs, this.view = void 0, this.dismiss = () => {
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
        this.view = ss, this.bo(ss)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const lw = "greenvilleDepotView",
      Cw = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class mw extends Mw {
      constructor(ss, ws, Gs) {
        super(Cw, ss, ws), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.IU = ss => {
          const ws = this.getView();
          ss !== ws.picked && (this.picks.push(ss), this.set({
            ...ws,
            picked: ss,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Qw(0, Gs, this.onAnswersTimedOut)
      }
      Wo(ss) {
        if ("openDepot" === ss[0]) {
          const ws = ss[4];
          null !== ws && this.picks.takeAnswer(ws, ss[2]);
          const Gs = this.getView();
          if (null !== ws && !Gs.open) return;
          this.picks.confirm(ss[2]);
          const us = this.picks.getLatest(),
            ns = !Gs.open;
          this.show({
            open: !0,
            explosives: ss[1],
            picked: us,
            selected: ns ? us : Gs.selected,
            level: ss[3],
            line: ns ? "demolitionDepotIntro" : Gs.line
          })
        } else "closeDepot" !== ss[0] && "hide" !== ss[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var gw = Gs(1656),
      rw = Gs(1733),
      Dw = Gs(37345),
      yw = Gs(5624),
      Fw = Gs(2277),
      zw = Gs(6336);

    function Ow(ss) {
      var ws;
      let {
        item: Gs,
        className: us
      } = ss;
      return (0, gs.jsx)(Fw.b, {
        className: us,
        text: null !== (ws = (0, Dw.displayNameOf)((0, yw.c)(Gs))) && void 0 !== ws ? ws : Gs
      })
    }

    function Iw(ss) {
      let {
        item: ws
      } = ss;
      return (0, gs.jsx)(Qs.e, {
        itemName: ws,
        amount: 0
      })
    }

    function ew(ss) {
      let {
        open: ws,
        onDismiss: Gs,
        title: us,
        className: ns,
        headerExtra: cs,
        tabs: Es,
        status: Ks,
        children: bs
      } = ss;
      const os = `${ns}Title`;
      return (0, gs.jsx)(zw.b, {
        show: ws,
        close: Gs,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, gs.jsxs)("section", {
          className: qs()("GreenvilleBoard", ns),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": os,
          children: [(0, gs.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, gs.jsx)("h2", {
              id: os,
              className: "VisuallyHidden",
              children: us
            }), cs, (0, gs.jsx)(rw.n, {
              onClick: Gs
            })]
          }), Es, (0, gs.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: bs
          }), Ks && (0, gs.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Ks.speaker
            }), Ks.line]
          })]
        })
      })
    }

    function Bw(ss) {
      let {
        tabs: ws,
        selected: Gs,
        onSelect: us
      } = ss;
      return (0, gs.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: ws.map((ss => {
          const ws = ss.id === Gs;
          return (0, gs.jsxs)("button", {
            type: "button",
            className: qs()("GreenvilleBoardTab", {
              Selected: ws
            }),
            "aria-pressed": ws,
            "data-pad-tab": !0,
            "data-pad-selected": ws ? "true" : void 0,
            onClick: () => {
              us(ss.id)
            },
            children: [ss.label, ss.badge]
          }, ss.id)
        }))
      })
    }

    function Hw(ss) {
      let {
        className: ws,
        roomy: Gs = !1,
        children: us
      } = ss;
      return (0, gs.jsx)("div", {
        className: qs()("GreenvilleBoardTiles", ws, {
          Roomy: Gs
        }),
        style: Gs ? {
          "--tile-columns": (cs = ns.Children.count(us), cs <= 3 ? cs : Math.min(4, Math.ceil(cs / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: us
      });
      var cs
    }

    function Tw(ss) {
      let {
        icon: ws,
        name: Gs,
        selected: us,
        locked: ns = !1,
        className: cs,
        onSelect: Es,
        children: Ks
      } = ss;
      return (0, gs.jsxs)("button", {
        type: "button",
        className: qs()("GreenvilleBoardTile", cs, {
          Selected: us,
          Locked: ns
        }),
        "aria-pressed": us,
        "data-pad-default-focus": us || void 0,
        onClick: Es,
        children: [(0, gs.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: ws
        }), (0, gs.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Gs
        }), Ks]
      })
    }

    function hw(ss) {
      let {
        icon: ws,
        name: Gs,
        badges: us,
        children: ns
      } = ss;
      return (0, gs.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, gs.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, gs.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: ws
            })
          }), (0, gs.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, gs.jsx)("h3", {
              children: Gs
            }), us && (0, gs.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: us
            })]
          })]
        }), ns]
      })
    }

    function Sw(ss) {
      let {
        level: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, gs.jsx)(gw.e, {
          name: "lock"
        }), Gs("greenvilleGame:boardLevelBadge", {
          level: ws
        })]
      })
    }

    function tw() {
      const {
        t: ss
      } = (0, Ts.B)();
      return (0, gs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Rw(ss) {
      let {
        line: ws,
        picked: Gs,
        level: us
      } = ss;
      const ns = ws[3];
      return (0, gs.jsxs)(gs.Fragment, {
        children: [Gs && (0, gs.jsx)(tw, {}), ns > us && (0, gs.jsx)(Sw, {
          level: ns
        })]
      })
    }

    function Ww(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = ws.selected, cs = ws.explosives[ns], [Es, Ks, bs, os, Zs] = cs, Us = ns === ws.picked, Ps = os > ws.level;
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(Iw, {
          item: Es
        }),
        name: us(`greenvilleGame:${Ks}`),
        badges: Ps && (0, gs.jsx)(Sw, {
          level: os
        }),
        children: [(0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: us(`greenvilleGame:${bs}`)
        }), (0, gs.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: us("greenvilleGame:demolitionDepotMaxLive", {
            count: Zs
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Us && (0, gs.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: us("greenvilleGame:demolitionDepotPicked")
          }), !Us && (0, gs.jsx)(rw.h, {
            disabled: Ps,
            onClick: () => {
              Gs.IU(ns)
            },
            children: us("greenvilleGame:demolitionDepotLoad")
          }), Ps && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: us("greenvilleGame:demolitionDepotLocked", {
              level: os
            })
          })]
        })]
      })
    }

    function Vw(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, ls.k)(lw, ws.getView()),
        {
          t: us
        } = (0, Ts.B)();
      return 0 === Gs.explosives.length ? null : (0, gs.jsxs)(ew, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, gs.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: us("greenvilleGame:demolitionDepotLevel", {
            level: Gs.level
          })
        }),
        status: {
          speaker: us("greenvilleGame:demolitionGrubnikName"),
          line: us(`greenvilleGame:${Gs.line}`)
        },
        children: [(0, gs.jsx)(Hw, {
          roomy: !0,
          children: Gs.explosives.map(((ss, ns) => {
            const [cs, Es, Ks, bs, os] = ss;
            return (0, gs.jsxs)(Tw, {
              icon: (0, gs.jsx)(Iw, {
                item: cs
              }),
              name: us(`greenvilleGame:${Es}`),
              selected: ns === Gs.selected,
              locked: bs > Gs.level,
              className: qs()("GreenvilleDepotCrate", {
                Picked: ns === Gs.picked
              }),
              onSelect: () => {
                ws.select(ns)
              },
              children: [(0, gs.jsx)(Rw, {
                line: ss,
                picked: ns === Gs.picked,
                level: Gs.level
              }), (0, gs.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: us("greenvilleGame:demolitionDepotMaxLive", {
                  count: os
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: us(`greenvilleGame:${Ks}`)
              })]
            }, cs)
          }))
        }), (0, gs.jsx)(Ww, {
          view: Gs,
          controller: ws
        })]
      })
    }
    const Lw = "greenvilleGarageView",
      pw = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class vw extends Mw {
      constructor(ss, ws, Gs) {
        super(pw, ss, ws), this.picks = void 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.IU = ss => {
          ss !== this.picks.getLastPending() && (this.picks.push(ss), this.set({
            ...this.getView(),
            out: ss,
            awaiting: !this.picks.eo(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ss = this.getView();
          ss.open && this.set({
            ...ss,
            out: this.picks.getLatest(),
            awaiting: !this.picks.eo()
          })
        }, this.picks = new Qw(null, Gs, this.onAnswersTimedOut)
      }
      Wo(ss) {
        if ("open" === ss[0]) {
          var ws;
          const Gs = ss[3];
          null !== Gs && this.picks.takeAnswer(Gs, ss[2]);
          const us = this.getView();
          if (null !== Gs && !us.open) return;
          this.picks.confirm(ss[2]);
          const ns = ss[1],
            cs = this.picks.getLatest(),
            Es = !us.open;
          this.show({
            open: !0,
            cars: ns,
            out: cs,
            awaiting: !this.picks.eo(),
            selected: Es ? null !== (ws = null !== cs && void 0 !== cs ? cs : ns[0]) && void 0 !== ws ? ws : null : us.selected,
            line: Es ? "dealershipGarageIntro" : us.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Yw() {
      const {
        t: ss
      } = (0, Ts.B)();
      return (0, gs.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ss("greenvilleGame:dealershipGarageOut")
      })
    }

    function aw(ss) {
      let {
        car: ws,
        out: Gs,
        awaiting: us,
        controller: ns
      } = ss;
      const {
        t: cs
      } = (0, Ts.B)();
      return (0, gs.jsx)(hw, {
        icon: (0, gs.jsx)(Iw, {
          item: ws
        }),
        name: (0, gs.jsx)(Ow, {
          item: ws
        }),
        children: (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Gs && (0, gs.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: cs("greenvilleGame:dealershipGarageOut")
          }), (0, gs.jsx)(rw.h, {
            disabled: Gs && us,
            onClick: () => {
              ns.IU(ws)
            },
            children: cs(Gs ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function fw(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, ls.k)(Lw, ws.getView()),
        {
          t: us
        } = (0, Ts.B)(),
        ns = 0 === Gs.cars.length;
      return (0, gs.jsxs)(ew, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: us("greenvilleGame:dealershipDelName"),
          line: us(ns ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Gs.line}`)
        },
        children: [!ns && (0, gs.jsx)(Hw, {
          roomy: !0,
          children: Gs.cars.map((ss => {
            const us = ss === Gs.out;
            return (0, gs.jsx)(Tw, {
              icon: (0, gs.jsx)(Iw, {
                item: ss
              }),
              name: (0, gs.jsx)(Ow, {
                item: ss
              }),
              selected: ss === Gs.selected,
              className: qs()("GreenvilleGarageBay", {
                Out: us
              }),
              onSelect: () => {
                ws.select(ss)
              },
              children: us && (0, gs.jsx)(Yw, {})
            }, ss)
          }))
        }), null !== Gs.selected && (0, gs.jsx)(aw, {
          car: Gs.selected,
          out: Gs.selected === Gs.out,
          awaiting: Gs.awaiting,
          controller: ws
        })]
      })
    }
    const Nw = {
        kind: "intro"
      },
      Xw = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Nw
      };

    function Aw(ss) {
      let [ws, Gs, us, ns, cs, Es] = ss;
      return {
        slot: ws,
        titleKey: Gs,
        items: us,
        exp: ns,
        gold: cs,
        Uj: Es,
        ready: us.every((ss => {
          let [, ws, Gs] = ss;
          return Gs >= ws
        }))
      }
    }

    function dw(ss, ws) {
      return "sell" === ws.action ? function(ss, ws) {
        const Gs = ss.sellLines.map((ss => {
          const [Gs, , us] = ss;
          return null !== ws && ws !== Gs ? ss : [Gs, 0, us]
        }));
        return {
          ...ss,
          sellLines: Gs
        }
      }(ss, ws.item) : "accept" === ws.action ? function(ss, ws) {
        var Gs;
        const us = ss.orders[ws];
        return {
          ...ss,
          tracked: null !== (Gs = ss.tracked) && void 0 !== Gs ? Gs : ws,
          orders: ss.orders.map((ss => ss === us ? {
            ...ss,
            Uj: !0
          } : ss)),
          sellLines: ss.sellLines.map((ss => {
            const [ws, Gs, ns] = ss, cs = us.items.find((ss => {
              let [Gs] = ss;
              return Gs === ws
            }));
            return void 0 === cs ? ss : [ws, Math.max(0, Gs - cs[1]), ns]
          }))
        }
      }(ss, ws.slot) : "track" === ws.action ? {
        ...ss,
        tracked: ws.slot
      } : {
        ...ss,
        delivering: [...ss.delivering, ws.slot]
      }
    }
    const iw = "greenvilleLumberMillView",
      sG = "greenvilleLumberTrackerView";
    class wG extends Mw {
      constructor(ss, ws, Gs, us) {
        super(Xw, ss, Gs), this.publishTracker = ws, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Nw, this.selectTab = ss => {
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
          this.findOrder(ss).Uj || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          this.getView().tracked !== ss && this.findOrder(ss).Uj && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const ws = this.findOrder(ss);
          ws.Uj && ws.ready && !this.getView().delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = ss => {
          this.getView().sellLines.some((ws => {
            let [Gs, us] = ws;
            return us > 0 && (null === ss || ss === Gs)
          })) && this.queue({
            action: "sell",
            item: ss
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new kw(((ss, ws) => {
          us(function(ss, ws) {
            return "sell" === ss.action ? {
              lumberAction: "sell",
              lumberSellItem: ss.item,
              greenvilleLumberRequestId: ws
            } : {
              lumberAction: ss.action,
              lumberSlot: ss.slot,
              greenvilleLumberRequestId: ws
            }
          }(ss, ws))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Wo(ss) {
        if ("open" === ss[0]) {
          const Gs = ss[5],
            us = null === Gs ? null : this.commands.takeAnswer(Gs),
            ns = !this.getView().open;
          if (null !== Gs && ns) return;
          if (ns) this.onReopened(ss);
          else if (null !== us) {
            var ws;
            this.line = null !== (ws = function(ss, ws, Gs) {
              if ("deliver" === ss.action) {
                const [, us] = ws[1][ss.slot];
                return Gs[1][ss.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: us
                }
              }
              if ("sell" !== ss.action) return null;
              let us = 0;
              return ws[3].forEach(((ws, ns) => {
                let [cs, Es] = ws;
                null !== ss.item && ss.item !== cs || (us += Math.max(0, Es - Gs[3][ns][1]))
              })), us > 0 ? {
                kind: "bought",
                count: us
              } : null
            }(us, this.board, ss)) && void 0 !== ws ? ws : this.line
          }
          this.board = ss, this.show(this.getBoardView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : Aw(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ss) {
        return this.getView().orders.find((ws => ws.slot === ss))
      }
      onReopened(ss) {
        let [, ws, , Gs] = ss;
        const us = ws.map(Aw).find((ss => ss.Uj && ss.ready)),
          ns = Gs.findIndex((ss => {
            let [, ws] = ss;
            return ws > 0
          }));
        void 0 === us && -1 !== ns || (this.tab = "orders"), void 0 !== us && (this.selectedSlot = us.slot), -1 === ns || this.selectedWood < Gs.length && Gs[this.selectedWood][1] > 0 || (this.selectedWood = ns), this.line = Nw
      }
      getBoardView() {
        const [, ss, ws, Gs, us] = this.board;
        let ns = {
          open: !0,
          orders: ss.map(Aw),
          tracked: ws,
          sellLines: Gs,
          level: us,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const cs of this.commands.getPending()) ns = dw(ns, cs);
        return ns
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var GG = Gs(1629),
      uG = Gs(2365);

    function nG(ss) {
      let {
        amount: ws,
        fullAmount: Gs = ws,
        item: us = Jw,
        held: ns,
        inTile: cs = !1,
        iconRef: Es
      } = ss;
      return (0, gs.jsx)(GG.e, {
        delayShow: 200,
        hoverOnly: cs,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, gs.jsx)(cG, {
          item: us,
          amount: ws,
          held: ns
        }),
        children: (0, gs.jsxs)("span", {
          className: qs()("GreenvilleBoardChip", {
            Short: void 0 !== ns && ns < ws
          }),
          children: [(0, gs.jsx)("span", {
            ref: Es,
            className: "GreenvilleBoardChipIcon",
            children: (0, gs.jsx)(Iw, {
              item: us
            })
          }), Gs > ws && (0, gs.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Gs.toLocaleString()
          }), ws.toLocaleString()]
        })
      })
    }

    function cG(ss) {
      let {
        item: ws,
        amount: Gs,
        held: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), cs = (0, uG.e)("itemInfo", (ss => ss[ws]));
      return (0, gs.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, gs.jsx)(Iw, {
              item: ws
            })
          }), (0, gs.jsx)(Ow, {
            item: ws,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === cs || void 0 === cs ? void 0 : cs.description) && (0, gs.jsx)(Fw.b, {
          text: cs.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== us && (0, gs.jsxs)("div", {
          className: qs()("GreenvilleChipTooltipHeld", {
            Short: us < Gs
          }),
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: ns("greenvilleGame:boardYouHave")
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: us.toLocaleString()
            }), ` / ${Gs.toLocaleString()}`]
          }), (0, gs.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, gs.jsx)("span", {
              style: {
                width: (Gs > 0 ? 100 * Math.min(1, us / Gs) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function EG(ss) {
      let {
        children: ws
      } = ss;
      const Gs = (0, ns.useRef)(null);
      (0, nw.h)(Ew, Gs);
      const us = (0, nw.k)(Ew, Kw());
      return (0, gs.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [ws, (0, gs.jsx)(nG, {
          amount: us,
          iconRef: Gs
        })]
      })
    }

    function JG(ss, ws, Gs) {
      const us = (0, ns.useRef)({
          slot: ss,
          Uj: ws
        }),
        cs = (0, ns.useRef)(-1 / 0);
      return (0, ns.useLayoutEffect)((() => {
        us.current.slot === ss && us.current.Uj && !ws && (cs.current = performance.now()), us.current = {
          slot: ss,
          Uj: ws
        }
      }), [ss, ws]), () => {
        performance.now() - cs.current >= 500 && Gs(ss)
      }
    }
    const KG = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function jG(ss, ws) {
      return ss.Uj ? ss.ready ? "Ready" : ss.slot === ws ? "Tracking" : "Accepted" : "New"
    }

    function bG(ss) {
      let {
        state: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsx)("span", {
        className: qs()("GreenvilleBoardBadge GreenvilleLumberState", ws, {
          Muted: "Accepted" === ws
        }),
        children: Gs(`greenvilleGame:${KG[ws]}`)
      })
    }

    function oG(ss) {
      let {
        order: ws
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: ws.items.map((ss => {
          let [ws, Gs, us] = ss;
          const ns = us >= Gs;
          return (0, gs.jsxs)("span", {
            className: qs()("GreenvilleLumberNeed", {
              Met: ns
            }),
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, gs.jsx)(Iw, {
                item: ws
              })
            }), (0, gs.jsx)(Ow, {
              item: ws,
              className: "GreenvilleLumberNeedName"
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(us, Gs).toLocaleString(), "/", Gs.toLocaleString()]
            }), (0, gs.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: ns && "\u2713"
            })]
          }, ws)
        }))
      })
    }

    function ZG(ss) {
      let {
        order: ws,
        inTile: Gs = !1
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, gs.jsx)(nG, {
          amount: ws.gold,
          inTile: Gs
        }), (0, gs.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: us("greenvilleGame:boardExpGain", {
            exp: ws.exp
          })
        })]
      })
    }

    function UG(ss) {
      let {
        view: ws,
        order: Gs,
        controller: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), {
        slot: cs,
        items: Es,
        Uj: Ks,
        ready: bs
      } = Gs, os = JG(cs, Ks, us.accept), Zs = Es.reduce(((ss, ws) => {
        let [, Gs, us] = ws;
        return ss + Math.max(0, Gs - us)
      }), 0);
      return (0, gs.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Ks && (0, gs.jsx)(rw.h, {
          onClick: os,
          children: ns("greenvilleGame:lumberBoardAccept")
        }), Ks && (0, gs.jsx)(rw.q, {
          disabled: !bs,
          loading: ws.delivering.includes(cs),
          onClick: () => {
            us.deliver(cs)
          },
          children: ns("greenvilleGame:lumberBoardDeliver")
        }), Ks && !bs && (0, gs.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: ns("greenvilleGame:lumberBoardDeliverMissing", {
            count: Zs
          })
        }), Ks && cs !== ws.tracked && (0, gs.jsx)(rw.cb, {
          onClick: () => {
            us.track(cs)
          },
          children: ns("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function PG(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = ws.orders[ws.selectedSlot], cs = jG(ns, ws.tracked), Es = ns.Uj && ns.slot === ws.tracked;
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(Iw, {
          item: ns.items[0][0]
        }),
        name: us(`greenvilleGame:${ns.titleKey}`),
        badges: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)(bG, {
            state: cs
          }), Es && "Ready" === cs && (0, gs.jsx)(bG, {
            state: "Tracking"
          })]
        }),
        children: [(0, gs.jsx)(oG, {
          order: ns
        }), (0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:lumberBoardReward")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(ZG, {
                order: ns
              })
            })]
          })
        }), (0, gs.jsx)(UG, {
          view: ws,
          order: ns,
          controller: Gs
        })]
      })
    }

    function xG(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Hw, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: ws.orders.map((ss => {
            const ns = jG(ss, ws.tracked);
            return (0, gs.jsxs)(Tw, {
              icon: (0, gs.jsx)(Iw, {
                item: ss.items[0][0]
              }),
              name: us(`greenvilleGame:${ss.titleKey}`),
              selected: ss.slot === ws.selectedSlot,
              className: qs()("GreenvilleLumberTicket", ns),
              onSelect: () => {
                Gs.selectOrder(ss.slot)
              },
              children: [(0, gs.jsx)(bG, {
                state: ns
              }), (0, gs.jsx)(oG, {
                order: ss
              }), (0, gs.jsx)(ZG, {
                order: ss,
                inTile: !0
              })]
            }, ss.slot)
          }))
        }), (0, gs.jsx)(PG, {
          view: ws,
          controller: Gs
        })]
      })
    }

    function qG(ss) {
      let {
        item: ws
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, gs.jsx)(Iw, {
          item: ws
        })
      })
    }

    function kG(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), [ns, cs, Es] = ws.sellLines[ws.selectedWood], Ks = function(ss, ws) {
        let Gs = 0,
          us = 0;
        for (const ns of ss.orders)
          if (ns.Uj)
            for (const [ss, cs, Es] of ns.items) ss === ws && (Gs += cs, us = Es);
        return Math.min(Gs, us)
      }(ws, ns), bs = ws.sellLines.some((ss => {
        let [, ws] = ss;
        return ws > 0
      }));
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(qG, {
          item: ns
        }),
        name: (0, gs.jsx)(Ow, {
          item: ns
        }),
        badges: cs > 0 && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: us("greenvilleGame:lumberBoardSellHeld", {
            count: cs
          })
        }),
        children: [(0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              children: (Ks + cs).toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:lumberBoardSellKept")
            }), (0, gs.jsx)("dd", {
              children: Ks.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:lumberBoardSellSpare")
            }), (0, gs.jsx)("dd", {
              className: qs()("GreenvilleLumberSpare", {
                None: 0 === cs
              }),
              children: cs.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:lumberBoardSellEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(nG, {
                amount: Es
              })
            })]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gs.jsxs)(rw.q, {
            disabled: 0 === cs,
            onClick: () => {
              Gs.sell(ns)
            },
            children: [cs > 0 && us("greenvilleGame:lumberBoardSell", {
              count: cs
            }), 0 === cs && us(Ks > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, gs.jsx)(rw.h, {
            disabled: !bs,
            onClick: () => {
              Gs.sell(null)
            },
            children: us("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function QG(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Hw, {
          className: "GreenvilleLumberWoodPile",
          children: ws.sellLines.map(((ss, ns) => {
            let [cs, Es, Ks] = ss;
            return (0, gs.jsxs)(Tw, {
              icon: (0, gs.jsx)(qG, {
                item: cs
              }),
              name: (0, gs.jsx)(Ow, {
                item: cs
              }),
              selected: ns === ws.selectedWood,
              className: qs()("GreenvilleLumberWood", {
                Spare: Es > 0
              }),
              onSelect: () => {
                Gs.selectWood(ns)
              },
              children: [Es > 0 && (0, gs.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: us("greenvilleGame:lumberBoardSellHeld", {
                  count: Es
                })
              }), (0, gs.jsx)(nG, {
                amount: Ks,
                inTile: !0
              })]
            }, cs)
          }))
        }), (0, gs.jsx)(kG, {
          view: ws,
          controller: Gs
        })]
      })
    }

    function MG(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, ls.k)(iw, ws.getView()),
        {
          t: us
        } = (0, Ts.B)(),
        ns = function(ss) {
          const {
            t: ws
          } = (0, Ts.B)();
          return "delivered" === ss.kind ? ws("greenvilleGame:lumberTimbertoothThanks", {
            order: ws(`greenvilleGame:${ss.titleKey}`)
          }) : "bought" === ss.kind ? ws("greenvilleGame:lumberTimbertoothBought", {
            count: ss.count
          }) : ws("greenvilleGame:lumberBoardIntro")
        }(Gs.line);
      if (0 === Gs.orders.length) return null;
      const cs = Gs.orders.filter((ss => ss.Uj && ss.ready)).length,
        Es = Gs.sellLines.reduce(((ss, ws) => {
          let [, Gs] = ws;
          return ss + Gs
        }), 0);
      return (0, gs.jsxs)(ew, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, gs.jsx)(EG, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: us("greenvilleGame:lumberBoardLevel", {
              level: Gs.level
            })
          })
        }),
        tabs: (0, gs.jsx)(Bw, {
          tabs: [{
            id: "orders",
            label: us("greenvilleGame:lumberBoardOrders"),
            badge: cs > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: us("greenvilleGame:lumberBoardReadyCount", {
                count: cs
              })
            })
          }, {
            id: "sell",
            label: us("greenvilleGame:lumberBoardSellHeading"),
            badge: Es > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: us("greenvilleGame:lumberBoardSellHeld", {
                count: Es
              })
            })
          }],
          selected: Gs.tab,
          onSelect: ws.selectTab
        }),
        status: {
          speaker: us("greenvilleGame:lumberTimbertoothName"),
          line: ns
        },
        children: ["orders" === Gs.tab && (0, gs.jsx)(xG, {
          view: Gs,
          controller: ws
        }), "sell" === Gs.tab && (0, gs.jsx)(QG, {
          view: Gs,
          controller: ws
        })]
      })
    }

    function lG(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(sG, null);
      const {
        t: Gs
      } = (0, Ts.B)(), us = ws.getTracker();
      return null === us ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gs(`greenvilleGame:${us.titleKey}`)
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: us.items.map((ss => {
            let [ws, Gs, us] = ss;
            return (0, gs.jsxs)("li", {
              className: qs()("GreenvilleTrackerRow", {
                Done: us >= Gs
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Qs.e, {
                  itemName: ws,
                  amount: 0
                })
              }), (0, gs.jsx)(Ow, {
                item: ws,
                className: "GreenvilleTrackerLabel"
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(us, Gs), "/", Gs]
              })]
            }, ws)
          }))
        }), us.ready && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gs("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const CG = "greenvilleOreBuyerView",
      mG = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class gG extends Mw {
      constructor(ss, ws, Gs) {
        super(mG, ss, ws), this.sales = void 0, this.serverLines = [], this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.sell = ss => {
          this.getView().lines.some((ws => {
            let [Gs, , , us] = ws;
            return us > 0 && (null === ss || ss === Gs)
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
        }, this.sales = new kw(Gs, this.onAnswersTimedOut)
      }
      Wo(ss) {
        if ("close" !== ss[0]) {
          const [, ws, Gs] = ss, us = "open" === ss[0] ? ss[3] : null;
          null !== us && this.sales.takeAnswer(us);
          const ns = this.getView();
          if ((null !== us || "refresh" === ss[0]) && !ns.open) return;
          this.serverLines = ws;
          const cs = ws.findIndex((ss => ss[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: ns.open ? ns.selected : Math.max(0, cs),
            level: Gs
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ss = this.sales.getPending();
        return this.serverLines.map((ws => {
          const [Gs, us, ns, , cs] = ws;
          return ss.some((ss => null === ss || ss === Gs)) ? [Gs, us, ns, 0, cs] : ws
        }))
      }
    }

    function rG(ss) {
      let {
        line: ws,
        level: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), [, , ns, cs, Es] = ws;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [cs > 0 && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: us("greenvilleGame:oreBuyerHeld", {
            count: cs
          })
        }), ns > Gs && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, gs.jsx)(gw.e, {
            name: "lock"
          }), us("greenvilleGame:boardLevelBadge", {
            level: ns
          })]
        }), ns <= Gs && Es && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: us("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function DG(ss) {
      let {
        line: ws
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, gs.jsx)(Iw, {
          item: ws[0]
        })
      })
    }

    function yG(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = ws.lines[ws.selected], [cs, Es, Ks, bs, os] = ns, Zs = Ks > ws.level, Us = ws.lines.some((ss => ss[3] > 0));
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(DG, {
          line: ns
        }),
        name: (0, gs.jsx)(Ow, {
          item: cs
        }),
        badges: (0, gs.jsx)(rG, {
          line: ns,
          level: ws.level
        }),
        children: [(0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              className: qs()("GreenvilleOreHeld", {
                None: 0 === bs
              }),
              children: bs.toLocaleString()
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:oreBuyerPriceEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(nG, {
                amount: Es
              })
            })]
          })]
        }), os && (0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: us("greenvilleGame:oreBuyerLegendary")
        }), Zs && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: us("greenvilleGame:oreBuyerLocked", {
              level: Ks
            })
          }), (0, gs.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: us("greenvilleGame:oreBuyerTip")
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, gs.jsxs)(rw.q, {
            disabled: 0 === bs,
            onClick: () => {
              Gs.sell(cs)
            },
            children: [bs > 0 && us("greenvilleGame:oreBuyerSell", {
              count: bs
            }), 0 === bs && us("greenvilleGame:oreBuyerSellNone")]
          }), (0, gs.jsx)(rw.h, {
            disabled: !Us,
            onClick: () => {
              Gs.sell(null)
            },
            children: us("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function FG(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, ls.k)(CG, ws.getView()),
        {
          t: us
        } = (0, Ts.B)();
      return 0 === Gs.lines.length ? null : (0, gs.jsxs)(ew, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, gs.jsx)(EG, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: us("greenvilleGame:oreBuyerLevel", {
              level: Gs.level
            })
          })
        }),
        status: {
          speaker: us("greenvilleGame:oreBuyerName"),
          line: us("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, gs.jsx)(Hw, {
          roomy: !0,
          children: Gs.lines.map(((ss, us) => {
            const [ns, cs, Es, Ks, bs] = ss;
            return (0, gs.jsxs)(Tw, {
              icon: (0, gs.jsx)(DG, {
                line: ss
              }),
              name: (0, gs.jsx)(Ow, {
                item: ns
              }),
              selected: us === Gs.selected,
              locked: Es > Gs.level && 0 === Ks,
              className: qs()("GreenvilleOreTile", {
                Legendary: bs
              }),
              onSelect: () => {
                ws.select(us)
              },
              children: [(0, gs.jsx)(rG, {
                line: ss,
                level: Gs.level
              }), (0, gs.jsx)(nG, {
                amount: cs,
                inTile: !0
              })]
            }, ns)
          }))
        }), (0, gs.jsx)(yG, {
          view: Gs,
          controller: ws
        })]
      })
    }
    const zG = {
      kind: "greet"
    };

    function OG(ss) {
      return ss.every((ss => {
        let [, , ws, Gs] = ss;
        return Gs >= ws
      }))
    }

    function IG(ss) {
      let [ws, Gs, us, ns, cs, Es] = ss;
      return {
        slot: ws,
        nameKey: Gs,
        needs: us,
        exp: ns,
        gold: cs,
        Uj: Es,
        ready: OG(us)
      }
    }

    function eG(ss, ws) {
      let [, , Gs, us] = ss;
      return ws ? Gs : Gs - us
    }

    function BG(ss, ws) {
      let [Gs, us] = ss;
      return Gs === ws.item && null !== us === ws.golden
    }

    function HG(ss, ws) {
      return (ws.golden ? ss.goldenLines : ss.sellLines).find((ss => BG(ss, ws)))
    }

    function TG(ss, ws) {
      return "sell" === ws.action ? tG(function(ss, ws, Gs) {
        const us = ss => {
          if (null !== ws && !BG(ss, ws)) return ss;
          const [us, ns, cs, Es, Ks] = ss;
          return [us, ns, cs - eG(ss, Gs), Gs ? 0 : Es, Ks]
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(us),
          goldenLines: hG(ss.goldenLines.map(us))
        }
      }(ss, ws.kind, ws.all)) : "accept" === ws.action ? function(ss, ws) {
        var Gs;
        const {
          needs: us
        } = ss.orders[ws], ns = ss => {
          const [ws, Gs, ns, cs, Es] = ss, Ks = SG(us, ss);
          return Ks ? [ws, Gs, ns, Math.min(ns, cs + Ks[2]), Es] : ss
        };
        return {
          ...ss,
          tracked: null !== (Gs = ss.tracked) && void 0 !== Gs ? Gs : ws,
          orders: ss.orders.map((ss => ss.slot === ws ? {
            ...ss,
            Uj: !0
          } : ss)),
          sellLines: ss.sellLines.map(ns),
          goldenLines: ss.goldenLines.map(ns)
        }
      }(ss, ws.slot) : "track" === ws.action ? {
        ...ss,
        tracked: ws.slot
      } : tG(function(ss, ws) {
        const {
          needs: Gs
        } = ss.orders[ws], us = ss => {
          const [ws, us, ns, cs, Es] = ss, Ks = SG(Gs, ss);
          return Ks ? [ws, us, ns - Ks[2], cs - Ks[2], Es] : ss
        };
        return {
          ...ss,
          sellLines: ss.sellLines.map(us),
          goldenLines: hG(ss.goldenLines.map(us)),
          delivering: [...ss.delivering, ws]
        }
      }(ss, ws.slot))
    }

    function hG(ss) {
      return ss.filter((ss => {
        let [, , ws] = ss;
        return ws > 0
      }))
    }

    function SG(ss, ws) {
      let [Gs, us] = ws;
      return ss.find((ss => {
        let [ws, ns] = ss;
        return ws === Gs && ns === us
      }))
    }

    function tG(ss) {
      const ws = (ws, Gs) => {
          const us = (null === Gs ? ss.sellLines : ss.goldenLines).find((ss => {
            let [Gs] = ss;
            return Gs === ws
          }));
          return us ? us[2] : 0
        },
        Gs = ss.orders.map((Gs => {
          if (ss.delivering.includes(Gs.slot)) return Gs;
          const us = Gs.needs.map((ss => {
            let [Gs, us, ns] = ss;
            return [Gs, us, ns, ws(Gs, us)]
          }));
          return {
            ...Gs,
            needs: us,
            ready: OG(us)
          }
        }));
      return {
        ...ss,
        orders: Gs
      }
    }

    function RG(ss) {
      let [, , , ws, Gs] = ss;
      return [...ws, ...Gs].reduce(((ss, ws) => {
        let [, , Gs] = ws;
        return ss + Gs
      }), 0)
    }
    const WG = "greenvilleFarmBoardView",
      VG = "greenvilleFarmTrackerView",
      LG = {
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
        line: zG
      };
    class pG extends Mw {
      constructor(ss, ws, Gs, us) {
        super(LG, ss, Gs), this.publishTracker = ws, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = zG, this.selectTab = ss => {
          this.tab = ss, this.set(this.getBoardView())
        }, this.selectOrder = ss => {
          this.selectedOrder = ss, this.set(this.getBoardView())
        }, this.selectProduce = ss => {
          this.selectedProduce = ss, this.set(this.getBoardView())
        }, this.accept = ss => {
          this.getView().orders[ss].Uj || this.queue({
            action: "accept",
            slot: ss
          })
        }, this.track = ss => {
          const ws = this.getView();
          ws.tracked !== ss && ws.orders[ss].Uj && this.queue({
            action: "track",
            slot: ss
          })
        }, this.deliver = ss => {
          const ws = this.getView(),
            Gs = ws.orders[ss];
          Gs.Uj && Gs.ready && !ws.delivering.includes(ss) && this.queue({
            action: "deliver",
            slot: ss
          })
        }, this.sell = (ss, ws) => {
          this.queueSale({
            item: ss,
            golden: ws
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new kw(((ss, ws) => {
          us(function(ss, ws) {
            return "sell" !== ss.action ? {
              farmAction: ss.action,
              farmSlot: ss.slot,
              greenvilleFarmRequestId: ws
            } : ss.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: ws
            } : null === ss.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: ws
            } : {
              farmAction: ss.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ss.kind.item,
              greenvilleFarmRequestId: ws
            }
          }(ss, ws))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Wo(ss) {
        if ("open" === ss[0]) {
          const Gs = ss[7],
            us = null === Gs ? null : this.commands.takeAnswer(Gs),
            ns = !this.getView().open;
          if (null !== Gs && ns) return;
          const cs = this.board;
          if (this.board = ss, ns) this.onReopened();
          else if (null !== us) {
            var ws;
            this.line = null !== (ws = function(ss, ws, Gs) {
              const us = Gs[6] - ws[6];
              if (us <= 0) return null;
              if ("deliver" === ss.action) return {
                kind: "delivered",
                nameKey: ws[1][ss.slot][1],
                gold: us
              };
              const ns = RG(ws) - RG(Gs);
              return "sell" === ss.action && ns > 0 ? {
                kind: "sold",
                count: ns,
                gold: us
              } : null
            }(us, cs, ss)) && void 0 !== ws ? ws : this.line
          }
          this.show(this.settleView())
        } else "close" === ss[0] ? this.close() : (this.tracker = null === ss[1] ? null : IG(ss[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = zG;
        const ss = this.toView(this.board).orders.find((ss => ss.Uj && ss.ready));
        ss && (this.tab = "orders", this.selectedOrder = ss.slot)
      }
      queueSale(ss, ws) {
        const {
          sellLines: Gs,
          goldenLines: us
        } = this.getView();
        [...Gs, ...us].some((Gs => eG(Gs, ws) > 0 && (null === ss || BG(Gs, ss)))) && this.queue({
          action: "sell",
          kind: ss,
          all: ws
        })
      }
      toView(ss) {
        let [, ws, Gs, us, ns, cs] = ss;
        return {
          open: !0,
          orders: ws.map(IG),
          tracked: Gs,
          sellLines: us,
          goldenLines: ns,
          level: cs,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ss = this.toView(this.board);
        for (const ws of this.commands.getPending()) ss = TG(ss, ws);
        return {
          ...ss,
          selectedProduce: this.pickProduce(ss)
        }
      }
      settleView() {
        const ss = this.getBoardView();
        return this.commands.eo() && (this.selectedProduce = ss.selectedProduce), ss
      }
      pickProduce(ss) {
        var ws, Gs;
        const us = this.selectedProduce;
        if (us && HG(ss, us)) return us;
        if (us) return {
          item: us.item,
          golden: !1
        };
        const [ns, cs] = null !== (ws = null !== (Gs = ss.goldenLines[0]) && void 0 !== Gs ? Gs : ss.sellLines.find((ss => {
          let [, , ws] = ss;
          return ws > 0
        }))) && void 0 !== ws ? ws : ss.sellLines[0];
        return {
          item: ns,
          golden: null !== cs
        }
      }
      queue(ss) {
        this.commands.push(ss), this.set(this.getBoardView())
      }
    }
    var vG = Gs(1757);

    function YG() {
      const ss = (0, ns.useRef)(null);
      return (0, vG.b)(ss), (0, gs.jsx)("span", {
        ref: ss,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function aG(ss) {
      let {
        item: ws,
        golden: Gs
      } = ss;
      return (0, gs.jsx)("span", {
        className: qs()("GreenvilleFarmProduce", {
          Golden: Gs
        }),
        children: (0, gs.jsx)(Iw, {
          item: ws
        })
      })
    }

    function fG(ss) {
      let {
        item: ws,
        goldenNameKey: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return null !== Gs ? (0, gs.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: us(Gs)
      }) : (0, gs.jsx)(Ow, {
        item: ws
      })
    }
    const NG = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function XG(ss, ws) {
      return ss.Uj ? ss.ready ? "Ready" : ws ? "Tracking" : "Accepted" : "New"
    }

    function AG(ss) {
      return ss.needs.some((ss => {
        let [, ws] = ss;
        return null !== ws
      }))
    }

    function dG(ss) {
      let {
        order: ws
      } = ss;
      const [Gs, us] = ws.needs[0];
      return (0, gs.jsx)(aG, {
        item: Gs,
        golden: null !== us
      })
    }

    function iG(ss) {
      let {
        state: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsx)("span", {
        className: qs()("GreenvilleBoardBadge GreenvilleFarmState", ws),
        children: Gs(NG[ws])
      })
    }

    function su(ss) {
      let {
        needs: ws
      } = ss;
      return (0, gs.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: ws.map((ss => {
          let [ws, Gs, us, ns] = ss;
          const cs = ns >= us;
          return (0, gs.jsxs)("span", {
            className: qs()("GreenvilleFarmNeed", {
              Met: cs,
              Golden: null !== Gs
            }),
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, gs.jsx)(aG, {
                item: ws,
                golden: null !== Gs
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, gs.jsx)(fG, {
                item: ws,
                goldenNameKey: Gs
              })
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [cs && "\u2713 ", Math.min(ns, us), "/", us]
            })]
          }, `${ws}|${Gs}`)
        }))
      })
    }

    function wu(ss) {
      let {
        order: ws,
        inTile: Gs = !1
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, gs.jsx)(nG, {
          amount: ws.gold,
          inTile: Gs
        }), (0, gs.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: us("greenvilleGame:boardExpGain", {
            exp: ws.exp
          })
        })]
      })
    }

    function Gu(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = ws.orders[ws.selectedOrder], {
        slot: cs,
        nameKey: Es,
        needs: Ks,
        Uj: bs,
        ready: os
      } = ns, Zs = cs === ws.tracked, Us = JG(cs, bs, Gs.accept), Ps = Ks.reduce(((ss, ws) => {
        let [, , Gs, us] = ws;
        return ss + Math.max(0, Gs - us)
      }), 0);
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(dG, {
          order: ns
        }),
        name: us(Es),
        badges: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)(iG, {
            state: XG(ns, Zs)
          }), AG(ns) && (0, gs.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: us("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, gs.jsx)(su, {
          needs: Ks
        }), (0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:farmBoardReward")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(wu, {
                order: ns
              })
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!bs && (0, gs.jsx)(rw.h, {
            onClick: Us,
            children: us("greenvilleGame:farmOrderAccept")
          }), bs && Zs && (0, gs.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, gs.jsx)(gw.e, {
              name: "crosshairs"
            }), us("greenvilleGame:farmOrderTracking")]
          }), bs && !Zs && (0, gs.jsx)(rw.cb, {
            onClick: () => {
              Gs.track(cs)
            },
            children: us("greenvilleGame:farmOrderTrack")
          }), bs && (0, gs.jsx)(rw.q, {
            disabled: !os,
            loading: ws.delivering.includes(cs),
            onClick: () => {
              Gs.deliver(cs)
            },
            children: us("greenvilleGame:farmOrderDeliver")
          }), bs && !os && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: us("greenvilleGame:farmBoardMissing", {
              count: Ps
            })
          })]
        })]
      })
    }

    function uu(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Hw, {
          roomy: !0,
          children: ws.orders.map((ss => (0, gs.jsxs)(Tw, {
            icon: (0, gs.jsx)(dG, {
              order: ss
            }),
            name: us(ss.nameKey),
            selected: ss.slot === ws.selectedOrder,
            className: qs()("GreenvilleFarmBasket", {
              WantsGolden: AG(ss)
            }),
            onSelect: () => {
              Gs.selectOrder(ss.slot)
            },
            children: [(0, gs.jsx)(iG, {
              state: XG(ss, ss.slot === ws.tracked)
            }), (0, gs.jsx)(su, {
              needs: ss.needs
            }), (0, gs.jsx)(wu, {
              order: ss,
              inTile: !0
            })]
          }, ss.slot)))
        }), (0, gs.jsx)(Gu, {
          view: ws,
          controller: Gs
        })]
      })
    }

    function nu(ss) {
      let {
        line: ws,
        selected: Gs,
        onSelect: us
      } = ss;
      const [ns, cs, Es, , Ks] = ws, bs = null !== cs;
      return (0, gs.jsxs)(Tw, {
        icon: (0, gs.jsx)(aG, {
          item: ns,
          golden: bs
        }),
        name: (0, gs.jsx)(fG, {
          item: ns,
          goldenNameKey: cs
        }),
        selected: Gs,
        className: qs()("GreenvilleFarmCrate", {
          Golden: bs,
          Empty: 0 === Es
        }),
        onSelect: us,
        children: [bs && (0, gs.jsx)(YG, {}), Es > 0 && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Es]
        }), (0, gs.jsx)(nG, {
          amount: Ks,
          inTile: !0
        })]
      })
    }

    function cu(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = [...ws.sellLines, ...ws.goldenLines], cs = ns.some((ss => eG(ss, !1) > 0)), Es = ns.some((ss => eG(ss, !0) > 0));
      return (0, gs.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, gs.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: us("greenvilleGame:farmBoardPrices")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, gs.jsx)(rw.h, {
            disabled: !cs,
            onClick: Gs.sellSpare,
            children: us("greenvilleGame:farmStallSellSurplus")
          }), (0, gs.jsx)(rw.X, {
            disabled: !Es,
            onClick: Gs.sellAll,
            children: us("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Eu(ss) {
      let {
        line: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), [ns, cs, Es, Ks, bs] = ws, os = null !== cs, Zs = eG(ws, !1);
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(aG, {
          item: ns,
          golden: os
        }),
        name: (0, gs.jsx)(fG, {
          item: ns,
          goldenNameKey: cs
        }),
        badges: os && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: us("greenvilleGame:farmBoardGolden")
        }),
        children: [os && (0, gs.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: us("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, gs.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:boardYouHave")
            }), (0, gs.jsx)("dd", {
              children: Es
            })]
          }), Ks > 0 && (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:farmBoardKept")
            }), (0, gs.jsx)("dd", {
              children: Ks
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:farmBoardSpare")
            }), (0, gs.jsx)("dd", {
              children: Zs
            })]
          }), (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: us("greenvilleGame:farmBoardPriceEach")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(nG, {
                amount: bs
              })
            })]
          })]
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Zs > 0 && (0, gs.jsx)(rw.q, {
            onClick: () => {
              Gs.sell(ns, os)
            },
            children: us("greenvilleGame:farmBoardSell", {
              count: Zs
            })
          }), 0 === Es && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: us("greenvilleGame:farmStallNothing")
          }), Es > 0 && 0 === Zs && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: us("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Ju(ss) {
      let {
        view: ws,
        produce: Gs,
        controller: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), cs = ss => {
        const [ws, ns] = ss;
        return (0, gs.jsx)(nu, {
          line: ss,
          selected: BG(ss, Gs),
          onSelect: () => {
            us.selectProduce({
              item: ws,
              golden: null !== ns
            })
          }
        }, `${ws}|${null!==ns}`)
      };
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsxs)(Hw, {
          children: [(0, gs.jsx)(cu, {
            view: ws,
            controller: us
          }), ws.goldenLines.length > 0 && (0, gs.jsxs)(gs.Fragment, {
            children: [(0, gs.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: ns("greenvilleGame:farmBoardGoldenCrops")
            }), ws.goldenLines.map(cs), (0, gs.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), ws.sellLines.map(cs)]
        }), (0, gs.jsx)(Eu, {
          line: HG(ws, Gs),
          controller: us
        })]
      })
    }

    function Ku(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, ls.k)(WG, ws.getView()),
        {
          t: us
        } = (0, Ts.B)(),
        ns = function(ss) {
          const {
            t: ws
          } = (0, Ts.B)();
          return "delivered" === ss.kind ? ws("greenvilleGame:tillieDelivered", {
            order: ws(ss.nameKey),
            gold: ss.gold
          }) : "sold" === ss.kind ? ws("greenvilleGame:tillieSold", {
            count: ss.count,
            gold: ss.gold
          }) : ws("greenvilleGame:tillieGreet")
        }(Gs.line),
        cs = Gs.selectedProduce;
      if (null === cs) return null;
      const Es = function(ss) {
        return ss.orders.filter((ss => ss.Uj && ss.ready)).length
      }(Gs);
      return (0, gs.jsxs)(ew, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, gs.jsx)(EG, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: us("greenvilleGame:farmBoardLevel", {
              level: Gs.level
            })
          })
        }),
        tabs: (0, gs.jsx)(Bw, {
          tabs: [{
            id: "orders",
            label: us("greenvilleGame:farmBoardOrdersTab"),
            badge: Es > 0 && (0, gs.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: us("greenvilleGame:farmBoardReadyCount", {
                count: Es
              })
            })
          }, {
            id: "stall",
            label: us("greenvilleGame:farmBoardStallTab")
          }],
          selected: Gs.tab,
          onSelect: ws.selectTab
        }),
        status: {
          speaker: us("greenvilleGame:farmTillieName"),
          line: ns
        },
        children: ["orders" === Gs.tab && (0, gs.jsx)(uu, {
          view: Gs,
          controller: ws
        }), "stall" === Gs.tab && (0, gs.jsx)(Ju, {
          view: Gs,
          produce: cs,
          controller: ws
        })]
      })
    }
    var ju = Gs(42461);

    function bu(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(VG, null);
      const {
        t: Gs
      } = (0, Ts.B)(), us = ws.getTracker();
      return null === us ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gs(us.nameKey)
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: us.needs.map((ss => {
            let [ws, us, ns, cs] = ss;
            return (0, gs.jsxs)("li", {
              className: qs()("GreenvilleTrackerRow", {
                Done: cs >= ns,
                Golden: null !== us
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Qs.e, {
                  itemName: ws,
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === us ? (0, ju.e)(Gs, ws) : Gs(us)
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(cs, ns), "/", ns]
              })]
            }, `${ws}|${us}`)
          }))
        }), us.ready && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gs("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const ou = "greenvillePlaceView",
      Zu = "greenvilleMoodView";
    class Uu {
      constructor(ss, ws) {
        this.publishPlace = ss, this.publishMood = ws, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Wo(ss) {
        const ws = performance.now();
        switch (ss[0]) {
          case "hudMood": {
            const [, Gs, us, ns, cs, Es, Ks] = ss;
            return this.mood = {
              energy: Gs,
              earningsPercent: us,
              breakEvenEnergy: ns,
              restedEndsAt: cs > 0 ? ws + cs : 0,
              adBoosted: Es,
              luckPercent: Ks
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [ws, Gs, us] = ss;
            this.place = {
              kind: ws,
              place: Gs,
              levels: us
            };
            break
          }
          case "hudJob": {
            const [ws, Gs, us, ns, cs, Es, Ks, bs, os] = ss;
            this.place = {
              kind: ws,
              place: Gs,
              job: us,
              level: ns,
              expInto: cs,
              expNeeded: Es,
              status: null === Ks ? null : Pu(Ks),
              next: null === bs ? null : {
                item: bs[0],
                nameKey: bs[1],
                level: bs[2]
              },
              stats: os.map((ss => {
                let [ws, Gs, us, ns] = ss;
                return {
                  stat: ws,
                  value: Gs,
                  max: us,
                  boosted: ns
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Gs, us, ns, cs, Es, Ks, bs, os, Zs] = ss;
            this.place = {
              kind: Gs,
              houseName: us,
              ownerName: ns,
              isOwner: cs,
              visitorsAllowed: Es,
              pvp: Ks,
              parkour: bs,
              runStartedAt: os < 0 ? null : this.getRunStart(ws - os),
              bestTimes: Zs.map((ss => {
                let [ws, Gs] = ss;
                return {
                  playerName: ws,
                  seconds: Gs
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [ws, Gs, us] = ss;
            this.place = {
              kind: ws,
              eliminations: Gs,
              wins: us
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ss) {
        var ws;
        const Gs = "hudHome" === (null === (ws = this.place) || void 0 === ws ? void 0 : ws.kind) ? this.place.runStartedAt : null;
        return null !== Gs && Math.abs(Gs - ss) < 500 ? Gs : ss
      }
    }

    function Pu(ss) {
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
    var xu = Gs(5733),
      qu = Gs(1307),
      ku = Gs(1164),
      Qu = Gs(40146),
      Mu = Gs(1449),
      lu = Gs(838);
    const Cu = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      mu = lu.i.zo,
      gu = 1e3 * mu,
      ru = mu,
      Du = ru + 2 * mu,
      yu = 4 * Du + ru;

    function Fu(ss, ws, Gs) {
      return ws >= ss.x0 && ws <= ss.x1 && Gs >= ss.z0 && Gs <= ss.z1
    }
    const zu = Cu.c,
      Ou = Object.fromEntries(Object.entries(Cu.b).map((ss => {
        let [ws, {
          name: Gs
        }] = ss;
        return [ws, Gs]
      })));

    function Iu(ss, ws) {
      return [gu + ru + ss * Du, gu + ru + ws * Du]
    }

    function eu() {
      const ss = [];
      zu.forEach(((ws, Gs) => {
        ws.forEach(((ws, us) => {
          if ("residential" !== ws.kind) return;
          const [ns, cs] = Iu(us, Gs);
          for (const [Gs, Es, Ks] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ss.push({
            chunk: [ns / mu + Gs, 0, cs / mu + Es],
            facing: Ks,
            neighbourhood: ws.name
          })
        }))
      }));
      const ws = gu + yu / 2,
        Gs = ss => {
          let {
            chunk: Gs
          } = ss;
          return Math.hypot(Gs[0] * mu + mu / 2 - ws, Gs[2] * mu + mu / 2 - ws)
        };
      return ss.sort(((ss, ws) => Gs(ss) - Gs(ws)))
    }
    const Bu = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Hu = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Tu(ss, ws) {
      switch (ws) {
        case "quarry":
          return Ou.quarry;
        case "demolitionYard":
          return Ou.industry;
        case "marketStreet":
          return Ou.market;
        case "farm":
          return Ou.farm;
        case "lumberMill":
          return Ou.lumberMill;
        case "supermarket":
          return ss("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ss(`greenvilleGame:${ws}`)
      }
    }

    function hu(ss) {
      let {
        controller: ws,
        children: Gs
      } = ss;
      (0, ls.k)(ou, null);
      const [us, cs] = (0, ns.useState)(null), [Es, Ks] = (0, ns.useState)(null);
      (0, xu.n)(Es, ".RightElements"),
      function(ss) {
        const ws = (0, Qu.i)(ks.p),
          Gs = (0, ku.p)(qu.l);
        (0, ns.useLayoutEffect)((() => {
          if (!ss || null === ws || !Gs) return;
          const us = new ResizeObserver((() => {
            ss.style.setProperty("--greenville-top-bar-below", `${Math.ceil(ws-ss.getBoundingClientRect().top)}px`)
          }));
          return us.observe(ss, {
            box: "border-box"
          }), () => {
            us.disconnect(), ss.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ss, ws, Gs])
      }(us);
      const bs = ws.getPlace(),
        os = "hudTown" === (null === bs || void 0 === bs ? void 0 : bs.kind) ? bs : null;
      return (0, gs.jsx)(ks.h, {
        placement: "topRight",
        children: (0, gs.jsx)("div", {
          ref: cs,
          className: "GreenvilleHudColumn",
          children: (0, gs.jsxs)("div", {
            ref: Ks,
            className: "GreenvilleHudColumnStack",
            children: [Gs, os && (0, gs.jsx)(tu, {
              levels: os.levels
            }), "hudJob" === (null === bs || void 0 === bs ? void 0 : bs.kind) && (0, gs.jsx)(Ru, {
              job: bs
            }), "hudHome" === (null === bs || void 0 === bs ? void 0 : bs.kind) && bs.bestTimes.length > 0 && (0, gs.jsx)(Wu, {
              home: bs
            }), "hudSpleef" === (null === bs || void 0 === bs ? void 0 : bs.kind) && (0, gs.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, gs.jsx)(Su, {
                rows: [
                  ["greenvilleGame:spleefEliminations", bs.eliminations],
                  ["greenvilleGame:spleefWins", bs.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Su(ss) {
      let {
        rows: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: ws.map((ss => {
          let [ws, us] = ss;
          return (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gs(ws)
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Gw.e)(us)
            })]
          }, ws)
        }))
      })
    }

    function tu(ss) {
      let {
        levels: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gs("greenvilleGame:jobs")
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: us.map(((ss, us) => {
            const ns = ws[us],
              cs = Gs(`greenvilleGame:${ss}`);
            return (0, gs.jsxs)("li", {
              className: qs()("GreenvilleJobsStripJob", {
                Max: ns >= 50
              }),
              "aria-label": Gs("greenvilleGame:jobLevel", {
                job: cs,
                level: ns
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Qs.e, {
                  itemName: Bu[ss],
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: cs
              }), (0, gs.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Gs("greenvilleGame:levelShort", {
                  level: ns
                })
              })]
            }, ss)
          }))
        })]
      })
    }

    function Ru(ss) {
      let {
        job: {
          stats: ws,
          next: Gs
        }
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [ws.length > 0 && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, gs.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: ws.map((ss => {
              let {
                stat: ws,
                value: Gs,
                max: ns,
                boosted: cs
              } = ss;
              return (0, gs.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, gs.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: us(Hu[ws])
                }), (0, gs.jsxs)("span", {
                  className: qs()("GreenvilleTrackerValue", {
                    Boosted: cs
                  }),
                  children: [(0, Gw.e)(Gs), null !== ns && `/${(0,Gw.e)(ns)}`]
                })]
              }, ws)
            }))
          })
        }), null !== Gs && (0, gs.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: us("greenvilleGame:nextUnlock")
          }), (0, gs.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Qs.e, {
                itemName: Gs.item,
                amount: 0
              })
            }), (0, gs.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, gs.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: us(Gs.nameKey)
              }), (0, gs.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: us("greenvilleGame:unlockAtLevel", {
                  level: Gs.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Wu(ss) {
      let {
        home: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, Ts.B)(), ns = (0, uG.f)("hiddenPlayerNames");
      return (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, gs.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, gs.jsx)(gw.e, {
            name: "trophy"
          }), Gs("greenvilleGame:parkourBestTimes")]
        }), (0, gs.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: ws.bestTimes.slice(0, 3).map(((ss, ws) => {
            let {
              playerName: cs,
              seconds: Es
            } = ss;
            return (0, gs.jsxs)("li", {
              className: qs()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === ws
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: ws + 1
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Mu.g)(cs, ns)
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Gs("greenvilleGame:parkourTime", {
                  seconds: Es.toLocaleString(us.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${ws}|${cs}`)
          }))
        })]
      })
    }
    const Vu = "greenvilleLevelUpsView";
    class Lu {
      constructor(ss) {
        this.publishReveals = ss, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ss => {
          var ws, Gs;
          this.dispose(), this.heldAfterToken = null !== (ws = null === (Gs = this.reveals[0]) || void 0 === Gs ? void 0 : Gs.token) && void 0 !== ws ? ws : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ss)
        }, this.celebrate = (ss, ws) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ss,
            gold: ws,
            token: ++this.token
          }])
        }, this.revealed = ss => {
          this.setReveals(this.reveals.filter((ws => ws.token !== ss)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ss => ss.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Wo(ss) {
        const [ws, Gs, us] = ss;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: ws,
          level: Gs,
          unlocks: us.map((ss => {
            let [ws, Gs, us] = ss;
            return {
              item: ws,
              nameKey: Gs,
              level: us
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ss) {
        this.reveals = ss, this.publishReveals(this.getReveals())
      }
    }
    const pu = [{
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
      vu = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Yu = Array.from({
        length: 16
      }, ((ss, ws) => ({
        "--angle": 360 * ws / 16 + ws % 3 * 7 + "deg",
        "--distance": 5 + ws % 4 * 1.2 + "rem",
        "--delay": ws % 5 * 30 + "ms"
      })));

    function au(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(Vu, null);
      const Gs = ws.getReveals();
      return 0 === Gs.length ? null : (0, es.createPortal)((0, gs.jsx)(fu, {
        reveal: Gs[0],
        onDone: ws.revealed
      }, Gs[0].token), document.body)
    }

    function fu(ss) {
      let {
        reveal: ws,
        onDone: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), cs = (0, ns.useRef)(null), Es = "levelUp" === ws.kind ? ws.unlocks : [], Ks = 0 === Es.length ? 2600 : 4200;
      return (0, ns.useLayoutEffect)((() => {
        const ss = document.querySelector(".GreenvilleTopBar");
        ss && cs.current.style.setProperty("--top-bar-bottom", `${ss.getBoundingClientRect().bottom}px`)
      }), []), (0, ns.useEffect)((() => {
        const ss = cs.current.animate(pu, {
          duration: Ks,
          fill: "both"
        });
        return ss.onfinish = () => {
          Gs(ws.token)
        }, () => {
          ss.onfinish = null, ss.cancel()
        }
      }), [ws, Ks, Gs]), (0, gs.jsxs)("div", {
        ref: cs,
        className: qs()("GreenvilleLevelUpReveal", {
          Plain: 0 === Es.length
        }),
        style: {
          "--reveal-ms": `${Ks}ms`,
          "--unlock-count": Es.length
        },
        role: "status",
        children: [Es.length > 0 && (0, gs.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, gs.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Yu.map(((ss, ws) => (0, gs.jsx)("span", {
                style: ss
              }, ws)))
            }), (0, gs.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Es.map((ss => (0, gs.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, gs.jsx)(Qs.e, {
                  itemName: ss.item,
                  amount: 0
                })
              }, `${ss.level}|${ss.nameKey}`)))
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === ws.kind && (0, gs.jsx)(Nu, {
            levelUp: ws
          }), "celebration" === ws.kind && (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: us(vu[ws.celebration], {
              gold: (0, Gw.e)(ws.gold)
            })
          })]
        })]
      })
    }

    function Nu(ss) {
      let {
        levelUp: {
          job: ws,
          level: Gs,
          unlocks: us
        }
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), cs = ns(`greenvilleGame:${ws}`);
      return (0, gs.jsxs)(gs.Fragment, {
        children: [us.length > 0 && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ns("greenvilleGame:levelUpUnlockHeading", {
              job: cs,
              level: 1 === us.length ? us[0].level : Gs
            })
          }), (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: us.map((ss => (0, gs.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: ns(ss.nameKey)
            }, `${ss.level}|${ss.nameKey}`)))
          })]
        }), 0 === us.length && (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ns("greenvilleGame:levelUpHeading")
          }), (0, gs.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ns("greenvilleGame:jobLevel", {
              job: cs,
              level: Gs
            })
          })]
        })]
      })
    }
    const Xu = "greenvilleMarketView";

    function Au(ss) {
      return ss.map((ss => {
        let [ws, Gs, us, ns, cs, Es] = ss;
        return {
          key: `${ws}|${Gs}|${us}|${ns}|${cs}`,
          icon: ws,
          target: [Gs, us, ns],
          item: cs,
          label: Es
        }
      }))
    }

    function du(ss, ws) {
      return ws > 0 ? ss + ws : 0
    }
    class iu {
      constructor(ss) {
        this.bo = ss, this.view = null
      }
      getView() {
        return this.view
      }
      Wo(ss) {
        const ws = performance.now();
        switch (ss[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Gs, us, ns, cs, Es, Ks] = ss;
            this.view = {
              job: {
                kind: Gs,
                goods: us,
                shelves: cs,
                speedyEndsAt: du(ws, Es),
                onTimeEndsAt: du(ws, Ks)
              },
              waypoints: Au(ns)
            };
            break
          }
          case "marketStock": {
            const [Gs, us, ns, cs, Es] = ss;
            this.view = {
              job: {
                kind: Gs,
                goods: us,
                shelves: [],
                speedyEndsAt: du(ws, cs),
                onTimeEndsAt: du(ws, Es)
              },
              waypoints: Au(ns)
            };
            break
          }
          case "marketDeliver": {
            const [Gs, us, ns, cs, Es, Ks] = ss;
            this.view = {
              job: {
                kind: Gs,
                parcelsLeft: us,
                delivered: ns,
                gold: cs,
                endsAt: ws + Ks
              },
              waypoints: Au(Es)
            };
            break
          }
        }
        this.bo(this.view)
      }
    }
    var sn = Gs(40655);
    const wn = [{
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

    function Gn(ss) {
      var ws;
      let {
        controller: Gs
      } = ss;
      (0, ls.k)(Xu, null);
      const us = null === (ws = Gs.getView()) || void 0 === ws ? void 0 : ws.job;
      return "marketDeliver" !== (null === us || void 0 === us ? void 0 : us.kind) ? null : (0, gs.jsx)(ks.h, {
        placement: "topCentre",
        children: (0, gs.jsx)(un, {
          endsAt: us.endsAt,
          delivered: us.delivered
        })
      })
    }

    function un(ss) {
      let {
        endsAt: ws,
        delivered: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), cs = (0, sn.k)(ws), Es = (0, ns.useRef)(null), Ks = (0, ns.useRef)(null), bs = (0, ns.useRef)({
        endsAt: ws,
        delivered: Gs
      }), [os, Us] = (0, ns.useState)(null);
      return (0, ns.useLayoutEffect)((() => {
        const ss = Gs > bs.current.delivered ? Math.round((ws - bs.current.endsAt) / 1e3) : 0;
        var us;
        (bs.current = {
          endsAt: ws,
          delivered: Gs
        }, ss <= 0) || (Us((ws => {
          var Gs;
          return {
            seconds: ss,
            token: (null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.token) && void 0 !== Gs ? Gs : 0) + 1
          }
        })), (0, Zs.b)() || (null === (us = Ks.current) || void 0 === us || us.cancel(), Ks.current = Es.current.animate(wn, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [ws, Gs]), (0, ns.useEffect)((() => () => {
        var ss;
        null === (ss = Ks.current) || void 0 === ss || ss.cancel()
      }), []), (0, gs.jsxs)("div", {
        className: qs()("GreenvilleMarketCountdown Market", {
          Urgent: cs < 10
        }),
        role: "timer",
        children: [(0, gs.jsx)("div", {
          ref: Es,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, sn.d)(cs)
        }), null !== os && (0, gs.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Us(null)
          },
          children: us("greenvilleGame:marketCountdownAdded", {
            seconds: os.seconds
          })
        }, os.token)]
      })
    }

    function nn(ss) {
      var ws;
      let {
        controller: Gs
      } = ss;
      (0, ls.k)(Xu, null);
      const us = null === (ws = Gs.getView()) || void 0 === ws ? void 0 : ws.job;
      return us ? (0, gs.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === us.kind && (0, gs.jsx)(Jn, {
          shift: us
        }), "marketDeliver" !== us.kind && (0, gs.jsx)(cn, {
          task: us
        })]
      }) : null
    }

    function cn(ss) {
      let {
        task: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)(), us = "marketPick" === ws.kind && ws.goods.every((ss => {
        let [, ws] = ss;
        return 0 === ws
      }));
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gs("marketPick" === ws.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, gs.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: ws.goods.map((ss => {
            let [ws, us, ns] = ss;
            return (0, gs.jsxs)("li", {
              className: qs()("GreenvilleTrackerRow", {
                Done: 0 === us
              }),
              children: [(0, gs.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, gs.jsx)(Qs.e, {
                  itemName: ws,
                  amount: 0
                })
              }), (0, gs.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, ju.e)(Gs, ws)
              }), (0, gs.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [ns - us, "/", ns]
              })]
            }, ws)
          }))
        }), us && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gs("greenvilleGame:marketPanelReturn")
        }), (0, gs.jsx)(En, {
          speedyEndsAt: ws.speedyEndsAt,
          onTimeEndsAt: ws.onTimeEndsAt
        })]
      })
    }

    function En(ss) {
      let {
        speedyEndsAt: ws,
        onTimeEndsAt: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), ns = (0, sn.k)(ws), cs = (0, sn.k)(Gs);
      return ns > 0 ? (0, gs.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: us("greenvilleGame:marketPanelSpeedy", {
          seconds: ns
        })
      }) : cs > 0 ? (0, gs.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: us("greenvilleGame:marketPanelOnTime", {
          seconds: cs
        })
      }) : null
    }

    function Jn(ss) {
      let {
        shift: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Gs("greenvilleGame:marketPanelDeliveries")
        }), (0, gs.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gs("greenvilleGame:marketPanelParcels")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ws.parcelsLeft
            })]
          }), (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gs("greenvilleGame:marketPanelDelivered")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: ws.delivered
            })]
          }), (0, gs.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Gs("greenvilleGame:marketPanelEarned")
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Qs.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Gw.e)(ws.gold)
            })]
          })]
        }), 0 === ws.parcelsLeft && (0, gs.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Gs("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Kn = Gs(42505);
    const jn = [1, .8, .2],
      bn = .02,
      Zn = [];
    class Un {
      constructor(ss, ws) {
        this.api = ss, this.market = ws, this.shelves = Zn, this.goods = new Map
      }
      frame() {
        var ss;
        const ws = null === (ss = this.market.getView()) || void 0 === ss ? void 0 : ss.job,
          Gs = "marketPick" === (null === ws || void 0 === ws ? void 0 : ws.kind) ? ws.shelves : Zn;
        if (Gs !== this.shelves) {
          this.shelves = Gs;
          for (const [ss, ws] of this.goods) {
            Gs.some((ws => {
              let [Gs] = ws;
              return Gs === ss
            })) || (this.disposeMeshes(ws), this.goods.delete(ss))
          }
          for (const [ss, ws] of Gs) this.goods.has(ss) || this.goods.set(ss, [this.buildMesh(ws, !1), this.buildMesh(ws, !0)])
        }
      }
      dispose() {
        for (const ss of this.goods.values()) this.disposeMeshes(ss);
        this.goods.clear(), this.shelves = Zn
      }
      buildMesh(ss, ws) {
        const Gs = [ss[0], ss[1], ss[2]],
          us = [],
          ns = [];
        for (let cs = 0; cs < ss.length; cs += 6) {
          const Es = [ss[cs] - Gs[0] - bn, ss[cs + 1] - Gs[1] - bn, ss[cs + 2] - Gs[2] - bn],
            Ks = [ss[cs + 3] - Gs[0] + bn, ss[cs + 4] - Gs[1] + bn, ss[cs + 5] - Gs[2] + bn],
            bs = [Ks[0] - Es[0], Ks[1] - Es[1], Ks[2] - Es[2]],
            os = [(Es[0] + Ks[0]) / 2, (Es[1] + Ks[1]) / 2, (Es[2] + Ks[2]) / 2];
          ws ? (0, Kn.b)(us, ns, os, bs, .06) : (0, Kn.g)(us, ns, os, bs)
        }
        return this.api.createGameMesh({
          positions: us,
          indices: ns
        }, {
          rgb: jn,
          alpha: ws ? .85 : .14
        }, Gs)
      }
      disposeMeshes(ss) {
        for (const ws of ss) this.api.disposeGameMesh(ws)
      }
    }
    const Pn = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      xn = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function qn(ss) {
      let {
        market: ws,
        markers: Gs
      } = ss;
      (0, ls.k)(Xu, null);
      const us = ws.getView();
      if (null === us || void 0 === us || !us.waypoints.length) return null;
      const {
        job: ns,
        waypoints: cs
      } = us, Es = "marketDeliver" === ns.kind ? [] : ns.goods;
      return (0, gs.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: cs.map((ss => {
          var ws, us;
          return (0, gs.jsx)(kn, {
            waypoint: ss,
            left: null !== (ws = null === (us = Es.find((ws => {
              let [Gs] = ws;
              return Gs === ss.item
            }))) || void 0 === us ? void 0 : us[1]) && void 0 !== ws ? ws : null,
            bind: Gs.waypoints.bindMarker(ss.key)
          }, ss.key)
        }))
      })
    }

    function kn(ss) {
      let {
        waypoint: {
          icon: ws,
          item: Gs,
          label: us
        },
        left: ns,
        bind: cs
      } = ss;
      return (0, gs.jsxs)(Qn, {
        bind: cs,
        look: xn[ws],
        label: us,
        children: [null !== Gs && (0, gs.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, gs.jsx)(Qs.e, {
            itemName: Gs,
            amount: 0
          })
        }), null !== ns && (0, gs.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", ns]
        }), null === Gs && (0, gs.jsx)(gw.e, {
          name: Pn[ws]
        })]
      })
    }

    function Qn(ss) {
      let {
        bind: ws,
        look: Gs,
        label: us,
        extra: ns,
        children: cs
      } = ss;
      return (0, gs.jsxs)("div", {
        ref: ws,
        className: qs()("GreenvilleMarketWaypoint", {
          House: "house" === Gs,
          Shelf: "shelf" === Gs
        }),
        children: ["house" === Gs && (0, gs.jsx)(Mn, {}), (0, gs.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: cs
        }), ns, (0, gs.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== us && (0, gs.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: us
          }), (0, gs.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Mn() {
      const ss = (0, ns.useRef)(null);
      return (0, vG.b)(ss), (0, gs.jsx)("span", {
        ref: ss,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Cn = {
      labels: "GreenvilleMarketWaypointLabels",
      oU: "GreenvilleMarketWaypointDistance"
    };
    class mn {
      constructor(ss) {
        this.market = ss, this.waypoints = new os.b(Cn, "greenvilleGame:marketDistance")
      }
      frame(ss, ws) {
        this.waypoints.setRender(ss);
        const Gs = this.market.getView();
        if (Gs && this.waypoints.hasMarkers())
          for (const {
              key: us,
              icon: ns,
              target: cs
            }
            of Gs.waypoints) {
            const [ss, Es, Ks] = cs;
            if (this.waypoints.update(us, ss, Es + 1, Ks, ws), "marketShelf" === ns && "marketPick" === Gs.job.kind) {
              const Gs = null !== ws && Math.hypot(ss - ws[0], Ks - ws[2]) < 6;
              this.waypoints.toggleClass(us, "Near", Gs)
            }
          }
      }
    }
    const gn = "greenvilleMapView",
      rn = {
        open: !1
      };
    class Dn extends Mw {
      constructor(ss, ws, Gs) {
        super(rn, ss, ws), this.nav = Gs, this.open = () => {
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
    var yn = Gs(42681),
      Fn = Gs(42664);
    const zn = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function On(ss, ws) {
      return ws.map(((ws, Gs) => {
        const us = ws.lastIndexOf(" "),
          ns = ws.slice(us + 1);
        let cs = zn[ns];
        return void 0 === cs && (console.warn(`Greenville street "${ws}" has no suffix abbreviation`), cs = ns), {
          axis: ss,
          line: Gs,
          name: ws,
          shortName: ws.slice(0, us),
          suffix: cs
        }
      }))
    }
    const In = {
        eastWest: On("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: On("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      en = {
        kind: "outside"
      };

    function Bn(ss, ws, Gs) {
      return 100 * (ss + 1) + ws + (Gs ? 1 : 0)
    }

    function Hn(ss, ws, Gs, us) {
      return {
        x0: gu + ss,
        z0: gu + ws,
        x1: gu + ss + Gs - 1,
        z1: gu + ws + us - 1
      }
    }
    let Tn = null;

    function hn(ss, ws, Gs, us) {
      if (us && "outside" !== us.kind) {
        const {
          box: Gs
        } = us;
        if (!Fu(Gs, ss, ws) && Fu({
            x0: Gs.x0 - 2,
            z0: Gs.z0 - 2,
            x1: Gs.x1 + 2,
            z1: Gs.z1 + 2
          }, ss, ws)) return us
      }
      return function(ss, ws, Gs) {
        const {
          eastWest: us,
          northSouth: ns
        } = In;
        switch (ss.kind) {
          case "outside":
            return en;
          case "street": {
            const ws = ss.segment * Du + ru,
              Gs = ss.line * Du;
            return {
              kind: "street",
              box: "eastWest" === ss.axis ? Hn(ws, Gs, Du - ru, ru) : Hn(Gs, ws, ru, Du - ru),
              street: In[ss.axis][ss.line],
              block: 100 * (ss.segment + 1)
            }
          }
          case "junction": {
            const cs = Hn(ss.column * Du, ss.row * Du, ru, ru),
              Es = [us[ss.row], ns[ss.column]],
              Ks = "street" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) ? Gs.street : "junction" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) ? Gs.along : null,
              bs = Ks && Es.includes(Ks) ? Ks : Math.abs(Math.sin(ws)) > Math.abs(Math.cos(ws)) ? Es[0] : Es[1];
            return {
              kind: "junction",
              box: cs,
              along: bs,
              cross: bs === Es[0] ? Es[1] : Es[0]
            }
          }
          case "plot": {
            const ws = ss.column * Du + ru + ss.dx * ru,
              Gs = ss.row * Du + ru + ss.dz * ru,
              ns = 0 === ss.dz;
            return {
              kind: "plot",
              box: Hn(ws, Gs, ru, ru),
              plotId: (cs = (gu + ws) / ru, Es = (gu + Gs) / ru, Tn || (Tn = new Map(eu().map(((ss, ws) => {
                let {
                  chunk: Gs
                } = ss;
                return [`${Gs[0]},${Gs[2]}`, ws + 1]
              })))), Tn.get(`${cs},${Es}`)),
              number: Bn(ss.column, 0 === ss.dx ? 30 : 70, ns),
              street: us[ns ? ss.row : ss.row + 1],
              neighbourhood: ss.neighbourhood
            }
          }
          case "tile": {
            const {
              column: ws,
              row: Gs,
              district: ns
            } = ss;
            return {
              kind: "tile",
              box: Hn(ws * Du + ru, Gs * Du + ru, Du - ru, Du - ru),
              district: ns,
              number: Bn(ws, 50, !0),
              street: us[Gs]
            }
          }
        }
        var cs, Es
      }(function(ss, ws) {
        const Gs = ss - gu,
          us = ws - gu;
        if (Gs < 0 || us < 0 || Gs >= yu || us >= yu) return {
          kind: "outside"
        };
        const ns = Math.floor(Gs / Du),
          cs = Math.floor(us / Du),
          Es = Gs - ns * Du - ru,
          Ks = us - cs * Du - ru;
        if (Es < 0 && Ks < 0) return {
          kind: "junction",
          column: ns,
          row: cs
        };
        if (Ks < 0) return {
          kind: "street",
          axis: "eastWest",
          line: cs,
          segment: ns
        };
        if (Es < 0) return {
          kind: "street",
          axis: "northSouth",
          line: ns,
          segment: cs
        };
        const bs = zu[cs][ns];
        return "residential" === bs.kind ? {
          kind: "plot",
          column: ns,
          row: cs,
          dx: Math.floor(Es / ru),
          dz: Math.floor(Ks / ru),
          neighbourhood: bs.name
        } : {
          kind: "tile",
          column: ns,
          row: cs,
          district: bs.district
        }
      }(ss, ws), Gs, us)
    }

    function Sn(ss) {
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
    const tn = lu.i.zo,
      Rn = {
        origin: gu,
        size: yu,
        Cw: -2 * tn,
        mw: 4 * tn
      },
      Wn = new Set(["quarry", "industry"]);
    const Vn = {
        origin: 1562 * tn,
        size: 13 * tn,
        Cw: 0,
        mw: 5 * tn
      },
      Ln = Gs.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var pn = Gs(42581),
      vn = Gs(42672),
      Yn = Gs(43646),
      an = Gs(43644),
      fn = Gs(868);
    const Nn = lu.i.zo;
    class Xn {
      constructor(ss, ws, Gs) {
        this.api = ss, this.map = ws, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Nn, Nn), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.SP = !1, this.ids = new Uint16Array(Nn * Nn), this.tops = new Int32Array(Nn * Nn), this.edgeIds = new Uint16Array(Nn), this.edgeTops = new Int32Array(Nn), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ss => {
          this.cancelIdle = null;
          let ws = !1;
          const Gs = performance.now();
          let us = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const ns of this.order) {
              if (!this.readVersions(ns)) continue;
              const cs = !ss.didTimeout && ss.timeRemaining() < 2;
              if (!us && (cs || performance.now() - Gs > 6)) {
                ws = !0;
                break
              }
              us = !1, this.versions.set(this.current, ns * this.layers), this.paint(ns % this.columns, Math.floor(ns / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(ws ? 0 : 500)
        };
        const {
          origin: us,
          size: ns,
          Cw: cs,
          mw: Es
        } = ws.area;
        this.columns = ns / Nn, this.lowestLayer = cs / Nn, this.layers = (Es - cs) / Nn, this.plots = new Set(Gs.map((ss => {
          let {
            chunkX: ws,
            chunkZ: Gs
          } = ss;
          return Gs * this.columns + ws
        }))), this.heights = new Int32Array(ns * ns).fill(Yn.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = ns, this.canvas.height = ns, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Gs.length ? (this.focusOn(us + ns / 2, us + ns / 2), Promise.all([(0, an.e)(), this.drawBakedMap()]).then((ss => {
          let [ws] = ss;
          this.colours = {
            lookup: ws,
            drawn: ws.getDrawnIds()
          }
        }), (ss => {
          console.error("Greenville map: block colours failed to load", ss)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ss) {
        this.host = ss, null === ss || void 0 === ss || ss.replaceChildren(this.canvas)
      }
      focusOn(ss, ws) {
        const {
          columns: Gs
        } = this, {
          origin: us
        } = this.map.area, ns = Math.min(Gs - 1, Math.max(0, Math.floor((ss - us) / Nn))), cs = Math.min(Gs - 1, Math.max(0, Math.floor((ws - us) / Nn)));
        ns === this.focus.column && cs === this.focus.row || (this.focus = {
          column: ns,
          row: cs
        }, this.order = [...this.plots].sort(((ss, ws) => Math.hypot(ss % Gs - ns, Math.floor(ss / Gs) - cs) - Math.hypot(ws % Gs - ns, Math.floor(ws / Gs) - cs))))
      }
      forget(ss, ws) {
        const Gs = ws * this.columns + ss;
        this.stale[Gs] = 1, this.versions.fill(NaN, Gs * this.layers, (Gs + 1) * this.layers)
      }
      dispose() {
        var ss, ws;
        null !== this.timer && clearTimeout(this.timer), null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.host = null, this.SP = !0, null === (ws = this.baked) || void 0 === ws || ws.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ss = await fetch(this.map.imageUrl);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          const ws = await createImageBitmap(await ss.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.SP) return void ws.close();
          this.baked = ws, this.context.drawImage(ws, 0, 0)
        } catch (ss) {
          console.error("Greenville map: the baked map failed to load", ss)
        }
      }
      schedule(ss) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, fn.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), ss)
      }
      readVersions(ss) {
        const {
          origin: ws
        } = this.map.area, Gs = ws / Nn + ss % this.columns, us = ws / Nn + Math.floor(ss / this.columns);
        let ns = !1;
        for (let Es = 0; Es < this.layers; Es++) {
          var cs;
          const ws = null !== (cs = this.api.getChunkVersion(Gs, this.lowestLayer + Es, us)) && void 0 !== cs ? cs : 0;
          this.current[Es] = ws, ns ||= ws !== this.versions[ss * this.layers + Es]
        }
        return ns
      }
      repaintIfPainted(ss, ws) {
        const Gs = ws * this.columns + ss;
        ss < this.columns && ws < this.columns && 1 === this.painted[Gs] && this.versions.fill(NaN, Gs * this.layers, (Gs + 1) * this.layers)
      }
      storeHeights(ss, ws) {
        const {
          size: Gs
        } = this.map.area;
        let us = !1,
          ns = !1;
        for (let cs = 0; cs < this.ids.length; cs++) {
          const Es = cs % Nn,
            Ks = Math.floor(cs / Nn),
            bs = (ws * Nn + Ks) * Gs + ss * Nn + Es,
            os = 0 === this.ids[cs] ? Yn.e : this.tops[cs];
          this.heights[bs] !== os && (us ||= Es === Nn - 1, ns ||= Ks === Nn - 1, this.heights[bs] = os)
        }
        us && this.repaintIfPainted(ss + 1, ws), ns && this.repaintIfPainted(ss, ws + 1)
      }
      readEdgeHeights(ss, ws, Gs, us, ns) {
        const {
          origin: cs,
          size: Es,
          Cw: Ks,
          mw: bs
        } = this.map.area;
        this.api.readColumnTops(ss, ws, Gs, us, Ks, bs, ns, this.edgeIds, this.edgeTops);
        const os = Gs - ss;
        for (let Zs = 0; Zs < Nn; Zs++) {
          const Gs = (ws - cs + Math.floor(Zs / os)) * Es + ss - cs + Zs % os;
          this.heights[Gs] = 0 === this.edgeIds[Zs] ? Yn.e : this.edgeTops[Zs]
        }
      }
      paint(ss, ws, Gs, us) {
        const {
          origin: ns,
          size: cs,
          Cw: Es,
          mw: Ks
        } = this.map.area, bs = ws * this.columns + ss, os = 1 === this.stale[bs];
        this.stale[bs] = 0;
        const Zs = ns + ss * Nn,
          Us = ns + ws * Nn,
          Ps = cs - (ss + 1) * Nn,
          {
            ids: xs,
            tops: qs,
            heights: ks
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(os && (this.context.clearRect(Ps, ws * Nn, Nn, Nn), this.baked && this.context.drawImage(this.baked, Ps, ws * Nn, Nn, Nn, Ps, ws * Nn, Nn, Nn), xs.fill(0), this.storeHeights(ss, ws)));
        this.painted[bs] = 1, this.api.readColumnTops(Zs, Us, Zs + Nn, Us + Nn, Es, Ks, us, xs, qs), this.storeHeights(ss, ws), this.plots.has(bs - 1) || this.readEdgeHeights(Zs - 1, Us, Zs, Us + Nn, us), this.plots.has(bs - this.columns) || this.readEdgeHeights(Zs, Us - 1, Zs + Nn, Us, us);
        const Qs = this.image.data;
        for (let Ms = 0; Ms < Nn; Ms++)
          for (let us = 0; us < Nn; us++) {
            const ns = 4 * (Ms * Nn + Nn - 1 - us),
              Es = xs[Ms * Nn + us];
            if (0 === Es) {
              Qs[ns + 3] = 0;
              continue
            }
            const Ks = ss * Nn + us,
              bs = ws * Nn + Ms;
            Gs.drawPixel(Qs, ns, Es, qs[Ms * Nn + us], ks[(bs - 1) * cs + Ks], ks[bs * cs + Ks - 1])
          }
        this.context.putImageData(this.image, Ps, ws * Nn)
      }
    }
    const An = 5 * Math.PI / 180,
      dn = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class sc {
      constructor(ss) {
        this.onTerrainHost = ss, this.terrainHost = null, this.Xo = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...dn
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ss => {
          this.terrainHost = ss, this.onTerrainHost()
        }, this.mountWorld = ss => {
          var ws;
          this.Xo = ss, this.written = {
            ...dn
          }, null === (ws = this.worldResize) || void 0 === ws || ws.disconnect(), this.worldResize = null, ss && (this.worldResize = new ResizeObserver((ss => {
            let [ws] = ss;
            this.worldPx = {
              width: ws.contentRect.width,
              height: ws.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ss))
        }, this.mountArrow = ss => {
          var ws;
          this.arrowTrack = ss, this.arrow = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".GreenvilleNavArrow")) && void 0 !== ws ? ws : null, this.written = {
            ...dn
          }
        }, this.mountGoal = ss => {
          this.goalTrack = ss, ss && (ss.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ss) {
        this.goal = ss, this.goalTrack && (this.goalTrack.hidden = null === ss), this.written.left = NaN
      }
      write(ss, ws, Gs, us, ns, cs, Es) {
        const {
          Xo: Ks,
          arrowTrack: bs,
          arrow: os,
          written: Zs
        } = this;
        if (!Ks || !bs || !os) return;
        const Us = Math.abs(Math.atan2(Math.sin(Gs - Zs.heading), Math.cos(Gs - Zs.heading))),
          Ps = cs !== Zs.scale,
          {
            width: xs,
            height: qs
          } = this.worldPx,
          ks = Ps || !(Math.hypot((us - Zs.left) * xs, (ns - Zs.top) * qs) < 1),
          Qs = Ps || !(Math.hypot(ss - Zs.u, ws - Zs.v) * Math.min(xs, qs) * cs < 1);
        ks && (this.written.left = us, this.written.top = ns, Ks.style.transform = `translate(${100*us}%, ${100*ns}%) scale(${cs})`, this.writeGoal(us, ns, cs)), Qs && (this.written.u = ss, this.written.v = ws, bs.style.transform = `translate(${100*ss}%, ${100*ws}%)`), (Ps || Us >= An) && (os.style.transform = `translate(-50%, -50%) scale(${1/cs}) rotate(${180+180*Gs/Math.PI}deg)`, this.written.heading = Gs), Ps && (Ks.style.setProperty("--greenville-map-unzoom", String(1 / cs)), Ks.style.setProperty("--greenville-map-fade", String(Es)), this.written.scale = cs)
      }
      writeGoal(ss, ws, Gs) {
        const {
          goal: us,
          goalTrack: ns
        } = this;
        if (!us || !ns) return;
        const cs = ss + us[0] * Gs - .5,
          Es = ws + us[1] * Gs - .5,
          Ks = Math.min(1, .4 / Math.max(Math.abs(cs), Math.abs(Es)));
        ns.style.transform = `translate(${100*(.5+cs*Ks)}%, ${100*(.5+Es*Ks)}%)`
      }
    }
    const wc = "greenvilleNavAddress",
      Gc = "greenvilleNavPlots",
      uc = "greenvilleNavMarkers",
      nc = {
        kind: "outside"
      };
    class cc {
      constructor(ss, ws, Gs, us) {
        this.map = ss, this.publishAddress = ws, this.publishPlots = Gs, this.publishMarkers = us, this.address = nc, this.addressKey = Sn(nc), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = vn.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new sc(this.placeTerrain), this.fullMap = new sc(this.placeTerrain);
        const {
          origin: ns,
          size: cs
        } = ss.area;
        this.logLocalScale = Math.log(cs / 80), this.plots = {
          plots: (ss.city ? eu() : []).map(((ss, ws) => {
            let {
              chunk: Gs,
              facing: us
            } = ss;
            return {
              plotId: ws + 1,
              chunkX: Gs[0] - ns / lu.i.zo,
              chunkZ: Gs[2] - ns / lu.i.zo,
              facing: us,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ss) {
        this.terrain = new Xn(ss, this.map, this.plots.plots)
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
          origin: ws,
          size: Gs
        } = this.map.area;
        this.minimap.setGoal(ss && [(ws + Gs - ss.x) / Gs, (ss.z - ws) / Gs])
      }
      Wo(ss) {
        const ws = [...this.plots.plots];
        for (const [cs, Es, Ks] of "plotsAll" === ss[0] ? ss[1] : [ss[1]]) {
          const ss = ws[cs - 1];
          var Gs;
          if (ss.state === Es && ss.mine === Ks || (ws[cs - 1] = {
              ...ss,
              state: Es,
              mine: Ks
            }), ss.state !== Es) null === (Gs = this.terrain) || void 0 === Gs || Gs.forget(ss.chunkX, ss.chunkZ)
        }
        this.plots = {
          plots: ws,
          animate: "plotsOne" === ss[0]
        };
        const us = ws.find((ss => ss.mine)),
          ns = this.map.area.origin / lu.i.zo;
        this.homeGate = us ? function(ss, ws, Gs) {
          const us = ss[0] * mu,
            ns = ss[2] * mu,
            cs = mu / 2 + .5;
          return "north" === ws ? [us + cs, ns - Gs] : [us + mu - cs, ns + mu + Gs]
        }([us.chunkX + ns, 0, us.chunkZ + ns], us.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ss) {
        this.markers = ss.map((ss => {
          const [ws, Gs] = [this.toMapUnits(ss[2]), this.toMapUnits(ss[3])];
          return "mapPlace" === ss[0] ? {
            kind: "place",
            place: ss[1],
            x: ws,
            z: Gs
          } : {
            kind: "npc",
            face: null === ss[1] ? "npc" : `npc_${ss[1]}`,
            x: ws,
            z: Gs
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ss) {
        ss !== this.fullMapOpen && (this.fullMapOpen = ss, this.fullMapZoom = vn.d, this.placeTerrain())
      }
      setFullMapZoom(ss) {
        this.fullMapZoom = ss
      }
      frame(ss, ws, Gs) {
        if (!ws) return;
        const us = Math.floor(ws[0]),
          ns = Math.floor(ws[1]),
          cs = Math.floor(ws[2]),
          {
            origin: Es,
            size: Ks
          } = this.map.area;
        if (us !== this.block.x || ns !== this.block.y || cs !== this.block.z) {
          us === this.block.x && cs === this.block.z || (this.terrain.focusOn(us, cs), this.address = hn(us, cs, ss.cameraHeading, this.address)), this.block = {
            x: us,
            y: ns,
            z: cs
          };
          const ws = this.map.city && (bs = this.address, os = ns, Zs = this.inSewers, !(os >= (Zs ? -1 : -3)) && ("street" === bs.kind || "junction" === bs.kind || "tile" === bs.kind && !Wn.has(bs.district))),
            Gs = Sn(this.address);
          Gs === this.addressKey && ws === this.inSewers || (this.addressKey = Gs, this.inSewers = ws, this.publishAddress(this.address))
        }
        var bs, os, Zs;
        const Us = performance.now(),
          Ps = function(ss, ws, Gs, us) {
            return !ss || us || "tile" === ws.kind && "quarry" === ws.district ? 1 : Gs || "plot" !== ws.kind && "tile" !== ws.kind ? 0 : 1
          }(this.map.city, this.address, Gs, this.inSewers);
        if (this.zoom !== Ps) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ss = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Us - this.lastFrameMs) / 150);
          this.zoom += (Ps - this.zoom) * (Number.isNaN(ss) ? 1 : ss), Math.abs(Ps - this.zoom) < .002 && (this.zoom = Ps)
        }
        this.lastFrameMs = Us;
        const xs = (Es + Ks - ws[0]) / Ks,
          qs = (ws[2] - Es) / Ks,
          ks = ss.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ss,
            x: ws,
            y: Gs
          } = this.fullMapZoom;
          this.fullMap.write(xs, qs, ks, ws, Gs, ss, 0)
        } else if (this.isMapShown()) {
          const ss = Math.exp(this.zoom * this.logLocalScale),
            ws = xs + (.5 - xs) * this.zoom - xs * ss,
            Gs = qs + (.5 - qs) * this.zoom - qs * ss;
          this.minimap.write(xs, qs, ks, ws, Gs, ss, this.zoom)
        }
      }
      toMapUnits(ss) {
        return (ss - this.map.area.origin) / lu.i.zo
      }
    }
    const Ec = yu / lu.i.zo,
      Jc = `matrix(-1 0 0 1 ${Ec} 0)`,
      Kc = .08,
      jc = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      bc = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      oc = {
        quarry: Bu.mining,
        industry: Bu.demolition,
        market: Bu.market,
        lumberMill: Bu.woodcutting,
        farm: Bu.farming,
        dealership: "Light Blue Car"
      },
      Zc = {
        drillBay: Bu.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Bu.demolition,
        farmField: Bu.farming,
        woods: Bu.woodcutting
      },
      Uc = zu.flatMap(((ss, ws) => ss.map(((ss, Gs) => ({
        tile: ss,
        x: 1 + 3 * Gs,
        z: 1 + 3 * ws
      }))))),
      Pc = Uc.flatMap((ss => {
        let {
          tile: ws,
          x: Gs,
          z: us
        } = ss;
        return "residential" === ws.kind ? [] : [{
          tile: ws,
          x: Gs,
          z: us
        }]
      })),
      xc = Uc.flatMap((ss => {
        let {
          tile: ws,
          x: Gs,
          z: us
        } = ss;
        return "residential" === ws.kind ? [{
          name: ws.name,
          x: Gs,
          z: us
        }] : []
      })),
      qc = [...In.eastWest, ...In.northSouth],
      kc = {
        "--greenville-sewers-fog": 32 / (2 * yu) * 100 + "%"
      },
      Qc = {
        "--greenville-map-tile": 2 / Ec * 100 + "cqw"
      };

    function Mc(ss, ws) {
      return {
        left: (Ec - ss) / Ec * 100 + "%",
        top: ws / Ec * 100 + "%"
      }
    }

    function lc(ss) {
      let {
        axis: ws,
        line: Gs
      } = ss;
      const us = .3,
        ns = 3 * Gs + us,
        cs = Ec - .6;
      return "eastWest" === ws ? {
        x: us,
        y: ns,
        width: cs,
        height: .4
      } : {
        x: ns,
        y: us,
        width: .4,
        height: cs
      }
    }

    function Cc(ss) {
      let {
        controller: ws,
        full: Gs = !1
      } = ss;
      const us = Gs ? ws.fullMap : ws.minimap;
      (0, ls.k)(Gc, null), (0, ls.k)(wc, null);
      const ns = ws.isInSewers(),
        {
          plots: cs,
          animate: Es
        } = ws.getPlots(),
        {
          city: Ks
        } = ws.map;
      return (0, gs.jsxs)("div", {
        className: qs()("GreenvilleNavMap", {
          Full: Gs,
          Sewers: ns
        }),
        style: Gs ? Qc : void 0,
        children: [(0, gs.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: us.mountWorld,
          children: (0, gs.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Ks && (0, gs.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Ec} ${Ec}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, gs.jsxs)("g", {
                transform: Jc,
                children: [(0, gs.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Ec,
                  height: Ec
                }), qc.map((ss => (0, gs.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...lc(ss)
                }, ss.name))), Pc.map((ss => {
                  let {
                    tile: ws,
                    x: Gs,
                    z: us
                  } = ss;
                  return (0, gs.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": ws.district,
                    x: Gs,
                    y: us,
                    width: 2,
                    height: 2
                  }, ws.district)
                })), cs.map((ss => (0, gs.jsx)(rc, {
                  plot: ss,
                  animate: Es
                }, ss.plotId)))]
              })
            }), (0, gs.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: us.mountTerrain
            }), Ks && (0, gs.jsxs)(gs.Fragment, {
              children: [(0, gs.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Ec} ${Ec}`,
                preserveAspectRatio: "none",
                children: (0, gs.jsx)("g", {
                  transform: Jc,
                  children: cs.map((ss => (0, gs.jsx)("rect", {
                    className: qs()("GreenvilleNavLot", {
                      Vacant: "vacant" === ss.state,
                      Loading: "loading" === ss.state,
                      Mine: ss.mine
                    }),
                    x: ss.chunkX + Kc,
                    y: ss.chunkZ + Kc,
                    width: .84,
                    height: .84
                  }, ss.plotId)))
                })
              }), ns && (0, gs.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Ln,
                alt: "",
                draggable: !1
              }), Pc.map((ss => {
                let {
                  tile: ws,
                  x: Gs,
                  z: us
                } = ss;
                const ns = oc[ws.district];
                return ns && (0, gs.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Mc(Gs + 1, us + 1),
                  children: (0, gs.jsx)(Qs.e, {
                    itemName: ns,
                    amount: 0
                  })
                }, ws.district)
              })), Gs && (0, gs.jsx)(mc, {}), (0, gs.jsx)(gc, {
                controller: ws
              })]
            }), (0, gs.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: us.mountArrow,
              children: [ns && (0, gs.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: kc
              }), (0, gs.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, gs.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, gs.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), cs.map((ss => ss.mine && (0, gs.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Mc(ss.chunkX + .5, ss.chunkZ + ("north" === ss.facing ? 0 : 1)),
              children: (0, gs.jsx)(gw.e, {
                name: "house"
              })
            }, ss.plotId)))]
          })
        }), !Gs && (0, gs.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: ws.minimap.mountGoal,
          children: (0, gs.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, gs.jsx)(gw.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function mc() {
      return (0, gs.jsxs)(gs.Fragment, {
        children: [Pc.map((ss => {
          let {
            tile: ws,
            x: Gs,
            z: us
          } = ss;
          return (0, gs.jsx)("span", {
            className: qs()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: ws.district in oc
            }),
            style: Mc(Gs + 1, us + 1),
            children: Ou[ws.district]
          }, ws.district)
        })), xc.map((ss => {
          let {
            name: ws,
            x: Gs,
            z: us
          } = ss;
          return (0, gs.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Mc(Gs + 1, us + 1),
            children: ws
          }, ws)
        }))]
      })
    }

    function gc(ss) {
      let {
        controller: ws
      } = ss;
      return (0, ls.k)(uc, null), (0, gs.jsx)(gs.Fragment, {
        children: ws.getMarkers().map(((ss, ws) => (0, gs.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Mc(ss.x, ss.z),
          children: ["npc" === ss.kind && (0, gs.jsx)(pn.d, {
            icon: ss.face
          }), "place" === ss.kind && (0, gs.jsx)(Qs.e, {
            itemName: Zc[ss.place],
            amount: 0
          })]
        }, ws)))
      })
    }
    const rc = (0, ns.memo)((function(ss) {
      let {
        plot: ws,
        animate: Gs
      } = ss;
      const us = (0, ns.useRef)(null),
        cs = (0, ns.useRef)(ws.state),
        Es = (0, ns.useRef)(null);
      return (0, ns.useLayoutEffect)((() => {
        var ss;
        const ns = cs.current;
        cs.current = ws.state, ns !== ws.state && (null === (ss = Es.current) || void 0 === ss || ss.cancel(), Gs && !(0, Zs.b)() && ("built" === ws.state ? Es.current = us.current.animate(jc, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === ws.state && (Es.current = us.current.animate(bc, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [ws.state]), (0, ns.useEffect)((() => () => {
        var ss;
        null === (ss = Es.current) || void 0 === ss || ss.cancel()
      }), []), (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: ws.chunkX + Kc,
          y: ws.chunkZ + Kc,
          width: .84,
          height: .84
        }), (0, gs.jsx)("rect", {
          ref: us,
          className: qs()("GreenvilleNavPlotRoof", {
            Loading: "loading" === ws.state,
            Built: "built" === ws.state,
            Mine: ws.mine
          }),
          x: ws.chunkX + Kc,
          y: ws.chunkZ + Kc,
          width: .84,
          height: .84
        })]
      })
    }));

    function Dc(ss) {
      let {
        controller: ws,
        nav: Gs
      } = ss;
      const us = (0, ls.k)(gn, ws.getView()),
        {
          t: cs
        } = (0, Ts.B)(),
        Es = (0, ns.useRef)(null);
      return (0, gs.jsx)(ew, {
        open: us.open,
        onDismiss: ws.dismiss,
        title: cs("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, gs.jsxs)("div", {
          ref: Es,
          className: "GreenvilleMapFrame",
          children: [(0, gs.jsx)(Cc, {
            controller: Gs,
            full: !0
          }), (0, gs.jsx)(yc, {
            frame: Es,
            nav: Gs
          })]
        })
      })
    }

    function yc(ss) {
      let {
        frame: ws,
        nav: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)(), cs = (0, Fn.e)(ws, !0, "", 1);
      return (0, ns.useEffect)((() => {
        Gs.setFullMapZoom(cs.view)
      }), [Gs, cs.view]), (0, gs.jsx)(yn.b, {
        zoom: cs,
        zoomInLabel: us("greenvilleGame:mapZoomIn"),
        zoomOutLabel: us("greenvilleGame:mapZoomOut")
      })
    }
    var Fc = Gs(1773);

    function zc(ss) {
      let {
        controller: ws,
        onOpen: Gs
      } = ss;
      const [us, cs] = (0, ns.useState)((() => ws.isMapShown()));
      (0, ls.i)(wc, (() => {
        cs(ws.isMapShown())
      }));
      const Es = (0, Ms.e)(),
        {
          isTouchScreen: Ks
        } = (0, Bs.t)(["isTouchScreen"]),
        {
          t: bs
        } = (0, Ts.B)(),
        [os, Zs] = (0, ns.useState)(null);
      return function(ss) {
        (0, ns.useLayoutEffect)((() => {
          if (!ss) return;
          const ws = ss.closest(".GreenvilleHudColumnStack"),
            Gs = new ResizeObserver((() => {
              ss.offsetWidth > 0 && ws.style.setProperty("--greenville-map-width", `${ss.offsetWidth}px`)
            }));
          return Gs.observe(ss), () => {
            Gs.disconnect()
          }
        }), [ss])
      }(os), (0, gs.jsx)("div", {
        className: qs()("GreenvilleNavRoom", {
          Hidden: Es || !us
        }),
        children: (0, gs.jsxs)("button", {
          ref: Zs,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": bs("greenvilleGame:map"),
          ...(0, Fc.f)(Gs, "pointerup"),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          children: [(0, gs.jsx)(Cc, {
            controller: ws
          }), (0, gs.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Ks && (0, gs.jsx)(gw.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Ks && (0, gs.jsx)(Hs.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Oc = Gs.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ic = Gs.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      ec = {
        area: Rn,
        imageUrl: Oc,
        city: !0
      },
      Bc = {
        area: Vn,
        imageUrl: Ic,
        city: !1
      };

    function Hc(ss) {
      return ss >= 75 ? "face-smile" : ss >= 50 ? "face-diagonal-mouth" : ss >= 25 ? "face-worried" : "face-dizzy"
    }

    function Tc(ss) {
      const ws = Math.round(ss);
      return `${ws>0?"+":""}${ws}%`
    }

    function hc(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(Zu, null);
      const Gs = ws.getMood();
      return Gs ? (0, gs.jsx)(ks.h, {
        placement: "statBars",
        children: (0, gs.jsx)(Sc, {
          mood: Gs
        })
      }) : null
    }

    function Sc(ss) {
      let {
        mood: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)(), us = function(ss) {
        const [, ws] = (0, ns.useState)(0);
        return (0, ns.useEffect)((() => {
          const Gs = ss - performance.now();
          if (Gs <= 0) return;
          const us = window.setTimeout((() => {
            ws((ss => ss + 1))
          }), Gs);
          return () => {
            window.clearTimeout(us)
          }
        }), [ss]), ss > performance.now()
      }(ws.restedEndsAt), {
        energy: cs,
        breakEvenEnergy: Es,
        luckPercent: Ks
      } = ws, bs = null !== Ks && void 0 !== Ks ? Ks : ws.earningsPercent;
      return (0, gs.jsxs)("div", {
        className: qs()("GreenvilleMoodChip", {
          Exhausted: cs < 25,
          Rested: us,
          Tired: !us && cs < Es && cs >= 25,
          Drained: !us && cs < 25
        }),
        role: "img",
        "aria-label": Gs("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(cs)
        }),
        children: [(0, gs.jsx)(gw.e, {
          name: Hc(cs),
          className: "GreenvilleMoodChipFace"
        }), us && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Gs("greenvilleGame:moodRestedGlyph")
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Es}%`
          },
          children: [(0, gs.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, gs.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,cs))/100})`
              }
            })
          }), (0, gs.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Ks && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, gs.jsx)(Qs.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, gs.jsxs)("span", {
          className: qs()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(bs) > 0,
            Negative: Math.round(bs) < 0
          }),
          children: [null !== Ks && (0, gs.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Gs("greenvilleGame:luck")
          }), Tc(bs)]
        }), ws.adBoosted && (0, gs.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, gs.jsx)(gw.e, {
            name: "bolt"
          })
        })]
      })
    }

    function tc(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(ou, null);
      const Gs = ws.getPlace();
      return "hudHome" !== (null === Gs || void 0 === Gs ? void 0 : Gs.kind) || null === Gs.runStartedAt ? null : (0, gs.jsx)(ks.h, {
        placement: "topCentre",
        children: (0, gs.jsx)(Rc, {
          startedAt: Gs.runStartedAt
        })
      })
    }

    function Rc(ss) {
      let {
        startedAt: ws
      } = ss;
      const Gs = Math.max(0, Math.floor(-(0, sn.g)(ws)));
      return (0, gs.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, gs.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Gs / 60), ":", String(Gs % 60).padStart(2, "0")]
        })
      })
    }
    const Wc = "greenvilleSmugglerView",
      Vc = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Lc extends Mw {
      constructor(ss, ws, Gs, us) {
        super(Vc, ss, ws), this.onBought = us, this.purchases = void 0, this.day = 0, this.select = ss => {
          this.set({
            ...this.getView(),
            selected: ss
          })
        }, this.buy = ss => {
          const ws = this.getView();
          ws.open && this.purchases.eo() && !ws.soldOutSlots.includes(ss) && this.purchases.push([this.day, ss])
        }, this.purchases = new kw(((ss, ws) => {
          let [us, ns] = ss;
          Gs(us, ns, ws)
        }), (() => {}))
      }
      Wo(ss) {
        if ("close" === ss[0]) return void this.close();
        const [ws, Gs, us, ns, cs, Es] = ss;
        null !== Es && this.purchases.takeAnswer(Es[0]);
        const Ks = this.getView();
        if ("update" === ws && !Ks.open) return;
        this.day = Gs;
        const bs = us.findIndex(((ss, ws) => !cs.includes(ws)));
        let os = "update" === ws ? Ks : Vc;
        if (null !== Es) {
          const [, ss, ws] = Es;
          os = {
            statusKey: null === ss ? ws : "greenvilleGame:smugglerBought",
            boughtSlot: ss
          }
        }
        const Zs = {
          open: !0,
          deals: us,
          soldOutSlots: cs,
          selected: Ks.open ? Ks.selected : Math.max(0, bs),
          rotatesAtMs: Date.now() + ns,
          statusKey: os.statusKey,
          boughtSlot: os.boughtSlot
        };
        "open" === ws ? this.show(Zs) : this.set(Zs), null !== Es && null !== Es[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var pc = Gs(42684);
    const vc = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Yc(ss) {
      let {
        deal: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)(), [us, ns] = ws;
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)(Ow, {
          item: us
        }), ns > 1 && ` ${Gs("greenvilleGame:smugglerAmount",{amount:ns})}`]
      })
    }

    function ac(ss, ws) {
      return ss.boughtSlot === ws ? "bought" : ss.soldOutSlots.includes(ws) ? "soldOut" : "forSale"
    }

    function fc(ss) {
      let [, , ws, Gs] = ss;
      return ws < Gs
    }

    function Nc(ss) {
      let {
        state: ws,
        deal: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)(gs.Fragment, {
        children: ["bought" === ws && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: us("greenvilleGame:smugglerJustBought")
        }), "soldOut" === ws && (0, gs.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: us("greenvilleGame:smugglerSoldOut")
        }), "forSale" === ws && fc(Gs) && (0, gs.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, gs.jsx)(gw.e, {
            name: "cloud-fog"
          }), us("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Xc = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Ac(ss) {
      let {
        view: ws,
        gold: Gs,
        controller: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), cs = ws.selected, Es = ws.deals[cs], [Ks, , bs, os] = Es, Zs = ac(ws, cs), Us = bs > Gs;
      return (0, gs.jsxs)(hw, {
        icon: (0, gs.jsx)(Iw, {
          item: Ks
        }),
        name: (0, gs.jsx)(Yc, {
          deal: Es
        }),
        badges: (0, gs.jsx)(Nc, {
          state: Zs,
          deal: Es
        }),
        children: [(0, gs.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, gs.jsxs)("div", {
            children: [(0, gs.jsx)("dt", {
              children: ns("greenvilleGame:smugglerPrice")
            }), (0, gs.jsx)("dd", {
              children: (0, gs.jsx)(nG, {
                amount: bs,
                fullAmount: "forSale" === Zs ? os : bs,
                held: "forSale" === Zs ? Gs : void 0
              })
            })]
          })
        }), (0, gs.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Zs && Us && (0, gs.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ns("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, gs.jsx)(rw.q, {
            disabled: "forSale" !== Zs || Us,
            onClick: () => {
              us.buy(cs)
            },
            children: ns(Xc[Zs])
          })]
        })]
      })
    }

    function dc(ss) {
      var ws;
      let {
        controller: Gs
      } = ss;
      const us = (0, ls.k)(Wc, Gs.getView()),
        ns = Kw(),
        {
          t: cs
        } = (0, Ts.B)(),
        Es = (0, pc.d)(vc, us.rotatesAtMs, us.open);
      return 0 === us.deals.length ? null : (0, gs.jsxs)(ew, {
        open: us.open,
        onDismiss: Gs.dismiss,
        title: cs("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, gs.jsx)(EG, {
          children: (0, gs.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Es
          })
        }),
        status: {
          speaker: cs("greenvilleGame:smugglerName"),
          line: cs(null !== (ws = us.statusKey) && void 0 !== ws ? ws : "greenvilleGame:smugglerIntro")
        },
        children: [(0, gs.jsx)(Hw, {
          roomy: !0,
          children: us.deals.map(((ss, ws) => {
            const [cs, , Es] = ss, Ks = ac(us, ws);
            return (0, gs.jsxs)(Tw, {
              icon: (0, gs.jsx)(Iw, {
                item: cs
              }),
              name: (0, gs.jsx)(Yc, {
                deal: ss
              }),
              selected: ws === us.selected,
              locked: "soldOut" === Ks,
              className: qs()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Ks
              }),
              onSelect: () => {
                Gs.select(ws)
              },
              children: [(0, gs.jsx)(Nc, {
                state: Ks,
                deal: ss
              }), (0, gs.jsx)(nG, {
                amount: Es,
                held: "forSale" === Ks ? ns : void 0,
                inTile: !0
              })]
            }, ws)
          }))
        }), (0, gs.jsx)(Ac, {
          view: us,
          gold: ns,
          controller: Gs
        })]
      })
    }
    var ic = Gs(37527);
    const sE = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      wE = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function GE(ss) {
      return ss ? `${ss.number}|${ss.street.name}` : ""
    }

    function uE(ss) {
      let {
        address: ws,
        large: Gs,
        rootRef: us
      } = ss;
      const cs = function(ss) {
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
        }(ws),
        Es = Gs && "plot" === ws.kind ? ws.neighbourhood : null,
        Ks = (0, ns.useRef)(null),
        bs = (0, ns.useRef)(null),
        os = (0, ns.useRef)(cs),
        Us = (0, ns.useRef)({
          large: Gs,
          top: 0,
          height: 0
        }),
        Ps = (0, ns.useRef)([]),
        xs = (0, ns.useRef)(null);
      (0, ns.useLayoutEffect)((() => {
        const ss = os.current;
        if (os.current = cs, (0, Zs.b)()) return;
        const ws = [];
        if (GE(ss[0]) !== GE(cs[0]) && ws.push(Ks.current.animate(sE, {
            duration: 180,
            easing: "ease-out"
          })), cs[1] && !ss[1] && ws.push(bs.current.animate(wE, {
            duration: 220,
            easing: "ease-out"
          })), ws.length > 0) {
          for (const ss of Ps.current) ss.cancel();
          Ps.current = ws
        }
      }), [GE(cs[0]), GE(cs[1])]), (0, ns.useLayoutEffect)((() => {
        var ss;
        const ws = us.current,
          ns = Us.current;
        Us.current = {
          large: Gs,
          top: ws.offsetTop,
          height: ws.offsetHeight
        }, ns.large === Gs || 0 === ns.height || 0 === ws.offsetHeight || (0, Zs.b)() || (null === (ss = xs.current) || void 0 === ss || ss.cancel(), xs.current = ws.animate([{
          transform: `translateY(${ns.top-ws.offsetTop}px) scale(${ns.height/ws.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Gs, Es, GE(cs[0]), GE(cs[1])]), (0, ns.useEffect)((() => {
        const ss = us.current,
          ws = new ResizeObserver((() => {
            Us.current = {
              ...Us.current,
              top: ss.offsetTop,
              height: ss.offsetHeight
            }
          }));
        return ws.observe(ss.parentElement), () => {
          var ss;
          ws.disconnect();
          for (const ws of Ps.current) ws.cancel();
          null === (ss = xs.current) || void 0 === ss || ss.cancel()
        }
      }), [us]);
      const [ks, Qs] = cs;
      return (0, gs.jsxs)("div", {
        ref: us,
        className: qs()("GreenvilleNavSign", {
          Large: Gs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Es && (0, gs.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Es
          }), (0, gs.jsx)(nE, {
            blade: ks,
            textRef: Ks
          })]
        }), Qs && (0, gs.jsx)("div", {
          ref: bs,
          className: "GreenvilleNavBlade",
          children: (0, gs.jsx)(nE, {
            blade: Qs
          })
        })]
      })
    }

    function nE(ss) {
      let {
        blade: ws,
        textRef: Gs
      } = ss;
      return (0, gs.jsxs)("span", {
        ref: Gs,
        className: "GreenvilleNavBladeText",
        children: [null !== ws.number && (0, gs.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: ws.number
        }), (0, gs.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [ws.street.shortName, " ", (0, gs.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: ws.street.suffix
          })]
        })]
      })
    }
    const cE = "4rem",
      EE = `translateY(${cE}) scale(1.4)`,
      JE = [{
        transform: EE,
        opacity: 0
      }, {
        transform: EE,
        opacity: 1,
        offset: .12
      }, {
        transform: EE,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      KE = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function jE(ss) {
      var ws;
      let {
        controller: Gs,
        nav: us
      } = ss;
      (0, ls.k)(ou, null), (0, ls.k)(wc, null);
      const {
        t: cs
      } = (0, Ts.B)(), Es = (0, Ms.e)(), Ks = (0, ns.useRef)(null), bs = (0, ns.useRef)(null), os = (0, ns.useRef)(null), Us = (0, ns.useRef)(null), Ps = (0, ns.useRef)(null), xs = (0, ns.useRef)(null), qs = (0, uG.f)("hiddenPlayerNames"), [Qs, Cs] = (0, ns.useState)(null), {
        top: ms,
        bottom: rs,
        belowToasts: Ds
      } = (0, ic.q)(Qs, Qs, !1, !0), ys = Gs.getPlace(), Fs = us.getAddress(), zs = us.isInSewers(), Os = ys && function(ss, ws, Gs, us, ns) {
        if (us) return {
          key: "sewers",
          name: ss("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (ws.kind) {
          case "hudTown":
            return "city" !== ws.place ? {
              key: ws.place,
              name: ss(`greenvilleGame:${ws.place}`),
              eyebrow: null
            } : "tile" === Gs.kind ? {
              key: `place|${Ou[Gs.district]}`,
              name: Ou[Gs.district],
              eyebrow: null
            } : "outside" === Gs.kind ? {
              key: "city|outside",
              name: ss("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Gs = Tu(ss, ws.place);
            return {
              key: `place|${Gs}`,
              name: Gs,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Gs = ws.isOwner ? ss("greenvilleGame:placeYourHouse") : ss("greenvilleGame:homePlayersHouse", {
                player: (0, Mu.g)(ws.ownerName, ns)
              }),
              us = `home|${ws.ownerName}|${ws.houseName}`;
            return null === ws.houseName ? {
              key: us,
              name: Gs,
              eyebrow: null
            } : {
              key: us,
              name: ws.houseName,
              eyebrow: Gs
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ss("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(cs, ys, Fs, zs, qs), Is = Os ? Os.key : null;
      (0, ns.useLayoutEffect)((() => {
        var ss, ws, Gs, us;
        if (null === Is) return null === (Gs = Us.current) || void 0 === Gs || Gs.cancel(), void(null === (us = Ps.current) || void 0 === us || us.cancel());
        if (Ks.current === Is) return;
        if (Ks.current = Is, Es) return;
        const ns = (0, Zs.b)();
        null === (ss = Us.current) || void 0 === ss || ss.cancel(), Us.current = bs.current.animate(ns ? KE : JE, {
          duration: ns ? 400 : 2200
        }), null === (ws = Ps.current) || void 0 === ws || ws.cancel(), !ns && os.current && (Ps.current = os.current.animate(function(ss) {
          const ws = `0 calc(${cE} + ${(1.4-1)*ss}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: ws,
            offset: .12
          }, {
            translate: ws,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(bs.current.offsetHeight), {
          duration: 2200
        }))
      }), [Is]), (0, ns.useLayoutEffect)((() => () => {
        var ss, ws;
        null === (ss = Us.current) || void 0 === ss || ss.cancel(), null === (ws = Ps.current) || void 0 === ws || ws.cancel(), ks.p.set(null)
      }), []);
      const es = Qs && rs;
      if ((0, ns.useLayoutEffect)((() => {
          ks.p.set(es)
        }), [es]), !ys) return null;
      let Bs = "outside" === Fs.kind || zs ? null : Fs;
      return !Os || "plot" !== Fs.kind && "tile" !== Fs.kind ? Os && Bs && (null === (ws = xs.current) || void 0 === ws ? void 0 : ws.key) === Os.key && (Bs = xs.current.address) : xs.current = {
        key: Os.key,
        address: Fs
      }, (0, gs.jsxs)("div", {
        ref: Cs,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === ms ? void 0 : `${ms}px`,
          "--greenville-toasts-clearance": null === Ds ? void 0 : `${Ds}px`
        },
        children: [Os && (0, gs.jsx)(bE, {
          title: Os,
          tagRef: bs,
          job: zs || "hudJob" !== ys.kind ? null : ys,
          home: zs || "hudHome" !== ys.kind ? null : ys,
          sewers: zs
        }), Bs && (0, gs.jsx)(uE, {
          address: Bs,
          large: !Os,
          rootRef: os
        })]
      })
    }

    function bE(ss) {
      let {
        title: ws,
        tagRef: Gs,
        job: us,
        home: ns,
        sewers: cs
      } = ss;
      return (0, gs.jsxs)("div", {
        ref: Gs,
        className: qs()("GreenvillePlaceTag", {
          Sewers: cs
        }),
        role: "status",
        children: [null !== ws.eyebrow && (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: ws.eyebrow
        }), (0, gs.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: ws.name
        }), us && (0, gs.jsx)(oE, {
          job: us
        }), ns && (0, gs.jsx)(UE, {
          home: ns
        })]
      })
    }

    function oE(ss) {
      let {
        job: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)(), {
        level: us,
        expInto: ns,
        expNeeded: cs
      } = ws, Es = 0 === cs;
      return (0, gs.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, gs.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, gs.jsx)(Qs.e, {
            itemName: Bu[ws.job],
            amount: 0
          })
        }), (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Gs("greenvilleGame:levelShort", {
            level: us
          })
        }), (0, gs.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Es ? 100 : Math.round(ns / cs * 100),
          children: (0, gs.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Es?1:Math.min(1,ns/cs)})`
            }
          })
        }), !Es && (0, gs.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Gw.e)(ns), "/", (0, Gw.e)(cs)]
        }), Es && (0, gs.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Gs("greenvilleGame:levelMax")
        }), null !== ws.status && (0, gs.jsx)(ZE, {
          status: ws.status
        })]
      })
    }

    function ZE(ss) {
      let {
        status: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      switch (ws.kind) {
        case "hudTier":
          return (0, gs.jsxs)("span", {
            className: qs()("GreenvillePlaceChip", {
              Locked: ws.locked
            }),
            children: [ws.locked && (0, gs.jsx)(gw.e, {
              name: "lock"
            }), Gs(`greenvilleGame:${ws.tierKey}`)]
          });
        case "hudBay":
          return (0, gs.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Gs("greenvilleGame:demolitionBayObject", {
              material: Gs(`greenvilleGame:${ws.materialKey}`),
              object: Gs(`greenvilleGame:${ws.objectKey}`)
            }), (0, gs.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, gs.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${ws.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, gs.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Gs("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, gs.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Gs("greenvilleGame:farmGoldenChance", {
              percent: ws.goldenPercent
            })
          })
      }
    }

    function UE(ss) {
      let {
        home: ws
      } = ss;
      const {
        t: Gs
      } = (0, Ts.B)();
      return ws.pvp || ws.parkour || !ws.visitorsAllowed ? (0, gs.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [ws.pvp && (0, gs.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Gs("greenvilleGame:houseChipPvp")
        }), ws.parkour && (0, gs.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Gs("greenvilleGame:houseChipParkour")
        }), !ws.visitorsAllowed && (0, gs.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, gs.jsx)(gw.e, {
            name: "lock"
          }), Gs("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const PE = "greenvilleTutorialView",
      xE = "target",
      qE = "home",
      kE = xw.b + 1e4,
      QE = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function ME(ss) {
      return null === ss ? "" : "jobs" === ss.kind ? ss.kind : `${ss.owner}|${ss.lineKey}|${ss.action}`
    }
    class lE {
      constructor(ss, ws, Gs, us, ns) {
        this.markers = ss, this.bo = ws, this.send = Gs, this.celebrate = us, this.nav = ns, this.view = QE, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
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
        }, this.IU = ss => {
          const ws = this.view.picker;
          null === ws || ws.movingIn || ss === this.getLatestHouse() || (this.tries.push(ss), this.set({
            ...this.view,
            picker: {
              ...ws,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ss = this.view.picker;
          null === ss || ss.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, kE), this.set({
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
        }, this.tries = new kw(((ss, ws) => {
          Gs({
            tutorialAction: "try",
            tutorialHouse: ss,
            greenvilleHouseTryRequestId: ws
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Wo(ss) {
        switch (ss[0]) {
          case "tutCard": {
            const [, ws, Gs, us, ns, cs, Es, Ks, bs] = ss;
            this.setCard({
              kind: "step",
              owner: ws,
              lineKey: Gs,
              byDevice: us,
              count: ns,
              goal: cs,
              action: Es,
              target: Ks && {
                x: Ks[0],
                y: Ks[1],
                z: Ks[2],
                labelKey: Ks[3]
              },
              skippable: bs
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
            var ws;
            const [, Gs, us, ns] = ss, cs = this.view.picker;
            null !== ns && this.tries.takeAnswer(ns), this.confirmedHouse = us, this.set({
              ...this.view,
              picker: {
                houses: Gs.map((ss => {
                  let [ws, Gs, us] = ss;
                  return {
                    schemName: ws,
                    icon: Gs,
                    titleKey: us
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (ws = null === cs || void 0 === cs ? void 0 : cs.movingIn) && void 0 !== ws && ws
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
          ws = this.getTarget();
        return null === ss || ws && Math.hypot(ws.x - ss[0], ws.z - ss[1]) < 12 ? null : ss
      }
      frame(ss, ws) {
        if (this.markers.setRender(ss), !this.markers.hasMarkers()) return;
        const Gs = this.getTarget();
        Gs && this.markers.update(xE, Gs.x, Gs.y + 1, Gs.z, ws);
        const us = ws && this.getShownHome();
        us && this.markers.update(qE, us[0], 2, us[1], ws)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ss) {
        ME(ss) !== ME(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ss
        });
        const ws = this.getTarget();
        this.nav.setGoal(ws && {
          x: ws.x,
          z: ws.z
        })
      }
      set(ss) {
        this.view = ss, this.bo(ss)
      }
      press(ss) {
        const ws = JSON.stringify(ss);
        this.pressed.has(ws) || (this.pressed.set(ws, setTimeout((() => {
          this.pressed.delete(ws)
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
    const CE = "GreenvilleHousePickerTitle";

    function mE() {}

    function gE(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(PE, null);
      const Gs = ws.getView().picker;
      return (0, gs.jsx)(zw.b, {
        show: null !== Gs,
        forcePointerUnlock: null !== Gs,
        close: mE,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Gs && (0, gs.jsx)(rE, {
          picker: Gs,
          controller: ws
        })
      })
    }

    function rE(ss) {
      let {
        picker: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Ts.B)();
      return (0, gs.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": CE,
        children: [(0, gs.jsx)("h2", {
          id: CE,
          className: "GreenvilleHousePickerTitle",
          children: us("greenvilleGame:tutPickerTitle")
        }), (0, gs.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: ws.houses.map((ss => {
            let {
              schemName: ns,
              icon: cs,
              titleKey: Es
            } = ss;
            const Ks = ns === ws.selected;
            return (0, gs.jsxs)("button", {
              type: "button",
              className: qs()("GreenvilleHousePickerHouse", {
                Selected: Ks
              }),
              "aria-pressed": Ks,
              disabled: ws.movingIn,
              "data-pad-default-focus": Ks || void 0,
              onClick: () => {
                Gs.IU(ns)
              },
              children: [(0, gs.jsx)("img", {
                src: `/textures/games/greenville/${cs}`,
                alt: "",
                draggable: !1
              }), (0, gs.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: us(`greenvilleGame:${Es}`)
              })]
            }, ns)
          }))
        }), (0, gs.jsx)(rw.q, {
          className: "GreenvilleHousePickerMoveIn",
          loading: ws.movingIn,
          onClick: Gs.moveIn,
          children: us("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var DE = Gs(42466),
      yE = Gs(1935),
      FE = Gs(2682),
      zE = Gs(5973);

    function OE(ss, ws, Gs, us, cs) {
      const Es = cs ? null : us,
        {
          isTouchScreen: Ks
        } = (0, Bs.t)(["isTouchScreen"]),
        bs = (0, Ms.e)(),
        os = (0, ns.useRef)(1 / 0),
        Zs = ws => () => {
          performance.now() >= os.current && !(0, yE.j)() && null === ss.getView().picker && ws()
        },
        Us = !Ks && !bs && (null !== Gs || null !== Es),
        Ps = (0, zE.e)("hudCard", Us ? {
          yes: Gs && Zs(Gs),
          no: Es && Zs(Es)
        } : null);
      return (0, ns.useLayoutEffect)((() => {
        os.current = Ps ? performance.now() + FE.v : 1 / 0
      }), [Ps, ws]), Ps
    }

    function IE(ss) {
      let {
        keyCode: ws
      } = ss;
      return (0, gs.jsx)(Hs.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: ws,
        padHidesKey: !0
      })
    }
    const eE = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      BE = new Qu.e;

    function HE() {
      const [ss, ws] = (0, ns.useState)(null);
      return (0, ns.useLayoutEffect)((() => ss ? BE.claim(ss) : void 0), [ss]), (0, gs.jsx)("div", {
        ref: ws,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function TE(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(PE, null);
      const Gs = (0, ku.p)(qu.l),
        us = (0, ks.r)("topCentre"),
        cs = (0, Qu.i)(BE),
        Es = Gs ? cs : us,
        [Ks] = (0, ns.useState)((() => {
          const ss = document.createElement("div");
          return ss.style.display = "contents", ss
        }));
      (0, ns.useLayoutEffect)((() => {
        if (Es) return Es.append(Ks), () => {
          Ks.remove()
        }
      }), [Es, Ks]);
      const bs = ws.getView().card;
      return Es && (0, es.createPortal)((0, gs.jsxs)(gs.Fragment, {
        children: ["step" === (null === bs || void 0 === bs ? void 0 : bs.kind) && (0, gs.jsx)(hE, {
          card: bs,
          controller: ws,
          wide: !Gs
        }), "jobs" === (null === bs || void 0 === bs ? void 0 : bs.kind) && (0, gs.jsx)(SE, {
          card: bs,
          controller: ws,
          wide: !Gs
        })]
      }), Ks)
    }

    function hE(ss) {
      let {
        card: ws,
        controller: Gs,
        wide: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), {
        isTouchScreen: cs
      } = (0, Bs.t)(["isTouchScreen"]), Es = ns(`greenvilleGame:${ws.lineKey}${ws.byDevice&&cs?"Touch":""}`, {
        count: (0, Gw.e)(ws.count),
        goal: (0, Gw.e)(ws.goal),
        target: ws.target && ns(ws.target.labelKey)
      }), Ks = ws.goal > 0, bs = ws.skippable ? () => {
        Gs.skip(ws.owner)
      } : null, os = RE(), Zs = OE(Gs, ME(ws), "go" === ws.action ? Gs.go : null, bs, os.compact), Us = "go" === ws.action && (0, gs.jsxs)(rw.q, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Gs.go,
        children: [ns("greenvilleGame:tutGo"), Zs && (0, gs.jsx)(IE, {
          keyCode: "KeyY"
        })]
      });
      return (0, gs.jsx)(WE, {
        wide: us,
        fold: os,
        heading: (0, gs.jsxs)(gs.Fragment, {
          children: [(0, gs.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Es
          }), Ks && (0, gs.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Gw.e)(Math.min(ws.count, ws.goal)), "/", (0, Gw.e)(ws.goal)]
          })]
        }),
        compactAction: Us,
        body: Ks && (0, gs.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, gs.jsx)("span", {
            style: {
              width: `${Math.min(100,100*ws.count/ws.goal)}%`
            }
          })
        }),
        actions: (Us || bs) && (0, gs.jsxs)(gs.Fragment, {
          children: [Us, bs && (0, gs.jsx)(tE, {
            owner: ws.owner,
            skip: bs,
            showKey: Zs
          })]
        })
      })
    }

    function SE(ss) {
      let {
        card: ws,
        controller: Gs,
        wide: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)(), cs = () => {
        Gs.skip("guide")
      }, Es = RE(), Ks = OE(Gs, ME(ws), null, cs, Es.compact);
      return (0, gs.jsx)(WE, {
        wide: us,
        fold: Es,
        jobs: !0,
        heading: (0, gs.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: ns("greenvilleGame:tutJobsTitle")
        }),
        body: (0, gs.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: ws.places.map((ss => (0, gs.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, gs.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, gs.jsx)(Qs.e, {
                itemName: Bu[eE[ss]],
                amount: 0
              })
            }), (0, gs.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Tu(ns, ss)
            }), (0, gs.jsx)(rw.q, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Gs.goTo(ss)
              },
              children: ns("greenvilleGame:tutGo")
            })]
          }, ss)))
        }),
        actions: (0, gs.jsx)(tE, {
          owner: "guide",
          skip: cs,
          showKey: Ks
        })
      })
    }

    function tE(ss) {
      let {
        owner: ws,
        skip: Gs,
        showKey: us
      } = ss;
      const {
        t: ns
      } = (0, Ts.B)();
      return (0, gs.jsxs)(rw.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Gs,
        children: [ns("guide" === ws ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), us && (0, gs.jsx)(IE, {
          keyCode: "KeyX"
        })]
      })
    }

    function RE() {
      const ss = (0, DE.f)(),
        [ws, Gs] = (0, ns.useState)(!1);
      return {
        phone: ss,
        expanded: ws,
        setExpanded: Gs,
        compact: ss && !ws
      }
    }

    function WE(ss) {
      let {
        wide: ws,
        fold: {
          phone: Gs,
          expanded: us,
          setExpanded: ns,
          compact: cs
        },
        jobs: Es = !1,
        heading: Ks,
        compactAction: bs,
        body: os,
        actions: Zs
      } = ss;
      return (0, gs.jsxs)("div", {
        className: qs()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: ws,
          Jobs: Es,
          Compact: cs
        }),
        children: [(0, gs.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, gs.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Gs && (0, gs.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": us,
              ...(0, Fc.f)((() => {
                ns(!us)
              }), "pointerup"),
              children: [Ks, (0, gs.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: us ? "\u25b4" : "\u25be"
              })]
            }), !Gs && Ks, cs && bs]
          }), !cs && os]
        }), !cs && Zs && (0, gs.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Zs
        })]
      })
    }

    function VE(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(PE, null), (0, ls.k)(Gc, null);
      const {
        isTouchScreen: Gs
      } = (0, Bs.t)(["isTouchScreen"]), {
        t: us
      } = (0, Ts.B)(), ns = ws.getTarget(), cs = ws.getShownHome();
      return null === ns && null === cs ? null : (0, gs.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== ns && (0, gs.jsx)(Qn, {
          bind: ws.markers.bindMarker(xE),
          look: "house",
          label: us(ns.labelKey),
          extra: Gs && (0, gs.jsx)(gw.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, gs.jsx)(gw.e, {
            name: "flag"
          })
        }), null !== cs && (0, gs.jsx)(Qn, {
          bind: ws.markers.bindMarker(qE),
          look: "house",
          label: us("greenvilleGame:tutMarkHome"),
          children: (0, gs.jsx)(gw.e, {
            name: "house"
          })
        })]
      })
    }
    var LE = Gs(43660),
      pE = Gs(43669);
    class vE {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.muffle = Gs, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ss.preloadSounds(["thunderRain"])
      }
      strike(ss, ws, Gs) {
        const us = this.api.getCameraPosition(),
          ns = Math.hypot(us[0] - ss, us[2] - ws);
        if (ns > 160) return;
        if ("underground" !== this.muffle()) {
          var cs;
          const ss = .55 * (1 - .6 * ns / 160) * (Gs ? .35 : 1);
          null === (cs = this.flashAnimation) || void 0 === cs || cs.cancel(), this.flashAnimation = this.flash.animate([{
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
        const Es = setTimeout((() => {
          this.thunders.delete(Es), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - ns / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), ns / 60 * 1e3);
        this.thunders.add(Es)
      }
      dispose() {
        var ss;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flash.remove();
        for (const ws of this.thunders) clearTimeout(ws);
        this.thunders.clear()
      }
    }
    const YE = {
        rain: {
          style: pE.c,
          rate: .6
        },
        storm: {
          style: pE.c,
          rate: 1
        },
        snow: {
          style: {
            ...pE.g,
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
      aE = "greenvilleWeatherView";
    class fE {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.name = Gs, this.sound = null, ss.preloadSounds([Gs])
      }
      set(ss, ws) {
        0 === ss ? this.stop() : this.sound ? this.sound.setRelativeVolume(ss).setMuffle(ws) : this.sound = this.api.playSound(this.localPlayerId, this.name, ss, 1, void 0, !0).setMuffle(ws)
      }
      stop() {
        var ss;
        null === (ss = this.sound) || void 0 === ss || ss.stop(), this.sound = null
      }
    }
    class NE {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.publishWeather = Gs, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new vE(ss, ws, (() => this.muffle())), this.rain = new fE(ss, ws, "rainLoop"), this.roofPatter = new fE(ss, ws, "rainOnRoofLoop"), ss.prepareSoundMuffle("underground")
      }
      Wo(ss) {
        if ("weather" === ss[0]) this.weather = ss[1], this.publishWeather(this.weather);
        else if ("lightning" === ss[0]) {
          var ws, Gs;
          this.lightning.strike(ss[1], ss[2], null !== (ws = null === (Gs = this.precipitation) || void 0 === Gs ? void 0 : Gs.isRoofed()) && void 0 !== ws && ws)
        } else this.inCabin = ss[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ss, ws) {
        this.inSewers = ws;
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250);
        if (this.lastMs = Gs, this.shown !== this.weather && 0 === this.strength) {
          var ns, cs;
          this.shown = this.weather;
          const ss = null === (ns = YE[this.shown]) || void 0 === ns ? void 0 : ns.style;
          var Es;
          if (ss && ss !== (null === (cs = this.precipitation) || void 0 === cs ? void 0 : cs.style)) null === (Es = this.precipitation) || void 0 === Es || Es.dispose(), this.precipitation = new LE.d(this.api, ss)
        }
        const Ks = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Ks > this.strength ? Math.min(Ks, this.strength + us / 2e4) : Math.max(Ks, this.strength - us / 2e4);
        const bs = YE[this.shown];
        bs && this.precipitation.onAfterRender(ss, this.strength * bs.rate);
        const os = (null === bs || void 0 === bs ? void 0 : bs.style) === pE.c ? this.strength * bs.rate : 0;
        this.rain.set(.35 * os, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * os : 0, null)
      }
      dispose() {
        var ss;
        null === (ss = this.precipitation) || void 0 === ss || ss.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const XE = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      AE = {
        clear: XE,
        rain: {
          ...XE,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...XE,
          deliveryGold: 1.5
        },
        snow: {
          ...XE,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...XE,
          smugglerPrice: .75
        }
      },
      dE = {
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

    function iE(ss) {
      let {
        controller: ws
      } = ss;
      (0, ls.k)(aE, null);
      const {
        t: Gs
      } = (0, Ts.B)(), us = ws ? ws.getWeather() : "clear";
      if ("clear" === us) return null;
      const {
        modifier: ns,
        icon: cs,
        nameKey: Es,
        perkKey: Ks,
        perk: bs
      } = dE[us], os = Gs(Ks, {
        percent: Math.round(100 * Math.abs(AE[us][bs] - 1))
      });
      return (0, gs.jsx)(ks.h, {
        placement: "statBars",
        children: (0, gs.jsxs)("div", {
          className: qs()("GreenvilleWeatherChip", ns),
          role: "img",
          "aria-label": `${Gs(Es)}: ${os}`,
          children: [(0, gs.jsx)(gw.e, {
            name: cs,
            className: "GreenvilleWeatherChipIcon"
          }), (0, gs.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: os
          })]
        })
      })
    }
    const sJ = function(ss, ws, Gs, us) {
      let Zs, {
        localPlayerId: xs
      } = us;
      const qs = new Lu((ss => {
          cs.j.bo(Vu, ss)
        })),
        ks = new Ps((ss => {
          cs.j.bo(Us, ss)
        }), qs.holdFor),
        Qs = {
          onGain: () => {
            Zs.playSound(xs, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ss, ws) => {
            Zs.playSound(xs, "pickUp", .3, 1 + .5 * ss / Math.max(1, ws - 1))
          }
        },
        Ms = [],
        ls = {
          open: ss => {
            for (const ws of Ms) ws !== ss && ws.onMenuClosed();
            (0, bs.I)()
          },
          close: bs.p,
          dismiss: bs.s
        },
        Cs = new gG((ss => {
          cs.j.bo(CG, ss)
        }), ls, ((ss, ws) => {
          Zs.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ss,
            greenvilleOreSellRequestId: ws
          })
        })),
        ms = new mw((ss => {
          cs.j.bo(lw, ss)
        }), ls, ((ss, ws) => {
          Zs.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ss,
            greenvilleDemolitionPickRequestId: ws
          })
        })),
        gs = new vw((ss => {
          cs.j.bo(Lw, ss)
        }), ls, ((ss, ws) => {
          Zs.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ss,
            greenvilleGaragePickRequestId: ws
          })
        })),
        rs = new iu((ss => {
          cs.j.bo(Xu, ss)
        })),
        Ds = new Uu((ss => {
          cs.j.bo(ou, ss)
        }), (ss => {
          cs.j.bo(Zu, ss)
        })),
        ys = new cc(function(ss) {
          return "profIsland" === ss ? Bc : ec
        }(Gs), (ss => {
          cs.j.bo(wc, ss)
        }), (ss => {
          cs.j.bo(Gc, ss)
        }), (ss => {
          cs.j.bo(uc, ss)
        })),
        Fs = new Dn((ss => {
          cs.j.bo(gn, ss)
        }), ls, ys);
      let zs = null,
        Os = null,
        Is = null,
        es = null;
      const Bs = new wG((ss => {
          cs.j.bo(iw, ss)
        }), (ss => {
          cs.j.bo(sG, ss)
        }), ls, (ss => {
          Zs.sendMessageToServer("greenvilleLumberAction", ss)
        })),
        Hs = new pG((ss => {
          cs.j.bo(WG, ss)
        }), (ss => {
          cs.j.bo(VG, ss)
        }), ls, (ss => {
          Zs.sendMessageToServer("greenvilleFarmAction", ss)
        })),
        Ts = new Lc((ss => {
          cs.j.bo(Wc, ss)
        }), ls, ((ss, ws, Gs) => {
          Zs.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ss,
            smugglerSlot: ws,
            greenvilleSmuggleRequestId: Gs
          })
        }), (() => {
          (0, Es.d)(Zs, xs)
        }));
      Ms.push(Cs, ms, gs, Bs, Hs, Ts, Fs);
      let hs = null,
        Ss = null,
        ts = null;
      return {
        onCreate: ss => {
          Zs = ss, ys.start(ss), zs = new mn(rs), Os = new Un(ss, rs), es = Gs ? null : new NE(ss, xs, (ss => {
            cs.j.bo(aE, ss)
          })), Is = new lE(new os.b(Cn, "greenvilleGame:marketDistance"), (ss => {
            cs.j.bo(PE, ss)
          }), (ws => {
            ss.sendMessageToServer("greenvilleTutorialAction", ws)
          }), qs.celebrate, ys), hs = (0, bs.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(jE, {
            controller: Ds,
            nav: ys
          }), (0, ns.createElement)(ds, {
            controller: ks
          }), (0, ns.createElement)(au, {
            controller: qs
          }), (0, ns.createElement)(qn, {
            market: rs,
            markers: zs
          }), (0, ns.createElement)(VE, {
            controller: Is
          }), (0, ns.createElement)(gE, {
            controller: Is
          }), (0, ns.createElement)(Gn, {
            controller: rs
          }), (0, ns.createElement)(TE, {
            controller: Is
          }), (0, ns.createElement)(hc, {
            controller: Ds
          }), (0, ns.createElement)(iE, {
            controller: es
          }), (0, ns.createElement)(hu, {
            controller: Ds
          }, (0, ns.createElement)(HE), (0, ns.createElement)(zc, {
            controller: ys,
            onOpen: Fs.open
          }), (0, ns.createElement)(Zw, {
            sounds: Qs
          }), (0, ns.createElement)(bu, {
            controller: Hs
          }), (0, ns.createElement)(nn, {
            controller: rs
          }), (0, ns.createElement)(lG, {
            controller: Bs
          })), (0, ns.createElement)(tc, {
            controller: Ds
          })), {
            content: (0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(FG, {
              controller: Cs
            }), (0, ns.createElement)(Vw, {
              controller: ms
            }), (0, ns.createElement)(fw, {
              controller: gs
            }), (0, ns.createElement)(MG, {
              controller: Bs
            }), (0, ns.createElement)(Ku, {
              controller: Hs
            }), (0, ns.createElement)(dc, {
              controller: Ts
            }), (0, ns.createElement)(Dc, {
              controller: Fs,
              nav: ys
            })),
            onClose: () => {
              for (const ss of Ms) ss.onMenuClosed()
            }
          }), Ss = (0, bs.R)(Fs.open), ts = (0, Ks.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Fs.open
          })
        },
        onClose: () => {
          var ss;
          hs(), Ss(), ts(), ys.dispose(), qs.dispose(), ks.dispose(), Cs.dropPresses(), ms.dropPresses(), gs.dropPresses(), zs.waypoints.dispose(), Os.dispose(), Bs.dropPresses(), Hs.dropPresses(), Is.dispose(), Ts.dropPresses(), null === (ss = es) || void 0 === ss || ss.dispose()
        },
        onAfterRender: (ss, ws) => {
          var Gs;
          const us = Zs.getPositionView(xs);
          zs.frame(ws, us), Os.frame(), Is.frame(ws, us), ys.frame(ws, us, Zs.isLocalPlayerInVehicle()), null === (Gs = es) || void 0 === Gs || Gs.frame(ws.cameraPosition, ys.isInSewers())
        },
        onReceivedMessageFromServer: (ss, ws) => {
          "greenvilleBackpack" === ss ? ks.Wo(ws) : "greenvilleOreBuyer" === ss ? Cs.Wo(ws) : "greenvilleLumberMill" === ss ? Bs.Wo(ws) : "greenvilleDemolition" === ss ? ms.Wo(ws) : "greenvilleGarage" === ss ? gs.Wo(ws) : "greenvilleFarmBoard" === ss ? Hs.Wo(ws) : "greenvilleSmuggler" === ss ? Ts.Wo(ws) : "greenvilleMarket" === ss ? rs.Wo(ws) : "greenvilleHud" === ss ? Ds.Wo(ws) : "greenvilleLevelUp" === ss ? qs.Wo(ws) : "greenvillePlots" === ss ? ys.Wo(ws) : "greenvilleMapMarkers" === ss ? ys.receiveMarkers(ws) : "greenvilleTutorial" === ss ? Is.Wo(ws) : "greenvilleWeather" === ss && es.Wo(ws)
        }
      }
    }
  },
  43660: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(100);
    class ns {
      constructor(ss, ws) {
        this.api = ss, this.style = ws, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, us.isMobile)() ? ws.touch : ws.desktop;
        const {
          half: Gs,
          low: ns,
          high: cs
        } = ws.box;
        this.boxHalfExtents = [Gs, (cs - ns) / 2, Gs]
      }
      onAfterRender(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
        this.lastMs = Gs;
        const {
          half: ns,
          low: cs,
          high: Es
        } = this.style.box, Ks = Math.hypot(ss[0] - this.last[0], ss[1] - this.last[1], ss[2] - this.last[2]) > ns;
        if (this.last[0] = ss[0], this.last[1] = ss[1], this.last[2] = ss[2], Ks && this.dispose(), (Ks || Gs >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Gs + 250, this.roofed = this.hasRoof(ss)), !this.api.particlesEnabled()) return void this.dispose();
        const bs = this.tier.perS * ws;
        if (this.roofed || bs <= 0) return void(this.budget = 0);
        const os = this.at;
        let Zs;
        os[0] = ss[0], os[1] = ss[1] + (cs + Es) / 2, os[2] = ss[2], this.system ? (this.budget = Math.min(this.budget + bs * us, bs / 4), Zs = Math.floor(this.budget), this.budget -= Zs) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: os,
          half: this.boxHalfExtents
        }), Zs = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Zs > 0 && (this.system.moveTo(os, this.boxHalfExtents), this.system.emit(Zs))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      hasRoof(ss) {
        let [ws, Gs, us] = ss;
        const ns = Math.floor(ws),
          cs = Math.floor(us);
        let Es = 0;
        for (let Ks = Math.floor(Gs) + 1; Ks <= Math.floor(Gs) + this.style.box.high; Ks++)
          if (Es = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, cs)) ? Es + 1 : 0, Es >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43629: (ss, ws, Gs) => {
    function us(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  43669: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => bs
    });
    var us = Gs(3603),
      ns = Gs(42532);

    function cs(ss, ws, Gs, us) {
      let [ns, cs, Es] = ss;
      return [{
        timeFraction: 0,
        minColor: [ns, cs, Es, 0]
      }, {
        timeFraction: Gs,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: us,
        minColor: [ns, cs, Es, ws]
      }, {
        timeFraction: 1,
        minColor: [ns, cs, Es, 0]
      }]
    }
    const Es = [8, 12],
      Ks = .3,
      bs = {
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
          minLifeTime: Es[0] / ns.e,
          maxLifeTime: Es[1] / ns.e,
          minEmitPower: 1.1 * ns.e * .8,
          maxEmitPower: 1.1 * ns.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ks, -1, Ks],
          colorGradients: cs([245, 250, 255], .9, .12, .85),
          blendMode: us.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      os = [.9, 1.2],
      Zs = [.04, .1],
      Us = {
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
          minLifeTime: os[0] / ns.e,
          maxLifeTime: os[1] / ns.e,
          minEmitPower: 14 * ns.e * .9,
          maxEmitPower: 14 * ns.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Zs[0], -1, Zs[0]],
          dir2: [Zs[1], -1, Zs[1]],
          colorGradients: cs([190, 210, 235], .6, .08, .9),
          blendMode: us.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43646: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      e: () => Es
    });
    var us = Gs(11861);
    const ns = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      cs = [150, 150, 150],
      Es = -2147483648;
    class Ks {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var ws, Gs, Es, Ks, bs;
        const os = this.byId.get(ss);
        if (void 0 !== os) return os;
        const Zs = null !== (ws = null === (Gs = us.i[ss]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : "",
          Us = Zs.split("|")[0],
          Ps = null !== (Es = this.averages[Zs]) && void 0 !== Es ? Es : this.averages[Us],
          xs = null !== (Ks = null !== (bs = null === Ps || void 0 === Ps ? void 0 : Ps[0]) && void 0 !== bs ? bs : ns[Us]) && void 0 !== Ks ? Ks : 0 === (null === Ps || void 0 === Ps ? void 0 : Ps.length) ? null : cs;
        return this.byId.set(ss, xs), xs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let ws = 1; ws < 65536; ws++) void 0 !== us.i[ws] && null !== this.get(ws) && (ss[ws] = 1);
        return ss
      }
      drawPixel(ss, ws, Gs, us, ns, cs) {
        const Ks = function(ss, ws, Gs) {
            const us = ss - ws + (ss - Gs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * us))
          }(us, ns === Es ? us : ns, cs === Es ? us : cs),
          bs = this.get(Gs);
        ss[ws] = bs[0] * Ks, ss[ws + 1] = bs[1] * Ks, ss[ws + 2] = bs[2] * Ks, ss[ws + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);