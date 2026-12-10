export const id = 23;
export const ids = [23];
export const modules = {
  37453: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      f: () => Zr,
      j: () => Vr
    });
    var mr = or(68);
    const xr = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(rr) {
        var Wr;
        return null !== (Wr = this.inFlight.get(rr)) && void 0 !== Wr ? Wr : 0
      }
      setInFlight(rr, Wr) {
        this.getInFlight(rr) !== Wr && (this.inFlight.set(rr, Wr), this.notify())
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      getLanding(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.landings.get(rr)) || void 0 === or ? void 0 : or.at(-1)) && void 0 !== Wr ? Wr : null
      }
      hasLanding(rr, Wr) {
        var or, mr;
        return null !== (or = null === (mr = this.landings.get(rr)) || void 0 === mr ? void 0 : mr.includes(Wr)) && void 0 !== or && or
      }
      addLanding(rr, Wr) {
        var or;
        const mr = null !== (or = this.landings.get(rr)) && void 0 !== or ? or : [];
        return this.landings.set(rr, [...mr, Wr]), this.notify(), () => {
          this.landings.set(rr, this.landings.get(rr).filter((rr => rr !== Wr))), this.notify()
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    };

    function Vr(rr, Wr) {
      const [or, Vr] = (0, mr.useState)((() => xr.getInFlight(rr)));
      return (0, mr.useLayoutEffect)((() => {
        const Wr = () => {
          Vr(xr.getInFlight(rr))
        };
        return Wr(), xr.subscribe(Wr)
      }), [rr]), Math.max(0, Wr - or)
    }

    function Zr(rr, Wr) {
      let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, mr.useLayoutEffect)((() => {
        if (or) return xr.addLanding(rr, Wr.current)
      }), [rr, Wr, or])
    }
  },
  40535: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = [{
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

    function xr(rr, Wr, or) {
      const xr = Math.abs(rr - Wr),
        Vr = Date.now() - or;
      for (const Zr of mr)
        if (rr < Zr.maxDist) return xr >= Zr.hardUpdateDist || Vr > Zr.timeBetweenSoftChecks && xr >= Zr.softUpdateDist;
      return !1
    }
  },
  41175: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(41183);
    async function xr() {
      const {
        averageColors: rr
      } = await or.e(10).then((() => or(37635)));
      return new mr.c(rr)
    }
  },
  64295: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr
    });
    var mr = or(40535),
      xr = or(1329),
      Vr = or(1383),
      Zr = or(64064),
      dr = or(64303);
    class Rr {
      constructor(rr, Wr) {
        var or;
        this.classes = rr, this.distanceKey = Wr, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.wE = !1, this.Dp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Dp), null === (or = window.visualViewport) || void 0 === or || or.addEventListener("resize", this.Dp)
      }
      bindMarker(rr) {
        const Wr = this.refs.get(rr);
        if (Wr) return Wr;
        const or = Wr => {
          var mr;
          null === (mr = this.markers.get(rr)) || void 0 === mr || mr.stopObserving(), this.markers.delete(rr), Wr && !this.wE ? (this.markers.set(rr, this.mount(Wr)), this.refs.set(rr, or)) : this.refs.delete(rr)
        };
        return this.refs.set(rr, or), or
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(rr) {
        this.render = rr
      }
      update(rr, Wr, or, mr, xr) {
        const Vr = this.markers.get(rr);
        Vr && (Vr.target ??= [0, 0, 0], Vr.target[0] = Wr, Vr.target[1] = or, Vr.target[2] = mr, this.place(Vr), this.uo(Vr, xr && Math.hypot(Wr - xr[0], or - xr[1], mr - xr[2])))
      }
      toggleClass(rr, Wr, or) {
        var mr;
        null === (mr = this.markers.get(rr)) || void 0 === mr || mr.root.classList.toggle(Wr, or)
      }
      dispose() {
        var rr;
        this.wE = !0, window.removeEventListener("resize", this.Dp), null === (rr = window.visualViewport) || void 0 === rr || rr.removeEventListener("resize", this.Dp);
        for (const Wr of this.markers.values()) Wr.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(rr) {
        const {
          render: Wr,
          viewport: or
        } = this;
        if (!Wr || !rr.target) return;
        const mr = (50 - Wr.screenBandPct.y) / 100 * or.height,
          xr = {
            x: rr.halfSize.width + 8,
            top: rr.halfSize.height + 8,
            bottom: rr.halfSize.height + rr.labelsBelow + mr
          },
          Vr = Wr.projectWorldPosToViewport(rr.target),
          Rr = null !== Vr && void 0 !== Vr ? Vr : Wr.projectWorldPosToScreenPos(rr.target),
          gr = (0, dr.b)({
            x: Rr.x,
            y: Rr.y,
            text: Vr
          }, xr, or);
        (0, Zr.d)(rr.root, Math.round(100 * gr.x) / 100, Math.round(100 * gr.y) / 100)
      }
      uo(rr, Wr) {
        if (null === Wr) return void(null !== rr.metres && (rr.metres = null, rr.QS.textContent = ""));
        const or = Date.now();
        (null === rr.metres || (0, mr.d)(Wr, rr.metres, rr.metresShownAt)) && (rr.metres = Math.round(Wr), rr.metresShownAt = or, rr.QS.textContent = (0, xr.s)(Vr.h.get().getCurrentLanguageCode(), this.distanceKey, {
          QS: String(rr.metres)
        }))
      }
      mount(rr) {
        const Wr = {
            root: rr,
            QS: rr.querySelector(`.${this.classes.QS}`),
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
          or = rr.querySelector(`.${this.classes.labels}`),
          mr = new ResizeObserver((() => {
            Wr.halfSize = {
              width: Math.max(rr.offsetWidth, or.offsetWidth) / 2,
              height: rr.offsetHeight / 2
            }, Wr.labelsBelow = or.offsetTop + or.offsetHeight - rr.offsetHeight, this.place(Wr)
          }));
        return mr.observe(rr, {
          box: "border-box"
        }), mr.observe(or, {
          box: "border-box"
        }), Wr.stopObserving = () => {
          mr.disconnect()
        }, Wr
      }
    }
  },
  63902: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => Zr,
      e: () => dr,
      f: () => gr,
      h: () => nr,
      j: () => Sr,
      m: () => Xr
    });
    const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xr = [0, 1, 2, 0, 2, 3],
      Vr = [4, 5];

    function Zr(rr, Wr, or, mr, xr) {
      for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
    }

    function dr(rr, Wr, or, mr) {
      for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
    }

    function Rr(rr, Wr, or, mr, xr) {
      for (let Vr = 0; Vr < 3; Vr++) {
        const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
        for (const gr of [-1, 1])
          for (const Xr of [-1, 1]) {
            const nr = [or[0], or[1], or[2]];
            nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
            const Sr = [xr, xr, xr];
            Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
          }
      }
    }

    function gr(rr, Wr, or, Vr, Zr) {
      for (let dr = 0; dr < 6; dr++)
        for (const Rr of [0, 1]) {
          const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
          for (const [Wr, xr] of [
              [Rr, Xr],
              [gr, Xr],
              [gr, nr],
              [Rr, nr]
            ])
            for (let Rr = 0; Rr < 3; Rr++) {
              const gr = mr[3 * (4 * dr + Wr) + Rr],
                Xr = mr[3 * (4 * dr + xr) + Rr];
              rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
            }
          for (const rr of xr) Wr.push(Sr + rr)
        }
    }

    function Xr(rr, Wr, or) {
      const mr = [Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2]],
        xr = [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2],
        Vr = [];
      for (let Zr = 0; Zr < 3; Zr++) {
        const dr = (Zr + 1) % 3,
          Rr = (Zr + 2) % 3;
        for (const gr of [rr[dr], Wr[dr]])
          for (const Xr of [rr[Rr], Wr[Rr]]) {
            const rr = [0, 0, 0],
              Wr = [or, or, or];
            rr[Zr] = xr[Zr], Wr[Zr] = mr[Zr] + or, rr[dr] = gr, rr[Rr] = Xr, Vr.push([rr, Wr])
          }
      }
      return Vr
    }

    function nr(rr, Wr, or) {
      const mr = Wr[0][0],
        xr = [],
        Vr = [];
      for (const [Zr, Rr] of Wr) dr(xr, Vr, [Zr[0] - mr[0], Zr[1] - mr[1], Zr[2] - mr[2]], Rr);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Sr(rr, Wr, or, mr) {
      const xr = [],
        Vr = [];
      for (const [Zr, Rr, gr, Xr, nr, Sr] of Wr) dr(xr, Vr, [Xr + .5, nr + .5, Sr + .5], [Zr, Rr, gr]);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Er(rr, Wr, or, Vr, Zr) {
      let [dr, Rr, gr] = or, [Xr, nr, Sr] = Vr;
      const Er = rr.length / 3;
      for (let xr = 4 * Zr; xr < 4 * Zr + 4; xr++) rr.push(mr[3 * xr] * Xr / 2 + dr, mr[3 * xr + 1] * nr / 2 + Rr, mr[3 * xr + 2] * Sr / 2 + gr);
      for (const mr of xr) Wr.push(Er + mr)
    }
  },
  64058: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      f: () => dr
    });
    var mr = or(423),
      xr = or(37416),
      Vr = or(5636);

    function Zr(rr) {
      const Wr = (0, Vr.e)(rr);
      return (0, mr.$b)(rr, void 0 === Wr ? void 0 : (0, xr.displayNameOf)(Wr))
    }

    function dr(rr, Wr) {
      return rr(Zr(Wr))
    }
  },
  64309: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => iZ
    });
    const mr = ["market", "demolition", "mining", "woodcutting", "farming"];
    var xr = or(68),
      Vr = or(25),
      Zr = or(64315),
      dr = or(3978),
      Rr = or(3976),
      gr = or(64295),
      Xr = or(4575);
    const nr = "greenvilleBackpackView";
    class Sr {
      constructor(rr, Wr) {
        this.Un = rr, this.onCentredBurst = Wr, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Tn(rr) {
        if ("hide" === rr[0]) this.view = null;
        else if ("show" === rr[0]) {
          var Wr, or;
          const [, mr, xr, Vr, Zr] = rr;
          this.view = {
            bag: mr,
            capacity: xr,
            shardsPerItem: Vr,
            pile: Zr.flatMap((rr => {
              let [Wr, or] = rr;
              return Array(or).fill(Wr)
            })),
            total: Zr.reduce(((rr, Wr) => {
              let [, or] = Wr;
              return rr + or
            }), 0),
            contents: Zr,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Wr = null === (or = this.view) || void 0 === or ? void 0 : or.unload) && void 0 !== Wr ? Wr : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${rr[0]} with no backpack shown`);
          if ("unload" === rr[0]) {
            const Wr = this.view.total >= this.view.capacity && !(0, Xr.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: rr[1],
                bursting: Wr
              }
            }, Wr && this.startBurst()
          } else {
            var mr, xr;
            const Wr = rr[1],
              or = this.view.contents.find((rr => {
                let [or] = rr;
                return or === Wr
              })),
              Vr = this.view.contents.filter((rr => {
                let [or] = rr;
                return or !== Wr
              })),
              Zr = null !== (mr = null === or || void 0 === or ? void 0 : or[1]) && void 0 !== mr ? mr : 0,
              dr = null !== (xr = null === or || void 0 === or ? void 0 : or[2]) && void 0 !== xr ? xr : 0;
            "shard" === rr[0] ? this.view = {
              ...this.view,
              contents: [...Vr, [Wr, Zr, dr + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Vr, [Wr, Zr + 1, 0]],
              pile: [...this.view.pile, Wr],
              arrival: {
                item: Wr,
                token: ++this.arrivalToken,
                fromShards: dr > 0
              }
            }
          }
        }
        this.Un(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var rr;
          this.burstTimer = null;
          const Wr = null === (rr = this.view) || void 0 === rr ? void 0 : rr.unload;
          Wr && (this.view = {
            ...this.view,
            unload: {
              ...Wr,
              bursting: !1
            }
          }, this.Un(this.view))
        }), 900)
      }
    }
    var Er = or(1247),
      Br = or.n(Er),
      Nr = or(40486),
      Ur = or(2439),
      zr = or(4869),
      Dr = or(1725);
    const pr = or.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Kr = or.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Lr = or(1425);
    const lr = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: pr,
          front: Kr
        }
      },
      Qr = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Fr = (0, xr.forwardRef)((function(rr, Wr) {
        let {
          bag: or,
          contents: mr,
          pile: xr,
          capacity: Vr,
          full: Zr,
          children: dr
        } = rr;
        const Rr = lr[or];
        return (0, Lr.jsxs)("div", {
          ref: Wr,
          className: Br()("GreenvilleBackpackBag", Rr.className, {
            Full: Zr
          }),
          children: [dr, (0, Lr.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Rr.back,
            alt: "",
            draggable: !1
          }), "rucksack" === or && (0, Lr.jsx)(Cr, {
            contents: mr,
            capacity: Vr
          }), "basket" === or && (0, Lr.jsx)(Ar, {
            pile: xr
          }), null !== Rr.front && (0, Lr.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Rr.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function ar() {
      for (const {
          back: rr,
          front: Wr
        }
        of Object.values(lr))
        for (const or of null === Wr ? [rr] : [rr, Wr]) {
          const rr = new Image;
          rr.src = or, rr.decode().catch((rr => {
            console.error("[greenville] bag art failed to load", or, rr)
          }))
        }
    }

    function Cr(rr) {
      let {
        contents: Wr,
        capacity: or
      } = rr;
      const mr = [...Wr].sort(((rr, Wr) => {
        let [or] = rr, [mr] = Wr;
        return or.localeCompare(mr)
      }));
      let xr = 0;
      return (0, Lr.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: mr.map((rr => {
          let [Wr, mr] = rr;
          const Vr = Math.min(1 - xr, mr / or),
            Zr = (0, Lr.jsx)(fr, {
              item: Wr,
              below: xr,
              share: Vr
            }, Wr);
          return xr += Vr, Zr
        }))
      })
    }

    function Ar(rr) {
      let {
        pile: Wr
      } = rr;
      return (0, Lr.jsx)(Lr.Fragment, {
        children: Wr.map(((rr, Wr) => {
          const [or, mr, xr] = Qr[Wr];
          return (0, Lr.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${or}%`,
              top: `${mr}%`,
              rotate: `${xr}deg`
            },
            children: (0, Lr.jsx)(Ur.b, {
              itemName: rr,
              amount: 0
            })
          }, Wr)
        }))
      })
    }
    const fr = (0, xr.memo)((function(rr) {
      let {
        item: Wr,
        below: or,
        share: mr
      } = rr;
      return (0, Lr.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${or})`,
          height: `calc(var(--rise) * ${mr} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((rr, or) => (0, Lr.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Lr.jsx)(Ur.b, {
            itemName: Wr,
            amount: 0
          })
        }, or)))
      })
    }));
    var wr = or(79),
      Or = or(20),
      kr = or(2289),
      hr = or(1329);
    const cr = [{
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

    function br(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = Wr.left + Wr.width / 2 - (or.left + or.width / 2);
      return rr.animate([{
        transform: `translate(${mr}px, ${Wr.bottom-or.bottom}px) scale(${Wr.width/or.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Gr(rr) {
      let {
        view: Wr,
        bursting: or,
        leaving: mr,
        bagRef: Vr,
        cornerBag: Zr,
        leftFrom: dr
      } = rr;
      const {
        t: Rr
      } = (0, hr.v)(), {
        isTouchScreen: gr
      } = (0, Or.s)(["isTouchScreen"]), nr = (0, xr.useRef)(null), Sr = (0, xr.useRef)(or).current;
      return (0, xr.useLayoutEffect)((() => {
        const rr = nr.current,
          Wr = Sr || (0, Xr.e)() ? null : br(rr, Zr.current.getBoundingClientRect());
        return () => {
          dr.current = rr.getBoundingClientRect(), null === Wr || void 0 === Wr || Wr.cancel()
        }
      }), [Sr, Zr, dr]), (0, xr.useLayoutEffect)((() => {
        if (!or || (0, Xr.e)()) return;
        const rr = Vr.current.animate(cr, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          rr.cancel()
        }
      }), [or, Vr]), (0, wr.createPortal)((0, Lr.jsxs)("div", {
        className: Br()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Wr.bag,
          Bursting: or,
          Leaving: mr
        }),
        role: "status",
        children: [(0, Lr.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Rr("basket" === Wr.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Lr.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Lr.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Lr.jsx)("div", {
            ref: nr,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Lr.jsx)(Fr, {
              ref: Vr,
              bag: Wr.bag,
              contents: Wr.contents,
              pile: Wr.pile,
              capacity: Wr.capacity,
              full: !or
            })
          })]
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Wr.bag && Rr("greenvilleGame:basketReturnClerk"), "rucksack" === Wr.bag && gr && Rr("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Wr.bag && !gr && (0, Lr.jsxs)(Lr.Fragment, {
            children: [(0, Lr.jsx)(kr.e, {
              noaAction: "SpecialAction2"
            }), Rr("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var tr = or(2321),
      er = or(64324);
    const Ir = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let vr = 1;

    function Mr(rr) {
      let {
        x: Wr,
        y: or
      } = rr;
      return {
        x: Math.min(Math.max(Wr, 32), window.innerWidth - 32),
        y: Math.min(Math.max(or, 32), window.innerHeight - 32)
      }
    }

    function Jr(rr) {
      let {
        unload: Wr,
        from: or
      } = rr;
      const mr = (0, zr.d)(),
        [Vr, Zr] = (0, xr.useState)([]),
        [dr, Rr] = (0, xr.useState)([]),
        gr = (0, xr.useRef)(null),
        nr = (0, xr.useRef)(null === Wr || void 0 === Wr ? void 0 : Wr.token);
      (0, xr.useLayoutEffect)((() => {
        if (null !== Wr && Wr.token !== nr.current && (nr.current = Wr.token, !mr && !(0, Xr.e)())) {
          const rr = function(rr, Wr) {
            const or = Math.max(1, Math.min(4, Math.floor(14 / rr.items.length))),
              mr = [];
            for (const [Vr, Zr] of rr.items) {
              const rr = Math.min(Zr, or);
              for (let Wr = 0; Wr < rr; Wr++) mr.push({
                item: Vr,
                gain: Wr === rr - 1 ? Zr : null
              })
            }
            const xr = {
              x: Wr.left + Wr.width / 2,
              y: Wr.top + .55 * Wr.height
            };
            return mr.map(((rr, or) => {
              let {
                item: Vr,
                gain: Zr
              } = rr;
              const dr = (240 * (or + .5) / mr.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Rr = Wr.height * (.6 + .35 * Math.random());
              return {
                id: vr++,
                item: Vr,
                order: or,
                from: xr,
                burstTo: Mr({
                  x: xr.x + Math.cos(dr) * Rr,
                  y: xr.y + Math.sin(dr) * Rr
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Zr
              }
            }))
          }(Wr, or.current.getBoundingClientRect());
          Zr((Wr => [...Wr, ...rr]))
        }
      }), [Wr]), (0, xr.useEffect)((() => () => {
        var rr;
        null === (rr = gr.current) || void 0 === rr || rr.cancel()
      }), []);
      const Sr = (0, xr.useCallback)(((rr, Wr) => {
          var or;
          null !== Wr && void 0 !== Wr && Wr.slot && (null === (or = gr.current) || void 0 === or || or.cancel(), gr.current = Wr.element.animate(Ir, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Wr && null !== rr.gain) {
            const or = Wr.element.getBoundingClientRect(),
              mr = {
                id: rr.id,
                item: rr.item,
                count: rr.gain,
                at: {
                  x: or.left + or.width / 2,
                  y: or.top
                }
              };
            Rr((rr => [...rr, mr]))
          }
          Zr((Wr => Wr.filter((Wr => Wr.id !== rr.id))))
        }), []),
        Er = (0, xr.useCallback)((rr => {
          Rr((Wr => Wr.filter((Wr => Wr.id !== rr))))
        }), []);
      return (0, wr.createPortal)((0, Lr.jsxs)(Lr.Fragment, {
        children: [Vr.map((rr => (0, Lr.jsx)(Hr, {
          flight: rr,
          onLanded: Sr
        }, rr.id))), dr.map((rr => (0, Lr.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: rr.at.x,
            top: rr.at.y
          },
          onAnimationEnd: () => {
            Er(rr.id)
          },
          children: ["+", rr.count, (0, Lr.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Lr.jsx)(Ur.b, {
              itemName: rr.item,
              amount: 0
            })
          })]
        }, rr.id)))]
      }), document.body)
    }

    function qr(rr, Wr, or) {
      let {
        x: mr,
        y: xr
      } = rr;
      return `translate(${mr}px, ${xr}px) scale(${Wr}) rotate(${or}deg)`
    }

    function Hr(rr) {
      let {
        flight: Wr,
        onLanded: or
      } = rr;
      const mr = (0, xr.useRef)(null);
      return (0, xr.useEffect)((() => {
        const {
          from: rr,
          burstTo: xr,
          spinDeg: Vr,
          order: Zr
        } = Wr, dr = mr.current, Rr = dr.animate([{
          transform: qr(rr, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: qr(xr, 1.3, Vr),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Zr,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let gr = null;
        return Rr.onfinish = () => {
          const rr = function(rr) {
            const Wr = tr.gameBridge.latest("hotbar").items.findIndex((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.name) === rr)),
              or = -1 === Wr ? null : (0, er.c)(Wr);
            if (null !== or) return {
              element: or,
              slot: !0
            };
            const mr = document.querySelector(".HotBar");
            return null === mr ? null : {
              element: mr,
              slot: !1
            }
          }(Wr.item);
          if (null === rr) return void or(Wr, null);
          const mr = rr.element.getBoundingClientRect();
          gr = dr.animate([{
            transform: qr(xr, 1.3, Vr),
            easing: "ease-out"
          }, {
            transform: qr({
              x: xr.x,
              y: xr.y - 24
            }, 1.4, 1.1 * Vr),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: qr({
              x: mr.left + mr.width / 2,
              y: mr.top + mr.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Zr,
            fill: "both"
          }), gr.onfinish = () => {
            or(Wr, rr)
          }
        }, () => {
          Rr.onfinish = null, Rr.cancel(), null !== gr && (gr.onfinish = null, gr.cancel())
        }
      }), [Wr, or]), (0, Lr.jsx)("div", {
        ref: mr,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Lr.jsx)(Ur.b, {
          itemName: Wr.item,
          amount: 0
        })
      })
    }
    const ur = 1800,
      Tr = [{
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
      Yr = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let sr = 1;

    function yr(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(nr, null), (0, xr.useEffect)(ar, []);
      const or = Wr.getView();
      return null === or ? null : (0, Lr.jsx)(Nr.d, {
        placement: "bottomLeft",
        children: (0, Lr.jsx)(ir, {
          view: or
        })
      })
    }

    function ir(rr) {
      let {
        view: Wr
      } = rr;
      const or = (0, zr.d)(),
        [mr, Vr] = (0, xr.useState)([]),
        Zr = (0, xr.useRef)(null),
        dr = (0, xr.useRef)(null),
        Rr = (0, xr.useRef)(null),
        gr = (0, xr.useRef)(null),
        nr = (0, xr.useRef)([]),
        Sr = (0, xr.useRef)({
          arrival: Wr.arrival,
          showToken: Wr.showToken
        }),
        {
          arrival: Er,
          showToken: Nr,
          unload: Dr
        } = Wr,
        pr = null !== Dr && Dr.bursting;
      (0, xr.useLayoutEffect)((() => {
        var rr;
        if (Nr !== Sr.current.showToken) Vr([]);
        else if (null !== Er && Er.token !== (null === (rr = Sr.current.arrival) || void 0 === rr ? void 0 : rr.token) && !(0, Xr.e)()) {
          const rr = {
            id: sr++,
            item: Er.item,
            fromShards: Er.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Vr((Wr => Wr.length < 6 ? [...Wr, rr] : Wr))
        }
        Sr.current = {
          arrival: Er,
          showToken: Nr
        }
      }), [Er, Nr]), (0, xr.useEffect)((() => () => {
        for (const rr of nr.current) rr.cancel()
      }), []);
      const Kr = (0, xr.useCallback)((() => {
          for (const rr of nr.current) rr.cancel();
          nr.current = [Zr.current.animate(Tr, {
            duration: 300,
            easing: "ease-out"
          }), gr.current.animate(Yr, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        lr = (0, xr.useCallback)((rr => {
          Vr((Wr => Wr.filter((Wr => Wr.id !== rr)))), Kr()
        }), [Kr]),
        Qr = Wr.total - mr.length,
        ar = Qr >= Wr.capacity,
        Cr = function(rr) {
          const [Wr, or] = (0, xr.useState)(null);
          return (0, xr.useLayoutEffect)((() => {
            if (!rr) return void or(null);
            or("shown");
            const Wr = window.setTimeout((() => {
                or("leaving")
              }), ur),
              mr = window.setTimeout((() => {
                or(null)
              }), 2050);
            return () => {
              window.clearTimeout(Wr), window.clearTimeout(mr)
            }
          }), [rr]), Wr
        }("basket" === Wr.bag && ar),
        Ar = !or && ("basket" === Wr.bag ? null !== Cr : ar || pr);
      (0, xr.useLayoutEffect)((() => {
        const rr = Rr.current;
        if (Ar || null === rr) return;
        if (Rr.current = null, (0, Xr.e)()) return;
        const Wr = br(Zr.current, rr);
        return () => {
          Wr.cancel()
        }
      }), [Ar]);
      const fr = Wr.contents.map((rr => {
          let [or, xr, Vr] = rr;
          const Zr = mr.filter((rr => rr.item === or)),
            dr = Zr.some((rr => rr.fromShards));
          return [or, xr - Zr.length, dr ? Wr.shardsPerItem : Vr]
        })),
        wr = fr.filter((rr => {
          let [, Wr, or] = rr;
          return Wr > 0 || or > 0
        })).reverse().slice(0, 4);
      return (0, Lr.jsxs)("div", {
        className: Br()("GreenvilleBackpack", {
          Basket: "basket" === Wr.bag,
          Away: Ar
        }),
        children: [(0, Lr.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Lr.jsx)("span", {
            ref: gr,
            className: Br()("GreenvilleBackpackTotal", {
              Full: ar
            }),
            children: Qr
          }), (0, Lr.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Wr.capacity]
          })]
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Lr.jsx)(Fr, {
            ref: Zr,
            bag: Wr.bag,
            contents: fr,
            pile: Wr.pile.slice(0, Wr.pile.length - mr.length),
            capacity: Wr.capacity,
            full: ar,
            children: mr.map((rr => (0, Lr.jsx)(jr, {
              drop: rr,
              onLanded: lr
            }, rr.id)))
          }), Ar && (0, Lr.jsx)(Gr, {
            view: Wr,
            bursting: pr,
            leaving: "leaving" === Cr,
            bagRef: dr,
            cornerBag: Zr,
            leftFrom: Rr
          }), (0, Lr.jsx)(Jr, {
            unload: Dr,
            from: Ar ? dr : Zr
          }), (0, Lr.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: wr.length > 0 && (0, Lr.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: wr.map((rr => {
                let [or, mr, xr] = rr;
                return (0, Lr.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Lr.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Lr.jsx)(Ur.b, {
                      itemName: or,
                      amount: 0
                    })
                  }), mr > 0 && (0, Lr.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", mr]
                  }), xr > 0 && (0, Lr.jsx)(Pr, {
                    shards: xr,
                    shardsPerItem: Wr.shardsPerItem
                  })]
                }, or)
              }))
            })
          })]
        })]
      })
    }

    function Pr(rr) {
      let {
        shards: Wr,
        shardsPerItem: or
      } = rr;
      return (0, Lr.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: or
        }, ((rr, or) => (0, Lr.jsx)("span", {
          className: Br()("GreenvilleBackpackShard", {
            Filled: or < Wr
          })
        }, or)))
      })
    }

    function jr(rr) {
      let {
        drop: Wr,
        onLanded: or
      } = rr;
      const mr = (0, xr.useRef)(null);
      return (0, xr.useLayoutEffect)((() => {
        const {
          driftEm: rr,
          spinDeg: xr
        } = Wr, Vr = mr.current.animate([{
          transform: `translate(${rr}em, -3.2em) rotate(${xr}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*rr}em, -2.4em) rotate(${.7*xr}deg) scale(1.1)`,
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
        return Vr.onfinish = () => {
          or(Wr.id)
        }, () => {
          Vr.onfinish = null, Vr.cancel()
        }
      }), [Wr, or]), (0, Lr.jsx)("div", {
        ref: mr,
        className: "GreenvilleBackpackFalling",
        children: (0, Lr.jsx)(Ur.b, {
          itemName: Wr.item,
          amount: 0
        })
      })
    }
    var rW = or(37464),
      WW = or(3951),
      oW = or(37453);
    const mW = "gold",
      xW = "Gold Coin";

    function VW() {
      var rr, Wr;
      return null !== (rr = null === (Wr = (0, WW.n)("currencyAmounts")) || void 0 === Wr ? void 0 : Wr[mW].amount) && void 0 !== rr ? rr : 0
    }
    const ZW = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      dW = [{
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
    let RW = 1;

    function gW(rr) {
      var Wr;
      let {
        sounds: or
      } = rr;
      const mr = null === (Wr = (0, WW.n)("currencyAmounts")) || void 0 === Wr ? void 0 : Wr[mW];
      return !mr || mr.hidden ? null : (0, Lr.jsx)(XW, {
        gold: mr.amount,
        sounds: or
      })
    }

    function XW(rr) {
      let {
        gold: Wr,
        sounds: or
      } = rr;
      const mr = (0, zr.d)(),
        [Vr, Zr] = (0, xr.useState)([]),
        dr = (0, xr.useRef)(null),
        Rr = (0, xr.useRef)(null),
        gr = (0, xr.useRef)(null),
        nr = (0, xr.useRef)(null),
        Sr = (0, xr.useRef)(Wr);
      (0, xr.useLayoutEffect)((() => {
        const rr = Wr - Sr.current;
        if (Sr.current = Wr, !(rr <= 0) && (or.onGain(), !mr && !(0, Xr.e)())) {
          const Wr = function(rr) {
            const Wr = Math.max(1, Math.min(8, Math.floor(rr))),
              or = Math.floor(rr / Wr),
              mr = [];
            for (let xr = 0; xr < Wr; xr++) {
              const Vr = -Math.PI / 2 + (1 === Wr ? 0 : 2.4 * (xr / (Wr - 1) - .5)) + .3 * (Math.random() - .5),
                Zr = 40 + 35 * Math.random();
              mr.push({
                id: RW++,
                burst: {
                  x: Math.cos(Vr) * Zr,
                  y: Math.sin(Vr) * Zr
                },
                gold: xr === Wr - 1 ? rr - or * (Wr - 1) : or,
                delayMs: 45 * xr,
                step: xr,
                steps: Wr
              })
            }
            return mr
          }(rr);
          Zr((rr => [...rr, ...Wr.slice(0, Math.max(0, 24 - rr.length))]))
        }
      }), [Wr]), (0, xr.useEffect)((() => () => {
        var rr;
        null === (rr = gr.current) || void 0 === rr || rr.cancel()
      }), []), (0, xr.useLayoutEffect)((() => () => {
        oW.d.setInFlight(mW, 0)
      }), []);
      const Er = (0, xr.useCallback)(((rr, Wr) => {
          nr.current = Wr, or.onCoinLanded(rr.step, rr.steps), Zr((Wr => Wr.filter((Wr => {
            let {
              id: or
            } = Wr;
            return or !== rr.id
          }))))
        }), [or]),
        Br = Vr.length,
        Nr = (0, xr.useRef)(Br);
      (0, xr.useEffect)((() => {
        var rr, Wr;
        Br < Nr.current && (null === (rr = gr.current) || void 0 === rr || rr.cancel(), gr.current = (null !== (Wr = nr.current) && void 0 !== Wr ? Wr : dr.current).animate(0 === Br ? dW : ZW, {
          duration: 0 === Br ? 380 : 160,
          easing: "ease-out"
        }));
        Nr.current = Br
      }), [Br]);
      const Dr = Vr.reduce(((rr, Wr) => rr + Wr.gold), 0);
      return (0, xr.useLayoutEffect)((() => {
        oW.d.setInFlight(mW, Dr)
      }), [Dr]), (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Lr.jsxs)("div", {
            ref: dr,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Lr.jsx)("span", {
              ref: Rr,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Lr.jsx)(Ur.b, {
                itemName: xW,
                amount: 0
              })
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, rW.f)(Math.max(0, Wr - Dr))
            })]
          })
        }), (0, wr.createPortal)(Vr.map((rr => (0, Lr.jsx)(nW, {
          coin: rr,
          target: Rr,
          onLanded: Er
        }, rr.id))), document.body)]
      })
    }

    function nW(rr) {
      let {
        coin: Wr,
        target: or,
        onLanded: mr
      } = rr;
      const Vr = (0, xr.useRef)(null),
        [Zr] = (0, xr.useState)((() => oW.d.getLanding(mW))),
        [dr, Rr] = (0, xr.useState)(null !== Zr);
      return (0, xr.useEffect)((() => {
        const rr = (null !== Zr && void 0 !== Zr ? Zr : or.current).getBoundingClientRect(),
          {
            burst: xr
          } = Wr,
          dr = window.innerWidth / 2,
          gr = window.innerHeight / 2,
          Xr = rr.left + rr.width / 2,
          nr = rr.top + rr.height / 2,
          Sr = Vr.current.animate([{
            transform: `translate(${dr}px, ${gr}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${dr+.7*xr.x}px, ${gr+.7*xr.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${dr+xr.x}px, ${gr+xr.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${dr+xr.x}px, ${gr+xr.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Xr}px, ${nr}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Wr.delayMs,
            fill: "both"
          });
        let Er = Sr;
        Er.onfinish = () => {
          mr(Wr, Zr)
        };
        const Br = oW.d.subscribe((() => {
          var rr;
          if (null === Zr || Er !== Sr || oW.d.hasLanding(mW, Zr)) return;
          const xr = or.current.getBoundingClientRect();
          Sr.commitStyles(), Er = Vr.current.animate([{
            transform: `translate(${xr.left+xr.width/2}px, ${xr.top+xr.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Wr.delayMs - Number(null !== (rr = Sr.currentTime) && void 0 !== rr ? rr : 0)),
            easing: "ease-in",
            fill: "both"
          }), Er.onfinish = () => {
            mr(Wr, null)
          }, Sr.onfinish = null, Sr.cancel(), Rr(!1)
        }));
        return () => {
          Br(), Er.onfinish = null, Er.cancel()
        }
      }), [Wr, or, Zr, mr]), (0, Lr.jsx)("div", {
        ref: Vr,
        className: Br()("GreenvilleGoldCoin", {
          IntoMenu: dr
        }),
        children: (0, Lr.jsx)(Ur.b, {
          itemName: xW,
          amount: 0
        })
      })
    }
    var SW = or(44183);
    class EW {
      constructor(rr) {
        this.onTimedOut = rr, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SW.b;
        this.timer ??= setTimeout(this.onTimeout, rr)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class BW {
      constructor(rr, Wr) {
        this.send = rr, this.onAnswersTimedOut = Wr, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const rr = performance.now();
          for (; this.unanswered.length > 0 && rr - this.unanswered[0].sentAtMs >= SW.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new EW(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((rr => {
          let {
            request: Wr
          } = rr;
          return Wr
        }))
      }
      Mn() {
        return 0 === this.unanswered.length
      }
      push(rr) {
        const Wr = this.nextId++;
        this.unanswered.push({
          request: rr,
          id: Wr,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(rr, Wr)
      }
      takeAnswer(rr) {
        const Wr = this.unanswered.findIndex((Wr => Wr.id === rr));
        if (-1 === Wr) return null;
        const {
          request: or
        } = this.unanswered[Wr];
        return this.unanswered.splice(0, Wr + 1), this.waitForOldest(), or
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + SW.b - performance.now()))
      }
    }
    class NW {
      constructor(rr, Wr, or) {
        this.confirmed = rr, this.send = Wr, this.onAnswersTimedOut = or, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new EW(this.onAnswerTimeout)
      }
      confirm(rr) {
        this.confirmed = rr
      }
      getLastPending() {
        var rr, Wr;
        return null !== (rr = this.held) && void 0 !== rr ? rr : null === (Wr = this.sent) || void 0 === Wr ? void 0 : Wr.OE
      }
      getLatest() {
        var rr;
        return null !== (rr = this.getLastPending()) && void 0 !== rr ? rr : this.confirmed
      }
      Mn() {
        return void 0 === this.sent
      }
      push(rr) {
        void 0 === this.sent ? this.sendPick(rr) : this.held = rr
      }
      takeAnswer(rr, Wr) {
        var or;
        this.confirmed = Wr, rr === (null === (or = this.sent) || void 0 === or ? void 0 : or.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(rr) {
        this.sent = {
          OE: rr,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(rr, this.sent.id)
      }
      sendHeld() {
        const rr = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== rr && rr !== this.confirmed && (this.sendPick(rr), !0)
      }
    }
    class UW {
      constructor(rr, Wr, or) {
        this.closed = rr, this.Un = Wr, this.menu = or, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = rr
      }
      getView() {
        return this.view
      }
      show(rr) {
        this.set(rr), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(rr) {
        this.view = rr, this.Un(rr)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const zW = "greenvilleDepotView",
      DW = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class pW extends UW {
      constructor(rr, Wr, or) {
        super(DW, rr, Wr), this.picks = void 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.OE = rr => {
          const Wr = this.getView();
          rr !== Wr.picked && (this.picks.push(rr), this.set({
            ...Wr,
            picked: rr,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            picked: this.picks.getLatest()
          })
        }, this.picks = new NW(0, or, this.onAnswersTimedOut)
      }
      Tn(rr) {
        if ("openDepot" === rr[0]) {
          const Wr = rr[4];
          null !== Wr && this.picks.takeAnswer(Wr, rr[2]);
          const or = this.getView();
          if (null !== Wr && !or.open) return;
          this.picks.confirm(rr[2]);
          const mr = this.picks.getLatest(),
            xr = !or.open;
          this.show({
            open: !0,
            explosives: rr[1],
            picked: mr,
            selected: xr ? mr : or.selected,
            level: rr[3],
            line: xr ? "demolitionDepotIntro" : or.line
          })
        } else "closeDepot" !== rr[0] && "hide" !== rr[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var KW = or(1644),
      LW = or(1733),
      lW = or(37416),
      QW = or(5636),
      FW = or(2286),
      aW = or(6268);

    function CW(rr) {
      var Wr;
      let {
        item: or,
        className: mr
      } = rr;
      return (0, Lr.jsx)(FW.d, {
        className: mr,
        text: null !== (Wr = (0, lW.displayNameOf)((0, QW.e)(or))) && void 0 !== Wr ? Wr : or
      })
    }

    function AW(rr) {
      let {
        item: Wr
      } = rr;
      return (0, Lr.jsx)(Ur.b, {
        itemName: Wr,
        amount: 0
      })
    }

    function fW(rr) {
      let {
        open: Wr,
        onDismiss: or,
        title: mr,
        className: xr,
        headerExtra: Vr,
        tabs: Zr,
        status: dr,
        children: Rr
      } = rr;
      const gr = `${xr}Title`;
      return (0, Lr.jsx)(aW.c, {
        show: Wr,
        close: or,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Lr.jsxs)("section", {
          className: Br()("GreenvilleBoard", xr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": gr,
          children: [(0, Lr.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Lr.jsx)("h2", {
              id: gr,
              className: "VisuallyHidden",
              children: mr
            }), Vr, (0, Lr.jsx)(LW.k, {
              onClick: or
            })]
          }), Zr, (0, Lr.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Rr
          }), dr && (0, Lr.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: dr.speaker
            }), dr.line]
          })]
        })
      })
    }

    function wW(rr) {
      let {
        tabs: Wr,
        selected: or,
        onSelect: mr
      } = rr;
      return (0, Lr.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Wr.map((rr => {
          const Wr = rr.id === or;
          return (0, Lr.jsxs)("button", {
            type: "button",
            className: Br()("GreenvilleBoardTab", {
              Selected: Wr
            }),
            "aria-pressed": Wr,
            "data-pad-tab": !0,
            "data-pad-selected": Wr ? "true" : void 0,
            onClick: () => {
              mr(rr.id)
            },
            children: [rr.label, rr.badge]
          }, rr.id)
        }))
      })
    }

    function OW(rr) {
      let {
        className: Wr,
        roomy: or = !1,
        children: mr
      } = rr;
      return (0, Lr.jsx)("div", {
        className: Br()("GreenvilleBoardTiles", Wr, {
          Roomy: or
        }),
        style: or ? {
          "--tile-columns": (Vr = xr.Children.count(mr), Vr <= 3 ? Vr : Math.min(4, Math.ceil(Vr / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: mr
      });
      var Vr
    }

    function kW(rr) {
      let {
        icon: Wr,
        name: or,
        selected: mr,
        locked: xr = !1,
        className: Vr,
        onSelect: Zr,
        children: dr
      } = rr;
      return (0, Lr.jsxs)("button", {
        type: "button",
        className: Br()("GreenvilleBoardTile", Vr, {
          Selected: mr,
          Locked: xr
        }),
        "aria-pressed": mr,
        "data-pad-default-focus": mr || void 0,
        onClick: Zr,
        children: [(0, Lr.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Wr
        }), (0, Lr.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: or
        }), dr]
      })
    }

    function hW(rr) {
      let {
        icon: Wr,
        name: or,
        badges: mr,
        children: xr
      } = rr;
      return (0, Lr.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Lr.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Lr.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Wr
            })
          }), (0, Lr.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Lr.jsx)("h3", {
              children: or
            }), mr && (0, Lr.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: mr
            })]
          })]
        }), xr]
      })
    }

    function cW(rr) {
      let {
        level: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Lr.jsx)(KW.e, {
          name: "lock"
        }), or("greenvilleGame:boardLevelBadge", {
          level: Wr
        })]
      })
    }

    function bW() {
      const {
        t: rr
      } = (0, hr.v)();
      return (0, Lr.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: rr("greenvilleGame:demolitionDepotPicked")
      })
    }

    function GW(rr) {
      let {
        line: Wr,
        picked: or,
        level: mr
      } = rr;
      const xr = Wr[3];
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [or && (0, Lr.jsx)(bW, {}), xr > mr && (0, Lr.jsx)(cW, {
          level: xr
        })]
      })
    }

    function tW(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = Wr.selected, Vr = Wr.explosives[xr], [Zr, dr, Rr, gr, Xr] = Vr, nr = xr === Wr.picked, Sr = gr > Wr.level;
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(AW, {
          item: Zr
        }),
        name: mr(`greenvilleGame:${dr}`),
        badges: Sr && (0, Lr.jsx)(cW, {
          level: gr
        }),
        children: [(0, Lr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: mr(`greenvilleGame:${Rr}`)
        }), (0, Lr.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: mr("greenvilleGame:demolitionDepotMaxLive", {
            count: Xr
          })
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [nr && (0, Lr.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: mr("greenvilleGame:demolitionDepotPicked")
          }), !nr && (0, Lr.jsx)(LW.e, {
            disabled: Sr,
            onClick: () => {
              or.OE(xr)
            },
            children: mr("greenvilleGame:demolitionDepotLoad")
          }), Sr && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: mr("greenvilleGame:demolitionDepotLocked", {
              level: gr
            })
          })]
        })]
      })
    }

    function eW(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Dr.i)(zW, Wr.getView()),
        {
          t: mr
        } = (0, hr.v)();
      return 0 === or.explosives.length ? null : (0, Lr.jsxs)(fW, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Lr.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: mr("greenvilleGame:demolitionDepotLevel", {
            level: or.level
          })
        }),
        status: {
          speaker: mr("greenvilleGame:demolitionGrubnikName"),
          line: mr(`greenvilleGame:${or.line}`)
        },
        children: [(0, Lr.jsx)(OW, {
          roomy: !0,
          children: or.explosives.map(((rr, xr) => {
            const [Vr, Zr, dr, Rr, gr] = rr;
            return (0, Lr.jsxs)(kW, {
              icon: (0, Lr.jsx)(AW, {
                item: Vr
              }),
              name: mr(`greenvilleGame:${Zr}`),
              selected: xr === or.selected,
              locked: Rr > or.level,
              className: Br()("GreenvilleDepotCrate", {
                Picked: xr === or.picked
              }),
              onSelect: () => {
                Wr.select(xr)
              },
              children: [(0, Lr.jsx)(GW, {
                line: rr,
                picked: xr === or.picked,
                level: or.level
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: mr("greenvilleGame:demolitionDepotMaxLive", {
                  count: gr
                })
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: mr(`greenvilleGame:${dr}`)
              })]
            }, Vr)
          }))
        }), (0, Lr.jsx)(tW, {
          view: or,
          controller: Wr
        })]
      })
    }
    const IW = "greenvilleGarageView",
      vW = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class MW extends UW {
      constructor(rr, Wr, or) {
        super(vW, rr, Wr), this.picks = void 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.OE = rr => {
          rr !== this.picks.getLastPending() && (this.picks.push(rr), this.set({
            ...this.getView(),
            out: rr,
            awaiting: !this.picks.Mn(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Mn()
          })
        }, this.picks = new NW(null, or, this.onAnswersTimedOut)
      }
      Tn(rr) {
        if ("open" === rr[0]) {
          var Wr;
          const or = rr[3];
          null !== or && this.picks.takeAnswer(or, rr[2]);
          const mr = this.getView();
          if (null !== or && !mr.open) return;
          this.picks.confirm(rr[2]);
          const xr = rr[1],
            Vr = this.picks.getLatest(),
            Zr = !mr.open;
          this.show({
            open: !0,
            cars: xr,
            out: Vr,
            awaiting: !this.picks.Mn(),
            selected: Zr ? null !== (Wr = null !== Vr && void 0 !== Vr ? Vr : xr[0]) && void 0 !== Wr ? Wr : null : mr.selected,
            line: Zr ? "dealershipGarageIntro" : mr.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function JW() {
      const {
        t: rr
      } = (0, hr.v)();
      return (0, Lr.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: rr("greenvilleGame:dealershipGarageOut")
      })
    }

    function qW(rr) {
      let {
        car: Wr,
        out: or,
        awaiting: mr,
        controller: xr
      } = rr;
      const {
        t: Vr
      } = (0, hr.v)();
      return (0, Lr.jsx)(hW, {
        icon: (0, Lr.jsx)(AW, {
          item: Wr
        }),
        name: (0, Lr.jsx)(CW, {
          item: Wr
        }),
        children: (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [or && (0, Lr.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Vr("greenvilleGame:dealershipGarageOut")
          }), (0, Lr.jsx)(LW.e, {
            disabled: or && mr,
            onClick: () => {
              xr.OE(Wr)
            },
            children: Vr(or ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function HW(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Dr.i)(IW, Wr.getView()),
        {
          t: mr
        } = (0, hr.v)(),
        xr = 0 === or.cars.length;
      return (0, Lr.jsxs)(fW, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: mr("greenvilleGame:dealershipDelName"),
          line: mr(xr ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${or.line}`)
        },
        children: [!xr && (0, Lr.jsx)(OW, {
          roomy: !0,
          children: or.cars.map((rr => {
            const mr = rr === or.out;
            return (0, Lr.jsx)(kW, {
              icon: (0, Lr.jsx)(AW, {
                item: rr
              }),
              name: (0, Lr.jsx)(CW, {
                item: rr
              }),
              selected: rr === or.selected,
              className: Br()("GreenvilleGarageBay", {
                Out: mr
              }),
              onSelect: () => {
                Wr.select(rr)
              },
              children: mr && (0, Lr.jsx)(JW, {})
            }, rr)
          }))
        }), null !== or.selected && (0, Lr.jsx)(qW, {
          car: or.selected,
          out: or.selected === or.out,
          awaiting: or.awaiting,
          controller: Wr
        })]
      })
    }
    const uW = {
        kind: "intro"
      },
      TW = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: uW
      };

    function YW(rr) {
      let [Wr, or, mr, xr, Vr, Zr] = rr;
      return {
        slot: Wr,
        titleKey: or,
        items: mr,
        exp: xr,
        gold: Vr,
        En: Zr,
        ready: mr.every((rr => {
          let [, Wr, or] = rr;
          return or >= Wr
        }))
      }
    }

    function sW(rr, Wr) {
      return "sell" === Wr.action ? function(rr, Wr) {
        const or = rr.sellLines.map((rr => {
          const [or, , mr] = rr;
          return null !== Wr && Wr !== or ? rr : [or, 0, mr]
        }));
        return {
          ...rr,
          sellLines: or
        }
      }(rr, Wr.item) : "accept" === Wr.action ? function(rr, Wr) {
        var or;
        const mr = rr.orders[Wr];
        return {
          ...rr,
          tracked: null !== (or = rr.tracked) && void 0 !== or ? or : Wr,
          orders: rr.orders.map((rr => rr === mr ? {
            ...rr,
            En: !0
          } : rr)),
          sellLines: rr.sellLines.map((rr => {
            const [Wr, or, xr] = rr, Vr = mr.items.find((rr => {
              let [or] = rr;
              return or === Wr
            }));
            return void 0 === Vr ? rr : [Wr, Math.max(0, or - Vr[1]), xr]
          }))
        }
      }(rr, Wr.slot) : "track" === Wr.action ? {
        ...rr,
        tracked: Wr.slot
      } : {
        ...rr,
        delivering: [...rr.delivering, Wr.slot]
      }
    }
    const yW = "greenvilleLumberMillView",
      iW = "greenvilleLumberTrackerView";
    class PW extends UW {
      constructor(rr, Wr, or, mr) {
        super(TW, rr, or), this.publishTracker = Wr, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = uW, this.selectTab = rr => {
          this.tab = rr, this.set({
            ...this.getView(),
            tab: rr
          })
        }, this.selectOrder = rr => {
          this.selectedSlot = rr, this.set({
            ...this.getView(),
            selectedSlot: rr
          })
        }, this.selectWood = rr => {
          this.selectedWood = rr, this.set({
            ...this.getView(),
            selectedWood: rr
          })
        }, this.accept = rr => {
          this.findOrder(rr).En || this.queue({
            action: "accept",
            slot: rr
          })
        }, this.track = rr => {
          this.getView().tracked !== rr && this.findOrder(rr).En && this.queue({
            action: "track",
            slot: rr
          })
        }, this.deliver = rr => {
          const Wr = this.findOrder(rr);
          Wr.En && Wr.ready && !this.getView().delivering.includes(rr) && this.queue({
            action: "deliver",
            slot: rr
          })
        }, this.sell = rr => {
          this.getView().sellLines.some((Wr => {
            let [or, mr] = Wr;
            return mr > 0 && (null === rr || rr === or)
          })) && this.queue({
            action: "sell",
            item: rr
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new BW(((rr, Wr) => {
          mr(function(rr, Wr) {
            return "sell" === rr.action ? {
              lumberAction: "sell",
              lumberSellItem: rr.item,
              greenvilleLumberRequestId: Wr
            } : {
              lumberAction: rr.action,
              lumberSlot: rr.slot,
              greenvilleLumberRequestId: Wr
            }
          }(rr, Wr))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Tn(rr) {
        if ("open" === rr[0]) {
          const or = rr[5],
            mr = null === or ? null : this.commands.takeAnswer(or),
            xr = !this.getView().open;
          if (null !== or && xr) return;
          if (xr) this.onReopened(rr);
          else if (null !== mr) {
            var Wr;
            this.line = null !== (Wr = function(rr, Wr, or) {
              if ("deliver" === rr.action) {
                const [, mr] = Wr[1][rr.slot];
                return or[1][rr.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: mr
                }
              }
              if ("sell" !== rr.action) return null;
              let mr = 0;
              return Wr[3].forEach(((Wr, xr) => {
                let [Vr, Zr] = Wr;
                null !== rr.item && rr.item !== Vr || (mr += Math.max(0, Zr - or[3][xr][1]))
              })), mr > 0 ? {
                kind: "bought",
                count: mr
              } : null
            }(mr, this.board, rr)) && void 0 !== Wr ? Wr : this.line
          }
          this.board = rr, this.show(this.getBoardView())
        } else "close" === rr[0] ? this.close() : (this.tracker = null === rr[1] ? null : YW(rr[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(rr) {
        return this.getView().orders.find((Wr => Wr.slot === rr))
      }
      onReopened(rr) {
        let [, Wr, , or] = rr;
        const mr = Wr.map(YW).find((rr => rr.En && rr.ready)),
          xr = or.findIndex((rr => {
            let [, Wr] = rr;
            return Wr > 0
          }));
        void 0 === mr && -1 !== xr || (this.tab = "orders"), void 0 !== mr && (this.selectedSlot = mr.slot), -1 === xr || this.selectedWood < or.length && or[this.selectedWood][1] > 0 || (this.selectedWood = xr), this.line = uW
      }
      getBoardView() {
        const [, rr, Wr, or, mr] = this.board;
        let xr = {
          open: !0,
          orders: rr.map(YW),
          tracked: Wr,
          sellLines: or,
          level: mr,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Vr of this.commands.getPending()) xr = sW(xr, Vr);
        return xr
      }
      queue(rr) {
        this.commands.push(rr), this.set(this.getBoardView())
      }
    }
    var jW = or(1618),
      ro = or(2376);

    function Wo(rr) {
      let {
        amount: Wr,
        fullAmount: or = Wr,
        item: mr = xW,
        held: xr,
        inTile: Vr = !1,
        iconRef: Zr
      } = rr;
      return (0, Lr.jsx)(jW.e, {
        delayShow: 200,
        hoverOnly: Vr,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Lr.jsx)(oo, {
          item: mr,
          amount: Wr,
          held: xr
        }),
        children: (0, Lr.jsxs)("span", {
          className: Br()("GreenvilleBoardChip", {
            Short: void 0 !== xr && xr < Wr
          }),
          children: [(0, Lr.jsx)("span", {
            ref: Zr,
            className: "GreenvilleBoardChipIcon",
            children: (0, Lr.jsx)(AW, {
              item: mr
            })
          }), or > Wr && (0, Lr.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: or.toLocaleString()
          }), Wr.toLocaleString()]
        })
      })
    }

    function oo(rr) {
      let {
        item: Wr,
        amount: or,
        held: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), Vr = (0, ro.h)("itemInfo", (rr => rr[Wr]));
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Lr.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Lr.jsx)(AW, {
              item: Wr
            })
          }), (0, Lr.jsx)(CW, {
            item: Wr,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Vr || void 0 === Vr ? void 0 : Vr.description) && (0, Lr.jsx)(FW.d, {
          text: Vr.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== mr && (0, Lr.jsxs)("div", {
          className: Br()("GreenvilleChipTooltipHeld", {
            Short: mr < or
          }),
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: xr("greenvilleGame:boardYouHave")
          }), (0, Lr.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: mr.toLocaleString()
            }), ` / ${or.toLocaleString()}`]
          }), (0, Lr.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Lr.jsx)("span", {
              style: {
                width: (or > 0 ? 100 * Math.min(1, mr / or) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function mo(rr) {
      let {
        children: Wr
      } = rr;
      const or = (0, xr.useRef)(null);
      (0, oW.f)(mW, or);
      const mr = (0, oW.j)(mW, VW());
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Wr, (0, Lr.jsx)(Wo, {
          amount: mr,
          iconRef: or
        })]
      })
    }

    function xo(rr, Wr, or) {
      const mr = (0, xr.useRef)({
          slot: rr,
          En: Wr
        }),
        Vr = (0, xr.useRef)(-1 / 0);
      return (0, xr.useLayoutEffect)((() => {
        mr.current.slot === rr && mr.current.En && !Wr && (Vr.current = performance.now()), mr.current = {
          slot: rr,
          En: Wr
        }
      }), [rr, Wr]), () => {
        performance.now() - Vr.current >= 500 && or(rr)
      }
    }
    const Vo = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Zo(rr, Wr) {
      return rr.En ? rr.ready ? "Ready" : rr.slot === Wr ? "Tracking" : "Accepted" : "New"
    }

    function Ro(rr) {
      let {
        state: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsx)("span", {
        className: Br()("GreenvilleBoardBadge GreenvilleLumberState", Wr, {
          Muted: "Accepted" === Wr
        }),
        children: or(`greenvilleGame:${Vo[Wr]}`)
      })
    }

    function go(rr) {
      let {
        order: Wr
      } = rr;
      return (0, Lr.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Wr.items.map((rr => {
          let [Wr, or, mr] = rr;
          const xr = mr >= or;
          return (0, Lr.jsxs)("span", {
            className: Br()("GreenvilleLumberNeed", {
              Met: xr
            }),
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Lr.jsx)(AW, {
                item: Wr
              })
            }), (0, Lr.jsx)(CW, {
              item: Wr,
              className: "GreenvilleLumberNeedName"
            }), (0, Lr.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(mr, or).toLocaleString(), "/", or.toLocaleString()]
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: xr && "\u2713"
            })]
          }, Wr)
        }))
      })
    }

    function Xo(rr) {
      let {
        order: Wr,
        inTile: or = !1
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Lr.jsx)(Wo, {
          amount: Wr.gold,
          inTile: or
        }), (0, Lr.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: mr("greenvilleGame:boardExpGain", {
            exp: Wr.exp
          })
        })]
      })
    }

    function no(rr) {
      let {
        view: Wr,
        order: or,
        controller: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), {
        slot: Vr,
        items: Zr,
        En: dr,
        ready: Rr
      } = or, gr = xo(Vr, dr, mr.accept), Xr = Zr.reduce(((rr, Wr) => {
        let [, or, mr] = Wr;
        return rr + Math.max(0, or - mr)
      }), 0);
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!dr && (0, Lr.jsx)(LW.e, {
          onClick: gr,
          children: xr("greenvilleGame:lumberBoardAccept")
        }), dr && (0, Lr.jsx)(LW.n, {
          disabled: !Rr,
          loading: Wr.delivering.includes(Vr),
          onClick: () => {
            mr.deliver(Vr)
          },
          children: xr("greenvilleGame:lumberBoardDeliver")
        }), dr && !Rr && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: xr("greenvilleGame:lumberBoardDeliverMissing", {
            count: Xr
          })
        }), dr && Vr !== Wr.tracked && (0, Lr.jsx)(LW.cb, {
          onClick: () => {
            mr.track(Vr)
          },
          children: xr("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function So(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = Wr.orders[Wr.selectedSlot], Vr = Zo(xr, Wr.tracked), Zr = xr.En && xr.slot === Wr.tracked;
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(AW, {
          item: xr.items[0][0]
        }),
        name: mr(`greenvilleGame:${xr.titleKey}`),
        badges: (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)(Ro, {
            state: Vr
          }), Zr && "Ready" === Vr && (0, Lr.jsx)(Ro, {
            state: "Tracking"
          })]
        }),
        children: [(0, Lr.jsx)(go, {
          order: xr
        }), (0, Lr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:lumberBoardReward")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(Xo, {
                order: xr
              })
            })]
          })
        }), (0, Lr.jsx)(no, {
          view: Wr,
          order: xr,
          controller: or
        })]
      })
    }

    function Eo(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)(OW, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Wr.orders.map((rr => {
            const xr = Zo(rr, Wr.tracked);
            return (0, Lr.jsxs)(kW, {
              icon: (0, Lr.jsx)(AW, {
                item: rr.items[0][0]
              }),
              name: mr(`greenvilleGame:${rr.titleKey}`),
              selected: rr.slot === Wr.selectedSlot,
              className: Br()("GreenvilleLumberTicket", xr),
              onSelect: () => {
                or.selectOrder(rr.slot)
              },
              children: [(0, Lr.jsx)(Ro, {
                state: xr
              }), (0, Lr.jsx)(go, {
                order: rr
              }), (0, Lr.jsx)(Xo, {
                order: rr,
                inTile: !0
              })]
            }, rr.slot)
          }))
        }), (0, Lr.jsx)(So, {
          view: Wr,
          controller: or
        })]
      })
    }

    function Bo(rr) {
      let {
        item: Wr
      } = rr;
      return (0, Lr.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Lr.jsx)(AW, {
          item: Wr
        })
      })
    }

    function No(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), [xr, Vr, Zr] = Wr.sellLines[Wr.selectedWood], dr = function(rr, Wr) {
        let or = 0,
          mr = 0;
        for (const xr of rr.orders)
          if (xr.En)
            for (const [rr, Vr, Zr] of xr.items) rr === Wr && (or += Vr, mr = Zr);
        return Math.min(or, mr)
      }(Wr, xr), Rr = Wr.sellLines.some((rr => {
        let [, Wr] = rr;
        return Wr > 0
      }));
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(Bo, {
          item: xr
        }),
        name: (0, Lr.jsx)(CW, {
          item: xr
        }),
        badges: Vr > 0 && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: mr("greenvilleGame:lumberBoardSellHeld", {
            count: Vr
          })
        }),
        children: [(0, Lr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:boardYouHave")
            }), (0, Lr.jsx)("dd", {
              children: (dr + Vr).toLocaleString()
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:lumberBoardSellKept")
            }), (0, Lr.jsx)("dd", {
              children: dr.toLocaleString()
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:lumberBoardSellSpare")
            }), (0, Lr.jsx)("dd", {
              className: Br()("GreenvilleLumberSpare", {
                None: 0 === Vr
              }),
              children: Vr.toLocaleString()
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:lumberBoardSellEach")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(Wo, {
                amount: Zr
              })
            })]
          })]
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Lr.jsxs)(LW.n, {
            disabled: 0 === Vr,
            onClick: () => {
              or.sell(xr)
            },
            children: [Vr > 0 && mr("greenvilleGame:lumberBoardSell", {
              count: Vr
            }), 0 === Vr && mr(dr > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Lr.jsx)(LW.e, {
            disabled: !Rr,
            onClick: () => {
              or.sell(null)
            },
            children: mr("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Uo(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)(OW, {
          className: "GreenvilleLumberWoodPile",
          children: Wr.sellLines.map(((rr, xr) => {
            let [Vr, Zr, dr] = rr;
            return (0, Lr.jsxs)(kW, {
              icon: (0, Lr.jsx)(Bo, {
                item: Vr
              }),
              name: (0, Lr.jsx)(CW, {
                item: Vr
              }),
              selected: xr === Wr.selectedWood,
              className: Br()("GreenvilleLumberWood", {
                Spare: Zr > 0
              }),
              onSelect: () => {
                or.selectWood(xr)
              },
              children: [Zr > 0 && (0, Lr.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: mr("greenvilleGame:lumberBoardSellHeld", {
                  count: Zr
                })
              }), (0, Lr.jsx)(Wo, {
                amount: dr,
                inTile: !0
              })]
            }, Vr)
          }))
        }), (0, Lr.jsx)(No, {
          view: Wr,
          controller: or
        })]
      })
    }

    function zo(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Dr.i)(yW, Wr.getView()),
        {
          t: mr
        } = (0, hr.v)(),
        xr = function(rr) {
          const {
            t: Wr
          } = (0, hr.v)();
          return "delivered" === rr.kind ? Wr("greenvilleGame:lumberTimbertoothThanks", {
            order: Wr(`greenvilleGame:${rr.titleKey}`)
          }) : "bought" === rr.kind ? Wr("greenvilleGame:lumberTimbertoothBought", {
            count: rr.count
          }) : Wr("greenvilleGame:lumberBoardIntro")
        }(or.line);
      if (0 === or.orders.length) return null;
      const Vr = or.orders.filter((rr => rr.En && rr.ready)).length,
        Zr = or.sellLines.reduce(((rr, Wr) => {
          let [, or] = Wr;
          return rr + or
        }), 0);
      return (0, Lr.jsxs)(fW, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Lr.jsx)(mo, {
          children: (0, Lr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: mr("greenvilleGame:lumberBoardLevel", {
              level: or.level
            })
          })
        }),
        tabs: (0, Lr.jsx)(wW, {
          tabs: [{
            id: "orders",
            label: mr("greenvilleGame:lumberBoardOrders"),
            badge: Vr > 0 && (0, Lr.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: mr("greenvilleGame:lumberBoardReadyCount", {
                count: Vr
              })
            })
          }, {
            id: "sell",
            label: mr("greenvilleGame:lumberBoardSellHeading"),
            badge: Zr > 0 && (0, Lr.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: mr("greenvilleGame:lumberBoardSellHeld", {
                count: Zr
              })
            })
          }],
          selected: or.tab,
          onSelect: Wr.selectTab
        }),
        status: {
          speaker: mr("greenvilleGame:lumberTimbertoothName"),
          line: xr
        },
        children: ["orders" === or.tab && (0, Lr.jsx)(Eo, {
          view: or,
          controller: Wr
        }), "sell" === or.tab && (0, Lr.jsx)(Uo, {
          view: or,
          controller: Wr
        })]
      })
    }

    function Do(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(iW, null);
      const {
        t: or
      } = (0, hr.v)(), mr = Wr.getTracker();
      return null === mr ? null : (0, Lr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Lr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: or(`greenvilleGame:${mr.titleKey}`)
        }), (0, Lr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: mr.items.map((rr => {
            let [Wr, or, mr] = rr;
            return (0, Lr.jsxs)("li", {
              className: Br()("GreenvilleTrackerRow", {
                Done: mr >= or
              }),
              children: [(0, Lr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Lr.jsx)(Ur.b, {
                  itemName: Wr,
                  amount: 0
                })
              }), (0, Lr.jsx)(CW, {
                item: Wr,
                className: "GreenvilleTrackerLabel"
              }), (0, Lr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(mr, or), "/", or]
              })]
            }, Wr)
          }))
        }), mr.ready && (0, Lr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: or("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const po = "greenvilleOreBuyerView",
      Ko = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Lo extends UW {
      constructor(rr, Wr, or) {
        super(Ko, rr, Wr), this.sales = void 0, this.serverLines = [], this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.sell = rr => {
          this.getView().lines.some((Wr => {
            let [or, , , mr] = Wr;
            return mr > 0 && (null === rr || rr === or)
          })) && (this.sales.push(rr), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const rr = this.getView();
          rr.open && this.set({
            ...rr,
            lines: this.getLines()
          })
        }, this.sales = new BW(or, this.onAnswersTimedOut)
      }
      Tn(rr) {
        if ("close" !== rr[0]) {
          const [, Wr, or] = rr, mr = "open" === rr[0] ? rr[3] : null;
          null !== mr && this.sales.takeAnswer(mr);
          const xr = this.getView();
          if ((null !== mr || "refresh" === rr[0]) && !xr.open) return;
          this.serverLines = Wr;
          const Vr = Wr.findIndex((rr => rr[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: xr.open ? xr.selected : Math.max(0, Vr),
            level: or
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const rr = this.sales.getPending();
        return this.serverLines.map((Wr => {
          const [or, mr, xr, , Vr] = Wr;
          return rr.some((rr => null === rr || rr === or)) ? [or, mr, xr, 0, Vr] : Wr
        }))
      }
    }

    function Qo(rr) {
      let {
        line: Wr,
        level: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), [, , xr, Vr, Zr] = Wr;
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [Vr > 0 && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: mr("greenvilleGame:oreBuyerHeld", {
            count: Vr
          })
        }), xr > or && (0, Lr.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Lr.jsx)(KW.e, {
            name: "lock"
          }), mr("greenvilleGame:boardLevelBadge", {
            level: xr
          })]
        }), xr <= or && Zr && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: mr("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Fo(rr) {
      let {
        line: Wr
      } = rr;
      return (0, Lr.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Lr.jsx)(AW, {
          item: Wr[0]
        })
      })
    }

    function ao(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = Wr.lines[Wr.selected], [Vr, Zr, dr, Rr, gr] = xr, Xr = dr > Wr.level, nr = Wr.lines.some((rr => rr[3] > 0));
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(Fo, {
          line: xr
        }),
        name: (0, Lr.jsx)(CW, {
          item: Vr
        }),
        badges: (0, Lr.jsx)(Qo, {
          line: xr,
          level: Wr.level
        }),
        children: [(0, Lr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:boardYouHave")
            }), (0, Lr.jsx)("dd", {
              className: Br()("GreenvilleOreHeld", {
                None: 0 === Rr
              }),
              children: Rr.toLocaleString()
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:oreBuyerPriceEach")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(Wo, {
                amount: Zr
              })
            })]
          })]
        }), gr && (0, Lr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: mr("greenvilleGame:oreBuyerLegendary")
        }), Xr && (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: mr("greenvilleGame:oreBuyerLocked", {
              level: dr
            })
          }), (0, Lr.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: mr("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Lr.jsxs)(LW.n, {
            disabled: 0 === Rr,
            onClick: () => {
              or.sell(Vr)
            },
            children: [Rr > 0 && mr("greenvilleGame:oreBuyerSell", {
              count: Rr
            }), 0 === Rr && mr("greenvilleGame:oreBuyerSellNone")]
          }), (0, Lr.jsx)(LW.e, {
            disabled: !nr,
            onClick: () => {
              or.sell(null)
            },
            children: mr("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Co(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Dr.i)(po, Wr.getView()),
        {
          t: mr
        } = (0, hr.v)();
      return 0 === or.lines.length ? null : (0, Lr.jsxs)(fW, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Lr.jsx)(mo, {
          children: (0, Lr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: mr("greenvilleGame:oreBuyerLevel", {
              level: or.level
            })
          })
        }),
        status: {
          speaker: mr("greenvilleGame:oreBuyerName"),
          line: mr("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Lr.jsx)(OW, {
          roomy: !0,
          children: or.lines.map(((rr, mr) => {
            const [xr, Vr, Zr, dr, Rr] = rr;
            return (0, Lr.jsxs)(kW, {
              icon: (0, Lr.jsx)(Fo, {
                line: rr
              }),
              name: (0, Lr.jsx)(CW, {
                item: xr
              }),
              selected: mr === or.selected,
              locked: Zr > or.level && 0 === dr,
              className: Br()("GreenvilleOreTile", {
                Legendary: Rr
              }),
              onSelect: () => {
                Wr.select(mr)
              },
              children: [(0, Lr.jsx)(Qo, {
                line: rr,
                level: or.level
              }), (0, Lr.jsx)(Wo, {
                amount: Vr,
                inTile: !0
              })]
            }, xr)
          }))
        }), (0, Lr.jsx)(ao, {
          view: or,
          controller: Wr
        })]
      })
    }
    const Ao = {
      kind: "greet"
    };

    function fo(rr) {
      return rr.every((rr => {
        let [, , Wr, or] = rr;
        return or >= Wr
      }))
    }

    function wo(rr) {
      let [Wr, or, mr, xr, Vr, Zr] = rr;
      return {
        slot: Wr,
        nameKey: or,
        needs: mr,
        exp: xr,
        gold: Vr,
        En: Zr,
        ready: fo(mr)
      }
    }

    function Oo(rr, Wr) {
      let [, , or, mr] = rr;
      return Wr ? or : or - mr
    }

    function ko(rr, Wr) {
      let [or, mr] = rr;
      return or === Wr.item && null !== mr === Wr.golden
    }

    function ho(rr, Wr) {
      return (Wr.golden ? rr.goldenLines : rr.sellLines).find((rr => ko(rr, Wr)))
    }

    function co(rr, Wr) {
      return "sell" === Wr.action ? to(function(rr, Wr, or) {
        const mr = rr => {
          if (null !== Wr && !ko(rr, Wr)) return rr;
          const [mr, xr, Vr, Zr, dr] = rr;
          return [mr, xr, Vr - Oo(rr, or), or ? 0 : Zr, dr]
        };
        return {
          ...rr,
          sellLines: rr.sellLines.map(mr),
          goldenLines: bo(rr.goldenLines.map(mr))
        }
      }(rr, Wr.kind, Wr.all)) : "accept" === Wr.action ? function(rr, Wr) {
        var or;
        const {
          needs: mr
        } = rr.orders[Wr], xr = rr => {
          const [Wr, or, xr, Vr, Zr] = rr, dr = Go(mr, rr);
          return dr ? [Wr, or, xr, Math.min(xr, Vr + dr[2]), Zr] : rr
        };
        return {
          ...rr,
          tracked: null !== (or = rr.tracked) && void 0 !== or ? or : Wr,
          orders: rr.orders.map((rr => rr.slot === Wr ? {
            ...rr,
            En: !0
          } : rr)),
          sellLines: rr.sellLines.map(xr),
          goldenLines: rr.goldenLines.map(xr)
        }
      }(rr, Wr.slot) : "track" === Wr.action ? {
        ...rr,
        tracked: Wr.slot
      } : to(function(rr, Wr) {
        const {
          needs: or
        } = rr.orders[Wr], mr = rr => {
          const [Wr, mr, xr, Vr, Zr] = rr, dr = Go(or, rr);
          return dr ? [Wr, mr, xr - dr[2], Vr - dr[2], Zr] : rr
        };
        return {
          ...rr,
          sellLines: rr.sellLines.map(mr),
          goldenLines: bo(rr.goldenLines.map(mr)),
          delivering: [...rr.delivering, Wr]
        }
      }(rr, Wr.slot))
    }

    function bo(rr) {
      return rr.filter((rr => {
        let [, , Wr] = rr;
        return Wr > 0
      }))
    }

    function Go(rr, Wr) {
      let [or, mr] = Wr;
      return rr.find((rr => {
        let [Wr, xr] = rr;
        return Wr === or && xr === mr
      }))
    }

    function to(rr) {
      const Wr = (Wr, or) => {
          const mr = (null === or ? rr.sellLines : rr.goldenLines).find((rr => {
            let [or] = rr;
            return or === Wr
          }));
          return mr ? mr[2] : 0
        },
        or = rr.orders.map((or => {
          if (rr.delivering.includes(or.slot)) return or;
          const mr = or.needs.map((rr => {
            let [or, mr, xr] = rr;
            return [or, mr, xr, Wr(or, mr)]
          }));
          return {
            ...or,
            needs: mr,
            ready: fo(mr)
          }
        }));
      return {
        ...rr,
        orders: or
      }
    }

    function eo(rr) {
      let [, , , Wr, or] = rr;
      return [...Wr, ...or].reduce(((rr, Wr) => {
        let [, , or] = Wr;
        return rr + or
      }), 0)
    }
    const Io = "greenvilleFarmBoardView",
      vo = "greenvilleFarmTrackerView",
      Mo = {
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
        line: Ao
      };
    class Jo extends UW {
      constructor(rr, Wr, or, mr) {
        super(Mo, rr, or), this.publishTracker = Wr, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Ao, this.selectTab = rr => {
          this.tab = rr, this.set(this.getBoardView())
        }, this.selectOrder = rr => {
          this.selectedOrder = rr, this.set(this.getBoardView())
        }, this.selectProduce = rr => {
          this.selectedProduce = rr, this.set(this.getBoardView())
        }, this.accept = rr => {
          this.getView().orders[rr].En || this.queue({
            action: "accept",
            slot: rr
          })
        }, this.track = rr => {
          const Wr = this.getView();
          Wr.tracked !== rr && Wr.orders[rr].En && this.queue({
            action: "track",
            slot: rr
          })
        }, this.deliver = rr => {
          const Wr = this.getView(),
            or = Wr.orders[rr];
          or.En && or.ready && !Wr.delivering.includes(rr) && this.queue({
            action: "deliver",
            slot: rr
          })
        }, this.sell = (rr, Wr) => {
          this.queueSale({
            item: rr,
            golden: Wr
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new BW(((rr, Wr) => {
          mr(function(rr, Wr) {
            return "sell" !== rr.action ? {
              farmAction: rr.action,
              farmSlot: rr.slot,
              greenvilleFarmRequestId: Wr
            } : rr.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Wr
            } : null === rr.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Wr
            } : {
              farmAction: rr.kind.golden ? "sellGolden" : "sell",
              farmSellItem: rr.kind.item,
              greenvilleFarmRequestId: Wr
            }
          }(rr, Wr))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Tn(rr) {
        if ("open" === rr[0]) {
          const or = rr[7],
            mr = null === or ? null : this.commands.takeAnswer(or),
            xr = !this.getView().open;
          if (null !== or && xr) return;
          const Vr = this.board;
          if (this.board = rr, xr) this.onReopened();
          else if (null !== mr) {
            var Wr;
            this.line = null !== (Wr = function(rr, Wr, or) {
              const mr = or[6] - Wr[6];
              if (mr <= 0) return null;
              if ("deliver" === rr.action) return {
                kind: "delivered",
                nameKey: Wr[1][rr.slot][1],
                gold: mr
              };
              const xr = eo(Wr) - eo(or);
              return "sell" === rr.action && xr > 0 ? {
                kind: "sold",
                count: xr,
                gold: mr
              } : null
            }(mr, Vr, rr)) && void 0 !== Wr ? Wr : this.line
          }
          this.show(this.settleView())
        } else "close" === rr[0] ? this.close() : (this.tracker = null === rr[1] ? null : wo(rr[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Ao;
        const rr = this.toView(this.board).orders.find((rr => rr.En && rr.ready));
        rr && (this.tab = "orders", this.selectedOrder = rr.slot)
      }
      queueSale(rr, Wr) {
        const {
          sellLines: or,
          goldenLines: mr
        } = this.getView();
        [...or, ...mr].some((or => Oo(or, Wr) > 0 && (null === rr || ko(or, rr)))) && this.queue({
          action: "sell",
          kind: rr,
          all: Wr
        })
      }
      toView(rr) {
        let [, Wr, or, mr, xr, Vr] = rr;
        return {
          open: !0,
          orders: Wr.map(wo),
          tracked: or,
          sellLines: mr,
          goldenLines: xr,
          level: Vr,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let rr = this.toView(this.board);
        for (const Wr of this.commands.getPending()) rr = co(rr, Wr);
        return {
          ...rr,
          selectedProduce: this.pickProduce(rr)
        }
      }
      settleView() {
        const rr = this.getBoardView();
        return this.commands.Mn() && (this.selectedProduce = rr.selectedProduce), rr
      }
      pickProduce(rr) {
        var Wr, or;
        const mr = this.selectedProduce;
        if (mr && ho(rr, mr)) return mr;
        if (mr) return {
          item: mr.item,
          golden: !1
        };
        const [xr, Vr] = null !== (Wr = null !== (or = rr.goldenLines[0]) && void 0 !== or ? or : rr.sellLines.find((rr => {
          let [, , Wr] = rr;
          return Wr > 0
        }))) && void 0 !== Wr ? Wr : rr.sellLines[0];
        return {
          item: xr,
          golden: null !== Vr
        }
      }
      queue(rr) {
        this.commands.push(rr), this.set(this.getBoardView())
      }
    }
    var qo = or(1749);

    function Ho() {
      const rr = (0, xr.useRef)(null);
      return (0, qo.e)(rr), (0, Lr.jsx)("span", {
        ref: rr,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function uo(rr) {
      let {
        item: Wr,
        golden: or
      } = rr;
      return (0, Lr.jsx)("span", {
        className: Br()("GreenvilleFarmProduce", {
          Golden: or
        }),
        children: (0, Lr.jsx)(AW, {
          item: Wr
        })
      })
    }

    function To(rr) {
      let {
        item: Wr,
        goldenNameKey: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return null !== or ? (0, Lr.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: mr(or)
      }) : (0, Lr.jsx)(CW, {
        item: Wr
      })
    }
    const Yo = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function so(rr, Wr) {
      return rr.En ? rr.ready ? "Ready" : Wr ? "Tracking" : "Accepted" : "New"
    }

    function yo(rr) {
      return rr.needs.some((rr => {
        let [, Wr] = rr;
        return null !== Wr
      }))
    }

    function io(rr) {
      let {
        order: Wr
      } = rr;
      const [or, mr] = Wr.needs[0];
      return (0, Lr.jsx)(uo, {
        item: or,
        golden: null !== mr
      })
    }

    function Po(rr) {
      let {
        state: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsx)("span", {
        className: Br()("GreenvilleBoardBadge GreenvilleFarmState", Wr),
        children: or(Yo[Wr])
      })
    }

    function jo(rr) {
      let {
        needs: Wr
      } = rr;
      return (0, Lr.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Wr.map((rr => {
          let [Wr, or, mr, xr] = rr;
          const Vr = xr >= mr;
          return (0, Lr.jsxs)("span", {
            className: Br()("GreenvilleFarmNeed", {
              Met: Vr,
              Golden: null !== or
            }),
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Lr.jsx)(uo, {
                item: Wr,
                golden: null !== or
              })
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Lr.jsx)(To, {
                item: Wr,
                goldenNameKey: or
              })
            }), (0, Lr.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Vr && "\u2713 ", Math.min(xr, mr), "/", mr]
            })]
          }, `${Wr}|${or}`)
        }))
      })
    }

    function rm(rr) {
      let {
        order: Wr,
        inTile: or = !1
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Lr.jsx)(Wo, {
          amount: Wr.gold,
          inTile: or
        }), (0, Lr.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: mr("greenvilleGame:boardExpGain", {
            exp: Wr.exp
          })
        })]
      })
    }

    function Wm(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = Wr.orders[Wr.selectedOrder], {
        slot: Vr,
        nameKey: Zr,
        needs: dr,
        En: Rr,
        ready: gr
      } = xr, Xr = Vr === Wr.tracked, nr = xo(Vr, Rr, or.accept), Sr = dr.reduce(((rr, Wr) => {
        let [, , or, mr] = Wr;
        return rr + Math.max(0, or - mr)
      }), 0);
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(io, {
          order: xr
        }),
        name: mr(Zr),
        badges: (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)(Po, {
            state: so(xr, Xr)
          }), yo(xr) && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: mr("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Lr.jsx)(jo, {
          needs: dr
        }), (0, Lr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:farmBoardReward")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(rm, {
                order: xr
              })
            })]
          })
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Rr && (0, Lr.jsx)(LW.e, {
            onClick: nr,
            children: mr("greenvilleGame:farmOrderAccept")
          }), Rr && Xr && (0, Lr.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Lr.jsx)(KW.e, {
              name: "crosshairs"
            }), mr("greenvilleGame:farmOrderTracking")]
          }), Rr && !Xr && (0, Lr.jsx)(LW.cb, {
            onClick: () => {
              or.track(Vr)
            },
            children: mr("greenvilleGame:farmOrderTrack")
          }), Rr && (0, Lr.jsx)(LW.n, {
            disabled: !gr,
            loading: Wr.delivering.includes(Vr),
            onClick: () => {
              or.deliver(Vr)
            },
            children: mr("greenvilleGame:farmOrderDeliver")
          }), Rr && !gr && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: mr("greenvilleGame:farmBoardMissing", {
              count: Sr
            })
          })]
        })]
      })
    }

    function om(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)(OW, {
          roomy: !0,
          children: Wr.orders.map((rr => (0, Lr.jsxs)(kW, {
            icon: (0, Lr.jsx)(io, {
              order: rr
            }),
            name: mr(rr.nameKey),
            selected: rr.slot === Wr.selectedOrder,
            className: Br()("GreenvilleFarmBasket", {
              WantsGolden: yo(rr)
            }),
            onSelect: () => {
              or.selectOrder(rr.slot)
            },
            children: [(0, Lr.jsx)(Po, {
              state: so(rr, rr.slot === Wr.tracked)
            }), (0, Lr.jsx)(jo, {
              needs: rr.needs
            }), (0, Lr.jsx)(rm, {
              order: rr,
              inTile: !0
            })]
          }, rr.slot)))
        }), (0, Lr.jsx)(Wm, {
          view: Wr,
          controller: or
        })]
      })
    }

    function mm(rr) {
      let {
        line: Wr,
        selected: or,
        onSelect: mr
      } = rr;
      const [xr, Vr, Zr, , dr] = Wr, Rr = null !== Vr;
      return (0, Lr.jsxs)(kW, {
        icon: (0, Lr.jsx)(uo, {
          item: xr,
          golden: Rr
        }),
        name: (0, Lr.jsx)(To, {
          item: xr,
          goldenNameKey: Vr
        }),
        selected: or,
        className: Br()("GreenvilleFarmCrate", {
          Golden: Rr,
          Empty: 0 === Zr
        }),
        onSelect: mr,
        children: [Rr && (0, Lr.jsx)(Ho, {}), Zr > 0 && (0, Lr.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Zr]
        }), (0, Lr.jsx)(Wo, {
          amount: dr,
          inTile: !0
        })]
      })
    }

    function xm(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = [...Wr.sellLines, ...Wr.goldenLines], Vr = xr.some((rr => Oo(rr, !1) > 0)), Zr = xr.some((rr => Oo(rr, !0) > 0));
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Lr.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: mr("greenvilleGame:farmBoardPrices")
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Lr.jsx)(LW.e, {
            disabled: !Vr,
            onClick: or.sellSpare,
            children: mr("greenvilleGame:farmStallSellSurplus")
          }), (0, Lr.jsx)(LW.T, {
            disabled: !Zr,
            onClick: or.sellAll,
            children: mr("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Vm(rr) {
      let {
        line: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), [xr, Vr, Zr, dr, Rr] = Wr, gr = null !== Vr, Xr = Oo(Wr, !1);
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(uo, {
          item: xr,
          golden: gr
        }),
        name: (0, Lr.jsx)(To, {
          item: xr,
          goldenNameKey: Vr
        }),
        badges: gr && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: mr("greenvilleGame:farmBoardGolden")
        }),
        children: [gr && (0, Lr.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: mr("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Lr.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:boardYouHave")
            }), (0, Lr.jsx)("dd", {
              children: Zr
            })]
          }), dr > 0 && (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:farmBoardKept")
            }), (0, Lr.jsx)("dd", {
              children: dr
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:farmBoardSpare")
            }), (0, Lr.jsx)("dd", {
              children: Xr
            })]
          }), (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: mr("greenvilleGame:farmBoardPriceEach")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(Wo, {
                amount: Rr
              })
            })]
          })]
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Xr > 0 && (0, Lr.jsx)(LW.n, {
            onClick: () => {
              or.sell(xr, gr)
            },
            children: mr("greenvilleGame:farmBoardSell", {
              count: Xr
            })
          }), 0 === Zr && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: mr("greenvilleGame:farmStallNothing")
          }), Zr > 0 && 0 === Xr && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: mr("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Zm(rr) {
      let {
        view: Wr,
        produce: or,
        controller: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), Vr = rr => {
        const [Wr, xr] = rr;
        return (0, Lr.jsx)(mm, {
          line: rr,
          selected: ko(rr, or),
          onSelect: () => {
            mr.selectProduce({
              item: Wr,
              golden: null !== xr
            })
          }
        }, `${Wr}|${null!==xr}`)
      };
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsxs)(OW, {
          children: [(0, Lr.jsx)(xm, {
            view: Wr,
            controller: mr
          }), Wr.goldenLines.length > 0 && (0, Lr.jsxs)(Lr.Fragment, {
            children: [(0, Lr.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: xr("greenvilleGame:farmBoardGoldenCrops")
            }), Wr.goldenLines.map(Vr), (0, Lr.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Wr.sellLines.map(Vr)]
        }), (0, Lr.jsx)(Vm, {
          line: ho(Wr, or),
          controller: mr
        })]
      })
    }

    function dm(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Dr.i)(Io, Wr.getView()),
        {
          t: mr
        } = (0, hr.v)(),
        xr = function(rr) {
          const {
            t: Wr
          } = (0, hr.v)();
          return "delivered" === rr.kind ? Wr("greenvilleGame:tillieDelivered", {
            order: Wr(rr.nameKey),
            gold: rr.gold
          }) : "sold" === rr.kind ? Wr("greenvilleGame:tillieSold", {
            count: rr.count,
            gold: rr.gold
          }) : Wr("greenvilleGame:tillieGreet")
        }(or.line),
        Vr = or.selectedProduce;
      if (null === Vr) return null;
      const Zr = function(rr) {
        return rr.orders.filter((rr => rr.En && rr.ready)).length
      }(or);
      return (0, Lr.jsxs)(fW, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Lr.jsx)(mo, {
          children: (0, Lr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: mr("greenvilleGame:farmBoardLevel", {
              level: or.level
            })
          })
        }),
        tabs: (0, Lr.jsx)(wW, {
          tabs: [{
            id: "orders",
            label: mr("greenvilleGame:farmBoardOrdersTab"),
            badge: Zr > 0 && (0, Lr.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: mr("greenvilleGame:farmBoardReadyCount", {
                count: Zr
              })
            })
          }, {
            id: "stall",
            label: mr("greenvilleGame:farmBoardStallTab")
          }],
          selected: or.tab,
          onSelect: Wr.selectTab
        }),
        status: {
          speaker: mr("greenvilleGame:farmTillieName"),
          line: xr
        },
        children: ["orders" === or.tab && (0, Lr.jsx)(om, {
          view: or,
          controller: Wr
        }), "stall" === or.tab && (0, Lr.jsx)(Zm, {
          view: or,
          produce: Vr,
          controller: Wr
        })]
      })
    }
    var Rm = or(64058);

    function gm(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(vo, null);
      const {
        t: or
      } = (0, hr.v)(), mr = Wr.getTracker();
      return null === mr ? null : (0, Lr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Lr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: or(mr.nameKey)
        }), (0, Lr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: mr.needs.map((rr => {
            let [Wr, mr, xr, Vr] = rr;
            return (0, Lr.jsxs)("li", {
              className: Br()("GreenvilleTrackerRow", {
                Done: Vr >= xr,
                Golden: null !== mr
              }),
              children: [(0, Lr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Lr.jsx)(Ur.b, {
                  itemName: Wr,
                  amount: 0
                })
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === mr ? (0, Rm.f)(or, Wr) : or(mr)
              }), (0, Lr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Vr, xr), "/", xr]
              })]
            }, `${Wr}|${mr}`)
          }))
        }), mr.ready && (0, Lr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: or("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Xm = "greenvillePlaceView",
      nm = "greenvilleMoodView";
    class Sm {
      constructor(rr, Wr) {
        this.publishPlace = rr, this.publishMood = Wr, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Tn(rr) {
        const Wr = performance.now();
        switch (rr[0]) {
          case "hudMood": {
            const [, or, mr, xr, Vr, Zr, dr] = rr;
            return this.mood = {
              energy: or,
              earningsPercent: mr,
              breakEvenEnergy: xr,
              restedEndsAt: Vr > 0 ? Wr + Vr : 0,
              adBoosted: Zr,
              luckPercent: dr
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Wr, or, mr] = rr;
            this.place = {
              kind: Wr,
              place: or,
              levels: mr
            };
            break
          }
          case "hudJob": {
            const [Wr, or, mr, xr, Vr, Zr, dr, Rr, gr] = rr;
            this.place = {
              kind: Wr,
              place: or,
              job: mr,
              level: xr,
              expInto: Vr,
              expNeeded: Zr,
              status: null === dr ? null : Em(dr),
              next: null === Rr ? null : {
                item: Rr[0],
                nameKey: Rr[1],
                level: Rr[2]
              },
              stats: gr.map((rr => {
                let [Wr, or, mr, xr] = rr;
                return {
                  stat: Wr,
                  value: or,
                  max: mr,
                  boosted: xr
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [or, mr, xr, Vr, Zr, dr, Rr, gr, Xr] = rr;
            this.place = {
              kind: or,
              houseName: mr,
              ownerName: xr,
              isOwner: Vr,
              visitorsAllowed: Zr,
              pvp: dr,
              parkour: Rr,
              runStartedAt: gr < 0 ? null : this.getRunStart(Wr - gr),
              bestTimes: Xr.map((rr => {
                let [Wr, or] = rr;
                return {
                  playerName: Wr,
                  seconds: or
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Wr, or, mr] = rr;
            this.place = {
              kind: Wr,
              eliminations: or,
              wins: mr
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(rr) {
        var Wr;
        const or = "hudHome" === (null === (Wr = this.place) || void 0 === Wr ? void 0 : Wr.kind) ? this.place.runStartedAt : null;
        return null !== or && Math.abs(or - rr) < 500 ? or : rr
      }
    }

    function Em(rr) {
      switch (rr[0]) {
        case "hudTier":
          return {
            kind: rr[0], tierKey: rr[1], locked: rr[2]
          };
        case "hudBay":
          return {
            kind: rr[0], materialKey: rr[1], objectKey: rr[2], percent: rr[3]
          };
        case "hudBayEmpty":
          return {
            kind: rr[0]
          };
        case "hudFarmTier":
          return {
            kind: rr[0], goldenPercent: rr[1]
          }
      }
    }
    var Bm = or(5728),
      Nm = or(1259),
      Um = or(1090),
      zm = or(40055),
      Dm = or(1392),
      pm = or(860);
    const Km = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Lm = pm.c.Gn,
      lm = 1e3 * Lm,
      Qm = Lm,
      Fm = Qm + 2 * Lm,
      am = 4 * Fm + Qm;

    function Cm(rr, Wr, or) {
      return Wr >= rr.x0 && Wr <= rr.x1 && or >= rr.z0 && or <= rr.z1
    }
    const Am = Km.g,
      fm = Object.fromEntries(Object.entries(Km.d).map((rr => {
        let [Wr, {
          name: or
        }] = rr;
        return [Wr, or]
      })));

    function wm(rr, Wr) {
      return [lm + Qm + rr * Fm, lm + Qm + Wr * Fm]
    }

    function Om() {
      const rr = [];
      Am.forEach(((Wr, or) => {
        Wr.forEach(((Wr, mr) => {
          if ("residential" !== Wr.kind) return;
          const [xr, Vr] = wm(mr, or);
          for (const [or, Zr, dr] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) rr.push({
            chunk: [xr / Lm + or, 0, Vr / Lm + Zr],
            facing: dr,
            neighbourhood: Wr.name
          })
        }))
      }));
      const Wr = lm + am / 2,
        or = rr => {
          let {
            chunk: or
          } = rr;
          return Math.hypot(or[0] * Lm + Lm / 2 - Wr, or[2] * Lm + Lm / 2 - Wr)
        };
      return rr.sort(((rr, Wr) => or(rr) - or(Wr)))
    }
    const km = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      hm = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function cm(rr, Wr) {
      switch (Wr) {
        case "quarry":
          return fm.quarry;
        case "demolitionYard":
          return fm.industry;
        case "marketStreet":
          return fm.market;
        case "farm":
          return fm.farm;
        case "lumberMill":
          return fm.lumberMill;
        case "supermarket":
          return rr("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return rr(`greenvilleGame:${Wr}`)
      }
    }

    function bm(rr) {
      let {
        controller: Wr,
        children: or
      } = rr;
      (0, Dr.i)(Xm, null);
      const [mr, Vr] = (0, xr.useState)(null), [Zr, dr] = (0, xr.useState)(null);
      (0, Bm.q)(Zr, ".RightElements"),
      function(rr) {
        const Wr = (0, zm.h)(Nr.n),
          or = (0, Um.i)(Nm.g);
        (0, xr.useLayoutEffect)((() => {
          if (!rr || null === Wr || !or) return;
          const mr = new ResizeObserver((() => {
            rr.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Wr-rr.getBoundingClientRect().top)}px`)
          }));
          return mr.observe(rr, {
            box: "border-box"
          }), () => {
            mr.disconnect(), rr.style.removeProperty("--greenville-top-bar-below")
          }
        }), [rr, Wr, or])
      }(mr);
      const Rr = Wr.getPlace(),
        gr = "hudTown" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) ? Rr : null;
      return (0, Lr.jsx)(Nr.d, {
        placement: "topRight",
        children: (0, Lr.jsx)("div", {
          ref: Vr,
          className: "GreenvilleHudColumn",
          children: (0, Lr.jsxs)("div", {
            ref: dr,
            className: "GreenvilleHudColumnStack",
            children: [or, gr && (0, Lr.jsx)(tm, {
              levels: gr.levels
            }), "hudJob" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) && (0, Lr.jsx)(em, {
              job: Rr
            }), "hudHome" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) && Rr.bestTimes.length > 0 && (0, Lr.jsx)(Im, {
              home: Rr
            }), "hudSpleef" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) && (0, Lr.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Lr.jsx)(Gm, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Rr.eliminations],
                  ["greenvilleGame:spleefWins", Rr.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Gm(rr) {
      let {
        rows: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Wr.map((rr => {
          let [Wr, mr] = rr;
          return (0, Lr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: or(Wr)
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, rW.f)(mr)
            })]
          }, Wr)
        }))
      })
    }

    function tm(rr) {
      let {
        levels: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Lr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: or("greenvilleGame:jobs")
        }), (0, Lr.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: mr.map(((rr, mr) => {
            const xr = Wr[mr],
              Vr = or(`greenvilleGame:${rr}`);
            return (0, Lr.jsxs)("li", {
              className: Br()("GreenvilleJobsStripJob", {
                Max: xr >= 50
              }),
              "aria-label": or("greenvilleGame:jobLevel", {
                job: Vr,
                level: xr
              }),
              children: [(0, Lr.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Lr.jsx)(Ur.b, {
                  itemName: km[rr],
                  amount: 0
                })
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Vr
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: or("greenvilleGame:levelShort", {
                  level: xr
                })
              })]
            }, rr)
          }))
        })]
      })
    }

    function em(rr) {
      let {
        job: {
          stats: Wr,
          next: or
        }
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [Wr.length > 0 && (0, Lr.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Lr.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Wr.map((rr => {
              let {
                stat: Wr,
                value: or,
                max: xr,
                boosted: Vr
              } = rr;
              return (0, Lr.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Lr.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: mr(hm[Wr])
                }), (0, Lr.jsxs)("span", {
                  className: Br()("GreenvilleTrackerValue", {
                    Boosted: Vr
                  }),
                  children: [(0, rW.f)(or), null !== xr && `/${(0,rW.f)(xr)}`]
                })]
              }, Wr)
            }))
          })
        }), null !== or && (0, Lr.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: mr("greenvilleGame:nextUnlock")
          }), (0, Lr.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Lr.jsx)(Ur.b, {
                itemName: or.item,
                amount: 0
              })
            }), (0, Lr.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Lr.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: mr(or.nameKey)
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: mr("greenvilleGame:unlockAtLevel", {
                  level: or.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Im(rr) {
      let {
        home: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, hr.v)(), xr = (0, ro.j)("hiddenPlayerNames");
      return (0, Lr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Lr.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Lr.jsx)(KW.e, {
            name: "trophy"
          }), or("greenvilleGame:parkourBestTimes")]
        }), (0, Lr.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Wr.bestTimes.slice(0, 3).map(((rr, Wr) => {
            let {
              playerName: Vr,
              seconds: Zr
            } = rr;
            return (0, Lr.jsxs)("li", {
              className: Br()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Wr
              }),
              children: [(0, Lr.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Wr + 1
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Dm.e)(Vr, xr)
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: or("greenvilleGame:parkourTime", {
                  seconds: Zr.toLocaleString(mr.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Wr}|${Vr}`)
          }))
        })]
      })
    }
    const Mm = "greenvilleLevelUpsView";
    class Jm {
      constructor(rr) {
        this.publishReveals = rr, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = rr => {
          var Wr, or;
          this.dispose(), this.heldAfterToken = null !== (Wr = null === (or = this.reveals[0]) || void 0 === or ? void 0 : or.token) && void 0 !== Wr ? Wr : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), rr)
        }, this.celebrate = (rr, Wr) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: rr,
            gold: Wr,
            token: ++this.token
          }])
        }, this.revealed = rr => {
          this.setReveals(this.reveals.filter((Wr => Wr.token !== rr)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((rr => rr.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Tn(rr) {
        const [Wr, or, mr] = rr;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Wr,
          level: or,
          unlocks: mr.map((rr => {
            let [Wr, or, mr] = rr;
            return {
              item: Wr,
              nameKey: or,
              level: mr
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(rr) {
        this.reveals = rr, this.publishReveals(this.getReveals())
      }
    }
    const qm = [{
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
      Hm = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      um = Array.from({
        length: 16
      }, ((rr, Wr) => ({
        "--angle": 360 * Wr / 16 + Wr % 3 * 7 + "deg",
        "--distance": 5 + Wr % 4 * 1.2 + "rem",
        "--delay": Wr % 5 * 30 + "ms"
      })));

    function Tm(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(Mm, null);
      const or = Wr.getReveals();
      return 0 === or.length ? null : (0, wr.createPortal)((0, Lr.jsx)(Ym, {
        reveal: or[0],
        onDone: Wr.revealed
      }, or[0].token), document.body)
    }

    function Ym(rr) {
      let {
        reveal: Wr,
        onDone: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), Vr = (0, xr.useRef)(null), Zr = "levelUp" === Wr.kind ? Wr.unlocks : [], dr = 0 === Zr.length ? 2600 : 4200;
      return (0, xr.useLayoutEffect)((() => {
        const rr = document.querySelector(".GreenvilleTopBar");
        rr && Vr.current.style.setProperty("--top-bar-bottom", `${rr.getBoundingClientRect().bottom}px`)
      }), []), (0, xr.useEffect)((() => {
        const rr = Vr.current.animate(qm, {
          duration: dr,
          fill: "both"
        });
        return rr.onfinish = () => {
          or(Wr.token)
        }, () => {
          rr.onfinish = null, rr.cancel()
        }
      }), [Wr, dr, or]), (0, Lr.jsxs)("div", {
        ref: Vr,
        className: Br()("GreenvilleLevelUpReveal", {
          Plain: 0 === Zr.length
        }),
        style: {
          "--reveal-ms": `${dr}ms`,
          "--unlock-count": Zr.length
        },
        role: "status",
        children: [Zr.length > 0 && (0, Lr.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Lr.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Lr.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Lr.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Lr.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: um.map(((rr, Wr) => (0, Lr.jsx)("span", {
                style: rr
              }, Wr)))
            }), (0, Lr.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Zr.map((rr => (0, Lr.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Lr.jsx)(Ur.b, {
                  itemName: rr.item,
                  amount: 0
                })
              }, `${rr.level}|${rr.nameKey}`)))
            })]
          })
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Wr.kind && (0, Lr.jsx)(sm, {
            levelUp: Wr
          }), "celebration" === Wr.kind && (0, Lr.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: mr(Hm[Wr.celebration], {
              gold: (0, rW.f)(Wr.gold)
            })
          })]
        })]
      })
    }

    function sm(rr) {
      let {
        levelUp: {
          job: Wr,
          level: or,
          unlocks: mr
        }
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), Vr = xr(`greenvilleGame:${Wr}`);
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [mr.length > 0 && (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: xr("greenvilleGame:levelUpUnlockHeading", {
              job: Vr,
              level: 1 === mr.length ? mr[0].level : or
            })
          }), (0, Lr.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: mr.map((rr => (0, Lr.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: xr(rr.nameKey)
            }, `${rr.level}|${rr.nameKey}`)))
          })]
        }), 0 === mr.length && (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: xr("greenvilleGame:levelUpHeading")
          }), (0, Lr.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: xr("greenvilleGame:jobLevel", {
              job: Vr,
              level: or
            })
          })]
        })]
      })
    }
    const ym = "greenvilleMarketView";

    function im(rr) {
      return rr.map((rr => {
        let [Wr, or, mr, xr, Vr, Zr] = rr;
        return {
          key: `${Wr}|${or}|${mr}|${xr}|${Vr}`,
          icon: Wr,
          target: [or, mr, xr],
          item: Vr,
          label: Zr
        }
      }))
    }

    function Pm(rr, Wr) {
      return Wr > 0 ? rr + Wr : 0
    }
    class jm {
      constructor(rr) {
        this.Un = rr, this.view = null
      }
      getView() {
        return this.view
      }
      Tn(rr) {
        const Wr = performance.now();
        switch (rr[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [or, mr, xr, Vr, Zr, dr] = rr;
            this.view = {
              job: {
                kind: or,
                goods: mr,
                shelves: Vr,
                speedyEndsAt: Pm(Wr, Zr),
                onTimeEndsAt: Pm(Wr, dr)
              },
              waypoints: im(xr)
            };
            break
          }
          case "marketStock": {
            const [or, mr, xr, Vr, Zr] = rr;
            this.view = {
              job: {
                kind: or,
                goods: mr,
                shelves: [],
                speedyEndsAt: Pm(Wr, Vr),
                onTimeEndsAt: Pm(Wr, Zr)
              },
              waypoints: im(xr)
            };
            break
          }
          case "marketDeliver": {
            const [or, mr, xr, Vr, Zr, dr] = rr;
            this.view = {
              job: {
                kind: or,
                parcelsLeft: mr,
                delivered: xr,
                gold: Vr,
                endsAt: Wr + dr
              },
              waypoints: im(Zr)
            };
            break
          }
        }
        this.Un(this.view)
      }
    }
    var rx = or(40518);
    const Wx = [{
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

    function ox(rr) {
      var Wr;
      let {
        controller: or
      } = rr;
      (0, Dr.i)(ym, null);
      const mr = null === (Wr = or.getView()) || void 0 === Wr ? void 0 : Wr.job;
      return "marketDeliver" !== (null === mr || void 0 === mr ? void 0 : mr.kind) ? null : (0, Lr.jsx)(Nr.d, {
        placement: "topCentre",
        children: (0, Lr.jsx)(mx, {
          endsAt: mr.endsAt,
          delivered: mr.delivered
        })
      })
    }

    function mx(rr) {
      let {
        endsAt: Wr,
        delivered: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), Vr = (0, rx.i)(Wr), Zr = (0, xr.useRef)(null), dr = (0, xr.useRef)(null), Rr = (0, xr.useRef)({
        endsAt: Wr,
        delivered: or
      }), [gr, nr] = (0, xr.useState)(null);
      return (0, xr.useLayoutEffect)((() => {
        const rr = or > Rr.current.delivered ? Math.round((Wr - Rr.current.endsAt) / 1e3) : 0;
        var mr;
        (Rr.current = {
          endsAt: Wr,
          delivered: or
        }, rr <= 0) || (nr((Wr => {
          var or;
          return {
            seconds: rr,
            token: (null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.token) && void 0 !== or ? or : 0) + 1
          }
        })), (0, Xr.e)() || (null === (mr = dr.current) || void 0 === mr || mr.cancel(), dr.current = Zr.current.animate(Wx, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Wr, or]), (0, xr.useEffect)((() => () => {
        var rr;
        null === (rr = dr.current) || void 0 === rr || rr.cancel()
      }), []), (0, Lr.jsxs)("div", {
        className: Br()("GreenvilleMarketCountdown Market", {
          Urgent: Vr < 10
        }),
        role: "timer",
        children: [(0, Lr.jsx)("div", {
          ref: Zr,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, rx.d)(Vr)
        }), null !== gr && (0, Lr.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            nr(null)
          },
          children: mr("greenvilleGame:marketCountdownAdded", {
            seconds: gr.seconds
          })
        }, gr.token)]
      })
    }

    function xx(rr) {
      var Wr;
      let {
        controller: or
      } = rr;
      (0, Dr.i)(ym, null);
      const mr = null === (Wr = or.getView()) || void 0 === Wr ? void 0 : Wr.job;
      return mr ? (0, Lr.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === mr.kind && (0, Lr.jsx)(dx, {
          shift: mr
        }), "marketDeliver" !== mr.kind && (0, Lr.jsx)(Vx, {
          task: mr
        })]
      }) : null
    }

    function Vx(rr) {
      let {
        task: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)(), mr = "marketPick" === Wr.kind && Wr.goods.every((rr => {
        let [, Wr] = rr;
        return 0 === Wr
      }));
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: or("marketPick" === Wr.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Lr.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Wr.goods.map((rr => {
            let [Wr, mr, xr] = rr;
            return (0, Lr.jsxs)("li", {
              className: Br()("GreenvilleTrackerRow", {
                Done: 0 === mr
              }),
              children: [(0, Lr.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Lr.jsx)(Ur.b, {
                  itemName: Wr,
                  amount: 0
                })
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Rm.f)(or, Wr)
              }), (0, Lr.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [xr - mr, "/", xr]
              })]
            }, Wr)
          }))
        }), mr && (0, Lr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: or("greenvilleGame:marketPanelReturn")
        }), (0, Lr.jsx)(Zx, {
          speedyEndsAt: Wr.speedyEndsAt,
          onTimeEndsAt: Wr.onTimeEndsAt
        })]
      })
    }

    function Zx(rr) {
      let {
        speedyEndsAt: Wr,
        onTimeEndsAt: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), xr = (0, rx.i)(Wr), Vr = (0, rx.i)(or);
      return xr > 0 ? (0, Lr.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: mr("greenvilleGame:marketPanelSpeedy", {
          seconds: xr
        })
      }) : Vr > 0 ? (0, Lr.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: mr("greenvilleGame:marketPanelOnTime", {
          seconds: Vr
        })
      }) : null
    }

    function dx(rr) {
      let {
        shift: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: or("greenvilleGame:marketPanelDeliveries")
        }), (0, Lr.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Lr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: or("greenvilleGame:marketPanelParcels")
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Wr.parcelsLeft
            })]
          }), (0, Lr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: or("greenvilleGame:marketPanelDelivered")
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Wr.delivered
            })]
          }), (0, Lr.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: or("greenvilleGame:marketPanelEarned")
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Lr.jsx)(Ur.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, rW.f)(Wr.gold)
            })]
          })]
        }), 0 === Wr.parcelsLeft && (0, Lr.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: or("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Rx = or(63902);
    const gx = [1, .8, .2],
      Xx = .02,
      nx = [];
    class Sx {
      constructor(rr, Wr) {
        this.api = rr, this.market = Wr, this.shelves = nx, this.goods = new Map
      }
      frame() {
        var rr;
        const Wr = null === (rr = this.market.getView()) || void 0 === rr ? void 0 : rr.job,
          or = "marketPick" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) ? Wr.shelves : nx;
        if (or !== this.shelves) {
          this.shelves = or;
          for (const [rr, Wr] of this.goods) {
            or.some((Wr => {
              let [or] = Wr;
              return or === rr
            })) || (this.disposeMeshes(Wr), this.goods.delete(rr))
          }
          for (const [rr, Wr] of or) this.goods.has(rr) || this.goods.set(rr, [this.buildMesh(Wr, !1), this.buildMesh(Wr, !0)])
        }
      }
      dispose() {
        for (const rr of this.goods.values()) this.disposeMeshes(rr);
        this.goods.clear(), this.shelves = nx
      }
      buildMesh(rr, Wr) {
        const or = [rr[0], rr[1], rr[2]],
          mr = [],
          xr = [];
        for (let Vr = 0; Vr < rr.length; Vr += 6) {
          const Zr = [rr[Vr] - or[0] - Xx, rr[Vr + 1] - or[1] - Xx, rr[Vr + 2] - or[2] - Xx],
            dr = [rr[Vr + 3] - or[0] + Xx, rr[Vr + 4] - or[1] + Xx, rr[Vr + 5] - or[2] + Xx],
            Rr = [dr[0] - Zr[0], dr[1] - Zr[1], dr[2] - Zr[2]],
            gr = [(Zr[0] + dr[0]) / 2, (Zr[1] + dr[1]) / 2, (Zr[2] + dr[2]) / 2];
          Wr ? (0, Rx.b)(mr, xr, gr, Rr, .06) : (0, Rx.e)(mr, xr, gr, Rr)
        }
        return this.api.createGameMesh({
          positions: mr,
          indices: xr
        }, {
          rgb: gx,
          alpha: Wr ? .85 : .14
        }, or)
      }
      disposeMeshes(rr) {
        for (const Wr of rr) this.api.disposeGameMesh(Wr)
      }
    }
    const Ex = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Bx = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Nx(rr) {
      let {
        market: Wr,
        markers: or
      } = rr;
      (0, Dr.i)(ym, null);
      const mr = Wr.getView();
      if (null === mr || void 0 === mr || !mr.waypoints.length) return null;
      const {
        job: xr,
        waypoints: Vr
      } = mr, Zr = "marketDeliver" === xr.kind ? [] : xr.goods;
      return (0, Lr.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Vr.map((rr => {
          var Wr, mr;
          return (0, Lr.jsx)(Ux, {
            waypoint: rr,
            left: null !== (Wr = null === (mr = Zr.find((Wr => {
              let [or] = Wr;
              return or === rr.item
            }))) || void 0 === mr ? void 0 : mr[1]) && void 0 !== Wr ? Wr : null,
            bind: or.waypoints.bindMarker(rr.key)
          }, rr.key)
        }))
      })
    }

    function Ux(rr) {
      let {
        waypoint: {
          icon: Wr,
          item: or,
          label: mr
        },
        left: xr,
        bind: Vr
      } = rr;
      return (0, Lr.jsxs)(zx, {
        bind: Vr,
        look: Bx[Wr],
        label: mr,
        children: [null !== or && (0, Lr.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Lr.jsx)(Ur.b, {
            itemName: or,
            amount: 0
          })
        }), null !== xr && (0, Lr.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", xr]
        }), null === or && (0, Lr.jsx)(KW.e, {
          name: Ex[Wr]
        })]
      })
    }

    function zx(rr) {
      let {
        bind: Wr,
        look: or,
        label: mr,
        extra: xr,
        children: Vr
      } = rr;
      return (0, Lr.jsxs)("div", {
        ref: Wr,
        className: Br()("GreenvilleMarketWaypoint", {
          House: "house" === or,
          Shelf: "shelf" === or
        }),
        children: ["house" === or && (0, Lr.jsx)(Dx, {}), (0, Lr.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Vr
        }), xr, (0, Lr.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== mr && (0, Lr.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: mr
          }), (0, Lr.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Dx() {
      const rr = (0, xr.useRef)(null);
      return (0, qo.e)(rr), (0, Lr.jsx)("span", {
        ref: rr,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const px = {
      labels: "GreenvilleMarketWaypointLabels",
      QS: "GreenvilleMarketWaypointDistance"
    };
    class Kx {
      constructor(rr) {
        this.market = rr, this.waypoints = new gr.b(px, "greenvilleGame:marketDistance")
      }
      frame(rr, Wr) {
        this.waypoints.setRender(rr);
        const or = this.market.getView();
        if (or && this.waypoints.hasMarkers())
          for (const {
              key: mr,
              icon: xr,
              target: Vr
            }
            of or.waypoints) {
            const [rr, Zr, dr] = Vr;
            if (this.waypoints.update(mr, rr, Zr + 1, dr, Wr), "marketShelf" === xr && "marketPick" === or.job.kind) {
              const or = null !== Wr && Math.hypot(rr - Wr[0], dr - Wr[2]) < 6;
              this.waypoints.toggleClass(mr, "Near", or)
            }
          }
      }
    }
    const Lx = "greenvilleMapView",
      lx = {
        open: !1
      };
    class Qx extends UW {
      constructor(rr, Wr, or) {
        super(lx, rr, Wr), this.nav = or, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(rr) {
        super.set(rr), this.nav.setFullMapOpen(rr.open)
      }
    }
    var Fx = or(64331),
      ax = or(64338);
    const Cx = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Ax(rr, Wr) {
      return Wr.map(((Wr, or) => {
        const mr = Wr.lastIndexOf(" "),
          xr = Wr.slice(mr + 1);
        let Vr = Cx[xr];
        return void 0 === Vr && (console.warn(`Greenville street "${Wr}" has no suffix abbreviation`), Vr = xr), {
          axis: rr,
          line: or,
          name: Wr,
          shortName: Wr.slice(0, mr),
          suffix: Vr
        }
      }))
    }
    const fx = {
        eastWest: Ax("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Ax("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      wx = {
        kind: "outside"
      };

    function Ox(rr, Wr, or) {
      return 100 * (rr + 1) + Wr + (or ? 1 : 0)
    }

    function kx(rr, Wr, or, mr) {
      return {
        x0: lm + rr,
        z0: lm + Wr,
        x1: lm + rr + or - 1,
        z1: lm + Wr + mr - 1
      }
    }
    let hx = null;

    function cx(rr, Wr, or, mr) {
      if (mr && "outside" !== mr.kind) {
        const {
          box: or
        } = mr;
        if (!Cm(or, rr, Wr) && Cm({
            x0: or.x0 - 2,
            z0: or.z0 - 2,
            x1: or.x1 + 2,
            z1: or.z1 + 2
          }, rr, Wr)) return mr
      }
      return function(rr, Wr, or) {
        const {
          eastWest: mr,
          northSouth: xr
        } = fx;
        switch (rr.kind) {
          case "outside":
            return wx;
          case "street": {
            const Wr = rr.segment * Fm + Qm,
              or = rr.line * Fm;
            return {
              kind: "street",
              box: "eastWest" === rr.axis ? kx(Wr, or, Fm - Qm, Qm) : kx(or, Wr, Qm, Fm - Qm),
              street: fx[rr.axis][rr.line],
              block: 100 * (rr.segment + 1)
            }
          }
          case "junction": {
            const Vr = kx(rr.column * Fm, rr.row * Fm, Qm, Qm),
              Zr = [mr[rr.row], xr[rr.column]],
              dr = "street" === (null === or || void 0 === or ? void 0 : or.kind) ? or.street : "junction" === (null === or || void 0 === or ? void 0 : or.kind) ? or.along : null,
              Rr = dr && Zr.includes(dr) ? dr : Math.abs(Math.sin(Wr)) > Math.abs(Math.cos(Wr)) ? Zr[0] : Zr[1];
            return {
              kind: "junction",
              box: Vr,
              along: Rr,
              cross: Rr === Zr[0] ? Zr[1] : Zr[0]
            }
          }
          case "plot": {
            const Wr = rr.column * Fm + Qm + rr.dx * Qm,
              or = rr.row * Fm + Qm + rr.dz * Qm,
              xr = 0 === rr.dz;
            return {
              kind: "plot",
              box: kx(Wr, or, Qm, Qm),
              plotId: (Vr = (lm + Wr) / Qm, Zr = (lm + or) / Qm, hx || (hx = new Map(Om().map(((rr, Wr) => {
                let {
                  chunk: or
                } = rr;
                return [`${or[0]},${or[2]}`, Wr + 1]
              })))), hx.get(`${Vr},${Zr}`)),
              number: Ox(rr.column, 0 === rr.dx ? 30 : 70, xr),
              street: mr[xr ? rr.row : rr.row + 1],
              neighbourhood: rr.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Wr,
              row: or,
              district: xr
            } = rr;
            return {
              kind: "tile",
              box: kx(Wr * Fm + Qm, or * Fm + Qm, Fm - Qm, Fm - Qm),
              district: xr,
              number: Ox(Wr, 50, !0),
              street: mr[or]
            }
          }
        }
        var Vr, Zr
      }(function(rr, Wr) {
        const or = rr - lm,
          mr = Wr - lm;
        if (or < 0 || mr < 0 || or >= am || mr >= am) return {
          kind: "outside"
        };
        const xr = Math.floor(or / Fm),
          Vr = Math.floor(mr / Fm),
          Zr = or - xr * Fm - Qm,
          dr = mr - Vr * Fm - Qm;
        if (Zr < 0 && dr < 0) return {
          kind: "junction",
          column: xr,
          row: Vr
        };
        if (dr < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Vr,
          segment: xr
        };
        if (Zr < 0) return {
          kind: "street",
          axis: "northSouth",
          line: xr,
          segment: Vr
        };
        const Rr = Am[Vr][xr];
        return "residential" === Rr.kind ? {
          kind: "plot",
          column: xr,
          row: Vr,
          dx: Math.floor(Zr / Qm),
          dz: Math.floor(dr / Qm),
          neighbourhood: Rr.name
        } : {
          kind: "tile",
          column: xr,
          row: Vr,
          district: Rr.district
        }
      }(rr, Wr), or, mr)
    }

    function bx(rr) {
      switch (rr.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${rr.along.name}|${rr.cross.name}`;
        case "plot":
        case "tile":
          return `${rr.kind}|${rr.number}|${rr.street.name}`;
        case "street":
          return `street|${rr.block}|${rr.street.name}`
      }
    }
    const Gx = pm.c.Gn,
      tx = {
        origin: lm,
        size: am,
        xm: -2 * Gx,
        Vm: 4 * Gx
      },
      ex = new Set(["quarry", "industry"]);
    const Ix = {
        origin: 1562 * Gx,
        size: 13 * Gx,
        xm: 0,
        Vm: 5 * Gx
      },
      vx = or.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Mx = or(64347),
      Jx = or(64334),
      qx = or(41183),
      Hx = or(41175),
      ux = or(881);
    const Tx = pm.c.Gn;
    class Yx {
      constructor(rr, Wr, or) {
        this.api = rr, this.map = Wr, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Tx, Tx), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.wE = !1, this.ids = new Uint16Array(Tx * Tx), this.tops = new Int32Array(Tx * Tx), this.edgeIds = new Uint16Array(Tx), this.edgeTops = new Int32Array(Tx), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = rr => {
          this.cancelIdle = null;
          let Wr = !1;
          const or = performance.now();
          let mr = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const xr of this.order) {
              if (!this.readVersions(xr)) continue;
              const Vr = !rr.didTimeout && rr.timeRemaining() < 2;
              if (!mr && (Vr || performance.now() - or > 6)) {
                Wr = !0;
                break
              }
              mr = !1, this.versions.set(this.current, xr * this.layers), this.paint(xr % this.columns, Math.floor(xr / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Wr ? 0 : 500)
        };
        const {
          origin: mr,
          size: xr,
          xm: Vr,
          Vm: Zr
        } = Wr.area;
        this.columns = xr / Tx, this.lowestLayer = Vr / Tx, this.layers = (Zr - Vr) / Tx, this.plots = new Set(or.map((rr => {
          let {
            chunkX: Wr,
            chunkZ: or
          } = rr;
          return or * this.columns + Wr
        }))), this.heights = new Int32Array(xr * xr).fill(qx.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = xr, this.canvas.height = xr, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== or.length ? (this.focusOn(mr + xr / 2, mr + xr / 2), Promise.all([(0, Hx.b)(), this.drawBakedMap()]).then((rr => {
          let [Wr] = rr;
          this.colours = {
            lookup: Wr,
            drawn: Wr.getDrawnIds()
          }
        }), (rr => {
          console.error("Greenville map: block colours failed to load", rr)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(rr) {
        this.host = rr, null === rr || void 0 === rr || rr.replaceChildren(this.canvas)
      }
      focusOn(rr, Wr) {
        const {
          columns: or
        } = this, {
          origin: mr
        } = this.map.area, xr = Math.min(or - 1, Math.max(0, Math.floor((rr - mr) / Tx))), Vr = Math.min(or - 1, Math.max(0, Math.floor((Wr - mr) / Tx)));
        xr === this.focus.column && Vr === this.focus.row || (this.focus = {
          column: xr,
          row: Vr
        }, this.order = [...this.plots].sort(((rr, Wr) => Math.hypot(rr % or - xr, Math.floor(rr / or) - Vr) - Math.hypot(Wr % or - xr, Math.floor(Wr / or) - Vr))))
      }
      forget(rr, Wr) {
        const or = Wr * this.columns + rr;
        this.stale[or] = 1, this.versions.fill(NaN, or * this.layers, (or + 1) * this.layers)
      }
      dispose() {
        var rr, Wr;
        null !== this.timer && clearTimeout(this.timer), null === (rr = this.cancelIdle) || void 0 === rr || rr.call(this), this.host = null, this.wE = !0, null === (Wr = this.baked) || void 0 === Wr || Wr.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const rr = await fetch(this.map.imageUrl);
          if (!rr.ok) throw new Error(`HTTP ${rr.status}`);
          const Wr = await createImageBitmap(await rr.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.wE) return void Wr.close();
          this.baked = Wr, this.context.drawImage(Wr, 0, 0)
        } catch (rr) {
          console.error("Greenville map: the baked map failed to load", rr)
        }
      }
      schedule(rr) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ux.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), rr)
      }
      readVersions(rr) {
        const {
          origin: Wr
        } = this.map.area, or = Wr / Tx + rr % this.columns, mr = Wr / Tx + Math.floor(rr / this.columns);
        let xr = !1;
        for (let Zr = 0; Zr < this.layers; Zr++) {
          var Vr;
          const Wr = null !== (Vr = this.api.getChunkVersion(or, this.lowestLayer + Zr, mr)) && void 0 !== Vr ? Vr : 0;
          this.current[Zr] = Wr, xr ||= Wr !== this.versions[rr * this.layers + Zr]
        }
        return xr
      }
      repaintIfPainted(rr, Wr) {
        const or = Wr * this.columns + rr;
        rr < this.columns && Wr < this.columns && 1 === this.painted[or] && this.versions.fill(NaN, or * this.layers, (or + 1) * this.layers)
      }
      storeHeights(rr, Wr) {
        const {
          size: or
        } = this.map.area;
        let mr = !1,
          xr = !1;
        for (let Vr = 0; Vr < this.ids.length; Vr++) {
          const Zr = Vr % Tx,
            dr = Math.floor(Vr / Tx),
            Rr = (Wr * Tx + dr) * or + rr * Tx + Zr,
            gr = 0 === this.ids[Vr] ? qx.f : this.tops[Vr];
          this.heights[Rr] !== gr && (mr ||= Zr === Tx - 1, xr ||= dr === Tx - 1, this.heights[Rr] = gr)
        }
        mr && this.repaintIfPainted(rr + 1, Wr), xr && this.repaintIfPainted(rr, Wr + 1)
      }
      readEdgeHeights(rr, Wr, or, mr, xr) {
        const {
          origin: Vr,
          size: Zr,
          xm: dr,
          Vm: Rr
        } = this.map.area;
        this.api.readColumnTops(rr, Wr, or, mr, dr, Rr, xr, this.edgeIds, this.edgeTops);
        const gr = or - rr;
        for (let Xr = 0; Xr < Tx; Xr++) {
          const or = (Wr - Vr + Math.floor(Xr / gr)) * Zr + rr - Vr + Xr % gr;
          this.heights[or] = 0 === this.edgeIds[Xr] ? qx.f : this.edgeTops[Xr]
        }
      }
      paint(rr, Wr, or, mr) {
        const {
          origin: xr,
          size: Vr,
          xm: Zr,
          Vm: dr
        } = this.map.area, Rr = Wr * this.columns + rr, gr = 1 === this.stale[Rr];
        this.stale[Rr] = 0;
        const Xr = xr + rr * Tx,
          nr = xr + Wr * Tx,
          Sr = Vr - (rr + 1) * Tx,
          {
            ids: Er,
            tops: Br,
            heights: Nr
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(gr && (this.context.clearRect(Sr, Wr * Tx, Tx, Tx), this.baked && this.context.drawImage(this.baked, Sr, Wr * Tx, Tx, Tx, Sr, Wr * Tx, Tx, Tx), Er.fill(0), this.storeHeights(rr, Wr)));
        this.painted[Rr] = 1, this.api.readColumnTops(Xr, nr, Xr + Tx, nr + Tx, Zr, dr, mr, Er, Br), this.storeHeights(rr, Wr), this.plots.has(Rr - 1) || this.readEdgeHeights(Xr - 1, nr, Xr, nr + Tx, mr), this.plots.has(Rr - this.columns) || this.readEdgeHeights(Xr, nr - 1, Xr + Tx, nr, mr);
        const Ur = this.image.data;
        for (let zr = 0; zr < Tx; zr++)
          for (let mr = 0; mr < Tx; mr++) {
            const xr = 4 * (zr * Tx + Tx - 1 - mr),
              Zr = Er[zr * Tx + mr];
            if (0 === Zr) {
              Ur[xr + 3] = 0;
              continue
            }
            const dr = rr * Tx + mr,
              Rr = Wr * Tx + zr;
            or.drawPixel(Ur, xr, Zr, Br[zr * Tx + mr], Nr[(Rr - 1) * Vr + dr], Nr[Rr * Vr + dr - 1])
          }
        this.context.putImageData(this.image, Sr, Wr * Tx)
      }
    }
    const sx = 5 * Math.PI / 180,
      yx = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class ix {
      constructor(rr) {
        this.onTerrainHost = rr, this.terrainHost = null, this.WS = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...yx
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = rr => {
          this.terrainHost = rr, this.onTerrainHost()
        }, this.mountWorld = rr => {
          var Wr;
          this.WS = rr, this.written = {
            ...yx
          }, null === (Wr = this.worldResize) || void 0 === Wr || Wr.disconnect(), this.worldResize = null, rr && (this.worldResize = new ResizeObserver((rr => {
            let [Wr] = rr;
            this.worldPx = {
              width: Wr.contentRect.width,
              height: Wr.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(rr))
        }, this.mountArrow = rr => {
          var Wr;
          this.arrowTrack = rr, this.arrow = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".GreenvilleNavArrow")) && void 0 !== Wr ? Wr : null, this.written = {
            ...yx
          }
        }, this.mountGoal = rr => {
          this.goalTrack = rr, rr && (rr.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(rr) {
        this.goal = rr, this.goalTrack && (this.goalTrack.hidden = null === rr), this.written.left = NaN
      }
      write(rr, Wr, or, mr, xr, Vr, Zr) {
        const {
          WS: dr,
          arrowTrack: Rr,
          arrow: gr,
          written: Xr
        } = this;
        if (!dr || !Rr || !gr) return;
        const nr = Math.abs(Math.atan2(Math.sin(or - Xr.heading), Math.cos(or - Xr.heading))),
          Sr = Vr !== Xr.scale,
          {
            width: Er,
            height: Br
          } = this.worldPx,
          Nr = Sr || !(Math.hypot((mr - Xr.left) * Er, (xr - Xr.top) * Br) < 1),
          Ur = Sr || !(Math.hypot(rr - Xr.u, Wr - Xr.v) * Math.min(Er, Br) * Vr < 1);
        Nr && (this.written.left = mr, this.written.top = xr, dr.style.transform = `translate(${100*mr}%, ${100*xr}%) scale(${Vr})`, this.writeGoal(mr, xr, Vr)), Ur && (this.written.u = rr, this.written.v = Wr, Rr.style.transform = `translate(${100*rr}%, ${100*Wr}%)`), (Sr || nr >= sx) && (gr.style.transform = `translate(-50%, -50%) scale(${1/Vr}) rotate(${180+180*or/Math.PI}deg)`, this.written.heading = or), Sr && (dr.style.setProperty("--greenville-map-unzoom", String(1 / Vr)), dr.style.setProperty("--greenville-map-fade", String(Zr)), this.written.scale = Vr)
      }
      writeGoal(rr, Wr, or) {
        const {
          goal: mr,
          goalTrack: xr
        } = this;
        if (!mr || !xr) return;
        const Vr = rr + mr[0] * or - .5,
          Zr = Wr + mr[1] * or - .5,
          dr = Math.min(1, .4 / Math.max(Math.abs(Vr), Math.abs(Zr)));
        xr.style.transform = `translate(${100*(.5+Vr*dr)}%, ${100*(.5+Zr*dr)}%)`
      }
    }
    const Px = "greenvilleNavAddress",
      jx = "greenvilleNavPlots",
      rV = "greenvilleNavMarkers",
      WV = {
        kind: "outside"
      };
    class oV {
      constructor(rr, Wr, or, mr) {
        this.map = rr, this.publishAddress = Wr, this.publishPlots = or, this.publishMarkers = mr, this.address = WV, this.addressKey = bx(WV), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Jx.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new ix(this.placeTerrain), this.fullMap = new ix(this.placeTerrain);
        const {
          origin: xr,
          size: Vr
        } = rr.area;
        this.logLocalScale = Math.log(Vr / 80), this.plots = {
          plots: (rr.city ? Om() : []).map(((rr, Wr) => {
            let {
              chunk: or,
              facing: mr
            } = rr;
            return {
              plotId: Wr + 1,
              chunkX: or[0] - xr / pm.c.Gn,
              chunkZ: or[2] - xr / pm.c.Gn,
              facing: mr,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(rr) {
        this.terrain = new Yx(rr, this.map, this.plots.plots)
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
      setGoal(rr) {
        const {
          origin: Wr,
          size: or
        } = this.map.area;
        this.minimap.setGoal(rr && [(Wr + or - rr.x) / or, (rr.z - Wr) / or])
      }
      Tn(rr) {
        const Wr = [...this.plots.plots];
        for (const [Vr, Zr, dr] of "plotsAll" === rr[0] ? rr[1] : [rr[1]]) {
          const rr = Wr[Vr - 1];
          var or;
          if (rr.state === Zr && rr.mine === dr || (Wr[Vr - 1] = {
              ...rr,
              state: Zr,
              mine: dr
            }), rr.state !== Zr) null === (or = this.terrain) || void 0 === or || or.forget(rr.chunkX, rr.chunkZ)
        }
        this.plots = {
          plots: Wr,
          animate: "plotsOne" === rr[0]
        };
        const mr = Wr.find((rr => rr.mine)),
          xr = this.map.area.origin / pm.c.Gn;
        this.homeGate = mr ? function(rr, Wr, or) {
          const mr = rr[0] * Lm,
            xr = rr[2] * Lm,
            Vr = Lm / 2 + .5;
          return "north" === Wr ? [mr + Vr, xr - or] : [mr + Lm - Vr, xr + Lm + or]
        }([mr.chunkX + xr, 0, mr.chunkZ + xr], mr.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(rr) {
        this.markers = rr.map((rr => {
          const [Wr, or] = [this.toMapUnits(rr[2]), this.toMapUnits(rr[3])];
          return "mapPlace" === rr[0] ? {
            kind: "place",
            place: rr[1],
            x: Wr,
            z: or
          } : {
            kind: "npc",
            face: null === rr[1] ? "npc" : `npc_${rr[1]}`,
            x: Wr,
            z: or
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(rr) {
        rr !== this.fullMapOpen && (this.fullMapOpen = rr, this.fullMapZoom = Jx.f, this.placeTerrain())
      }
      setFullMapZoom(rr) {
        this.fullMapZoom = rr
      }
      frame(rr, Wr, or) {
        if (!Wr) return;
        const mr = Math.floor(Wr[0]),
          xr = Math.floor(Wr[1]),
          Vr = Math.floor(Wr[2]),
          {
            origin: Zr,
            size: dr
          } = this.map.area;
        if (mr !== this.block.x || xr !== this.block.y || Vr !== this.block.z) {
          mr === this.block.x && Vr === this.block.z || (this.terrain.focusOn(mr, Vr), this.address = cx(mr, Vr, rr.cameraHeading, this.address)), this.block = {
            x: mr,
            y: xr,
            z: Vr
          };
          const Wr = this.map.city && (Rr = this.address, gr = xr, Xr = this.inSewers, !(gr >= (Xr ? -1 : -3)) && ("street" === Rr.kind || "junction" === Rr.kind || "tile" === Rr.kind && !ex.has(Rr.district))),
            or = bx(this.address);
          or === this.addressKey && Wr === this.inSewers || (this.addressKey = or, this.inSewers = Wr, this.publishAddress(this.address))
        }
        var Rr, gr, Xr;
        const nr = performance.now(),
          Sr = function(rr, Wr, or, mr) {
            return !rr || mr || "tile" === Wr.kind && "quarry" === Wr.district ? 1 : or || "plot" !== Wr.kind && "tile" !== Wr.kind ? 0 : 1
          }(this.map.city, this.address, or, this.inSewers);
        if (this.zoom !== Sr) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const rr = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(nr - this.lastFrameMs) / 150);
          this.zoom += (Sr - this.zoom) * (Number.isNaN(rr) ? 1 : rr), Math.abs(Sr - this.zoom) < .002 && (this.zoom = Sr)
        }
        this.lastFrameMs = nr;
        const Er = (Zr + dr - Wr[0]) / dr,
          Br = (Wr[2] - Zr) / dr,
          Nr = rr.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: rr,
            x: Wr,
            y: or
          } = this.fullMapZoom;
          this.fullMap.write(Er, Br, Nr, Wr, or, rr, 0)
        } else if (this.isMapShown()) {
          const rr = Math.exp(this.zoom * this.logLocalScale),
            Wr = Er + (.5 - Er) * this.zoom - Er * rr,
            or = Br + (.5 - Br) * this.zoom - Br * rr;
          this.minimap.write(Er, Br, Nr, Wr, or, rr, this.zoom)
        }
      }
      toMapUnits(rr) {
        return (rr - this.map.area.origin) / pm.c.Gn
      }
    }
    const mV = am / pm.c.Gn,
      xV = `matrix(-1 0 0 1 ${mV} 0)`,
      VV = .08,
      ZV = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      dV = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      RV = {
        quarry: km.mining,
        industry: km.demolition,
        market: km.market,
        lumberMill: km.woodcutting,
        farm: km.farming,
        dealership: "Light Blue Car"
      },
      gV = {
        drillBay: km.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: km.demolition,
        farmField: km.farming,
        woods: km.woodcutting
      },
      XV = Am.flatMap(((rr, Wr) => rr.map(((rr, or) => ({
        tile: rr,
        x: 1 + 3 * or,
        z: 1 + 3 * Wr
      }))))),
      nV = XV.flatMap((rr => {
        let {
          tile: Wr,
          x: or,
          z: mr
        } = rr;
        return "residential" === Wr.kind ? [] : [{
          tile: Wr,
          x: or,
          z: mr
        }]
      })),
      SV = XV.flatMap((rr => {
        let {
          tile: Wr,
          x: or,
          z: mr
        } = rr;
        return "residential" === Wr.kind ? [{
          name: Wr.name,
          x: or,
          z: mr
        }] : []
      })),
      EV = [...fx.eastWest, ...fx.northSouth],
      BV = {
        "--greenville-sewers-fog": 32 / (2 * am) * 100 + "%"
      },
      NV = {
        "--greenville-map-tile": 2 / mV * 100 + "cqw"
      };

    function UV(rr, Wr) {
      return {
        left: (mV - rr) / mV * 100 + "%",
        top: Wr / mV * 100 + "%"
      }
    }

    function zV(rr) {
      let {
        axis: Wr,
        line: or
      } = rr;
      const mr = .3,
        xr = 3 * or + mr,
        Vr = mV - .6;
      return "eastWest" === Wr ? {
        x: mr,
        y: xr,
        width: Vr,
        height: .4
      } : {
        x: xr,
        y: mr,
        width: .4,
        height: Vr
      }
    }

    function DV(rr) {
      let {
        controller: Wr,
        full: or = !1
      } = rr;
      const mr = or ? Wr.fullMap : Wr.minimap;
      (0, Dr.i)(jx, null), (0, Dr.i)(Px, null);
      const xr = Wr.isInSewers(),
        {
          plots: Vr,
          animate: Zr
        } = Wr.getPlots(),
        {
          city: dr
        } = Wr.map;
      return (0, Lr.jsxs)("div", {
        className: Br()("GreenvilleNavMap", {
          Full: or,
          Sewers: xr
        }),
        style: or ? NV : void 0,
        children: [(0, Lr.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: mr.mountWorld,
          children: (0, Lr.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [dr && (0, Lr.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${mV} ${mV}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Lr.jsxs)("g", {
                transform: xV,
                children: [(0, Lr.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: mV,
                  height: mV
                }), EV.map((rr => (0, Lr.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...zV(rr)
                }, rr.name))), nV.map((rr => {
                  let {
                    tile: Wr,
                    x: or,
                    z: mr
                  } = rr;
                  return (0, Lr.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Wr.district,
                    x: or,
                    y: mr,
                    width: 2,
                    height: 2
                  }, Wr.district)
                })), Vr.map((rr => (0, Lr.jsx)(LV, {
                  plot: rr,
                  animate: Zr
                }, rr.plotId)))]
              })
            }), (0, Lr.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: mr.mountTerrain
            }), dr && (0, Lr.jsxs)(Lr.Fragment, {
              children: [(0, Lr.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${mV} ${mV}`,
                preserveAspectRatio: "none",
                children: (0, Lr.jsx)("g", {
                  transform: xV,
                  children: Vr.map((rr => (0, Lr.jsx)("rect", {
                    className: Br()("GreenvilleNavLot", {
                      Vacant: "vacant" === rr.state,
                      Loading: "loading" === rr.state,
                      Mine: rr.mine
                    }),
                    x: rr.chunkX + VV,
                    y: rr.chunkZ + VV,
                    width: .84,
                    height: .84
                  }, rr.plotId)))
                })
              }), xr && (0, Lr.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: vx,
                alt: "",
                draggable: !1
              }), nV.map((rr => {
                let {
                  tile: Wr,
                  x: or,
                  z: mr
                } = rr;
                const xr = RV[Wr.district];
                return xr && (0, Lr.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: UV(or + 1, mr + 1),
                  children: (0, Lr.jsx)(Ur.b, {
                    itemName: xr,
                    amount: 0
                  })
                }, Wr.district)
              })), or && (0, Lr.jsx)(pV, {}), (0, Lr.jsx)(KV, {
                controller: Wr
              })]
            }), (0, Lr.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: mr.mountArrow,
              children: [xr && (0, Lr.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: BV
              }), (0, Lr.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Lr.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Lr.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Vr.map((rr => rr.mine && (0, Lr.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: UV(rr.chunkX + .5, rr.chunkZ + ("north" === rr.facing ? 0 : 1)),
              children: (0, Lr.jsx)(KW.e, {
                name: "house"
              })
            }, rr.plotId)))]
          })
        }), !or && (0, Lr.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Wr.minimap.mountGoal,
          children: (0, Lr.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Lr.jsx)(KW.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function pV() {
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [nV.map((rr => {
          let {
            tile: Wr,
            x: or,
            z: mr
          } = rr;
          return (0, Lr.jsx)("span", {
            className: Br()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Wr.district in RV
            }),
            style: UV(or + 1, mr + 1),
            children: fm[Wr.district]
          }, Wr.district)
        })), SV.map((rr => {
          let {
            name: Wr,
            x: or,
            z: mr
          } = rr;
          return (0, Lr.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: UV(or + 1, mr + 1),
            children: Wr
          }, Wr)
        }))]
      })
    }

    function KV(rr) {
      let {
        controller: Wr
      } = rr;
      return (0, Dr.i)(rV, null), (0, Lr.jsx)(Lr.Fragment, {
        children: Wr.getMarkers().map(((rr, Wr) => (0, Lr.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: UV(rr.x, rr.z),
          children: ["npc" === rr.kind && (0, Lr.jsx)(Mx.d, {
            icon: rr.face
          }), "place" === rr.kind && (0, Lr.jsx)(Ur.b, {
            itemName: gV[rr.place],
            amount: 0
          })]
        }, Wr)))
      })
    }
    const LV = (0, xr.memo)((function(rr) {
      let {
        plot: Wr,
        animate: or
      } = rr;
      const mr = (0, xr.useRef)(null),
        Vr = (0, xr.useRef)(Wr.state),
        Zr = (0, xr.useRef)(null);
      return (0, xr.useLayoutEffect)((() => {
        var rr;
        const xr = Vr.current;
        Vr.current = Wr.state, xr !== Wr.state && (null === (rr = Zr.current) || void 0 === rr || rr.cancel(), or && !(0, Xr.e)() && ("built" === Wr.state ? Zr.current = mr.current.animate(ZV, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Wr.state && (Zr.current = mr.current.animate(dV, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Wr.state]), (0, xr.useEffect)((() => () => {
        var rr;
        null === (rr = Zr.current) || void 0 === rr || rr.cancel()
      }), []), (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Wr.chunkX + VV,
          y: Wr.chunkZ + VV,
          width: .84,
          height: .84
        }), (0, Lr.jsx)("rect", {
          ref: mr,
          className: Br()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Wr.state,
            Built: "built" === Wr.state,
            Mine: Wr.mine
          }),
          x: Wr.chunkX + VV,
          y: Wr.chunkZ + VV,
          width: .84,
          height: .84
        })]
      })
    }));

    function lV(rr) {
      let {
        controller: Wr,
        nav: or
      } = rr;
      const mr = (0, Dr.i)(Lx, Wr.getView()),
        {
          t: Vr
        } = (0, hr.v)(),
        Zr = (0, xr.useRef)(null);
      return (0, Lr.jsx)(fW, {
        open: mr.open,
        onDismiss: Wr.dismiss,
        title: Vr("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Lr.jsxs)("div", {
          ref: Zr,
          className: "GreenvilleMapFrame",
          children: [(0, Lr.jsx)(DV, {
            controller: or,
            full: !0
          }), (0, Lr.jsx)(QV, {
            frame: Zr,
            nav: or
          })]
        })
      })
    }

    function QV(rr) {
      let {
        frame: Wr,
        nav: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)(), Vr = (0, ax.d)(Wr, !0, "", 1);
      return (0, xr.useEffect)((() => {
        or.setFullMapZoom(Vr.view)
      }), [or, Vr.view]), (0, Lr.jsx)(Fx.d, {
        zoom: Vr,
        zoomInLabel: mr("greenvilleGame:mapZoomIn"),
        zoomOutLabel: mr("greenvilleGame:mapZoomOut")
      })
    }
    var FV = or(1767);

    function aV(rr) {
      let {
        controller: Wr,
        onOpen: or
      } = rr;
      const [mr, Vr] = (0, xr.useState)((() => Wr.isMapShown()));
      (0, Dr.e)(Px, (() => {
        Vr(Wr.isMapShown())
      }));
      const Zr = (0, zr.d)(),
        {
          isTouchScreen: dr
        } = (0, Or.s)(["isTouchScreen"]),
        {
          t: Rr
        } = (0, hr.v)(),
        [gr, Xr] = (0, xr.useState)(null);
      return function(rr) {
        (0, xr.useLayoutEffect)((() => {
          if (!rr) return;
          const Wr = rr.closest(".GreenvilleHudColumnStack"),
            or = new ResizeObserver((() => {
              rr.offsetWidth > 0 && Wr.style.setProperty("--greenville-map-width", `${rr.offsetWidth}px`)
            }));
          return or.observe(rr), () => {
            or.disconnect()
          }
        }), [rr])
      }(gr), (0, Lr.jsx)("div", {
        className: Br()("GreenvilleNavRoom", {
          Hidden: Zr || !mr
        }),
        children: (0, Lr.jsxs)("button", {
          ref: Xr,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Rr("greenvilleGame:map"),
          ...(0, FV.f)(or, "pointerup"),
          onMouseDown: rr => {
            rr.preventDefault()
          },
          children: [(0, Lr.jsx)(DV, {
            controller: Wr
          }), (0, Lr.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [dr && (0, Lr.jsx)(KW.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !dr && (0, Lr.jsx)(kr.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const CV = or.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      AV = or.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      fV = {
        area: tx,
        imageUrl: CV,
        city: !0
      },
      wV = {
        area: Ix,
        imageUrl: AV,
        city: !1
      };

    function OV(rr) {
      return rr >= 75 ? "face-smile" : rr >= 50 ? "face-diagonal-mouth" : rr >= 25 ? "face-worried" : "face-dizzy"
    }

    function kV(rr) {
      const Wr = Math.round(rr);
      return `${Wr>0?"+":""}${Wr}%`
    }

    function hV(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(nm, null);
      const or = Wr.getMood();
      return or ? (0, Lr.jsx)(Nr.d, {
        placement: "statBars",
        children: (0, Lr.jsx)(cV, {
          mood: or
        })
      }) : null
    }

    function cV(rr) {
      let {
        mood: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)(), mr = function(rr) {
        const [, Wr] = (0, xr.useState)(0);
        return (0, xr.useEffect)((() => {
          const or = rr - performance.now();
          if (or <= 0) return;
          const mr = window.setTimeout((() => {
            Wr((rr => rr + 1))
          }), or);
          return () => {
            window.clearTimeout(mr)
          }
        }), [rr]), rr > performance.now()
      }(Wr.restedEndsAt), {
        energy: Vr,
        breakEvenEnergy: Zr,
        luckPercent: dr
      } = Wr, Rr = null !== dr && void 0 !== dr ? dr : Wr.earningsPercent;
      return (0, Lr.jsxs)("div", {
        className: Br()("GreenvilleMoodChip", {
          Exhausted: Vr < 25,
          Rested: mr,
          Tired: !mr && Vr < Zr && Vr >= 25,
          Drained: !mr && Vr < 25
        }),
        role: "img",
        "aria-label": or("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Vr)
        }),
        children: [(0, Lr.jsx)(KW.e, {
          name: OV(Vr),
          className: "GreenvilleMoodChipFace"
        }), mr && (0, Lr.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: or("greenvilleGame:moodRestedGlyph")
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Zr}%`
          },
          children: [(0, Lr.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Lr.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Vr))/100})`
              }
            })
          }), (0, Lr.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === dr && (0, Lr.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Lr.jsx)(Ur.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Lr.jsxs)("span", {
          className: Br()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Rr) > 0,
            Negative: Math.round(Rr) < 0
          }),
          children: [null !== dr && (0, Lr.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: or("greenvilleGame:luck")
          }), kV(Rr)]
        }), Wr.adBoosted && (0, Lr.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Lr.jsx)(KW.e, {
            name: "bolt"
          })
        })]
      })
    }

    function bV(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(Xm, null);
      const or = Wr.getPlace();
      return "hudHome" !== (null === or || void 0 === or ? void 0 : or.kind) || null === or.runStartedAt ? null : (0, Lr.jsx)(Nr.d, {
        placement: "topCentre",
        children: (0, Lr.jsx)(GV, {
          startedAt: or.runStartedAt
        })
      })
    }

    function GV(rr) {
      let {
        startedAt: Wr
      } = rr;
      const or = Math.max(0, Math.floor(-(0, rx.g)(Wr)));
      return (0, Lr.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Lr.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(or / 60), ":", String(or % 60).padStart(2, "0")]
        })
      })
    }
    const tV = "greenvilleSmugglerView",
      eV = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class IV extends UW {
      constructor(rr, Wr, or, mr) {
        super(eV, rr, Wr), this.onBought = mr, this.purchases = void 0, this.day = 0, this.select = rr => {
          this.set({
            ...this.getView(),
            selected: rr
          })
        }, this.buy = rr => {
          const Wr = this.getView();
          Wr.open && this.purchases.Mn() && !Wr.soldOutSlots.includes(rr) && this.purchases.push([this.day, rr])
        }, this.purchases = new BW(((rr, Wr) => {
          let [mr, xr] = rr;
          or(mr, xr, Wr)
        }), (() => {}))
      }
      Tn(rr) {
        if ("close" === rr[0]) return void this.close();
        const [Wr, or, mr, xr, Vr, Zr] = rr;
        null !== Zr && this.purchases.takeAnswer(Zr[0]);
        const dr = this.getView();
        if ("update" === Wr && !dr.open) return;
        this.day = or;
        const Rr = mr.findIndex(((rr, Wr) => !Vr.includes(Wr)));
        let gr = "update" === Wr ? dr : eV;
        if (null !== Zr) {
          const [, rr, Wr] = Zr;
          gr = {
            statusKey: null === rr ? Wr : "greenvilleGame:smugglerBought",
            boughtSlot: rr
          }
        }
        const Xr = {
          open: !0,
          deals: mr,
          soldOutSlots: Vr,
          selected: dr.open ? dr.selected : Math.max(0, Rr),
          rotatesAtMs: Date.now() + xr,
          statusKey: gr.statusKey,
          boughtSlot: gr.boughtSlot
        };
        "open" === Wr ? this.show(Xr) : this.set(Xr), null !== Zr && null !== Zr[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vV = or(64393);
    const MV = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function JV(rr) {
      let {
        deal: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)(), [mr, xr] = Wr;
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: [(0, Lr.jsx)(CW, {
          item: mr
        }), xr > 1 && ` ${or("greenvilleGame:smugglerAmount",{amount:xr})}`]
      })
    }

    function qV(rr, Wr) {
      return rr.boughtSlot === Wr ? "bought" : rr.soldOutSlots.includes(Wr) ? "soldOut" : "forSale"
    }

    function HV(rr) {
      let [, , Wr, or] = rr;
      return Wr < or
    }

    function uV(rr) {
      let {
        state: Wr,
        deal: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(Lr.Fragment, {
        children: ["bought" === Wr && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: mr("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Wr && (0, Lr.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: mr("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Wr && HV(or) && (0, Lr.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Lr.jsx)(KW.e, {
            name: "cloud-fog"
          }), mr("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const TV = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function YV(rr) {
      let {
        view: Wr,
        gold: or,
        controller: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), Vr = Wr.selected, Zr = Wr.deals[Vr], [dr, , Rr, gr] = Zr, Xr = qV(Wr, Vr), nr = Rr > or;
      return (0, Lr.jsxs)(hW, {
        icon: (0, Lr.jsx)(AW, {
          item: dr
        }),
        name: (0, Lr.jsx)(JV, {
          deal: Zr
        }),
        badges: (0, Lr.jsx)(uV, {
          state: Xr,
          deal: Zr
        }),
        children: [(0, Lr.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Lr.jsxs)("div", {
            children: [(0, Lr.jsx)("dt", {
              children: xr("greenvilleGame:smugglerPrice")
            }), (0, Lr.jsx)("dd", {
              children: (0, Lr.jsx)(Wo, {
                amount: Rr,
                fullAmount: "forSale" === Xr ? gr : Rr,
                held: "forSale" === Xr ? or : void 0
              })
            })]
          })
        }), (0, Lr.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Xr && nr && (0, Lr.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: xr("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Lr.jsx)(LW.n, {
            disabled: "forSale" !== Xr || nr,
            onClick: () => {
              mr.buy(Vr)
            },
            children: xr(TV[Xr])
          })]
        })]
      })
    }

    function sV(rr) {
      var Wr;
      let {
        controller: or
      } = rr;
      const mr = (0, Dr.i)(tV, or.getView()),
        xr = VW(),
        {
          t: Vr
        } = (0, hr.v)(),
        Zr = (0, vV.b)(MV, mr.rotatesAtMs, mr.open);
      return 0 === mr.deals.length ? null : (0, Lr.jsxs)(fW, {
        open: mr.open,
        onDismiss: or.dismiss,
        title: Vr("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Lr.jsx)(mo, {
          children: (0, Lr.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zr
          })
        }),
        status: {
          speaker: Vr("greenvilleGame:smugglerName"),
          line: Vr(null !== (Wr = mr.statusKey) && void 0 !== Wr ? Wr : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Lr.jsx)(OW, {
          roomy: !0,
          children: mr.deals.map(((rr, Wr) => {
            const [Vr, , Zr] = rr, dr = qV(mr, Wr);
            return (0, Lr.jsxs)(kW, {
              icon: (0, Lr.jsx)(AW, {
                item: Vr
              }),
              name: (0, Lr.jsx)(JV, {
                deal: rr
              }),
              selected: Wr === mr.selected,
              locked: "soldOut" === dr,
              className: Br()("GreenvilleSmugglerPocket", {
                Bought: "bought" === dr
              }),
              onSelect: () => {
                or.select(Wr)
              },
              children: [(0, Lr.jsx)(uV, {
                state: dr,
                deal: rr
              }), (0, Lr.jsx)(Wo, {
                amount: Zr,
                held: "forSale" === dr ? xr : void 0,
                inTile: !0
              })]
            }, Wr)
          }))
        }), (0, Lr.jsx)(YV, {
          view: mr,
          gold: xr,
          controller: or
        })]
      })
    }
    var yV = or(37595);
    const iV = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      PV = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function jV(rr) {
      return rr ? `${rr.number}|${rr.street.name}` : ""
    }

    function rZ(rr) {
      let {
        address: Wr,
        large: or,
        rootRef: mr
      } = rr;
      const Vr = function(rr) {
          switch (rr.kind) {
            case "junction":
              return [{
                street: rr.along,
                number: null
              }, {
                street: rr.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: rr.street,
                number: rr.number
              }, null];
            case "street":
              return [{
                street: rr.street,
                number: rr.block
              }, null]
          }
        }(Wr),
        Zr = or && "plot" === Wr.kind ? Wr.neighbourhood : null,
        dr = (0, xr.useRef)(null),
        Rr = (0, xr.useRef)(null),
        gr = (0, xr.useRef)(Vr),
        nr = (0, xr.useRef)({
          large: or,
          top: 0,
          height: 0
        }),
        Sr = (0, xr.useRef)([]),
        Er = (0, xr.useRef)(null);
      (0, xr.useLayoutEffect)((() => {
        const rr = gr.current;
        if (gr.current = Vr, (0, Xr.e)()) return;
        const Wr = [];
        if (jV(rr[0]) !== jV(Vr[0]) && Wr.push(dr.current.animate(iV, {
            duration: 180,
            easing: "ease-out"
          })), Vr[1] && !rr[1] && Wr.push(Rr.current.animate(PV, {
            duration: 220,
            easing: "ease-out"
          })), Wr.length > 0) {
          for (const rr of Sr.current) rr.cancel();
          Sr.current = Wr
        }
      }), [jV(Vr[0]), jV(Vr[1])]), (0, xr.useLayoutEffect)((() => {
        var rr;
        const Wr = mr.current,
          xr = nr.current;
        nr.current = {
          large: or,
          top: Wr.offsetTop,
          height: Wr.offsetHeight
        }, xr.large === or || 0 === xr.height || 0 === Wr.offsetHeight || (0, Xr.e)() || (null === (rr = Er.current) || void 0 === rr || rr.cancel(), Er.current = Wr.animate([{
          transform: `translateY(${xr.top-Wr.offsetTop}px) scale(${xr.height/Wr.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [or, Zr, jV(Vr[0]), jV(Vr[1])]), (0, xr.useEffect)((() => {
        const rr = mr.current,
          Wr = new ResizeObserver((() => {
            nr.current = {
              ...nr.current,
              top: rr.offsetTop,
              height: rr.offsetHeight
            }
          }));
        return Wr.observe(rr.parentElement), () => {
          var rr;
          Wr.disconnect();
          for (const Wr of Sr.current) Wr.cancel();
          null === (rr = Er.current) || void 0 === rr || rr.cancel()
        }
      }), [mr]);
      const [Nr, Ur] = Vr;
      return (0, Lr.jsxs)("div", {
        ref: mr,
        className: Br()("GreenvilleNavSign", {
          Large: or
        }),
        children: [(0, Lr.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Zr && (0, Lr.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Zr
          }), (0, Lr.jsx)(WZ, {
            blade: Nr,
            textRef: dr
          })]
        }), Ur && (0, Lr.jsx)("div", {
          ref: Rr,
          className: "GreenvilleNavBlade",
          children: (0, Lr.jsx)(WZ, {
            blade: Ur
          })
        })]
      })
    }

    function WZ(rr) {
      let {
        blade: Wr,
        textRef: or
      } = rr;
      return (0, Lr.jsxs)("span", {
        ref: or,
        className: "GreenvilleNavBladeText",
        children: [null !== Wr.number && (0, Lr.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Wr.number
        }), (0, Lr.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Wr.street.shortName, " ", (0, Lr.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Wr.street.suffix
          })]
        })]
      })
    }
    const oZ = "4rem",
      mZ = `translateY(${oZ}) scale(1.4)`,
      xZ = [{
        transform: mZ,
        opacity: 0
      }, {
        transform: mZ,
        opacity: 1,
        offset: .12
      }, {
        transform: mZ,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      VZ = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function ZZ(rr) {
      var Wr;
      let {
        controller: or,
        nav: mr
      } = rr;
      (0, Dr.i)(Xm, null), (0, Dr.i)(Px, null);
      const {
        t: Vr
      } = (0, hr.v)(), Zr = (0, zr.d)(), dr = (0, xr.useRef)(null), Rr = (0, xr.useRef)(null), gr = (0, xr.useRef)(null), nr = (0, xr.useRef)(null), Sr = (0, xr.useRef)(null), Er = (0, xr.useRef)(null), Br = (0, ro.j)("hiddenPlayerNames"), [Ur, pr] = (0, xr.useState)(null), {
        top: Kr,
        bottom: lr,
        belowToasts: Qr
      } = (0, yV.G)(Ur, Ur, !1, !0), Fr = or.getPlace(), ar = mr.getAddress(), Cr = mr.isInSewers(), Ar = Fr && function(rr, Wr, or, mr, xr) {
        if (mr) return {
          key: "sewers",
          name: rr("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Wr.kind) {
          case "hudTown":
            return "city" !== Wr.place ? {
              key: Wr.place,
              name: rr(`greenvilleGame:${Wr.place}`),
              eyebrow: null
            } : "tile" === or.kind ? {
              key: `place|${fm[or.district]}`,
              name: fm[or.district],
              eyebrow: null
            } : "outside" === or.kind ? {
              key: "city|outside",
              name: rr("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const or = cm(rr, Wr.place);
            return {
              key: `place|${or}`,
              name: or,
              eyebrow: null
            }
          }
          case "hudHome": {
            const or = Wr.isOwner ? rr("greenvilleGame:placeYourHouse") : rr("greenvilleGame:homePlayersHouse", {
                player: (0, Dm.e)(Wr.ownerName, xr)
              }),
              mr = `home|${Wr.ownerName}|${Wr.houseName}`;
            return null === Wr.houseName ? {
              key: mr,
              name: or,
              eyebrow: null
            } : {
              key: mr,
              name: Wr.houseName,
              eyebrow: or
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: rr("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Vr, Fr, ar, Cr, Br), fr = Ar ? Ar.key : null;
      (0, xr.useLayoutEffect)((() => {
        var rr, Wr, or, mr;
        if (null === fr) return null === (or = nr.current) || void 0 === or || or.cancel(), void(null === (mr = Sr.current) || void 0 === mr || mr.cancel());
        if (dr.current === fr) return;
        if (dr.current = fr, Zr) return;
        const xr = (0, Xr.e)();
        null === (rr = nr.current) || void 0 === rr || rr.cancel(), nr.current = Rr.current.animate(xr ? VZ : xZ, {
          duration: xr ? 400 : 2200
        }), null === (Wr = Sr.current) || void 0 === Wr || Wr.cancel(), !xr && gr.current && (Sr.current = gr.current.animate(function(rr) {
          const Wr = `0 calc(${oZ} + ${(1.4-1)*rr}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Wr,
            offset: .12
          }, {
            translate: Wr,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Rr.current.offsetHeight), {
          duration: 2200
        }))
      }), [fr]), (0, xr.useLayoutEffect)((() => () => {
        var rr, Wr;
        null === (rr = nr.current) || void 0 === rr || rr.cancel(), null === (Wr = Sr.current) || void 0 === Wr || Wr.cancel(), Nr.n.set(null)
      }), []);
      const wr = Ur && lr;
      if ((0, xr.useLayoutEffect)((() => {
          Nr.n.set(wr)
        }), [wr]), !Fr) return null;
      let Or = "outside" === ar.kind || Cr ? null : ar;
      return !Ar || "plot" !== ar.kind && "tile" !== ar.kind ? Ar && Or && (null === (Wr = Er.current) || void 0 === Wr ? void 0 : Wr.key) === Ar.key && (Or = Er.current.address) : Er.current = {
        key: Ar.key,
        address: ar
      }, (0, Lr.jsxs)("div", {
        ref: pr,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Kr ? void 0 : `${Kr}px`,
          "--greenville-toasts-clearance": null === Qr ? void 0 : `${Qr}px`
        },
        children: [Ar && (0, Lr.jsx)(dZ, {
          title: Ar,
          tagRef: Rr,
          job: Cr || "hudJob" !== Fr.kind ? null : Fr,
          home: Cr || "hudHome" !== Fr.kind ? null : Fr,
          sewers: Cr
        }), Or && (0, Lr.jsx)(rZ, {
          address: Or,
          large: !Ar,
          rootRef: gr
        })]
      })
    }

    function dZ(rr) {
      let {
        title: Wr,
        tagRef: or,
        job: mr,
        home: xr,
        sewers: Vr
      } = rr;
      return (0, Lr.jsxs)("div", {
        ref: or,
        className: Br()("GreenvillePlaceTag", {
          Sewers: Vr
        }),
        role: "status",
        children: [null !== Wr.eyebrow && (0, Lr.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Wr.eyebrow
        }), (0, Lr.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Wr.name
        }), mr && (0, Lr.jsx)(RZ, {
          job: mr
        }), xr && (0, Lr.jsx)(XZ, {
          home: xr
        })]
      })
    }

    function RZ(rr) {
      let {
        job: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)(), {
        level: mr,
        expInto: xr,
        expNeeded: Vr
      } = Wr, Zr = 0 === Vr;
      return (0, Lr.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Lr.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Lr.jsx)(Ur.b, {
            itemName: km[Wr.job],
            amount: 0
          })
        }), (0, Lr.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: or("greenvilleGame:levelShort", {
            level: mr
          })
        }), (0, Lr.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Zr ? 100 : Math.round(xr / Vr * 100),
          children: (0, Lr.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Zr?1:Math.min(1,xr/Vr)})`
            }
          })
        }), !Zr && (0, Lr.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, rW.f)(xr), "/", (0, rW.f)(Vr)]
        }), Zr && (0, Lr.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: or("greenvilleGame:levelMax")
        }), null !== Wr.status && (0, Lr.jsx)(gZ, {
          status: Wr.status
        })]
      })
    }

    function gZ(rr) {
      let {
        status: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      switch (Wr.kind) {
        case "hudTier":
          return (0, Lr.jsxs)("span", {
            className: Br()("GreenvillePlaceChip", {
              Locked: Wr.locked
            }),
            children: [Wr.locked && (0, Lr.jsx)(KW.e, {
              name: "lock"
            }), or(`greenvilleGame:${Wr.tierKey}`)]
          });
        case "hudBay":
          return (0, Lr.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [or("greenvilleGame:demolitionBayObject", {
              material: or(`greenvilleGame:${Wr.materialKey}`),
              object: or(`greenvilleGame:${Wr.objectKey}`)
            }), (0, Lr.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Lr.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Wr.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Lr.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: or("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Lr.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: or("greenvilleGame:farmGoldenChance", {
              percent: Wr.goldenPercent
            })
          })
      }
    }

    function XZ(rr) {
      let {
        home: Wr
      } = rr;
      const {
        t: or
      } = (0, hr.v)();
      return Wr.pvp || Wr.parkour || !Wr.visitorsAllowed ? (0, Lr.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Wr.pvp && (0, Lr.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: or("greenvilleGame:houseChipPvp")
        }), Wr.parkour && (0, Lr.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: or("greenvilleGame:houseChipParkour")
        }), !Wr.visitorsAllowed && (0, Lr.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Lr.jsx)(KW.e, {
            name: "lock"
          }), or("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const nZ = "greenvilleTutorialView",
      SZ = "target",
      EZ = "home",
      BZ = SW.b + 1e4,
      NZ = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function UZ(rr) {
      return null === rr ? "" : "jobs" === rr.kind ? rr.kind : `${rr.owner}|${rr.lineKey}|${rr.action}`
    }
    class zZ {
      constructor(rr, Wr, or, mr, xr) {
        this.markers = rr, this.Un = Wr, this.send = or, this.celebrate = mr, this.nav = xr, this.view = NZ, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = rr => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: rr
          })
        }, this.skip = rr => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: rr
          })
        }, this.OE = rr => {
          const Wr = this.view.picker;
          null === Wr || Wr.movingIn || rr === this.getLatestHouse() || (this.tries.push(rr), this.set({
            ...this.view,
            picker: {
              ...Wr,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const rr = this.view.picker;
          null === rr || rr.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, BZ), this.set({
            ...this.view,
            picker: {
              ...rr,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const rr = this.view.picker;
          null !== rr && this.set({
            ...this.view,
            picker: {
              ...rr,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const rr = this.view.picker;
          null !== rr && void 0 !== rr && rr.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...rr,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new BW(((rr, Wr) => {
          or({
            tutorialAction: "try",
            tutorialHouse: rr,
            greenvilleHouseTryRequestId: Wr
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Tn(rr) {
        switch (rr[0]) {
          case "tutCard": {
            const [, Wr, or, mr, xr, Vr, Zr, dr, Rr] = rr;
            this.setCard({
              kind: "step",
              owner: Wr,
              lineKey: or,
              byDevice: mr,
              count: xr,
              goal: Vr,
              action: Zr,
              target: dr && {
                x: dr[0],
                y: dr[1],
                z: dr[2],
                labelKey: dr[3]
              },
              skippable: Rr
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: rr[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Wr;
            const [, or, mr, xr] = rr, Vr = this.view.picker;
            null !== xr && this.tries.takeAnswer(xr), this.confirmedHouse = mr, this.set({
              ...this.view,
              picker: {
                houses: or.map((rr => {
                  let [Wr, or, mr] = rr;
                  return {
                    schemName: Wr,
                    icon: or,
                    titleKey: mr
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.movingIn) && void 0 !== Wr && Wr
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
            this.celebrate(rr[1], rr[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: rr[1]
            })
        }
      }
      getTarget() {
        const rr = this.view.card;
        return "step" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const rr = this.nav.getHomeGate(),
          Wr = this.getTarget();
        return null === rr || Wr && Math.hypot(Wr.x - rr[0], Wr.z - rr[1]) < 12 ? null : rr
      }
      frame(rr, Wr) {
        if (this.markers.setRender(rr), !this.markers.hasMarkers()) return;
        const or = this.getTarget();
        or && this.markers.update(SZ, or.x, or.y + 1, or.z, Wr);
        const mr = Wr && this.getShownHome();
        mr && this.markers.update(EZ, mr[0], 2, mr[1], Wr)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(rr) {
        UZ(rr) !== UZ(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: rr
        });
        const Wr = this.getTarget();
        this.nav.setGoal(Wr && {
          x: Wr.x,
          z: Wr.z
        })
      }
      set(rr) {
        this.view = rr, this.Un(rr)
      }
      press(rr) {
        const Wr = JSON.stringify(rr);
        this.pressed.has(Wr) || (this.pressed.set(Wr, setTimeout((() => {
          this.pressed.delete(Wr)
        }), 3e3)), this.send(rr))
      }
      forgetPresses() {
        for (const rr of this.pressed.values()) clearTimeout(rr);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var rr;
        return null !== (rr = this.tries.getPending().at(-1)) && void 0 !== rr ? rr : this.confirmedHouse
      }
    }
    const DZ = "GreenvilleHousePickerTitle";

    function pZ() {}

    function KZ(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(nZ, null);
      const or = Wr.getView().picker;
      return (0, Lr.jsx)(aW.c, {
        show: null !== or,
        forcePointerUnlock: null !== or,
        close: pZ,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== or && (0, Lr.jsx)(LZ, {
          picker: or,
          controller: Wr
        })
      })
    }

    function LZ(rr) {
      let {
        picker: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, hr.v)();
      return (0, Lr.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": DZ,
        children: [(0, Lr.jsx)("h2", {
          id: DZ,
          className: "GreenvilleHousePickerTitle",
          children: mr("greenvilleGame:tutPickerTitle")
        }), (0, Lr.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Wr.houses.map((rr => {
            let {
              schemName: xr,
              icon: Vr,
              titleKey: Zr
            } = rr;
            const dr = xr === Wr.selected;
            return (0, Lr.jsxs)("button", {
              type: "button",
              className: Br()("GreenvilleHousePickerHouse", {
                Selected: dr
              }),
              "aria-pressed": dr,
              disabled: Wr.movingIn,
              "data-pad-default-focus": dr || void 0,
              onClick: () => {
                or.OE(xr)
              },
              children: [(0, Lr.jsx)("img", {
                src: `/textures/games/greenville/${Vr}`,
                alt: "",
                draggable: !1
              }), (0, Lr.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: mr(`greenvilleGame:${Zr}`)
              })]
            }, xr)
          }))
        }), (0, Lr.jsx)(LW.n, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Wr.movingIn,
          onClick: or.moveIn,
          children: mr("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var lZ = or(64061),
      QZ = or(1920),
      FZ = or(2680),
      aZ = or(5960);

    function CZ(rr, Wr, or, mr, Vr) {
      const Zr = Vr ? null : mr,
        {
          isTouchScreen: dr
        } = (0, Or.s)(["isTouchScreen"]),
        Rr = (0, zr.d)(),
        gr = (0, xr.useRef)(1 / 0),
        Xr = Wr => () => {
          performance.now() >= gr.current && !(0, QZ.p)() && null === rr.getView().picker && Wr()
        },
        nr = !dr && !Rr && (null !== or || null !== Zr),
        Sr = (0, aZ.e)("hudCard", nr ? {
          yes: or && Xr(or),
          no: Zr && Xr(Zr)
        } : null);
      return (0, xr.useLayoutEffect)((() => {
        gr.current = Sr ? performance.now() + FZ.s : 1 / 0
      }), [Sr, Wr]), Sr
    }

    function AZ(rr) {
      let {
        keyCode: Wr
      } = rr;
      return (0, Lr.jsx)(kr.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Wr,
        padHidesKey: !0
      })
    }
    const fZ = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      wZ = new zm.d;

    function OZ() {
      const [rr, Wr] = (0, xr.useState)(null);
      return (0, xr.useLayoutEffect)((() => rr ? wZ.claim(rr) : void 0), [rr]), (0, Lr.jsx)("div", {
        ref: Wr,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function kZ(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(nZ, null);
      const or = (0, Um.i)(Nm.g),
        mr = (0, Nr.r)("topCentre"),
        Vr = (0, zm.h)(wZ),
        Zr = or ? Vr : mr,
        [dr] = (0, xr.useState)((() => {
          const rr = document.createElement("div");
          return rr.style.display = "contents", rr
        }));
      (0, xr.useLayoutEffect)((() => {
        if (Zr) return Zr.append(dr), () => {
          dr.remove()
        }
      }), [Zr, dr]);
      const Rr = Wr.getView().card;
      return Zr && (0, wr.createPortal)((0, Lr.jsxs)(Lr.Fragment, {
        children: ["step" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) && (0, Lr.jsx)(hZ, {
          card: Rr,
          controller: Wr,
          wide: !or
        }), "jobs" === (null === Rr || void 0 === Rr ? void 0 : Rr.kind) && (0, Lr.jsx)(cZ, {
          card: Rr,
          controller: Wr,
          wide: !or
        })]
      }), dr)
    }

    function hZ(rr) {
      let {
        card: Wr,
        controller: or,
        wide: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), {
        isTouchScreen: Vr
      } = (0, Or.s)(["isTouchScreen"]), Zr = xr(`greenvilleGame:${Wr.lineKey}${Wr.byDevice&&Vr?"Touch":""}`, {
        count: (0, rW.f)(Wr.count),
        goal: (0, rW.f)(Wr.goal),
        target: Wr.target && xr(Wr.target.labelKey)
      }), dr = Wr.goal > 0, Rr = Wr.skippable ? () => {
        or.skip(Wr.owner)
      } : null, gr = GZ(), Xr = CZ(or, UZ(Wr), "go" === Wr.action ? or.go : null, Rr, gr.compact), nr = "go" === Wr.action && (0, Lr.jsxs)(LW.n, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: or.go,
        children: [xr("greenvilleGame:tutGo"), Xr && (0, Lr.jsx)(AZ, {
          keyCode: "KeyY"
        })]
      });
      return (0, Lr.jsx)(tZ, {
        wide: mr,
        fold: gr,
        heading: (0, Lr.jsxs)(Lr.Fragment, {
          children: [(0, Lr.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Zr
          }), dr && (0, Lr.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, rW.f)(Math.min(Wr.count, Wr.goal)), "/", (0, rW.f)(Wr.goal)]
          })]
        }),
        compactAction: nr,
        body: dr && (0, Lr.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Lr.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Wr.count/Wr.goal)}%`
            }
          })
        }),
        actions: (nr || Rr) && (0, Lr.jsxs)(Lr.Fragment, {
          children: [nr, Rr && (0, Lr.jsx)(bZ, {
            owner: Wr.owner,
            skip: Rr,
            showKey: Xr
          })]
        })
      })
    }

    function cZ(rr) {
      let {
        card: Wr,
        controller: or,
        wide: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)(), Vr = () => {
        or.skip("guide")
      }, Zr = GZ(), dr = CZ(or, UZ(Wr), null, Vr, Zr.compact);
      return (0, Lr.jsx)(tZ, {
        wide: mr,
        fold: Zr,
        jobs: !0,
        heading: (0, Lr.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: xr("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Lr.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Wr.places.map((rr => (0, Lr.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Lr.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Lr.jsx)(Ur.b, {
                itemName: km[fZ[rr]],
                amount: 0
              })
            }), (0, Lr.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: cm(xr, rr)
            }), (0, Lr.jsx)(LW.n, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                or.goTo(rr)
              },
              children: xr("greenvilleGame:tutGo")
            })]
          }, rr)))
        }),
        actions: (0, Lr.jsx)(bZ, {
          owner: "guide",
          skip: Vr,
          showKey: dr
        })
      })
    }

    function bZ(rr) {
      let {
        owner: Wr,
        skip: or,
        showKey: mr
      } = rr;
      const {
        t: xr
      } = (0, hr.v)();
      return (0, Lr.jsxs)(LW.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: or,
        children: [xr("guide" === Wr ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), mr && (0, Lr.jsx)(AZ, {
          keyCode: "KeyX"
        })]
      })
    }

    function GZ() {
      const rr = (0, lZ.e)(),
        [Wr, or] = (0, xr.useState)(!1);
      return {
        phone: rr,
        expanded: Wr,
        setExpanded: or,
        compact: rr && !Wr
      }
    }

    function tZ(rr) {
      let {
        wide: Wr,
        fold: {
          phone: or,
          expanded: mr,
          setExpanded: xr,
          compact: Vr
        },
        jobs: Zr = !1,
        heading: dr,
        compactAction: Rr,
        body: gr,
        actions: Xr
      } = rr;
      return (0, Lr.jsxs)("div", {
        className: Br()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Wr,
          Jobs: Zr,
          Compact: Vr
        }),
        children: [(0, Lr.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Lr.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [or && (0, Lr.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": mr,
              ...(0, FV.f)((() => {
                xr(!mr)
              }), "pointerup"),
              children: [dr, (0, Lr.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: mr ? "\u25b4" : "\u25be"
              })]
            }), !or && dr, Vr && Rr]
          }), !Vr && gr]
        }), !Vr && Xr && (0, Lr.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Xr
        })]
      })
    }

    function eZ(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(nZ, null), (0, Dr.i)(jx, null);
      const {
        isTouchScreen: or
      } = (0, Or.s)(["isTouchScreen"]), {
        t: mr
      } = (0, hr.v)(), xr = Wr.getTarget(), Vr = Wr.getShownHome();
      return null === xr && null === Vr ? null : (0, Lr.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== xr && (0, Lr.jsx)(zx, {
          bind: Wr.markers.bindMarker(SZ),
          look: "house",
          label: mr(xr.labelKey),
          extra: or && (0, Lr.jsx)(KW.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Lr.jsx)(KW.e, {
            name: "flag"
          })
        }), null !== Vr && (0, Lr.jsx)(zx, {
          bind: Wr.markers.bindMarker(EZ),
          look: "house",
          label: mr("greenvilleGame:tutMarkHome"),
          children: (0, Lr.jsx)(KW.e, {
            name: "house"
          })
        })]
      })
    }
    var IZ = or(64402),
      vZ = or(64410);
    class MZ {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.muffle = or, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), rr.preloadSounds(["thunderRain"])
      }
      strike(rr, Wr, or) {
        const mr = this.api.getCameraPosition(),
          xr = Math.hypot(mr[0] - rr, mr[2] - Wr);
        if (xr > 160) return;
        if ("underground" !== this.muffle()) {
          var Vr;
          const rr = .55 * (1 - .6 * xr / 160) * (or ? .35 : 1);
          null === (Vr = this.flashAnimation) || void 0 === Vr || Vr.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: rr,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Zr = setTimeout((() => {
          this.thunders.delete(Zr), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - xr / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), xr / 60 * 1e3);
        this.thunders.add(Zr)
      }
      dispose() {
        var rr;
        null === (rr = this.flashAnimation) || void 0 === rr || rr.cancel(), this.flash.remove();
        for (const Wr of this.thunders) clearTimeout(Wr);
        this.thunders.clear()
      }
    }
    const JZ = {
        rain: {
          style: vZ.b,
          rate: .6
        },
        storm: {
          style: vZ.b,
          rate: 1
        },
        snow: {
          style: {
            ...vZ.d,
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
      qZ = "greenvilleWeatherView";
    class HZ {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.name = or, this.sound = null, rr.preloadSounds([or])
      }
      set(rr, Wr) {
        0 === rr ? this.stop() : this.sound ? this.sound.setRelativeVolume(rr).setMuffle(Wr) : this.sound = this.api.playSound(this.localPlayerId, this.name, rr, 1, void 0, !0).setMuffle(Wr)
      }
      stop() {
        var rr;
        null === (rr = this.sound) || void 0 === rr || rr.stop(), this.sound = null
      }
    }
    class uZ {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.publishWeather = or, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new MZ(rr, Wr, (() => this.muffle())), this.rain = new HZ(rr, Wr, "rainLoop"), this.roofPatter = new HZ(rr, Wr, "rainOnRoofLoop"), rr.prepareSoundMuffle("underground")
      }
      Tn(rr) {
        if ("weather" === rr[0]) this.weather = rr[1], this.publishWeather(this.weather);
        else if ("lightning" === rr[0]) {
          var Wr, or;
          this.lightning.strike(rr[1], rr[2], null !== (Wr = null === (or = this.precipitation) || void 0 === or ? void 0 : or.isRoofed()) && void 0 !== Wr && Wr)
        } else this.inCabin = rr[1]
      }
      getWeather() {
        return this.weather
      }
      frame(rr, Wr) {
        this.inSewers = Wr;
        const or = performance.now(),
          mr = 0 === this.lastMs ? 0 : Math.min(or - this.lastMs, 250);
        if (this.lastMs = or, this.shown !== this.weather && 0 === this.strength) {
          var xr, Vr;
          this.shown = this.weather;
          const rr = null === (xr = JZ[this.shown]) || void 0 === xr ? void 0 : xr.style;
          var Zr;
          if (rr && rr !== (null === (Vr = this.precipitation) || void 0 === Vr ? void 0 : Vr.style)) null === (Zr = this.precipitation) || void 0 === Zr || Zr.dispose(), this.precipitation = new IZ.b(this.api, rr)
        }
        const dr = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = dr > this.strength ? Math.min(dr, this.strength + mr / 2e4) : Math.max(dr, this.strength - mr / 2e4);
        const Rr = JZ[this.shown];
        Rr && this.precipitation.onAfterRender(rr, this.strength * Rr.rate);
        const gr = (null === Rr || void 0 === Rr ? void 0 : Rr.style) === vZ.b ? this.strength * Rr.rate : 0;
        this.rain.set(.35 * gr, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * gr : 0, null)
      }
      dispose() {
        var rr;
        null === (rr = this.precipitation) || void 0 === rr || rr.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const TZ = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      YZ = {
        clear: TZ,
        rain: {
          ...TZ,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...TZ,
          deliveryGold: 1.5
        },
        snow: {
          ...TZ,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...TZ,
          smugglerPrice: .75
        }
      },
      sZ = {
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

    function yZ(rr) {
      let {
        controller: Wr
      } = rr;
      (0, Dr.i)(qZ, null);
      const {
        t: or
      } = (0, hr.v)(), mr = Wr ? Wr.getWeather() : "clear";
      if ("clear" === mr) return null;
      const {
        modifier: xr,
        icon: Vr,
        nameKey: Zr,
        perkKey: dr,
        perk: Rr
      } = sZ[mr], gr = or(dr, {
        percent: Math.round(100 * Math.abs(YZ[mr][Rr] - 1))
      });
      return (0, Lr.jsx)(Nr.d, {
        placement: "statBars",
        children: (0, Lr.jsxs)("div", {
          className: Br()("GreenvilleWeatherChip", xr),
          role: "img",
          "aria-label": `${or(Zr)}: ${gr}`,
          children: [(0, Lr.jsx)(KW.e, {
            name: Vr,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Lr.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: gr
          })]
        })
      })
    }
    const iZ = function(rr, Wr, or, mr) {
      let Xr, {
        localPlayerId: Er
      } = mr;
      const Br = new Jm((rr => {
          Vr.l.Un(Mm, rr)
        })),
        Nr = new Sr((rr => {
          Vr.l.Un(nr, rr)
        }), Br.holdFor),
        Ur = {
          onGain: () => {
            Xr.playSound(Er, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (rr, Wr) => {
            Xr.playSound(Er, "pickUp", .3, 1 + .5 * rr / Math.max(1, Wr - 1))
          }
        },
        zr = [],
        Dr = {
          open: rr => {
            for (const Wr of zr) Wr !== rr && Wr.onMenuClosed();
            (0, Rr.C)()
          },
          close: Rr.l,
          dismiss: Rr.o
        },
        pr = new Lo((rr => {
          Vr.l.Un(po, rr)
        }), Dr, ((rr, Wr) => {
          Xr.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: rr,
            greenvilleOreSellRequestId: Wr
          })
        })),
        Kr = new pW((rr => {
          Vr.l.Un(zW, rr)
        }), Dr, ((rr, Wr) => {
          Xr.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: rr,
            greenvilleDemolitionPickRequestId: Wr
          })
        })),
        Lr = new MW((rr => {
          Vr.l.Un(IW, rr)
        }), Dr, ((rr, Wr) => {
          Xr.sendMessageToServer("greenvilleGaragePick", {
            garageCar: rr,
            greenvilleGaragePickRequestId: Wr
          })
        })),
        lr = new jm((rr => {
          Vr.l.Un(ym, rr)
        })),
        Qr = new Sm((rr => {
          Vr.l.Un(Xm, rr)
        }), (rr => {
          Vr.l.Un(nm, rr)
        })),
        Fr = new oV(function(rr) {
          return "profIsland" === rr ? wV : fV
        }(or), (rr => {
          Vr.l.Un(Px, rr)
        }), (rr => {
          Vr.l.Un(jx, rr)
        }), (rr => {
          Vr.l.Un(rV, rr)
        })),
        ar = new Qx((rr => {
          Vr.l.Un(Lx, rr)
        }), Dr, Fr);
      let Cr = null,
        Ar = null,
        fr = null,
        wr = null;
      const Or = new PW((rr => {
          Vr.l.Un(yW, rr)
        }), (rr => {
          Vr.l.Un(iW, rr)
        }), Dr, (rr => {
          Xr.sendMessageToServer("greenvilleLumberAction", rr)
        })),
        kr = new Jo((rr => {
          Vr.l.Un(Io, rr)
        }), (rr => {
          Vr.l.Un(vo, rr)
        }), Dr, (rr => {
          Xr.sendMessageToServer("greenvilleFarmAction", rr)
        })),
        hr = new IV((rr => {
          Vr.l.Un(tV, rr)
        }), Dr, ((rr, Wr, or) => {
          Xr.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: rr,
            smugglerSlot: Wr,
            greenvilleSmuggleRequestId: or
          })
        }), (() => {
          (0, Zr.c)(Xr, Er)
        }));
      zr.push(pr, Kr, Lr, Or, kr, hr, ar);
      let cr = null,
        br = null,
        Gr = null;
      return {
        onCreate: rr => {
          Xr = rr, Fr.start(rr), Cr = new Kx(lr), Ar = new Sx(rr, lr), wr = or ? null : new uZ(rr, Er, (rr => {
            Vr.l.Un(qZ, rr)
          })), fr = new zZ(new gr.b(px, "greenvilleGame:marketDistance"), (rr => {
            Vr.l.Un(nZ, rr)
          }), (Wr => {
            rr.sendMessageToServer("greenvilleTutorialAction", Wr)
          }), Br.celebrate, Fr), cr = (0, Rr.P)((0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(ZZ, {
            controller: Qr,
            nav: Fr
          }), (0, xr.createElement)(yr, {
            controller: Nr
          }), (0, xr.createElement)(Tm, {
            controller: Br
          }), (0, xr.createElement)(Nx, {
            market: lr,
            markers: Cr
          }), (0, xr.createElement)(eZ, {
            controller: fr
          }), (0, xr.createElement)(KZ, {
            controller: fr
          }), (0, xr.createElement)(ox, {
            controller: lr
          }), (0, xr.createElement)(kZ, {
            controller: fr
          }), (0, xr.createElement)(hV, {
            controller: Qr
          }), (0, xr.createElement)(yZ, {
            controller: wr
          }), (0, xr.createElement)(bm, {
            controller: Qr
          }, (0, xr.createElement)(OZ), (0, xr.createElement)(aV, {
            controller: Fr,
            onOpen: ar.open
          }), (0, xr.createElement)(gW, {
            sounds: Ur
          }), (0, xr.createElement)(gm, {
            controller: kr
          }), (0, xr.createElement)(xx, {
            controller: lr
          }), (0, xr.createElement)(Do, {
            controller: Or
          })), (0, xr.createElement)(bV, {
            controller: Qr
          })), {
            content: (0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(Co, {
              controller: pr
            }), (0, xr.createElement)(eW, {
              controller: Kr
            }), (0, xr.createElement)(HW, {
              controller: Lr
            }), (0, xr.createElement)(zo, {
              controller: Or
            }), (0, xr.createElement)(dm, {
              controller: kr
            }), (0, xr.createElement)(sV, {
              controller: hr
            }), (0, xr.createElement)(lV, {
              controller: ar,
              nav: Fr
            })),
            onClose: () => {
              for (const rr of zr) rr.onMenuClosed()
            }
          }), br = (0, Rr.L)(ar.open), Gr = (0, dr.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ar.open
          })
        },
        onClose: () => {
          var rr;
          cr(), br(), Gr(), Fr.dispose(), Br.dispose(), Nr.dispose(), pr.dropPresses(), Kr.dropPresses(), Lr.dropPresses(), Cr.waypoints.dispose(), Ar.dispose(), Or.dropPresses(), kr.dropPresses(), fr.dispose(), hr.dropPresses(), null === (rr = wr) || void 0 === rr || rr.dispose()
        },
        onAfterRender: (rr, Wr) => {
          var or;
          const mr = Xr.getPositionView(Er);
          Cr.frame(Wr, mr), Ar.frame(), fr.frame(Wr, mr), Fr.frame(Wr, mr, Xr.isLocalPlayerInVehicle()), null === (or = wr) || void 0 === or || or.frame(Wr.cameraPosition, Fr.isInSewers())
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          "greenvilleBackpack" === rr ? Nr.Tn(Wr) : "greenvilleOreBuyer" === rr ? pr.Tn(Wr) : "greenvilleLumberMill" === rr ? Or.Tn(Wr) : "greenvilleDemolition" === rr ? Kr.Tn(Wr) : "greenvilleGarage" === rr ? Lr.Tn(Wr) : "greenvilleFarmBoard" === rr ? kr.Tn(Wr) : "greenvilleSmuggler" === rr ? hr.Tn(Wr) : "greenvilleMarket" === rr ? lr.Tn(Wr) : "greenvilleHud" === rr ? Qr.Tn(Wr) : "greenvilleLevelUp" === rr ? Br.Tn(Wr) : "greenvillePlots" === rr ? Fr.Tn(Wr) : "greenvilleMapMarkers" === rr ? Fr.receiveMarkers(Wr) : "greenvilleTutorial" === rr ? fr.Tn(Wr) : "greenvilleWeather" === rr && wr.Tn(Wr)
        }
      }
    }
  },
  64324: (rr, Wr, or) => {
    function mr(rr) {
      return document.querySelector(`.HotBar [data-inven-idx="${rr}"]`)
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  64061: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      e: () => dr,
      i: () => Zr
    });
    var mr = or(1099);
    const xr = "(max-height: 420px), (max-width: 650px)";

    function Vr() {
      return (0, mr.d)(xr)
    }

    function Zr(rr) {
      return (0, mr.j)(xr, rr)
    }

    function dr() {
      return (0, mr.g)(xr)
    }
  },
  64064: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr) {
      let Wr = mr.get(rr);
      return Wr || (Wr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, mr.set(rr, Wr)), Wr
    }

    function Vr(rr, Wr) {
      const or = xr(rr);
      or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
    }

    function Zr(rr, Wr, or) {
      const mr = xr(rr);
      mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
    }
  },
  41183: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr,
      f: () => Zr
    });
    var mr = or(11845);
    const xr = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Vr = [150, 150, 150],
      Zr = -2147483648;
    class dr {
      constructor(rr) {
        this.averages = rr, this.byId = new Map
      }
      get(rr) {
        var Wr, or, Zr, dr, Rr;
        const gr = this.byId.get(rr);
        if (void 0 !== gr) return gr;
        const Xr = null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : "",
          nr = Xr.split("|")[0],
          Sr = null !== (Zr = this.averages[Xr]) && void 0 !== Zr ? Zr : this.averages[nr],
          Er = null !== (dr = null !== (Rr = null === Sr || void 0 === Sr ? void 0 : Sr[0]) && void 0 !== Rr ? Rr : xr[nr]) && void 0 !== dr ? dr : 0 === (null === Sr || void 0 === Sr ? void 0 : Sr.length) ? null : Vr;
        return this.byId.set(rr, Er), Er
      }
      getDrawnIds() {
        const rr = new Uint8Array(65536);
        for (let Wr = 1; Wr < 65536; Wr++) void 0 !== mr.g[Wr] && null !== this.get(Wr) && (rr[Wr] = 1);
        return rr
      }
      drawPixel(rr, Wr, or, mr, xr, Vr) {
        const dr = function(rr, Wr, or) {
            const mr = rr - Wr + (rr - or);
            return Math.max(.65, Math.min(1.2, .97 + .055 * mr))
          }(mr, xr === Zr ? mr : xr, Vr === Zr ? mr : Vr),
          Rr = this.get(or);
        rr[Wr] = Rr[0] * dr, rr[Wr + 1] = Rr[1] * dr, rr[Wr + 2] = Rr[2] * dr, rr[Wr + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);