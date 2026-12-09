export const id = 253;
export const ids = [253];
export const modules = {
  37483: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => bt,
      e: () => At
    });
    var Lt = ht(64);
    const Rt = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(tt) {
        var pt;
        return null !== (pt = this.inFlight.get(tt)) && void 0 !== pt ? pt : 0
      }
      setInFlight(tt, pt) {
        this.getInFlight(tt) !== pt && (this.inFlight.set(tt, pt), this.notify())
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      getLanding(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.landings.get(tt)) || void 0 === ht ? void 0 : ht.at(-1)) && void 0 !== pt ? pt : null
      }
      hasLanding(tt, pt) {
        var ht, Lt;
        return null !== (ht = null === (Lt = this.landings.get(tt)) || void 0 === Lt ? void 0 : Lt.includes(pt)) && void 0 !== ht && ht
      }
      addLanding(tt, pt) {
        var ht;
        const Lt = null !== (ht = this.landings.get(tt)) && void 0 !== ht ? ht : [];
        return this.landings.set(tt, [...Lt, pt]), this.notify(), () => {
          this.landings.set(tt, this.landings.get(tt).filter((tt => tt !== pt))), this.notify()
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    };

    function At(tt, pt) {
      const [ht, At] = (0, Lt.useState)((() => Rt.getInFlight(tt)));
      return (0, Lt.useLayoutEffect)((() => {
        const pt = () => {
          At(Rt.getInFlight(tt))
        };
        return pt(), Rt.subscribe(pt)
      }), [tt]), Math.max(0, pt - ht)
    }

    function bt(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Lt.useLayoutEffect)((() => {
        if (ht) return Rt.addLanding(tt, pt.current)
      }), [tt, pt, ht])
    }
  },
  43945: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(43951);
    async function Rt() {
      const {
        averageColors: tt
      } = await ht.e(268).then((() => ht(37657)));
      return new Lt.b(tt)
    }
  },
  43918: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(40846),
      Rt = ht(1418),
      At = ht(1460),
      bt = ht(42711),
      Ut = ht(42778);
    class Gt {
      constructor(tt, pt) {
        var ht;
        this.classes = tt, this.distanceKey = pt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Wr = !1, this.FY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.FY), null === (ht = window.visualViewport) || void 0 === ht || ht.addEventListener("resize", this.FY)
      }
      bindMarker(tt) {
        const pt = this.refs.get(tt);
        if (pt) return pt;
        const ht = pt => {
          var Lt;
          null === (Lt = this.markers.get(tt)) || void 0 === Lt || Lt.stopObserving(), this.markers.delete(tt), pt && !this.Wr ? (this.markers.set(tt, this.mount(pt)), this.refs.set(tt, ht)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, ht), ht
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, pt, ht, Lt, Rt) {
        const At = this.markers.get(tt);
        At && (At.target ??= [0, 0, 0], At.target[0] = pt, At.target[1] = ht, At.target[2] = Lt, this.place(At), this.pp(At, Rt && Math.hypot(pt - Rt[0], ht - Rt[1], Lt - Rt[2])))
      }
      toggleClass(tt, pt, ht) {
        var Lt;
        null === (Lt = this.markers.get(tt)) || void 0 === Lt || Lt.root.classList.toggle(pt, ht)
      }
      dispose() {
        var tt;
        this.Wr = !0, window.removeEventListener("resize", this.FY), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.FY);
        for (const pt of this.markers.values()) pt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: pt,
          viewport: ht
        } = this;
        if (!pt || !tt.target) return;
        const Lt = (50 - pt.screenBandPct.y) / 100 * ht.height,
          Rt = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + Lt
          },
          At = pt.projectWorldPosToViewport(tt.target),
          Gt = null !== At && void 0 !== At ? At : pt.projectWorldPosToScreenPos(tt.target),
          et = (0, Ut.c)({
            x: Gt.x,
            y: Gt.y,
            text: At
          }, Rt, ht);
        (0, bt.d)(tt.root, Math.round(100 * et.x) / 100, Math.round(100 * et.y) / 100)
      }
      pp(tt, pt) {
        if (null === pt) return void(null !== tt.metres && (tt.metres = null, tt.LO.textContent = ""));
        const ht = Date.now();
        (null === tt.metres || (0, Lt.c)(pt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(pt), tt.metresShownAt = ht, tt.LO.textContent = (0, Rt.w)(At.f.get().getCurrentLanguageCode(), this.distanceKey, {
          LO: String(tt.metres)
        }))
      }
      mount(tt) {
        const pt = {
            root: tt,
            LO: tt.querySelector(`.${this.classes.LO}`),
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
          ht = tt.querySelector(`.${this.classes.labels}`),
          Lt = new ResizeObserver((() => {
            pt.halfSize = {
              width: Math.max(tt.offsetWidth, ht.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, pt.labelsBelow = ht.offsetTop + ht.offsetHeight - tt.offsetHeight, this.place(pt)
          }));
        return Lt.observe(tt, {
          box: "border-box"
        }), Lt.observe(ht, {
          box: "border-box"
        }), pt.stopObserving = () => {
          Lt.disconnect()
        }, pt
      }
    }
  },
  43931: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => ab
    });
    const Lt = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Rt = ht(64),
      At = ht(26),
      bt = ht(42929),
      Ut = ht(3986),
      Gt = ht(3981),
      et = ht(43918),
      kt = ht(4554);
    const mt = "greenvilleBackpackView";
    class Tt {
      constructor(tt, pt) {
        this.bm = tt, this.onCentredBurst = pt, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      dm(tt) {
        if ("hide" === tt[0]) this.view = null;
        else if ("show" === tt[0]) {
          var pt, ht;
          const [, Lt, Rt, At, bt] = tt;
          this.view = {
            bag: Lt,
            capacity: Rt,
            shardsPerItem: At,
            pile: bt.flatMap((tt => {
              let [pt, ht] = tt;
              return Array(ht).fill(pt)
            })),
            total: bt.reduce(((tt, pt) => {
              let [, ht] = pt;
              return tt + ht
            }), 0),
            contents: bt,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (pt = null === (ht = this.view) || void 0 === ht ? void 0 : ht.unload) && void 0 !== pt ? pt : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${tt[0]} with no backpack shown`);
          if ("unload" === tt[0]) {
            const pt = this.view.total >= this.view.capacity && !(0, kt.c)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: tt[1],
                bursting: pt
              }
            }, pt && this.startBurst()
          } else {
            var Lt, Rt;
            const pt = tt[1],
              ht = this.view.contents.find((tt => {
                let [ht] = tt;
                return ht === pt
              })),
              At = this.view.contents.filter((tt => {
                let [ht] = tt;
                return ht !== pt
              })),
              bt = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht[1]) && void 0 !== Lt ? Lt : 0,
              Ut = null !== (Rt = null === ht || void 0 === ht ? void 0 : ht[2]) && void 0 !== Rt ? Rt : 0;
            "shard" === tt[0] ? this.view = {
              ...this.view,
              contents: [...At, [pt, bt, Ut + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...At, [pt, bt + 1, 0]],
              pile: [...this.view.pile, pt],
              arrival: {
                item: pt,
                token: ++this.arrivalToken,
                fromShards: Ut > 0
              }
            }
          }
        }
        this.bm(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var tt;
          this.burstTimer = null;
          const pt = null === (tt = this.view) || void 0 === tt ? void 0 : tt.unload;
          pt && (this.view = {
            ...this.view,
            unload: {
              ...pt,
              bursting: !1
            }
          }, this.bm(this.view))
        }), 900)
      }
    }
    var Ot = ht(1330),
      rt = ht.n(Ot),
      ft = ht(40774),
      Kt = ht(2509),
      it = ht(4837),
      qt = ht(1760);
    const ot = ht.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const It = ht.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Qt = ht(1504);
    const Yt = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: ot,
          front: It
        }
      },
      Bt = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Dt = (0, Rt.forwardRef)((function(tt, pt) {
        let {
          bag: ht,
          contents: Lt,
          pile: Rt,
          capacity: At,
          full: bt,
          children: Ut
        } = tt;
        const Gt = Yt[ht];
        return (0, Qt.jsxs)("div", {
          ref: pt,
          className: rt()("GreenvilleBackpackBag", Gt.className, {
            Full: bt
          }),
          children: [Ut, (0, Qt.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Gt.back,
            alt: "",
            draggable: !1
          }), "rucksack" === ht && (0, Qt.jsx)(Ct, {
            contents: Lt,
            capacity: At
          }), "basket" === ht && (0, Qt.jsx)(jt, {
            pile: Rt
          }), null !== Gt.front && (0, Qt.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Gt.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Mt() {
      for (const {
          back: tt,
          front: pt
        }
        of Object.values(Yt))
        for (const ht of null === pt ? [tt] : [tt, pt]) {
          const tt = new Image;
          tt.src = ht, tt.decode().catch((tt => {
            console.error("[greenville] bag art failed to load", ht, tt)
          }))
        }
    }

    function Ct(tt) {
      let {
        contents: pt,
        capacity: ht
      } = tt;
      const Lt = [...pt].sort(((tt, pt) => {
        let [ht] = tt, [Lt] = pt;
        return ht.localeCompare(Lt)
      }));
      let Rt = 0;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Lt.map((tt => {
          let [pt, Lt] = tt;
          const At = Math.min(1 - Rt, Lt / ht),
            bt = (0, Qt.jsx)(lt, {
              item: pt,
              below: Rt,
              share: At
            }, pt);
          return Rt += At, bt
        }))
      })
    }

    function jt(tt) {
      let {
        pile: pt
      } = tt;
      return (0, Qt.jsx)(Qt.Fragment, {
        children: pt.map(((tt, pt) => {
          const [ht, Lt, Rt] = Bt[pt];
          return (0, Qt.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${ht}%`,
              top: `${Lt}%`,
              rotate: `${Rt}deg`
            },
            children: (0, Qt.jsx)(Kt.e, {
              itemName: tt,
              amount: 0
            })
          }, pt)
        }))
      })
    }
    const lt = (0, Rt.memo)((function(tt) {
      let {
        item: pt,
        below: ht,
        share: Lt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${ht})`,
          height: `calc(var(--rise) * ${Lt} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((tt, ht) => (0, Qt.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Qt.jsx)(Kt.e, {
            itemName: pt,
            amount: 0
          })
        }, ht)))
      })
    }));
    var Xt = ht(77),
      st = ht(22),
      dt = ht(2357),
      Wt = ht(1418);
    const ut = [{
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

    function Pt(tt, pt) {
      const ht = tt.getBoundingClientRect(),
        Lt = pt.left + pt.width / 2 - (ht.left + ht.width / 2);
      return tt.animate([{
        transform: `translate(${Lt}px, ${pt.bottom-ht.bottom}px) scale(${pt.width/ht.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function gt(tt) {
      let {
        view: pt,
        bursting: ht,
        leaving: Lt,
        bagRef: At,
        cornerBag: bt,
        leftFrom: Ut
      } = tt;
      const {
        t: Gt
      } = (0, Wt.A)(), {
        isTouchScreen: et
      } = (0, st.l)(["isTouchScreen"]), mt = (0, Rt.useRef)(null), Tt = (0, Rt.useRef)(ht).current;
      return (0, Rt.useLayoutEffect)((() => {
        const tt = mt.current,
          pt = Tt || (0, kt.c)() ? null : Pt(tt, bt.current.getBoundingClientRect());
        return () => {
          Ut.current = tt.getBoundingClientRect(), null === pt || void 0 === pt || pt.cancel()
        }
      }), [Tt, bt, Ut]), (0, Rt.useLayoutEffect)((() => {
        if (!ht || (0, kt.c)()) return;
        const tt = At.current.animate(ut, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          tt.cancel()
        }
      }), [ht, At]), (0, Xt.createPortal)((0, Qt.jsxs)("div", {
        className: rt()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === pt.bag,
          Bursting: ht,
          Leaving: Lt
        }),
        role: "status",
        children: [(0, Qt.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Gt("basket" === pt.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Qt.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Qt.jsx)("div", {
            ref: mt,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Qt.jsx)(Dt, {
              ref: At,
              bag: pt.bag,
              contents: pt.contents,
              pile: pt.pile,
              capacity: pt.capacity,
              full: !ht
            })
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === pt.bag && Gt("greenvilleGame:basketReturnClerk"), "rucksack" === pt.bag && et && Gt("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === pt.bag && !et && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)(dt.e, {
              noaAction: "SpecialAction2"
            }), Gt("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Ft = ht(2391),
      nt = ht(43940);
    const vt = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Zt = 1;

    function yt(tt) {
      let {
        x: pt,
        y: ht
      } = tt;
      return {
        x: Math.min(Math.max(pt, 32), window.innerWidth - 32),
        y: Math.min(Math.max(ht, 32), window.innerHeight - 32)
      }
    }

    function Nt(tt) {
      let {
        unload: pt,
        from: ht
      } = tt;
      const Lt = (0, it.c)(),
        [At, bt] = (0, Rt.useState)([]),
        [Ut, Gt] = (0, Rt.useState)([]),
        et = (0, Rt.useRef)(null),
        mt = (0, Rt.useRef)(null === pt || void 0 === pt ? void 0 : pt.token);
      (0, Rt.useLayoutEffect)((() => {
        if (null !== pt && pt.token !== mt.current && (mt.current = pt.token, !Lt && !(0, kt.c)())) {
          const tt = function(tt, pt) {
            const ht = Math.max(1, Math.min(4, Math.floor(14 / tt.items.length))),
              Lt = [];
            for (const [At, bt] of tt.items) {
              const tt = Math.min(bt, ht);
              for (let pt = 0; pt < tt; pt++) Lt.push({
                item: At,
                gain: pt === tt - 1 ? bt : null
              })
            }
            const Rt = {
              x: pt.left + pt.width / 2,
              y: pt.top + .55 * pt.height
            };
            return Lt.map(((tt, ht) => {
              let {
                item: At,
                gain: bt
              } = tt;
              const Ut = (240 * (ht + .5) / Lt.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Gt = pt.height * (.6 + .35 * Math.random());
              return {
                id: Zt++,
                item: At,
                order: ht,
                from: Rt,
                burstTo: yt({
                  x: Rt.x + Math.cos(Ut) * Gt,
                  y: Rt.y + Math.sin(Ut) * Gt
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: bt
              }
            }))
          }(pt, ht.current.getBoundingClientRect());
          bt((pt => [...pt, ...tt]))
        }
      }), [pt]), (0, Rt.useEffect)((() => () => {
        var tt;
        null === (tt = et.current) || void 0 === tt || tt.cancel()
      }), []);
      const Tt = (0, Rt.useCallback)(((tt, pt) => {
          var ht;
          null !== pt && void 0 !== pt && pt.slot && (null === (ht = et.current) || void 0 === ht || ht.cancel(), et.current = pt.element.animate(vt, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== pt && null !== tt.gain) {
            const ht = pt.element.getBoundingClientRect(),
              Lt = {
                id: tt.id,
                item: tt.item,
                count: tt.gain,
                at: {
                  x: ht.left + ht.width / 2,
                  y: ht.top
                }
              };
            Gt((tt => [...tt, Lt]))
          }
          bt((pt => pt.filter((pt => pt.id !== tt.id))))
        }), []),
        Ot = (0, Rt.useCallback)((tt => {
          Gt((pt => pt.filter((pt => pt.id !== tt))))
        }), []);
      return (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
        children: [At.map((tt => (0, Qt.jsx)(xt, {
          flight: tt,
          onLanded: Tt
        }, tt.id))), Ut.map((tt => (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: tt.at.x,
            top: tt.at.y
          },
          onAnimationEnd: () => {
            Ot(tt.id)
          },
          children: ["+", tt.count, (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Qt.jsx)(Kt.e, {
              itemName: tt.item,
              amount: 0
            })
          })]
        }, tt.id)))]
      }), document.body)
    }

    function wt(tt, pt, ht) {
      let {
        x: Lt,
        y: Rt
      } = tt;
      return `translate(${Lt}px, ${Rt}px) scale(${pt}) rotate(${ht}deg)`
    }

    function xt(tt) {
      let {
        flight: pt,
        onLanded: ht
      } = tt;
      const Lt = (0, Rt.useRef)(null);
      return (0, Rt.useEffect)((() => {
        const {
          from: tt,
          burstTo: Rt,
          spinDeg: At,
          order: bt
        } = pt, Ut = Lt.current, Gt = Ut.animate([{
          transform: wt(tt, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: wt(Rt, 1.3, At),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * bt,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let et = null;
        return Gt.onfinish = () => {
          const tt = function(tt) {
            const pt = Ft.gameBridge.latest("hotbar").items.findIndex((pt => (null === pt || void 0 === pt ? void 0 : pt.name) === tt)),
              ht = -1 === pt ? null : (0, nt.d)(pt);
            if (null !== ht) return {
              element: ht,
              slot: !0
            };
            const Lt = document.querySelector(".HotBar");
            return null === Lt ? null : {
              element: Lt,
              slot: !1
            }
          }(pt.item);
          if (null === tt) return void ht(pt, null);
          const Lt = tt.element.getBoundingClientRect();
          et = Ut.animate([{
            transform: wt(Rt, 1.3, At),
            easing: "ease-out"
          }, {
            transform: wt({
              x: Rt.x,
              y: Rt.y - 24
            }, 1.4, 1.1 * At),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: wt({
              x: Lt.left + Lt.width / 2,
              y: Lt.top + Lt.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * bt,
            fill: "both"
          }), et.onfinish = () => {
            ht(pt, tt)
          }
        }, () => {
          Gt.onfinish = null, Gt.cancel(), null !== et && (et.onfinish = null, et.cancel())
        }
      }), [pt, ht]), (0, Qt.jsx)("div", {
        ref: Lt,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Qt.jsx)(Kt.e, {
          itemName: pt.item,
          amount: 0
        })
      })
    }
    const Ht = 1800,
      Vt = [{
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
      ct = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let zt = 1;

    function Et(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(mt, null), (0, Rt.useEffect)(Mt, []);
      const ht = pt.getView();
      return null === ht ? null : (0, Qt.jsx)(ft.i, {
        placement: "bottomLeft",
        children: (0, Qt.jsx)(St, {
          view: ht
        })
      })
    }

    function St(tt) {
      let {
        view: pt
      } = tt;
      const ht = (0, it.c)(),
        [Lt, At] = (0, Rt.useState)([]),
        bt = (0, Rt.useRef)(null),
        Ut = (0, Rt.useRef)(null),
        Gt = (0, Rt.useRef)(null),
        et = (0, Rt.useRef)(null),
        mt = (0, Rt.useRef)([]),
        Tt = (0, Rt.useRef)({
          arrival: pt.arrival,
          showToken: pt.showToken
        }),
        {
          arrival: Ot,
          showToken: ft,
          unload: qt
        } = pt,
        ot = null !== qt && qt.bursting;
      (0, Rt.useLayoutEffect)((() => {
        var tt;
        if (ft !== Tt.current.showToken) At([]);
        else if (null !== Ot && Ot.token !== (null === (tt = Tt.current.arrival) || void 0 === tt ? void 0 : tt.token) && !(0, kt.c)()) {
          const tt = {
            id: zt++,
            item: Ot.item,
            fromShards: Ot.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          At((pt => pt.length < 6 ? [...pt, tt] : pt))
        }
        Tt.current = {
          arrival: Ot,
          showToken: ft
        }
      }), [Ot, ft]), (0, Rt.useEffect)((() => () => {
        for (const tt of mt.current) tt.cancel()
      }), []);
      const It = (0, Rt.useCallback)((() => {
          for (const tt of mt.current) tt.cancel();
          mt.current = [bt.current.animate(Vt, {
            duration: 300,
            easing: "ease-out"
          }), et.current.animate(ct, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Yt = (0, Rt.useCallback)((tt => {
          At((pt => pt.filter((pt => pt.id !== tt)))), It()
        }), [It]),
        Bt = pt.total - Lt.length,
        Mt = Bt >= pt.capacity,
        Ct = function(tt) {
          const [pt, ht] = (0, Rt.useState)(null);
          return (0, Rt.useLayoutEffect)((() => {
            if (!tt) return void ht(null);
            ht("shown");
            const pt = window.setTimeout((() => {
                ht("leaving")
              }), Ht),
              Lt = window.setTimeout((() => {
                ht(null)
              }), 2050);
            return () => {
              window.clearTimeout(pt), window.clearTimeout(Lt)
            }
          }), [tt]), pt
        }("basket" === pt.bag && Mt),
        jt = !ht && ("basket" === pt.bag ? null !== Ct : Mt || ot);
      (0, Rt.useLayoutEffect)((() => {
        const tt = Gt.current;
        if (jt || null === tt) return;
        if (Gt.current = null, (0, kt.c)()) return;
        const pt = Pt(bt.current, tt);
        return () => {
          pt.cancel()
        }
      }), [jt]);
      const lt = pt.contents.map((tt => {
          let [ht, Rt, At] = tt;
          const bt = Lt.filter((tt => tt.item === ht)),
            Ut = bt.some((tt => tt.fromShards));
          return [ht, Rt - bt.length, Ut ? pt.shardsPerItem : At]
        })),
        Xt = lt.filter((tt => {
          let [, pt, ht] = tt;
          return pt > 0 || ht > 0
        })).reverse().slice(0, 4);
      return (0, Qt.jsxs)("div", {
        className: rt()("GreenvilleBackpack", {
          Basket: "basket" === pt.bag,
          Away: jt
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Qt.jsx)("span", {
            ref: et,
            className: rt()("GreenvilleBackpackTotal", {
              Full: Mt
            }),
            children: Bt
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", pt.capacity]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Qt.jsx)(Dt, {
            ref: bt,
            bag: pt.bag,
            contents: lt,
            pile: pt.pile.slice(0, pt.pile.length - Lt.length),
            capacity: pt.capacity,
            full: Mt,
            children: Lt.map((tt => (0, Qt.jsx)(tp, {
              drop: tt,
              onLanded: Yt
            }, tt.id)))
          }), jt && (0, Qt.jsx)(gt, {
            view: pt,
            bursting: ot,
            leaving: "leaving" === Ct,
            bagRef: Ut,
            cornerBag: bt,
            leftFrom: Gt
          }), (0, Qt.jsx)(Nt, {
            unload: qt,
            from: jt ? Ut : bt
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Xt.length > 0 && (0, Qt.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Xt.map((tt => {
                let [ht, Lt, Rt] = tt;
                return (0, Qt.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Qt.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Qt.jsx)(Kt.e, {
                      itemName: ht,
                      amount: 0
                    })
                  }), Lt > 0 && (0, Qt.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Lt]
                  }), Rt > 0 && (0, Qt.jsx)(Jt, {
                    shards: Rt,
                    shardsPerItem: pt.shardsPerItem
                  })]
                }, ht)
              }))
            })
          })]
        })]
      })
    }

    function Jt(tt) {
      let {
        shards: pt,
        shardsPerItem: ht
      } = tt;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: ht
        }, ((tt, ht) => (0, Qt.jsx)("span", {
          className: rt()("GreenvilleBackpackShard", {
            Filled: ht < pt
          })
        }, ht)))
      })
    }

    function tp(tt) {
      let {
        drop: pt,
        onLanded: ht
      } = tt;
      const Lt = (0, Rt.useRef)(null);
      return (0, Rt.useLayoutEffect)((() => {
        const {
          driftEm: tt,
          spinDeg: Rt
        } = pt, At = Lt.current.animate([{
          transform: `translate(${tt}em, -3.2em) rotate(${Rt}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*tt}em, -2.4em) rotate(${.7*Rt}deg) scale(1.1)`,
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
        return At.onfinish = () => {
          ht(pt.id)
        }, () => {
          At.onfinish = null, At.cancel()
        }
      }), [pt, ht]), (0, Qt.jsx)("div", {
        ref: Lt,
        className: "GreenvilleBackpackFalling",
        children: (0, Qt.jsx)(Kt.e, {
          itemName: pt.item,
          amount: 0
        })
      })
    }
    var pp = ht(37490),
      hp = ht(3941),
      Lp = ht(37483);
    const Rp = "gold",
      Ap = "Gold Coin";

    function bp() {
      var tt, pt;
      return null !== (tt = null === (pt = (0, hp.j)("currencyAmounts")) || void 0 === pt ? void 0 : pt[Rp].amount) && void 0 !== tt ? tt : 0
    }
    const Up = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Gp = [{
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
    let ep = 1;

    function kp(tt) {
      var pt;
      let {
        sounds: ht
      } = tt;
      const Lt = null === (pt = (0, hp.j)("currencyAmounts")) || void 0 === pt ? void 0 : pt[Rp];
      return !Lt || Lt.hidden ? null : (0, Qt.jsx)(mp, {
        gold: Lt.amount,
        sounds: ht
      })
    }

    function mp(tt) {
      let {
        gold: pt,
        sounds: ht
      } = tt;
      const Lt = (0, it.c)(),
        [At, bt] = (0, Rt.useState)([]),
        Ut = (0, Rt.useRef)(null),
        Gt = (0, Rt.useRef)(null),
        et = (0, Rt.useRef)(null),
        mt = (0, Rt.useRef)(null),
        Tt = (0, Rt.useRef)(pt);
      (0, Rt.useLayoutEffect)((() => {
        const tt = pt - Tt.current;
        if (Tt.current = pt, !(tt <= 0) && (ht.onGain(), !Lt && !(0, kt.c)())) {
          const pt = function(tt) {
            const pt = Math.max(1, Math.min(8, Math.floor(tt))),
              ht = Math.floor(tt / pt),
              Lt = [];
            for (let Rt = 0; Rt < pt; Rt++) {
              const At = -Math.PI / 2 + (1 === pt ? 0 : 2.4 * (Rt / (pt - 1) - .5)) + .3 * (Math.random() - .5),
                bt = 40 + 35 * Math.random();
              Lt.push({
                id: ep++,
                burst: {
                  x: Math.cos(At) * bt,
                  y: Math.sin(At) * bt
                },
                gold: Rt === pt - 1 ? tt - ht * (pt - 1) : ht,
                delayMs: 45 * Rt,
                step: Rt,
                steps: pt
              })
            }
            return Lt
          }(tt);
          bt((tt => [...tt, ...pt.slice(0, Math.max(0, 24 - tt.length))]))
        }
      }), [pt]), (0, Rt.useEffect)((() => () => {
        var tt;
        null === (tt = et.current) || void 0 === tt || tt.cancel()
      }), []), (0, Rt.useLayoutEffect)((() => () => {
        Lp.b.setInFlight(Rp, 0)
      }), []);
      const Ot = (0, Rt.useCallback)(((tt, pt) => {
          mt.current = pt, ht.onCoinLanded(tt.step, tt.steps), bt((pt => pt.filter((pt => {
            let {
              id: ht
            } = pt;
            return ht !== tt.id
          }))))
        }), [ht]),
        rt = At.length,
        ft = (0, Rt.useRef)(rt);
      (0, Rt.useEffect)((() => {
        var tt, pt;
        rt < ft.current && (null === (tt = et.current) || void 0 === tt || tt.cancel(), et.current = (null !== (pt = mt.current) && void 0 !== pt ? pt : Ut.current).animate(0 === rt ? Gp : Up, {
          duration: 0 === rt ? 380 : 160,
          easing: "ease-out"
        }));
        ft.current = rt
      }), [rt]);
      const qt = At.reduce(((tt, pt) => tt + pt.gold), 0);
      return (0, Rt.useLayoutEffect)((() => {
        Lp.b.setInFlight(Rp, qt)
      }), [qt]), (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Qt.jsxs)("div", {
            ref: Ut,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Qt.jsx)("span", {
              ref: Gt,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Qt.jsx)(Kt.e, {
                itemName: Ap,
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, pp.e)(Math.max(0, pt - qt))
            })]
          })
        }), (0, Xt.createPortal)(At.map((tt => (0, Qt.jsx)(Tp, {
          coin: tt,
          target: Gt,
          onLanded: Ot
        }, tt.id))), document.body)]
      })
    }

    function Tp(tt) {
      let {
        coin: pt,
        target: ht,
        onLanded: Lt
      } = tt;
      const At = (0, Rt.useRef)(null),
        [bt] = (0, Rt.useState)((() => Lp.b.getLanding(Rp))),
        [Ut, Gt] = (0, Rt.useState)(null !== bt);
      return (0, Rt.useEffect)((() => {
        const tt = (null !== bt && void 0 !== bt ? bt : ht.current).getBoundingClientRect(),
          {
            burst: Rt
          } = pt,
          Ut = window.innerWidth / 2,
          et = window.innerHeight / 2,
          kt = tt.left + tt.width / 2,
          mt = tt.top + tt.height / 2,
          Tt = At.current.animate([{
            transform: `translate(${Ut}px, ${et}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Ut+.7*Rt.x}px, ${et+.7*Rt.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Ut+Rt.x}px, ${et+Rt.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Ut+Rt.x}px, ${et+Rt.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${kt}px, ${mt}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: pt.delayMs,
            fill: "both"
          });
        let Ot = Tt;
        Ot.onfinish = () => {
          Lt(pt, bt)
        };
        const rt = Lp.b.subscribe((() => {
          var tt;
          if (null === bt || Ot !== Tt || Lp.b.hasLanding(Rp, bt)) return;
          const Rt = ht.current.getBoundingClientRect();
          Tt.commitStyles(), Ot = At.current.animate([{
            transform: `translate(${Rt.left+Rt.width/2}px, ${Rt.top+Rt.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + pt.delayMs - Number(null !== (tt = Tt.currentTime) && void 0 !== tt ? tt : 0)),
            easing: "ease-in",
            fill: "both"
          }), Ot.onfinish = () => {
            Lt(pt, null)
          }, Tt.onfinish = null, Tt.cancel(), Gt(!1)
        }));
        return () => {
          rt(), Ot.onfinish = null, Ot.cancel()
        }
      }), [pt, ht, bt, Lt]), (0, Qt.jsx)("div", {
        ref: At,
        className: rt()("GreenvilleGoldCoin", {
          IntoMenu: Ut
        }),
        children: (0, Qt.jsx)(Kt.e, {
          itemName: Ap,
          amount: 0
        })
      })
    }
    var Op = ht(42693);
    class rp {
      constructor(tt) {
        this.onTimedOut = tt, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.b;
        this.timer ??= setTimeout(this.onTimeout, tt)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class fp {
      constructor(tt, pt) {
        this.send = tt, this.onAnswersTimedOut = pt, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const tt = performance.now();
          for (; this.unanswered.length > 0 && tt - this.unanswered[0].sentAtMs >= Op.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new rp(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((tt => {
          let {
            request: pt
          } = tt;
          return pt
        }))
      }
      Cm() {
        return 0 === this.unanswered.length
      }
      push(tt) {
        const pt = this.nextId++;
        this.unanswered.push({
          request: tt,
          id: pt,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(tt, pt)
      }
      takeAnswer(tt) {
        const pt = this.unanswered.findIndex((pt => pt.id === tt));
        if (-1 === pt) return null;
        const {
          request: ht
        } = this.unanswered[pt];
        return this.unanswered.splice(0, pt + 1), this.waitForOldest(), ht
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Op.b - performance.now()))
      }
    }
    class Kp {
      constructor(tt, pt, ht) {
        this.confirmed = tt, this.send = pt, this.onAnswersTimedOut = ht, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new rp(this.onAnswerTimeout)
      }
      confirm(tt) {
        this.confirmed = tt
      }
      getLastPending() {
        var tt, pt;
        return null !== (tt = this.held) && void 0 !== tt ? tt : null === (pt = this.sent) || void 0 === pt ? void 0 : pt.BO
      }
      getLatest() {
        var tt;
        return null !== (tt = this.getLastPending()) && void 0 !== tt ? tt : this.confirmed
      }
      Cm() {
        return void 0 === this.sent
      }
      push(tt) {
        void 0 === this.sent ? this.sendPick(tt) : this.held = tt
      }
      takeAnswer(tt, pt) {
        var ht;
        this.confirmed = pt, tt === (null === (ht = this.sent) || void 0 === ht ? void 0 : ht.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(tt) {
        this.sent = {
          BO: tt,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(tt, this.sent.id)
      }
      sendHeld() {
        const tt = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== tt && tt !== this.confirmed && (this.sendPick(tt), !0)
      }
    }
    class ip {
      constructor(tt, pt, ht) {
        this.closed = tt, this.bm = pt, this.menu = ht, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = tt
      }
      getView() {
        return this.view
      }
      show(tt) {
        this.set(tt), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(tt) {
        this.view = tt, this.bm(tt)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const qp = "greenvilleDepotView",
      op = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Ip extends ip {
      constructor(tt, pt, ht) {
        super(op, tt, pt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.BO = tt => {
          const pt = this.getView();
          tt !== pt.picked && (this.picks.push(tt), this.set({
            ...pt,
            picked: tt,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Kp(0, ht, this.onAnswersTimedOut)
      }
      dm(tt) {
        if ("openDepot" === tt[0]) {
          const pt = tt[4];
          null !== pt && this.picks.takeAnswer(pt, tt[2]);
          const ht = this.getView();
          if (null !== pt && !ht.open) return;
          this.picks.confirm(tt[2]);
          const Lt = this.picks.getLatest(),
            Rt = !ht.open;
          this.show({
            open: !0,
            explosives: tt[1],
            picked: Lt,
            selected: Rt ? Lt : ht.selected,
            level: tt[3],
            line: Rt ? "demolitionDepotIntro" : ht.line
          })
        } else "closeDepot" !== tt[0] && "hide" !== tt[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Qp = ht(1679),
      Yp = ht(1762),
      Bp = ht(37457),
      Dp = ht(5678),
      Mp = ht(2353),
      Cp = ht(6434);

    function jp(tt) {
      var pt;
      let {
        item: ht,
        className: Lt
      } = tt;
      return (0, Qt.jsx)(Mp.c, {
        className: Lt,
        text: null !== (pt = (0, Bp.displayNameOf)((0, Dp.c)(ht))) && void 0 !== pt ? pt : ht
      })
    }

    function lp(tt) {
      let {
        item: pt
      } = tt;
      return (0, Qt.jsx)(Kt.e, {
        itemName: pt,
        amount: 0
      })
    }

    function Xp(tt) {
      let {
        open: pt,
        onDismiss: ht,
        title: Lt,
        className: Rt,
        headerExtra: At,
        tabs: bt,
        status: Ut,
        children: Gt
      } = tt;
      const et = `${Rt}Title`;
      return (0, Qt.jsx)(Cp.b, {
        show: pt,
        close: ht,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Qt.jsxs)("section", {
          className: rt()("GreenvilleBoard", Rt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": et,
          children: [(0, Qt.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Qt.jsx)("h2", {
              id: et,
              className: "VisuallyHidden",
              children: Lt
            }), At, (0, Qt.jsx)(Yp.k, {
              onClick: ht
            })]
          }), bt, (0, Qt.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Gt
          }), Ut && (0, Qt.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Ut.speaker
            }), Ut.line]
          })]
        })
      })
    }

    function sp(tt) {
      let {
        tabs: pt,
        selected: ht,
        onSelect: Lt
      } = tt;
      return (0, Qt.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: pt.map((tt => {
          const pt = tt.id === ht;
          return (0, Qt.jsxs)("button", {
            type: "button",
            className: rt()("GreenvilleBoardTab", {
              Selected: pt
            }),
            "aria-pressed": pt,
            "data-pad-tab": !0,
            "data-pad-selected": pt ? "true" : void 0,
            onClick: () => {
              Lt(tt.id)
            },
            children: [tt.label, tt.badge]
          }, tt.id)
        }))
      })
    }

    function dp(tt) {
      let {
        className: pt,
        roomy: ht = !1,
        children: Lt
      } = tt;
      return (0, Qt.jsx)("div", {
        className: rt()("GreenvilleBoardTiles", pt, {
          Roomy: ht
        }),
        style: ht ? {
          "--tile-columns": (At = Rt.Children.count(Lt), At <= 3 ? At : Math.min(4, Math.ceil(At / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Lt
      });
      var At
    }

    function Wp(tt) {
      let {
        icon: pt,
        name: ht,
        selected: Lt,
        locked: Rt = !1,
        className: At,
        onSelect: bt,
        children: Ut
      } = tt;
      return (0, Qt.jsxs)("button", {
        type: "button",
        className: rt()("GreenvilleBoardTile", At, {
          Selected: Lt,
          Locked: Rt
        }),
        "aria-pressed": Lt,
        "data-pad-default-focus": Lt || void 0,
        onClick: bt,
        children: [(0, Qt.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: pt
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: ht
        }), Ut]
      })
    }

    function Pp(tt) {
      let {
        icon: pt,
        name: ht,
        badges: Lt,
        children: Rt
      } = tt;
      return (0, Qt.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Qt.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Qt.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: pt
            })
          }), (0, Qt.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Qt.jsx)("h3", {
              children: ht
            }), Lt && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Lt
            })]
          })]
        }), Rt]
      })
    }

    function gp(tt) {
      let {
        level: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Qt.jsx)(Qp.e, {
          name: "lock"
        }), ht("greenvilleGame:boardLevelBadge", {
          level: pt
        })]
      })
    }

    function Fp() {
      const {
        t: tt
      } = (0, Wt.A)();
      return (0, Qt.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:demolitionDepotPicked")
      })
    }

    function np(tt) {
      let {
        line: pt,
        picked: ht,
        level: Lt
      } = tt;
      const Rt = pt[3];
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [ht && (0, Qt.jsx)(Fp, {}), Rt > Lt && (0, Qt.jsx)(gp, {
          level: Rt
        })]
      })
    }

    function vp(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = pt.selected, At = pt.explosives[Rt], [bt, Ut, Gt, et, kt] = At, mt = Rt === pt.picked, Tt = et > pt.level;
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(lp, {
          item: bt
        }),
        name: Lt(`greenvilleGame:${Ut}`),
        badges: Tt && (0, Qt.jsx)(gp, {
          level: et
        }),
        children: [(0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Lt(`greenvilleGame:${Gt}`)
        }), (0, Qt.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Lt("greenvilleGame:demolitionDepotMaxLive", {
            count: kt
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [mt && (0, Qt.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Lt("greenvilleGame:demolitionDepotPicked")
          }), !mt && (0, Qt.jsx)(Yp.e, {
            disabled: Tt,
            onClick: () => {
              ht.BO(Rt)
            },
            children: Lt("greenvilleGame:demolitionDepotLoad")
          }), Tt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Lt("greenvilleGame:demolitionDepotLocked", {
              level: et
            })
          })]
        })]
      })
    }

    function Zp(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, qt.i)(qp, pt.getView()),
        {
          t: Lt
        } = (0, Wt.A)();
      return 0 === ht.explosives.length ? null : (0, Qt.jsxs)(Xp, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Qt.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Lt("greenvilleGame:demolitionDepotLevel", {
            level: ht.level
          })
        }),
        status: {
          speaker: Lt("greenvilleGame:demolitionGrubnikName"),
          line: Lt(`greenvilleGame:${ht.line}`)
        },
        children: [(0, Qt.jsx)(dp, {
          roomy: !0,
          children: ht.explosives.map(((tt, Rt) => {
            const [At, bt, Ut, Gt, et] = tt;
            return (0, Qt.jsxs)(Wp, {
              icon: (0, Qt.jsx)(lp, {
                item: At
              }),
              name: Lt(`greenvilleGame:${bt}`),
              selected: Rt === ht.selected,
              locked: Gt > ht.level,
              className: rt()("GreenvilleDepotCrate", {
                Picked: Rt === ht.picked
              }),
              onSelect: () => {
                pt.select(Rt)
              },
              children: [(0, Qt.jsx)(np, {
                line: tt,
                picked: Rt === ht.picked,
                level: ht.level
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Lt("greenvilleGame:demolitionDepotMaxLive", {
                  count: et
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Lt(`greenvilleGame:${Ut}`)
              })]
            }, At)
          }))
        }), (0, Qt.jsx)(vp, {
          view: ht,
          controller: pt
        })]
      })
    }
    const yp = "greenvilleGarageView",
      Np = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class wp extends ip {
      constructor(tt, pt, ht) {
        super(Np, tt, pt), this.picks = void 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.BO = tt => {
          tt !== this.picks.getLastPending() && (this.picks.push(tt), this.set({
            ...this.getView(),
            out: tt,
            awaiting: !this.picks.Cm(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Cm()
          })
        }, this.picks = new Kp(null, ht, this.onAnswersTimedOut)
      }
      dm(tt) {
        if ("open" === tt[0]) {
          var pt;
          const ht = tt[3];
          null !== ht && this.picks.takeAnswer(ht, tt[2]);
          const Lt = this.getView();
          if (null !== ht && !Lt.open) return;
          this.picks.confirm(tt[2]);
          const Rt = tt[1],
            At = this.picks.getLatest(),
            bt = !Lt.open;
          this.show({
            open: !0,
            cars: Rt,
            out: At,
            awaiting: !this.picks.Cm(),
            selected: bt ? null !== (pt = null !== At && void 0 !== At ? At : Rt[0]) && void 0 !== pt ? pt : null : Lt.selected,
            line: bt ? "dealershipGarageIntro" : Lt.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function xp() {
      const {
        t: tt
      } = (0, Wt.A)();
      return (0, Qt.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: tt("greenvilleGame:dealershipGarageOut")
      })
    }

    function Hp(tt) {
      let {
        car: pt,
        out: ht,
        awaiting: Lt,
        controller: Rt
      } = tt;
      const {
        t: At
      } = (0, Wt.A)();
      return (0, Qt.jsx)(Pp, {
        icon: (0, Qt.jsx)(lp, {
          item: pt
        }),
        name: (0, Qt.jsx)(jp, {
          item: pt
        }),
        children: (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [ht && (0, Qt.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: At("greenvilleGame:dealershipGarageOut")
          }), (0, Qt.jsx)(Yp.e, {
            disabled: ht && Lt,
            onClick: () => {
              Rt.BO(pt)
            },
            children: At(ht ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Vp(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, qt.i)(yp, pt.getView()),
        {
          t: Lt
        } = (0, Wt.A)(),
        Rt = 0 === ht.cars.length;
      return (0, Qt.jsxs)(Xp, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Lt("greenvilleGame:dealershipDelName"),
          line: Lt(Rt ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${ht.line}`)
        },
        children: [!Rt && (0, Qt.jsx)(dp, {
          roomy: !0,
          children: ht.cars.map((tt => {
            const Lt = tt === ht.out;
            return (0, Qt.jsx)(Wp, {
              icon: (0, Qt.jsx)(lp, {
                item: tt
              }),
              name: (0, Qt.jsx)(jp, {
                item: tt
              }),
              selected: tt === ht.selected,
              className: rt()("GreenvilleGarageBay", {
                Out: Lt
              }),
              onSelect: () => {
                pt.select(tt)
              },
              children: Lt && (0, Qt.jsx)(xp, {})
            }, tt)
          }))
        }), null !== ht.selected && (0, Qt.jsx)(Hp, {
          car: ht.selected,
          out: ht.selected === ht.out,
          awaiting: ht.awaiting,
          controller: pt
        })]
      })
    }
    const cp = {
        kind: "intro"
      },
      zp = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: cp
      };

    function ap(tt) {
      let [pt, ht, Lt, Rt, At, bt] = tt;
      return {
        slot: pt,
        titleKey: ht,
        items: Lt,
        exp: Rt,
        gold: At,
        Ae: bt,
        ready: Lt.every((tt => {
          let [, pt, ht] = tt;
          return ht >= pt
        }))
      }
    }

    function Ep(tt, pt) {
      return "sell" === pt.action ? function(tt, pt) {
        const ht = tt.sellLines.map((tt => {
          const [ht, , Lt] = tt;
          return null !== pt && pt !== ht ? tt : [ht, 0, Lt]
        }));
        return {
          ...tt,
          sellLines: ht
        }
      }(tt, pt.item) : "accept" === pt.action ? function(tt, pt) {
        var ht;
        const Lt = tt.orders[pt];
        return {
          ...tt,
          tracked: null !== (ht = tt.tracked) && void 0 !== ht ? ht : pt,
          orders: tt.orders.map((tt => tt === Lt ? {
            ...tt,
            Ae: !0
          } : tt)),
          sellLines: tt.sellLines.map((tt => {
            const [pt, ht, Rt] = tt, At = Lt.items.find((tt => {
              let [ht] = tt;
              return ht === pt
            }));
            return void 0 === At ? tt : [pt, Math.max(0, ht - At[1]), Rt]
          }))
        }
      }(tt, pt.slot) : "track" === pt.action ? {
        ...tt,
        tracked: pt.slot
      } : {
        ...tt,
        delivering: [...tt.delivering, pt.slot]
      }
    }
    const Sp = "greenvilleLumberMillView",
      Jp = "greenvilleLumberTrackerView";
    class th extends ip {
      constructor(tt, pt, ht, Lt) {
        super(zp, tt, ht), this.publishTracker = pt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = cp, this.selectTab = tt => {
          this.tab = tt, this.set({
            ...this.getView(),
            tab: tt
          })
        }, this.selectOrder = tt => {
          this.selectedSlot = tt, this.set({
            ...this.getView(),
            selectedSlot: tt
          })
        }, this.selectWood = tt => {
          this.selectedWood = tt, this.set({
            ...this.getView(),
            selectedWood: tt
          })
        }, this.accept = tt => {
          this.findOrder(tt).Ae || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          this.getView().tracked !== tt && this.findOrder(tt).Ae && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const pt = this.findOrder(tt);
          pt.Ae && pt.ready && !this.getView().delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = tt => {
          this.getView().sellLines.some((pt => {
            let [ht, Lt] = pt;
            return Lt > 0 && (null === tt || tt === ht)
          })) && this.queue({
            action: "sell",
            item: tt
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new fp(((tt, pt) => {
          Lt(function(tt, pt) {
            return "sell" === tt.action ? {
              lumberAction: "sell",
              lumberSellItem: tt.item,
              greenvilleLumberRequestId: pt
            } : {
              lumberAction: tt.action,
              lumberSlot: tt.slot,
              greenvilleLumberRequestId: pt
            }
          }(tt, pt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      dm(tt) {
        if ("open" === tt[0]) {
          const ht = tt[5],
            Lt = null === ht ? null : this.commands.takeAnswer(ht),
            Rt = !this.getView().open;
          if (null !== ht && Rt) return;
          if (Rt) this.onReopened(tt);
          else if (null !== Lt) {
            var pt;
            this.line = null !== (pt = function(tt, pt, ht) {
              if ("deliver" === tt.action) {
                const [, Lt] = pt[1][tt.slot];
                return ht[1][tt.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Lt
                }
              }
              if ("sell" !== tt.action) return null;
              let Lt = 0;
              return pt[3].forEach(((pt, Rt) => {
                let [At, bt] = pt;
                null !== tt.item && tt.item !== At || (Lt += Math.max(0, bt - ht[3][Rt][1]))
              })), Lt > 0 ? {
                kind: "bought",
                count: Lt
              } : null
            }(Lt, this.board, tt)) && void 0 !== pt ? pt : this.line
          }
          this.board = tt, this.show(this.getBoardView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : ap(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(tt) {
        return this.getView().orders.find((pt => pt.slot === tt))
      }
      onReopened(tt) {
        let [, pt, , ht] = tt;
        const Lt = pt.map(ap).find((tt => tt.Ae && tt.ready)),
          Rt = ht.findIndex((tt => {
            let [, pt] = tt;
            return pt > 0
          }));
        void 0 === Lt && -1 !== Rt || (this.tab = "orders"), void 0 !== Lt && (this.selectedSlot = Lt.slot), -1 === Rt || this.selectedWood < ht.length && ht[this.selectedWood][1] > 0 || (this.selectedWood = Rt), this.line = cp
      }
      getBoardView() {
        const [, tt, pt, ht, Lt] = this.board;
        let Rt = {
          open: !0,
          orders: tt.map(ap),
          tracked: pt,
          sellLines: ht,
          level: Lt,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const At of this.commands.getPending()) Rt = Ep(Rt, At);
        return Rt
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var ph = ht(1646),
      hh = ht(2444);

    function Lh(tt) {
      let {
        amount: pt,
        fullAmount: ht = pt,
        item: Lt = Ap,
        held: Rt,
        inTile: At = !1,
        iconRef: bt
      } = tt;
      return (0, Qt.jsx)(ph.d, {
        delayShow: 200,
        hoverOnly: At,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Qt.jsx)(Rh, {
          item: Lt,
          amount: pt,
          held: Rt
        }),
        children: (0, Qt.jsxs)("span", {
          className: rt()("GreenvilleBoardChip", {
            Short: void 0 !== Rt && Rt < pt
          }),
          children: [(0, Qt.jsx)("span", {
            ref: bt,
            className: "GreenvilleBoardChipIcon",
            children: (0, Qt.jsx)(lp, {
              item: Lt
            })
          }), ht > pt && (0, Qt.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: ht.toLocaleString()
          }), pt.toLocaleString()]
        })
      })
    }

    function Rh(tt) {
      let {
        item: pt,
        amount: ht,
        held: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), At = (0, hh.h)("itemInfo", (tt => tt[pt]));
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Qt.jsx)(lp, {
              item: pt
            })
          }), (0, Qt.jsx)(jp, {
            item: pt,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === At || void 0 === At ? void 0 : At.description) && (0, Qt.jsx)(Mp.c, {
          text: At.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Lt && (0, Qt.jsxs)("div", {
          className: rt()("GreenvilleChipTooltipHeld", {
            Short: Lt < ht
          }),
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Rt("greenvilleGame:boardYouHave")
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Lt.toLocaleString()
            }), ` / ${ht.toLocaleString()}`]
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Qt.jsx)("span", {
              style: {
                width: (ht > 0 ? 100 * Math.min(1, Lt / ht) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Ah(tt) {
      let {
        children: pt
      } = tt;
      const ht = (0, Rt.useRef)(null);
      (0, Lp.d)(Rp, ht);
      const Lt = (0, Lp.e)(Rp, bp());
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [pt, (0, Qt.jsx)(Lh, {
          amount: Lt,
          iconRef: ht
        })]
      })
    }

    function bh(tt, pt, ht) {
      const Lt = (0, Rt.useRef)({
          slot: tt,
          Ae: pt
        }),
        At = (0, Rt.useRef)(-1 / 0);
      return (0, Rt.useLayoutEffect)((() => {
        Lt.current.slot === tt && Lt.current.Ae && !pt && (At.current = performance.now()), Lt.current = {
          slot: tt,
          Ae: pt
        }
      }), [tt, pt]), () => {
        performance.now() - At.current >= 500 && ht(tt)
      }
    }
    const Uh = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Gh(tt, pt) {
      return tt.Ae ? tt.ready ? "Ready" : tt.slot === pt ? "Tracking" : "Accepted" : "New"
    }

    function eh(tt) {
      let {
        state: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsx)("span", {
        className: rt()("GreenvilleBoardBadge GreenvilleLumberState", pt, {
          Muted: "Accepted" === pt
        }),
        children: ht(`greenvilleGame:${Uh[pt]}`)
      })
    }

    function kh(tt) {
      let {
        order: pt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: pt.items.map((tt => {
          let [pt, ht, Lt] = tt;
          const Rt = Lt >= ht;
          return (0, Qt.jsxs)("span", {
            className: rt()("GreenvilleLumberNeed", {
              Met: Rt
            }),
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Qt.jsx)(lp, {
                item: pt
              })
            }), (0, Qt.jsx)(jp, {
              item: pt,
              className: "GreenvilleLumberNeedName"
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Lt, ht).toLocaleString(), "/", ht.toLocaleString()]
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Rt && "\u2713"
            })]
          }, pt)
        }))
      })
    }

    function mh(tt) {
      let {
        order: pt,
        inTile: ht = !1
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Qt.jsx)(Lh, {
          amount: pt.gold,
          inTile: ht
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Lt("greenvilleGame:boardExpGain", {
            exp: pt.exp
          })
        })]
      })
    }

    function Th(tt) {
      let {
        view: pt,
        order: ht,
        controller: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), {
        slot: At,
        items: bt,
        Ae: Ut,
        ready: Gt
      } = ht, et = bh(At, Ut, Lt.accept), kt = bt.reduce(((tt, pt) => {
        let [, ht, Lt] = pt;
        return tt + Math.max(0, ht - Lt)
      }), 0);
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Ut && (0, Qt.jsx)(Yp.e, {
          onClick: et,
          children: Rt("greenvilleGame:lumberBoardAccept")
        }), Ut && (0, Qt.jsx)(Yp.m, {
          disabled: !Gt,
          loading: pt.delivering.includes(At),
          onClick: () => {
            Lt.deliver(At)
          },
          children: Rt("greenvilleGame:lumberBoardDeliver")
        }), Ut && !Gt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Rt("greenvilleGame:lumberBoardDeliverMissing", {
            count: kt
          })
        }), Ut && At !== pt.tracked && (0, Qt.jsx)(Yp.S, {
          onClick: () => {
            Lt.track(At)
          },
          children: Rt("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Oh(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = pt.orders[pt.selectedSlot], At = Gh(Rt, pt.tracked), bt = Rt.Ae && Rt.slot === pt.tracked;
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(lp, {
          item: Rt.items[0][0]
        }),
        name: Lt(`greenvilleGame:${Rt.titleKey}`),
        badges: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)(eh, {
            state: At
          }), bt && "Ready" === At && (0, Qt.jsx)(eh, {
            state: "Tracking"
          })]
        }),
        children: [(0, Qt.jsx)(kh, {
          order: Rt
        }), (0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:lumberBoardReward")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(mh, {
                order: Rt
              })
            })]
          })
        }), (0, Qt.jsx)(Th, {
          view: pt,
          order: Rt,
          controller: ht
        })]
      })
    }

    function rh(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(dp, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: pt.orders.map((tt => {
            const Rt = Gh(tt, pt.tracked);
            return (0, Qt.jsxs)(Wp, {
              icon: (0, Qt.jsx)(lp, {
                item: tt.items[0][0]
              }),
              name: Lt(`greenvilleGame:${tt.titleKey}`),
              selected: tt.slot === pt.selectedSlot,
              className: rt()("GreenvilleLumberTicket", Rt),
              onSelect: () => {
                ht.selectOrder(tt.slot)
              },
              children: [(0, Qt.jsx)(eh, {
                state: Rt
              }), (0, Qt.jsx)(kh, {
                order: tt
              }), (0, Qt.jsx)(mh, {
                order: tt,
                inTile: !0
              })]
            }, tt.slot)
          }))
        }), (0, Qt.jsx)(Oh, {
          view: pt,
          controller: ht
        })]
      })
    }

    function fh(tt) {
      let {
        item: pt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Qt.jsx)(lp, {
          item: pt
        })
      })
    }

    function Kh(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), [Rt, At, bt] = pt.sellLines[pt.selectedWood], Ut = function(tt, pt) {
        let ht = 0,
          Lt = 0;
        for (const Rt of tt.orders)
          if (Rt.Ae)
            for (const [tt, At, bt] of Rt.items) tt === pt && (ht += At, Lt = bt);
        return Math.min(ht, Lt)
      }(pt, Rt), Gt = pt.sellLines.some((tt => {
        let [, pt] = tt;
        return pt > 0
      }));
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(fh, {
          item: Rt
        }),
        name: (0, Qt.jsx)(jp, {
          item: Rt
        }),
        badges: At > 0 && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Lt("greenvilleGame:lumberBoardSellHeld", {
            count: At
          })
        }),
        children: [(0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              children: (Ut + At).toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:lumberBoardSellKept")
            }), (0, Qt.jsx)("dd", {
              children: Ut.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:lumberBoardSellSpare")
            }), (0, Qt.jsx)("dd", {
              className: rt()("GreenvilleLumberSpare", {
                None: 0 === At
              }),
              children: At.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:lumberBoardSellEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(Lh, {
                amount: bt
              })
            })]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Qt.jsxs)(Yp.m, {
            disabled: 0 === At,
            onClick: () => {
              ht.sell(Rt)
            },
            children: [At > 0 && Lt("greenvilleGame:lumberBoardSell", {
              count: At
            }), 0 === At && Lt(Ut > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Qt.jsx)(Yp.e, {
            disabled: !Gt,
            onClick: () => {
              ht.sell(null)
            },
            children: Lt("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function ih(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(dp, {
          className: "GreenvilleLumberWoodPile",
          children: pt.sellLines.map(((tt, Rt) => {
            let [At, bt, Ut] = tt;
            return (0, Qt.jsxs)(Wp, {
              icon: (0, Qt.jsx)(fh, {
                item: At
              }),
              name: (0, Qt.jsx)(jp, {
                item: At
              }),
              selected: Rt === pt.selectedWood,
              className: rt()("GreenvilleLumberWood", {
                Spare: bt > 0
              }),
              onSelect: () => {
                ht.selectWood(Rt)
              },
              children: [bt > 0 && (0, Qt.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Lt("greenvilleGame:lumberBoardSellHeld", {
                  count: bt
                })
              }), (0, Qt.jsx)(Lh, {
                amount: Ut,
                inTile: !0
              })]
            }, At)
          }))
        }), (0, Qt.jsx)(Kh, {
          view: pt,
          controller: ht
        })]
      })
    }

    function qh(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, qt.i)(Sp, pt.getView()),
        {
          t: Lt
        } = (0, Wt.A)(),
        Rt = function(tt) {
          const {
            t: pt
          } = (0, Wt.A)();
          return "delivered" === tt.kind ? pt("greenvilleGame:lumberTimbertoothThanks", {
            order: pt(`greenvilleGame:${tt.titleKey}`)
          }) : "bought" === tt.kind ? pt("greenvilleGame:lumberTimbertoothBought", {
            count: tt.count
          }) : pt("greenvilleGame:lumberBoardIntro")
        }(ht.line);
      if (0 === ht.orders.length) return null;
      const At = ht.orders.filter((tt => tt.Ae && tt.ready)).length,
        bt = ht.sellLines.reduce(((tt, pt) => {
          let [, ht] = pt;
          return tt + ht
        }), 0);
      return (0, Qt.jsxs)(Xp, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Qt.jsx)(Ah, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Lt("greenvilleGame:lumberBoardLevel", {
              level: ht.level
            })
          })
        }),
        tabs: (0, Qt.jsx)(sp, {
          tabs: [{
            id: "orders",
            label: Lt("greenvilleGame:lumberBoardOrders"),
            badge: At > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Lt("greenvilleGame:lumberBoardReadyCount", {
                count: At
              })
            })
          }, {
            id: "sell",
            label: Lt("greenvilleGame:lumberBoardSellHeading"),
            badge: bt > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Lt("greenvilleGame:lumberBoardSellHeld", {
                count: bt
              })
            })
          }],
          selected: ht.tab,
          onSelect: pt.selectTab
        }),
        status: {
          speaker: Lt("greenvilleGame:lumberTimbertoothName"),
          line: Rt
        },
        children: ["orders" === ht.tab && (0, Qt.jsx)(rh, {
          view: ht,
          controller: pt
        }), "sell" === ht.tab && (0, Qt.jsx)(ih, {
          view: ht,
          controller: pt
        })]
      })
    }

    function oh(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(Jp, null);
      const {
        t: ht
      } = (0, Wt.A)(), Lt = pt.getTracker();
      return null === Lt ? null : (0, Qt.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ht(`greenvilleGame:${Lt.titleKey}`)
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Lt.items.map((tt => {
            let [pt, ht, Lt] = tt;
            return (0, Qt.jsxs)("li", {
              className: rt()("GreenvilleTrackerRow", {
                Done: Lt >= ht
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Kt.e, {
                  itemName: pt,
                  amount: 0
                })
              }), (0, Qt.jsx)(jp, {
                item: pt,
                className: "GreenvilleTrackerLabel"
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Lt, ht), "/", ht]
              })]
            }, pt)
          }))
        }), Lt.ready && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ht("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Ih = "greenvilleOreBuyerView",
      Qh = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Yh extends ip {
      constructor(tt, pt, ht) {
        super(Qh, tt, pt), this.sales = void 0, this.serverLines = [], this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.sell = tt => {
          this.getView().lines.some((pt => {
            let [ht, , , Lt] = pt;
            return Lt > 0 && (null === tt || tt === ht)
          })) && (this.sales.push(tt), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const tt = this.getView();
          tt.open && this.set({
            ...tt,
            lines: this.getLines()
          })
        }, this.sales = new fp(ht, this.onAnswersTimedOut)
      }
      dm(tt) {
        if ("close" !== tt[0]) {
          const [, pt, ht] = tt, Lt = "open" === tt[0] ? tt[3] : null;
          null !== Lt && this.sales.takeAnswer(Lt);
          const Rt = this.getView();
          if ((null !== Lt || "refresh" === tt[0]) && !Rt.open) return;
          this.serverLines = pt;
          const At = pt.findIndex((tt => tt[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Rt.open ? Rt.selected : Math.max(0, At),
            level: ht
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const tt = this.sales.getPending();
        return this.serverLines.map((pt => {
          const [ht, Lt, Rt, , At] = pt;
          return tt.some((tt => null === tt || tt === ht)) ? [ht, Lt, Rt, 0, At] : pt
        }))
      }
    }

    function Bh(tt) {
      let {
        line: pt,
        level: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), [, , Rt, At, bt] = pt;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [At > 0 && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Lt("greenvilleGame:oreBuyerHeld", {
            count: At
          })
        }), Rt > ht && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Qt.jsx)(Qp.e, {
            name: "lock"
          }), Lt("greenvilleGame:boardLevelBadge", {
            level: Rt
          })]
        }), Rt <= ht && bt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Lt("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Dh(tt) {
      let {
        line: pt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Qt.jsx)(lp, {
          item: pt[0]
        })
      })
    }

    function Mh(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = pt.lines[pt.selected], [At, bt, Ut, Gt, et] = Rt, kt = Ut > pt.level, mt = pt.lines.some((tt => tt[3] > 0));
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(Dh, {
          line: Rt
        }),
        name: (0, Qt.jsx)(jp, {
          item: At
        }),
        badges: (0, Qt.jsx)(Bh, {
          line: Rt,
          level: pt.level
        }),
        children: [(0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              className: rt()("GreenvilleOreHeld", {
                None: 0 === Gt
              }),
              children: Gt.toLocaleString()
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:oreBuyerPriceEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(Lh, {
                amount: bt
              })
            })]
          })]
        }), et && (0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Lt("greenvilleGame:oreBuyerLegendary")
        }), kt && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Lt("greenvilleGame:oreBuyerLocked", {
              level: Ut
            })
          }), (0, Qt.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Lt("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Qt.jsxs)(Yp.m, {
            disabled: 0 === Gt,
            onClick: () => {
              ht.sell(At)
            },
            children: [Gt > 0 && Lt("greenvilleGame:oreBuyerSell", {
              count: Gt
            }), 0 === Gt && Lt("greenvilleGame:oreBuyerSellNone")]
          }), (0, Qt.jsx)(Yp.e, {
            disabled: !mt,
            onClick: () => {
              ht.sell(null)
            },
            children: Lt("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Ch(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, qt.i)(Ih, pt.getView()),
        {
          t: Lt
        } = (0, Wt.A)();
      return 0 === ht.lines.length ? null : (0, Qt.jsxs)(Xp, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Qt.jsx)(Ah, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Lt("greenvilleGame:oreBuyerLevel", {
              level: ht.level
            })
          })
        }),
        status: {
          speaker: Lt("greenvilleGame:oreBuyerName"),
          line: Lt("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Qt.jsx)(dp, {
          roomy: !0,
          children: ht.lines.map(((tt, Lt) => {
            const [Rt, At, bt, Ut, Gt] = tt;
            return (0, Qt.jsxs)(Wp, {
              icon: (0, Qt.jsx)(Dh, {
                line: tt
              }),
              name: (0, Qt.jsx)(jp, {
                item: Rt
              }),
              selected: Lt === ht.selected,
              locked: bt > ht.level && 0 === Ut,
              className: rt()("GreenvilleOreTile", {
                Legendary: Gt
              }),
              onSelect: () => {
                pt.select(Lt)
              },
              children: [(0, Qt.jsx)(Bh, {
                line: tt,
                level: ht.level
              }), (0, Qt.jsx)(Lh, {
                amount: At,
                inTile: !0
              })]
            }, Rt)
          }))
        }), (0, Qt.jsx)(Mh, {
          view: ht,
          controller: pt
        })]
      })
    }
    const jh = {
      kind: "greet"
    };

    function lh(tt) {
      return tt.every((tt => {
        let [, , pt, ht] = tt;
        return ht >= pt
      }))
    }

    function Xh(tt) {
      let [pt, ht, Lt, Rt, At, bt] = tt;
      return {
        slot: pt,
        nameKey: ht,
        needs: Lt,
        exp: Rt,
        gold: At,
        Ae: bt,
        ready: lh(Lt)
      }
    }

    function sh(tt, pt) {
      let [, , ht, Lt] = tt;
      return pt ? ht : ht - Lt
    }

    function dh(tt, pt) {
      let [ht, Lt] = tt;
      return ht === pt.item && null !== Lt === pt.golden
    }

    function Wh(tt, pt) {
      return (pt.golden ? tt.goldenLines : tt.sellLines).find((tt => dh(tt, pt)))
    }

    function uh(tt, pt) {
      return "sell" === pt.action ? Fh(function(tt, pt, ht) {
        const Lt = tt => {
          if (null !== pt && !dh(tt, pt)) return tt;
          const [Lt, Rt, At, bt, Ut] = tt;
          return [Lt, Rt, At - sh(tt, ht), ht ? 0 : bt, Ut]
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(Lt),
          goldenLines: Ph(tt.goldenLines.map(Lt))
        }
      }(tt, pt.kind, pt.all)) : "accept" === pt.action ? function(tt, pt) {
        var ht;
        const {
          needs: Lt
        } = tt.orders[pt], Rt = tt => {
          const [pt, ht, Rt, At, bt] = tt, Ut = gh(Lt, tt);
          return Ut ? [pt, ht, Rt, Math.min(Rt, At + Ut[2]), bt] : tt
        };
        return {
          ...tt,
          tracked: null !== (ht = tt.tracked) && void 0 !== ht ? ht : pt,
          orders: tt.orders.map((tt => tt.slot === pt ? {
            ...tt,
            Ae: !0
          } : tt)),
          sellLines: tt.sellLines.map(Rt),
          goldenLines: tt.goldenLines.map(Rt)
        }
      }(tt, pt.slot) : "track" === pt.action ? {
        ...tt,
        tracked: pt.slot
      } : Fh(function(tt, pt) {
        const {
          needs: ht
        } = tt.orders[pt], Lt = tt => {
          const [pt, Lt, Rt, At, bt] = tt, Ut = gh(ht, tt);
          return Ut ? [pt, Lt, Rt - Ut[2], At - Ut[2], bt] : tt
        };
        return {
          ...tt,
          sellLines: tt.sellLines.map(Lt),
          goldenLines: Ph(tt.goldenLines.map(Lt)),
          delivering: [...tt.delivering, pt]
        }
      }(tt, pt.slot))
    }

    function Ph(tt) {
      return tt.filter((tt => {
        let [, , pt] = tt;
        return pt > 0
      }))
    }

    function gh(tt, pt) {
      let [ht, Lt] = pt;
      return tt.find((tt => {
        let [pt, Rt] = tt;
        return pt === ht && Rt === Lt
      }))
    }

    function Fh(tt) {
      const pt = (pt, ht) => {
          const Lt = (null === ht ? tt.sellLines : tt.goldenLines).find((tt => {
            let [ht] = tt;
            return ht === pt
          }));
          return Lt ? Lt[2] : 0
        },
        ht = tt.orders.map((ht => {
          if (tt.delivering.includes(ht.slot)) return ht;
          const Lt = ht.needs.map((tt => {
            let [ht, Lt, Rt] = tt;
            return [ht, Lt, Rt, pt(ht, Lt)]
          }));
          return {
            ...ht,
            needs: Lt,
            ready: lh(Lt)
          }
        }));
      return {
        ...tt,
        orders: ht
      }
    }

    function nh(tt) {
      let [, , , pt, ht] = tt;
      return [...pt, ...ht].reduce(((tt, pt) => {
        let [, , ht] = pt;
        return tt + ht
      }), 0)
    }
    const vh = "greenvilleFarmBoardView",
      Zh = "greenvilleFarmTrackerView",
      yh = {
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
        line: jh
      };
    class Nh extends ip {
      constructor(tt, pt, ht, Lt) {
        super(yh, tt, ht), this.publishTracker = pt, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = jh, this.selectTab = tt => {
          this.tab = tt, this.set(this.getBoardView())
        }, this.selectOrder = tt => {
          this.selectedOrder = tt, this.set(this.getBoardView())
        }, this.selectProduce = tt => {
          this.selectedProduce = tt, this.set(this.getBoardView())
        }, this.accept = tt => {
          this.getView().orders[tt].Ae || this.queue({
            action: "accept",
            slot: tt
          })
        }, this.track = tt => {
          const pt = this.getView();
          pt.tracked !== tt && pt.orders[tt].Ae && this.queue({
            action: "track",
            slot: tt
          })
        }, this.deliver = tt => {
          const pt = this.getView(),
            ht = pt.orders[tt];
          ht.Ae && ht.ready && !pt.delivering.includes(tt) && this.queue({
            action: "deliver",
            slot: tt
          })
        }, this.sell = (tt, pt) => {
          this.queueSale({
            item: tt,
            golden: pt
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new fp(((tt, pt) => {
          Lt(function(tt, pt) {
            return "sell" !== tt.action ? {
              farmAction: tt.action,
              farmSlot: tt.slot,
              greenvilleFarmRequestId: pt
            } : tt.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: pt
            } : null === tt.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: pt
            } : {
              farmAction: tt.kind.golden ? "sellGolden" : "sell",
              farmSellItem: tt.kind.item,
              greenvilleFarmRequestId: pt
            }
          }(tt, pt))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      dm(tt) {
        if ("open" === tt[0]) {
          const ht = tt[7],
            Lt = null === ht ? null : this.commands.takeAnswer(ht),
            Rt = !this.getView().open;
          if (null !== ht && Rt) return;
          const At = this.board;
          if (this.board = tt, Rt) this.onReopened();
          else if (null !== Lt) {
            var pt;
            this.line = null !== (pt = function(tt, pt, ht) {
              const Lt = ht[6] - pt[6];
              if (Lt <= 0) return null;
              if ("deliver" === tt.action) return {
                kind: "delivered",
                nameKey: pt[1][tt.slot][1],
                gold: Lt
              };
              const Rt = nh(pt) - nh(ht);
              return "sell" === tt.action && Rt > 0 ? {
                kind: "sold",
                count: Rt,
                gold: Lt
              } : null
            }(Lt, At, tt)) && void 0 !== pt ? pt : this.line
          }
          this.show(this.settleView())
        } else "close" === tt[0] ? this.close() : (this.tracker = null === tt[1] ? null : Xh(tt[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = jh;
        const tt = this.toView(this.board).orders.find((tt => tt.Ae && tt.ready));
        tt && (this.tab = "orders", this.selectedOrder = tt.slot)
      }
      queueSale(tt, pt) {
        const {
          sellLines: ht,
          goldenLines: Lt
        } = this.getView();
        [...ht, ...Lt].some((ht => sh(ht, pt) > 0 && (null === tt || dh(ht, tt)))) && this.queue({
          action: "sell",
          kind: tt,
          all: pt
        })
      }
      toView(tt) {
        let [, pt, ht, Lt, Rt, At] = tt;
        return {
          open: !0,
          orders: pt.map(Xh),
          tracked: ht,
          sellLines: Lt,
          goldenLines: Rt,
          level: At,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let tt = this.toView(this.board);
        for (const pt of this.commands.getPending()) tt = uh(tt, pt);
        return {
          ...tt,
          selectedProduce: this.pickProduce(tt)
        }
      }
      settleView() {
        const tt = this.getBoardView();
        return this.commands.Cm() && (this.selectedProduce = tt.selectedProduce), tt
      }
      pickProduce(tt) {
        var pt, ht;
        const Lt = this.selectedProduce;
        if (Lt && Wh(tt, Lt)) return Lt;
        if (Lt) return {
          item: Lt.item,
          golden: !1
        };
        const [Rt, At] = null !== (pt = null !== (ht = tt.goldenLines[0]) && void 0 !== ht ? ht : tt.sellLines.find((tt => {
          let [, , pt] = tt;
          return pt > 0
        }))) && void 0 !== pt ? pt : tt.sellLines[0];
        return {
          item: Rt,
          golden: null !== At
        }
      }
      queue(tt) {
        this.commands.push(tt), this.set(this.getBoardView())
      }
    }
    var wh = ht(1780);

    function xh() {
      const tt = (0, Rt.useRef)(null);
      return (0, wh.c)(tt), (0, Qt.jsx)("span", {
        ref: tt,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Hh(tt) {
      let {
        item: pt,
        golden: ht
      } = tt;
      return (0, Qt.jsx)("span", {
        className: rt()("GreenvilleFarmProduce", {
          Golden: ht
        }),
        children: (0, Qt.jsx)(lp, {
          item: pt
        })
      })
    }

    function Vh(tt) {
      let {
        item: pt,
        goldenNameKey: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return null !== ht ? (0, Qt.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Lt(ht)
      }) : (0, Qt.jsx)(jp, {
        item: pt
      })
    }
    const ch = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function zh(tt, pt) {
      return tt.Ae ? tt.ready ? "Ready" : pt ? "Tracking" : "Accepted" : "New"
    }

    function ah(tt) {
      return tt.needs.some((tt => {
        let [, pt] = tt;
        return null !== pt
      }))
    }

    function Eh(tt) {
      let {
        order: pt
      } = tt;
      const [ht, Lt] = pt.needs[0];
      return (0, Qt.jsx)(Hh, {
        item: ht,
        golden: null !== Lt
      })
    }

    function Sh(tt) {
      let {
        state: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsx)("span", {
        className: rt()("GreenvilleBoardBadge GreenvilleFarmState", pt),
        children: ht(ch[pt])
      })
    }

    function Jh(tt) {
      let {
        needs: pt
      } = tt;
      return (0, Qt.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: pt.map((tt => {
          let [pt, ht, Lt, Rt] = tt;
          const At = Rt >= Lt;
          return (0, Qt.jsxs)("span", {
            className: rt()("GreenvilleFarmNeed", {
              Met: At,
              Golden: null !== ht
            }),
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Qt.jsx)(Hh, {
                item: pt,
                golden: null !== ht
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Qt.jsx)(Vh, {
                item: pt,
                goldenNameKey: ht
              })
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [At && "\u2713 ", Math.min(Rt, Lt), "/", Lt]
            })]
          }, `${pt}|${ht}`)
        }))
      })
    }

    function tL(tt) {
      let {
        order: pt,
        inTile: ht = !1
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Qt.jsx)(Lh, {
          amount: pt.gold,
          inTile: ht
        }), (0, Qt.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Lt("greenvilleGame:boardExpGain", {
            exp: pt.exp
          })
        })]
      })
    }

    function pL(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = pt.orders[pt.selectedOrder], {
        slot: At,
        nameKey: bt,
        needs: Ut,
        Ae: Gt,
        ready: et
      } = Rt, kt = At === pt.tracked, mt = bh(At, Gt, ht.accept), Tt = Ut.reduce(((tt, pt) => {
        let [, , ht, Lt] = pt;
        return tt + Math.max(0, ht - Lt)
      }), 0);
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(Eh, {
          order: Rt
        }),
        name: Lt(bt),
        badges: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)(Sh, {
            state: zh(Rt, kt)
          }), ah(Rt) && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Lt("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Qt.jsx)(Jh, {
          needs: Ut
        }), (0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:farmBoardReward")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(tL, {
                order: Rt
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Gt && (0, Qt.jsx)(Yp.e, {
            onClick: mt,
            children: Lt("greenvilleGame:farmOrderAccept")
          }), Gt && kt && (0, Qt.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Qt.jsx)(Qp.e, {
              name: "crosshairs"
            }), Lt("greenvilleGame:farmOrderTracking")]
          }), Gt && !kt && (0, Qt.jsx)(Yp.S, {
            onClick: () => {
              ht.track(At)
            },
            children: Lt("greenvilleGame:farmOrderTrack")
          }), Gt && (0, Qt.jsx)(Yp.m, {
            disabled: !et,
            loading: pt.delivering.includes(At),
            onClick: () => {
              ht.deliver(At)
            },
            children: Lt("greenvilleGame:farmOrderDeliver")
          }), Gt && !et && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Lt("greenvilleGame:farmBoardMissing", {
              count: Tt
            })
          })]
        })]
      })
    }

    function hL(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(dp, {
          roomy: !0,
          children: pt.orders.map((tt => (0, Qt.jsxs)(Wp, {
            icon: (0, Qt.jsx)(Eh, {
              order: tt
            }),
            name: Lt(tt.nameKey),
            selected: tt.slot === pt.selectedOrder,
            className: rt()("GreenvilleFarmBasket", {
              WantsGolden: ah(tt)
            }),
            onSelect: () => {
              ht.selectOrder(tt.slot)
            },
            children: [(0, Qt.jsx)(Sh, {
              state: zh(tt, tt.slot === pt.tracked)
            }), (0, Qt.jsx)(Jh, {
              needs: tt.needs
            }), (0, Qt.jsx)(tL, {
              order: tt,
              inTile: !0
            })]
          }, tt.slot)))
        }), (0, Qt.jsx)(pL, {
          view: pt,
          controller: ht
        })]
      })
    }

    function LL(tt) {
      let {
        line: pt,
        selected: ht,
        onSelect: Lt
      } = tt;
      const [Rt, At, bt, , Ut] = pt, Gt = null !== At;
      return (0, Qt.jsxs)(Wp, {
        icon: (0, Qt.jsx)(Hh, {
          item: Rt,
          golden: Gt
        }),
        name: (0, Qt.jsx)(Vh, {
          item: Rt,
          goldenNameKey: At
        }),
        selected: ht,
        className: rt()("GreenvilleFarmCrate", {
          Golden: Gt,
          Empty: 0 === bt
        }),
        onSelect: Lt,
        children: [Gt && (0, Qt.jsx)(xh, {}), bt > 0 && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", bt]
        }), (0, Qt.jsx)(Lh, {
          amount: Ut,
          inTile: !0
        })]
      })
    }

    function RL(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = [...pt.sellLines, ...pt.goldenLines], At = Rt.some((tt => sh(tt, !1) > 0)), bt = Rt.some((tt => sh(tt, !0) > 0));
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Qt.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Lt("greenvilleGame:farmBoardPrices")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Qt.jsx)(Yp.e, {
            disabled: !At,
            onClick: ht.sellSpare,
            children: Lt("greenvilleGame:farmStallSellSurplus")
          }), (0, Qt.jsx)(Yp.J, {
            disabled: !bt,
            onClick: ht.sellAll,
            children: Lt("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function AL(tt) {
      let {
        line: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), [Rt, At, bt, Ut, Gt] = pt, et = null !== At, kt = sh(pt, !1);
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(Hh, {
          item: Rt,
          golden: et
        }),
        name: (0, Qt.jsx)(Vh, {
          item: Rt,
          goldenNameKey: At
        }),
        badges: et && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Lt("greenvilleGame:farmBoardGolden")
        }),
        children: [et && (0, Qt.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Lt("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Qt.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:boardYouHave")
            }), (0, Qt.jsx)("dd", {
              children: bt
            })]
          }), Ut > 0 && (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:farmBoardKept")
            }), (0, Qt.jsx)("dd", {
              children: Ut
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:farmBoardSpare")
            }), (0, Qt.jsx)("dd", {
              children: kt
            })]
          }), (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Lt("greenvilleGame:farmBoardPriceEach")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(Lh, {
                amount: Gt
              })
            })]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [kt > 0 && (0, Qt.jsx)(Yp.m, {
            onClick: () => {
              ht.sell(Rt, et)
            },
            children: Lt("greenvilleGame:farmBoardSell", {
              count: kt
            })
          }), 0 === bt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Lt("greenvilleGame:farmStallNothing")
          }), bt > 0 && 0 === kt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Lt("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function bL(tt) {
      let {
        view: pt,
        produce: ht,
        controller: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), At = tt => {
        const [pt, Rt] = tt;
        return (0, Qt.jsx)(LL, {
          line: tt,
          selected: dh(tt, ht),
          onSelect: () => {
            Lt.selectProduce({
              item: pt,
              golden: null !== Rt
            })
          }
        }, `${pt}|${null!==Rt}`)
      };
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsxs)(dp, {
          children: [(0, Qt.jsx)(RL, {
            view: pt,
            controller: Lt
          }), pt.goldenLines.length > 0 && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Rt("greenvilleGame:farmBoardGoldenCrops")
            }), pt.goldenLines.map(At), (0, Qt.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), pt.sellLines.map(At)]
        }), (0, Qt.jsx)(AL, {
          line: Wh(pt, ht),
          controller: Lt
        })]
      })
    }

    function UL(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, qt.i)(vh, pt.getView()),
        {
          t: Lt
        } = (0, Wt.A)(),
        Rt = function(tt) {
          const {
            t: pt
          } = (0, Wt.A)();
          return "delivered" === tt.kind ? pt("greenvilleGame:tillieDelivered", {
            order: pt(tt.nameKey),
            gold: tt.gold
          }) : "sold" === tt.kind ? pt("greenvilleGame:tillieSold", {
            count: tt.count,
            gold: tt.gold
          }) : pt("greenvilleGame:tillieGreet")
        }(ht.line),
        At = ht.selectedProduce;
      if (null === At) return null;
      const bt = function(tt) {
        return tt.orders.filter((tt => tt.Ae && tt.ready)).length
      }(ht);
      return (0, Qt.jsxs)(Xp, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Qt.jsx)(Ah, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Lt("greenvilleGame:farmBoardLevel", {
              level: ht.level
            })
          })
        }),
        tabs: (0, Qt.jsx)(sp, {
          tabs: [{
            id: "orders",
            label: Lt("greenvilleGame:farmBoardOrdersTab"),
            badge: bt > 0 && (0, Qt.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Lt("greenvilleGame:farmBoardReadyCount", {
                count: bt
              })
            })
          }, {
            id: "stall",
            label: Lt("greenvilleGame:farmBoardStallTab")
          }],
          selected: ht.tab,
          onSelect: pt.selectTab
        }),
        status: {
          speaker: Lt("greenvilleGame:farmTillieName"),
          line: Rt
        },
        children: ["orders" === ht.tab && (0, Qt.jsx)(hL, {
          view: ht,
          controller: pt
        }), "stall" === ht.tab && (0, Qt.jsx)(bL, {
          view: ht,
          produce: At,
          controller: pt
        })]
      })
    }
    var GL = ht(42698);

    function eL(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(Zh, null);
      const {
        t: ht
      } = (0, Wt.A)(), Lt = pt.getTracker();
      return null === Lt ? null : (0, Qt.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ht(Lt.nameKey)
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Lt.needs.map((tt => {
            let [pt, Lt, Rt, At] = tt;
            return (0, Qt.jsxs)("li", {
              className: rt()("GreenvilleTrackerRow", {
                Done: At >= Rt,
                Golden: null !== Lt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Kt.e, {
                  itemName: pt,
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Lt ? (0, GL.f)(ht, pt) : ht(Lt)
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(At, Rt), "/", Rt]
              })]
            }, `${pt}|${Lt}`)
          }))
        }), Lt.ready && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ht("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const kL = "greenvillePlaceView",
      mL = "greenvilleMoodView";
    class TL {
      constructor(tt, pt) {
        this.publishPlace = tt, this.publishMood = pt, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      dm(tt) {
        const pt = performance.now();
        switch (tt[0]) {
          case "hudMood": {
            const [, ht, Lt, Rt, At, bt, Ut] = tt;
            return this.mood = {
              energy: ht,
              earningsPercent: Lt,
              breakEvenEnergy: Rt,
              restedEndsAt: At > 0 ? pt + At : 0,
              adBoosted: bt,
              luckPercent: Ut
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [pt, ht, Lt] = tt;
            this.place = {
              kind: pt,
              place: ht,
              levels: Lt
            };
            break
          }
          case "hudJob": {
            const [pt, ht, Lt, Rt, At, bt, Ut, Gt, et] = tt;
            this.place = {
              kind: pt,
              place: ht,
              job: Lt,
              level: Rt,
              expInto: At,
              expNeeded: bt,
              status: null === Ut ? null : OL(Ut),
              next: null === Gt ? null : {
                item: Gt[0],
                nameKey: Gt[1],
                level: Gt[2]
              },
              stats: et.map((tt => {
                let [pt, ht, Lt, Rt] = tt;
                return {
                  stat: pt,
                  value: ht,
                  max: Lt,
                  boosted: Rt
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [ht, Lt, Rt, At, bt, Ut, Gt, et, kt] = tt;
            this.place = {
              kind: ht,
              houseName: Lt,
              ownerName: Rt,
              isOwner: At,
              visitorsAllowed: bt,
              pvp: Ut,
              parkour: Gt,
              runStartedAt: et < 0 ? null : this.getRunStart(pt - et),
              bestTimes: kt.map((tt => {
                let [pt, ht] = tt;
                return {
                  playerName: pt,
                  seconds: ht
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [pt, ht, Lt] = tt;
            this.place = {
              kind: pt,
              eliminations: ht,
              wins: Lt
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(tt) {
        var pt;
        const ht = "hudHome" === (null === (pt = this.place) || void 0 === pt ? void 0 : pt.kind) ? this.place.runStartedAt : null;
        return null !== ht && Math.abs(ht - tt) < 500 ? ht : tt
      }
    }

    function OL(tt) {
      switch (tt[0]) {
        case "hudTier":
          return {
            kind: tt[0], tierKey: tt[1], locked: tt[2]
          };
        case "hudBay":
          return {
            kind: tt[0], materialKey: tt[1], objectKey: tt[2], percent: tt[3]
          };
        case "hudBayEmpty":
          return {
            kind: tt[0]
          };
        case "hudFarmTier":
          return {
            kind: tt[0], goldenPercent: tt[1]
          }
      }
    }
    var rL = ht(5789),
      fL = ht(1339),
      KL = ht(1188),
      iL = ht(40267),
      qL = ht(1472),
      oL = ht(864);
    const IL = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      QL = oL.e.Bm,
      YL = 1e3 * QL,
      BL = QL,
      DL = BL + 2 * QL,
      ML = 4 * DL + BL;

    function CL(tt, pt, ht) {
      return pt >= tt.x0 && pt <= tt.x1 && ht >= tt.z0 && ht <= tt.z1
    }
    const jL = IL.c,
      lL = Object.fromEntries(Object.entries(IL.b).map((tt => {
        let [pt, {
          name: ht
        }] = tt;
        return [pt, ht]
      })));

    function XL(tt, pt) {
      return [YL + BL + tt * DL, YL + BL + pt * DL]
    }

    function sL() {
      const tt = [];
      jL.forEach(((pt, ht) => {
        pt.forEach(((pt, Lt) => {
          if ("residential" !== pt.kind) return;
          const [Rt, At] = XL(Lt, ht);
          for (const [ht, bt, Ut] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) tt.push({
            chunk: [Rt / QL + ht, 0, At / QL + bt],
            facing: Ut,
            neighbourhood: pt.name
          })
        }))
      }));
      const pt = YL + ML / 2,
        ht = tt => {
          let {
            chunk: ht
          } = tt;
          return Math.hypot(ht[0] * QL + QL / 2 - pt, ht[2] * QL + QL / 2 - pt)
        };
      return tt.sort(((tt, pt) => ht(tt) - ht(pt)))
    }
    const dL = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      WL = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function uL(tt, pt) {
      switch (pt) {
        case "quarry":
          return lL.quarry;
        case "demolitionYard":
          return lL.industry;
        case "marketStreet":
          return lL.market;
        case "farm":
          return lL.farm;
        case "lumberMill":
          return lL.lumberMill;
        case "supermarket":
          return tt("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return tt(`greenvilleGame:${pt}`)
      }
    }

    function PL(tt) {
      let {
        controller: pt,
        children: ht
      } = tt;
      (0, qt.i)(kL, null);
      const [Lt, At] = (0, Rt.useState)(null), [bt, Ut] = (0, Rt.useState)(null);
      (0, rL.m)(bt, ".RightElements"),
      function(tt) {
        const pt = (0, iL.h)(ft.m),
          ht = (0, KL.m)(fL.q);
        (0, Rt.useLayoutEffect)((() => {
          if (!tt || null === pt || !ht) return;
          const Lt = new ResizeObserver((() => {
            tt.style.setProperty("--greenville-top-bar-below", `${Math.ceil(pt-tt.getBoundingClientRect().top)}px`)
          }));
          return Lt.observe(tt, {
            box: "border-box"
          }), () => {
            Lt.disconnect(), tt.style.removeProperty("--greenville-top-bar-below")
          }
        }), [tt, pt, ht])
      }(Lt);
      const Gt = pt.getPlace(),
        et = "hudTown" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) ? Gt : null;
      return (0, Qt.jsx)(ft.i, {
        placement: "topRight",
        children: (0, Qt.jsx)("div", {
          ref: At,
          className: "GreenvilleHudColumn",
          children: (0, Qt.jsxs)("div", {
            ref: Ut,
            className: "GreenvilleHudColumnStack",
            children: [ht, et && (0, Qt.jsx)(FL, {
              levels: et.levels
            }), "hudJob" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(nL, {
              job: Gt
            }), "hudHome" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && Gt.bestTimes.length > 0 && (0, Qt.jsx)(vL, {
              home: Gt
            }), "hudSpleef" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Qt.jsx)(gL, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Gt.eliminations],
                  ["greenvilleGame:spleefWins", Gt.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function gL(tt) {
      let {
        rows: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: pt.map((tt => {
          let [pt, Lt] = tt;
          return (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ht(pt)
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, pp.e)(Lt)
            })]
          }, pt)
        }))
      })
    }

    function FL(tt) {
      let {
        levels: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ht("greenvilleGame:jobs")
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Lt.map(((tt, Lt) => {
            const Rt = pt[Lt],
              At = ht(`greenvilleGame:${tt}`);
            return (0, Qt.jsxs)("li", {
              className: rt()("GreenvilleJobsStripJob", {
                Max: Rt >= 50
              }),
              "aria-label": ht("greenvilleGame:jobLevel", {
                job: At,
                level: Rt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Kt.e, {
                  itemName: dL[tt],
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: At
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: ht("greenvilleGame:levelShort", {
                  level: Rt
                })
              })]
            }, tt)
          }))
        })]
      })
    }

    function nL(tt) {
      let {
        job: {
          stats: pt,
          next: ht
        }
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [pt.length > 0 && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Qt.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: pt.map((tt => {
              let {
                stat: pt,
                value: ht,
                max: Rt,
                boosted: At
              } = tt;
              return (0, Qt.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Qt.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Lt(WL[pt])
                }), (0, Qt.jsxs)("span", {
                  className: rt()("GreenvilleTrackerValue", {
                    Boosted: At
                  }),
                  children: [(0, pp.e)(ht), null !== Rt && `/${(0,pp.e)(Rt)}`]
                })]
              }, pt)
            }))
          })
        }), null !== ht && (0, Qt.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Lt("greenvilleGame:nextUnlock")
          }), (0, Qt.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Kt.e, {
                itemName: ht.item,
                amount: 0
              })
            }), (0, Qt.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Qt.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Lt(ht.nameKey)
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Lt("greenvilleGame:unlockAtLevel", {
                  level: ht.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function vL(tt) {
      let {
        home: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, Wt.A)(), Rt = (0, hh.i)("hiddenPlayerNames");
      return (0, Qt.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Qt.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Qt.jsx)(Qp.e, {
            name: "trophy"
          }), ht("greenvilleGame:parkourBestTimes")]
        }), (0, Qt.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: pt.bestTimes.slice(0, 3).map(((tt, pt) => {
            let {
              playerName: At,
              seconds: bt
            } = tt;
            return (0, Qt.jsxs)("li", {
              className: rt()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === pt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: pt + 1
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, qL.g)(At, Rt)
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: ht("greenvilleGame:parkourTime", {
                  seconds: bt.toLocaleString(Lt.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${pt}|${At}`)
          }))
        })]
      })
    }
    const ZL = "greenvilleLevelUpsView";
    class yL {
      constructor(tt) {
        this.publishReveals = tt, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = tt => {
          var pt, ht;
          this.dispose(), this.heldAfterToken = null !== (pt = null === (ht = this.reveals[0]) || void 0 === ht ? void 0 : ht.token) && void 0 !== pt ? pt : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), tt)
        }, this.celebrate = (tt, pt) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: tt,
            gold: pt,
            token: ++this.token
          }])
        }, this.revealed = tt => {
          this.setReveals(this.reveals.filter((pt => pt.token !== tt)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((tt => tt.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      dm(tt) {
        const [pt, ht, Lt] = tt;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: pt,
          level: ht,
          unlocks: Lt.map((tt => {
            let [pt, ht, Lt] = tt;
            return {
              item: pt,
              nameKey: ht,
              level: Lt
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(tt) {
        this.reveals = tt, this.publishReveals(this.getReveals())
      }
    }
    const NL = [{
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
      wL = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      xL = Array.from({
        length: 16
      }, ((tt, pt) => ({
        "--angle": 360 * pt / 16 + pt % 3 * 7 + "deg",
        "--distance": 5 + pt % 4 * 1.2 + "rem",
        "--delay": pt % 5 * 30 + "ms"
      })));

    function HL(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(ZL, null);
      const ht = pt.getReveals();
      return 0 === ht.length ? null : (0, Xt.createPortal)((0, Qt.jsx)(VL, {
        reveal: ht[0],
        onDone: pt.revealed
      }, ht[0].token), document.body)
    }

    function VL(tt) {
      let {
        reveal: pt,
        onDone: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), At = (0, Rt.useRef)(null), bt = "levelUp" === pt.kind ? pt.unlocks : [], Ut = 0 === bt.length ? 2600 : 4200;
      return (0, Rt.useLayoutEffect)((() => {
        const tt = document.querySelector(".GreenvilleTopBar");
        tt && At.current.style.setProperty("--top-bar-bottom", `${tt.getBoundingClientRect().bottom}px`)
      }), []), (0, Rt.useEffect)((() => {
        const tt = At.current.animate(NL, {
          duration: Ut,
          fill: "both"
        });
        return tt.onfinish = () => {
          ht(pt.token)
        }, () => {
          tt.onfinish = null, tt.cancel()
        }
      }), [pt, Ut, ht]), (0, Qt.jsxs)("div", {
        ref: At,
        className: rt()("GreenvilleLevelUpReveal", {
          Plain: 0 === bt.length
        }),
        style: {
          "--reveal-ms": `${Ut}ms`,
          "--unlock-count": bt.length
        },
        role: "status",
        children: [bt.length > 0 && (0, Qt.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Qt.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: xL.map(((tt, pt) => (0, Qt.jsx)("span", {
                style: tt
              }, pt)))
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: bt.map((tt => (0, Qt.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Qt.jsx)(Kt.e, {
                  itemName: tt.item,
                  amount: 0
                })
              }, `${tt.level}|${tt.nameKey}`)))
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === pt.kind && (0, Qt.jsx)(cL, {
            levelUp: pt
          }), "celebration" === pt.kind && (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Lt(wL[pt.celebration], {
              gold: (0, pp.e)(pt.gold)
            })
          })]
        })]
      })
    }

    function cL(tt) {
      let {
        levelUp: {
          job: pt,
          level: ht,
          unlocks: Lt
        }
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), At = Rt(`greenvilleGame:${pt}`);
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [Lt.length > 0 && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Rt("greenvilleGame:levelUpUnlockHeading", {
              job: At,
              level: 1 === Lt.length ? Lt[0].level : ht
            })
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Lt.map((tt => (0, Qt.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Rt(tt.nameKey)
            }, `${tt.level}|${tt.nameKey}`)))
          })]
        }), 0 === Lt.length && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Rt("greenvilleGame:levelUpHeading")
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Rt("greenvilleGame:jobLevel", {
              job: At,
              level: ht
            })
          })]
        })]
      })
    }
    const zL = "greenvilleMarketView";

    function aL(tt) {
      return tt.map((tt => {
        let [pt, ht, Lt, Rt, At, bt] = tt;
        return {
          key: `${pt}|${ht}|${Lt}|${Rt}|${At}`,
          icon: pt,
          target: [ht, Lt, Rt],
          item: At,
          label: bt
        }
      }))
    }

    function EL(tt, pt) {
      return pt > 0 ? tt + pt : 0
    }
    class SL {
      constructor(tt) {
        this.bm = tt, this.view = null
      }
      getView() {
        return this.view
      }
      dm(tt) {
        const pt = performance.now();
        switch (tt[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [ht, Lt, Rt, At, bt, Ut] = tt;
            this.view = {
              job: {
                kind: ht,
                goods: Lt,
                shelves: At,
                speedyEndsAt: EL(pt, bt),
                onTimeEndsAt: EL(pt, Ut)
              },
              waypoints: aL(Rt)
            };
            break
          }
          case "marketStock": {
            const [ht, Lt, Rt, At, bt] = tt;
            this.view = {
              job: {
                kind: ht,
                goods: Lt,
                shelves: [],
                speedyEndsAt: EL(pt, At),
                onTimeEndsAt: EL(pt, bt)
              },
              waypoints: aL(Rt)
            };
            break
          }
          case "marketDeliver": {
            const [ht, Lt, Rt, At, bt, Ut] = tt;
            this.view = {
              job: {
                kind: ht,
                parcelsLeft: Lt,
                delivered: Rt,
                gold: At,
                endsAt: pt + Ut
              },
              waypoints: aL(bt)
            };
            break
          }
        }
        this.bm(this.view)
      }
    }
    var JL = ht(40803);
    const tR = [{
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

    function pR(tt) {
      var pt;
      let {
        controller: ht
      } = tt;
      (0, qt.i)(zL, null);
      const Lt = null === (pt = ht.getView()) || void 0 === pt ? void 0 : pt.job;
      return "marketDeliver" !== (null === Lt || void 0 === Lt ? void 0 : Lt.kind) ? null : (0, Qt.jsx)(ft.i, {
        placement: "topCentre",
        children: (0, Qt.jsx)(hR, {
          endsAt: Lt.endsAt,
          delivered: Lt.delivered
        })
      })
    }

    function hR(tt) {
      let {
        endsAt: pt,
        delivered: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), At = (0, JL.l)(pt), bt = (0, Rt.useRef)(null), Ut = (0, Rt.useRef)(null), Gt = (0, Rt.useRef)({
        endsAt: pt,
        delivered: ht
      }), [et, mt] = (0, Rt.useState)(null);
      return (0, Rt.useLayoutEffect)((() => {
        const tt = ht > Gt.current.delivered ? Math.round((pt - Gt.current.endsAt) / 1e3) : 0;
        var Lt;
        (Gt.current = {
          endsAt: pt,
          delivered: ht
        }, tt <= 0) || (mt((pt => {
          var ht;
          return {
            seconds: tt,
            token: (null !== (ht = null === pt || void 0 === pt ? void 0 : pt.token) && void 0 !== ht ? ht : 0) + 1
          }
        })), (0, kt.c)() || (null === (Lt = Ut.current) || void 0 === Lt || Lt.cancel(), Ut.current = bt.current.animate(tR, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [pt, ht]), (0, Rt.useEffect)((() => () => {
        var tt;
        null === (tt = Ut.current) || void 0 === tt || tt.cancel()
      }), []), (0, Qt.jsxs)("div", {
        className: rt()("GreenvilleMarketCountdown Market", {
          Urgent: At < 10
        }),
        role: "timer",
        children: [(0, Qt.jsx)("div", {
          ref: bt,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, JL.e)(At)
        }), null !== et && (0, Qt.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            mt(null)
          },
          children: Lt("greenvilleGame:marketCountdownAdded", {
            seconds: et.seconds
          })
        }, et.token)]
      })
    }

    function LR(tt) {
      var pt;
      let {
        controller: ht
      } = tt;
      (0, qt.i)(zL, null);
      const Lt = null === (pt = ht.getView()) || void 0 === pt ? void 0 : pt.job;
      return Lt ? (0, Qt.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Lt.kind && (0, Qt.jsx)(bR, {
          shift: Lt
        }), "marketDeliver" !== Lt.kind && (0, Qt.jsx)(RR, {
          task: Lt
        })]
      }) : null
    }

    function RR(tt) {
      let {
        task: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)(), Lt = "marketPick" === pt.kind && pt.goods.every((tt => {
        let [, pt] = tt;
        return 0 === pt
      }));
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ht("marketPick" === pt.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Qt.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pt.goods.map((tt => {
            let [pt, Lt, Rt] = tt;
            return (0, Qt.jsxs)("li", {
              className: rt()("GreenvilleTrackerRow", {
                Done: 0 === Lt
              }),
              children: [(0, Qt.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Qt.jsx)(Kt.e, {
                  itemName: pt,
                  amount: 0
                })
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, GL.f)(ht, pt)
              }), (0, Qt.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Rt - Lt, "/", Rt]
              })]
            }, pt)
          }))
        }), Lt && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ht("greenvilleGame:marketPanelReturn")
        }), (0, Qt.jsx)(AR, {
          speedyEndsAt: pt.speedyEndsAt,
          onTimeEndsAt: pt.onTimeEndsAt
        })]
      })
    }

    function AR(tt) {
      let {
        speedyEndsAt: pt,
        onTimeEndsAt: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), Rt = (0, JL.l)(pt), At = (0, JL.l)(ht);
      return Rt > 0 ? (0, Qt.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Lt("greenvilleGame:marketPanelSpeedy", {
          seconds: Rt
        })
      }) : At > 0 ? (0, Qt.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Lt("greenvilleGame:marketPanelOnTime", {
          seconds: At
        })
      }) : null
    }

    function bR(tt) {
      let {
        shift: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: ht("greenvilleGame:marketPanelDeliveries")
        }), (0, Qt.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ht("greenvilleGame:marketPanelParcels")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: pt.parcelsLeft
            })]
          }), (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ht("greenvilleGame:marketPanelDelivered")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: pt.delivered
            })]
          }), (0, Qt.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: ht("greenvilleGame:marketPanelEarned")
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Kt.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, pp.e)(pt.gold)
            })]
          })]
        }), 0 === pt.parcelsLeft && (0, Qt.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: ht("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var UR = ht(42736);
    const GR = [1, .8, .2],
      eR = .02,
      kR = [];
    class mR {
      constructor(tt, pt) {
        this.api = tt, this.market = pt, this.shelves = kR, this.goods = new Map
      }
      frame() {
        var tt;
        const pt = null === (tt = this.market.getView()) || void 0 === tt ? void 0 : tt.job,
          ht = "marketPick" === (null === pt || void 0 === pt ? void 0 : pt.kind) ? pt.shelves : kR;
        if (ht !== this.shelves) {
          this.shelves = ht;
          for (const [tt, pt] of this.goods) {
            ht.some((pt => {
              let [ht] = pt;
              return ht === tt
            })) || (this.disposeMeshes(pt), this.goods.delete(tt))
          }
          for (const [tt, pt] of ht) this.goods.has(tt) || this.goods.set(tt, [this.buildMesh(pt, !1), this.buildMesh(pt, !0)])
        }
      }
      dispose() {
        for (const tt of this.goods.values()) this.disposeMeshes(tt);
        this.goods.clear(), this.shelves = kR
      }
      buildMesh(tt, pt) {
        const ht = [tt[0], tt[1], tt[2]],
          Lt = [],
          Rt = [];
        for (let At = 0; At < tt.length; At += 6) {
          const bt = [tt[At] - ht[0] - eR, tt[At + 1] - ht[1] - eR, tt[At + 2] - ht[2] - eR],
            Ut = [tt[At + 3] - ht[0] + eR, tt[At + 4] - ht[1] + eR, tt[At + 5] - ht[2] + eR],
            Gt = [Ut[0] - bt[0], Ut[1] - bt[1], Ut[2] - bt[2]],
            et = [(bt[0] + Ut[0]) / 2, (bt[1] + Ut[1]) / 2, (bt[2] + Ut[2]) / 2];
          pt ? (0, UR.c)(Lt, Rt, et, Gt, .06) : (0, UR.g)(Lt, Rt, et, Gt)
        }
        return this.api.createGameMesh({
          positions: Lt,
          indices: Rt
        }, {
          rgb: GR,
          alpha: pt ? .85 : .14
        }, ht)
      }
      disposeMeshes(tt) {
        for (const pt of tt) this.api.disposeGameMesh(pt)
      }
    }
    const TR = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      OR = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function rR(tt) {
      let {
        market: pt,
        markers: ht
      } = tt;
      (0, qt.i)(zL, null);
      const Lt = pt.getView();
      if (null === Lt || void 0 === Lt || !Lt.waypoints.length) return null;
      const {
        job: Rt,
        waypoints: At
      } = Lt, bt = "marketDeliver" === Rt.kind ? [] : Rt.goods;
      return (0, Qt.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: At.map((tt => {
          var pt, Lt;
          return (0, Qt.jsx)(fR, {
            waypoint: tt,
            left: null !== (pt = null === (Lt = bt.find((pt => {
              let [ht] = pt;
              return ht === tt.item
            }))) || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== pt ? pt : null,
            bind: ht.waypoints.bindMarker(tt.key)
          }, tt.key)
        }))
      })
    }

    function fR(tt) {
      let {
        waypoint: {
          icon: pt,
          item: ht,
          label: Lt
        },
        left: Rt,
        bind: At
      } = tt;
      return (0, Qt.jsxs)(KR, {
        bind: At,
        look: OR[pt],
        label: Lt,
        children: [null !== ht && (0, Qt.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Qt.jsx)(Kt.e, {
            itemName: ht,
            amount: 0
          })
        }), null !== Rt && (0, Qt.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Rt]
        }), null === ht && (0, Qt.jsx)(Qp.e, {
          name: TR[pt]
        })]
      })
    }

    function KR(tt) {
      let {
        bind: pt,
        look: ht,
        label: Lt,
        extra: Rt,
        children: At
      } = tt;
      return (0, Qt.jsxs)("div", {
        ref: pt,
        className: rt()("GreenvilleMarketWaypoint", {
          House: "house" === ht,
          Shelf: "shelf" === ht
        }),
        children: ["house" === ht && (0, Qt.jsx)(iR, {}), (0, Qt.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: At
        }), Rt, (0, Qt.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Lt && (0, Qt.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Lt
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function iR() {
      const tt = (0, Rt.useRef)(null);
      return (0, wh.c)(tt), (0, Qt.jsx)("span", {
        ref: tt,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const qR = {
      labels: "GreenvilleMarketWaypointLabels",
      LO: "GreenvilleMarketWaypointDistance"
    };
    class oR {
      constructor(tt) {
        this.market = tt, this.waypoints = new et.b(qR, "greenvilleGame:marketDistance")
      }
      frame(tt, pt) {
        this.waypoints.setRender(tt);
        const ht = this.market.getView();
        if (ht && this.waypoints.hasMarkers())
          for (const {
              key: Lt,
              icon: Rt,
              target: At
            }
            of ht.waypoints) {
            const [tt, bt, Ut] = At;
            if (this.waypoints.update(Lt, tt, bt + 1, Ut, pt), "marketShelf" === Rt && "marketPick" === ht.job.kind) {
              const ht = null !== pt && Math.hypot(tt - pt[0], Ut - pt[2]) < 6;
              this.waypoints.toggleClass(Lt, "Near", ht)
            }
          }
      }
    }
    const IR = "greenvilleMapView",
      QR = {
        open: !1
      };
    class YR extends ip {
      constructor(tt, pt, ht) {
        super(QR, tt, pt), this.nav = ht, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(tt) {
        super.set(tt), this.nav.setFullMapOpen(tt.open)
      }
    }
    var BR = ht(42917),
      DR = ht(42903);
    const MR = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function CR(tt, pt) {
      return pt.map(((pt, ht) => {
        const Lt = pt.lastIndexOf(" "),
          Rt = pt.slice(Lt + 1);
        let At = MR[Rt];
        return void 0 === At && (console.warn(`Greenville street "${pt}" has no suffix abbreviation`), At = Rt), {
          axis: tt,
          line: ht,
          name: pt,
          shortName: pt.slice(0, Lt),
          suffix: At
        }
      }))
    }
    const jR = {
        eastWest: CR("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: CR("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      lR = {
        kind: "outside"
      };

    function XR(tt, pt, ht) {
      return 100 * (tt + 1) + pt + (ht ? 1 : 0)
    }

    function sR(tt, pt, ht, Lt) {
      return {
        x0: YL + tt,
        z0: YL + pt,
        x1: YL + tt + ht - 1,
        z1: YL + pt + Lt - 1
      }
    }
    let dR = null;

    function WR(tt, pt, ht, Lt) {
      if (Lt && "outside" !== Lt.kind) {
        const {
          box: ht
        } = Lt;
        if (!CL(ht, tt, pt) && CL({
            x0: ht.x0 - 2,
            z0: ht.z0 - 2,
            x1: ht.x1 + 2,
            z1: ht.z1 + 2
          }, tt, pt)) return Lt
      }
      return function(tt, pt, ht) {
        const {
          eastWest: Lt,
          northSouth: Rt
        } = jR;
        switch (tt.kind) {
          case "outside":
            return lR;
          case "street": {
            const pt = tt.segment * DL + BL,
              ht = tt.line * DL;
            return {
              kind: "street",
              box: "eastWest" === tt.axis ? sR(pt, ht, DL - BL, BL) : sR(ht, pt, BL, DL - BL),
              street: jR[tt.axis][tt.line],
              block: 100 * (tt.segment + 1)
            }
          }
          case "junction": {
            const At = sR(tt.column * DL, tt.row * DL, BL, BL),
              bt = [Lt[tt.row], Rt[tt.column]],
              Ut = "street" === (null === ht || void 0 === ht ? void 0 : ht.kind) ? ht.street : "junction" === (null === ht || void 0 === ht ? void 0 : ht.kind) ? ht.along : null,
              Gt = Ut && bt.includes(Ut) ? Ut : Math.abs(Math.sin(pt)) > Math.abs(Math.cos(pt)) ? bt[0] : bt[1];
            return {
              kind: "junction",
              box: At,
              along: Gt,
              cross: Gt === bt[0] ? bt[1] : bt[0]
            }
          }
          case "plot": {
            const pt = tt.column * DL + BL + tt.dx * BL,
              ht = tt.row * DL + BL + tt.dz * BL,
              Rt = 0 === tt.dz;
            return {
              kind: "plot",
              box: sR(pt, ht, BL, BL),
              plotId: (At = (YL + pt) / BL, bt = (YL + ht) / BL, dR || (dR = new Map(sL().map(((tt, pt) => {
                let {
                  chunk: ht
                } = tt;
                return [`${ht[0]},${ht[2]}`, pt + 1]
              })))), dR.get(`${At},${bt}`)),
              number: XR(tt.column, 0 === tt.dx ? 30 : 70, Rt),
              street: Lt[Rt ? tt.row : tt.row + 1],
              neighbourhood: tt.neighbourhood
            }
          }
          case "tile": {
            const {
              column: pt,
              row: ht,
              district: Rt
            } = tt;
            return {
              kind: "tile",
              box: sR(pt * DL + BL, ht * DL + BL, DL - BL, DL - BL),
              district: Rt,
              number: XR(pt, 50, !0),
              street: Lt[ht]
            }
          }
        }
        var At, bt
      }(function(tt, pt) {
        const ht = tt - YL,
          Lt = pt - YL;
        if (ht < 0 || Lt < 0 || ht >= ML || Lt >= ML) return {
          kind: "outside"
        };
        const Rt = Math.floor(ht / DL),
          At = Math.floor(Lt / DL),
          bt = ht - Rt * DL - BL,
          Ut = Lt - At * DL - BL;
        if (bt < 0 && Ut < 0) return {
          kind: "junction",
          column: Rt,
          row: At
        };
        if (Ut < 0) return {
          kind: "street",
          axis: "eastWest",
          line: At,
          segment: Rt
        };
        if (bt < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Rt,
          segment: At
        };
        const Gt = jL[At][Rt];
        return "residential" === Gt.kind ? {
          kind: "plot",
          column: Rt,
          row: At,
          dx: Math.floor(bt / BL),
          dz: Math.floor(Ut / BL),
          neighbourhood: Gt.name
        } : {
          kind: "tile",
          column: Rt,
          row: At,
          district: Gt.district
        }
      }(tt, pt), ht, Lt)
    }

    function uR(tt) {
      switch (tt.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${tt.along.name}|${tt.cross.name}`;
        case "plot":
        case "tile":
          return `${tt.kind}|${tt.number}|${tt.street.name}`;
        case "street":
          return `street|${tt.block}|${tt.street.name}`
      }
    }
    const PR = oL.e.Bm,
      gR = {
        origin: YL,
        size: ML,
        Kp: -2 * PR,
        qp: 4 * PR
      },
      FR = new Set(["quarry", "industry"]);
    const nR = {
        origin: 1562 * PR,
        size: 13 * PR,
        Kp: 0,
        qp: 5 * PR
      },
      vR = ht.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var ZR = ht(42814),
      yR = ht(42912),
      NR = ht(43951),
      wR = ht(43945),
      xR = ht(886);
    const HR = oL.e.Bm;
    class VR {
      constructor(tt, pt, ht) {
        this.api = tt, this.map = pt, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(HR, HR), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Wr = !1, this.ids = new Uint16Array(HR * HR), this.tops = new Int32Array(HR * HR), this.edgeIds = new Uint16Array(HR), this.edgeTops = new Int32Array(HR), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = tt => {
          this.cancelIdle = null;
          let pt = !1;
          const ht = performance.now();
          let Lt = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Rt of this.order) {
              if (!this.readVersions(Rt)) continue;
              const At = !tt.didTimeout && tt.timeRemaining() < 2;
              if (!Lt && (At || performance.now() - ht > 6)) {
                pt = !0;
                break
              }
              Lt = !1, this.versions.set(this.current, Rt * this.layers), this.paint(Rt % this.columns, Math.floor(Rt / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(pt ? 0 : 500)
        };
        const {
          origin: Lt,
          size: Rt,
          Kp: At,
          qp: bt
        } = pt.area;
        this.columns = Rt / HR, this.lowestLayer = At / HR, this.layers = (bt - At) / HR, this.plots = new Set(ht.map((tt => {
          let {
            chunkX: pt,
            chunkZ: ht
          } = tt;
          return ht * this.columns + pt
        }))), this.heights = new Int32Array(Rt * Rt).fill(NR.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Rt, this.canvas.height = Rt, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== ht.length ? (this.focusOn(Lt + Rt / 2, Lt + Rt / 2), Promise.all([(0, wR.c)(), this.drawBakedMap()]).then((tt => {
          let [pt] = tt;
          this.colours = {
            lookup: pt,
            drawn: pt.getDrawnIds()
          }
        }), (tt => {
          console.error("Greenville map: block colours failed to load", tt)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(tt) {
        this.host = tt, null === tt || void 0 === tt || tt.replaceChildren(this.canvas)
      }
      focusOn(tt, pt) {
        const {
          columns: ht
        } = this, {
          origin: Lt
        } = this.map.area, Rt = Math.min(ht - 1, Math.max(0, Math.floor((tt - Lt) / HR))), At = Math.min(ht - 1, Math.max(0, Math.floor((pt - Lt) / HR)));
        Rt === this.focus.column && At === this.focus.row || (this.focus = {
          column: Rt,
          row: At
        }, this.order = [...this.plots].sort(((tt, pt) => Math.hypot(tt % ht - Rt, Math.floor(tt / ht) - At) - Math.hypot(pt % ht - Rt, Math.floor(pt / ht) - At))))
      }
      forget(tt, pt) {
        const ht = pt * this.columns + tt;
        this.stale[ht] = 1, this.versions.fill(NaN, ht * this.layers, (ht + 1) * this.layers)
      }
      dispose() {
        var tt, pt;
        null !== this.timer && clearTimeout(this.timer), null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.host = null, this.Wr = !0, null === (pt = this.baked) || void 0 === pt || pt.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const tt = await fetch(this.map.imageUrl);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          const pt = await createImageBitmap(await tt.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Wr) return void pt.close();
          this.baked = pt, this.context.drawImage(pt, 0, 0)
        } catch (tt) {
          console.error("Greenville map: the baked map failed to load", tt)
        }
      }
      schedule(tt) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, xR.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), tt)
      }
      readVersions(tt) {
        const {
          origin: pt
        } = this.map.area, ht = pt / HR + tt % this.columns, Lt = pt / HR + Math.floor(tt / this.columns);
        let Rt = !1;
        for (let bt = 0; bt < this.layers; bt++) {
          var At;
          const pt = null !== (At = this.api.getChunkVersion(ht, this.lowestLayer + bt, Lt)) && void 0 !== At ? At : 0;
          this.current[bt] = pt, Rt ||= pt !== this.versions[tt * this.layers + bt]
        }
        return Rt
      }
      repaintIfPainted(tt, pt) {
        const ht = pt * this.columns + tt;
        tt < this.columns && pt < this.columns && 1 === this.painted[ht] && this.versions.fill(NaN, ht * this.layers, (ht + 1) * this.layers)
      }
      storeHeights(tt, pt) {
        const {
          size: ht
        } = this.map.area;
        let Lt = !1,
          Rt = !1;
        for (let At = 0; At < this.ids.length; At++) {
          const bt = At % HR,
            Ut = Math.floor(At / HR),
            Gt = (pt * HR + Ut) * ht + tt * HR + bt,
            et = 0 === this.ids[At] ? NR.f : this.tops[At];
          this.heights[Gt] !== et && (Lt ||= bt === HR - 1, Rt ||= Ut === HR - 1, this.heights[Gt] = et)
        }
        Lt && this.repaintIfPainted(tt + 1, pt), Rt && this.repaintIfPainted(tt, pt + 1)
      }
      readEdgeHeights(tt, pt, ht, Lt, Rt) {
        const {
          origin: At,
          size: bt,
          Kp: Ut,
          qp: Gt
        } = this.map.area;
        this.api.readColumnTops(tt, pt, ht, Lt, Ut, Gt, Rt, this.edgeIds, this.edgeTops);
        const et = ht - tt;
        for (let kt = 0; kt < HR; kt++) {
          const ht = (pt - At + Math.floor(kt / et)) * bt + tt - At + kt % et;
          this.heights[ht] = 0 === this.edgeIds[kt] ? NR.f : this.edgeTops[kt]
        }
      }
      paint(tt, pt, ht, Lt) {
        const {
          origin: Rt,
          size: At,
          Kp: bt,
          qp: Ut
        } = this.map.area, Gt = pt * this.columns + tt, et = 1 === this.stale[Gt];
        this.stale[Gt] = 0;
        const kt = Rt + tt * HR,
          mt = Rt + pt * HR,
          Tt = At - (tt + 1) * HR,
          {
            ids: Ot,
            tops: rt,
            heights: ft
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(et && (this.context.clearRect(Tt, pt * HR, HR, HR), this.baked && this.context.drawImage(this.baked, Tt, pt * HR, HR, HR, Tt, pt * HR, HR, HR), Ot.fill(0), this.storeHeights(tt, pt)));
        this.painted[Gt] = 1, this.api.readColumnTops(kt, mt, kt + HR, mt + HR, bt, Ut, Lt, Ot, rt), this.storeHeights(tt, pt), this.plots.has(Gt - 1) || this.readEdgeHeights(kt - 1, mt, kt, mt + HR, Lt), this.plots.has(Gt - this.columns) || this.readEdgeHeights(kt, mt - 1, kt + HR, mt, Lt);
        const Kt = this.image.data;
        for (let it = 0; it < HR; it++)
          for (let Lt = 0; Lt < HR; Lt++) {
            const Rt = 4 * (it * HR + HR - 1 - Lt),
              bt = Ot[it * HR + Lt];
            if (0 === bt) {
              Kt[Rt + 3] = 0;
              continue
            }
            const Ut = tt * HR + Lt,
              Gt = pt * HR + it;
            ht.drawPixel(Kt, Rt, bt, rt[it * HR + Lt], ft[(Gt - 1) * At + Ut], ft[Gt * At + Ut - 1])
          }
        this.context.putImageData(this.image, Tt, pt * HR)
      }
    }
    const cR = 5 * Math.PI / 180,
      zR = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class aR {
      constructor(tt) {
        this.onTerrainHost = tt, this.terrainHost = null, this.Zm = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...zR
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = tt => {
          this.terrainHost = tt, this.onTerrainHost()
        }, this.mountWorld = tt => {
          var pt;
          this.Zm = tt, this.written = {
            ...zR
          }, null === (pt = this.worldResize) || void 0 === pt || pt.disconnect(), this.worldResize = null, tt && (this.worldResize = new ResizeObserver((tt => {
            let [pt] = tt;
            this.worldPx = {
              width: pt.contentRect.width,
              height: pt.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(tt))
        }, this.mountArrow = tt => {
          var pt;
          this.arrowTrack = tt, this.arrow = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".GreenvilleNavArrow")) && void 0 !== pt ? pt : null, this.written = {
            ...zR
          }
        }, this.mountGoal = tt => {
          this.goalTrack = tt, tt && (tt.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(tt) {
        this.goal = tt, this.goalTrack && (this.goalTrack.hidden = null === tt), this.written.left = NaN
      }
      write(tt, pt, ht, Lt, Rt, At, bt) {
        const {
          Zm: Ut,
          arrowTrack: Gt,
          arrow: et,
          written: kt
        } = this;
        if (!Ut || !Gt || !et) return;
        const mt = Math.abs(Math.atan2(Math.sin(ht - kt.heading), Math.cos(ht - kt.heading))),
          Tt = At !== kt.scale,
          {
            width: Ot,
            height: rt
          } = this.worldPx,
          ft = Tt || !(Math.hypot((Lt - kt.left) * Ot, (Rt - kt.top) * rt) < 1),
          Kt = Tt || !(Math.hypot(tt - kt.u, pt - kt.v) * Math.min(Ot, rt) * At < 1);
        ft && (this.written.left = Lt, this.written.top = Rt, Ut.style.transform = `translate(${100*Lt}%, ${100*Rt}%) scale(${At})`, this.writeGoal(Lt, Rt, At)), Kt && (this.written.u = tt, this.written.v = pt, Gt.style.transform = `translate(${100*tt}%, ${100*pt}%)`), (Tt || mt >= cR) && (et.style.transform = `translate(-50%, -50%) scale(${1/At}) rotate(${180+180*ht/Math.PI}deg)`, this.written.heading = ht), Tt && (Ut.style.setProperty("--greenville-map-unzoom", String(1 / At)), Ut.style.setProperty("--greenville-map-fade", String(bt)), this.written.scale = At)
      }
      writeGoal(tt, pt, ht) {
        const {
          goal: Lt,
          goalTrack: Rt
        } = this;
        if (!Lt || !Rt) return;
        const At = tt + Lt[0] * ht - .5,
          bt = pt + Lt[1] * ht - .5,
          Ut = Math.min(1, .4 / Math.max(Math.abs(At), Math.abs(bt)));
        Rt.style.transform = `translate(${100*(.5+At*Ut)}%, ${100*(.5+bt*Ut)}%)`
      }
    }
    const ER = "greenvilleNavAddress",
      SR = "greenvilleNavPlots",
      JR = "greenvilleNavMarkers",
      tA = {
        kind: "outside"
      };
    class pA {
      constructor(tt, pt, ht, Lt) {
        this.map = tt, this.publishAddress = pt, this.publishPlots = ht, this.publishMarkers = Lt, this.address = tA, this.addressKey = uR(tA), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = yR.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new aR(this.placeTerrain), this.fullMap = new aR(this.placeTerrain);
        const {
          origin: Rt,
          size: At
        } = tt.area;
        this.logLocalScale = Math.log(At / 80), this.plots = {
          plots: (tt.city ? sL() : []).map(((tt, pt) => {
            let {
              chunk: ht,
              facing: Lt
            } = tt;
            return {
              plotId: pt + 1,
              chunkX: ht[0] - Rt / oL.e.Bm,
              chunkZ: ht[2] - Rt / oL.e.Bm,
              facing: Lt,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(tt) {
        this.terrain = new VR(tt, this.map, this.plots.plots)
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
      setGoal(tt) {
        const {
          origin: pt,
          size: ht
        } = this.map.area;
        this.minimap.setGoal(tt && [(pt + ht - tt.x) / ht, (tt.z - pt) / ht])
      }
      dm(tt) {
        const pt = [...this.plots.plots];
        for (const [At, bt, Ut] of "plotsAll" === tt[0] ? tt[1] : [tt[1]]) {
          const tt = pt[At - 1];
          var ht;
          if (tt.state === bt && tt.mine === Ut || (pt[At - 1] = {
              ...tt,
              state: bt,
              mine: Ut
            }), tt.state !== bt) null === (ht = this.terrain) || void 0 === ht || ht.forget(tt.chunkX, tt.chunkZ)
        }
        this.plots = {
          plots: pt,
          animate: "plotsOne" === tt[0]
        };
        const Lt = pt.find((tt => tt.mine)),
          Rt = this.map.area.origin / oL.e.Bm;
        this.homeGate = Lt ? function(tt, pt, ht) {
          const Lt = tt[0] * QL,
            Rt = tt[2] * QL,
            At = QL / 2 + .5;
          return "north" === pt ? [Lt + At, Rt - ht] : [Lt + QL - At, Rt + QL + ht]
        }([Lt.chunkX + Rt, 0, Lt.chunkZ + Rt], Lt.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(tt) {
        this.markers = tt.map((tt => {
          const [pt, ht] = [this.toMapUnits(tt[2]), this.toMapUnits(tt[3])];
          return "mapPlace" === tt[0] ? {
            kind: "place",
            place: tt[1],
            x: pt,
            z: ht
          } : {
            kind: "npc",
            face: null === tt[1] ? "npc" : `npc_${tt[1]}`,
            x: pt,
            z: ht
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(tt) {
        tt !== this.fullMapOpen && (this.fullMapOpen = tt, this.fullMapZoom = yR.e, this.placeTerrain())
      }
      setFullMapZoom(tt) {
        this.fullMapZoom = tt
      }
      frame(tt, pt, ht) {
        if (!pt) return;
        const Lt = Math.floor(pt[0]),
          Rt = Math.floor(pt[1]),
          At = Math.floor(pt[2]),
          {
            origin: bt,
            size: Ut
          } = this.map.area;
        if (Lt !== this.block.x || Rt !== this.block.y || At !== this.block.z) {
          Lt === this.block.x && At === this.block.z || (this.terrain.focusOn(Lt, At), this.address = WR(Lt, At, tt.cameraHeading, this.address)), this.block = {
            x: Lt,
            y: Rt,
            z: At
          };
          const pt = this.map.city && (Gt = this.address, et = Rt, kt = this.inSewers, !(et >= (kt ? -1 : -3)) && ("street" === Gt.kind || "junction" === Gt.kind || "tile" === Gt.kind && !FR.has(Gt.district))),
            ht = uR(this.address);
          ht === this.addressKey && pt === this.inSewers || (this.addressKey = ht, this.inSewers = pt, this.publishAddress(this.address))
        }
        var Gt, et, kt;
        const mt = performance.now(),
          Tt = function(tt, pt, ht, Lt) {
            return !tt || Lt || "tile" === pt.kind && "quarry" === pt.district ? 1 : ht || "plot" !== pt.kind && "tile" !== pt.kind ? 0 : 1
          }(this.map.city, this.address, ht, this.inSewers);
        if (this.zoom !== Tt) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const tt = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(mt - this.lastFrameMs) / 150);
          this.zoom += (Tt - this.zoom) * (Number.isNaN(tt) ? 1 : tt), Math.abs(Tt - this.zoom) < .002 && (this.zoom = Tt)
        }
        this.lastFrameMs = mt;
        const Ot = (bt + Ut - pt[0]) / Ut,
          rt = (pt[2] - bt) / Ut,
          ft = tt.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: tt,
            x: pt,
            y: ht
          } = this.fullMapZoom;
          this.fullMap.write(Ot, rt, ft, pt, ht, tt, 0)
        } else if (this.isMapShown()) {
          const tt = Math.exp(this.zoom * this.logLocalScale),
            pt = Ot + (.5 - Ot) * this.zoom - Ot * tt,
            ht = rt + (.5 - rt) * this.zoom - rt * tt;
          this.minimap.write(Ot, rt, ft, pt, ht, tt, this.zoom)
        }
      }
      toMapUnits(tt) {
        return (tt - this.map.area.origin) / oL.e.Bm
      }
    }
    const hA = ML / oL.e.Bm,
      LA = `matrix(-1 0 0 1 ${hA} 0)`,
      RA = .08,
      AA = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      bA = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      UA = {
        quarry: dL.mining,
        industry: dL.demolition,
        market: dL.market,
        lumberMill: dL.woodcutting,
        farm: dL.farming,
        dealership: "Light Blue Car"
      },
      GA = {
        drillBay: dL.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: dL.demolition,
        farmField: dL.farming,
        woods: dL.woodcutting
      },
      eA = jL.flatMap(((tt, pt) => tt.map(((tt, ht) => ({
        tile: tt,
        x: 1 + 3 * ht,
        z: 1 + 3 * pt
      }))))),
      kA = eA.flatMap((tt => {
        let {
          tile: pt,
          x: ht,
          z: Lt
        } = tt;
        return "residential" === pt.kind ? [] : [{
          tile: pt,
          x: ht,
          z: Lt
        }]
      })),
      mA = eA.flatMap((tt => {
        let {
          tile: pt,
          x: ht,
          z: Lt
        } = tt;
        return "residential" === pt.kind ? [{
          name: pt.name,
          x: ht,
          z: Lt
        }] : []
      })),
      TA = [...jR.eastWest, ...jR.northSouth],
      OA = {
        "--greenville-sewers-fog": 32 / (2 * ML) * 100 + "%"
      },
      rA = {
        "--greenville-map-tile": 2 / hA * 100 + "cqw"
      };

    function fA(tt, pt) {
      return {
        left: (hA - tt) / hA * 100 + "%",
        top: pt / hA * 100 + "%"
      }
    }

    function KA(tt) {
      let {
        axis: pt,
        line: ht
      } = tt;
      const Lt = .3,
        Rt = 3 * ht + Lt,
        At = hA - .6;
      return "eastWest" === pt ? {
        x: Lt,
        y: Rt,
        width: At,
        height: .4
      } : {
        x: Rt,
        y: Lt,
        width: .4,
        height: At
      }
    }

    function iA(tt) {
      let {
        controller: pt,
        full: ht = !1
      } = tt;
      const Lt = ht ? pt.fullMap : pt.minimap;
      (0, qt.i)(SR, null), (0, qt.i)(ER, null);
      const Rt = pt.isInSewers(),
        {
          plots: At,
          animate: bt
        } = pt.getPlots(),
        {
          city: Ut
        } = pt.map;
      return (0, Qt.jsxs)("div", {
        className: rt()("GreenvilleNavMap", {
          Full: ht,
          Sewers: Rt
        }),
        style: ht ? rA : void 0,
        children: [(0, Qt.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Lt.mountWorld,
          children: (0, Qt.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Ut && (0, Qt.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${hA} ${hA}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Qt.jsxs)("g", {
                transform: LA,
                children: [(0, Qt.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: hA,
                  height: hA
                }), TA.map((tt => (0, Qt.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...KA(tt)
                }, tt.name))), kA.map((tt => {
                  let {
                    tile: pt,
                    x: ht,
                    z: Lt
                  } = tt;
                  return (0, Qt.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": pt.district,
                    x: ht,
                    y: Lt,
                    width: 2,
                    height: 2
                  }, pt.district)
                })), At.map((tt => (0, Qt.jsx)(IA, {
                  plot: tt,
                  animate: bt
                }, tt.plotId)))]
              })
            }), (0, Qt.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Lt.mountTerrain
            }), Ut && (0, Qt.jsxs)(Qt.Fragment, {
              children: [(0, Qt.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${hA} ${hA}`,
                preserveAspectRatio: "none",
                children: (0, Qt.jsx)("g", {
                  transform: LA,
                  children: At.map((tt => (0, Qt.jsx)("rect", {
                    className: rt()("GreenvilleNavLot", {
                      Vacant: "vacant" === tt.state,
                      Loading: "loading" === tt.state,
                      Mine: tt.mine
                    }),
                    x: tt.chunkX + RA,
                    y: tt.chunkZ + RA,
                    width: .84,
                    height: .84
                  }, tt.plotId)))
                })
              }), Rt && (0, Qt.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: vR,
                alt: "",
                draggable: !1
              }), kA.map((tt => {
                let {
                  tile: pt,
                  x: ht,
                  z: Lt
                } = tt;
                const Rt = UA[pt.district];
                return Rt && (0, Qt.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: fA(ht + 1, Lt + 1),
                  children: (0, Qt.jsx)(Kt.e, {
                    itemName: Rt,
                    amount: 0
                  })
                }, pt.district)
              })), ht && (0, Qt.jsx)(qA, {}), (0, Qt.jsx)(oA, {
                controller: pt
              })]
            }), (0, Qt.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Lt.mountArrow,
              children: [Rt && (0, Qt.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: OA
              }), (0, Qt.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Qt.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Qt.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), At.map((tt => tt.mine && (0, Qt.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: fA(tt.chunkX + .5, tt.chunkZ + ("north" === tt.facing ? 0 : 1)),
              children: (0, Qt.jsx)(Qp.e, {
                name: "house"
              })
            }, tt.plotId)))]
          })
        }), !ht && (0, Qt.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: pt.minimap.mountGoal,
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Qt.jsx)(Qp.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function qA() {
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [kA.map((tt => {
          let {
            tile: pt,
            x: ht,
            z: Lt
          } = tt;
          return (0, Qt.jsx)("span", {
            className: rt()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: pt.district in UA
            }),
            style: fA(ht + 1, Lt + 1),
            children: lL[pt.district]
          }, pt.district)
        })), mA.map((tt => {
          let {
            name: pt,
            x: ht,
            z: Lt
          } = tt;
          return (0, Qt.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: fA(ht + 1, Lt + 1),
            children: pt
          }, pt)
        }))]
      })
    }

    function oA(tt) {
      let {
        controller: pt
      } = tt;
      return (0, qt.i)(JR, null), (0, Qt.jsx)(Qt.Fragment, {
        children: pt.getMarkers().map(((tt, pt) => (0, Qt.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: fA(tt.x, tt.z),
          children: ["npc" === tt.kind && (0, Qt.jsx)(ZR.c, {
            icon: tt.face
          }), "place" === tt.kind && (0, Qt.jsx)(Kt.e, {
            itemName: GA[tt.place],
            amount: 0
          })]
        }, pt)))
      })
    }
    const IA = (0, Rt.memo)((function(tt) {
      let {
        plot: pt,
        animate: ht
      } = tt;
      const Lt = (0, Rt.useRef)(null),
        At = (0, Rt.useRef)(pt.state),
        bt = (0, Rt.useRef)(null);
      return (0, Rt.useLayoutEffect)((() => {
        var tt;
        const Rt = At.current;
        At.current = pt.state, Rt !== pt.state && (null === (tt = bt.current) || void 0 === tt || tt.cancel(), ht && !(0, kt.c)() && ("built" === pt.state ? bt.current = Lt.current.animate(AA, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === pt.state && (bt.current = Lt.current.animate(bA, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [pt.state]), (0, Rt.useEffect)((() => () => {
        var tt;
        null === (tt = bt.current) || void 0 === tt || tt.cancel()
      }), []), (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: pt.chunkX + RA,
          y: pt.chunkZ + RA,
          width: .84,
          height: .84
        }), (0, Qt.jsx)("rect", {
          ref: Lt,
          className: rt()("GreenvilleNavPlotRoof", {
            Loading: "loading" === pt.state,
            Built: "built" === pt.state,
            Mine: pt.mine
          }),
          x: pt.chunkX + RA,
          y: pt.chunkZ + RA,
          width: .84,
          height: .84
        })]
      })
    }));

    function QA(tt) {
      let {
        controller: pt,
        nav: ht
      } = tt;
      const Lt = (0, qt.i)(IR, pt.getView()),
        {
          t: At
        } = (0, Wt.A)(),
        bt = (0, Rt.useRef)(null);
      return (0, Qt.jsx)(Xp, {
        open: Lt.open,
        onDismiss: pt.dismiss,
        title: At("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Qt.jsxs)("div", {
          ref: bt,
          className: "GreenvilleMapFrame",
          children: [(0, Qt.jsx)(iA, {
            controller: ht,
            full: !0
          }), (0, Qt.jsx)(YA, {
            frame: bt,
            nav: ht
          })]
        })
      })
    }

    function YA(tt) {
      let {
        frame: pt,
        nav: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)(), At = (0, DR.d)(pt, !0, "", 1);
      return (0, Rt.useEffect)((() => {
        ht.setFullMapZoom(At.view)
      }), [ht, At.view]), (0, Qt.jsx)(BR.b, {
        zoom: At,
        zoomInLabel: Lt("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Lt("greenvilleGame:mapZoomOut")
      })
    }
    var BA = ht(1790);

    function DA(tt) {
      let {
        controller: pt,
        onOpen: ht
      } = tt;
      const [Lt, At] = (0, Rt.useState)((() => pt.isMapShown()));
      (0, qt.e)(ER, (() => {
        At(pt.isMapShown())
      }));
      const bt = (0, it.c)(),
        {
          isTouchScreen: Ut
        } = (0, st.l)(["isTouchScreen"]),
        {
          t: Gt
        } = (0, Wt.A)(),
        [et, kt] = (0, Rt.useState)(null);
      return function(tt) {
        (0, Rt.useLayoutEffect)((() => {
          if (!tt) return;
          const pt = tt.closest(".GreenvilleHudColumnStack"),
            ht = new ResizeObserver((() => {
              tt.offsetWidth > 0 && pt.style.setProperty("--greenville-map-width", `${tt.offsetWidth}px`)
            }));
          return ht.observe(tt), () => {
            ht.disconnect()
          }
        }), [tt])
      }(et), (0, Qt.jsx)("div", {
        className: rt()("GreenvilleNavRoom", {
          Hidden: bt || !Lt
        }),
        children: (0, Qt.jsxs)("button", {
          ref: kt,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Gt("greenvilleGame:map"),
          ...(0, BA.g)(ht, "pointerup"),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          children: [(0, Qt.jsx)(iA, {
            controller: pt
          }), (0, Qt.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Ut && (0, Qt.jsx)(Qp.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Ut && (0, Qt.jsx)(dt.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const MA = ht.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      CA = ht.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      jA = {
        area: gR,
        imageUrl: MA,
        city: !0
      },
      lA = {
        area: nR,
        imageUrl: CA,
        city: !1
      };

    function XA(tt) {
      return tt >= 75 ? "face-smile" : tt >= 50 ? "face-diagonal-mouth" : tt >= 25 ? "face-worried" : "face-dizzy"
    }

    function sA(tt) {
      const pt = Math.round(tt);
      return `${pt>0?"+":""}${pt}%`
    }

    function dA(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(mL, null);
      const ht = pt.getMood();
      return ht ? (0, Qt.jsx)(ft.i, {
        placement: "statBars",
        children: (0, Qt.jsx)(WA, {
          mood: ht
        })
      }) : null
    }

    function WA(tt) {
      let {
        mood: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)(), Lt = function(tt) {
        const [, pt] = (0, Rt.useState)(0);
        return (0, Rt.useEffect)((() => {
          const ht = tt - performance.now();
          if (ht <= 0) return;
          const Lt = window.setTimeout((() => {
            pt((tt => tt + 1))
          }), ht);
          return () => {
            window.clearTimeout(Lt)
          }
        }), [tt]), tt > performance.now()
      }(pt.restedEndsAt), {
        energy: At,
        breakEvenEnergy: bt,
        luckPercent: Ut
      } = pt, Gt = null !== Ut && void 0 !== Ut ? Ut : pt.earningsPercent;
      return (0, Qt.jsxs)("div", {
        className: rt()("GreenvilleMoodChip", {
          Exhausted: At < 25,
          Rested: Lt,
          Tired: !Lt && At < bt && At >= 25,
          Drained: !Lt && At < 25
        }),
        role: "img",
        "aria-label": ht("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(At)
        }),
        children: [(0, Qt.jsx)(Qp.e, {
          name: XA(At),
          className: "GreenvilleMoodChipFace"
        }), Lt && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: ht("greenvilleGame:moodRestedGlyph")
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${bt}%`
          },
          children: [(0, Qt.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Qt.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,At))/100})`
              }
            })
          }), (0, Qt.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Ut && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Qt.jsx)(Kt.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Qt.jsxs)("span", {
          className: rt()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Gt) > 0,
            Negative: Math.round(Gt) < 0
          }),
          children: [null !== Ut && (0, Qt.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: ht("greenvilleGame:luck")
          }), sA(Gt)]
        }), pt.adBoosted && (0, Qt.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Qt.jsx)(Qp.e, {
            name: "bolt"
          })
        })]
      })
    }

    function uA(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(kL, null);
      const ht = pt.getPlace();
      return "hudHome" !== (null === ht || void 0 === ht ? void 0 : ht.kind) || null === ht.runStartedAt ? null : (0, Qt.jsx)(ft.i, {
        placement: "topCentre",
        children: (0, Qt.jsx)(PA, {
          startedAt: ht.runStartedAt
        })
      })
    }

    function PA(tt) {
      let {
        startedAt: pt
      } = tt;
      const ht = Math.max(0, Math.floor(-(0, JL.i)(pt)));
      return (0, Qt.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Qt.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(ht / 60), ":", String(ht % 60).padStart(2, "0")]
        })
      })
    }
    const gA = "greenvilleSmugglerView",
      FA = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class nA extends ip {
      constructor(tt, pt, ht, Lt) {
        super(FA, tt, pt), this.onBought = Lt, this.purchases = void 0, this.day = 0, this.select = tt => {
          this.set({
            ...this.getView(),
            selected: tt
          })
        }, this.buy = tt => {
          const pt = this.getView();
          pt.open && this.purchases.Cm() && !pt.soldOutSlots.includes(tt) && this.purchases.push([this.day, tt])
        }, this.purchases = new fp(((tt, pt) => {
          let [Lt, Rt] = tt;
          ht(Lt, Rt, pt)
        }), (() => {}))
      }
      dm(tt) {
        if ("close" === tt[0]) return void this.close();
        const [pt, ht, Lt, Rt, At, bt] = tt;
        null !== bt && this.purchases.takeAnswer(bt[0]);
        const Ut = this.getView();
        if ("update" === pt && !Ut.open) return;
        this.day = ht;
        const Gt = Lt.findIndex(((tt, pt) => !At.includes(pt)));
        let et = "update" === pt ? Ut : FA;
        if (null !== bt) {
          const [, tt, pt] = bt;
          et = {
            statusKey: null === tt ? pt : "greenvilleGame:smugglerBought",
            boughtSlot: tt
          }
        }
        const kt = {
          open: !0,
          deals: Lt,
          soldOutSlots: At,
          selected: Ut.open ? Ut.selected : Math.max(0, Gt),
          rotatesAtMs: Date.now() + Rt,
          statusKey: et.statusKey,
          boughtSlot: et.boughtSlot
        };
        "open" === pt ? this.show(kt) : this.set(kt), null !== bt && null !== bt[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vA = ht(42922);
    const ZA = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function yA(tt) {
      let {
        deal: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)(), [Lt, Rt] = pt;
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: [(0, Qt.jsx)(jp, {
          item: Lt
        }), Rt > 1 && ` ${ht("greenvilleGame:smugglerAmount",{amount:Rt})}`]
      })
    }

    function NA(tt, pt) {
      return tt.boughtSlot === pt ? "bought" : tt.soldOutSlots.includes(pt) ? "soldOut" : "forSale"
    }

    function wA(tt) {
      let [, , pt, ht] = tt;
      return pt < ht
    }

    function xA(tt) {
      let {
        state: pt,
        deal: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Qt.Fragment, {
        children: ["bought" === pt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Lt("greenvilleGame:smugglerJustBought")
        }), "soldOut" === pt && (0, Qt.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Lt("greenvilleGame:smugglerSoldOut")
        }), "forSale" === pt && wA(ht) && (0, Qt.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Qt.jsx)(Qp.e, {
            name: "cloud-fog"
          }), Lt("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const HA = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function VA(tt) {
      let {
        view: pt,
        gold: ht,
        controller: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), At = pt.selected, bt = pt.deals[At], [Ut, , Gt, et] = bt, kt = NA(pt, At), mt = Gt > ht;
      return (0, Qt.jsxs)(Pp, {
        icon: (0, Qt.jsx)(lp, {
          item: Ut
        }),
        name: (0, Qt.jsx)(yA, {
          deal: bt
        }),
        badges: (0, Qt.jsx)(xA, {
          state: kt,
          deal: bt
        }),
        children: [(0, Qt.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Qt.jsxs)("div", {
            children: [(0, Qt.jsx)("dt", {
              children: Rt("greenvilleGame:smugglerPrice")
            }), (0, Qt.jsx)("dd", {
              children: (0, Qt.jsx)(Lh, {
                amount: Gt,
                fullAmount: "forSale" === kt ? et : Gt,
                held: "forSale" === kt ? ht : void 0
              })
            })]
          })
        }), (0, Qt.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === kt && mt && (0, Qt.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Rt("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Qt.jsx)(Yp.m, {
            disabled: "forSale" !== kt || mt,
            onClick: () => {
              Lt.buy(At)
            },
            children: Rt(HA[kt])
          })]
        })]
      })
    }

    function cA(tt) {
      var pt;
      let {
        controller: ht
      } = tt;
      const Lt = (0, qt.i)(gA, ht.getView()),
        Rt = bp(),
        {
          t: At
        } = (0, Wt.A)(),
        bt = (0, vA.e)(ZA, Lt.rotatesAtMs, Lt.open);
      return 0 === Lt.deals.length ? null : (0, Qt.jsxs)(Xp, {
        open: Lt.open,
        onDismiss: ht.dismiss,
        title: At("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Qt.jsx)(Ah, {
          children: (0, Qt.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bt
          })
        }),
        status: {
          speaker: At("greenvilleGame:smugglerName"),
          line: At(null !== (pt = Lt.statusKey) && void 0 !== pt ? pt : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Qt.jsx)(dp, {
          roomy: !0,
          children: Lt.deals.map(((tt, pt) => {
            const [At, , bt] = tt, Ut = NA(Lt, pt);
            return (0, Qt.jsxs)(Wp, {
              icon: (0, Qt.jsx)(lp, {
                item: At
              }),
              name: (0, Qt.jsx)(yA, {
                deal: tt
              }),
              selected: pt === Lt.selected,
              locked: "soldOut" === Ut,
              className: rt()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Ut
              }),
              onSelect: () => {
                ht.select(pt)
              },
              children: [(0, Qt.jsx)(xA, {
                state: Ut,
                deal: tt
              }), (0, Qt.jsx)(Lh, {
                amount: bt,
                held: "forSale" === Ut ? Rt : void 0,
                inTile: !0
              })]
            }, pt)
          }))
        }), (0, Qt.jsx)(VA, {
          view: Lt,
          gold: Rt,
          controller: ht
        })]
      })
    }
    var zA = ht(37614);
    const aA = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      EA = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function SA(tt) {
      return tt ? `${tt.number}|${tt.street.name}` : ""
    }

    function JA(tt) {
      let {
        address: pt,
        large: ht,
        rootRef: Lt
      } = tt;
      const At = function(tt) {
          switch (tt.kind) {
            case "junction":
              return [{
                street: tt.along,
                number: null
              }, {
                street: tt.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: tt.street,
                number: tt.number
              }, null];
            case "street":
              return [{
                street: tt.street,
                number: tt.block
              }, null]
          }
        }(pt),
        bt = ht && "plot" === pt.kind ? pt.neighbourhood : null,
        Ut = (0, Rt.useRef)(null),
        Gt = (0, Rt.useRef)(null),
        et = (0, Rt.useRef)(At),
        mt = (0, Rt.useRef)({
          large: ht,
          top: 0,
          height: 0
        }),
        Tt = (0, Rt.useRef)([]),
        Ot = (0, Rt.useRef)(null);
      (0, Rt.useLayoutEffect)((() => {
        const tt = et.current;
        if (et.current = At, (0, kt.c)()) return;
        const pt = [];
        if (SA(tt[0]) !== SA(At[0]) && pt.push(Ut.current.animate(aA, {
            duration: 180,
            easing: "ease-out"
          })), At[1] && !tt[1] && pt.push(Gt.current.animate(EA, {
            duration: 220,
            easing: "ease-out"
          })), pt.length > 0) {
          for (const tt of Tt.current) tt.cancel();
          Tt.current = pt
        }
      }), [SA(At[0]), SA(At[1])]), (0, Rt.useLayoutEffect)((() => {
        var tt;
        const pt = Lt.current,
          Rt = mt.current;
        mt.current = {
          large: ht,
          top: pt.offsetTop,
          height: pt.offsetHeight
        }, Rt.large === ht || 0 === Rt.height || 0 === pt.offsetHeight || (0, kt.c)() || (null === (tt = Ot.current) || void 0 === tt || tt.cancel(), Ot.current = pt.animate([{
          transform: `translateY(${Rt.top-pt.offsetTop}px) scale(${Rt.height/pt.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [ht, bt, SA(At[0]), SA(At[1])]), (0, Rt.useEffect)((() => {
        const tt = Lt.current,
          pt = new ResizeObserver((() => {
            mt.current = {
              ...mt.current,
              top: tt.offsetTop,
              height: tt.offsetHeight
            }
          }));
        return pt.observe(tt.parentElement), () => {
          var tt;
          pt.disconnect();
          for (const pt of Tt.current) pt.cancel();
          null === (tt = Ot.current) || void 0 === tt || tt.cancel()
        }
      }), [Lt]);
      const [ft, Kt] = At;
      return (0, Qt.jsxs)("div", {
        ref: Lt,
        className: rt()("GreenvilleNavSign", {
          Large: ht
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== bt && (0, Qt.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: bt
          }), (0, Qt.jsx)(tb, {
            blade: ft,
            textRef: Ut
          })]
        }), Kt && (0, Qt.jsx)("div", {
          ref: Gt,
          className: "GreenvilleNavBlade",
          children: (0, Qt.jsx)(tb, {
            blade: Kt
          })
        })]
      })
    }

    function tb(tt) {
      let {
        blade: pt,
        textRef: ht
      } = tt;
      return (0, Qt.jsxs)("span", {
        ref: ht,
        className: "GreenvilleNavBladeText",
        children: [null !== pt.number && (0, Qt.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: pt.number
        }), (0, Qt.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [pt.street.shortName, " ", (0, Qt.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: pt.street.suffix
          })]
        })]
      })
    }
    const pb = "4rem",
      hb = `translateY(${pb}) scale(1.4)`,
      Lb = [{
        transform: hb,
        opacity: 0
      }, {
        transform: hb,
        opacity: 1,
        offset: .12
      }, {
        transform: hb,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Rb = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Ab(tt) {
      var pt;
      let {
        controller: ht,
        nav: Lt
      } = tt;
      (0, qt.i)(kL, null), (0, qt.i)(ER, null);
      const {
        t: At
      } = (0, Wt.A)(), bt = (0, it.c)(), Ut = (0, Rt.useRef)(null), Gt = (0, Rt.useRef)(null), et = (0, Rt.useRef)(null), mt = (0, Rt.useRef)(null), Tt = (0, Rt.useRef)(null), Ot = (0, Rt.useRef)(null), rt = (0, hh.i)("hiddenPlayerNames"), [Kt, ot] = (0, Rt.useState)(null), {
        top: It,
        bottom: Yt,
        belowToasts: Bt
      } = (0, zA.r)(Kt, Kt, !1, !0), Dt = ht.getPlace(), Mt = Lt.getAddress(), Ct = Lt.isInSewers(), jt = Dt && function(tt, pt, ht, Lt, Rt) {
        if (Lt) return {
          key: "sewers",
          name: tt("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (pt.kind) {
          case "hudTown":
            return "city" !== pt.place ? {
              key: pt.place,
              name: tt(`greenvilleGame:${pt.place}`),
              eyebrow: null
            } : "tile" === ht.kind ? {
              key: `place|${lL[ht.district]}`,
              name: lL[ht.district],
              eyebrow: null
            } : "outside" === ht.kind ? {
              key: "city|outside",
              name: tt("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const ht = uL(tt, pt.place);
            return {
              key: `place|${ht}`,
              name: ht,
              eyebrow: null
            }
          }
          case "hudHome": {
            const ht = pt.isOwner ? tt("greenvilleGame:placeYourHouse") : tt("greenvilleGame:homePlayersHouse", {
                player: (0, qL.g)(pt.ownerName, Rt)
              }),
              Lt = `home|${pt.ownerName}|${pt.houseName}`;
            return null === pt.houseName ? {
              key: Lt,
              name: ht,
              eyebrow: null
            } : {
              key: Lt,
              name: pt.houseName,
              eyebrow: ht
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: tt("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(At, Dt, Mt, Ct, rt), lt = jt ? jt.key : null;
      (0, Rt.useLayoutEffect)((() => {
        var tt, pt, ht, Lt;
        if (null === lt) return null === (ht = mt.current) || void 0 === ht || ht.cancel(), void(null === (Lt = Tt.current) || void 0 === Lt || Lt.cancel());
        if (Ut.current === lt) return;
        if (Ut.current = lt, bt) return;
        const Rt = (0, kt.c)();
        null === (tt = mt.current) || void 0 === tt || tt.cancel(), mt.current = Gt.current.animate(Rt ? Rb : Lb, {
          duration: Rt ? 400 : 2200
        }), null === (pt = Tt.current) || void 0 === pt || pt.cancel(), !Rt && et.current && (Tt.current = et.current.animate(function(tt) {
          const pt = `0 calc(${pb} + ${(1.4-1)*tt}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: pt,
            offset: .12
          }, {
            translate: pt,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Gt.current.offsetHeight), {
          duration: 2200
        }))
      }), [lt]), (0, Rt.useLayoutEffect)((() => () => {
        var tt, pt;
        null === (tt = mt.current) || void 0 === tt || tt.cancel(), null === (pt = Tt.current) || void 0 === pt || pt.cancel(), ft.m.set(null)
      }), []);
      const Xt = Kt && Yt;
      if ((0, Rt.useLayoutEffect)((() => {
          ft.m.set(Xt)
        }), [Xt]), !Dt) return null;
      let st = "outside" === Mt.kind || Ct ? null : Mt;
      return !jt || "plot" !== Mt.kind && "tile" !== Mt.kind ? jt && st && (null === (pt = Ot.current) || void 0 === pt ? void 0 : pt.key) === jt.key && (st = Ot.current.address) : Ot.current = {
        key: jt.key,
        address: Mt
      }, (0, Qt.jsxs)("div", {
        ref: ot,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === It ? void 0 : `${It}px`,
          "--greenville-toasts-clearance": null === Bt ? void 0 : `${Bt}px`
        },
        children: [jt && (0, Qt.jsx)(bb, {
          title: jt,
          tagRef: Gt,
          job: Ct || "hudJob" !== Dt.kind ? null : Dt,
          home: Ct || "hudHome" !== Dt.kind ? null : Dt,
          sewers: Ct
        }), st && (0, Qt.jsx)(JA, {
          address: st,
          large: !jt,
          rootRef: et
        })]
      })
    }

    function bb(tt) {
      let {
        title: pt,
        tagRef: ht,
        job: Lt,
        home: Rt,
        sewers: At
      } = tt;
      return (0, Qt.jsxs)("div", {
        ref: ht,
        className: rt()("GreenvillePlaceTag", {
          Sewers: At
        }),
        role: "status",
        children: [null !== pt.eyebrow && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: pt.eyebrow
        }), (0, Qt.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: pt.name
        }), Lt && (0, Qt.jsx)(Ub, {
          job: Lt
        }), Rt && (0, Qt.jsx)(eb, {
          home: Rt
        })]
      })
    }

    function Ub(tt) {
      let {
        job: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)(), {
        level: Lt,
        expInto: Rt,
        expNeeded: At
      } = pt, bt = 0 === At;
      return (0, Qt.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Qt.jsx)(Kt.e, {
            itemName: dL[pt.job],
            amount: 0
          })
        }), (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: ht("greenvilleGame:levelShort", {
            level: Lt
          })
        }), (0, Qt.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": bt ? 100 : Math.round(Rt / At * 100),
          children: (0, Qt.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${bt?1:Math.min(1,Rt/At)})`
            }
          })
        }), !bt && (0, Qt.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, pp.e)(Rt), "/", (0, pp.e)(At)]
        }), bt && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: ht("greenvilleGame:levelMax")
        }), null !== pt.status && (0, Qt.jsx)(Gb, {
          status: pt.status
        })]
      })
    }

    function Gb(tt) {
      let {
        status: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      switch (pt.kind) {
        case "hudTier":
          return (0, Qt.jsxs)("span", {
            className: rt()("GreenvillePlaceChip", {
              Locked: pt.locked
            }),
            children: [pt.locked && (0, Qt.jsx)(Qp.e, {
              name: "lock"
            }), ht(`greenvilleGame:${pt.tierKey}`)]
          });
        case "hudBay":
          return (0, Qt.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [ht("greenvilleGame:demolitionBayObject", {
              material: ht(`greenvilleGame:${pt.materialKey}`),
              object: ht(`greenvilleGame:${pt.objectKey}`)
            }), (0, Qt.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Qt.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${pt.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Qt.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: ht("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Qt.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: ht("greenvilleGame:farmGoldenChance", {
              percent: pt.goldenPercent
            })
          })
      }
    }

    function eb(tt) {
      let {
        home: pt
      } = tt;
      const {
        t: ht
      } = (0, Wt.A)();
      return pt.pvp || pt.parkour || !pt.visitorsAllowed ? (0, Qt.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [pt.pvp && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: ht("greenvilleGame:houseChipPvp")
        }), pt.parkour && (0, Qt.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: ht("greenvilleGame:houseChipParkour")
        }), !pt.visitorsAllowed && (0, Qt.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Qt.jsx)(Qp.e, {
            name: "lock"
          }), ht("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const kb = "greenvilleTutorialView",
      mb = "target",
      Tb = "home",
      Ob = Op.b + 1e4,
      rb = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function fb(tt) {
      return null === tt ? "" : "jobs" === tt.kind ? tt.kind : `${tt.owner}|${tt.lineKey}|${tt.action}`
    }
    class Kb {
      constructor(tt, pt, ht, Lt, Rt) {
        this.markers = tt, this.bm = pt, this.send = ht, this.celebrate = Lt, this.nav = Rt, this.view = rb, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = tt => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: tt
          })
        }, this.skip = tt => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: tt
          })
        }, this.BO = tt => {
          const pt = this.view.picker;
          null === pt || pt.movingIn || tt === this.getLatestHouse() || (this.tries.push(tt), this.set({
            ...this.view,
            picker: {
              ...pt,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const tt = this.view.picker;
          null === tt || tt.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Ob), this.set({
            ...this.view,
            picker: {
              ...tt,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const tt = this.view.picker;
          null !== tt && this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const tt = this.view.picker;
          null !== tt && void 0 !== tt && tt.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...tt,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new fp(((tt, pt) => {
          ht({
            tutorialAction: "try",
            tutorialHouse: tt,
            greenvilleHouseTryRequestId: pt
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      dm(tt) {
        switch (tt[0]) {
          case "tutCard": {
            const [, pt, ht, Lt, Rt, At, bt, Ut, Gt] = tt;
            this.setCard({
              kind: "step",
              owner: pt,
              lineKey: ht,
              byDevice: Lt,
              count: Rt,
              goal: At,
              action: bt,
              target: Ut && {
                x: Ut[0],
                y: Ut[1],
                z: Ut[2],
                labelKey: Ut[3]
              },
              skippable: Gt
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: tt[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var pt;
            const [, ht, Lt, Rt] = tt, At = this.view.picker;
            null !== Rt && this.tries.takeAnswer(Rt), this.confirmedHouse = Lt, this.set({
              ...this.view,
              picker: {
                houses: ht.map((tt => {
                  let [pt, ht, Lt] = tt;
                  return {
                    schemName: pt,
                    icon: ht,
                    titleKey: Lt
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (pt = null === At || void 0 === At ? void 0 : At.movingIn) && void 0 !== pt && pt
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
            this.celebrate(tt[1], tt[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: tt[1]
            })
        }
      }
      getTarget() {
        const tt = this.view.card;
        return "step" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const tt = this.nav.getHomeGate(),
          pt = this.getTarget();
        return null === tt || pt && Math.hypot(pt.x - tt[0], pt.z - tt[1]) < 12 ? null : tt
      }
      frame(tt, pt) {
        if (this.markers.setRender(tt), !this.markers.hasMarkers()) return;
        const ht = this.getTarget();
        ht && this.markers.update(mb, ht.x, ht.y + 1, ht.z, pt);
        const Lt = pt && this.getShownHome();
        Lt && this.markers.update(Tb, Lt[0], 2, Lt[1], pt)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(tt) {
        fb(tt) !== fb(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: tt
        });
        const pt = this.getTarget();
        this.nav.setGoal(pt && {
          x: pt.x,
          z: pt.z
        })
      }
      set(tt) {
        this.view = tt, this.bm(tt)
      }
      press(tt) {
        const pt = JSON.stringify(tt);
        this.pressed.has(pt) || (this.pressed.set(pt, setTimeout((() => {
          this.pressed.delete(pt)
        }), 3e3)), this.send(tt))
      }
      forgetPresses() {
        for (const tt of this.pressed.values()) clearTimeout(tt);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var tt;
        return null !== (tt = this.tries.getPending().at(-1)) && void 0 !== tt ? tt : this.confirmedHouse
      }
    }
    const ib = "GreenvilleHousePickerTitle";

    function qb() {}

    function ob(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(kb, null);
      const ht = pt.getView().picker;
      return (0, Qt.jsx)(Cp.b, {
        show: null !== ht,
        forcePointerUnlock: null !== ht,
        close: qb,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== ht && (0, Qt.jsx)(Ib, {
          picker: ht,
          controller: pt
        })
      })
    }

    function Ib(tt) {
      let {
        picker: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ib,
        children: [(0, Qt.jsx)("h2", {
          id: ib,
          className: "GreenvilleHousePickerTitle",
          children: Lt("greenvilleGame:tutPickerTitle")
        }), (0, Qt.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: pt.houses.map((tt => {
            let {
              schemName: Rt,
              icon: At,
              titleKey: bt
            } = tt;
            const Ut = Rt === pt.selected;
            return (0, Qt.jsxs)("button", {
              type: "button",
              className: rt()("GreenvilleHousePickerHouse", {
                Selected: Ut
              }),
              "aria-pressed": Ut,
              disabled: pt.movingIn,
              "data-pad-default-focus": Ut || void 0,
              onClick: () => {
                ht.BO(Rt)
              },
              children: [(0, Qt.jsx)("img", {
                src: `/textures/games/greenville/${At}`,
                alt: "",
                draggable: !1
              }), (0, Qt.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Lt(`greenvilleGame:${bt}`)
              })]
            }, Rt)
          }))
        }), (0, Qt.jsx)(Yp.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: pt.movingIn,
          onClick: ht.moveIn,
          children: Lt("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Qb = ht(42707),
      Yb = ht(1982),
      Bb = ht(2727),
      Db = ht(6033);

    function Mb(tt, pt, ht, Lt, At) {
      const bt = At ? null : Lt,
        {
          isTouchScreen: Ut
        } = (0, st.l)(["isTouchScreen"]),
        Gt = (0, it.c)(),
        et = (0, Rt.useRef)(1 / 0),
        kt = pt => () => {
          performance.now() >= et.current && !(0, Yb.q)() && null === tt.getView().picker && pt()
        },
        mt = !Ut && !Gt && (null !== ht || null !== bt),
        Tt = (0, Db.e)("hudCard", mt ? {
          yes: ht && kt(ht),
          no: bt && kt(bt)
        } : null);
      return (0, Rt.useLayoutEffect)((() => {
        et.current = Tt ? performance.now() + Bb.r : 1 / 0
      }), [Tt, pt]), Tt
    }

    function Cb(tt) {
      let {
        keyCode: pt
      } = tt;
      return (0, Qt.jsx)(dt.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: pt,
        padHidesKey: !0
      })
    }
    const jb = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      lb = new iL.d;

    function Xb() {
      const [tt, pt] = (0, Rt.useState)(null);
      return (0, Rt.useLayoutEffect)((() => tt ? lb.claim(tt) : void 0), [tt]), (0, Qt.jsx)("div", {
        ref: pt,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function sb(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(kb, null);
      const ht = (0, KL.m)(fL.q),
        Lt = (0, ft.q)("topCentre"),
        At = (0, iL.h)(lb),
        bt = ht ? At : Lt,
        [Ut] = (0, Rt.useState)((() => {
          const tt = document.createElement("div");
          return tt.style.display = "contents", tt
        }));
      (0, Rt.useLayoutEffect)((() => {
        if (bt) return bt.append(Ut), () => {
          Ut.remove()
        }
      }), [bt, Ut]);
      const Gt = pt.getView().card;
      return bt && (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
        children: ["step" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(db, {
          card: Gt,
          controller: pt,
          wide: !ht
        }), "jobs" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(Wb, {
          card: Gt,
          controller: pt,
          wide: !ht
        })]
      }), Ut)
    }

    function db(tt) {
      let {
        card: pt,
        controller: ht,
        wide: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), {
        isTouchScreen: At
      } = (0, st.l)(["isTouchScreen"]), bt = Rt(`greenvilleGame:${pt.lineKey}${pt.byDevice&&At?"Touch":""}`, {
        count: (0, pp.e)(pt.count),
        goal: (0, pp.e)(pt.goal),
        target: pt.target && Rt(pt.target.labelKey)
      }), Ut = pt.goal > 0, Gt = pt.skippable ? () => {
        ht.skip(pt.owner)
      } : null, et = Pb(), kt = Mb(ht, fb(pt), "go" === pt.action ? ht.go : null, Gt, et.compact), mt = "go" === pt.action && (0, Qt.jsxs)(Yp.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: ht.go,
        children: [Rt("greenvilleGame:tutGo"), kt && (0, Qt.jsx)(Cb, {
          keyCode: "KeyY"
        })]
      });
      return (0, Qt.jsx)(gb, {
        wide: Lt,
        fold: et,
        heading: (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: bt
          }), Ut && (0, Qt.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, pp.e)(Math.min(pt.count, pt.goal)), "/", (0, pp.e)(pt.goal)]
          })]
        }),
        compactAction: mt,
        body: Ut && (0, Qt.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Qt.jsx)("span", {
            style: {
              width: `${Math.min(100,100*pt.count/pt.goal)}%`
            }
          })
        }),
        actions: (mt || Gt) && (0, Qt.jsxs)(Qt.Fragment, {
          children: [mt, Gt && (0, Qt.jsx)(ub, {
            owner: pt.owner,
            skip: Gt,
            showKey: kt
          })]
        })
      })
    }

    function Wb(tt) {
      let {
        card: pt,
        controller: ht,
        wide: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)(), At = () => {
        ht.skip("guide")
      }, bt = Pb(), Ut = Mb(ht, fb(pt), null, At, bt.compact);
      return (0, Qt.jsx)(gb, {
        wide: Lt,
        fold: bt,
        jobs: !0,
        heading: (0, Qt.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Rt("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Qt.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: pt.places.map((tt => (0, Qt.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Qt.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Qt.jsx)(Kt.e, {
                itemName: dL[jb[tt]],
                amount: 0
              })
            }), (0, Qt.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: uL(Rt, tt)
            }), (0, Qt.jsx)(Yp.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                ht.goTo(tt)
              },
              children: Rt("greenvilleGame:tutGo")
            })]
          }, tt)))
        }),
        actions: (0, Qt.jsx)(ub, {
          owner: "guide",
          skip: At,
          showKey: Ut
        })
      })
    }

    function ub(tt) {
      let {
        owner: pt,
        skip: ht,
        showKey: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Wt.A)();
      return (0, Qt.jsxs)(Yp.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: ht,
        children: [Rt("guide" === pt ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Lt && (0, Qt.jsx)(Cb, {
          keyCode: "KeyX"
        })]
      })
    }

    function Pb() {
      const tt = (0, Qb.f)(),
        [pt, ht] = (0, Rt.useState)(!1);
      return {
        phone: tt,
        expanded: pt,
        setExpanded: ht,
        compact: tt && !pt
      }
    }

    function gb(tt) {
      let {
        wide: pt,
        fold: {
          phone: ht,
          expanded: Lt,
          setExpanded: Rt,
          compact: At
        },
        jobs: bt = !1,
        heading: Ut,
        compactAction: Gt,
        body: et,
        actions: kt
      } = tt;
      return (0, Qt.jsxs)("div", {
        className: rt()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: pt,
          Jobs: bt,
          Compact: At
        }),
        children: [(0, Qt.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Qt.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [ht && (0, Qt.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Lt,
              ...(0, BA.g)((() => {
                Rt(!Lt)
              }), "pointerup"),
              children: [Ut, (0, Qt.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Lt ? "\u25b4" : "\u25be"
              })]
            }), !ht && Ut, At && Gt]
          }), !At && et]
        }), !At && kt && (0, Qt.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: kt
        })]
      })
    }

    function Fb(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(kb, null), (0, qt.i)(SR, null);
      const {
        isTouchScreen: ht
      } = (0, st.l)(["isTouchScreen"]), {
        t: Lt
      } = (0, Wt.A)(), Rt = pt.getTarget(), At = pt.getShownHome();
      return null === Rt && null === At ? null : (0, Qt.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Rt && (0, Qt.jsx)(KR, {
          bind: pt.markers.bindMarker(mb),
          look: "house",
          label: Lt(Rt.labelKey),
          extra: ht && (0, Qt.jsx)(Qp.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Qt.jsx)(Qp.e, {
            name: "flag"
          })
        }), null !== At && (0, Qt.jsx)(KR, {
          bind: pt.markers.bindMarker(Tb),
          look: "house",
          label: Lt("greenvilleGame:tutMarkHome"),
          children: (0, Qt.jsx)(Qp.e, {
            name: "house"
          })
        })]
      })
    }
    var nb = ht(43968),
      vb = ht(43974);
    class Zb {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.muffle = ht, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), tt.preloadSounds(["thunderRain"])
      }
      strike(tt, pt, ht) {
        const Lt = this.api.getCameraPosition(),
          Rt = Math.hypot(Lt[0] - tt, Lt[2] - pt);
        if (Rt > 160) return;
        if ("underground" !== this.muffle()) {
          var At;
          const tt = .55 * (1 - .6 * Rt / 160) * (ht ? .35 : 1);
          null === (At = this.flashAnimation) || void 0 === At || At.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: tt,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const bt = setTimeout((() => {
          this.thunders.delete(bt), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Rt / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Rt / 60 * 1e3);
        this.thunders.add(bt)
      }
      dispose() {
        var tt;
        null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel(), this.flash.remove();
        for (const pt of this.thunders) clearTimeout(pt);
        this.thunders.clear()
      }
    }
    const yb = {
        rain: {
          style: vb.e,
          rate: .6
        },
        storm: {
          style: vb.e,
          rate: 1
        },
        snow: {
          style: {
            ...vb.h,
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
      Nb = "greenvilleWeatherView";
    class wb {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.name = ht, this.sound = null, tt.preloadSounds([ht])
      }
      set(tt, pt) {
        0 === tt ? this.stop() : this.sound ? this.sound.setRelativeVolume(tt).setMuffle(pt) : this.sound = this.api.playSound(this.localPlayerId, this.name, tt, 1, void 0, !0).setMuffle(pt)
      }
      stop() {
        var tt;
        null === (tt = this.sound) || void 0 === tt || tt.stop(), this.sound = null
      }
    }
    class xb {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.publishWeather = ht, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Zb(tt, pt, (() => this.muffle())), this.rain = new wb(tt, pt, "rainLoop"), this.roofPatter = new wb(tt, pt, "rainOnRoofLoop"), tt.prepareSoundMuffle("underground")
      }
      dm(tt) {
        if ("weather" === tt[0]) this.weather = tt[1], this.publishWeather(this.weather);
        else if ("lightning" === tt[0]) {
          var pt, ht;
          this.lightning.strike(tt[1], tt[2], null !== (pt = null === (ht = this.precipitation) || void 0 === ht ? void 0 : ht.isRoofed()) && void 0 !== pt && pt)
        } else this.inCabin = tt[1]
      }
      getWeather() {
        return this.weather
      }
      frame(tt, pt) {
        this.inSewers = pt;
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250);
        if (this.lastMs = ht, this.shown !== this.weather && 0 === this.strength) {
          var Rt, At;
          this.shown = this.weather;
          const tt = null === (Rt = yb[this.shown]) || void 0 === Rt ? void 0 : Rt.style;
          var bt;
          if (tt && tt !== (null === (At = this.precipitation) || void 0 === At ? void 0 : At.style)) null === (bt = this.precipitation) || void 0 === bt || bt.dispose(), this.precipitation = new nb.b(this.api, tt)
        }
        const Ut = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Ut > this.strength ? Math.min(Ut, this.strength + Lt / 2e4) : Math.max(Ut, this.strength - Lt / 2e4);
        const Gt = yb[this.shown];
        Gt && this.precipitation.onAfterRender(tt, this.strength * Gt.rate);
        const et = (null === Gt || void 0 === Gt ? void 0 : Gt.style) === vb.e ? this.strength * Gt.rate : 0;
        this.rain.set(.35 * et, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * et : 0, null)
      }
      dispose() {
        var tt;
        null === (tt = this.precipitation) || void 0 === tt || tt.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Hb = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Vb = {
        clear: Hb,
        rain: {
          ...Hb,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Hb,
          deliveryGold: 1.5
        },
        snow: {
          ...Hb,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Hb,
          smugglerPrice: .75
        }
      },
      cb = {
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

    function zb(tt) {
      let {
        controller: pt
      } = tt;
      (0, qt.i)(Nb, null);
      const {
        t: ht
      } = (0, Wt.A)(), Lt = pt ? pt.getWeather() : "clear";
      if ("clear" === Lt) return null;
      const {
        modifier: Rt,
        icon: At,
        nameKey: bt,
        perkKey: Ut,
        perk: Gt
      } = cb[Lt], et = ht(Ut, {
        percent: Math.round(100 * Math.abs(Vb[Lt][Gt] - 1))
      });
      return (0, Qt.jsx)(ft.i, {
        placement: "statBars",
        children: (0, Qt.jsxs)("div", {
          className: rt()("GreenvilleWeatherChip", Rt),
          role: "img",
          "aria-label": `${ht(bt)}: ${et}`,
          children: [(0, Qt.jsx)(Qp.e, {
            name: At,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Qt.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: et
          })]
        })
      })
    }
    const ab = function(tt, pt, ht, Lt) {
      let kt, {
        localPlayerId: Ot
      } = Lt;
      const rt = new yL((tt => {
          At.m.bm(ZL, tt)
        })),
        ft = new Tt((tt => {
          At.m.bm(mt, tt)
        }), rt.holdFor),
        Kt = {
          onGain: () => {
            kt.playSound(Ot, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (tt, pt) => {
            kt.playSound(Ot, "pickUp", .3, 1 + .5 * tt / Math.max(1, pt - 1))
          }
        },
        it = [],
        qt = {
          open: tt => {
            for (const pt of it) pt !== tt && pt.onMenuClosed();
            (0, Gt.x)()
          },
          close: Gt.i,
          dismiss: Gt.j
        },
        ot = new Yh((tt => {
          At.m.bm(Ih, tt)
        }), qt, ((tt, pt) => {
          kt.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: tt,
            greenvilleOreSellRequestId: pt
          })
        })),
        It = new Ip((tt => {
          At.m.bm(qp, tt)
        }), qt, ((tt, pt) => {
          kt.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: tt,
            greenvilleDemolitionPickRequestId: pt
          })
        })),
        Qt = new wp((tt => {
          At.m.bm(yp, tt)
        }), qt, ((tt, pt) => {
          kt.sendMessageToServer("greenvilleGaragePick", {
            garageCar: tt,
            greenvilleGaragePickRequestId: pt
          })
        })),
        Yt = new SL((tt => {
          At.m.bm(zL, tt)
        })),
        Bt = new TL((tt => {
          At.m.bm(kL, tt)
        }), (tt => {
          At.m.bm(mL, tt)
        })),
        Dt = new pA(function(tt) {
          return "profIsland" === tt ? lA : jA
        }(ht), (tt => {
          At.m.bm(ER, tt)
        }), (tt => {
          At.m.bm(SR, tt)
        }), (tt => {
          At.m.bm(JR, tt)
        })),
        Mt = new YR((tt => {
          At.m.bm(IR, tt)
        }), qt, Dt);
      let Ct = null,
        jt = null,
        lt = null,
        Xt = null;
      const st = new th((tt => {
          At.m.bm(Sp, tt)
        }), (tt => {
          At.m.bm(Jp, tt)
        }), qt, (tt => {
          kt.sendMessageToServer("greenvilleLumberAction", tt)
        })),
        dt = new Nh((tt => {
          At.m.bm(vh, tt)
        }), (tt => {
          At.m.bm(Zh, tt)
        }), qt, (tt => {
          kt.sendMessageToServer("greenvilleFarmAction", tt)
        })),
        Wt = new nA((tt => {
          At.m.bm(gA, tt)
        }), qt, ((tt, pt, ht) => {
          kt.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: tt,
            smugglerSlot: pt,
            greenvilleSmuggleRequestId: ht
          })
        }), (() => {
          (0, bt.d)(kt, Ot)
        }));
      it.push(ot, It, Qt, st, dt, Wt, Mt);
      let ut = null,
        Pt = null,
        gt = null;
      return {
        onCreate: tt => {
          kt = tt, Dt.start(tt), Ct = new oR(Yt), jt = new mR(tt, Yt), Xt = ht ? null : new xb(tt, Ot, (tt => {
            At.m.bm(Nb, tt)
          })), lt = new Kb(new et.b(qR, "greenvilleGame:marketDistance"), (tt => {
            At.m.bm(kb, tt)
          }), (pt => {
            tt.sendMessageToServer("greenvilleTutorialAction", pt)
          }), rt.celebrate, Dt), ut = (0, Gt.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Ab, {
            controller: Bt,
            nav: Dt
          }), (0, Rt.createElement)(Et, {
            controller: ft
          }), (0, Rt.createElement)(HL, {
            controller: rt
          }), (0, Rt.createElement)(rR, {
            market: Yt,
            markers: Ct
          }), (0, Rt.createElement)(Fb, {
            controller: lt
          }), (0, Rt.createElement)(ob, {
            controller: lt
          }), (0, Rt.createElement)(pR, {
            controller: Yt
          }), (0, Rt.createElement)(sb, {
            controller: lt
          }), (0, Rt.createElement)(dA, {
            controller: Bt
          }), (0, Rt.createElement)(zb, {
            controller: Xt
          }), (0, Rt.createElement)(PL, {
            controller: Bt
          }, (0, Rt.createElement)(Xb), (0, Rt.createElement)(DA, {
            controller: Dt,
            onOpen: Mt.open
          }), (0, Rt.createElement)(kp, {
            sounds: Kt
          }), (0, Rt.createElement)(eL, {
            controller: dt
          }), (0, Rt.createElement)(LR, {
            controller: Yt
          }), (0, Rt.createElement)(oh, {
            controller: st
          })), (0, Rt.createElement)(uA, {
            controller: Bt
          })), {
            content: (0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Ch, {
              controller: ot
            }), (0, Rt.createElement)(Zp, {
              controller: It
            }), (0, Rt.createElement)(Vp, {
              controller: Qt
            }), (0, Rt.createElement)(qh, {
              controller: st
            }), (0, Rt.createElement)(UL, {
              controller: dt
            }), (0, Rt.createElement)(cA, {
              controller: Wt
            }), (0, Rt.createElement)(QA, {
              controller: Mt,
              nav: Dt
            })),
            onClose: () => {
              for (const tt of it) tt.onMenuClosed()
            }
          }), Pt = (0, Gt.F)(Mt.open), gt = (0, Ut.x)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Mt.open
          })
        },
        onClose: () => {
          var tt;
          ut(), Pt(), gt(), Dt.dispose(), rt.dispose(), ft.dispose(), ot.dropPresses(), It.dropPresses(), Qt.dropPresses(), Ct.waypoints.dispose(), jt.dispose(), st.dropPresses(), dt.dropPresses(), lt.dispose(), Wt.dropPresses(), null === (tt = Xt) || void 0 === tt || tt.dispose()
        },
        onAfterRender: (tt, pt) => {
          var ht;
          const Lt = kt.getPositionView(Ot);
          Ct.frame(pt, Lt), jt.frame(), lt.frame(pt, Lt), Dt.frame(pt, Lt, kt.isLocalPlayerInVehicle()), null === (ht = Xt) || void 0 === ht || ht.frame(pt.cameraPosition, Dt.isInSewers())
        },
        onReceivedMessageFromServer: (tt, pt) => {
          "greenvilleBackpack" === tt ? ft.dm(pt) : "greenvilleOreBuyer" === tt ? ot.dm(pt) : "greenvilleLumberMill" === tt ? st.dm(pt) : "greenvilleDemolition" === tt ? It.dm(pt) : "greenvilleGarage" === tt ? Qt.dm(pt) : "greenvilleFarmBoard" === tt ? dt.dm(pt) : "greenvilleSmuggler" === tt ? Wt.dm(pt) : "greenvilleMarket" === tt ? Yt.dm(pt) : "greenvilleHud" === tt ? Bt.dm(pt) : "greenvilleLevelUp" === tt ? rt.dm(pt) : "greenvillePlots" === tt ? Dt.dm(pt) : "greenvilleMapMarkers" === tt ? Dt.receiveMarkers(pt) : "greenvilleTutorial" === tt ? lt.dm(pt) : "greenvilleWeather" === tt && Xt.dm(pt)
        }
      }
    }
  },
  43968: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(97);
    class Rt {
      constructor(tt, pt) {
        this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.desktop;
        const {
          half: ht,
          low: Rt,
          high: At
        } = pt.box;
        this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
      }
      onAfterRender(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
        this.lastMs = ht;
        const {
          half: Rt,
          low: At,
          high: bt
        } = this.style.box, Ut = Math.hypot(tt[0] - this.last[0], tt[1] - this.last[1], tt[2] - this.last[2]) > Rt;
        if (this.last[0] = tt[0], this.last[1] = tt[1], this.last[2] = tt[2], Ut && this.dispose(), (Ut || ht >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ht + 250, this.roofed = this.hasRoof(tt)), !this.api.particlesEnabled()) return void this.dispose();
        const Gt = this.tier.perS * pt;
        if (this.roofed || Gt <= 0) return void(this.budget = 0);
        const et = this.at;
        let kt;
        et[0] = tt[0], et[1] = tt[1] + (At + bt) / 2, et[2] = tt[2], this.system ? (this.budget = Math.min(this.budget + Gt * Lt, Gt / 4), kt = Math.floor(this.budget), this.budget -= kt) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: et,
          half: this.boxHalfExtents
        }), kt = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), kt > 0 && (this.system.moveTo(et, this.boxHalfExtents), this.system.emit(kt))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var tt;
        null === (tt = this.system) || void 0 === tt || tt.dispose(), this.system = null
      }
      hasRoof(tt) {
        let [pt, ht, Lt] = tt;
        const Rt = Math.floor(pt),
          At = Math.floor(Lt);
        let bt = 0;
        for (let Ut = Math.floor(ht) + 1; Ut <= Math.floor(ht) + this.style.box.high; Ut++)
          if (bt = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, At)) ? bt + 1 : 0, bt >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43940: (tt, pt, ht) => {
    function Lt(tt) {
      return document.querySelector(`.HotBar [data-inven-idx="${tt}"]`)
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  43974: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt,
      h: () => Gt
    });
    var Lt = ht(3658),
      Rt = ht(42776);

    function At(tt, pt, ht, Lt) {
      let [Rt, At, bt] = tt;
      return [{
        timeFraction: 0,
        minColor: [Rt, At, bt, 0]
      }, {
        timeFraction: ht,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: Lt,
        minColor: [Rt, At, bt, pt]
      }, {
        timeFraction: 1,
        minColor: [Rt, At, bt, 0]
      }]
    }
    const bt = [8, 12],
      Ut = .3,
      Gt = {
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
          minLifeTime: bt[0] / Rt.c,
          maxLifeTime: bt[1] / Rt.c,
          minEmitPower: 1.1 * Rt.c * .8,
          maxEmitPower: 1.1 * Rt.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ut, -1, Ut],
          colorGradients: At([245, 250, 255], .9, .12, .85),
          blendMode: Lt.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      et = [.9, 1.2],
      kt = [.04, .1],
      mt = {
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
          minLifeTime: et[0] / Rt.c,
          maxLifeTime: et[1] / Rt.c,
          minEmitPower: 14 * Rt.c * .9,
          maxEmitPower: 14 * Rt.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [kt[0], -1, kt[0]],
          dir2: [kt[1], -1, kt[1]],
          colorGradients: At([190, 210, 235], .6, .08, .9),
          blendMode: Lt.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43951: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => bt
    });
    var Lt = ht(11932);
    const Rt = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      At = [150, 150, 150],
      bt = -2147483648;
    class Ut {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var pt, ht, bt, Ut, Gt;
        const et = this.byId.get(tt);
        if (void 0 !== et) return et;
        const kt = null !== (pt = null === (ht = Lt.g[tt]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : "",
          mt = kt.split("|")[0],
          Tt = null !== (bt = this.averages[kt]) && void 0 !== bt ? bt : this.averages[mt],
          Ot = null !== (Ut = null !== (Gt = null === Tt || void 0 === Tt ? void 0 : Tt[0]) && void 0 !== Gt ? Gt : Rt[mt]) && void 0 !== Ut ? Ut : 0 === (null === Tt || void 0 === Tt ? void 0 : Tt.length) ? null : At;
        return this.byId.set(tt, Ot), Ot
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let pt = 1; pt < 65536; pt++) void 0 !== Lt.g[pt] && null !== this.get(pt) && (tt[pt] = 1);
        return tt
      }
      drawPixel(tt, pt, ht, Lt, Rt, At) {
        const Ut = function(tt, pt, ht) {
            const Lt = tt - pt + (tt - ht);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Lt))
          }(Lt, Rt === bt ? Lt : Rt, At === bt ? Lt : At),
          Gt = this.get(ht);
        tt[pt] = Gt[0] * Ut, tt[pt + 1] = Gt[1] * Ut, tt[pt + 2] = Gt[2] * Ut, tt[pt + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);