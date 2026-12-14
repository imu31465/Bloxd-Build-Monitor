export const id = 23;
export const ids = [23];
export const modules = {
  41550: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    const Zp = [{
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

    function Tp(pp, op, gp) {
      const Tp = Math.abs(pp - op),
        zp = Date.now() - gp;
      for (const Op of Zp)
        if (pp < Op.maxDist) return Tp >= Op.hardUpdateDist || zp > Op.timeBetweenSoftChecks && Tp >= Op.softUpdateDist;
      return !1
    }
  },
  42119: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(42122);
    async function Tp() {
      const {
        averageColors: pp
      } = await gp.e(10).then((() => gp(38640)));
      return new Zp.c(pp)
    }
  },
  65666: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(41550),
      Tp = gp(1521),
      zp = gp(1574),
      Op = gp(65455),
      Dp = gp(65671);
    class ap {
      constructor(pp, op) {
        var gp;
        this.classes = pp, this.distanceKey = op, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Eb = !1, this.rV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.rV), null === (gp = window.visualViewport) || void 0 === gp || gp.addEventListener("resize", this.rV)
      }
      bindMarker(pp) {
        const op = this.refs.get(pp);
        if (op) return op;
        const gp = op => {
          var Zp;
          null === (Zp = this.markers.get(pp)) || void 0 === Zp || Zp.stopObserving(), this.markers.delete(pp), op && !this.Eb ? (this.markers.set(pp, this.mount(op)), this.refs.set(pp, gp)) : this.refs.delete(pp)
        };
        return this.refs.set(pp, gp), gp
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(pp) {
        this.render = pp
      }
      update(pp, op, gp, Zp, Tp) {
        const zp = this.markers.get(pp);
        zp && (zp.target ??= [0, 0, 0], zp.target[0] = op, zp.target[1] = gp, zp.target[2] = Zp, this.place(zp), this.qp(zp, Tp && Math.hypot(op - Tp[0], gp - Tp[1], Zp - Tp[2])))
      }
      toggleClass(pp, op, gp) {
        var Zp;
        null === (Zp = this.markers.get(pp)) || void 0 === Zp || Zp.root.classList.toggle(op, gp)
      }
      dispose() {
        var pp;
        this.Eb = !0, window.removeEventListener("resize", this.rV), null === (pp = window.visualViewport) || void 0 === pp || pp.removeEventListener("resize", this.rV);
        for (const op of this.markers.values()) op.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(pp) {
        const {
          render: op,
          viewport: gp
        } = this;
        if (!op || !pp.target) return;
        const Zp = (50 - op.screenBandPct.y) / 100 * gp.height,
          Tp = {
            x: pp.halfSize.width + 8,
            top: pp.halfSize.height + 8,
            bottom: pp.halfSize.height + pp.labelsBelow + Zp
          },
          zp = op.projectWorldPosToViewport(pp.target),
          ap = null !== zp && void 0 !== zp ? zp : op.projectWorldPosToScreenPos(pp.target),
          Bp = (0, Dp.b)({
            x: ap.x,
            y: ap.y,
            text: zp
          }, Tp, gp);
        (0, Op.c)(pp.root, Math.round(100 * Bp.x) / 100, Math.round(100 * Bp.y) / 100)
      }
      qp(pp, op) {
        if (null === op) return void(null !== pp.metres && (pp.metres = null, pp.distance.textContent = ""));
        const gp = Date.now();
        (null === pp.metres || (0, Zp.b)(op, pp.metres, pp.metresShownAt)) && (pp.metres = Math.round(op), pp.metresShownAt = gp, pp.distance.textContent = (0, Tp.y)(zp.f.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(pp.metres)
        }))
      }
      mount(pp) {
        const op = {
            root: pp,
            distance: pp.querySelector(`.${this.classes.distance}`),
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
          gp = pp.querySelector(`.${this.classes.labels}`),
          Zp = new ResizeObserver((() => {
            op.halfSize = {
              width: Math.max(pp.offsetWidth, gp.offsetWidth) / 2,
              height: pp.offsetHeight / 2
            }, op.labelsBelow = gp.offsetTop + gp.offsetHeight - pp.offsetHeight, this.place(op)
          }));
        return Zp.observe(pp, {
          box: "border-box"
        }), Zp.observe(gp, {
          box: "border-box"
        }), op.stopObserving = () => {
          Zp.disconnect()
        }, op
      }
    }
  },
  65295: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => Op,
      j: () => Dp,
      m: () => Bp,
      n: () => lp,
      o: () => bp,
      r: () => Ip
    });
    const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Tp = [0, 1, 2, 0, 2, 3],
      zp = [4, 5];

    function Op(pp, op, gp, Zp, Tp) {
      for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
    }

    function Dp(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
    }

    function ap(pp, op, gp, Zp, Tp) {
      for (let zp = 0; zp < 3; zp++) {
        const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
        for (const Bp of [-1, 1])
          for (const Ip of [-1, 1]) {
            const lp = [gp[0], gp[1], gp[2]];
            lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
            const bp = [Tp, Tp, Tp];
            bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
          }
      }
    }

    function Bp(pp, op, gp, zp, Op) {
      for (let Dp = 0; Dp < 6; Dp++)
        for (const ap of [0, 1]) {
          const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
          for (const [op, Tp] of [
              [ap, Ip],
              [Bp, Ip],
              [Bp, lp],
              [ap, lp]
            ])
            for (let ap = 0; ap < 3; ap++) {
              const Bp = Zp[3 * (4 * Dp + op) + ap],
                Ip = Zp[3 * (4 * Dp + Tp) + ap];
              pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
            }
          for (const pp of Tp) op.push(bp + pp)
        }
    }

    function Ip(pp, op, gp) {
      const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
        Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
        zp = [];
      for (let Op = 0; Op < 3; Op++) {
        const Dp = (Op + 1) % 3,
          ap = (Op + 2) % 3;
        for (const Bp of [pp[Dp], op[Dp]])
          for (const Ip of [pp[ap], op[ap]]) {
            const pp = [0, 0, 0],
              op = [gp, gp, gp];
            pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
          }
      }
      return zp
    }

    function lp(pp, op, gp) {
      const Zp = op[0][0],
        Tp = [],
        zp = [];
      for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function bp(pp, op, gp, Zp) {
      const Tp = [],
        zp = [];
      for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function jp(pp, op, gp, zp, Op) {
      let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
      const jp = pp.length / 3;
      for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
      for (const Zp of Tp) op.push(jp + Zp)
    }
  },
  65445: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp
    });
    var Zp = gp(441),
      Tp = gp(38252),
      zp = gp(6047);

    function Op(pp) {
      const op = (0, zp.d)(pp);
      return (0, Zp.Sb)(pp, void 0 === op ? void 0 : (0, Tp.displayNameOf)(op))
    }

    function Dp(pp, op) {
      return pp(Op(op))
    }
  },
  65688: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => KO
    });
    const Zp = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Tp = gp(64),
      zp = gp(20),
      Op = gp(65691),
      Dp = gp(4281),
      ap = gp(4273),
      Bp = gp(65666),
      Ip = gp(4674);
    const lp = "greenvilleBackpackView";
    class bp {
      constructor(pp, op) {
        this.Zl = pp, this.onCentredBurst = op, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      yl(pp) {
        if ("hide" === pp[0]) this.view = null;
        else if ("show" === pp[0]) {
          var op, gp;
          const [, Zp, Tp, zp, Op] = pp;
          this.view = {
            bag: Zp,
            capacity: Tp,
            shardsPerItem: zp,
            pile: Op.flatMap((pp => {
              let [op, gp] = pp;
              return Array(gp).fill(op)
            })),
            total: Op.reduce(((pp, op) => {
              let [, gp] = op;
              return pp + gp
            }), 0),
            contents: Op,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (op = null === (gp = this.view) || void 0 === gp ? void 0 : gp.unload) && void 0 !== op ? op : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${pp[0]} with no backpack shown`);
          if ("unload" === pp[0]) {
            const op = this.view.total >= this.view.capacity && !(0, Ip.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: pp[1],
                bursting: op
              }
            }, op && this.startBurst()
          } else {
            var Zp, Tp;
            const op = pp[1],
              gp = this.view.contents.find((pp => {
                let [gp] = pp;
                return gp === op
              })),
              zp = this.view.contents.filter((pp => {
                let [gp] = pp;
                return gp !== op
              })),
              Op = null !== (Zp = null === gp || void 0 === gp ? void 0 : gp[1]) && void 0 !== Zp ? Zp : 0,
              Dp = null !== (Tp = null === gp || void 0 === gp ? void 0 : gp[2]) && void 0 !== Tp ? Tp : 0;
            "shard" === pp[0] ? this.view = {
              ...this.view,
              contents: [...zp, [op, Op, Dp + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...zp, [op, Op + 1, 0]],
              pile: [...this.view.pile, op],
              arrival: {
                item: op,
                token: ++this.arrivalToken,
                fromShards: Dp > 0
              }
            }
          }
        }
        this.Zl(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var pp;
          this.burstTimer = null;
          const op = null === (pp = this.view) || void 0 === pp ? void 0 : pp.unload;
          op && (this.view = {
            ...this.view,
            unload: {
              ...op,
              bursting: !1
            }
          }, this.Zl(this.view))
        }), 900)
      }
    }
    var jp = gp(1396),
      qp = gp.n(jp),
      Cp = gp(41491),
      ip = gp(2759),
      Up = gp(5196),
      rp = gp(1946);
    const dp = gp.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Vp = gp.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var vp = gp(1620);
    const Sp = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: dp,
          front: Vp
        }
      },
      Rp = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Fp = (0, Tp.forwardRef)((function(pp, op) {
        let {
          bag: gp,
          contents: Zp,
          pile: Tp,
          capacity: zp,
          full: Op,
          children: Dp
        } = pp;
        const ap = Sp[gp];
        return (0, vp.jsxs)("div", {
          ref: op,
          className: qp()("GreenvilleBackpackBag", ap.className, {
            Full: Op
          }),
          children: [Dp, (0, vp.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ap.back,
            alt: "",
            draggable: !1
          }), "rucksack" === gp && (0, vp.jsx)(yp, {
            contents: Zp,
            capacity: zp
          }), "basket" === gp && (0, vp.jsx)(sp, {
            pile: Tp
          }), null !== ap.front && (0, vp.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: ap.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Ap() {
      for (const {
          back: pp,
          front: op
        }
        of Object.values(Sp))
        for (const gp of null === op ? [pp] : [pp, op]) {
          const pp = new Image;
          pp.src = gp, pp.decode().catch((pp => {
            console.error("[greenville] bag art failed to load", gp, pp)
          }))
        }
    }

    function yp(pp) {
      let {
        contents: op,
        capacity: gp
      } = pp;
      const Zp = [...op].sort(((pp, op) => {
        let [gp] = pp, [Zp] = op;
        return gp.localeCompare(Zp)
      }));
      let Tp = 0;
      return (0, vp.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Zp.map((pp => {
          let [op, Zp] = pp;
          const zp = Math.min(1 - Tp, Zp / gp),
            Op = (0, vp.jsx)(Jp, {
              item: op,
              below: Tp,
              share: zp
            }, op);
          return Tp += zp, Op
        }))
      })
    }

    function sp(pp) {
      let {
        pile: op
      } = pp;
      return (0, vp.jsx)(vp.Fragment, {
        children: op.map(((pp, op) => {
          const [gp, Zp, Tp] = Rp[op];
          return (0, vp.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${gp}%`,
              top: `${Zp}%`,
              rotate: `${Tp}deg`
            },
            children: (0, vp.jsx)(ip.b, {
              itemName: pp,
              amount: 0
            })
          }, op)
        }))
      })
    }
    const Jp = (0, Tp.memo)((function(pp) {
      let {
        item: op,
        below: gp,
        share: Zp
      } = pp;
      return (0, vp.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${gp})`,
          height: `calc(var(--rise) * ${Zp} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((pp, gp) => (0, vp.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, vp.jsx)(ip.b, {
            itemName: op,
            amount: 0
          })
        }, gp)))
      })
    }));
    var Lp = gp(79),
      kp = gp(18),
      Mp = gp(2561),
      np = gp(1521);
    const Xp = [{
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

    function mp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = op.left + op.width / 2 - (gp.left + gp.width / 2);
      return pp.animate([{
        transform: `translate(${Zp}px, ${op.bottom-gp.bottom}px) scale(${op.width/gp.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Wp(pp) {
      let {
        view: op,
        bursting: gp,
        leaving: Zp,
        bagRef: zp,
        cornerBag: Op,
        leftFrom: Dp
      } = pp;
      const {
        t: ap
      } = (0, np.D)(), {
        isTouchScreen: Bp
      } = (0, kp.m)(["isTouchScreen"]), lp = (0, Tp.useRef)(null), bp = (0, Tp.useRef)(gp).current;
      return (0, Tp.useLayoutEffect)((() => {
        const pp = lp.current,
          op = bp || (0, Ip.b)() ? null : mp(pp, Op.current.getBoundingClientRect());
        return () => {
          Dp.current = pp.getBoundingClientRect(), null === op || void 0 === op || op.cancel()
        }
      }), [bp, Op, Dp]), (0, Tp.useLayoutEffect)((() => {
        if (!gp || (0, Ip.b)()) return;
        const pp = zp.current.animate(Xp, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          pp.cancel()
        }
      }), [gp, zp]), (0, Lp.createPortal)((0, vp.jsxs)("div", {
        className: qp()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === op.bag,
          Bursting: gp,
          Leaving: Zp
        }),
        role: "status",
        children: [(0, vp.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: ap("basket" === op.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, vp.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, vp.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, vp.jsx)("div", {
            ref: lp,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, vp.jsx)(Fp, {
              ref: zp,
              bag: op.bag,
              contents: op.contents,
              pile: op.pile,
              capacity: op.capacity,
              full: !gp
            })
          })]
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === op.bag && ap("greenvilleGame:basketReturnClerk"), "rucksack" === op.bag && Bp && ap("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === op.bag && !Bp && (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsx)(Mp.c, {
              noaAction: "SpecialAction2"
            }), ap("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var cp = gp(2611),
      Gp = gp(65695);
    const wp = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Pp = 1;

    function Hp(pp) {
      let {
        x: op,
        y: gp
      } = pp;
      return {
        x: Math.min(Math.max(op, 32), window.innerWidth - 32),
        y: Math.min(Math.max(gp, 32), window.innerHeight - 32)
      }
    }

    function Yp(pp) {
      let {
        unload: op,
        from: gp
      } = pp;
      const Zp = (0, Up.c)(),
        [zp, Op] = (0, Tp.useState)([]),
        [Dp, ap] = (0, Tp.useState)([]),
        Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)(null === op || void 0 === op ? void 0 : op.token);
      (0, Tp.useLayoutEffect)((() => {
        if (null !== op && op.token !== lp.current && (lp.current = op.token, !Zp && !(0, Ip.b)())) {
          const pp = function(pp, op) {
            const gp = Math.max(1, Math.min(4, Math.floor(14 / pp.items.length))),
              Zp = [];
            for (const [zp, Op] of pp.items) {
              const pp = Math.min(Op, gp);
              for (let op = 0; op < pp; op++) Zp.push({
                item: zp,
                gain: op === pp - 1 ? Op : null
              })
            }
            const Tp = {
              x: op.left + op.width / 2,
              y: op.top + .55 * op.height
            };
            return Zp.map(((pp, gp) => {
              let {
                item: zp,
                gain: Op
              } = pp;
              const Dp = (240 * (gp + .5) / Zp.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                ap = op.height * (.6 + .35 * Math.random());
              return {
                id: Pp++,
                item: zp,
                order: gp,
                from: Tp,
                burstTo: Hp({
                  x: Tp.x + Math.cos(Dp) * ap,
                  y: Tp.y + Math.sin(Dp) * ap
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Op
              }
            }))
          }(op, gp.current.getBoundingClientRect());
          Op((op => [...op, ...pp]))
        }
      }), [op]), (0, Tp.useEffect)((() => () => {
        var pp;
        null === (pp = Bp.current) || void 0 === pp || pp.cancel()
      }), []);
      const bp = (0, Tp.useCallback)(((pp, op) => {
          var gp;
          null !== op && void 0 !== op && op.slot && (null === (gp = Bp.current) || void 0 === gp || gp.cancel(), Bp.current = op.element.animate(wp, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== op && null !== pp.gain) {
            const gp = op.element.getBoundingClientRect(),
              Zp = {
                id: pp.id,
                item: pp.item,
                count: pp.gain,
                at: {
                  x: gp.left + gp.width / 2,
                  y: gp.top
                }
              };
            ap((pp => [...pp, Zp]))
          }
          Op((op => op.filter((op => op.id !== pp.id))))
        }), []),
        jp = (0, Tp.useCallback)((pp => {
          ap((op => op.filter((op => op.id !== pp))))
        }), []);
      return (0, Lp.createPortal)((0, vp.jsxs)(vp.Fragment, {
        children: [zp.map((pp => (0, vp.jsx)(Qp, {
          flight: pp,
          onLanded: bp
        }, pp.id))), Dp.map((pp => (0, vp.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: pp.at.x,
            top: pp.at.y
          },
          onAnimationEnd: () => {
            jp(pp.id)
          },
          children: ["+", pp.count, (0, vp.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, vp.jsx)(ip.b, {
              itemName: pp.item,
              amount: 0
            })
          })]
        }, pp.id)))]
      }), document.body)
    }

    function xp(pp, op, gp) {
      let {
        x: Zp,
        y: Tp
      } = pp;
      return `translate(${Zp}px, ${Tp}px) scale(${op}) rotate(${gp}deg)`
    }

    function Qp(pp) {
      let {
        flight: op,
        onLanded: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        const {
          from: pp,
          burstTo: Tp,
          spinDeg: zp,
          order: Op
        } = op, Dp = Zp.current, ap = Dp.animate([{
          transform: xp(pp, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: xp(Tp, 1.3, zp),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Op,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let Bp = null;
        return ap.onfinish = () => {
          const pp = function(pp) {
            const op = cp.gameBridge.latest("hotbar").items.findIndex((op => (null === op || void 0 === op ? void 0 : op.name) === pp)),
              gp = -1 === op ? null : (0, Gp.e)(op);
            if (null !== gp) return {
              element: gp,
              slot: !0
            };
            const Zp = document.querySelector(".HotBar");
            return null === Zp ? null : {
              element: Zp,
              slot: !1
            }
          }(op.item);
          if (null === pp) return void gp(op, null);
          const Zp = pp.element.getBoundingClientRect();
          Bp = Dp.animate([{
            transform: xp(Tp, 1.3, zp),
            easing: "ease-out"
          }, {
            transform: xp({
              x: Tp.x,
              y: Tp.y - 24
            }, 1.4, 1.1 * zp),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: xp({
              x: Zp.left + Zp.width / 2,
              y: Zp.top + Zp.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Op,
            fill: "both"
          }), Bp.onfinish = () => {
            gp(op, pp)
          }
        }, () => {
          ap.onfinish = null, ap.cancel(), null !== Bp && (Bp.onfinish = null, Bp.cancel())
        }
      }), [op, gp]), (0, vp.jsx)("div", {
        ref: Zp,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, vp.jsx)(ip.b, {
          itemName: op.item,
          amount: 0
        })
      })
    }
    const Ep = 1800,
      hp = [{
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
      tp = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ep = 1;

    function fp(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(lp, null), (0, Tp.useEffect)(Ap, []);
      const gp = op.getView();
      return null === gp ? null : (0, vp.jsx)(Cp.f, {
        placement: "bottomLeft",
        children: (0, vp.jsx)(Kp, {
          view: gp
        })
      })
    }

    function Kp(pp) {
      let {
        view: op
      } = pp;
      const gp = (0, Up.c)(),
        [Zp, zp] = (0, Tp.useState)([]),
        Op = (0, Tp.useRef)(null),
        Dp = (0, Tp.useRef)(null),
        ap = (0, Tp.useRef)(null),
        Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)([]),
        bp = (0, Tp.useRef)({
          arrival: op.arrival,
          showToken: op.showToken
        }),
        {
          arrival: jp,
          showToken: Cp,
          unload: rp
        } = op,
        dp = null !== rp && rp.bursting;
      (0, Tp.useLayoutEffect)((() => {
        var pp;
        if (Cp !== bp.current.showToken) zp([]);
        else if (null !== jp && jp.token !== (null === (pp = bp.current.arrival) || void 0 === pp ? void 0 : pp.token) && !(0, Ip.b)()) {
          const pp = {
            id: ep++,
            item: jp.item,
            fromShards: jp.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          zp((op => op.length < 6 ? [...op, pp] : op))
        }
        bp.current = {
          arrival: jp,
          showToken: Cp
        }
      }), [jp, Cp]), (0, Tp.useEffect)((() => () => {
        for (const pp of lp.current) pp.cancel()
      }), []);
      const Vp = (0, Tp.useCallback)((() => {
          for (const pp of lp.current) pp.cancel();
          lp.current = [Op.current.animate(hp, {
            duration: 300,
            easing: "ease-out"
          }), Bp.current.animate(tp, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Sp = (0, Tp.useCallback)((pp => {
          zp((op => op.filter((op => op.id !== pp)))), Vp()
        }), [Vp]),
        Rp = op.total - Zp.length,
        Ap = Rp >= op.capacity,
        yp = function(pp) {
          const [op, gp] = (0, Tp.useState)(null);
          return (0, Tp.useLayoutEffect)((() => {
            if (!pp) return void gp(null);
            gp("shown");
            const op = window.setTimeout((() => {
                gp("leaving")
              }), Ep),
              Zp = window.setTimeout((() => {
                gp(null)
              }), 2050);
            return () => {
              window.clearTimeout(op), window.clearTimeout(Zp)
            }
          }), [pp]), op
        }("basket" === op.bag && Ap),
        sp = !gp && ("basket" === op.bag ? null !== yp : Ap || dp);
      (0, Tp.useLayoutEffect)((() => {
        const pp = ap.current;
        if (sp || null === pp) return;
        if (ap.current = null, (0, Ip.b)()) return;
        const op = mp(Op.current, pp);
        return () => {
          op.cancel()
        }
      }), [sp]);
      const Jp = op.contents.map((pp => {
          let [gp, Tp, zp] = pp;
          const Op = Zp.filter((pp => pp.item === gp)),
            Dp = Op.some((pp => pp.fromShards));
          return [gp, Tp - Op.length, Dp ? op.shardsPerItem : zp]
        })),
        Lp = Jp.filter((pp => {
          let [, op, gp] = pp;
          return op > 0 || gp > 0
        })).reverse().slice(0, 4);
      return (0, vp.jsxs)("div", {
        className: qp()("GreenvilleBackpack", {
          Basket: "basket" === op.bag,
          Away: sp
        }),
        children: [(0, vp.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, vp.jsx)("span", {
            ref: Bp,
            className: qp()("GreenvilleBackpackTotal", {
              Full: Ap
            }),
            children: Rp
          }), (0, vp.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", op.capacity]
          })]
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, vp.jsx)(Fp, {
            ref: Op,
            bag: op.bag,
            contents: Jp,
            pile: op.pile.slice(0, op.pile.length - Zp.length),
            capacity: op.capacity,
            full: Ap,
            children: Zp.map((pp => (0, vp.jsx)(po, {
              drop: pp,
              onLanded: Sp
            }, pp.id)))
          }), sp && (0, vp.jsx)(Wp, {
            view: op,
            bursting: dp,
            leaving: "leaving" === yp,
            bagRef: Dp,
            cornerBag: Op,
            leftFrom: ap
          }), (0, vp.jsx)(Yp, {
            unload: rp,
            from: sp ? Dp : Op
          }), (0, vp.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Lp.length > 0 && (0, vp.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Lp.map((pp => {
                let [gp, Zp, Tp] = pp;
                return (0, vp.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, vp.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, vp.jsx)(ip.b, {
                      itemName: gp,
                      amount: 0
                    })
                  }), Zp > 0 && (0, vp.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Zp]
                  }), Tp > 0 && (0, vp.jsx)(Np, {
                    shards: Tp,
                    shardsPerItem: op.shardsPerItem
                  })]
                }, gp)
              }))
            })
          })]
        })]
      })
    }

    function Np(pp) {
      let {
        shards: op,
        shardsPerItem: gp
      } = pp;
      return (0, vp.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: gp
        }, ((pp, gp) => (0, vp.jsx)("span", {
          className: qp()("GreenvilleBackpackShard", {
            Filled: gp < op
          })
        }, gp)))
      })
    }

    function po(pp) {
      let {
        drop: op,
        onLanded: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const {
          driftEm: pp,
          spinDeg: Tp
        } = op, zp = Zp.current.animate([{
          transform: `translate(${pp}em, -3.2em) rotate(${Tp}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*pp}em, -2.4em) rotate(${.7*Tp}deg) scale(1.1)`,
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
        return zp.onfinish = () => {
          gp(op.id)
        }, () => {
          zp.onfinish = null, zp.cancel()
        }
      }), [op, gp]), (0, vp.jsx)("div", {
        ref: Zp,
        className: "GreenvilleBackpackFalling",
        children: (0, vp.jsx)(ip.b, {
          itemName: op.item,
          amount: 0
        })
      })
    }
    var oo = gp(38292),
      go = gp(4239),
      Zo = gp(1607),
      To = gp(4554);
    const zo = "gold",
      Oo = "Gold Coin";

    function Do() {
      var pp, op;
      return null !== (pp = null === (op = (0, go.h)("currencyAmounts")) || void 0 === op ? void 0 : op[zo].amount) && void 0 !== pp ? pp : 0
    }
    const ao = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Bo = [{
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
    let Io = 1;

    function bo(pp) {
      var op;
      let {
        sounds: gp
      } = pp;
      const Zp = null === (op = (0, go.h)("currencyAmounts")) || void 0 === op ? void 0 : op[zo];
      return !Zp || Zp.hidden ? null : (0, vp.jsx)(jo, {
        gold: Zp.amount,
        sounds: gp
      })
    }

    function jo(pp) {
      let {
        gold: op,
        sounds: gp
      } = pp;
      const Zp = (0, Up.c)(),
        [zp, Op] = (0, Tp.useState)([]),
        Dp = (0, Tp.useRef)(null),
        ap = (0, Tp.useRef)(null),
        Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)(null),
        bp = (0, Tp.useRef)(op);
      (0, Tp.useLayoutEffect)((() => {
        const pp = op - bp.current;
        if (bp.current = op, !(pp <= 0) && (gp.onGain(), !Zp && !(0, Ip.b)())) {
          const op = function(pp) {
            const op = Math.max(1, Math.min(8, Math.floor(pp))),
              gp = Math.floor(pp / op),
              Zp = [];
            for (let Tp = 0; Tp < op; Tp++) {
              const zp = -Math.PI / 2 + (1 === op ? 0 : 2.4 * (Tp / (op - 1) - .5)) + .3 * (Math.random() - .5),
                Op = 40 + 35 * Math.random();
              Zp.push({
                id: Io++,
                burst: {
                  x: Math.cos(zp) * Op,
                  y: Math.sin(zp) * Op
                },
                gold: Tp === op - 1 ? pp - gp * (op - 1) : gp,
                delayMs: 45 * Tp,
                step: Tp,
                steps: op
              })
            }
            return Zp
          }(pp);
          Op((pp => [...pp, ...op.slice(0, Math.max(0, 24 - pp.length))]))
        }
      }), [op]), (0, Tp.useEffect)((() => () => {
        var pp;
        null === (pp = Bp.current) || void 0 === pp || pp.cancel()
      }), []), (0, Tp.useLayoutEffect)((() => () => {
        To.d.setInFlight(zo, 0)
      }), []);
      const jp = (0, Tp.useCallback)(((pp, op) => {
          lp.current = op, gp.onCoinLanded(pp.step, pp.steps), Op((op => op.filter((op => {
            let {
              id: gp
            } = op;
            return gp !== pp.id
          }))))
        }), [gp]),
        qp = zp.length,
        Cp = (0, Tp.useRef)(qp);
      (0, Tp.useEffect)((() => {
        var pp, op;
        qp < Cp.current && (null === (pp = Bp.current) || void 0 === pp || pp.cancel(), Bp.current = (null !== (op = lp.current) && void 0 !== op ? op : Dp.current).animate(0 === qp ? Bo : ao, {
          duration: 0 === qp ? 380 : 160,
          easing: "ease-out"
        }));
        Cp.current = qp
      }), [qp]);
      const rp = zp.reduce(((pp, op) => pp + op.gold), 0);
      return (0, Tp.useLayoutEffect)((() => {
        To.d.setInFlight(zo, rp)
      }), [rp]), (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(Zo.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, vp.jsxs)("div", {
            ref: Dp,
            className: "GreenvilleGoldPurseBody",
            children: [(0, vp.jsx)("span", {
              ref: ap,
              className: "GreenvilleGoldPurseIcon",
              children: (0, vp.jsx)(ip.b, {
                itemName: Oo,
                amount: 0
              })
            }), (0, vp.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, oo.g)(Math.max(0, op - rp))
            })]
          })
        }), (0, Lp.createPortal)(zp.map((pp => (0, vp.jsx)(qo, {
          coin: pp,
          target: ap,
          onLanded: jp
        }, pp.id))), document.body)]
      })
    }

    function qo(pp) {
      let {
        coin: op,
        target: gp,
        onLanded: Zp
      } = pp;
      const zp = (0, Tp.useRef)(null),
        [Op] = (0, Tp.useState)((() => To.d.getLanding(zo))),
        [Dp, ap] = (0, Tp.useState)(null !== Op);
      return (0, Tp.useEffect)((() => {
        const pp = (null !== Op && void 0 !== Op ? Op : gp.current).getBoundingClientRect(),
          {
            burst: Tp
          } = op,
          Dp = window.innerWidth / 2,
          Bp = window.innerHeight / 2,
          Ip = pp.left + pp.width / 2,
          lp = pp.top + pp.height / 2,
          bp = zp.current.animate([{
            transform: `translate(${Dp}px, ${Bp}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Dp+.7*Tp.x}px, ${Bp+.7*Tp.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Dp+Tp.x}px, ${Bp+Tp.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Dp+Tp.x}px, ${Bp+Tp.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Ip}px, ${lp}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: op.delayMs,
            fill: "both"
          });
        let jp = bp;
        jp.onfinish = () => {
          Zp(op, Op)
        };
        const qp = To.d.subscribe((() => {
          var pp;
          if (null === Op || jp !== bp || To.d.hasLanding(zo, Op)) return;
          const Tp = gp.current.getBoundingClientRect();
          bp.commitStyles(), jp = zp.current.animate([{
            transform: `translate(${Tp.left+Tp.width/2}px, ${Tp.top+Tp.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + op.delayMs - Number(null !== (pp = bp.currentTime) && void 0 !== pp ? pp : 0)),
            easing: "ease-in",
            fill: "both"
          }), jp.onfinish = () => {
            Zp(op, null)
          }, bp.onfinish = null, bp.cancel(), ap(!1)
        }));
        return () => {
          qp(), jp.onfinish = null, jp.cancel()
        }
      }), [op, gp, Op, Zp]), (0, vp.jsx)("div", {
        ref: zp,
        className: qp()("GreenvilleGoldCoin", {
          IntoMenu: Dp
        }),
        children: (0, vp.jsx)(ip.b, {
          itemName: Oo,
          amount: 0
        })
      })
    }
    var Co = gp(45343);
    class io {
      constructor(pp) {
        this.onTimedOut = pp, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Co.b;
        this.timer ??= setTimeout(this.onTimeout, pp)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Uo {
      constructor(pp, op) {
        this.send = pp, this.onAnswersTimedOut = op, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const pp = performance.now();
          for (; this.unanswered.length > 0 && pp - this.unanswered[0].sentAtMs >= Co.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new io(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((pp => {
          let {
            request: op
          } = pp;
          return op
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(pp) {
        const op = this.nextId++;
        this.unanswered.push({
          request: pp,
          id: op,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(pp, op)
      }
      takeAnswer(pp) {
        const op = this.unanswered.findIndex((op => op.id === pp));
        if (-1 === op) return null;
        const {
          request: gp
        } = this.unanswered[op];
        return this.unanswered.splice(0, op + 1), this.waitForOldest(), gp
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Co.b - performance.now()))
      }
    }
    class ro {
      constructor(pp, op, gp) {
        this.confirmed = pp, this.send = op, this.onAnswersTimedOut = gp, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new io(this.onAnswerTimeout)
      }
      confirm(pp) {
        this.confirmed = pp
      }
      getLastPending() {
        var pp, op;
        return null !== (pp = this.held) && void 0 !== pp ? pp : null === (op = this.sent) || void 0 === op ? void 0 : op.hb
      }
      getLatest() {
        var pp;
        return null !== (pp = this.getLastPending()) && void 0 !== pp ? pp : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(pp) {
        void 0 === this.sent ? this.sendPick(pp) : this.held = pp
      }
      takeAnswer(pp, op) {
        var gp;
        this.confirmed = op, pp === (null === (gp = this.sent) || void 0 === gp ? void 0 : gp.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(pp) {
        this.sent = {
          hb: pp,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(pp, this.sent.id)
      }
      sendHeld() {
        const pp = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== pp && pp !== this.confirmed && (this.sendPick(pp), !0)
      }
    }
    class Vo {
      constructor(pp, op, gp) {
        this.closed = pp, this.Zl = op, this.menu = gp, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = pp
      }
      getView() {
        return this.view
      }
      show(pp) {
        this.set(pp), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(pp) {
        this.view = pp, this.Zl(pp)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const vo = "greenvilleDepotView",
      So = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Ro extends Vo {
      constructor(pp, op, gp) {
        super(So, pp, op), this.picks = void 0, this.select = pp => {
          this.set({
            ...this.getView(),
            selected: pp
          })
        }, this.hb = pp => {
          const op = this.getView();
          pp !== op.picked && (this.picks.push(pp), this.set({
            ...op,
            picked: pp,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const pp = this.getView();
          pp.open && this.set({
            ...pp,
            picked: this.picks.getLatest()
          })
        }, this.picks = new ro(0, gp, this.onAnswersTimedOut)
      }
      yl(pp) {
        if ("openDepot" === pp[0]) {
          const op = pp[4];
          null !== op && this.picks.takeAnswer(op, pp[2]);
          const gp = this.getView();
          if (null !== op && !gp.open) return;
          this.picks.confirm(pp[2]);
          const Zp = this.picks.getLatest(),
            Tp = !gp.open;
          this.show({
            open: !0,
            explosives: pp[1],
            picked: Zp,
            selected: Tp ? Zp : gp.selected,
            level: pp[3],
            line: Tp ? "demolitionDepotIntro" : gp.line
          })
        } else "closeDepot" !== pp[0] && "hide" !== pp[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Fo = gp(1875),
      Ao = gp(1954),
      yo = gp(38252),
      so = gp(6047),
      Jo = gp(2552),
      Lo = gp(6654);

    function ko(pp) {
      var op;
      let {
        item: gp,
        className: Zp
      } = pp;
      return (0, vp.jsx)(Jo.d, {
        className: Zp,
        text: null !== (op = (0, yo.displayNameOf)((0, so.d)(gp))) && void 0 !== op ? op : gp
      })
    }

    function Mo(pp) {
      let {
        item: op
      } = pp;
      return (0, vp.jsx)(ip.b, {
        itemName: op,
        amount: 0
      })
    }

    function no(pp) {
      let {
        open: op,
        onDismiss: gp,
        title: Zp,
        className: Tp,
        headerExtra: zp,
        tabs: Op,
        status: Dp,
        children: ap
      } = pp;
      const Bp = `${Tp}Title`;
      return (0, vp.jsx)(Lo.c, {
        show: op,
        close: gp,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, vp.jsxs)("section", {
          className: qp()("GreenvilleBoard", Tp),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Bp,
          children: [(0, vp.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, vp.jsx)("h2", {
              id: Bp,
              className: "VisuallyHidden",
              children: Zp
            }), zp, (0, vp.jsx)(Ao.i, {
              onClick: gp
            })]
          }), Op, (0, vp.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: ap
          }), Dp && (0, vp.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Dp.speaker
            }), Dp.line]
          })]
        })
      })
    }

    function Xo(pp) {
      let {
        tabs: op,
        selected: gp,
        onSelect: Zp
      } = pp;
      return (0, vp.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: op.map((pp => {
          const op = pp.id === gp;
          return (0, vp.jsxs)("button", {
            type: "button",
            className: qp()("GreenvilleBoardTab", {
              Selected: op
            }),
            "aria-pressed": op,
            "data-pad-tab": !0,
            "data-pad-selected": op ? "true" : void 0,
            onClick: () => {
              Zp(pp.id)
            },
            children: [pp.label, pp.badge]
          }, pp.id)
        }))
      })
    }

    function mo(pp) {
      let {
        className: op,
        roomy: gp = !1,
        children: Zp
      } = pp;
      return (0, vp.jsx)("div", {
        className: qp()("GreenvilleBoardTiles", op, {
          Roomy: gp
        }),
        style: gp ? {
          "--tile-columns": (zp = Tp.Children.count(Zp), zp <= 3 ? zp : Math.min(4, Math.ceil(zp / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Zp
      });
      var zp
    }

    function Wo(pp) {
      let {
        icon: op,
        name: gp,
        selected: Zp,
        locked: Tp = !1,
        className: zp,
        onSelect: Op,
        children: Dp
      } = pp;
      return (0, vp.jsxs)("button", {
        type: "button",
        className: qp()("GreenvilleBoardTile", zp, {
          Selected: Zp,
          Locked: Tp
        }),
        "aria-pressed": Zp,
        "data-pad-default-focus": Zp || void 0,
        onClick: Op,
        children: [(0, vp.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: op
        }), (0, vp.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: gp
        }), Dp]
      })
    }

    function co(pp) {
      let {
        icon: op,
        name: gp,
        badges: Zp,
        children: Tp
      } = pp;
      return (0, vp.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, vp.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, vp.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: op
            })
          }), (0, vp.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, vp.jsx)("h3", {
              children: gp
            }), Zp && (0, vp.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Zp
            })]
          })]
        }), Tp]
      })
    }

    function Go(pp) {
      let {
        level: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, vp.jsx)(Fo.e, {
          name: "lock"
        }), gp("greenvilleGame:boardLevelBadge", {
          level: op
        })]
      })
    }

    function wo() {
      const {
        t: pp
      } = (0, np.D)();
      return (0, vp.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: pp("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Po(pp) {
      let {
        line: op,
        picked: gp,
        level: Zp
      } = pp;
      const Tp = op[3];
      return (0, vp.jsxs)(vp.Fragment, {
        children: [gp && (0, vp.jsx)(wo, {}), Tp > Zp && (0, vp.jsx)(Go, {
          level: Tp
        })]
      })
    }

    function Ho(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = op.selected, zp = op.explosives[Tp], [Op, Dp, ap, Bp, Ip] = zp, lp = Tp === op.picked, bp = Bp > op.level;
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(Mo, {
          item: Op
        }),
        name: Zp(`greenvilleGame:${Dp}`),
        badges: bp && (0, vp.jsx)(Go, {
          level: Bp
        }),
        children: [(0, vp.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zp(`greenvilleGame:${ap}`)
        }), (0, vp.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Zp("greenvilleGame:demolitionDepotMaxLive", {
            count: Ip
          })
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [lp && (0, vp.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Zp("greenvilleGame:demolitionDepotPicked")
          }), !lp && (0, vp.jsx)(Ao.d, {
            disabled: bp,
            onClick: () => {
              gp.hb(Tp)
            },
            children: Zp("greenvilleGame:demolitionDepotLoad")
          }), bp && (0, vp.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zp("greenvilleGame:demolitionDepotLocked", {
              level: Bp
            })
          })]
        })]
      })
    }

    function uo(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, rp.h)(vo, op.getView()),
        {
          t: Zp
        } = (0, np.D)();
      return 0 === gp.explosives.length ? null : (0, vp.jsxs)(no, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, vp.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Zp("greenvilleGame:demolitionDepotLevel", {
            level: gp.level
          })
        }),
        status: {
          speaker: Zp("greenvilleGame:demolitionGrubnikName"),
          line: Zp(`greenvilleGame:${gp.line}`)
        },
        children: [(0, vp.jsx)(mo, {
          roomy: !0,
          children: gp.explosives.map(((pp, Tp) => {
            const [zp, Op, Dp, ap, Bp] = pp;
            return (0, vp.jsxs)(Wo, {
              icon: (0, vp.jsx)(Mo, {
                item: zp
              }),
              name: Zp(`greenvilleGame:${Op}`),
              selected: Tp === gp.selected,
              locked: ap > gp.level,
              className: qp()("GreenvilleDepotCrate", {
                Picked: Tp === gp.picked
              }),
              onSelect: () => {
                op.select(Tp)
              },
              children: [(0, vp.jsx)(Po, {
                line: pp,
                picked: Tp === gp.picked,
                level: gp.level
              }), (0, vp.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Zp("greenvilleGame:demolitionDepotMaxLive", {
                  count: Bp
                })
              }), (0, vp.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Zp(`greenvilleGame:${Dp}`)
              })]
            }, zp)
          }))
        }), (0, vp.jsx)(Ho, {
          view: gp,
          controller: op
        })]
      })
    }
    const Yo = "greenvilleGarageView",
      xo = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Qo extends Vo {
      constructor(pp, op, gp) {
        super(xo, pp, op), this.picks = void 0, this.select = pp => {
          this.set({
            ...this.getView(),
            selected: pp
          })
        }, this.hb = pp => {
          pp !== this.picks.getLastPending() && (this.picks.push(pp), this.set({
            ...this.getView(),
            out: pp,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const pp = this.getView();
          pp.open && this.set({
            ...pp,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new ro(null, gp, this.onAnswersTimedOut)
      }
      yl(pp) {
        if ("open" === pp[0]) {
          var op;
          const gp = pp[3];
          null !== gp && this.picks.takeAnswer(gp, pp[2]);
          const Zp = this.getView();
          if (null !== gp && !Zp.open) return;
          this.picks.confirm(pp[2]);
          const Tp = pp[1],
            zp = this.picks.getLatest(),
            Op = !Zp.open;
          this.show({
            open: !0,
            cars: Tp,
            out: zp,
            awaiting: !this.picks.isEmpty(),
            selected: Op ? null !== (op = null !== zp && void 0 !== zp ? zp : Tp[0]) && void 0 !== op ? op : null : Zp.selected,
            line: Op ? "dealershipGarageIntro" : Zp.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Eo() {
      const {
        t: pp
      } = (0, np.D)();
      return (0, vp.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: pp("greenvilleGame:dealershipGarageOut")
      })
    }

    function ho(pp) {
      let {
        car: op,
        out: gp,
        awaiting: Zp,
        controller: Tp
      } = pp;
      const {
        t: zp
      } = (0, np.D)();
      return (0, vp.jsx)(co, {
        icon: (0, vp.jsx)(Mo, {
          item: op
        }),
        name: (0, vp.jsx)(ko, {
          item: op
        }),
        children: (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [gp && (0, vp.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: zp("greenvilleGame:dealershipGarageOut")
          }), (0, vp.jsx)(Ao.d, {
            disabled: gp && Zp,
            onClick: () => {
              Tp.hb(op)
            },
            children: zp(gp ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function to(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, rp.h)(Yo, op.getView()),
        {
          t: Zp
        } = (0, np.D)(),
        Tp = 0 === gp.cars.length;
      return (0, vp.jsxs)(no, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Zp("greenvilleGame:dealershipDelName"),
          line: Zp(Tp ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${gp.line}`)
        },
        children: [!Tp && (0, vp.jsx)(mo, {
          roomy: !0,
          children: gp.cars.map((pp => {
            const Zp = pp === gp.out;
            return (0, vp.jsx)(Wo, {
              icon: (0, vp.jsx)(Mo, {
                item: pp
              }),
              name: (0, vp.jsx)(ko, {
                item: pp
              }),
              selected: pp === gp.selected,
              className: qp()("GreenvilleGarageBay", {
                Out: Zp
              }),
              onSelect: () => {
                op.select(pp)
              },
              children: Zp && (0, vp.jsx)(Eo, {})
            }, pp)
          }))
        }), null !== gp.selected && (0, vp.jsx)(ho, {
          car: gp.selected,
          out: gp.selected === gp.out,
          awaiting: gp.awaiting,
          controller: op
        })]
      })
    }
    const eo = {
        kind: "intro"
      },
      fo = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: eo
      };

    function Ko(pp) {
      let [op, gp, Zp, Tp, zp, Op] = pp;
      return {
        slot: op,
        titleKey: gp,
        items: Zp,
        exp: Tp,
        gold: zp,
        ta: Op,
        ready: Zp.every((pp => {
          let [, op, gp] = pp;
          return gp >= op
        }))
      }
    }

    function No(pp, op) {
      return "sell" === op.action ? function(pp, op) {
        const gp = pp.sellLines.map((pp => {
          const [gp, , Zp] = pp;
          return null !== op && op !== gp ? pp : [gp, 0, Zp]
        }));
        return {
          ...pp,
          sellLines: gp
        }
      }(pp, op.item) : "accept" === op.action ? function(pp, op) {
        var gp;
        const Zp = pp.orders[op];
        return {
          ...pp,
          tracked: null !== (gp = pp.tracked) && void 0 !== gp ? gp : op,
          orders: pp.orders.map((pp => pp === Zp ? {
            ...pp,
            ta: !0
          } : pp)),
          sellLines: pp.sellLines.map((pp => {
            const [op, gp, Tp] = pp, zp = Zp.items.find((pp => {
              let [gp] = pp;
              return gp === op
            }));
            return void 0 === zp ? pp : [op, Math.max(0, gp - zp[1]), Tp]
          }))
        }
      }(pp, op.slot) : "track" === op.action ? {
        ...pp,
        tracked: op.slot
      } : {
        ...pp,
        delivering: [...pp.delivering, op.slot]
      }
    }
    const pg = "greenvilleLumberMillView",
      og = "greenvilleLumberTrackerView";
    class gg extends Vo {
      constructor(pp, op, gp, Zp) {
        super(fo, pp, gp), this.publishTracker = op, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = eo, this.selectTab = pp => {
          this.tab = pp, this.set({
            ...this.getView(),
            tab: pp
          })
        }, this.selectOrder = pp => {
          this.selectedSlot = pp, this.set({
            ...this.getView(),
            selectedSlot: pp
          })
        }, this.selectWood = pp => {
          this.selectedWood = pp, this.set({
            ...this.getView(),
            selectedWood: pp
          })
        }, this.accept = pp => {
          this.findOrder(pp).ta || this.queue({
            action: "accept",
            slot: pp
          })
        }, this.track = pp => {
          this.getView().tracked !== pp && this.findOrder(pp).ta && this.queue({
            action: "track",
            slot: pp
          })
        }, this.deliver = pp => {
          const op = this.findOrder(pp);
          op.ta && op.ready && !this.getView().delivering.includes(pp) && this.queue({
            action: "deliver",
            slot: pp
          })
        }, this.sell = pp => {
          this.getView().sellLines.some((op => {
            let [gp, Zp] = op;
            return Zp > 0 && (null === pp || pp === gp)
          })) && this.queue({
            action: "sell",
            item: pp
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Uo(((pp, op) => {
          Zp(function(pp, op) {
            return "sell" === pp.action ? {
              lumberAction: "sell",
              lumberSellItem: pp.item,
              greenvilleLumberRequestId: op
            } : {
              lumberAction: pp.action,
              lumberSlot: pp.slot,
              greenvilleLumberRequestId: op
            }
          }(pp, op))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      yl(pp) {
        if ("open" === pp[0]) {
          const gp = pp[5],
            Zp = null === gp ? null : this.commands.takeAnswer(gp),
            Tp = !this.getView().open;
          if (null !== gp && Tp) return;
          if (Tp) this.onReopened(pp);
          else if (null !== Zp) {
            var op;
            this.line = null !== (op = function(pp, op, gp) {
              if ("deliver" === pp.action) {
                const [, Zp] = op[1][pp.slot];
                return gp[1][pp.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Zp
                }
              }
              if ("sell" !== pp.action) return null;
              let Zp = 0;
              return op[3].forEach(((op, Tp) => {
                let [zp, Op] = op;
                null !== pp.item && pp.item !== zp || (Zp += Math.max(0, Op - gp[3][Tp][1]))
              })), Zp > 0 ? {
                kind: "bought",
                count: Zp
              } : null
            }(Zp, this.board, pp)) && void 0 !== op ? op : this.line
          }
          this.board = pp, this.show(this.getBoardView())
        } else "close" === pp[0] ? this.close() : (this.tracker = null === pp[1] ? null : Ko(pp[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(pp) {
        return this.getView().orders.find((op => op.slot === pp))
      }
      onReopened(pp) {
        let [, op, , gp] = pp;
        const Zp = op.map(Ko).find((pp => pp.ta && pp.ready)),
          Tp = gp.findIndex((pp => {
            let [, op] = pp;
            return op > 0
          }));
        void 0 === Zp && -1 !== Tp || (this.tab = "orders"), void 0 !== Zp && (this.selectedSlot = Zp.slot), -1 === Tp || this.selectedWood < gp.length && gp[this.selectedWood][1] > 0 || (this.selectedWood = Tp), this.line = eo
      }
      getBoardView() {
        const [, pp, op, gp, Zp] = this.board;
        let Tp = {
          open: !0,
          orders: pp.map(Ko),
          tracked: op,
          sellLines: gp,
          level: Zp,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const zp of this.commands.getPending()) Tp = No(Tp, zp);
        return Tp
      }
      queue(pp) {
        this.commands.push(pp), this.set(this.getBoardView())
      }
    }
    var Zg = gp(1847),
      Tg = gp(2670);

    function zg(pp) {
      let {
        amount: op,
        fullAmount: gp = op,
        item: Zp = Oo,
        held: Tp,
        inTile: zp = !1,
        iconRef: Op
      } = pp;
      return (0, vp.jsx)(Zg.d, {
        delayShow: 200,
        hoverOnly: zp,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, vp.jsx)(Og, {
          item: Zp,
          amount: op,
          held: Tp
        }),
        children: (0, vp.jsxs)("span", {
          className: qp()("GreenvilleBoardChip", {
            Short: void 0 !== Tp && Tp < op
          }),
          children: [(0, vp.jsx)("span", {
            ref: Op,
            className: "GreenvilleBoardChipIcon",
            children: (0, vp.jsx)(Mo, {
              item: Zp
            })
          }), gp > op && (0, vp.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: gp.toLocaleString()
          }), op.toLocaleString()]
        })
      })
    }

    function Og(pp) {
      let {
        item: op,
        amount: gp,
        held: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), zp = (0, Tg.h)("itemInfo", (pp => pp[op]));
      return (0, vp.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, vp.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, vp.jsx)(Mo, {
              item: op
            })
          }), (0, vp.jsx)(ko, {
            item: op,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === zp || void 0 === zp ? void 0 : zp.description) && (0, vp.jsx)(Jo.d, {
          text: zp.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Zp && (0, vp.jsxs)("div", {
          className: qp()("GreenvilleChipTooltipHeld", {
            Short: Zp < gp
          }),
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Tp("greenvilleGame:boardYouHave")
          }), (0, vp.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Zp.toLocaleString()
            }), ` / ${gp.toLocaleString()}`]
          }), (0, vp.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, vp.jsx)("span", {
              style: {
                width: (gp > 0 ? 100 * Math.min(1, Zp / gp) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Dg(pp) {
      let {
        children: op
      } = pp;
      const gp = (0, Tp.useRef)(null);
      (0, To.g)(zo, gp);
      const Zp = (0, To.j)(zo, Do());
      return (0, vp.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [op, (0, vp.jsx)(zg, {
          amount: Zp,
          iconRef: gp
        })]
      })
    }

    function ag(pp, op, gp) {
      const Zp = (0, Tp.useRef)({
          slot: pp,
          ta: op
        }),
        zp = (0, Tp.useRef)(-1 / 0);
      return (0, Tp.useLayoutEffect)((() => {
        Zp.current.slot === pp && Zp.current.ta && !op && (zp.current = performance.now()), Zp.current = {
          slot: pp,
          ta: op
        }
      }), [pp, op]), () => {
        performance.now() - zp.current >= 500 && gp(pp)
      }
    }
    const Bg = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Ig(pp, op) {
      return pp.ta ? pp.ready ? "Ready" : pp.slot === op ? "Tracking" : "Accepted" : "New"
    }

    function lg(pp) {
      let {
        state: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsx)("span", {
        className: qp()("GreenvilleBoardBadge GreenvilleLumberState", op, {
          Muted: "Accepted" === op
        }),
        children: gp(`greenvilleGame:${Bg[op]}`)
      })
    }

    function bg(pp) {
      let {
        order: op
      } = pp;
      return (0, vp.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: op.items.map((pp => {
          let [op, gp, Zp] = pp;
          const Tp = Zp >= gp;
          return (0, vp.jsxs)("span", {
            className: qp()("GreenvilleLumberNeed", {
              Met: Tp
            }),
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, vp.jsx)(Mo, {
                item: op
              })
            }), (0, vp.jsx)(ko, {
              item: op,
              className: "GreenvilleLumberNeedName"
            }), (0, vp.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Zp, gp).toLocaleString(), "/", gp.toLocaleString()]
            }), (0, vp.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Tp && "\u2713"
            })]
          }, op)
        }))
      })
    }

    function jg(pp) {
      let {
        order: op,
        inTile: gp = !1
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, vp.jsx)(zg, {
          amount: op.gold,
          inTile: gp
        }), (0, vp.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Zp("greenvilleGame:boardExpGain", {
            exp: op.exp
          })
        })]
      })
    }

    function qg(pp) {
      let {
        view: op,
        order: gp,
        controller: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), {
        slot: zp,
        items: Op,
        ta: Dp,
        ready: ap
      } = gp, Bp = ag(zp, Dp, Zp.accept), Ip = Op.reduce(((pp, op) => {
        let [, gp, Zp] = op;
        return pp + Math.max(0, gp - Zp)
      }), 0);
      return (0, vp.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Dp && (0, vp.jsx)(Ao.d, {
          onClick: Bp,
          children: Tp("greenvilleGame:lumberBoardAccept")
        }), Dp && (0, vp.jsx)(Ao.m, {
          disabled: !ap,
          loading: op.delivering.includes(zp),
          onClick: () => {
            Zp.deliver(zp)
          },
          children: Tp("greenvilleGame:lumberBoardDeliver")
        }), Dp && !ap && (0, vp.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Tp("greenvilleGame:lumberBoardDeliverMissing", {
            count: Ip
          })
        }), Dp && zp !== op.tracked && (0, vp.jsx)(Ao.Y, {
          onClick: () => {
            Zp.track(zp)
          },
          children: Tp("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Cg(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = op.orders[op.selectedSlot], zp = Ig(Tp, op.tracked), Op = Tp.ta && Tp.slot === op.tracked;
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(Mo, {
          item: Tp.items[0][0]
        }),
        name: Zp(`greenvilleGame:${Tp.titleKey}`),
        badges: (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)(lg, {
            state: zp
          }), Op && "Ready" === zp && (0, vp.jsx)(lg, {
            state: "Tracking"
          })]
        }),
        children: [(0, vp.jsx)(bg, {
          order: Tp
        }), (0, vp.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:lumberBoardReward")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(jg, {
                order: Tp
              })
            })]
          })
        }), (0, vp.jsx)(qg, {
          view: op,
          order: Tp,
          controller: gp
        })]
      })
    }

    function ig(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(mo, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: op.orders.map((pp => {
            const Tp = Ig(pp, op.tracked);
            return (0, vp.jsxs)(Wo, {
              icon: (0, vp.jsx)(Mo, {
                item: pp.items[0][0]
              }),
              name: Zp(`greenvilleGame:${pp.titleKey}`),
              selected: pp.slot === op.selectedSlot,
              className: qp()("GreenvilleLumberTicket", Tp),
              onSelect: () => {
                gp.selectOrder(pp.slot)
              },
              children: [(0, vp.jsx)(lg, {
                state: Tp
              }), (0, vp.jsx)(bg, {
                order: pp
              }), (0, vp.jsx)(jg, {
                order: pp,
                inTile: !0
              })]
            }, pp.slot)
          }))
        }), (0, vp.jsx)(Cg, {
          view: op,
          controller: gp
        })]
      })
    }

    function Ug(pp) {
      let {
        item: op
      } = pp;
      return (0, vp.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, vp.jsx)(Mo, {
          item: op
        })
      })
    }

    function rg(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), [Tp, zp, Op] = op.sellLines[op.selectedWood], Dp = function(pp, op) {
        let gp = 0,
          Zp = 0;
        for (const Tp of pp.orders)
          if (Tp.ta)
            for (const [pp, zp, Op] of Tp.items) pp === op && (gp += zp, Zp = Op);
        return Math.min(gp, Zp)
      }(op, Tp), ap = op.sellLines.some((pp => {
        let [, op] = pp;
        return op > 0
      }));
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(Ug, {
          item: Tp
        }),
        name: (0, vp.jsx)(ko, {
          item: Tp
        }),
        badges: zp > 0 && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zp("greenvilleGame:lumberBoardSellHeld", {
            count: zp
          })
        }),
        children: [(0, vp.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:boardYouHave")
            }), (0, vp.jsx)("dd", {
              children: (Dp + zp).toLocaleString()
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:lumberBoardSellKept")
            }), (0, vp.jsx)("dd", {
              children: Dp.toLocaleString()
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:lumberBoardSellSpare")
            }), (0, vp.jsx)("dd", {
              className: qp()("GreenvilleLumberSpare", {
                None: 0 === zp
              }),
              children: zp.toLocaleString()
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:lumberBoardSellEach")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(zg, {
                amount: Op
              })
            })]
          })]
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, vp.jsxs)(Ao.m, {
            disabled: 0 === zp,
            onClick: () => {
              gp.sell(Tp)
            },
            children: [zp > 0 && Zp("greenvilleGame:lumberBoardSell", {
              count: zp
            }), 0 === zp && Zp(Dp > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, vp.jsx)(Ao.d, {
            disabled: !ap,
            onClick: () => {
              gp.sell(null)
            },
            children: Zp("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function dg(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(mo, {
          className: "GreenvilleLumberWoodPile",
          children: op.sellLines.map(((pp, Tp) => {
            let [zp, Op, Dp] = pp;
            return (0, vp.jsxs)(Wo, {
              icon: (0, vp.jsx)(Ug, {
                item: zp
              }),
              name: (0, vp.jsx)(ko, {
                item: zp
              }),
              selected: Tp === op.selectedWood,
              className: qp()("GreenvilleLumberWood", {
                Spare: Op > 0
              }),
              onSelect: () => {
                gp.selectWood(Tp)
              },
              children: [Op > 0 && (0, vp.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Zp("greenvilleGame:lumberBoardSellHeld", {
                  count: Op
                })
              }), (0, vp.jsx)(zg, {
                amount: Dp,
                inTile: !0
              })]
            }, zp)
          }))
        }), (0, vp.jsx)(rg, {
          view: op,
          controller: gp
        })]
      })
    }

    function Vg(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, rp.h)(pg, op.getView()),
        {
          t: Zp
        } = (0, np.D)(),
        Tp = function(pp) {
          const {
            t: op
          } = (0, np.D)();
          return "delivered" === pp.kind ? op("greenvilleGame:lumberTimbertoothThanks", {
            order: op(`greenvilleGame:${pp.titleKey}`)
          }) : "bought" === pp.kind ? op("greenvilleGame:lumberTimbertoothBought", {
            count: pp.count
          }) : op("greenvilleGame:lumberBoardIntro")
        }(gp.line);
      if (0 === gp.orders.length) return null;
      const zp = gp.orders.filter((pp => pp.ta && pp.ready)).length,
        Op = gp.sellLines.reduce(((pp, op) => {
          let [, gp] = op;
          return pp + gp
        }), 0);
      return (0, vp.jsxs)(no, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, vp.jsx)(Dg, {
          children: (0, vp.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zp("greenvilleGame:lumberBoardLevel", {
              level: gp.level
            })
          })
        }),
        tabs: (0, vp.jsx)(Xo, {
          tabs: [{
            id: "orders",
            label: Zp("greenvilleGame:lumberBoardOrders"),
            badge: zp > 0 && (0, vp.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Zp("greenvilleGame:lumberBoardReadyCount", {
                count: zp
              })
            })
          }, {
            id: "sell",
            label: Zp("greenvilleGame:lumberBoardSellHeading"),
            badge: Op > 0 && (0, vp.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Zp("greenvilleGame:lumberBoardSellHeld", {
                count: Op
              })
            })
          }],
          selected: gp.tab,
          onSelect: op.selectTab
        }),
        status: {
          speaker: Zp("greenvilleGame:lumberTimbertoothName"),
          line: Tp
        },
        children: ["orders" === gp.tab && (0, vp.jsx)(ig, {
          view: gp,
          controller: op
        }), "sell" === gp.tab && (0, vp.jsx)(dg, {
          view: gp,
          controller: op
        })]
      })
    }

    function vg(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(og, null);
      const {
        t: gp
      } = (0, np.D)(), Zp = op.getTracker();
      return null === Zp ? null : (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, vp.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gp(`greenvilleGame:${Zp.titleKey}`)
        }), (0, vp.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Zp.items.map((pp => {
            let [op, gp, Zp] = pp;
            return (0, vp.jsxs)("li", {
              className: qp()("GreenvilleTrackerRow", {
                Done: Zp >= gp
              }),
              children: [(0, vp.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, vp.jsx)(ip.b, {
                  itemName: op,
                  amount: 0
                })
              }), (0, vp.jsx)(ko, {
                item: op,
                className: "GreenvilleTrackerLabel"
              }), (0, vp.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Zp, gp), "/", gp]
              })]
            }, op)
          }))
        }), Zp.ready && (0, vp.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gp("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Sg = "greenvilleOreBuyerView",
      Rg = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Fg extends Vo {
      constructor(pp, op, gp) {
        super(Rg, pp, op), this.sales = void 0, this.serverLines = [], this.select = pp => {
          this.set({
            ...this.getView(),
            selected: pp
          })
        }, this.sell = pp => {
          this.getView().lines.some((op => {
            let [gp, , , Zp] = op;
            return Zp > 0 && (null === pp || pp === gp)
          })) && (this.sales.push(pp), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const pp = this.getView();
          pp.open && this.set({
            ...pp,
            lines: this.getLines()
          })
        }, this.sales = new Uo(gp, this.onAnswersTimedOut)
      }
      yl(pp) {
        if ("close" !== pp[0]) {
          const [, op, gp] = pp, Zp = "open" === pp[0] ? pp[3] : null;
          null !== Zp && this.sales.takeAnswer(Zp);
          const Tp = this.getView();
          if ((null !== Zp || "refresh" === pp[0]) && !Tp.open) return;
          this.serverLines = op;
          const zp = op.findIndex((pp => pp[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Tp.open ? Tp.selected : Math.max(0, zp),
            level: gp
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const pp = this.sales.getPending();
        return this.serverLines.map((op => {
          const [gp, Zp, Tp, , zp] = op;
          return pp.some((pp => null === pp || pp === gp)) ? [gp, Zp, Tp, 0, zp] : op
        }))
      }
    }

    function Ag(pp) {
      let {
        line: op,
        level: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), [, , Tp, zp, Op] = op;
      return (0, vp.jsxs)(vp.Fragment, {
        children: [zp > 0 && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zp("greenvilleGame:oreBuyerHeld", {
            count: zp
          })
        }), Tp > gp && (0, vp.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, vp.jsx)(Fo.e, {
            name: "lock"
          }), Zp("greenvilleGame:boardLevelBadge", {
            level: Tp
          })]
        }), Tp <= gp && Op && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Zp("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function yg(pp) {
      let {
        line: op
      } = pp;
      return (0, vp.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, vp.jsx)(Mo, {
          item: op[0]
        })
      })
    }

    function sg(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = op.lines[op.selected], [zp, Op, Dp, ap, Bp] = Tp, Ip = Dp > op.level, lp = op.lines.some((pp => pp[3] > 0));
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(yg, {
          line: Tp
        }),
        name: (0, vp.jsx)(ko, {
          item: zp
        }),
        badges: (0, vp.jsx)(Ag, {
          line: Tp,
          level: op.level
        }),
        children: [(0, vp.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:boardYouHave")
            }), (0, vp.jsx)("dd", {
              className: qp()("GreenvilleOreHeld", {
                None: 0 === ap
              }),
              children: ap.toLocaleString()
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:oreBuyerPriceEach")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(zg, {
                amount: Op
              })
            })]
          })]
        }), Bp && (0, vp.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zp("greenvilleGame:oreBuyerLegendary")
        }), Ip && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Zp("greenvilleGame:oreBuyerLocked", {
              level: Dp
            })
          }), (0, vp.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Zp("greenvilleGame:oreBuyerTip")
          })]
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, vp.jsxs)(Ao.m, {
            disabled: 0 === ap,
            onClick: () => {
              gp.sell(zp)
            },
            children: [ap > 0 && Zp("greenvilleGame:oreBuyerSell", {
              count: ap
            }), 0 === ap && Zp("greenvilleGame:oreBuyerSellNone")]
          }), (0, vp.jsx)(Ao.d, {
            disabled: !lp,
            onClick: () => {
              gp.sell(null)
            },
            children: Zp("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Jg(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, rp.h)(Sg, op.getView()),
        {
          t: Zp
        } = (0, np.D)();
      return 0 === gp.lines.length ? null : (0, vp.jsxs)(no, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, vp.jsx)(Dg, {
          children: (0, vp.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zp("greenvilleGame:oreBuyerLevel", {
              level: gp.level
            })
          })
        }),
        status: {
          speaker: Zp("greenvilleGame:oreBuyerName"),
          line: Zp("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, vp.jsx)(mo, {
          roomy: !0,
          children: gp.lines.map(((pp, Zp) => {
            const [Tp, zp, Op, Dp, ap] = pp;
            return (0, vp.jsxs)(Wo, {
              icon: (0, vp.jsx)(yg, {
                line: pp
              }),
              name: (0, vp.jsx)(ko, {
                item: Tp
              }),
              selected: Zp === gp.selected,
              locked: Op > gp.level && 0 === Dp,
              className: qp()("GreenvilleOreTile", {
                Legendary: ap
              }),
              onSelect: () => {
                op.select(Zp)
              },
              children: [(0, vp.jsx)(Ag, {
                line: pp,
                level: gp.level
              }), (0, vp.jsx)(zg, {
                amount: zp,
                inTile: !0
              })]
            }, Tp)
          }))
        }), (0, vp.jsx)(sg, {
          view: gp,
          controller: op
        })]
      })
    }
    const Lg = {
      kind: "greet"
    };

    function kg(pp) {
      return pp.every((pp => {
        let [, , op, gp] = pp;
        return gp >= op
      }))
    }

    function Mg(pp) {
      let [op, gp, Zp, Tp, zp, Op] = pp;
      return {
        slot: op,
        nameKey: gp,
        needs: Zp,
        exp: Tp,
        gold: zp,
        ta: Op,
        ready: kg(Zp)
      }
    }

    function ng(pp, op) {
      let [, , gp, Zp] = pp;
      return op ? gp : gp - Zp
    }

    function Xg(pp, op) {
      let [gp, Zp] = pp;
      return gp === op.item && null !== Zp === op.golden
    }

    function mg(pp, op) {
      return (op.golden ? pp.goldenLines : pp.sellLines).find((pp => Xg(pp, op)))
    }

    function Wg(pp, op) {
      return "sell" === op.action ? wg(function(pp, op, gp) {
        const Zp = pp => {
          if (null !== op && !Xg(pp, op)) return pp;
          const [Zp, Tp, zp, Op, Dp] = pp;
          return [Zp, Tp, zp - ng(pp, gp), gp ? 0 : Op, Dp]
        };
        return {
          ...pp,
          sellLines: pp.sellLines.map(Zp),
          goldenLines: cg(pp.goldenLines.map(Zp))
        }
      }(pp, op.kind, op.all)) : "accept" === op.action ? function(pp, op) {
        var gp;
        const {
          needs: Zp
        } = pp.orders[op], Tp = pp => {
          const [op, gp, Tp, zp, Op] = pp, Dp = Gg(Zp, pp);
          return Dp ? [op, gp, Tp, Math.min(Tp, zp + Dp[2]), Op] : pp
        };
        return {
          ...pp,
          tracked: null !== (gp = pp.tracked) && void 0 !== gp ? gp : op,
          orders: pp.orders.map((pp => pp.slot === op ? {
            ...pp,
            ta: !0
          } : pp)),
          sellLines: pp.sellLines.map(Tp),
          goldenLines: pp.goldenLines.map(Tp)
        }
      }(pp, op.slot) : "track" === op.action ? {
        ...pp,
        tracked: op.slot
      } : wg(function(pp, op) {
        const {
          needs: gp
        } = pp.orders[op], Zp = pp => {
          const [op, Zp, Tp, zp, Op] = pp, Dp = Gg(gp, pp);
          return Dp ? [op, Zp, Tp - Dp[2], zp - Dp[2], Op] : pp
        };
        return {
          ...pp,
          sellLines: pp.sellLines.map(Zp),
          goldenLines: cg(pp.goldenLines.map(Zp)),
          delivering: [...pp.delivering, op]
        }
      }(pp, op.slot))
    }

    function cg(pp) {
      return pp.filter((pp => {
        let [, , op] = pp;
        return op > 0
      }))
    }

    function Gg(pp, op) {
      let [gp, Zp] = op;
      return pp.find((pp => {
        let [op, Tp] = pp;
        return op === gp && Tp === Zp
      }))
    }

    function wg(pp) {
      const op = (op, gp) => {
          const Zp = (null === gp ? pp.sellLines : pp.goldenLines).find((pp => {
            let [gp] = pp;
            return gp === op
          }));
          return Zp ? Zp[2] : 0
        },
        gp = pp.orders.map((gp => {
          if (pp.delivering.includes(gp.slot)) return gp;
          const Zp = gp.needs.map((pp => {
            let [gp, Zp, Tp] = pp;
            return [gp, Zp, Tp, op(gp, Zp)]
          }));
          return {
            ...gp,
            needs: Zp,
            ready: kg(Zp)
          }
        }));
      return {
        ...pp,
        orders: gp
      }
    }

    function Pg(pp) {
      let [, , , op, gp] = pp;
      return [...op, ...gp].reduce(((pp, op) => {
        let [, , gp] = op;
        return pp + gp
      }), 0)
    }
    const Hg = "greenvilleFarmBoardView",
      ug = "greenvilleFarmTrackerView",
      Yg = {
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
        line: Lg
      };
    class xg extends Vo {
      constructor(pp, op, gp, Zp) {
        super(Yg, pp, gp), this.publishTracker = op, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Lg, this.selectTab = pp => {
          this.tab = pp, this.set(this.getBoardView())
        }, this.selectOrder = pp => {
          this.selectedOrder = pp, this.set(this.getBoardView())
        }, this.selectProduce = pp => {
          this.selectedProduce = pp, this.set(this.getBoardView())
        }, this.accept = pp => {
          this.getView().orders[pp].ta || this.queue({
            action: "accept",
            slot: pp
          })
        }, this.track = pp => {
          const op = this.getView();
          op.tracked !== pp && op.orders[pp].ta && this.queue({
            action: "track",
            slot: pp
          })
        }, this.deliver = pp => {
          const op = this.getView(),
            gp = op.orders[pp];
          gp.ta && gp.ready && !op.delivering.includes(pp) && this.queue({
            action: "deliver",
            slot: pp
          })
        }, this.sell = (pp, op) => {
          this.queueSale({
            item: pp,
            golden: op
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Uo(((pp, op) => {
          Zp(function(pp, op) {
            return "sell" !== pp.action ? {
              farmAction: pp.action,
              farmSlot: pp.slot,
              greenvilleFarmRequestId: op
            } : pp.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: op
            } : null === pp.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: op
            } : {
              farmAction: pp.kind.golden ? "sellGolden" : "sell",
              farmSellItem: pp.kind.item,
              greenvilleFarmRequestId: op
            }
          }(pp, op))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      yl(pp) {
        if ("open" === pp[0]) {
          const gp = pp[7],
            Zp = null === gp ? null : this.commands.takeAnswer(gp),
            Tp = !this.getView().open;
          if (null !== gp && Tp) return;
          const zp = this.board;
          if (this.board = pp, Tp) this.onReopened();
          else if (null !== Zp) {
            var op;
            this.line = null !== (op = function(pp, op, gp) {
              const Zp = gp[6] - op[6];
              if (Zp <= 0) return null;
              if ("deliver" === pp.action) return {
                kind: "delivered",
                nameKey: op[1][pp.slot][1],
                gold: Zp
              };
              const Tp = Pg(op) - Pg(gp);
              return "sell" === pp.action && Tp > 0 ? {
                kind: "sold",
                count: Tp,
                gold: Zp
              } : null
            }(Zp, zp, pp)) && void 0 !== op ? op : this.line
          }
          this.show(this.settleView())
        } else "close" === pp[0] ? this.close() : (this.tracker = null === pp[1] ? null : Mg(pp[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Lg;
        const pp = this.toView(this.board).orders.find((pp => pp.ta && pp.ready));
        pp && (this.tab = "orders", this.selectedOrder = pp.slot)
      }
      queueSale(pp, op) {
        const {
          sellLines: gp,
          goldenLines: Zp
        } = this.getView();
        [...gp, ...Zp].some((gp => ng(gp, op) > 0 && (null === pp || Xg(gp, pp)))) && this.queue({
          action: "sell",
          kind: pp,
          all: op
        })
      }
      toView(pp) {
        let [, op, gp, Zp, Tp, zp] = pp;
        return {
          open: !0,
          orders: op.map(Mg),
          tracked: gp,
          sellLines: Zp,
          goldenLines: Tp,
          level: zp,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let pp = this.toView(this.board);
        for (const op of this.commands.getPending()) pp = Wg(pp, op);
        return {
          ...pp,
          selectedProduce: this.pickProduce(pp)
        }
      }
      settleView() {
        const pp = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = pp.selectedProduce), pp
      }
      pickProduce(pp) {
        var op, gp;
        const Zp = this.selectedProduce;
        if (Zp && mg(pp, Zp)) return Zp;
        if (Zp) return {
          item: Zp.item,
          golden: !1
        };
        const [Tp, zp] = null !== (op = null !== (gp = pp.goldenLines[0]) && void 0 !== gp ? gp : pp.sellLines.find((pp => {
          let [, , op] = pp;
          return op > 0
        }))) && void 0 !== op ? op : pp.sellLines[0];
        return {
          item: Tp,
          golden: null !== zp
        }
      }
      queue(pp) {
        this.commands.push(pp), this.set(this.getBoardView())
      }
    }
    var Qg = gp(1966);

    function Eg() {
      const pp = (0, Tp.useRef)(null);
      return (0, Qg.e)(pp), (0, vp.jsx)("span", {
        ref: pp,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function hg(pp) {
      let {
        item: op,
        golden: gp
      } = pp;
      return (0, vp.jsx)("span", {
        className: qp()("GreenvilleFarmProduce", {
          Golden: gp
        }),
        children: (0, vp.jsx)(Mo, {
          item: op
        })
      })
    }

    function tg(pp) {
      let {
        item: op,
        goldenNameKey: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return null !== gp ? (0, vp.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Zp(gp)
      }) : (0, vp.jsx)(ko, {
        item: op
      })
    }
    const eg = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function fg(pp, op) {
      return pp.ta ? pp.ready ? "Ready" : op ? "Tracking" : "Accepted" : "New"
    }

    function Kg(pp) {
      return pp.needs.some((pp => {
        let [, op] = pp;
        return null !== op
      }))
    }

    function Ng(pp) {
      let {
        order: op
      } = pp;
      const [gp, Zp] = op.needs[0];
      return (0, vp.jsx)(hg, {
        item: gp,
        golden: null !== Zp
      })
    }

    function pZ(pp) {
      let {
        state: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsx)("span", {
        className: qp()("GreenvilleBoardBadge GreenvilleFarmState", op),
        children: gp(eg[op])
      })
    }

    function oZ(pp) {
      let {
        needs: op
      } = pp;
      return (0, vp.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: op.map((pp => {
          let [op, gp, Zp, Tp] = pp;
          const zp = Tp >= Zp;
          return (0, vp.jsxs)("span", {
            className: qp()("GreenvilleFarmNeed", {
              Met: zp,
              Golden: null !== gp
            }),
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, vp.jsx)(hg, {
                item: op,
                golden: null !== gp
              })
            }), (0, vp.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, vp.jsx)(tg, {
                item: op,
                goldenNameKey: gp
              })
            }), (0, vp.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [zp && "\u2713 ", Math.min(Tp, Zp), "/", Zp]
            })]
          }, `${op}|${gp}`)
        }))
      })
    }

    function gZ(pp) {
      let {
        order: op,
        inTile: gp = !1
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, vp.jsx)(zg, {
          amount: op.gold,
          inTile: gp
        }), (0, vp.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Zp("greenvilleGame:boardExpGain", {
            exp: op.exp
          })
        })]
      })
    }

    function ZZ(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = op.orders[op.selectedOrder], {
        slot: zp,
        nameKey: Op,
        needs: Dp,
        ta: ap,
        ready: Bp
      } = Tp, Ip = zp === op.tracked, lp = ag(zp, ap, gp.accept), bp = Dp.reduce(((pp, op) => {
        let [, , gp, Zp] = op;
        return pp + Math.max(0, gp - Zp)
      }), 0);
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(Ng, {
          order: Tp
        }),
        name: Zp(Op),
        badges: (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)(pZ, {
            state: fg(Tp, Ip)
          }), Kg(Tp) && (0, vp.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Zp("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, vp.jsx)(oZ, {
          needs: Dp
        }), (0, vp.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:farmBoardReward")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(gZ, {
                order: Tp
              })
            })]
          })
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!ap && (0, vp.jsx)(Ao.d, {
            onClick: lp,
            children: Zp("greenvilleGame:farmOrderAccept")
          }), ap && Ip && (0, vp.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, vp.jsx)(Fo.e, {
              name: "crosshairs"
            }), Zp("greenvilleGame:farmOrderTracking")]
          }), ap && !Ip && (0, vp.jsx)(Ao.Y, {
            onClick: () => {
              gp.track(zp)
            },
            children: Zp("greenvilleGame:farmOrderTrack")
          }), ap && (0, vp.jsx)(Ao.m, {
            disabled: !Bp,
            loading: op.delivering.includes(zp),
            onClick: () => {
              gp.deliver(zp)
            },
            children: Zp("greenvilleGame:farmOrderDeliver")
          }), ap && !Bp && (0, vp.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zp("greenvilleGame:farmBoardMissing", {
              count: bp
            })
          })]
        })]
      })
    }

    function TZ(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(mo, {
          roomy: !0,
          children: op.orders.map((pp => (0, vp.jsxs)(Wo, {
            icon: (0, vp.jsx)(Ng, {
              order: pp
            }),
            name: Zp(pp.nameKey),
            selected: pp.slot === op.selectedOrder,
            className: qp()("GreenvilleFarmBasket", {
              WantsGolden: Kg(pp)
            }),
            onSelect: () => {
              gp.selectOrder(pp.slot)
            },
            children: [(0, vp.jsx)(pZ, {
              state: fg(pp, pp.slot === op.tracked)
            }), (0, vp.jsx)(oZ, {
              needs: pp.needs
            }), (0, vp.jsx)(gZ, {
              order: pp,
              inTile: !0
            })]
          }, pp.slot)))
        }), (0, vp.jsx)(ZZ, {
          view: op,
          controller: gp
        })]
      })
    }

    function zZ(pp) {
      let {
        line: op,
        selected: gp,
        onSelect: Zp
      } = pp;
      const [Tp, zp, Op, , Dp] = op, ap = null !== zp;
      return (0, vp.jsxs)(Wo, {
        icon: (0, vp.jsx)(hg, {
          item: Tp,
          golden: ap
        }),
        name: (0, vp.jsx)(tg, {
          item: Tp,
          goldenNameKey: zp
        }),
        selected: gp,
        className: qp()("GreenvilleFarmCrate", {
          Golden: ap,
          Empty: 0 === Op
        }),
        onSelect: Zp,
        children: [ap && (0, vp.jsx)(Eg, {}), Op > 0 && (0, vp.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Op]
        }), (0, vp.jsx)(zg, {
          amount: Dp,
          inTile: !0
        })]
      })
    }

    function OZ(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = [...op.sellLines, ...op.goldenLines], zp = Tp.some((pp => ng(pp, !1) > 0)), Op = Tp.some((pp => ng(pp, !0) > 0));
      return (0, vp.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, vp.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Zp("greenvilleGame:farmBoardPrices")
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, vp.jsx)(Ao.d, {
            disabled: !zp,
            onClick: gp.sellSpare,
            children: Zp("greenvilleGame:farmStallSellSurplus")
          }), (0, vp.jsx)(Ao.T, {
            disabled: !Op,
            onClick: gp.sellAll,
            children: Zp("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function DZ(pp) {
      let {
        line: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), [Tp, zp, Op, Dp, ap] = op, Bp = null !== zp, Ip = ng(op, !1);
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(hg, {
          item: Tp,
          golden: Bp
        }),
        name: (0, vp.jsx)(tg, {
          item: Tp,
          goldenNameKey: zp
        }),
        badges: Bp && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Zp("greenvilleGame:farmBoardGolden")
        }),
        children: [Bp && (0, vp.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Zp("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, vp.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:boardYouHave")
            }), (0, vp.jsx)("dd", {
              children: Op
            })]
          }), Dp > 0 && (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:farmBoardKept")
            }), (0, vp.jsx)("dd", {
              children: Dp
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:farmBoardSpare")
            }), (0, vp.jsx)("dd", {
              children: Ip
            })]
          }), (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Zp("greenvilleGame:farmBoardPriceEach")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(zg, {
                amount: ap
              })
            })]
          })]
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ip > 0 && (0, vp.jsx)(Ao.m, {
            onClick: () => {
              gp.sell(Tp, Bp)
            },
            children: Zp("greenvilleGame:farmBoardSell", {
              count: Ip
            })
          }), 0 === Op && (0, vp.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zp("greenvilleGame:farmStallNothing")
          }), Op > 0 && 0 === Ip && (0, vp.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Zp("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function aZ(pp) {
      let {
        view: op,
        produce: gp,
        controller: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), zp = pp => {
        const [op, Tp] = pp;
        return (0, vp.jsx)(zZ, {
          line: pp,
          selected: Xg(pp, gp),
          onSelect: () => {
            Zp.selectProduce({
              item: op,
              golden: null !== Tp
            })
          }
        }, `${op}|${null!==Tp}`)
      };
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsxs)(mo, {
          children: [(0, vp.jsx)(OZ, {
            view: op,
            controller: Zp
          }), op.goldenLines.length > 0 && (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Tp("greenvilleGame:farmBoardGoldenCrops")
            }), op.goldenLines.map(zp), (0, vp.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), op.sellLines.map(zp)]
        }), (0, vp.jsx)(DZ, {
          line: mg(op, gp),
          controller: Zp
        })]
      })
    }

    function BZ(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, rp.h)(Hg, op.getView()),
        {
          t: Zp
        } = (0, np.D)(),
        Tp = function(pp) {
          const {
            t: op
          } = (0, np.D)();
          return "delivered" === pp.kind ? op("greenvilleGame:tillieDelivered", {
            order: op(pp.nameKey),
            gold: pp.gold
          }) : "sold" === pp.kind ? op("greenvilleGame:tillieSold", {
            count: pp.count,
            gold: pp.gold
          }) : op("greenvilleGame:tillieGreet")
        }(gp.line),
        zp = gp.selectedProduce;
      if (null === zp) return null;
      const Op = function(pp) {
        return pp.orders.filter((pp => pp.ta && pp.ready)).length
      }(gp);
      return (0, vp.jsxs)(no, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, vp.jsx)(Dg, {
          children: (0, vp.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Zp("greenvilleGame:farmBoardLevel", {
              level: gp.level
            })
          })
        }),
        tabs: (0, vp.jsx)(Xo, {
          tabs: [{
            id: "orders",
            label: Zp("greenvilleGame:farmBoardOrdersTab"),
            badge: Op > 0 && (0, vp.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Zp("greenvilleGame:farmBoardReadyCount", {
                count: Op
              })
            })
          }, {
            id: "stall",
            label: Zp("greenvilleGame:farmBoardStallTab")
          }],
          selected: gp.tab,
          onSelect: op.selectTab
        }),
        status: {
          speaker: Zp("greenvilleGame:farmTillieName"),
          line: Tp
        },
        children: ["orders" === gp.tab && (0, vp.jsx)(TZ, {
          view: gp,
          controller: op
        }), "stall" === gp.tab && (0, vp.jsx)(aZ, {
          view: gp,
          produce: zp,
          controller: op
        })]
      })
    }
    var IZ = gp(65445);

    function lZ(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(ug, null);
      const {
        t: gp
      } = (0, np.D)(), Zp = op.getTracker();
      return null === Zp ? null : (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, vp.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gp(Zp.nameKey)
        }), (0, vp.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Zp.needs.map((pp => {
            let [op, Zp, Tp, zp] = pp;
            return (0, vp.jsxs)("li", {
              className: qp()("GreenvilleTrackerRow", {
                Done: zp >= Tp,
                Golden: null !== Zp
              }),
              children: [(0, vp.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, vp.jsx)(ip.b, {
                  itemName: op,
                  amount: 0
                })
              }), (0, vp.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Zp ? (0, IZ.f)(gp, op) : gp(Zp)
              }), (0, vp.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(zp, Tp), "/", Tp]
              })]
            }, `${op}|${Zp}`)
          }))
        }), Zp.ready && (0, vp.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gp("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const bZ = "greenvillePlaceView",
      jZ = "greenvilleMoodView";
    class qZ {
      constructor(pp, op) {
        this.publishPlace = pp, this.publishMood = op, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      yl(pp) {
        const op = performance.now();
        switch (pp[0]) {
          case "hudMood": {
            const [, gp, Zp, Tp, zp, Op, Dp] = pp;
            return this.mood = {
              energy: gp,
              earningsPercent: Zp,
              breakEvenEnergy: Tp,
              restedEndsAt: zp > 0 ? op + zp : 0,
              adBoosted: Op,
              luckPercent: Dp
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [op, gp, Zp] = pp;
            this.place = {
              kind: op,
              place: gp,
              levels: Zp
            };
            break
          }
          case "hudJob": {
            const [op, gp, Zp, Tp, zp, Op, Dp, ap, Bp] = pp;
            this.place = {
              kind: op,
              place: gp,
              job: Zp,
              level: Tp,
              expInto: zp,
              expNeeded: Op,
              status: null === Dp ? null : CZ(Dp),
              next: null === ap ? null : {
                item: ap[0],
                nameKey: ap[1],
                level: ap[2]
              },
              stats: Bp.map((pp => {
                let [op, gp, Zp, Tp] = pp;
                return {
                  stat: op,
                  value: gp,
                  max: Zp,
                  boosted: Tp
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip] = pp;
            this.place = {
              kind: gp,
              houseName: Zp,
              ownerName: Tp,
              isOwner: zp,
              visitorsAllowed: Op,
              pvp: Dp,
              parkour: ap,
              runStartedAt: Bp < 0 ? null : this.getRunStart(op - Bp),
              bestTimes: Ip.map((pp => {
                let [op, gp] = pp;
                return {
                  playerName: op,
                  seconds: gp
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [op, gp, Zp] = pp;
            this.place = {
              kind: op,
              eliminations: gp,
              wins: Zp
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(pp) {
        var op;
        const gp = "hudHome" === (null === (op = this.place) || void 0 === op ? void 0 : op.kind) ? this.place.runStartedAt : null;
        return null !== gp && Math.abs(gp - pp) < 500 ? gp : pp
      }
    }

    function CZ(pp) {
      switch (pp[0]) {
        case "hudTier":
          return {
            kind: pp[0], tierKey: pp[1], locked: pp[2]
          };
        case "hudBay":
          return {
            kind: pp[0], materialKey: pp[1], objectKey: pp[2], percent: pp[3]
          };
        case "hudBayEmpty":
          return {
            kind: pp[0]
          };
        case "hudFarmTier":
          return {
            kind: pp[0], goldenPercent: pp[1]
          }
      }
    }
    var iZ = gp(6167),
      UZ = gp(1432),
      rZ = gp(1205),
      dZ = gp(41109),
      VZ = gp(1591),
      vZ = gp(937);
    const SZ = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      RZ = vZ.e.dl,
      FZ = 1e3 * RZ,
      AZ = RZ,
      yZ = AZ + 2 * RZ,
      sZ = 4 * yZ + AZ;

    function JZ(pp, op, gp) {
      return op >= pp.x0 && op <= pp.x1 && gp >= pp.z0 && gp <= pp.z1
    }
    const LZ = SZ.h,
      kZ = Object.fromEntries(Object.entries(SZ.e).map((pp => {
        let [op, {
          name: gp
        }] = pp;
        return [op, gp]
      })));

    function MZ(pp, op) {
      return [FZ + AZ + pp * yZ, FZ + AZ + op * yZ]
    }

    function nZ() {
      const pp = [];
      LZ.forEach(((op, gp) => {
        op.forEach(((op, Zp) => {
          if ("residential" !== op.kind) return;
          const [Tp, zp] = MZ(Zp, gp);
          for (const [gp, Op, Dp] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) pp.push({
            chunk: [Tp / RZ + gp, 0, zp / RZ + Op],
            facing: Dp,
            neighbourhood: op.name
          })
        }))
      }));
      const op = FZ + sZ / 2,
        gp = pp => {
          let {
            chunk: gp
          } = pp;
          return Math.hypot(gp[0] * RZ + RZ / 2 - op, gp[2] * RZ + RZ / 2 - op)
        };
      return pp.sort(((pp, op) => gp(pp) - gp(op)))
    }
    const XZ = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      mZ = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function WZ(pp, op) {
      switch (op) {
        case "quarry":
          return kZ.quarry;
        case "demolitionYard":
          return kZ.industry;
        case "marketStreet":
          return kZ.market;
        case "farm":
          return kZ.farm;
        case "lumberMill":
          return kZ.lumberMill;
        case "supermarket":
          return pp("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return pp(`greenvilleGame:${op}`)
      }
    }

    function cZ(pp) {
      let {
        controller: op,
        children: gp
      } = pp;
      (0, rp.h)(bZ, null);
      const [Zp, zp] = (0, Tp.useState)(null), [Op, Dp] = (0, Tp.useState)(null);
      (0, iZ.p)(Op, ".RightElements"),
      function(pp) {
        const op = (0, dZ.e)(Cp.n),
          gp = (0, rZ.p)(UZ.g);
        (0, Tp.useLayoutEffect)((() => {
          if (!pp || null === op || !gp) return;
          const Zp = new ResizeObserver((() => {
            pp.style.setProperty("--greenville-top-bar-below", `${Math.ceil(op-pp.getBoundingClientRect().top)}px`)
          }));
          return Zp.observe(pp, {
            box: "border-box"
          }), () => {
            Zp.disconnect(), pp.style.removeProperty("--greenville-top-bar-below")
          }
        }), [pp, op, gp])
      }(Zp);
      const ap = op.getPlace(),
        Bp = "hudTown" === (null === ap || void 0 === ap ? void 0 : ap.kind) ? ap : null;
      return (0, vp.jsx)(Cp.f, {
        placement: "topRight",
        children: (0, vp.jsx)("div", {
          ref: zp,
          className: "GreenvilleHudColumn",
          children: (0, vp.jsxs)("div", {
            ref: Dp,
            className: "GreenvilleHudColumnStack",
            children: [gp, Bp && (0, vp.jsx)(wZ, {
              levels: Bp.levels
            }), "hudJob" === (null === ap || void 0 === ap ? void 0 : ap.kind) && (0, vp.jsx)(PZ, {
              job: ap
            }), "hudHome" === (null === ap || void 0 === ap ? void 0 : ap.kind) && ap.bestTimes.length > 0 && (0, vp.jsx)(HZ, {
              home: ap
            }), "hudSpleef" === (null === ap || void 0 === ap ? void 0 : ap.kind) && (0, vp.jsx)(Zo.b, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, vp.jsx)(GZ, {
                rows: [
                  ["greenvilleGame:spleefEliminations", ap.eliminations],
                  ["greenvilleGame:spleefWins", ap.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function GZ(pp) {
      let {
        rows: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: op.map((pp => {
          let [op, Zp] = pp;
          return (0, vp.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gp(op)
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, oo.g)(Zp)
            })]
          }, op)
        }))
      })
    }

    function wZ(pp) {
      let {
        levels: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, vp.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gp("greenvilleGame:jobs")
        }), (0, vp.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Zp.map(((pp, Zp) => {
            const Tp = op[Zp],
              zp = gp(`greenvilleGame:${pp}`);
            return (0, vp.jsxs)("li", {
              className: qp()("GreenvilleJobsStripJob", {
                Max: Tp >= 50
              }),
              "aria-label": gp("greenvilleGame:jobLevel", {
                job: zp,
                level: Tp
              }),
              children: [(0, vp.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, vp.jsx)(ip.b, {
                  itemName: XZ[pp],
                  amount: 0
                })
              }), (0, vp.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: zp
              }), (0, vp.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: gp("greenvilleGame:levelShort", {
                  level: Tp
                })
              })]
            }, pp)
          }))
        })]
      })
    }

    function PZ(pp) {
      let {
        job: {
          stats: op,
          next: gp
        }
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: [op.length > 0 && (0, vp.jsx)(Zo.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, vp.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: op.map((pp => {
              let {
                stat: op,
                value: gp,
                max: Tp,
                boosted: zp
              } = pp;
              return (0, vp.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, vp.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Zp(mZ[op])
                }), (0, vp.jsxs)("span", {
                  className: qp()("GreenvilleTrackerValue", {
                    Boosted: zp
                  }),
                  children: [(0, oo.g)(gp), null !== Tp && `/${(0,oo.g)(Tp)}`]
                })]
              }, op)
            }))
          })
        }), null !== gp && (0, vp.jsxs)(Zo.b, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Zp("greenvilleGame:nextUnlock")
          }), (0, vp.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, vp.jsx)(ip.b, {
                itemName: gp.item,
                amount: 0
              })
            }), (0, vp.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, vp.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Zp(gp.nameKey)
              }), (0, vp.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Zp("greenvilleGame:unlockAtLevel", {
                  level: gp.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function HZ(pp) {
      let {
        home: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, np.D)(), Tp = (0, Tg.i)("hiddenPlayerNames");
      return (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, vp.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, vp.jsx)(Fo.e, {
            name: "trophy"
          }), gp("greenvilleGame:parkourBestTimes")]
        }), (0, vp.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: op.bestTimes.slice(0, 3).map(((pp, op) => {
            let {
              playerName: zp,
              seconds: Op
            } = pp;
            return (0, vp.jsxs)("li", {
              className: qp()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === op
              }),
              children: [(0, vp.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: op + 1
              }), (0, vp.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, VZ.d)(zp, Tp)
              }), (0, vp.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: gp("greenvilleGame:parkourTime", {
                  seconds: Op.toLocaleString(Zp.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${op}|${zp}`)
          }))
        })]
      })
    }
    const uZ = "greenvilleLevelUpsView";
    class YZ {
      constructor(pp) {
        this.publishReveals = pp, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = pp => {
          var op, gp;
          this.dispose(), this.heldAfterToken = null !== (op = null === (gp = this.reveals[0]) || void 0 === gp ? void 0 : gp.token) && void 0 !== op ? op : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), pp)
        }, this.celebrate = (pp, op) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: pp,
            gold: op,
            token: ++this.token
          }])
        }, this.revealed = pp => {
          this.setReveals(this.reveals.filter((op => op.token !== pp)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((pp => pp.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      yl(pp) {
        const [op, gp, Zp] = pp;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: op,
          level: gp,
          unlocks: Zp.map((pp => {
            let [op, gp, Zp] = pp;
            return {
              item: op,
              nameKey: gp,
              level: Zp
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(pp) {
        this.reveals = pp, this.publishReveals(this.getReveals())
      }
    }
    const xZ = [{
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
      QZ = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      EZ = Array.from({
        length: 16
      }, ((pp, op) => ({
        "--angle": 360 * op / 16 + op % 3 * 7 + "deg",
        "--distance": 5 + op % 4 * 1.2 + "rem",
        "--delay": op % 5 * 30 + "ms"
      })));

    function hZ(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(uZ, null);
      const gp = op.getReveals();
      return 0 === gp.length ? null : (0, Lp.createPortal)((0, vp.jsx)(tZ, {
        reveal: gp[0],
        onDone: op.revealed
      }, gp[0].token), document.body)
    }

    function tZ(pp) {
      let {
        reveal: op,
        onDone: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), zp = (0, Tp.useRef)(null), Op = "levelUp" === op.kind ? op.unlocks : [], Dp = 0 === Op.length ? 2600 : 4200;
      return (0, Tp.useLayoutEffect)((() => {
        const pp = document.querySelector(".GreenvilleTopBar");
        pp && zp.current.style.setProperty("--top-bar-bottom", `${pp.getBoundingClientRect().bottom}px`)
      }), []), (0, Tp.useEffect)((() => {
        const pp = zp.current.animate(xZ, {
          duration: Dp,
          fill: "both"
        });
        return pp.onfinish = () => {
          gp(op.token)
        }, () => {
          pp.onfinish = null, pp.cancel()
        }
      }), [op, Dp, gp]), (0, vp.jsxs)("div", {
        ref: zp,
        className: qp()("GreenvilleLevelUpReveal", {
          Plain: 0 === Op.length
        }),
        style: {
          "--reveal-ms": `${Dp}ms`,
          "--unlock-count": Op.length
        },
        role: "status",
        children: [Op.length > 0 && (0, vp.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, vp.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, vp.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, vp.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, vp.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: EZ.map(((pp, op) => (0, vp.jsx)("span", {
                style: pp
              }, op)))
            }), (0, vp.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Op.map((pp => (0, vp.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, vp.jsx)(ip.b, {
                  itemName: pp.item,
                  amount: 0
                })
              }, `${pp.level}|${pp.nameKey}`)))
            })]
          })
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === op.kind && (0, vp.jsx)(eZ, {
            levelUp: op
          }), "celebration" === op.kind && (0, vp.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Zp(QZ[op.celebration], {
              gold: (0, oo.g)(op.gold)
            })
          })]
        })]
      })
    }

    function eZ(pp) {
      let {
        levelUp: {
          job: op,
          level: gp,
          unlocks: Zp
        }
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), zp = Tp(`greenvilleGame:${op}`);
      return (0, vp.jsxs)(vp.Fragment, {
        children: [Zp.length > 0 && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Tp("greenvilleGame:levelUpUnlockHeading", {
              job: zp,
              level: 1 === Zp.length ? Zp[0].level : gp
            })
          }), (0, vp.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Zp.map((pp => (0, vp.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Tp(pp.nameKey)
            }, `${pp.level}|${pp.nameKey}`)))
          })]
        }), 0 === Zp.length && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Tp("greenvilleGame:levelUpHeading")
          }), (0, vp.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Tp("greenvilleGame:jobLevel", {
              job: zp,
              level: gp
            })
          })]
        })]
      })
    }
    const fZ = "greenvilleMarketView";

    function KZ(pp) {
      return pp.map((pp => {
        let [op, gp, Zp, Tp, zp, Op] = pp;
        return {
          key: `${op}|${gp}|${Zp}|${Tp}|${zp}`,
          icon: op,
          target: [gp, Zp, Tp],
          item: zp,
          label: Op
        }
      }))
    }

    function NZ(pp, op) {
      return op > 0 ? pp + op : 0
    }
    class pT {
      constructor(pp) {
        this.Zl = pp, this.view = null
      }
      getView() {
        return this.view
      }
      yl(pp) {
        const op = performance.now();
        switch (pp[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [gp, Zp, Tp, zp, Op, Dp] = pp;
            this.view = {
              job: {
                kind: gp,
                goods: Zp,
                shelves: zp,
                speedyEndsAt: NZ(op, Op),
                onTimeEndsAt: NZ(op, Dp)
              },
              waypoints: KZ(Tp)
            };
            break
          }
          case "marketStock": {
            const [gp, Zp, Tp, zp, Op] = pp;
            this.view = {
              job: {
                kind: gp,
                goods: Zp,
                shelves: [],
                speedyEndsAt: NZ(op, zp),
                onTimeEndsAt: NZ(op, Op)
              },
              waypoints: KZ(Tp)
            };
            break
          }
          case "marketDeliver": {
            const [gp, Zp, Tp, zp, Op, Dp] = pp;
            this.view = {
              job: {
                kind: gp,
                parcelsLeft: Zp,
                delivered: Tp,
                gold: zp,
                endsAt: op + Dp
              },
              waypoints: KZ(Op)
            };
            break
          }
        }
        this.Zl(this.view)
      }
    }
    var oT = gp(41516);
    const gT = [{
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

    function ZT(pp) {
      var op;
      let {
        controller: gp
      } = pp;
      (0, rp.h)(fZ, null);
      const Zp = null === (op = gp.getView()) || void 0 === op ? void 0 : op.job;
      return "marketDeliver" !== (null === Zp || void 0 === Zp ? void 0 : Zp.kind) ? null : (0, vp.jsx)(Cp.f, {
        placement: "topCentre",
        children: (0, vp.jsx)(TT, {
          endsAt: Zp.endsAt,
          delivered: Zp.delivered
        })
      })
    }

    function TT(pp) {
      let {
        endsAt: op,
        delivered: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), zp = (0, oT.i)(op), Op = (0, Tp.useRef)(null), Dp = (0, Tp.useRef)(null), ap = (0, Tp.useRef)({
        endsAt: op,
        delivered: gp
      }), [Bp, lp] = (0, Tp.useState)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const pp = gp > ap.current.delivered ? Math.round((op - ap.current.endsAt) / 1e3) : 0;
        var Zp;
        (ap.current = {
          endsAt: op,
          delivered: gp
        }, pp <= 0) || (lp((op => {
          var gp;
          return {
            seconds: pp,
            token: (null !== (gp = null === op || void 0 === op ? void 0 : op.token) && void 0 !== gp ? gp : 0) + 1
          }
        })), (0, Ip.b)() || (null === (Zp = Dp.current) || void 0 === Zp || Zp.cancel(), Dp.current = Op.current.animate(gT, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [op, gp]), (0, Tp.useEffect)((() => () => {
        var pp;
        null === (pp = Dp.current) || void 0 === pp || pp.cancel()
      }), []), (0, vp.jsxs)("div", {
        className: qp()("GreenvilleMarketCountdown Market", {
          Urgent: zp < 10
        }),
        role: "timer",
        children: [(0, vp.jsx)("div", {
          ref: Op,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, oT.d)(zp)
        }), null !== Bp && (0, vp.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            lp(null)
          },
          children: Zp("greenvilleGame:marketCountdownAdded", {
            seconds: Bp.seconds
          })
        }, Bp.token)]
      })
    }

    function zT(pp) {
      var op;
      let {
        controller: gp
      } = pp;
      (0, rp.h)(fZ, null);
      const Zp = null === (op = gp.getView()) || void 0 === op ? void 0 : op.job;
      return Zp ? (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Zp.kind && (0, vp.jsx)(aT, {
          shift: Zp
        }), "marketDeliver" !== Zp.kind && (0, vp.jsx)(OT, {
          task: Zp
        })]
      }) : null
    }

    function OT(pp) {
      let {
        task: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)(), Zp = "marketPick" === op.kind && op.goods.every((pp => {
        let [, op] = pp;
        return 0 === op
      }));
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gp("marketPick" === op.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, vp.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: op.goods.map((pp => {
            let [op, Zp, Tp] = pp;
            return (0, vp.jsxs)("li", {
              className: qp()("GreenvilleTrackerRow", {
                Done: 0 === Zp
              }),
              children: [(0, vp.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, vp.jsx)(ip.b, {
                  itemName: op,
                  amount: 0
                })
              }), (0, vp.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, IZ.f)(gp, op)
              }), (0, vp.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Tp - Zp, "/", Tp]
              })]
            }, op)
          }))
        }), Zp && (0, vp.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gp("greenvilleGame:marketPanelReturn")
        }), (0, vp.jsx)(DT, {
          speedyEndsAt: op.speedyEndsAt,
          onTimeEndsAt: op.onTimeEndsAt
        })]
      })
    }

    function DT(pp) {
      let {
        speedyEndsAt: op,
        onTimeEndsAt: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), Tp = (0, oT.i)(op), zp = (0, oT.i)(gp);
      return Tp > 0 ? (0, vp.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Zp("greenvilleGame:marketPanelSpeedy", {
          seconds: Tp
        })
      }) : zp > 0 ? (0, vp.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Zp("greenvilleGame:marketPanelOnTime", {
          seconds: zp
        })
      }) : null
    }

    function aT(pp) {
      let {
        shift: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: gp("greenvilleGame:marketPanelDeliveries")
        }), (0, vp.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, vp.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gp("greenvilleGame:marketPanelParcels")
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: op.parcelsLeft
            })]
          }), (0, vp.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gp("greenvilleGame:marketPanelDelivered")
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: op.delivered
            })]
          }), (0, vp.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: gp("greenvilleGame:marketPanelEarned")
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, vp.jsx)(ip.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, oo.g)(op.gold)
            })]
          })]
        }), 0 === op.parcelsLeft && (0, vp.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: gp("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var BT = gp(65295);
    const IT = [1, .8, .2],
      lT = .02,
      bT = [];
    class jT {
      constructor(pp, op) {
        this.api = pp, this.market = op, this.shelves = bT, this.goods = new Map
      }
      frame() {
        var pp;
        const op = null === (pp = this.market.getView()) || void 0 === pp ? void 0 : pp.job,
          gp = "marketPick" === (null === op || void 0 === op ? void 0 : op.kind) ? op.shelves : bT;
        if (gp !== this.shelves) {
          this.shelves = gp;
          for (const [pp, op] of this.goods) {
            gp.some((op => {
              let [gp] = op;
              return gp === pp
            })) || (this.disposeMeshes(op), this.goods.delete(pp))
          }
          for (const [pp, op] of gp) this.goods.has(pp) || this.goods.set(pp, [this.buildMesh(op, !1), this.buildMesh(op, !0)])
        }
      }
      dispose() {
        for (const pp of this.goods.values()) this.disposeMeshes(pp);
        this.goods.clear(), this.shelves = bT
      }
      buildMesh(pp, op) {
        const gp = [pp[0], pp[1], pp[2]],
          Zp = [],
          Tp = [];
        for (let zp = 0; zp < pp.length; zp += 6) {
          const Op = [pp[zp] - gp[0] - lT, pp[zp + 1] - gp[1] - lT, pp[zp + 2] - gp[2] - lT],
            Dp = [pp[zp + 3] - gp[0] + lT, pp[zp + 4] - gp[1] + lT, pp[zp + 5] - gp[2] + lT],
            ap = [Dp[0] - Op[0], Dp[1] - Op[1], Dp[2] - Op[2]],
            Bp = [(Op[0] + Dp[0]) / 2, (Op[1] + Dp[1]) / 2, (Op[2] + Dp[2]) / 2];
          op ? (0, BT.d)(Zp, Tp, Bp, ap, .06) : (0, BT.j)(Zp, Tp, Bp, ap)
        }
        return this.api.createGameMesh({
          positions: Zp,
          indices: Tp
        }, {
          rgb: IT,
          alpha: op ? .85 : .14
        }, gp)
      }
      disposeMeshes(pp) {
        for (const op of pp) this.api.disposeGameMesh(op)
      }
    }
    const qT = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      CT = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function iT(pp) {
      let {
        market: op,
        markers: gp
      } = pp;
      (0, rp.h)(fZ, null);
      const Zp = op.getView();
      if (null === Zp || void 0 === Zp || !Zp.waypoints.length) return null;
      const {
        job: Tp,
        waypoints: zp
      } = Zp, Op = "marketDeliver" === Tp.kind ? [] : Tp.goods;
      return (0, vp.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: zp.map((pp => {
          var op, Zp;
          return (0, vp.jsx)(UT, {
            waypoint: pp,
            left: null !== (op = null === (Zp = Op.find((op => {
              let [gp] = op;
              return gp === pp.item
            }))) || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== op ? op : null,
            bind: gp.waypoints.bindMarker(pp.key)
          }, pp.key)
        }))
      })
    }

    function UT(pp) {
      let {
        waypoint: {
          icon: op,
          item: gp,
          label: Zp
        },
        left: Tp,
        bind: zp
      } = pp;
      return (0, vp.jsxs)(rT, {
        bind: zp,
        look: CT[op],
        label: Zp,
        children: [null !== gp && (0, vp.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, vp.jsx)(ip.b, {
            itemName: gp,
            amount: 0
          })
        }), null !== Tp && (0, vp.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Tp]
        }), null === gp && (0, vp.jsx)(Fo.e, {
          name: qT[op]
        })]
      })
    }

    function rT(pp) {
      let {
        bind: op,
        look: gp,
        label: Zp,
        extra: Tp,
        children: zp
      } = pp;
      return (0, vp.jsxs)("div", {
        ref: op,
        className: qp()("GreenvilleMarketWaypoint", {
          House: "house" === gp,
          Shelf: "shelf" === gp
        }),
        children: ["house" === gp && (0, vp.jsx)(dT, {}), (0, vp.jsx)(Zo.b, {
          level: "plain" === gp ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: zp
        }), Tp, (0, vp.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Zp && (0, vp.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Zp
          }), (0, vp.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function dT() {
      const pp = (0, Tp.useRef)(null);
      return (0, Qg.e)(pp), (0, vp.jsx)("span", {
        ref: pp,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const VT = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class vT {
      constructor(pp) {
        this.market = pp, this.waypoints = new Bp.b(VT, "greenvilleGame:marketDistance")
      }
      frame(pp, op) {
        this.waypoints.setRender(pp);
        const gp = this.market.getView();
        if (gp && this.waypoints.hasMarkers())
          for (const {
              key: Zp,
              icon: Tp,
              target: zp
            }
            of gp.waypoints) {
            const [pp, Op, Dp] = zp;
            if (this.waypoints.update(Zp, pp, Op + 1, Dp, op), "marketShelf" === Tp && "marketPick" === gp.job.kind) {
              const gp = null !== op && Math.hypot(pp - op[0], Dp - op[2]) < 6;
              this.waypoints.toggleClass(Zp, "Near", gp)
            }
          }
      }
    }
    const ST = "greenvilleMapView",
      RT = {
        open: !1
      };
    class FT extends Vo {
      constructor(pp, op, gp) {
        super(RT, pp, op), this.nav = gp, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(pp) {
        super.set(pp), this.nav.setFullMapOpen(pp.open)
      }
    }
    var AT = gp(65699),
      yT = gp(65714);
    const sT = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function JT(pp, op) {
      return op.map(((op, gp) => {
        const Zp = op.lastIndexOf(" "),
          Tp = op.slice(Zp + 1);
        let zp = sT[Tp];
        return void 0 === zp && (console.warn(`Greenville street "${op}" has no suffix abbreviation`), zp = Tp), {
          axis: pp,
          line: gp,
          name: op,
          shortName: op.slice(0, Zp),
          suffix: zp
        }
      }))
    }
    const LT = {
        eastWest: JT("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: JT("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      kT = {
        kind: "outside"
      };

    function MT(pp, op, gp) {
      return 100 * (pp + 1) + op + (gp ? 1 : 0)
    }

    function nT(pp, op, gp, Zp) {
      return {
        x0: FZ + pp,
        z0: FZ + op,
        x1: FZ + pp + gp - 1,
        z1: FZ + op + Zp - 1
      }
    }
    let XT = null;

    function mT(pp, op, gp, Zp) {
      if (Zp && "outside" !== Zp.kind) {
        const {
          box: gp
        } = Zp;
        if (!JZ(gp, pp, op) && JZ({
            x0: gp.x0 - 2,
            z0: gp.z0 - 2,
            x1: gp.x1 + 2,
            z1: gp.z1 + 2
          }, pp, op)) return Zp
      }
      return function(pp, op, gp) {
        const {
          eastWest: Zp,
          northSouth: Tp
        } = LT;
        switch (pp.kind) {
          case "outside":
            return kT;
          case "street": {
            const op = pp.segment * yZ + AZ,
              gp = pp.line * yZ;
            return {
              kind: "street",
              box: "eastWest" === pp.axis ? nT(op, gp, yZ - AZ, AZ) : nT(gp, op, AZ, yZ - AZ),
              street: LT[pp.axis][pp.line],
              block: 100 * (pp.segment + 1)
            }
          }
          case "junction": {
            const zp = nT(pp.column * yZ, pp.row * yZ, AZ, AZ),
              Op = [Zp[pp.row], Tp[pp.column]],
              Dp = "street" === (null === gp || void 0 === gp ? void 0 : gp.kind) ? gp.street : "junction" === (null === gp || void 0 === gp ? void 0 : gp.kind) ? gp.along : null,
              ap = Dp && Op.includes(Dp) ? Dp : Math.abs(Math.sin(op)) > Math.abs(Math.cos(op)) ? Op[0] : Op[1];
            return {
              kind: "junction",
              box: zp,
              along: ap,
              cross: ap === Op[0] ? Op[1] : Op[0]
            }
          }
          case "plot": {
            const op = pp.column * yZ + AZ + pp.dx * AZ,
              gp = pp.row * yZ + AZ + pp.dz * AZ,
              Tp = 0 === pp.dz;
            return {
              kind: "plot",
              box: nT(op, gp, AZ, AZ),
              plotId: (zp = (FZ + op) / AZ, Op = (FZ + gp) / AZ, XT || (XT = new Map(nZ().map(((pp, op) => {
                let {
                  chunk: gp
                } = pp;
                return [`${gp[0]},${gp[2]}`, op + 1]
              })))), XT.get(`${zp},${Op}`)),
              number: MT(pp.column, 0 === pp.dx ? 30 : 70, Tp),
              street: Zp[Tp ? pp.row : pp.row + 1],
              neighbourhood: pp.neighbourhood
            }
          }
          case "tile": {
            const {
              column: op,
              row: gp,
              district: Tp
            } = pp;
            return {
              kind: "tile",
              box: nT(op * yZ + AZ, gp * yZ + AZ, yZ - AZ, yZ - AZ),
              district: Tp,
              number: MT(op, 50, !0),
              street: Zp[gp]
            }
          }
        }
        var zp, Op
      }(function(pp, op) {
        const gp = pp - FZ,
          Zp = op - FZ;
        if (gp < 0 || Zp < 0 || gp >= sZ || Zp >= sZ) return {
          kind: "outside"
        };
        const Tp = Math.floor(gp / yZ),
          zp = Math.floor(Zp / yZ),
          Op = gp - Tp * yZ - AZ,
          Dp = Zp - zp * yZ - AZ;
        if (Op < 0 && Dp < 0) return {
          kind: "junction",
          column: Tp,
          row: zp
        };
        if (Dp < 0) return {
          kind: "street",
          axis: "eastWest",
          line: zp,
          segment: Tp
        };
        if (Op < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Tp,
          segment: zp
        };
        const ap = LZ[zp][Tp];
        return "residential" === ap.kind ? {
          kind: "plot",
          column: Tp,
          row: zp,
          dx: Math.floor(Op / AZ),
          dz: Math.floor(Dp / AZ),
          neighbourhood: ap.name
        } : {
          kind: "tile",
          column: Tp,
          row: zp,
          district: ap.district
        }
      }(pp, op), gp, Zp)
    }

    function WT(pp) {
      switch (pp.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${pp.along.name}|${pp.cross.name}`;
        case "plot":
        case "tile":
          return `${pp.kind}|${pp.number}|${pp.street.name}`;
        case "street":
          return `street|${pp.block}|${pp.street.name}`
      }
    }
    const cT = vZ.e.dl,
      GT = {
        origin: FZ,
        size: sZ,
        MZ: -2 * cT,
        nZ: 4 * cT
      },
      wT = new Set(["quarry", "industry"]);
    const PT = {
        origin: 1562 * cT,
        size: 13 * cT,
        MZ: 0,
        nZ: 5 * cT
      },
      HT = gp.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var uT = gp(65729),
      YT = gp(65705),
      xT = gp(42122),
      QT = gp(42119),
      ET = gp(961);
    const hT = vZ.e.dl;
    class tT {
      constructor(pp, op, gp) {
        this.api = pp, this.map = op, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(hT, hT), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Eb = !1, this.ids = new Uint16Array(hT * hT), this.tops = new Int32Array(hT * hT), this.edgeIds = new Uint16Array(hT), this.edgeTops = new Int32Array(hT), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = pp => {
          this.cancelIdle = null;
          let op = !1;
          const gp = performance.now();
          let Zp = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Tp of this.order) {
              if (!this.readVersions(Tp)) continue;
              const zp = !pp.didTimeout && pp.timeRemaining() < 2;
              if (!Zp && (zp || performance.now() - gp > 6)) {
                op = !0;
                break
              }
              Zp = !1, this.versions.set(this.current, Tp * this.layers), this.paint(Tp % this.columns, Math.floor(Tp / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(op ? 0 : 500)
        };
        const {
          origin: Zp,
          size: Tp,
          MZ: zp,
          nZ: Op
        } = op.area;
        this.columns = Tp / hT, this.lowestLayer = zp / hT, this.layers = (Op - zp) / hT, this.plots = new Set(gp.map((pp => {
          let {
            chunkX: op,
            chunkZ: gp
          } = pp;
          return gp * this.columns + op
        }))), this.heights = new Int32Array(Tp * Tp).fill(xT.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Tp, this.canvas.height = Tp, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== gp.length ? (this.focusOn(Zp + Tp / 2, Zp + Tp / 2), Promise.all([(0, QT.e)(), this.drawBakedMap()]).then((pp => {
          let [op] = pp;
          this.colours = {
            lookup: op,
            drawn: op.getDrawnIds()
          }
        }), (pp => {
          console.error("Greenville map: block colours failed to load", pp)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(pp) {
        this.host = pp, null === pp || void 0 === pp || pp.replaceChildren(this.canvas)
      }
      focusOn(pp, op) {
        const {
          columns: gp
        } = this, {
          origin: Zp
        } = this.map.area, Tp = Math.min(gp - 1, Math.max(0, Math.floor((pp - Zp) / hT))), zp = Math.min(gp - 1, Math.max(0, Math.floor((op - Zp) / hT)));
        Tp === this.focus.column && zp === this.focus.row || (this.focus = {
          column: Tp,
          row: zp
        }, this.order = [...this.plots].sort(((pp, op) => Math.hypot(pp % gp - Tp, Math.floor(pp / gp) - zp) - Math.hypot(op % gp - Tp, Math.floor(op / gp) - zp))))
      }
      forget(pp, op) {
        const gp = op * this.columns + pp;
        this.stale[gp] = 1, this.versions.fill(NaN, gp * this.layers, (gp + 1) * this.layers)
      }
      dispose() {
        var pp, op;
        null !== this.timer && clearTimeout(this.timer), null === (pp = this.cancelIdle) || void 0 === pp || pp.call(this), this.host = null, this.Eb = !0, null === (op = this.baked) || void 0 === op || op.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const pp = await fetch(this.map.imageUrl);
          if (!pp.ok) throw new Error(`HTTP ${pp.status}`);
          const op = await createImageBitmap(await pp.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Eb) return void op.close();
          this.baked = op, this.context.drawImage(op, 0, 0)
        } catch (pp) {
          console.error("Greenville map: the baked map failed to load", pp)
        }
      }
      schedule(pp) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ET.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), pp)
      }
      readVersions(pp) {
        const {
          origin: op
        } = this.map.area, gp = op / hT + pp % this.columns, Zp = op / hT + Math.floor(pp / this.columns);
        let Tp = !1;
        for (let Op = 0; Op < this.layers; Op++) {
          var zp;
          const op = null !== (zp = this.api.getChunkVersion(gp, this.lowestLayer + Op, Zp)) && void 0 !== zp ? zp : 0;
          this.current[Op] = op, Tp ||= op !== this.versions[pp * this.layers + Op]
        }
        return Tp
      }
      repaintIfPainted(pp, op) {
        const gp = op * this.columns + pp;
        pp < this.columns && op < this.columns && 1 === this.painted[gp] && this.versions.fill(NaN, gp * this.layers, (gp + 1) * this.layers)
      }
      storeHeights(pp, op) {
        const {
          size: gp
        } = this.map.area;
        let Zp = !1,
          Tp = !1;
        for (let zp = 0; zp < this.ids.length; zp++) {
          const Op = zp % hT,
            Dp = Math.floor(zp / hT),
            ap = (op * hT + Dp) * gp + pp * hT + Op,
            Bp = 0 === this.ids[zp] ? xT.e : this.tops[zp];
          this.heights[ap] !== Bp && (Zp ||= Op === hT - 1, Tp ||= Dp === hT - 1, this.heights[ap] = Bp)
        }
        Zp && this.repaintIfPainted(pp + 1, op), Tp && this.repaintIfPainted(pp, op + 1)
      }
      readEdgeHeights(pp, op, gp, Zp, Tp) {
        const {
          origin: zp,
          size: Op,
          MZ: Dp,
          nZ: ap
        } = this.map.area;
        this.api.readColumnTops(pp, op, gp, Zp, Dp, ap, Tp, this.edgeIds, this.edgeTops);
        const Bp = gp - pp;
        for (let Ip = 0; Ip < hT; Ip++) {
          const gp = (op - zp + Math.floor(Ip / Bp)) * Op + pp - zp + Ip % Bp;
          this.heights[gp] = 0 === this.edgeIds[Ip] ? xT.e : this.edgeTops[Ip]
        }
      }
      paint(pp, op, gp, Zp) {
        const {
          origin: Tp,
          size: zp,
          MZ: Op,
          nZ: Dp
        } = this.map.area, ap = op * this.columns + pp, Bp = 1 === this.stale[ap];
        this.stale[ap] = 0;
        const Ip = Tp + pp * hT,
          lp = Tp + op * hT,
          bp = zp - (pp + 1) * hT,
          {
            ids: jp,
            tops: qp,
            heights: Cp
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(Bp && (this.context.clearRect(bp, op * hT, hT, hT), this.baked && this.context.drawImage(this.baked, bp, op * hT, hT, hT, bp, op * hT, hT, hT), jp.fill(0), this.storeHeights(pp, op)));
        this.painted[ap] = 1, this.api.readColumnTops(Ip, lp, Ip + hT, lp + hT, Op, Dp, Zp, jp, qp), this.storeHeights(pp, op), this.plots.has(ap - 1) || this.readEdgeHeights(Ip - 1, lp, Ip, lp + hT, Zp), this.plots.has(ap - this.columns) || this.readEdgeHeights(Ip, lp - 1, Ip + hT, lp, Zp);
        const ip = this.image.data;
        for (let Up = 0; Up < hT; Up++)
          for (let Zp = 0; Zp < hT; Zp++) {
            const Tp = 4 * (Up * hT + hT - 1 - Zp),
              Op = jp[Up * hT + Zp];
            if (0 === Op) {
              ip[Tp + 3] = 0;
              continue
            }
            const Dp = pp * hT + Zp,
              ap = op * hT + Up;
            gp.drawPixel(ip, Tp, Op, qp[Up * hT + Zp], Cp[(ap - 1) * zp + Dp], Cp[ap * zp + Dp - 1])
          }
        this.context.putImageData(this.image, bp, op * hT)
      }
    }
    const eT = 5 * Math.PI / 180,
      fT = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class KT {
      constructor(pp) {
        this.onTerrainHost = pp, this.terrainHost = null, this.Xl = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...fT
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = pp => {
          this.terrainHost = pp, this.onTerrainHost()
        }, this.mountWorld = pp => {
          var op;
          this.Xl = pp, this.written = {
            ...fT
          }, null === (op = this.worldResize) || void 0 === op || op.disconnect(), this.worldResize = null, pp && (this.worldResize = new ResizeObserver((pp => {
            let [op] = pp;
            this.worldPx = {
              width: op.contentRect.width,
              height: op.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(pp))
        }, this.mountArrow = pp => {
          var op;
          this.arrowTrack = pp, this.arrow = null !== (op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".GreenvilleNavArrow")) && void 0 !== op ? op : null, this.written = {
            ...fT
          }
        }, this.mountGoal = pp => {
          this.goalTrack = pp, pp && (pp.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(pp) {
        this.goal = pp, this.goalTrack && (this.goalTrack.hidden = null === pp), this.written.left = NaN
      }
      write(pp, op, gp, Zp, Tp, zp, Op) {
        const {
          Xl: Dp,
          arrowTrack: ap,
          arrow: Bp,
          written: Ip
        } = this;
        if (!Dp || !ap || !Bp) return;
        const lp = Math.abs(Math.atan2(Math.sin(gp - Ip.heading), Math.cos(gp - Ip.heading))),
          bp = zp !== Ip.scale,
          {
            width: jp,
            height: qp
          } = this.worldPx,
          Cp = bp || !(Math.hypot((Zp - Ip.left) * jp, (Tp - Ip.top) * qp) < 1),
          ip = bp || !(Math.hypot(pp - Ip.u, op - Ip.v) * Math.min(jp, qp) * zp < 1);
        Cp && (this.written.left = Zp, this.written.top = Tp, Dp.style.transform = `translate(${100*Zp}%, ${100*Tp}%) scale(${zp})`, this.writeGoal(Zp, Tp, zp)), ip && (this.written.u = pp, this.written.v = op, ap.style.transform = `translate(${100*pp}%, ${100*op}%)`), (bp || lp >= eT) && (Bp.style.transform = `translate(-50%, -50%) scale(${1/zp}) rotate(${180+180*gp/Math.PI}deg)`, this.written.heading = gp), bp && (Dp.style.setProperty("--greenville-map-unzoom", String(1 / zp)), Dp.style.setProperty("--greenville-map-fade", String(Op)), this.written.scale = zp)
      }
      writeGoal(pp, op, gp) {
        const {
          goal: Zp,
          goalTrack: Tp
        } = this;
        if (!Zp || !Tp) return;
        const zp = pp + Zp[0] * gp - .5,
          Op = op + Zp[1] * gp - .5,
          Dp = Math.min(1, .4 / Math.max(Math.abs(zp), Math.abs(Op)));
        Tp.style.transform = `translate(${100*(.5+zp*Dp)}%, ${100*(.5+Op*Dp)}%)`
      }
    }
    const NT = "greenvilleNavAddress",
      pz = "greenvilleNavPlots",
      oz = "greenvilleNavMarkers",
      gz = {
        kind: "outside"
      };
    class Zz {
      constructor(pp, op, gp, Zp) {
        this.map = pp, this.publishAddress = op, this.publishPlots = gp, this.publishMarkers = Zp, this.address = gz, this.addressKey = WT(gz), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = YT.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new KT(this.placeTerrain), this.fullMap = new KT(this.placeTerrain);
        const {
          origin: Tp,
          size: zp
        } = pp.area;
        this.logLocalScale = Math.log(zp / 80), this.plots = {
          plots: (pp.city ? nZ() : []).map(((pp, op) => {
            let {
              chunk: gp,
              facing: Zp
            } = pp;
            return {
              plotId: op + 1,
              chunkX: gp[0] - Tp / vZ.e.dl,
              chunkZ: gp[2] - Tp / vZ.e.dl,
              facing: Zp,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(pp) {
        this.terrain = new tT(pp, this.map, this.plots.plots)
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
      setGoal(pp) {
        const {
          origin: op,
          size: gp
        } = this.map.area;
        this.minimap.setGoal(pp && [(op + gp - pp.x) / gp, (pp.z - op) / gp])
      }
      yl(pp) {
        const op = [...this.plots.plots];
        for (const [zp, Op, Dp] of "plotsAll" === pp[0] ? pp[1] : [pp[1]]) {
          const pp = op[zp - 1];
          var gp;
          if (pp.state === Op && pp.mine === Dp || (op[zp - 1] = {
              ...pp,
              state: Op,
              mine: Dp
            }), pp.state !== Op) null === (gp = this.terrain) || void 0 === gp || gp.forget(pp.chunkX, pp.chunkZ)
        }
        this.plots = {
          plots: op,
          animate: "plotsOne" === pp[0]
        };
        const Zp = op.find((pp => pp.mine)),
          Tp = this.map.area.origin / vZ.e.dl;
        this.homeGate = Zp ? function(pp, op, gp) {
          const Zp = pp[0] * RZ,
            Tp = pp[2] * RZ,
            zp = RZ / 2 + .5;
          return "north" === op ? [Zp + zp, Tp - gp] : [Zp + RZ - zp, Tp + RZ + gp]
        }([Zp.chunkX + Tp, 0, Zp.chunkZ + Tp], Zp.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(pp) {
        this.markers = pp.map((pp => {
          const [op, gp] = [this.toMapUnits(pp[2]), this.toMapUnits(pp[3])];
          return "mapPlace" === pp[0] ? {
            kind: "place",
            place: pp[1],
            x: op,
            z: gp
          } : {
            kind: "npc",
            face: null === pp[1] ? "npc" : `npc_${pp[1]}`,
            x: op,
            z: gp
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(pp) {
        pp !== this.fullMapOpen && (this.fullMapOpen = pp, this.fullMapZoom = YT.g, this.placeTerrain())
      }
      setFullMapZoom(pp) {
        this.fullMapZoom = pp
      }
      frame(pp, op, gp) {
        if (!op) return;
        const Zp = Math.floor(op[0]),
          Tp = Math.floor(op[1]),
          zp = Math.floor(op[2]),
          {
            origin: Op,
            size: Dp
          } = this.map.area;
        if (Zp !== this.block.x || Tp !== this.block.y || zp !== this.block.z) {
          Zp === this.block.x && zp === this.block.z || (this.terrain.focusOn(Zp, zp), this.address = mT(Zp, zp, pp.cameraHeading, this.address)), this.block = {
            x: Zp,
            y: Tp,
            z: zp
          };
          const op = this.map.city && (ap = this.address, Bp = Tp, Ip = this.inSewers, !(Bp >= (Ip ? -1 : -3)) && ("street" === ap.kind || "junction" === ap.kind || "tile" === ap.kind && !wT.has(ap.district))),
            gp = WT(this.address);
          gp === this.addressKey && op === this.inSewers || (this.addressKey = gp, this.inSewers = op, this.publishAddress(this.address))
        }
        var ap, Bp, Ip;
        const lp = performance.now(),
          bp = function(pp, op, gp, Zp) {
            return !pp || Zp || "tile" === op.kind && "quarry" === op.district ? 1 : gp || "plot" !== op.kind && "tile" !== op.kind ? 0 : 1
          }(this.map.city, this.address, gp, this.inSewers);
        if (this.zoom !== bp) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const pp = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(lp - this.lastFrameMs) / 150);
          this.zoom += (bp - this.zoom) * (Number.isNaN(pp) ? 1 : pp), Math.abs(bp - this.zoom) < .002 && (this.zoom = bp)
        }
        this.lastFrameMs = lp;
        const jp = (Op + Dp - op[0]) / Dp,
          qp = (op[2] - Op) / Dp,
          Cp = pp.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: pp,
            x: op,
            y: gp
          } = this.fullMapZoom;
          this.fullMap.write(jp, qp, Cp, op, gp, pp, 0)
        } else if (this.isMapShown()) {
          const pp = Math.exp(this.zoom * this.logLocalScale),
            op = jp + (.5 - jp) * this.zoom - jp * pp,
            gp = qp + (.5 - qp) * this.zoom - qp * pp;
          this.minimap.write(jp, qp, Cp, op, gp, pp, this.zoom)
        }
      }
      toMapUnits(pp) {
        return (pp - this.map.area.origin) / vZ.e.dl
      }
    }
    const Tz = sZ / vZ.e.dl,
      zz = `matrix(-1 0 0 1 ${Tz} 0)`,
      Oz = .08,
      Dz = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      az = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Bz = {
        quarry: XZ.mining,
        industry: XZ.demolition,
        market: XZ.market,
        lumberMill: XZ.woodcutting,
        farm: XZ.farming,
        dealership: "Light Blue Car"
      },
      Iz = {
        drillBay: XZ.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: XZ.demolition,
        farmField: XZ.farming,
        woods: XZ.woodcutting
      },
      lz = LZ.flatMap(((pp, op) => pp.map(((pp, gp) => ({
        tile: pp,
        x: 1 + 3 * gp,
        z: 1 + 3 * op
      }))))),
      bz = lz.flatMap((pp => {
        let {
          tile: op,
          x: gp,
          z: Zp
        } = pp;
        return "residential" === op.kind ? [] : [{
          tile: op,
          x: gp,
          z: Zp
        }]
      })),
      jz = lz.flatMap((pp => {
        let {
          tile: op,
          x: gp,
          z: Zp
        } = pp;
        return "residential" === op.kind ? [{
          name: op.name,
          x: gp,
          z: Zp
        }] : []
      })),
      qz = [...LT.eastWest, ...LT.northSouth],
      Cz = {
        "--greenville-sewers-fog": 32 / (2 * sZ) * 100 + "%"
      },
      iz = {
        "--greenville-map-tile": 2 / Tz * 100 + "cqw"
      };

    function Uz(pp, op) {
      return {
        left: (Tz - pp) / Tz * 100 + "%",
        top: op / Tz * 100 + "%"
      }
    }

    function rz(pp) {
      let {
        axis: op,
        line: gp
      } = pp;
      const Zp = .3,
        Tp = 3 * gp + Zp,
        zp = Tz - .6;
      return "eastWest" === op ? {
        x: Zp,
        y: Tp,
        width: zp,
        height: .4
      } : {
        x: Tp,
        y: Zp,
        width: .4,
        height: zp
      }
    }

    function dz(pp) {
      let {
        controller: op,
        full: gp = !1
      } = pp;
      const Zp = gp ? op.fullMap : op.minimap;
      (0, rp.h)(pz, null), (0, rp.h)(NT, null);
      const Tp = op.isInSewers(),
        {
          plots: zp,
          animate: Op
        } = op.getPlots(),
        {
          city: Dp
        } = op.map;
      return (0, vp.jsxs)("div", {
        className: qp()("GreenvilleNavMap", {
          Full: gp,
          Sewers: Tp
        }),
        style: gp ? iz : void 0,
        children: [(0, vp.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Zp.mountWorld,
          children: (0, vp.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Dp && (0, vp.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Tz} ${Tz}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, vp.jsxs)("g", {
                transform: zz,
                children: [(0, vp.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Tz,
                  height: Tz
                }), qz.map((pp => (0, vp.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...rz(pp)
                }, pp.name))), bz.map((pp => {
                  let {
                    tile: op,
                    x: gp,
                    z: Zp
                  } = pp;
                  return (0, vp.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": op.district,
                    x: gp,
                    y: Zp,
                    width: 2,
                    height: 2
                  }, op.district)
                })), zp.map((pp => (0, vp.jsx)(Sz, {
                  plot: pp,
                  animate: Op
                }, pp.plotId)))]
              })
            }), (0, vp.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Zp.mountTerrain
            }), Dp && (0, vp.jsxs)(vp.Fragment, {
              children: [(0, vp.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Tz} ${Tz}`,
                preserveAspectRatio: "none",
                children: (0, vp.jsx)("g", {
                  transform: zz,
                  children: zp.map((pp => (0, vp.jsx)("rect", {
                    className: qp()("GreenvilleNavLot", {
                      Vacant: "vacant" === pp.state,
                      Loading: "loading" === pp.state,
                      Mine: pp.mine
                    }),
                    x: pp.chunkX + Oz,
                    y: pp.chunkZ + Oz,
                    width: .84,
                    height: .84
                  }, pp.plotId)))
                })
              }), Tp && (0, vp.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: HT,
                alt: "",
                draggable: !1
              }), bz.map((pp => {
                let {
                  tile: op,
                  x: gp,
                  z: Zp
                } = pp;
                const Tp = Bz[op.district];
                return Tp && (0, vp.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Uz(gp + 1, Zp + 1),
                  children: (0, vp.jsx)(ip.b, {
                    itemName: Tp,
                    amount: 0
                  })
                }, op.district)
              })), gp && (0, vp.jsx)(Vz, {}), (0, vp.jsx)(vz, {
                controller: op
              })]
            }), (0, vp.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Zp.mountArrow,
              children: [Tp && (0, vp.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Cz
              }), (0, vp.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, vp.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, vp.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), zp.map((pp => pp.mine && (0, vp.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Uz(pp.chunkX + .5, pp.chunkZ + ("north" === pp.facing ? 0 : 1)),
              children: (0, vp.jsx)(Fo.e, {
                name: "house"
              })
            }, pp.plotId)))]
          })
        }), !gp && (0, vp.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: op.minimap.mountGoal,
          children: (0, vp.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, vp.jsx)(Fo.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Vz() {
      return (0, vp.jsxs)(vp.Fragment, {
        children: [bz.map((pp => {
          let {
            tile: op,
            x: gp,
            z: Zp
          } = pp;
          return (0, vp.jsx)("span", {
            className: qp()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: op.district in Bz
            }),
            style: Uz(gp + 1, Zp + 1),
            children: kZ[op.district]
          }, op.district)
        })), jz.map((pp => {
          let {
            name: op,
            x: gp,
            z: Zp
          } = pp;
          return (0, vp.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Uz(gp + 1, Zp + 1),
            children: op
          }, op)
        }))]
      })
    }

    function vz(pp) {
      let {
        controller: op
      } = pp;
      return (0, rp.h)(oz, null), (0, vp.jsx)(vp.Fragment, {
        children: op.getMarkers().map(((pp, op) => (0, vp.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Uz(pp.x, pp.z),
          children: ["npc" === pp.kind && (0, vp.jsx)(uT.e, {
            icon: pp.face
          }), "place" === pp.kind && (0, vp.jsx)(ip.b, {
            itemName: Iz[pp.place],
            amount: 0
          })]
        }, op)))
      })
    }
    const Sz = (0, Tp.memo)((function(pp) {
      let {
        plot: op,
        animate: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null),
        zp = (0, Tp.useRef)(op.state),
        Op = (0, Tp.useRef)(null);
      return (0, Tp.useLayoutEffect)((() => {
        var pp;
        const Tp = zp.current;
        zp.current = op.state, Tp !== op.state && (null === (pp = Op.current) || void 0 === pp || pp.cancel(), gp && !(0, Ip.b)() && ("built" === op.state ? Op.current = Zp.current.animate(Dz, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === op.state && (Op.current = Zp.current.animate(az, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [op.state]), (0, Tp.useEffect)((() => () => {
        var pp;
        null === (pp = Op.current) || void 0 === pp || pp.cancel()
      }), []), (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: op.chunkX + Oz,
          y: op.chunkZ + Oz,
          width: .84,
          height: .84
        }), (0, vp.jsx)("rect", {
          ref: Zp,
          className: qp()("GreenvilleNavPlotRoof", {
            Loading: "loading" === op.state,
            Built: "built" === op.state,
            Mine: op.mine
          }),
          x: op.chunkX + Oz,
          y: op.chunkZ + Oz,
          width: .84,
          height: .84
        })]
      })
    }));

    function Rz(pp) {
      let {
        controller: op,
        nav: gp
      } = pp;
      const Zp = (0, rp.h)(ST, op.getView()),
        {
          t: zp
        } = (0, np.D)(),
        Op = (0, Tp.useRef)(null);
      return (0, vp.jsx)(no, {
        open: Zp.open,
        onDismiss: op.dismiss,
        title: zp("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, vp.jsxs)("div", {
          ref: Op,
          className: "GreenvilleMapFrame",
          children: [(0, vp.jsx)(dz, {
            controller: gp,
            full: !0
          }), (0, vp.jsx)(Fz, {
            frame: Op,
            nav: gp
          })]
        })
      })
    }

    function Fz(pp) {
      let {
        frame: op,
        nav: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)(), zp = (0, yT.e)(op, !0, "", 1);
      return (0, Tp.useEffect)((() => {
        gp.setFullMapZoom(zp.view)
      }), [gp, zp.view]), (0, vp.jsx)(AT.e, {
        zoom: zp,
        zoomInLabel: Zp("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Zp("greenvilleGame:mapZoomOut")
      })
    }
    var Az = gp(1977);

    function yz(pp) {
      let {
        controller: op,
        onOpen: gp
      } = pp;
      const [Zp, zp] = (0, Tp.useState)((() => op.isMapShown()));
      (0, rp.f)(NT, (() => {
        zp(op.isMapShown())
      }));
      const Op = (0, Up.c)(),
        {
          isTouchScreen: Dp
        } = (0, kp.m)(["isTouchScreen"]),
        {
          t: ap
        } = (0, np.D)(),
        [Bp, Ip] = (0, Tp.useState)(null);
      return function(pp) {
        (0, Tp.useLayoutEffect)((() => {
          if (!pp) return;
          const op = pp.closest(".GreenvilleHudColumnStack"),
            gp = new ResizeObserver((() => {
              pp.offsetWidth > 0 && op.style.setProperty("--greenville-map-width", `${pp.offsetWidth}px`)
            }));
          return gp.observe(pp), () => {
            gp.disconnect()
          }
        }), [pp])
      }(Bp), (0, vp.jsx)("div", {
        className: qp()("GreenvilleNavRoom", {
          Hidden: Op || !Zp
        }),
        children: (0, vp.jsxs)(Zo.b, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Ip,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": ap("greenvilleGame:map"),
          ...(0, Az.h)(gp, "pointerup"),
          onMouseDown: pp => {
            pp.preventDefault()
          },
          children: [(0, vp.jsx)(dz, {
            controller: op
          }), (0, vp.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Dp && (0, vp.jsx)(Fo.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Dp && (0, vp.jsx)(Mp.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const sz = gp.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Jz = gp.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Lz = {
        area: GT,
        imageUrl: sz,
        city: !0
      },
      kz = {
        area: PT,
        imageUrl: Jz,
        city: !1
      };

    function Mz(pp) {
      return pp >= 75 ? "face-smile" : pp >= 50 ? "face-diagonal-mouth" : pp >= 25 ? "face-worried" : "face-dizzy"
    }

    function nz(pp) {
      const op = Math.round(pp);
      return `${op>0?"+":""}${op}%`
    }

    function Xz(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(jZ, null);
      const gp = op.getMood();
      return gp ? (0, vp.jsx)(Cp.f, {
        placement: "statBars",
        children: (0, vp.jsx)(mz, {
          mood: gp
        })
      }) : null
    }

    function mz(pp) {
      let {
        mood: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)(), Zp = function(pp) {
        const [, op] = (0, Tp.useState)(0);
        return (0, Tp.useEffect)((() => {
          const gp = pp - performance.now();
          if (gp <= 0) return;
          const Zp = window.setTimeout((() => {
            op((pp => pp + 1))
          }), gp);
          return () => {
            window.clearTimeout(Zp)
          }
        }), [pp]), pp > performance.now()
      }(op.restedEndsAt), {
        energy: zp,
        breakEvenEnergy: Op,
        luckPercent: Dp
      } = op, ap = null !== Dp && void 0 !== Dp ? Dp : op.earningsPercent;
      return (0, vp.jsxs)("div", {
        className: qp()("GreenvilleMoodChip", {
          Exhausted: zp < 25,
          Rested: Zp,
          Tired: !Zp && zp < Op && zp >= 25,
          Drained: !Zp && zp < 25
        }),
        role: "img",
        "aria-label": gp("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(zp)
        }),
        children: [(0, vp.jsx)(Fo.e, {
          name: Mz(zp),
          className: "GreenvilleMoodChipFace"
        }), Zp && (0, vp.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: gp("greenvilleGame:moodRestedGlyph")
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Op}%`
          },
          children: [(0, vp.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, vp.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,zp))/100})`
              }
            })
          }), (0, vp.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Dp && (0, vp.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, vp.jsx)(ip.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, vp.jsxs)("span", {
          className: qp()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(ap) > 0,
            Negative: Math.round(ap) < 0
          }),
          children: [null !== Dp && (0, vp.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: gp("greenvilleGame:luck")
          }), nz(ap)]
        }), op.adBoosted && (0, vp.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, vp.jsx)(Fo.e, {
            name: "bolt"
          })
        })]
      })
    }

    function Wz(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(bZ, null);
      const gp = op.getPlace();
      return "hudHome" !== (null === gp || void 0 === gp ? void 0 : gp.kind) || null === gp.runStartedAt ? null : (0, vp.jsx)(Cp.f, {
        placement: "topCentre",
        children: (0, vp.jsx)(cz, {
          startedAt: gp.runStartedAt
        })
      })
    }

    function cz(pp) {
      let {
        startedAt: op
      } = pp;
      const gp = Math.max(0, Math.floor(-(0, oT.e)(op)));
      return (0, vp.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, vp.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(gp / 60), ":", String(gp % 60).padStart(2, "0")]
        })
      })
    }
    const Gz = "greenvilleSmugglerView",
      wz = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Pz extends Vo {
      constructor(pp, op, gp, Zp) {
        super(wz, pp, op), this.onBought = Zp, this.purchases = void 0, this.day = 0, this.select = pp => {
          this.set({
            ...this.getView(),
            selected: pp
          })
        }, this.buy = pp => {
          const op = this.getView();
          op.open && this.purchases.isEmpty() && !op.soldOutSlots.includes(pp) && this.purchases.push([this.day, pp])
        }, this.purchases = new Uo(((pp, op) => {
          let [Zp, Tp] = pp;
          gp(Zp, Tp, op)
        }), (() => {}))
      }
      yl(pp) {
        if ("close" === pp[0]) return void this.close();
        const [op, gp, Zp, Tp, zp, Op] = pp;
        null !== Op && this.purchases.takeAnswer(Op[0]);
        const Dp = this.getView();
        if ("update" === op && !Dp.open) return;
        this.day = gp;
        const ap = Zp.findIndex(((pp, op) => !zp.includes(op)));
        let Bp = "update" === op ? Dp : wz;
        if (null !== Op) {
          const [, pp, op] = Op;
          Bp = {
            statusKey: null === pp ? op : "greenvilleGame:smugglerBought",
            boughtSlot: pp
          }
        }
        const Ip = {
          open: !0,
          deals: Zp,
          soldOutSlots: zp,
          selected: Dp.open ? Dp.selected : Math.max(0, ap),
          rotatesAtMs: Date.now() + Tp,
          statusKey: Bp.statusKey,
          boughtSlot: Bp.boughtSlot
        };
        "open" === op ? this.show(Ip) : this.set(Ip), null !== Op && null !== Op[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Hz = gp(65757);
    const uz = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Yz(pp) {
      let {
        deal: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)(), [Zp, Tp] = op;
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(ko, {
          item: Zp
        }), Tp > 1 && ` ${gp("greenvilleGame:smugglerAmount",{amount:Tp})}`]
      })
    }

    function xz(pp, op) {
      return pp.boughtSlot === op ? "bought" : pp.soldOutSlots.includes(op) ? "soldOut" : "forSale"
    }

    function Qz(pp) {
      let [, , op, gp] = pp;
      return op < gp
    }

    function Ez(pp) {
      let {
        state: op,
        deal: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(vp.Fragment, {
        children: ["bought" === op && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Zp("greenvilleGame:smugglerJustBought")
        }), "soldOut" === op && (0, vp.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Zp("greenvilleGame:smugglerSoldOut")
        }), "forSale" === op && Qz(gp) && (0, vp.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, vp.jsx)(Fo.e, {
            name: "cloud-fog"
          }), Zp("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const hz = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function tz(pp) {
      let {
        view: op,
        gold: gp,
        controller: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), zp = op.selected, Op = op.deals[zp], [Dp, , ap, Bp] = Op, Ip = xz(op, zp), lp = ap > gp;
      return (0, vp.jsxs)(co, {
        icon: (0, vp.jsx)(Mo, {
          item: Dp
        }),
        name: (0, vp.jsx)(Yz, {
          deal: Op
        }),
        badges: (0, vp.jsx)(Ez, {
          state: Ip,
          deal: Op
        }),
        children: [(0, vp.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, vp.jsxs)("div", {
            children: [(0, vp.jsx)("dt", {
              children: Tp("greenvilleGame:smugglerPrice")
            }), (0, vp.jsx)("dd", {
              children: (0, vp.jsx)(zg, {
                amount: ap,
                fullAmount: "forSale" === Ip ? Bp : ap,
                held: "forSale" === Ip ? gp : void 0
              })
            })]
          })
        }), (0, vp.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Ip && lp && (0, vp.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Tp("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, vp.jsx)(Ao.m, {
            disabled: "forSale" !== Ip || lp,
            onClick: () => {
              Zp.buy(zp)
            },
            children: Tp(hz[Ip])
          })]
        })]
      })
    }

    function ez(pp) {
      var op;
      let {
        controller: gp
      } = pp;
      const Zp = (0, rp.h)(Gz, gp.getView()),
        Tp = Do(),
        {
          t: zp
        } = (0, np.D)(),
        Op = (0, Hz.d)(uz, Zp.rotatesAtMs, Zp.open);
      return 0 === Zp.deals.length ? null : (0, vp.jsxs)(no, {
        open: Zp.open,
        onDismiss: gp.dismiss,
        title: zp("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, vp.jsx)(Dg, {
          children: (0, vp.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Op
          })
        }),
        status: {
          speaker: zp("greenvilleGame:smugglerName"),
          line: zp(null !== (op = Zp.statusKey) && void 0 !== op ? op : "greenvilleGame:smugglerIntro")
        },
        children: [(0, vp.jsx)(mo, {
          roomy: !0,
          children: Zp.deals.map(((pp, op) => {
            const [zp, , Op] = pp, Dp = xz(Zp, op);
            return (0, vp.jsxs)(Wo, {
              icon: (0, vp.jsx)(Mo, {
                item: zp
              }),
              name: (0, vp.jsx)(Yz, {
                deal: pp
              }),
              selected: op === Zp.selected,
              locked: "soldOut" === Dp,
              className: qp()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Dp
              }),
              onSelect: () => {
                gp.select(op)
              },
              children: [(0, vp.jsx)(Ez, {
                state: Dp,
                deal: pp
              }), (0, vp.jsx)(zg, {
                amount: Op,
                held: "forSale" === Dp ? Tp : void 0,
                inTile: !0
              })]
            }, op)
          }))
        }), (0, vp.jsx)(tz, {
          view: Zp,
          gold: Tp,
          controller: gp
        })]
      })
    }
    var fz = gp(38592);
    const Kz = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Nz = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function pO(pp) {
      return pp ? `${pp.number}|${pp.street.name}` : ""
    }

    function oO(pp) {
      let {
        address: op,
        large: gp,
        rootRef: Zp
      } = pp;
      const zp = function(pp) {
          switch (pp.kind) {
            case "junction":
              return [{
                street: pp.along,
                number: null
              }, {
                street: pp.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: pp.street,
                number: pp.number
              }, null];
            case "street":
              return [{
                street: pp.street,
                number: pp.block
              }, null]
          }
        }(op),
        Op = gp && "plot" === op.kind ? op.neighbourhood : null,
        Dp = (0, Tp.useRef)(null),
        ap = (0, Tp.useRef)(null),
        Bp = (0, Tp.useRef)(zp),
        lp = (0, Tp.useRef)({
          large: gp,
          top: 0,
          height: 0
        }),
        bp = (0, Tp.useRef)([]),
        jp = (0, Tp.useRef)(null);
      (0, Tp.useLayoutEffect)((() => {
        const pp = Bp.current;
        if (Bp.current = zp, (0, Ip.b)()) return;
        const op = [];
        if (pO(pp[0]) !== pO(zp[0]) && op.push(Dp.current.animate(Kz, {
            duration: 180,
            easing: "ease-out"
          })), zp[1] && !pp[1] && op.push(ap.current.animate(Nz, {
            duration: 220,
            easing: "ease-out"
          })), op.length > 0) {
          for (const pp of bp.current) pp.cancel();
          bp.current = op
        }
      }), [pO(zp[0]), pO(zp[1])]), (0, Tp.useLayoutEffect)((() => {
        var pp;
        const op = Zp.current,
          Tp = lp.current;
        lp.current = {
          large: gp,
          top: op.offsetTop,
          height: op.offsetHeight
        }, Tp.large === gp || 0 === Tp.height || 0 === op.offsetHeight || (0, Ip.b)() || (null === (pp = jp.current) || void 0 === pp || pp.cancel(), jp.current = op.animate([{
          transform: `translateY(${Tp.top-op.offsetTop}px) scale(${Tp.height/op.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [gp, Op, pO(zp[0]), pO(zp[1])]), (0, Tp.useEffect)((() => {
        const pp = Zp.current,
          op = new ResizeObserver((() => {
            lp.current = {
              ...lp.current,
              top: pp.offsetTop,
              height: pp.offsetHeight
            }
          }));
        return op.observe(pp.parentElement), () => {
          var pp;
          op.disconnect();
          for (const op of bp.current) op.cancel();
          null === (pp = jp.current) || void 0 === pp || pp.cancel()
        }
      }), [Zp]);
      const [Cp, ip] = zp;
      return (0, vp.jsxs)("div", {
        ref: Zp,
        className: qp()("GreenvilleNavSign", {
          Large: gp
        }),
        children: [(0, vp.jsxs)(Zo.b, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== Op && (0, vp.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Op
          }), (0, vp.jsx)(gO, {
            blade: Cp,
            textRef: Dp
          })]
        }), ip && (0, vp.jsx)(Zo.b, {
          level: 3,
          ref: ap,
          className: "GreenvilleNavBlade",
          children: (0, vp.jsx)(gO, {
            blade: ip
          })
        })]
      })
    }

    function gO(pp) {
      let {
        blade: op,
        textRef: gp
      } = pp;
      return (0, vp.jsxs)("span", {
        ref: gp,
        className: "GreenvilleNavBladeText",
        children: [null !== op.number && (0, vp.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: op.number
        }), (0, vp.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [op.street.shortName, " ", (0, vp.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: op.street.suffix
          })]
        })]
      })
    }
    const ZO = "4rem",
      TO = `translateY(${ZO}) scale(1.4)`,
      zO = [{
        transform: TO,
        opacity: 0
      }, {
        transform: TO,
        opacity: 1,
        offset: .12
      }, {
        transform: TO,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      OO = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function DO(pp) {
      var op;
      let {
        controller: gp,
        nav: Zp
      } = pp;
      (0, rp.h)(bZ, null), (0, rp.h)(NT, null);
      const {
        t: zp
      } = (0, np.D)(), Op = (0, Up.c)(), Dp = (0, Tp.useRef)(null), ap = (0, Tp.useRef)(null), Bp = (0, Tp.useRef)(null), lp = (0, Tp.useRef)(null), bp = (0, Tp.useRef)(null), jp = (0, Tp.useRef)(null), qp = (0, Tg.i)("hiddenPlayerNames"), [ip, dp] = (0, Tp.useState)(null), {
        top: Vp,
        bottom: Sp,
        belowToasts: Rp
      } = (0, fz.I)(ip, ip, !1, !0), Fp = gp.getPlace(), Ap = Zp.getAddress(), yp = Zp.isInSewers(), sp = Fp && function(pp, op, gp, Zp, Tp) {
        if (Zp) return {
          key: "sewers",
          name: pp("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (op.kind) {
          case "hudTown":
            return "city" !== op.place ? {
              key: op.place,
              name: pp(`greenvilleGame:${op.place}`),
              eyebrow: null
            } : "tile" === gp.kind ? {
              key: `place|${kZ[gp.district]}`,
              name: kZ[gp.district],
              eyebrow: null
            } : "outside" === gp.kind ? {
              key: "city|outside",
              name: pp("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const gp = WZ(pp, op.place);
            return {
              key: `place|${gp}`,
              name: gp,
              eyebrow: null
            }
          }
          case "hudHome": {
            const gp = op.isOwner ? pp("greenvilleGame:placeYourHouse") : pp("greenvilleGame:homePlayersHouse", {
                player: (0, VZ.d)(op.ownerName, Tp)
              }),
              Zp = `home|${op.ownerName}|${op.houseName}`;
            return null === op.houseName ? {
              key: Zp,
              name: gp,
              eyebrow: null
            } : {
              key: Zp,
              name: op.houseName,
              eyebrow: gp
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: pp("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(zp, Fp, Ap, yp, qp), Jp = sp ? sp.key : null;
      (0, Tp.useLayoutEffect)((() => {
        var pp, op, gp, Zp;
        if (null === Jp) return null === (gp = lp.current) || void 0 === gp || gp.cancel(), void(null === (Zp = bp.current) || void 0 === Zp || Zp.cancel());
        if (Dp.current === Jp) return;
        if (Dp.current = Jp, Op) return;
        const Tp = (0, Ip.b)();
        null === (pp = lp.current) || void 0 === pp || pp.cancel(), lp.current = ap.current.animate(Tp ? OO : zO, {
          duration: Tp ? 400 : 2200
        }), null === (op = bp.current) || void 0 === op || op.cancel(), !Tp && Bp.current && (bp.current = Bp.current.animate(function(pp) {
          const op = `0 calc(${ZO} + ${(1.4-1)*pp}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: op,
            offset: .12
          }, {
            translate: op,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(ap.current.offsetHeight), {
          duration: 2200
        }))
      }), [Jp]), (0, Tp.useLayoutEffect)((() => () => {
        var pp, op;
        null === (pp = lp.current) || void 0 === pp || pp.cancel(), null === (op = bp.current) || void 0 === op || op.cancel(), Cp.n.set(null)
      }), []);
      const Lp = ip && Sp;
      if ((0, Tp.useLayoutEffect)((() => {
          Cp.n.set(Lp)
        }), [Lp]), !Fp) return null;
      let kp = "outside" === Ap.kind || yp ? null : Ap;
      return !sp || "plot" !== Ap.kind && "tile" !== Ap.kind ? sp && kp && (null === (op = jp.current) || void 0 === op ? void 0 : op.key) === sp.key && (kp = jp.current.address) : jp.current = {
        key: sp.key,
        address: Ap
      }, (0, vp.jsxs)("div", {
        ref: dp,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Vp ? void 0 : `${Vp}px`,
          "--greenville-toasts-clearance": null === Rp ? void 0 : `${Rp}px`
        },
        children: [sp && (0, vp.jsx)(aO, {
          title: sp,
          tagRef: ap,
          job: yp || "hudJob" !== Fp.kind ? null : Fp,
          home: yp || "hudHome" !== Fp.kind ? null : Fp,
          sewers: yp
        }), kp && (0, vp.jsx)(oO, {
          address: kp,
          large: !sp,
          rootRef: Bp
        })]
      })
    }

    function aO(pp) {
      let {
        title: op,
        tagRef: gp,
        job: Zp,
        home: Tp,
        sewers: zp
      } = pp;
      return (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        ref: gp,
        className: qp()("GreenvillePlaceTag", {
          Sewers: zp
        }),
        role: "status",
        children: [null !== op.eyebrow && (0, vp.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: op.eyebrow
        }), (0, vp.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: op.name
        }), Zp && (0, vp.jsx)(BO, {
          job: Zp
        }), Tp && (0, vp.jsx)(lO, {
          home: Tp
        })]
      })
    }

    function BO(pp) {
      let {
        job: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)(), {
        level: Zp,
        expInto: Tp,
        expNeeded: zp
      } = op, Op = 0 === zp;
      return (0, vp.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, vp.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, vp.jsx)(ip.b, {
            itemName: XZ[op.job],
            amount: 0
          })
        }), (0, vp.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: gp("greenvilleGame:levelShort", {
            level: Zp
          })
        }), (0, vp.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Op ? 100 : Math.round(Tp / zp * 100),
          children: (0, vp.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Op?1:Math.min(1,Tp/zp)})`
            }
          })
        }), !Op && (0, vp.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, oo.g)(Tp), "/", (0, oo.g)(zp)]
        }), Op && (0, vp.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: gp("greenvilleGame:levelMax")
        }), null !== op.status && (0, vp.jsx)(IO, {
          status: op.status
        })]
      })
    }

    function IO(pp) {
      let {
        status: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      switch (op.kind) {
        case "hudTier":
          return (0, vp.jsxs)("span", {
            className: qp()("GreenvillePlaceChip", {
              Locked: op.locked
            }),
            children: [op.locked && (0, vp.jsx)(Fo.e, {
              name: "lock"
            }), gp(`greenvilleGame:${op.tierKey}`)]
          });
        case "hudBay":
          return (0, vp.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [gp("greenvilleGame:demolitionBayObject", {
              material: gp(`greenvilleGame:${op.materialKey}`),
              object: gp(`greenvilleGame:${op.objectKey}`)
            }), (0, vp.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, vp.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${op.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, vp.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: gp("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, vp.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: gp("greenvilleGame:farmGoldenChance", {
              percent: op.goldenPercent
            })
          })
      }
    }

    function lO(pp) {
      let {
        home: op
      } = pp;
      const {
        t: gp
      } = (0, np.D)();
      return op.pvp || op.parkour || !op.visitorsAllowed ? (0, vp.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [op.pvp && (0, vp.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: gp("greenvilleGame:houseChipPvp")
        }), op.parkour && (0, vp.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: gp("greenvilleGame:houseChipParkour")
        }), !op.visitorsAllowed && (0, vp.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, vp.jsx)(Fo.e, {
            name: "lock"
          }), gp("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const bO = "greenvilleTutorialView",
      jO = "target",
      qO = "home",
      CO = Co.b + 1e4,
      iO = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function UO(pp) {
      return null === pp ? "" : "jobs" === pp.kind ? pp.kind : `${pp.owner}|${pp.lineKey}|${pp.action}`
    }
    class rO {
      constructor(pp, op, gp, Zp, Tp) {
        this.markers = pp, this.Zl = op, this.send = gp, this.celebrate = Zp, this.nav = Tp, this.view = iO, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = pp => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: pp
          })
        }, this.skip = pp => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: pp
          })
        }, this.hb = pp => {
          const op = this.view.picker;
          null === op || op.movingIn || pp === this.getLatestHouse() || (this.tries.push(pp), this.set({
            ...this.view,
            picker: {
              ...op,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const pp = this.view.picker;
          null === pp || pp.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, CO), this.set({
            ...this.view,
            picker: {
              ...pp,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const pp = this.view.picker;
          null !== pp && this.set({
            ...this.view,
            picker: {
              ...pp,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const pp = this.view.picker;
          null !== pp && void 0 !== pp && pp.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...pp,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Uo(((pp, op) => {
          gp({
            tutorialAction: "try",
            tutorialHouse: pp,
            greenvilleHouseTryRequestId: op
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      yl(pp) {
        switch (pp[0]) {
          case "tutCard": {
            const [, op, gp, Zp, Tp, zp, Op, Dp, ap] = pp;
            this.setCard({
              kind: "step",
              owner: op,
              lineKey: gp,
              byDevice: Zp,
              count: Tp,
              goal: zp,
              action: Op,
              target: Dp && {
                x: Dp[0],
                y: Dp[1],
                z: Dp[2],
                labelKey: Dp[3]
              },
              skippable: ap
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: pp[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var op;
            const [, gp, Zp, Tp] = pp, zp = this.view.picker;
            null !== Tp && this.tries.takeAnswer(Tp), this.confirmedHouse = Zp, this.set({
              ...this.view,
              picker: {
                houses: gp.map((pp => {
                  let [op, gp, Zp] = pp;
                  return {
                    schemName: op,
                    icon: gp,
                    titleKey: Zp
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (op = null === zp || void 0 === zp ? void 0 : zp.movingIn) && void 0 !== op && op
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
            this.celebrate(pp[1], pp[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: pp[1]
            })
        }
      }
      getTarget() {
        const pp = this.view.card;
        return "step" === (null === pp || void 0 === pp ? void 0 : pp.kind) ? pp.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const pp = this.nav.getHomeGate(),
          op = this.getTarget();
        return null === pp || op && Math.hypot(op.x - pp[0], op.z - pp[1]) < 12 ? null : pp
      }
      frame(pp, op) {
        if (this.markers.setRender(pp), !this.markers.hasMarkers()) return;
        const gp = this.getTarget();
        gp && this.markers.update(jO, gp.x, gp.y + 1, gp.z, op);
        const Zp = op && this.getShownHome();
        Zp && this.markers.update(qO, Zp[0], 2, Zp[1], op)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(pp) {
        UO(pp) !== UO(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: pp
        });
        const op = this.getTarget();
        this.nav.setGoal(op && {
          x: op.x,
          z: op.z
        })
      }
      set(pp) {
        this.view = pp, this.Zl(pp)
      }
      press(pp) {
        const op = JSON.stringify(pp);
        this.pressed.has(op) || (this.pressed.set(op, setTimeout((() => {
          this.pressed.delete(op)
        }), 3e3)), this.send(pp))
      }
      forgetPresses() {
        for (const pp of this.pressed.values()) clearTimeout(pp);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var pp;
        return null !== (pp = this.tries.getPending().at(-1)) && void 0 !== pp ? pp : this.confirmedHouse
      }
    }
    const dO = "GreenvilleHousePickerTitle";

    function VO() {}

    function vO(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(bO, null);
      const gp = op.getView().picker;
      return (0, vp.jsx)(Lo.c, {
        show: null !== gp,
        forcePointerUnlock: null !== gp,
        close: VO,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== gp && (0, vp.jsx)(SO, {
          picker: gp,
          controller: op
        })
      })
    }

    function SO(pp) {
      let {
        picker: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, np.D)();
      return (0, vp.jsxs)(Zo.b, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": dO,
        children: [(0, vp.jsx)("h2", {
          id: dO,
          className: "GreenvilleHousePickerTitle",
          children: Zp("greenvilleGame:tutPickerTitle")
        }), (0, vp.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: op.houses.map((pp => {
            let {
              schemName: Tp,
              icon: zp,
              titleKey: Op
            } = pp;
            const Dp = Tp === op.selected;
            return (0, vp.jsxs)("button", {
              type: "button",
              className: qp()("GreenvilleHousePickerHouse", {
                Selected: Dp
              }),
              "aria-pressed": Dp,
              disabled: op.movingIn,
              "data-pad-default-focus": Dp || void 0,
              onClick: () => {
                gp.hb(Tp)
              },
              children: [(0, vp.jsx)("img", {
                src: `/textures/games/greenville/${zp}`,
                alt: "",
                draggable: !1
              }), (0, vp.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Zp(`greenvilleGame:${Op}`)
              })]
            }, Tp)
          }))
        }), (0, vp.jsx)(Ao.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: op.movingIn,
          onClick: gp.moveIn,
          children: Zp("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var RO = gp(65450),
      FO = gp(2147),
      AO = gp(3005),
      yO = gp(6375);

    function sO(pp, op, gp, Zp, zp) {
      const Op = zp ? null : Zp,
        {
          isTouchScreen: Dp
        } = (0, kp.m)(["isTouchScreen"]),
        ap = (0, Up.c)(),
        Bp = (0, Tp.useRef)(1 / 0),
        Ip = op => () => performance.now() >= Bp.current && !(0, FO.r)() && null === pp.getView().picker && (op(), !0),
        lp = !Dp && !ap && (null !== gp || null !== Op),
        bp = (0, yO.d)("hudCard", lp ? {
          yes: gp && Ip(gp),
          no: Op && Ip(Op)
        } : null);
      return (0, Tp.useLayoutEffect)((() => {
        Bp.current = bp ? performance.now() + AO.w : 1 / 0
      }), [bp, op]), bp
    }

    function JO(pp) {
      let {
        keyCode: op
      } = pp;
      return (0, vp.jsx)(Mp.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: op,
        padHidesKey: !0
      })
    }
    const LO = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      kO = new dZ.d;

    function MO() {
      const [pp, op] = (0, Tp.useState)(null);
      return (0, Tp.useLayoutEffect)((() => pp ? kO.claim(pp) : void 0), [pp]), (0, vp.jsx)("div", {
        ref: op,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function nO(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(bO, null);
      const gp = (0, rZ.p)(UZ.g),
        Zp = (0, Cp.q)("topCentre"),
        zp = (0, dZ.e)(kO),
        Op = gp ? zp : Zp,
        [Dp] = (0, Tp.useState)((() => {
          const pp = document.createElement("div");
          return pp.style.display = "contents", pp
        }));
      (0, Tp.useLayoutEffect)((() => {
        if (Op) return Op.append(Dp), () => {
          Dp.remove()
        }
      }), [Op, Dp]);
      const ap = op.getView().card;
      return Op && (0, Lp.createPortal)((0, vp.jsxs)(vp.Fragment, {
        children: ["step" === (null === ap || void 0 === ap ? void 0 : ap.kind) && (0, vp.jsx)(XO, {
          card: ap,
          controller: op,
          wide: !gp
        }), "jobs" === (null === ap || void 0 === ap ? void 0 : ap.kind) && (0, vp.jsx)(mO, {
          card: ap,
          controller: op,
          wide: !gp
        })]
      }), Dp)
    }

    function XO(pp) {
      let {
        card: op,
        controller: gp,
        wide: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), {
        isTouchScreen: zp
      } = (0, kp.m)(["isTouchScreen"]), Op = Tp(`greenvilleGame:${op.lineKey}${op.byDevice&&zp?"Touch":""}`, {
        count: (0, oo.g)(op.count),
        goal: (0, oo.g)(op.goal),
        target: op.target && Tp(op.target.labelKey)
      }), Dp = op.goal > 0, ap = op.skippable ? () => {
        gp.skip(op.owner)
      } : null, Bp = cO(), Ip = sO(gp, UO(op), "go" === op.action ? gp.go : null, ap, Bp.compact), lp = "go" === op.action && (0, vp.jsxs)(Ao.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: gp.go,
        children: [Tp("greenvilleGame:tutGo"), Ip && (0, vp.jsx)(JO, {
          keyCode: "KeyY"
        })]
      });
      return (0, vp.jsx)(GO, {
        wide: Zp,
        fold: Bp,
        heading: (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Op
          }), Dp && (0, vp.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, oo.g)(Math.min(op.count, op.goal)), "/", (0, oo.g)(op.goal)]
          })]
        }),
        compactAction: lp,
        body: Dp && (0, vp.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, vp.jsx)("span", {
            style: {
              width: `${Math.min(100,100*op.count/op.goal)}%`
            }
          })
        }),
        actions: (lp || ap) && (0, vp.jsxs)(vp.Fragment, {
          children: [lp, ap && (0, vp.jsx)(WO, {
            owner: op.owner,
            skip: ap,
            showKey: Ip
          })]
        })
      })
    }

    function mO(pp) {
      let {
        card: op,
        controller: gp,
        wide: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)(), zp = () => {
        gp.skip("guide")
      }, Op = cO(), Dp = sO(gp, UO(op), null, zp, Op.compact);
      return (0, vp.jsx)(GO, {
        wide: Zp,
        fold: Op,
        jobs: !0,
        heading: (0, vp.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Tp("greenvilleGame:tutJobsTitle")
        }),
        body: (0, vp.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: op.places.map((pp => (0, vp.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, vp.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, vp.jsx)(ip.b, {
                itemName: XZ[LO[pp]],
                amount: 0
              })
            }), (0, vp.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: WZ(Tp, pp)
            }), (0, vp.jsx)(Ao.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                gp.goTo(pp)
              },
              children: Tp("greenvilleGame:tutGo")
            })]
          }, pp)))
        }),
        actions: (0, vp.jsx)(WO, {
          owner: "guide",
          skip: zp,
          showKey: Dp
        })
      })
    }

    function WO(pp) {
      let {
        owner: op,
        skip: gp,
        showKey: Zp
      } = pp;
      const {
        t: Tp
      } = (0, np.D)();
      return (0, vp.jsxs)(Ao.f, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: gp,
        children: [Tp("guide" === op ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Zp && (0, vp.jsx)(JO, {
          keyCode: "KeyX"
        })]
      })
    }

    function cO() {
      const pp = (0, RO.g)(),
        [op, gp] = (0, Tp.useState)(!1);
      return {
        phone: pp,
        expanded: op,
        setExpanded: gp,
        compact: pp && !op
      }
    }

    function GO(pp) {
      let {
        wide: op,
        fold: {
          phone: gp,
          expanded: Zp,
          setExpanded: Tp,
          compact: zp
        },
        jobs: Op = !1,
        heading: Dp,
        compactAction: ap,
        body: Bp,
        actions: Ip
      } = pp;
      return (0, vp.jsxs)(Zo.b, {
        level: 3,
        surface: "hud",
        className: qp()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: op,
          Jobs: Op,
          Compact: zp
        }),
        children: [(0, vp.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, vp.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [gp && (0, vp.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Zp,
              ...(0, Az.h)((() => {
                Tp(!Zp)
              }), "pointerup"),
              children: [Dp, (0, vp.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Zp ? "\u25b4" : "\u25be"
              })]
            }), !gp && Dp, zp && ap]
          }), !zp && Bp]
        }), !zp && Ip && (0, vp.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Ip
        })]
      })
    }

    function wO(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(bO, null), (0, rp.h)(pz, null);
      const {
        isTouchScreen: gp
      } = (0, kp.m)(["isTouchScreen"]), {
        t: Zp
      } = (0, np.D)(), Tp = op.getTarget(), zp = op.getShownHome();
      return null === Tp && null === zp ? null : (0, vp.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Tp && (0, vp.jsx)(rT, {
          bind: op.markers.bindMarker(jO),
          look: "house",
          label: Zp(Tp.labelKey),
          extra: gp && (0, vp.jsx)(Fo.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, vp.jsx)(Fo.e, {
            name: "flag"
          })
        }), null !== zp && (0, vp.jsx)(rT, {
          bind: op.markers.bindMarker(qO),
          look: "house",
          label: Zp("greenvilleGame:tutMarkHome"),
          children: (0, vp.jsx)(Fo.e, {
            name: "house"
          })
        })]
      })
    }
    var PO = gp(65764),
      HO = gp(65772);
    class uO {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.muffle = gp, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), pp.preloadSounds(["thunderRain"])
      }
      strike(pp, op, gp) {
        const Zp = this.api.getCameraPosition(),
          Tp = Math.hypot(Zp[0] - pp, Zp[2] - op);
        if (Tp > 160) return;
        if ("underground" !== this.muffle()) {
          var zp;
          const pp = .55 * (1 - .6 * Tp / 160) * (gp ? .35 : 1);
          null === (zp = this.flashAnimation) || void 0 === zp || zp.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: pp,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Op = setTimeout((() => {
          this.thunders.delete(Op), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Tp / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Tp / 60 * 1e3);
        this.thunders.add(Op)
      }
      dispose() {
        var pp;
        null === (pp = this.flashAnimation) || void 0 === pp || pp.cancel(), this.flash.remove();
        for (const op of this.thunders) clearTimeout(op);
        this.thunders.clear()
      }
    }
    const YO = {
        rain: {
          style: HO.c,
          rate: .6
        },
        storm: {
          style: HO.c,
          rate: 1
        },
        snow: {
          style: {
            ...HO.d,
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
      xO = "greenvilleWeatherView";
    class QO {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.name = gp, this.sound = null, pp.preloadSounds([gp])
      }
      set(pp, op) {
        0 === pp ? this.stop() : this.sound ? this.sound.setRelativeVolume(pp).setMuffle(op) : this.sound = this.api.playSound(this.localPlayerId, this.name, pp, 1, void 0, !0).setMuffle(op)
      }
      stop() {
        var pp;
        null === (pp = this.sound) || void 0 === pp || pp.stop(), this.sound = null
      }
    }
    class EO {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.publishWeather = gp, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new uO(pp, op, (() => this.muffle())), this.rain = new QO(pp, op, "rainLoop"), this.roofPatter = new QO(pp, op, "rainOnRoofLoop"), pp.prepareSoundMuffle("underground")
      }
      yl(pp) {
        if ("weather" === pp[0]) this.weather = pp[1], this.publishWeather(this.weather);
        else if ("lightning" === pp[0]) {
          var op, gp;
          this.lightning.strike(pp[1], pp[2], null !== (op = null === (gp = this.precipitation) || void 0 === gp ? void 0 : gp.isRoofed()) && void 0 !== op && op)
        } else this.inCabin = pp[1]
      }
      getWeather() {
        return this.weather
      }
      frame(pp, op) {
        this.inSewers = op;
        const gp = performance.now(),
          Zp = 0 === this.lastMs ? 0 : Math.min(gp - this.lastMs, 250);
        if (this.lastMs = gp, this.shown !== this.weather && 0 === this.strength) {
          var Tp, zp;
          this.shown = this.weather;
          const pp = null === (Tp = YO[this.shown]) || void 0 === Tp ? void 0 : Tp.style;
          var Op;
          if (pp && pp !== (null === (zp = this.precipitation) || void 0 === zp ? void 0 : zp.style)) null === (Op = this.precipitation) || void 0 === Op || Op.dispose(), this.precipitation = new PO.b(this.api, pp)
        }
        const Dp = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Dp > this.strength ? Math.min(Dp, this.strength + Zp / 2e4) : Math.max(Dp, this.strength - Zp / 2e4);
        const ap = YO[this.shown];
        ap && this.precipitation.onAfterRender(pp, this.strength * ap.rate);
        const Bp = (null === ap || void 0 === ap ? void 0 : ap.style) === HO.c ? this.strength * ap.rate : 0;
        this.rain.set(.35 * Bp, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * Bp : 0, null)
      }
      dispose() {
        var pp;
        null === (pp = this.precipitation) || void 0 === pp || pp.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const hO = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      tO = {
        clear: hO,
        rain: {
          ...hO,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...hO,
          deliveryGold: 1.5
        },
        snow: {
          ...hO,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...hO,
          smugglerPrice: .75
        }
      },
      eO = {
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

    function fO(pp) {
      let {
        controller: op
      } = pp;
      (0, rp.h)(xO, null);
      const {
        t: gp
      } = (0, np.D)(), Zp = op ? op.getWeather() : "clear";
      if ("clear" === Zp) return null;
      const {
        modifier: Tp,
        icon: zp,
        nameKey: Op,
        perkKey: Dp,
        perk: ap
      } = eO[Zp], Bp = gp(Dp, {
        percent: Math.round(100 * Math.abs(tO[Zp][ap] - 1))
      });
      return (0, vp.jsx)(Cp.f, {
        placement: "statBars",
        children: (0, vp.jsxs)("div", {
          className: qp()("GreenvilleWeatherChip", Tp),
          role: "img",
          "aria-label": `${gp(Op)}: ${Bp}`,
          children: [(0, vp.jsx)(Fo.e, {
            name: zp,
            className: "GreenvilleWeatherChipIcon"
          }), (0, vp.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: Bp
          })]
        })
      })
    }
    const KO = function(pp, op, gp, Zp) {
      let Ip, {
        localPlayerId: jp
      } = Zp;
      const qp = new YZ((pp => {
          zp.e.Zl(uZ, pp)
        })),
        Cp = new bp((pp => {
          zp.e.Zl(lp, pp)
        }), qp.holdFor),
        ip = {
          onGain: () => {
            Ip.playSound(jp, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (pp, op) => {
            Ip.playSound(jp, "pickUp", .3, 1 + .5 * pp / Math.max(1, op - 1))
          }
        },
        Up = [],
        rp = {
          open: pp => {
            for (const op of Up) op !== pp && op.onMenuClosed();
            (0, ap.E)()
          },
          close: ap.l,
          dismiss: ap.p
        },
        dp = new Fg((pp => {
          zp.e.Zl(Sg, pp)
        }), rp, ((pp, op) => {
          Ip.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: pp,
            greenvilleOreSellRequestId: op
          })
        })),
        Vp = new Ro((pp => {
          zp.e.Zl(vo, pp)
        }), rp, ((pp, op) => {
          Ip.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: pp,
            greenvilleDemolitionPickRequestId: op
          })
        })),
        vp = new Qo((pp => {
          zp.e.Zl(Yo, pp)
        }), rp, ((pp, op) => {
          Ip.sendMessageToServer("greenvilleGaragePick", {
            garageCar: pp,
            greenvilleGaragePickRequestId: op
          })
        })),
        Sp = new pT((pp => {
          zp.e.Zl(fZ, pp)
        })),
        Rp = new qZ((pp => {
          zp.e.Zl(bZ, pp)
        }), (pp => {
          zp.e.Zl(jZ, pp)
        })),
        Fp = new Zz(function(pp) {
          return "profIsland" === pp ? kz : Lz
        }(gp), (pp => {
          zp.e.Zl(NT, pp)
        }), (pp => {
          zp.e.Zl(pz, pp)
        }), (pp => {
          zp.e.Zl(oz, pp)
        })),
        Ap = new FT((pp => {
          zp.e.Zl(ST, pp)
        }), rp, Fp);
      let yp = null,
        sp = null,
        Jp = null,
        Lp = null;
      const kp = new gg((pp => {
          zp.e.Zl(pg, pp)
        }), (pp => {
          zp.e.Zl(og, pp)
        }), rp, (pp => {
          Ip.sendMessageToServer("greenvilleLumberAction", pp)
        })),
        Mp = new xg((pp => {
          zp.e.Zl(Hg, pp)
        }), (pp => {
          zp.e.Zl(ug, pp)
        }), rp, (pp => {
          Ip.sendMessageToServer("greenvilleFarmAction", pp)
        })),
        np = new Pz((pp => {
          zp.e.Zl(Gz, pp)
        }), rp, ((pp, op, gp) => {
          Ip.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: pp,
            smugglerSlot: op,
            greenvilleSmuggleRequestId: gp
          })
        }), (() => {
          (0, Op.c)(Ip, jp)
        }));
      Up.push(dp, Vp, vp, kp, Mp, np, Ap);
      let Xp = null,
        mp = null,
        Wp = null;
      return {
        onCreate: pp => {
          Ip = pp, Fp.start(pp), yp = new vT(Sp), sp = new jT(pp, Sp), Lp = gp ? null : new EO(pp, jp, (pp => {
            zp.e.Zl(xO, pp)
          })), Jp = new rO(new Bp.b(VT, "greenvilleGame:marketDistance"), (pp => {
            zp.e.Zl(bO, pp)
          }), (op => {
            pp.sendMessageToServer("greenvilleTutorialAction", op)
          }), qp.celebrate, Fp), Xp = (0, ap.Q)((0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(DO, {
            controller: Rp,
            nav: Fp
          }), (0, Tp.createElement)(fp, {
            controller: Cp
          }), (0, Tp.createElement)(hZ, {
            controller: qp
          }), (0, Tp.createElement)(iT, {
            market: Sp,
            markers: yp
          }), (0, Tp.createElement)(wO, {
            controller: Jp
          }), (0, Tp.createElement)(vO, {
            controller: Jp
          }), (0, Tp.createElement)(ZT, {
            controller: Sp
          }), (0, Tp.createElement)(nO, {
            controller: Jp
          }), (0, Tp.createElement)(Xz, {
            controller: Rp
          }), (0, Tp.createElement)(fO, {
            controller: Lp
          }), (0, Tp.createElement)(cZ, {
            controller: Rp
          }, (0, Tp.createElement)(MO), (0, Tp.createElement)(yz, {
            controller: Fp,
            onOpen: Ap.open
          }), (0, Tp.createElement)(bo, {
            sounds: ip
          }), (0, Tp.createElement)(lZ, {
            controller: Mp
          }), (0, Tp.createElement)(zT, {
            controller: Sp
          }), (0, Tp.createElement)(vg, {
            controller: kp
          })), (0, Tp.createElement)(Wz, {
            controller: Rp
          })), {
            content: (0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(Jg, {
              controller: dp
            }), (0, Tp.createElement)(uo, {
              controller: Vp
            }), (0, Tp.createElement)(to, {
              controller: vp
            }), (0, Tp.createElement)(Vg, {
              controller: kp
            }), (0, Tp.createElement)(BZ, {
              controller: Mp
            }), (0, Tp.createElement)(ez, {
              controller: np
            }), (0, Tp.createElement)(Rz, {
              controller: Ap,
              nav: Fp
            })),
            onClose: () => {
              for (const pp of Up) pp.onMenuClosed()
            }
          }), mp = (0, ap.L)(Ap.open), Wp = (0, Dp.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Ap.open
          })
        },
        onClose: () => {
          var pp;
          Xp(), mp(), Wp(), Fp.dispose(), qp.dispose(), Cp.dispose(), dp.dropPresses(), Vp.dropPresses(), vp.dropPresses(), yp.waypoints.dispose(), sp.dispose(), kp.dropPresses(), Mp.dropPresses(), Jp.dispose(), np.dropPresses(), null === (pp = Lp) || void 0 === pp || pp.dispose()
        },
        onAfterRender: (pp, op) => {
          var gp;
          const Zp = Ip.getPositionView(jp);
          yp.frame(op, Zp), sp.frame(), Jp.frame(op, Zp), Fp.frame(op, Zp, Ip.isLocalPlayerInVehicle()), null === (gp = Lp) || void 0 === gp || gp.frame(op.cameraPosition, Fp.isInSewers())
        },
        onReceivedMessageFromServer: (pp, op) => {
          "greenvilleBackpack" === pp ? Cp.yl(op) : "greenvilleOreBuyer" === pp ? dp.yl(op) : "greenvilleLumberMill" === pp ? kp.yl(op) : "greenvilleDemolition" === pp ? Vp.yl(op) : "greenvilleGarage" === pp ? vp.yl(op) : "greenvilleFarmBoard" === pp ? Mp.yl(op) : "greenvilleSmuggler" === pp ? np.yl(op) : "greenvilleMarket" === pp ? Sp.yl(op) : "greenvilleHud" === pp ? Rp.yl(op) : "greenvilleLevelUp" === pp ? qp.yl(op) : "greenvillePlots" === pp ? Fp.yl(op) : "greenvilleMapMarkers" === pp ? Fp.receiveMarkers(op) : "greenvilleTutorial" === pp ? Jp.yl(op) : "greenvilleWeather" === pp && Lp.yl(op)
        }
      }
    }
  },
  65695: (pp, op, gp) => {
    function Zp(pp) {
      return document.querySelector(`.HotBar [data-inven-idx="${pp}"]`)
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  65450: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Dp,
      j: () => Op
    });
    var Zp = gp(1209);
    const Tp = "(max-height: 420px), (max-width: 650px)";

    function zp() {
      return (0, Zp.d)(Tp)
    }

    function Op(pp) {
      return (0, Zp.j)(Tp, pp)
    }

    function Dp() {
      return (0, Zp.h)(Tp)
    }
  },
  65455: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp) {
      let op = Zp.get(pp);
      return op || (op = {
        hidden: pp.hidden,
        x: NaN,
        y: NaN
      }, Zp.set(pp, op)), op
    }

    function zp(pp, op) {
      const gp = Tp(pp);
      gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
    }

    function Op(pp, op, gp) {
      const Zp = Tp(pp);
      Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
    }
  },
  42122: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      e: () => Op
    });
    var Zp = gp(12357);
    const Tp = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      zp = [150, 150, 150],
      Op = -2147483648;
    class Dp {
      constructor(pp) {
        this.averages = pp, this.byId = new Map
      }
      get(pp) {
        var op, gp, Op, Dp, ap;
        const Bp = this.byId.get(pp);
        if (void 0 !== Bp) return Bp;
        const Ip = null !== (op = null === (gp = Zp.k[pp]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : "",
          lp = Ip.split("|")[0],
          bp = null !== (Op = this.averages[Ip]) && void 0 !== Op ? Op : this.averages[lp],
          jp = null !== (Dp = null !== (ap = null === bp || void 0 === bp ? void 0 : bp[0]) && void 0 !== ap ? ap : Tp[lp]) && void 0 !== Dp ? Dp : 0 === (null === bp || void 0 === bp ? void 0 : bp.length) ? null : zp;
        return this.byId.set(pp, jp), jp
      }
      getDrawnIds() {
        const pp = new Uint8Array(65536);
        for (let op = 1; op < 65536; op++) void 0 !== Zp.k[op] && null !== this.get(op) && (pp[op] = 1);
        return pp
      }
      drawPixel(pp, op, gp, Zp, Tp, zp) {
        const Dp = function(pp, op, gp) {
            const Zp = pp - op + (pp - gp);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Zp))
          }(Zp, Tp === Op ? Zp : Tp, zp === Op ? Zp : zp),
          ap = this.get(gp);
        pp[op] = ap[0] * Dp, pp[op + 1] = ap[1] * Dp, pp[op + 2] = ap[2] * Dp, pp[op + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);