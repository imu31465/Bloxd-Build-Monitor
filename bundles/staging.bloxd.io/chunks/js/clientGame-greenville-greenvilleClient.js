export const id = 23;
export const ids = [23];
export const modules = {
  37443: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      e: () => nf,
      h: () => Lf
    });
    var bf = If(77);
    const ef = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ff) {
        var tf;
        return null !== (tf = this.inFlight.get(ff)) && void 0 !== tf ? tf : 0
      }
      setInFlight(ff, tf) {
        this.getInFlight(ff) !== tf && (this.inFlight.set(ff, tf), this.notify())
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      getLanding(ff) {
        var tf, If;
        return null !== (tf = null === (If = this.landings.get(ff)) || void 0 === If ? void 0 : If.at(-1)) && void 0 !== tf ? tf : null
      }
      hasLanding(ff, tf) {
        var If, bf;
        return null !== (If = null === (bf = this.landings.get(ff)) || void 0 === bf ? void 0 : bf.includes(tf)) && void 0 !== If && If
      }
      addLanding(ff, tf) {
        var If;
        const bf = null !== (If = this.landings.get(ff)) && void 0 !== If ? If : [];
        return this.landings.set(ff, [...bf, tf]), this.notify(), () => {
          this.landings.set(ff, this.landings.get(ff).filter((ff => ff !== tf))), this.notify()
        }
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
    };

    function Lf(ff, tf) {
      const [If, Lf] = (0, bf.useState)((() => ef.getInFlight(ff)));
      return (0, bf.useLayoutEffect)((() => {
        const tf = () => {
          Lf(ef.getInFlight(ff))
        };
        return tf(), ef.subscribe(tf)
      }), [ff]), Math.max(0, tf - If)
    }

    function nf(ff, tf) {
      let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, bf.useLayoutEffect)((() => {
        if (If) return ef.addLanding(ff, tf.current)
      }), [ff, tf, If])
    }
  },
  40546: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    const bf = [{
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

    function ef(ff, tf, If) {
      const ef = Math.abs(ff - tf),
        Lf = Date.now() - If;
      for (const nf of bf)
        if (ff < nf.maxDist) return ef >= nf.hardUpdateDist || Lf > nf.timeBetweenSoftChecks && ef >= nf.softUpdateDist;
      return !1
    }
  },
  41134: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(41141);
    async function ef() {
      const {
        averageColors: ff
      } = await If.e(10).then((() => If(37617)));
      return new bf.d(ff)
    }
  },
  64527: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(40546),
      ef = If(1379),
      Lf = If(1431),
      nf = If(64294),
      Ef = If(64530);
    class af {
      constructor(ff, tf) {
        var If;
        this.classes = ff, this.distanceKey = tf, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Cz = !1, this.Iw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Iw), null === (If = window.visualViewport) || void 0 === If || If.addEventListener("resize", this.Iw)
      }
      bindMarker(ff) {
        const tf = this.refs.get(ff);
        if (tf) return tf;
        const If = tf => {
          var bf;
          null === (bf = this.markers.get(ff)) || void 0 === bf || bf.stopObserving(), this.markers.delete(ff), tf && !this.Cz ? (this.markers.set(ff, this.mount(tf)), this.refs.set(ff, If)) : this.refs.delete(ff)
        };
        return this.refs.set(ff, If), If
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ff) {
        this.render = ff
      }
      update(ff, tf, If, bf, ef) {
        const Lf = this.markers.get(ff);
        Lf && (Lf.target ??= [0, 0, 0], Lf.target[0] = tf, Lf.target[1] = If, Lf.target[2] = bf, this.place(Lf), this.xI(Lf, ef && Math.hypot(tf - ef[0], If - ef[1], bf - ef[2])))
      }
      toggleClass(ff, tf, If) {
        var bf;
        null === (bf = this.markers.get(ff)) || void 0 === bf || bf.root.classList.toggle(tf, If)
      }
      dispose() {
        var ff;
        this.Cz = !0, window.removeEventListener("resize", this.Iw), null === (ff = window.visualViewport) || void 0 === ff || ff.removeEventListener("resize", this.Iw);
        for (const tf of this.markers.values()) tf.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ff) {
        const {
          render: tf,
          viewport: If
        } = this;
        if (!tf || !ff.target) return;
        const bf = (50 - tf.screenBandPct.y) / 100 * If.height,
          ef = {
            x: ff.halfSize.width + 8,
            top: ff.halfSize.height + 8,
            bottom: ff.halfSize.height + ff.labelsBelow + bf
          },
          Lf = tf.projectWorldPosToViewport(ff.target),
          af = null !== Lf && void 0 !== Lf ? Lf : tf.projectWorldPosToScreenPos(ff.target),
          df = (0, Ef.c)({
            x: af.x,
            y: af.y,
            text: Lf
          }, ef, If);
        (0, nf.b)(ff.root, Math.round(100 * df.x) / 100, Math.round(100 * df.y) / 100)
      }
      xI(ff, tf) {
        if (null === tf) return void(null !== ff.metres && (ff.metres = null, ff.UD.textContent = ""));
        const If = Date.now();
        (null === ff.metres || (0, bf.d)(tf, ff.metres, ff.metresShownAt)) && (ff.metres = Math.round(tf), ff.metresShownAt = If, ff.UD.textContent = (0, ef.w)(Lf.f.get().getCurrentLanguageCode(), this.distanceKey, {
          UD: String(ff.metres)
        }))
      }
      mount(ff) {
        const tf = {
            root: ff,
            UD: ff.querySelector(`.${this.classes.UD}`),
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
          If = ff.querySelector(`.${this.classes.labels}`),
          bf = new ResizeObserver((() => {
            tf.halfSize = {
              width: Math.max(ff.offsetWidth, If.offsetWidth) / 2,
              height: ff.offsetHeight / 2
            }, tf.labelsBelow = If.offsetTop + If.offsetHeight - ff.offsetHeight, this.place(tf)
          }));
        return bf.observe(ff, {
          box: "border-box"
        }), bf.observe(If, {
          box: "border-box"
        }), tf.stopObserving = () => {
          bf.disconnect()
        }, tf
      }
    }
  },
  64107: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => nf,
      i: () => Ef,
      k: () => df,
      m: () => Df,
      q: () => zf,
      u: () => sf
    });
    const bf = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ef = [0, 1, 2, 0, 2, 3],
      Lf = [4, 5];

    function nf(ff, tf, If, bf, ef) {
      for (let nf = 0; nf < 6; nf++) Lf.includes(nf) === ef && uf(ff, tf, If, bf, nf)
    }

    function Ef(ff, tf, If, bf) {
      for (let ef = 0; ef < 6; ef++) uf(ff, tf, If, bf, ef)
    }

    function af(ff, tf, If, bf, ef) {
      for (let Lf = 0; Lf < 3; Lf++) {
        const [nf, af] = [(Lf + 1) % 3, (Lf + 2) % 3];
        for (const df of [-1, 1])
          for (const sf of [-1, 1]) {
            const Df = [If[0], If[1], If[2]];
            Df[nf] += df * bf[nf] / 2, Df[af] += sf * bf[af] / 2;
            const zf = [ef, ef, ef];
            zf[Lf] = bf[Lf] + ef, Ef(ff, tf, Df, zf)
          }
      }
    }

    function df(ff, tf, If, Lf, nf) {
      for (let Ef = 0; Ef < 6; Ef++)
        for (const af of [0, 1]) {
          const [df, sf, Df] = [af + 2, af + 1, (af + 3) % 4], zf = ff.length / 3;
          for (const [tf, ef] of [
              [af, sf],
              [df, sf],
              [df, Df],
              [af, Df]
            ])
            for (let af = 0; af < 3; af++) {
              const df = bf[3 * (4 * Ef + tf) + af],
                sf = bf[3 * (4 * Ef + ef) + af];
              ff.push((df + (sf - df) * nf) * Lf / 2 + If[af])
            }
          for (const ff of ef) tf.push(zf + ff)
        }
    }

    function sf(ff, tf, If) {
      const bf = [tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2]],
        ef = [(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2],
        Lf = [];
      for (let nf = 0; nf < 3; nf++) {
        const Ef = (nf + 1) % 3,
          af = (nf + 2) % 3;
        for (const df of [ff[Ef], tf[Ef]])
          for (const sf of [ff[af], tf[af]]) {
            const ff = [0, 0, 0],
              tf = [If, If, If];
            ff[nf] = ef[nf], tf[nf] = bf[nf] + If, ff[Ef] = df, ff[af] = sf, Lf.push([ff, tf])
          }
      }
      return Lf
    }

    function Df(ff, tf, If) {
      const bf = tf[0][0],
        ef = [],
        Lf = [];
      for (const [nf, af] of tf) Ef(ef, Lf, [nf[0] - bf[0], nf[1] - bf[1], nf[2] - bf[2]], af);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function zf(ff, tf, If, bf) {
      const ef = [],
        Lf = [];
      for (const [nf, af, df, sf, Df, zf] of tf) Ef(ef, Lf, [sf + .5, Df + .5, zf + .5], [nf, af, df]);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function uf(ff, tf, If, Lf, nf) {
      let [Ef, af, df] = If, [sf, Df, zf] = Lf;
      const uf = ff.length / 3;
      for (let ef = 4 * nf; ef < 4 * nf + 4; ef++) ff.push(bf[3 * ef] * sf / 2 + Ef, bf[3 * ef + 1] * Df / 2 + af, bf[3 * ef + 2] * zf / 2 + df);
      for (const bf of ef) tf.push(uf + bf)
    }
  },
  64277: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => Ef
    });
    var bf = If(452),
      ef = If(37411),
      Lf = If(5567);

    function nf(ff) {
      const tf = (0, Lf.e)(ff);
      return (0, bf.Xb)(ff, void 0 === tf ? void 0 : (0, ef.displayNameOf)(tf))
    }

    function Ef(ff, tf) {
      return ff(nf(tf))
    }
  },
  64538: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => fE
    });
    const bf = ["market", "demolition", "mining", "woodcutting", "farming"];
    var ef = If(77),
      Lf = If(28),
      nf = If(64543),
      Ef = If(3984),
      af = If(3982),
      df = If(64527),
      sf = If(4534);
    const Df = "greenvilleBackpackView";
    class zf {
      constructor(ff, tf) {
        this.Os = ff, this.onCentredBurst = tf, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Fs(ff) {
        if ("hide" === ff[0]) this.view = null;
        else if ("show" === ff[0]) {
          var tf, If;
          const [, bf, ef, Lf, nf] = ff;
          this.view = {
            bag: bf,
            capacity: ef,
            shardsPerItem: Lf,
            pile: nf.flatMap((ff => {
              let [tf, If] = ff;
              return Array(If).fill(tf)
            })),
            total: nf.reduce(((ff, tf) => {
              let [, If] = tf;
              return ff + If
            }), 0),
            contents: nf,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (tf = null === (If = this.view) || void 0 === If ? void 0 : If.unload) && void 0 !== tf ? tf : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ff[0]} with no backpack shown`);
          if ("unload" === ff[0]) {
            const tf = this.view.total >= this.view.capacity && !(0, sf.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ff[1],
                bursting: tf
              }
            }, tf && this.startBurst()
          } else {
            var bf, ef;
            const tf = ff[1],
              If = this.view.contents.find((ff => {
                let [If] = ff;
                return If === tf
              })),
              Lf = this.view.contents.filter((ff => {
                let [If] = ff;
                return If !== tf
              })),
              nf = null !== (bf = null === If || void 0 === If ? void 0 : If[1]) && void 0 !== bf ? bf : 0,
              Ef = null !== (ef = null === If || void 0 === If ? void 0 : If[2]) && void 0 !== ef ? ef : 0;
            "shard" === ff[0] ? this.view = {
              ...this.view,
              contents: [...Lf, [tf, nf, Ef + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Lf, [tf, nf + 1, 0]],
              pile: [...this.view.pile, tf],
              arrival: {
                item: tf,
                token: ++this.arrivalToken,
                fromShards: Ef > 0
              }
            }
          }
        }
        this.Os(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ff;
          this.burstTimer = null;
          const tf = null === (ff = this.view) || void 0 === ff ? void 0 : ff.unload;
          tf && (this.view = {
            ...this.view,
            unload: {
              ...tf,
              bursting: !1
            }
          }, this.Os(this.view))
        }), 900)
      }
    }
    var uf = If(1293),
      Xf = If.n(uf),
      of = If(40495),
      Cf = If(2535),
      wf = If(4828),
      Uf = If(1761);
    const Jf = If.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const rf = If.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Tf = If(1474);
    const Of = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: Jf,
          front: rf
        }
      },
      kf = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Kf = (0, ef.forwardRef)((function(ff, tf) {
        let {
          bag: If,
          contents: bf,
          pile: ef,
          capacity: Lf,
          full: nf,
          children: Ef
        } = ff;
        const af = Of[If];
        return (0, Tf.jsxs)("div", {
          ref: tf,
          className: Xf()("GreenvilleBackpackBag", af.className, {
            Full: nf
          }),
          children: [Ef, (0, Tf.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: af.back,
            alt: "",
            draggable: !1
          }), "rucksack" === If && (0, Tf.jsx)(Bf, {
            contents: bf,
            capacity: Lf
          }), "basket" === If && (0, Tf.jsx)(Qf, {
            pile: ef
          }), null !== af.front && (0, Tf.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: af.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function lf() {
      for (const {
          back: ff,
          front: tf
        }
        of Object.values(Of))
        for (const If of null === tf ? [ff] : [ff, tf]) {
          const ff = new Image;
          ff.src = If, ff.decode().catch((ff => {
            console.error("[greenville] bag art failed to load", If, ff)
          }))
        }
    }

    function Bf(ff) {
      let {
        contents: tf,
        capacity: If
      } = ff;
      const bf = [...tf].sort(((ff, tf) => {
        let [If] = ff, [bf] = tf;
        return If.localeCompare(bf)
      }));
      let ef = 0;
      return (0, Tf.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: bf.map((ff => {
          let [tf, bf] = ff;
          const Lf = Math.min(1 - ef, bf / If),
            nf = (0, Tf.jsx)(Yf, {
              item: tf,
              below: ef,
              share: Lf
            }, tf);
          return ef += Lf, nf
        }))
      })
    }

    function Qf(ff) {
      let {
        pile: tf
      } = ff;
      return (0, Tf.jsx)(Tf.Fragment, {
        children: tf.map(((ff, tf) => {
          const [If, bf, ef] = kf[tf];
          return (0, Tf.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${If}%`,
              top: `${bf}%`,
              rotate: `${ef}deg`
            },
            children: (0, Tf.jsx)(Cf.c, {
              itemName: ff,
              amount: 0
            })
          }, tf)
        }))
      })
    }
    const Yf = (0, ef.memo)((function(ff) {
      let {
        item: tf,
        below: If,
        share: bf
      } = ff;
      return (0, Tf.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${If})`,
          height: `calc(var(--rise) * ${bf} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ff, If) => (0, Tf.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Tf.jsx)(Cf.c, {
            itemName: tf,
            amount: 0
          })
        }, If)))
      })
    }));
    var Af = If(88),
      Sf = If(22),
      Vf = If(2375),
      jf = If(1379);
    const Rf = [{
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

    function Pf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = tf.left + tf.width / 2 - (If.left + If.width / 2);
      return ff.animate([{
        transform: `translate(${bf}px, ${tf.bottom-If.bottom}px) scale(${tf.width/If.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function yf(ff) {
      let {
        view: tf,
        bursting: If,
        leaving: bf,
        bagRef: Lf,
        cornerBag: nf,
        leftFrom: Ef
      } = ff;
      const {
        t: af
      } = (0, jf.B)(), {
        isTouchScreen: df
      } = (0, Sf.m)(["isTouchScreen"]), Df = (0, ef.useRef)(null), zf = (0, ef.useRef)(If).current;
      return (0, ef.useLayoutEffect)((() => {
        const ff = Df.current,
          tf = zf || (0, sf.d)() ? null : Pf(ff, nf.current.getBoundingClientRect());
        return () => {
          Ef.current = ff.getBoundingClientRect(), null === tf || void 0 === tf || tf.cancel()
        }
      }), [zf, nf, Ef]), (0, ef.useLayoutEffect)((() => {
        if (!If || (0, sf.d)()) return;
        const ff = Lf.current.animate(Rf, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ff.cancel()
        }
      }), [If, Lf]), (0, Af.createPortal)((0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === tf.bag,
          Bursting: If,
          Leaving: bf
        }),
        role: "status",
        children: [(0, Tf.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: af("basket" === tf.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Tf.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Tf.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Tf.jsx)("div", {
            ref: Df,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Tf.jsx)(Kf, {
              ref: Lf,
              bag: tf.bag,
              contents: tf.contents,
              pile: tf.pile,
              capacity: tf.capacity,
              full: !If
            })
          })]
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === tf.bag && af("greenvilleGame:basketReturnClerk"), "rucksack" === tf.bag && df && af("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === tf.bag && !df && (0, Tf.jsxs)(Tf.Fragment, {
            children: [(0, Tf.jsx)(Vf.b, {
              noaAction: "SpecialAction2"
            }), af("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var mf = If(2412),
      hf = If(64545);
    const vf = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let Nf = 1;

    function Gf(ff) {
      let {
        x: tf,
        y: If
      } = ff;
      return {
        x: Math.min(Math.max(tf, 32), window.innerWidth - 32),
        y: Math.min(Math.max(If, 32), window.innerHeight - 32)
      }
    }

    function Zf(ff) {
      let {
        unload: tf,
        from: If
      } = ff;
      const bf = (0, wf.e)(),
        [Lf, nf] = (0, ef.useState)([]),
        [Ef, af] = (0, ef.useState)([]),
        df = (0, ef.useRef)(null),
        Df = (0, ef.useRef)(null === tf || void 0 === tf ? void 0 : tf.token);
      (0, ef.useLayoutEffect)((() => {
        if (null !== tf && tf.token !== Df.current && (Df.current = tf.token, !bf && !(0, sf.d)())) {
          const ff = function(ff, tf) {
            const If = Math.max(1, Math.min(4, Math.floor(14 / ff.items.length))),
              bf = [];
            for (const [Lf, nf] of ff.items) {
              const ff = Math.min(nf, If);
              for (let tf = 0; tf < ff; tf++) bf.push({
                item: Lf,
                gain: tf === ff - 1 ? nf : null
              })
            }
            const ef = {
              x: tf.left + tf.width / 2,
              y: tf.top + .55 * tf.height
            };
            return bf.map(((ff, If) => {
              let {
                item: Lf,
                gain: nf
              } = ff;
              const Ef = (240 * (If + .5) / bf.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                af = tf.height * (.6 + .35 * Math.random());
              return {
                id: Nf++,
                item: Lf,
                order: If,
                from: ef,
                burstTo: Gf({
                  x: ef.x + Math.cos(Ef) * af,
                  y: ef.y + Math.sin(Ef) * af
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: nf
              }
            }))
          }(tf, If.current.getBoundingClientRect());
          nf((tf => [...tf, ...ff]))
        }
      }), [tf]), (0, ef.useEffect)((() => () => {
        var ff;
        null === (ff = df.current) || void 0 === ff || ff.cancel()
      }), []);
      const zf = (0, ef.useCallback)(((ff, tf) => {
          var If;
          null !== tf && void 0 !== tf && tf.slot && (null === (If = df.current) || void 0 === If || If.cancel(), df.current = tf.element.animate(vf, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== tf && null !== ff.gain) {
            const If = tf.element.getBoundingClientRect(),
              bf = {
                id: ff.id,
                item: ff.item,
                count: ff.gain,
                at: {
                  x: If.left + If.width / 2,
                  y: If.top
                }
              };
            af((ff => [...ff, bf]))
          }
          nf((tf => tf.filter((tf => tf.id !== ff.id))))
        }), []),
        uf = (0, ef.useCallback)((ff => {
          af((tf => tf.filter((tf => tf.id !== ff))))
        }), []);
      return (0, Af.createPortal)((0, Tf.jsxs)(Tf.Fragment, {
        children: [Lf.map((ff => (0, Tf.jsx)(Mf, {
          flight: ff,
          onLanded: zf
        }, ff.id))), Ef.map((ff => (0, Tf.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ff.at.x,
            top: ff.at.y
          },
          onAnimationEnd: () => {
            uf(ff.id)
          },
          children: ["+", ff.count, (0, Tf.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Tf.jsx)(Cf.c, {
              itemName: ff.item,
              amount: 0
            })
          })]
        }, ff.id)))]
      }), document.body)
    }

    function xf(ff, tf, If) {
      let {
        x: bf,
        y: ef
      } = ff;
      return `translate(${bf}px, ${ef}px) scale(${tf}) rotate(${If}deg)`
    }

    function Mf(ff) {
      let {
        flight: tf,
        onLanded: If
      } = ff;
      const bf = (0, ef.useRef)(null);
      return (0, ef.useEffect)((() => {
        const {
          from: ff,
          burstTo: ef,
          spinDeg: Lf,
          order: nf
        } = tf, Ef = bf.current, af = Ef.animate([{
          transform: xf(ff, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: xf(ef, 1.3, Lf),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * nf,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let df = null;
        return af.onfinish = () => {
          const ff = function(ff) {
            const tf = mf.gameBridge.latest("hotbar").items.findIndex((tf => (null === tf || void 0 === tf ? void 0 : tf.name) === ff)),
              If = -1 === tf ? null : (0, hf.c)(tf);
            if (null !== If) return {
              element: If,
              slot: !0
            };
            const bf = document.querySelector(".HotBar");
            return null === bf ? null : {
              element: bf,
              slot: !1
            }
          }(tf.item);
          if (null === ff) return void If(tf, null);
          const bf = ff.element.getBoundingClientRect();
          df = Ef.animate([{
            transform: xf(ef, 1.3, Lf),
            easing: "ease-out"
          }, {
            transform: xf({
              x: ef.x,
              y: ef.y - 24
            }, 1.4, 1.1 * Lf),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: xf({
              x: bf.left + bf.width / 2,
              y: bf.top + bf.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * nf,
            fill: "both"
          }), df.onfinish = () => {
            If(tf, ff)
          }
        }, () => {
          af.onfinish = null, af.cancel(), null !== df && (df.onfinish = null, df.cancel())
        }
      }), [tf, If]), (0, Tf.jsx)("div", {
        ref: bf,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Tf.jsx)(Cf.c, {
          itemName: tf.item,
          amount: 0
        })
      })
    }
    const Wf = 1800,
      qf = [{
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
      gf = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let pf = 1;

    function Ff(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(Df, null), (0, ef.useEffect)(lf, []);
      const If = tf.getView();
      return null === If ? null : (0, Tf.jsx)(of.i, {
        placement: "bottomLeft",
        children: (0, Tf.jsx)(Hf, {
          view: If
        })
      })
    }

    function Hf(ff) {
      let {
        view: tf
      } = ff;
      const If = (0, wf.e)(),
        [bf, Lf] = (0, ef.useState)([]),
        nf = (0, ef.useRef)(null),
        Ef = (0, ef.useRef)(null),
        af = (0, ef.useRef)(null),
        df = (0, ef.useRef)(null),
        Df = (0, ef.useRef)([]),
        zf = (0, ef.useRef)({
          arrival: tf.arrival,
          showToken: tf.showToken
        }),
        {
          arrival: uf,
          showToken: of,
          unload: Uf
        } = tf,
        Jf = null !== Uf && Uf.bursting;
      (0, ef.useLayoutEffect)((() => {
        var ff;
        if (of !== zf.current.showToken) Lf([]);
        else if (null !== uf && uf.token !== (null === (ff = zf.current.arrival) || void 0 === ff ? void 0 : ff.token) && !(0, sf.d)()) {
          const ff = {
            id: pf++,
            item: uf.item,
            fromShards: uf.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          Lf((tf => tf.length < 6 ? [...tf, ff] : tf))
        }
        zf.current = {
          arrival: uf,
          showToken: of
        }
      }), [uf, of]), (0, ef.useEffect)((() => () => {
        for (const ff of Df.current) ff.cancel()
      }), []);
      const rf = (0, ef.useCallback)((() => {
          for (const ff of Df.current) ff.cancel();
          Df.current = [nf.current.animate(qf, {
            duration: 300,
            easing: "ease-out"
          }), df.current.animate(gf, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Of = (0, ef.useCallback)((ff => {
          Lf((tf => tf.filter((tf => tf.id !== ff)))), rf()
        }), [rf]),
        kf = tf.total - bf.length,
        lf = kf >= tf.capacity,
        Bf = function(ff) {
          const [tf, If] = (0, ef.useState)(null);
          return (0, ef.useLayoutEffect)((() => {
            if (!ff) return void If(null);
            If("shown");
            const tf = window.setTimeout((() => {
                If("leaving")
              }), Wf),
              bf = window.setTimeout((() => {
                If(null)
              }), 2050);
            return () => {
              window.clearTimeout(tf), window.clearTimeout(bf)
            }
          }), [ff]), tf
        }("basket" === tf.bag && lf),
        Qf = !If && ("basket" === tf.bag ? null !== Bf : lf || Jf);
      (0, ef.useLayoutEffect)((() => {
        const ff = af.current;
        if (Qf || null === ff) return;
        if (af.current = null, (0, sf.d)()) return;
        const tf = Pf(nf.current, ff);
        return () => {
          tf.cancel()
        }
      }), [Qf]);
      const Yf = tf.contents.map((ff => {
          let [If, ef, Lf] = ff;
          const nf = bf.filter((ff => ff.item === If)),
            Ef = nf.some((ff => ff.fromShards));
          return [If, ef - nf.length, Ef ? tf.shardsPerItem : Lf]
        })),
        Af = Yf.filter((ff => {
          let [, tf, If] = ff;
          return tf > 0 || If > 0
        })).reverse().slice(0, 4);
      return (0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleBackpack", {
          Basket: "basket" === tf.bag,
          Away: Qf
        }),
        children: [(0, Tf.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Tf.jsx)("span", {
            ref: df,
            className: Xf()("GreenvilleBackpackTotal", {
              Full: lf
            }),
            children: kf
          }), (0, Tf.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", tf.capacity]
          })]
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Tf.jsx)(Kf, {
            ref: nf,
            bag: tf.bag,
            contents: Yf,
            pile: tf.pile.slice(0, tf.pile.length - bf.length),
            capacity: tf.capacity,
            full: lf,
            children: bf.map((ff => (0, Tf.jsx)(tt, {
              drop: ff,
              onLanded: Of
            }, ff.id)))
          }), Qf && (0, Tf.jsx)(yf, {
            view: tf,
            bursting: Jf,
            leaving: "leaving" === Bf,
            bagRef: Ef,
            cornerBag: nf,
            leftFrom: af
          }), (0, Tf.jsx)(Zf, {
            unload: Uf,
            from: Qf ? Ef : nf
          }), (0, Tf.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: Af.length > 0 && (0, Tf.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: Af.map((ff => {
                let [If, bf, ef] = ff;
                return (0, Tf.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Tf.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Tf.jsx)(Cf.c, {
                      itemName: If,
                      amount: 0
                    })
                  }), bf > 0 && (0, Tf.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", bf]
                  }), ef > 0 && (0, Tf.jsx)(ft, {
                    shards: ef,
                    shardsPerItem: tf.shardsPerItem
                  })]
                }, If)
              }))
            })
          })]
        })]
      })
    }

    function ft(ff) {
      let {
        shards: tf,
        shardsPerItem: If
      } = ff;
      return (0, Tf.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: If
        }, ((ff, If) => (0, Tf.jsx)("span", {
          className: Xf()("GreenvilleBackpackShard", {
            Filled: If < tf
          })
        }, If)))
      })
    }

    function tt(ff) {
      let {
        drop: tf,
        onLanded: If
      } = ff;
      const bf = (0, ef.useRef)(null);
      return (0, ef.useLayoutEffect)((() => {
        const {
          driftEm: ff,
          spinDeg: ef
        } = tf, Lf = bf.current.animate([{
          transform: `translate(${ff}em, -3.2em) rotate(${ef}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ff}em, -2.4em) rotate(${.7*ef}deg) scale(1.1)`,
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
        return Lf.onfinish = () => {
          If(tf.id)
        }, () => {
          Lf.onfinish = null, Lf.cancel()
        }
      }), [tf, If]), (0, Tf.jsx)("div", {
        ref: bf,
        className: "GreenvilleBackpackFalling",
        children: (0, Tf.jsx)(Cf.c, {
          itemName: tf.item,
          amount: 0
        })
      })
    }
    var It = If(37455),
      bt = If(3952),
      et = If(37443);
    const Lt = "gold",
      nt = "Gold Coin";

    function Et() {
      var ff, tf;
      return null !== (ff = null === (tf = (0, bt.j)("currencyAmounts")) || void 0 === tf ? void 0 : tf[Lt].amount) && void 0 !== ff ? ff : 0
    }
    const dt = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      ct = [{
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
    let st = 1;

    function Dt(ff) {
      var tf;
      let {
        sounds: If
      } = ff;
      const bf = null === (tf = (0, bt.j)("currencyAmounts")) || void 0 === tf ? void 0 : tf[Lt];
      return !bf || bf.hidden ? null : (0, Tf.jsx)(zt, {
        gold: bf.amount,
        sounds: If
      })
    }

    function zt(ff) {
      let {
        gold: tf,
        sounds: If
      } = ff;
      const bf = (0, wf.e)(),
        [Lf, nf] = (0, ef.useState)([]),
        Ef = (0, ef.useRef)(null),
        af = (0, ef.useRef)(null),
        df = (0, ef.useRef)(null),
        Df = (0, ef.useRef)(null),
        zf = (0, ef.useRef)(tf);
      (0, ef.useLayoutEffect)((() => {
        const ff = tf - zf.current;
        if (zf.current = tf, !(ff <= 0) && (If.onGain(), !bf && !(0, sf.d)())) {
          const tf = function(ff) {
            const tf = Math.max(1, Math.min(8, Math.floor(ff))),
              If = Math.floor(ff / tf),
              bf = [];
            for (let ef = 0; ef < tf; ef++) {
              const Lf = -Math.PI / 2 + (1 === tf ? 0 : 2.4 * (ef / (tf - 1) - .5)) + .3 * (Math.random() - .5),
                nf = 40 + 35 * Math.random();
              bf.push({
                id: st++,
                burst: {
                  x: Math.cos(Lf) * nf,
                  y: Math.sin(Lf) * nf
                },
                gold: ef === tf - 1 ? ff - If * (tf - 1) : If,
                delayMs: 45 * ef,
                step: ef,
                steps: tf
              })
            }
            return bf
          }(ff);
          nf((ff => [...ff, ...tf.slice(0, Math.max(0, 24 - ff.length))]))
        }
      }), [tf]), (0, ef.useEffect)((() => () => {
        var ff;
        null === (ff = df.current) || void 0 === ff || ff.cancel()
      }), []), (0, ef.useLayoutEffect)((() => () => {
        et.d.setInFlight(Lt, 0)
      }), []);
      const uf = (0, ef.useCallback)(((ff, tf) => {
          Df.current = tf, If.onCoinLanded(ff.step, ff.steps), nf((tf => tf.filter((tf => {
            let {
              id: If
            } = tf;
            return If !== ff.id
          }))))
        }), [If]),
        Xf = Lf.length,
        of = (0, ef.useRef)(Xf);
      (0, ef.useEffect)((() => {
        var ff, tf;
        Xf < of.current && (null === (ff = df.current) || void 0 === ff || ff.cancel(), df.current = (null !== (tf = Df.current) && void 0 !== tf ? tf : Ef.current).animate(0 === Xf ? ct : dt, {
          duration: 0 === Xf ? 380 : 160,
          easing: "ease-out"
        }));
        of.current = Xf
      }), [Xf]);
      const Uf = Lf.reduce(((ff, tf) => ff + tf.gold), 0);
      return (0, ef.useLayoutEffect)((() => {
        et.d.setInFlight(Lt, Uf)
      }), [Uf]), (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, Tf.jsxs)("div", {
            ref: Ef,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Tf.jsx)("span", {
              ref: af,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Tf.jsx)(Cf.c, {
                itemName: nt,
                amount: 0
              })
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, It.f)(Math.max(0, tf - Uf))
            })]
          })
        }), (0, Af.createPortal)(Lf.map((ff => (0, Tf.jsx)(ut, {
          coin: ff,
          target: af,
          onLanded: uf
        }, ff.id))), document.body)]
      })
    }

    function ut(ff) {
      let {
        coin: tf,
        target: If,
        onLanded: bf
      } = ff;
      const Lf = (0, ef.useRef)(null),
        [nf] = (0, ef.useState)((() => et.d.getLanding(Lt))),
        [Ef, af] = (0, ef.useState)(null !== nf);
      return (0, ef.useEffect)((() => {
        const ff = (null !== nf && void 0 !== nf ? nf : If.current).getBoundingClientRect(),
          {
            burst: ef
          } = tf,
          Ef = window.innerWidth / 2,
          df = window.innerHeight / 2,
          sf = ff.left + ff.width / 2,
          Df = ff.top + ff.height / 2,
          zf = Lf.current.animate([{
            transform: `translate(${Ef}px, ${df}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Ef+.7*ef.x}px, ${df+.7*ef.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Ef+ef.x}px, ${df+ef.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Ef+ef.x}px, ${df+ef.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${sf}px, ${Df}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: tf.delayMs,
            fill: "both"
          });
        let uf = zf;
        uf.onfinish = () => {
          bf(tf, nf)
        };
        const Xf = et.d.subscribe((() => {
          var ff;
          if (null === nf || uf !== zf || et.d.hasLanding(Lt, nf)) return;
          const ef = If.current.getBoundingClientRect();
          zf.commitStyles(), uf = Lf.current.animate([{
            transform: `translate(${ef.left+ef.width/2}px, ${ef.top+ef.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + tf.delayMs - Number(null !== (ff = zf.currentTime) && void 0 !== ff ? ff : 0)),
            easing: "ease-in",
            fill: "both"
          }), uf.onfinish = () => {
            bf(tf, null)
          }, zf.onfinish = null, zf.cancel(), af(!1)
        }));
        return () => {
          Xf(), uf.onfinish = null, uf.cancel()
        }
      }), [tf, If, nf, bf]), (0, Tf.jsx)("div", {
        ref: Lf,
        className: Xf()("GreenvilleGoldCoin", {
          IntoMenu: Ef
        }),
        children: (0, Tf.jsx)(Cf.c, {
          itemName: nt,
          amount: 0
        })
      })
    }
    var Xt = If(44205);
    class ot {
      constructor(ff) {
        this.onTimedOut = ff, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xt.e;
        this.timer ??= setTimeout(this.onTimeout, ff)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Ct {
      constructor(ff, tf) {
        this.send = ff, this.onAnswersTimedOut = tf, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ff = performance.now();
          for (; this.unanswered.length > 0 && ff - this.unanswered[0].sentAtMs >= Xt.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new ot(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ff => {
          let {
            request: tf
          } = ff;
          return tf
        }))
      }
      Ms() {
        return 0 === this.unanswered.length
      }
      push(ff) {
        const tf = this.nextId++;
        this.unanswered.push({
          request: ff,
          id: tf,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ff, tf)
      }
      takeAnswer(ff) {
        const tf = this.unanswered.findIndex((tf => tf.id === ff));
        if (-1 === tf) return null;
        const {
          request: If
        } = this.unanswered[tf];
        return this.unanswered.splice(0, tf + 1), this.waitForOldest(), If
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Xt.e - performance.now()))
      }
    }
    class wt {
      constructor(ff, tf, If) {
        this.confirmed = ff, this.send = tf, this.onAnswersTimedOut = If, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new ot(this.onAnswerTimeout)
      }
      confirm(ff) {
        this.confirmed = ff
      }
      getLastPending() {
        var ff, tf;
        return null !== (ff = this.held) && void 0 !== ff ? ff : null === (tf = this.sent) || void 0 === tf ? void 0 : tf.wz
      }
      getLatest() {
        var ff;
        return null !== (ff = this.getLastPending()) && void 0 !== ff ? ff : this.confirmed
      }
      Ms() {
        return void 0 === this.sent
      }
      push(ff) {
        void 0 === this.sent ? this.sendPick(ff) : this.held = ff
      }
      takeAnswer(ff, tf) {
        var If;
        this.confirmed = tf, ff === (null === (If = this.sent) || void 0 === If ? void 0 : If.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ff) {
        this.sent = {
          wz: ff,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ff, this.sent.id)
      }
      sendHeld() {
        const ff = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ff && ff !== this.confirmed && (this.sendPick(ff), !0)
      }
    }
    class Ut {
      constructor(ff, tf, If) {
        this.closed = ff, this.Os = tf, this.menu = If, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ff
      }
      getView() {
        return this.view
      }
      show(ff) {
        this.set(ff), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ff) {
        this.view = ff, this.Os(ff)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Jt = "greenvilleDepotView",
      rt = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Tt extends Ut {
      constructor(ff, tf, If) {
        super(rt, ff, tf), this.picks = void 0, this.select = ff => {
          this.set({
            ...this.getView(),
            selected: ff
          })
        }, this.wz = ff => {
          const tf = this.getView();
          ff !== tf.picked && (this.picks.push(ff), this.set({
            ...tf,
            picked: ff,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ff = this.getView();
          ff.open && this.set({
            ...ff,
            picked: this.picks.getLatest()
          })
        }, this.picks = new wt(0, If, this.onAnswersTimedOut)
      }
      Fs(ff) {
        if ("openDepot" === ff[0]) {
          const tf = ff[4];
          null !== tf && this.picks.takeAnswer(tf, ff[2]);
          const If = this.getView();
          if (null !== tf && !If.open) return;
          this.picks.confirm(ff[2]);
          const bf = this.picks.getLatest(),
            ef = !If.open;
          this.show({
            open: !0,
            explosives: ff[1],
            picked: bf,
            selected: ef ? bf : If.selected,
            level: ff[3],
            line: ef ? "demolitionDepotIntro" : If.line
          })
        } else "closeDepot" !== ff[0] && "hide" !== ff[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Ot = If(1686),
      kt = If(1768),
      Kt = If(37411),
      lt = If(5567),
      Bt = If(2373),
      Qt = If(6271);

    function Yt(ff) {
      var tf;
      let {
        item: If,
        className: bf
      } = ff;
      return (0, Tf.jsx)(Bt.d, {
        className: bf,
        text: null !== (tf = (0, Kt.displayNameOf)((0, lt.e)(If))) && void 0 !== tf ? tf : If
      })
    }

    function At(ff) {
      let {
        item: tf
      } = ff;
      return (0, Tf.jsx)(Cf.c, {
        itemName: tf,
        amount: 0
      })
    }

    function St(ff) {
      let {
        open: tf,
        onDismiss: If,
        title: bf,
        className: ef,
        headerExtra: Lf,
        tabs: nf,
        status: Ef,
        children: af
      } = ff;
      const df = `${ef}Title`;
      return (0, Tf.jsx)(Qt.e, {
        show: tf,
        close: If,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Tf.jsxs)("section", {
          className: Xf()("GreenvilleBoard", ef),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": df,
          children: [(0, Tf.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Tf.jsx)("h2", {
              id: df,
              className: "VisuallyHidden",
              children: bf
            }), Lf, (0, Tf.jsx)(kt.o, {
              onClick: If
            })]
          }), nf, (0, Tf.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: af
          }), Ef && (0, Tf.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Ef.speaker
            }), Ef.line]
          })]
        })
      })
    }

    function Vt(ff) {
      let {
        tabs: tf,
        selected: If,
        onSelect: bf
      } = ff;
      return (0, Tf.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: tf.map((ff => {
          const tf = ff.id === If;
          return (0, Tf.jsxs)("button", {
            type: "button",
            className: Xf()("GreenvilleBoardTab", {
              Selected: tf
            }),
            "aria-pressed": tf,
            "data-pad-tab": !0,
            "data-pad-selected": tf ? "true" : void 0,
            onClick: () => {
              bf(ff.id)
            },
            children: [ff.label, ff.badge]
          }, ff.id)
        }))
      })
    }

    function jt(ff) {
      let {
        className: tf,
        roomy: If = !1,
        children: bf
      } = ff;
      return (0, Tf.jsx)("div", {
        className: Xf()("GreenvilleBoardTiles", tf, {
          Roomy: If
        }),
        style: If ? {
          "--tile-columns": (Lf = ef.Children.count(bf), Lf <= 3 ? Lf : Math.min(4, Math.ceil(Lf / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: bf
      });
      var Lf
    }

    function Rt(ff) {
      let {
        icon: tf,
        name: If,
        selected: bf,
        locked: ef = !1,
        className: Lf,
        onSelect: nf,
        children: Ef
      } = ff;
      return (0, Tf.jsxs)("button", {
        type: "button",
        className: Xf()("GreenvilleBoardTile", Lf, {
          Selected: bf,
          Locked: ef
        }),
        "aria-pressed": bf,
        "data-pad-default-focus": bf || void 0,
        onClick: nf,
        children: [(0, Tf.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: tf
        }), (0, Tf.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: If
        }), Ef]
      })
    }

    function Pt(ff) {
      let {
        icon: tf,
        name: If,
        badges: bf,
        children: ef
      } = ff;
      return (0, Tf.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Tf.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Tf.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: tf
            })
          }), (0, Tf.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Tf.jsx)("h3", {
              children: If
            }), bf && (0, Tf.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: bf
            })]
          })]
        }), ef]
      })
    }

    function yt(ff) {
      let {
        level: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Tf.jsx)(Ot.b, {
          name: "lock"
        }), If("greenvilleGame:boardLevelBadge", {
          level: tf
        })]
      })
    }

    function mt() {
      const {
        t: ff
      } = (0, jf.B)();
      return (0, Tf.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ff("greenvilleGame:demolitionDepotPicked")
      })
    }

    function ht(ff) {
      let {
        line: tf,
        picked: If,
        level: bf
      } = ff;
      const ef = tf[3];
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [If && (0, Tf.jsx)(mt, {}), ef > bf && (0, Tf.jsx)(yt, {
          level: ef
        })]
      })
    }

    function vt(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = tf.selected, Lf = tf.explosives[ef], [nf, Ef, af, df, sf] = Lf, Df = ef === tf.picked, zf = df > tf.level;
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(At, {
          item: nf
        }),
        name: bf(`greenvilleGame:${Ef}`),
        badges: zf && (0, Tf.jsx)(yt, {
          level: df
        }),
        children: [(0, Tf.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: bf(`greenvilleGame:${af}`)
        }), (0, Tf.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: bf("greenvilleGame:demolitionDepotMaxLive", {
            count: sf
          })
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Df && (0, Tf.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: bf("greenvilleGame:demolitionDepotPicked")
          }), !Df && (0, Tf.jsx)(kt.i, {
            disabled: zf,
            onClick: () => {
              If.wz(ef)
            },
            children: bf("greenvilleGame:demolitionDepotLoad")
          }), zf && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: bf("greenvilleGame:demolitionDepotLocked", {
              level: df
            })
          })]
        })]
      })
    }

    function Nt(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Uf.f)(Jt, tf.getView()),
        {
          t: bf
        } = (0, jf.B)();
      return 0 === If.explosives.length ? null : (0, Tf.jsxs)(St, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Tf.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: bf("greenvilleGame:demolitionDepotLevel", {
            level: If.level
          })
        }),
        status: {
          speaker: bf("greenvilleGame:demolitionGrubnikName"),
          line: bf(`greenvilleGame:${If.line}`)
        },
        children: [(0, Tf.jsx)(jt, {
          roomy: !0,
          children: If.explosives.map(((ff, ef) => {
            const [Lf, nf, Ef, af, df] = ff;
            return (0, Tf.jsxs)(Rt, {
              icon: (0, Tf.jsx)(At, {
                item: Lf
              }),
              name: bf(`greenvilleGame:${nf}`),
              selected: ef === If.selected,
              locked: af > If.level,
              className: Xf()("GreenvilleDepotCrate", {
                Picked: ef === If.picked
              }),
              onSelect: () => {
                tf.select(ef)
              },
              children: [(0, Tf.jsx)(ht, {
                line: ff,
                picked: ef === If.picked,
                level: If.level
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: bf("greenvilleGame:demolitionDepotMaxLive", {
                  count: df
                })
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: bf(`greenvilleGame:${Ef}`)
              })]
            }, Lf)
          }))
        }), (0, Tf.jsx)(vt, {
          view: If,
          controller: tf
        })]
      })
    }
    const Gt = "greenvilleGarageView",
      Zt = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class xt extends Ut {
      constructor(ff, tf, If) {
        super(Zt, ff, tf), this.picks = void 0, this.select = ff => {
          this.set({
            ...this.getView(),
            selected: ff
          })
        }, this.wz = ff => {
          ff !== this.picks.getLastPending() && (this.picks.push(ff), this.set({
            ...this.getView(),
            out: ff,
            awaiting: !this.picks.Ms(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ff = this.getView();
          ff.open && this.set({
            ...ff,
            out: this.picks.getLatest(),
            awaiting: !this.picks.Ms()
          })
        }, this.picks = new wt(null, If, this.onAnswersTimedOut)
      }
      Fs(ff) {
        if ("open" === ff[0]) {
          var tf;
          const If = ff[3];
          null !== If && this.picks.takeAnswer(If, ff[2]);
          const bf = this.getView();
          if (null !== If && !bf.open) return;
          this.picks.confirm(ff[2]);
          const ef = ff[1],
            Lf = this.picks.getLatest(),
            nf = !bf.open;
          this.show({
            open: !0,
            cars: ef,
            out: Lf,
            awaiting: !this.picks.Ms(),
            selected: nf ? null !== (tf = null !== Lf && void 0 !== Lf ? Lf : ef[0]) && void 0 !== tf ? tf : null : bf.selected,
            line: nf ? "dealershipGarageIntro" : bf.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function it() {
      const {
        t: ff
      } = (0, jf.B)();
      return (0, Tf.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ff("greenvilleGame:dealershipGarageOut")
      })
    }

    function Mt(ff) {
      let {
        car: tf,
        out: If,
        awaiting: bf,
        controller: ef
      } = ff;
      const {
        t: Lf
      } = (0, jf.B)();
      return (0, Tf.jsx)(Pt, {
        icon: (0, Tf.jsx)(At, {
          item: tf
        }),
        name: (0, Tf.jsx)(Yt, {
          item: tf
        }),
        children: (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [If && (0, Tf.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Lf("greenvilleGame:dealershipGarageOut")
          }), (0, Tf.jsx)(kt.i, {
            disabled: If && bf,
            onClick: () => {
              ef.wz(tf)
            },
            children: Lf(If ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Wt(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Uf.f)(Gt, tf.getView()),
        {
          t: bf
        } = (0, jf.B)(),
        ef = 0 === If.cars.length;
      return (0, Tf.jsxs)(St, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: bf("greenvilleGame:dealershipDelName"),
          line: bf(ef ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${If.line}`)
        },
        children: [!ef && (0, Tf.jsx)(jt, {
          roomy: !0,
          children: If.cars.map((ff => {
            const bf = ff === If.out;
            return (0, Tf.jsx)(Rt, {
              icon: (0, Tf.jsx)(At, {
                item: ff
              }),
              name: (0, Tf.jsx)(Yt, {
                item: ff
              }),
              selected: ff === If.selected,
              className: Xf()("GreenvilleGarageBay", {
                Out: bf
              }),
              onSelect: () => {
                tf.select(ff)
              },
              children: bf && (0, Tf.jsx)(it, {})
            }, ff)
          }))
        }), null !== If.selected && (0, Tf.jsx)(Mt, {
          car: If.selected,
          out: If.selected === If.out,
          awaiting: If.awaiting,
          controller: tf
        })]
      })
    }
    const qt = {
        kind: "intro"
      },
      gt = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: qt
      };

    function pt(ff) {
      let [tf, If, bf, ef, Lf, nf] = ff;
      return {
        slot: tf,
        titleKey: If,
        items: bf,
        exp: ef,
        gold: Lf,
        Us: nf,
        ready: bf.every((ff => {
          let [, tf, If] = ff;
          return If >= tf
        }))
      }
    }

    function Ft(ff, tf) {
      return "sell" === tf.action ? function(ff, tf) {
        const If = ff.sellLines.map((ff => {
          const [If, , bf] = ff;
          return null !== tf && tf !== If ? ff : [If, 0, bf]
        }));
        return {
          ...ff,
          sellLines: If
        }
      }(ff, tf.item) : "accept" === tf.action ? function(ff, tf) {
        var If;
        const bf = ff.orders[tf];
        return {
          ...ff,
          tracked: null !== (If = ff.tracked) && void 0 !== If ? If : tf,
          orders: ff.orders.map((ff => ff === bf ? {
            ...ff,
            Us: !0
          } : ff)),
          sellLines: ff.sellLines.map((ff => {
            const [tf, If, ef] = ff, Lf = bf.items.find((ff => {
              let [If] = ff;
              return If === tf
            }));
            return void 0 === Lf ? ff : [tf, Math.max(0, If - Lf[1]), ef]
          }))
        }
      }(ff, tf.slot) : "track" === tf.action ? {
        ...ff,
        tracked: tf.slot
      } : {
        ...ff,
        delivering: [...ff.delivering, tf.slot]
      }
    }
    const Ht = "greenvilleLumberMillView",
      fI = "greenvilleLumberTrackerView";
    class tI extends Ut {
      constructor(ff, tf, If, bf) {
        super(gt, ff, If), this.publishTracker = tf, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = qt, this.selectTab = ff => {
          this.tab = ff, this.set({
            ...this.getView(),
            tab: ff
          })
        }, this.selectOrder = ff => {
          this.selectedSlot = ff, this.set({
            ...this.getView(),
            selectedSlot: ff
          })
        }, this.selectWood = ff => {
          this.selectedWood = ff, this.set({
            ...this.getView(),
            selectedWood: ff
          })
        }, this.accept = ff => {
          this.findOrder(ff).Us || this.queue({
            action: "accept",
            slot: ff
          })
        }, this.track = ff => {
          this.getView().tracked !== ff && this.findOrder(ff).Us && this.queue({
            action: "track",
            slot: ff
          })
        }, this.deliver = ff => {
          const tf = this.findOrder(ff);
          tf.Us && tf.ready && !this.getView().delivering.includes(ff) && this.queue({
            action: "deliver",
            slot: ff
          })
        }, this.sell = ff => {
          this.getView().sellLines.some((tf => {
            let [If, bf] = tf;
            return bf > 0 && (null === ff || ff === If)
          })) && this.queue({
            action: "sell",
            item: ff
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Ct(((ff, tf) => {
          bf(function(ff, tf) {
            return "sell" === ff.action ? {
              lumberAction: "sell",
              lumberSellItem: ff.item,
              greenvilleLumberRequestId: tf
            } : {
              lumberAction: ff.action,
              lumberSlot: ff.slot,
              greenvilleLumberRequestId: tf
            }
          }(ff, tf))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Fs(ff) {
        if ("open" === ff[0]) {
          const If = ff[5],
            bf = null === If ? null : this.commands.takeAnswer(If),
            ef = !this.getView().open;
          if (null !== If && ef) return;
          if (ef) this.onReopened(ff);
          else if (null !== bf) {
            var tf;
            this.line = null !== (tf = function(ff, tf, If) {
              if ("deliver" === ff.action) {
                const [, bf] = tf[1][ff.slot];
                return If[1][ff.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: bf
                }
              }
              if ("sell" !== ff.action) return null;
              let bf = 0;
              return tf[3].forEach(((tf, ef) => {
                let [Lf, nf] = tf;
                null !== ff.item && ff.item !== Lf || (bf += Math.max(0, nf - If[3][ef][1]))
              })), bf > 0 ? {
                kind: "bought",
                count: bf
              } : null
            }(bf, this.board, ff)) && void 0 !== tf ? tf : this.line
          }
          this.board = ff, this.show(this.getBoardView())
        } else "close" === ff[0] ? this.close() : (this.tracker = null === ff[1] ? null : pt(ff[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ff) {
        return this.getView().orders.find((tf => tf.slot === ff))
      }
      onReopened(ff) {
        let [, tf, , If] = ff;
        const bf = tf.map(pt).find((ff => ff.Us && ff.ready)),
          ef = If.findIndex((ff => {
            let [, tf] = ff;
            return tf > 0
          }));
        void 0 === bf && -1 !== ef || (this.tab = "orders"), void 0 !== bf && (this.selectedSlot = bf.slot), -1 === ef || this.selectedWood < If.length && If[this.selectedWood][1] > 0 || (this.selectedWood = ef), this.line = qt
      }
      getBoardView() {
        const [, ff, tf, If, bf] = this.board;
        let ef = {
          open: !0,
          orders: ff.map(pt),
          tracked: tf,
          sellLines: If,
          level: bf,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Lf of this.commands.getPending()) ef = Ft(ef, Lf);
        return ef
      }
      queue(ff) {
        this.commands.push(ff), this.set(this.getBoardView())
      }
    }
    var II = If(1651),
      bI = If(2455);

    function eI(ff) {
      let {
        amount: tf,
        fullAmount: If = tf,
        item: bf = nt,
        held: ef,
        inTile: Lf = !1,
        iconRef: nf
      } = ff;
      return (0, Tf.jsx)(II.c, {
        delayShow: 200,
        hoverOnly: Lf,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Tf.jsx)(LI, {
          item: bf,
          amount: tf,
          held: ef
        }),
        children: (0, Tf.jsxs)("span", {
          className: Xf()("GreenvilleBoardChip", {
            Short: void 0 !== ef && ef < tf
          }),
          children: [(0, Tf.jsx)("span", {
            ref: nf,
            className: "GreenvilleBoardChipIcon",
            children: (0, Tf.jsx)(At, {
              item: bf
            })
          }), If > tf && (0, Tf.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: If.toLocaleString()
          }), tf.toLocaleString()]
        })
      })
    }

    function LI(ff) {
      let {
        item: tf,
        amount: If,
        held: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), Lf = (0, bI.g)("itemInfo", (ff => ff[tf]));
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Tf.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Tf.jsx)(At, {
              item: tf
            })
          }), (0, Tf.jsx)(Yt, {
            item: tf,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Lf || void 0 === Lf ? void 0 : Lf.description) && (0, Tf.jsx)(Bt.d, {
          text: Lf.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== bf && (0, Tf.jsxs)("div", {
          className: Xf()("GreenvilleChipTooltipHeld", {
            Short: bf < If
          }),
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: ef("greenvilleGame:boardYouHave")
          }), (0, Tf.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: bf.toLocaleString()
            }), ` / ${If.toLocaleString()}`]
          }), (0, Tf.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Tf.jsx)("span", {
              style: {
                width: (If > 0 ? 100 * Math.min(1, bf / If) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function nI(ff) {
      let {
        children: tf
      } = ff;
      const If = (0, ef.useRef)(null);
      (0, et.e)(Lt, If);
      const bf = (0, et.h)(Lt, Et());
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [tf, (0, Tf.jsx)(eI, {
          amount: bf,
          iconRef: If
        })]
      })
    }

    function EI(ff, tf, If) {
      const bf = (0, ef.useRef)({
          slot: ff,
          Us: tf
        }),
        Lf = (0, ef.useRef)(-1 / 0);
      return (0, ef.useLayoutEffect)((() => {
        bf.current.slot === ff && bf.current.Us && !tf && (Lf.current = performance.now()), bf.current = {
          slot: ff,
          Us: tf
        }
      }), [ff, tf]), () => {
        performance.now() - Lf.current >= 500 && If(ff)
      }
    }
    const aI = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function dI(ff, tf) {
      return ff.Us ? ff.ready ? "Ready" : ff.slot === tf ? "Tracking" : "Accepted" : "New"
    }

    function cI(ff) {
      let {
        state: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsx)("span", {
        className: Xf()("GreenvilleBoardBadge GreenvilleLumberState", tf, {
          Muted: "Accepted" === tf
        }),
        children: If(`greenvilleGame:${aI[tf]}`)
      })
    }

    function sI(ff) {
      let {
        order: tf
      } = ff;
      return (0, Tf.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: tf.items.map((ff => {
          let [tf, If, bf] = ff;
          const ef = bf >= If;
          return (0, Tf.jsxs)("span", {
            className: Xf()("GreenvilleLumberNeed", {
              Met: ef
            }),
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Tf.jsx)(At, {
                item: tf
              })
            }), (0, Tf.jsx)(Yt, {
              item: tf,
              className: "GreenvilleLumberNeedName"
            }), (0, Tf.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(bf, If).toLocaleString(), "/", If.toLocaleString()]
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: ef && "\u2713"
            })]
          }, tf)
        }))
      })
    }

    function DI(ff) {
      let {
        order: tf,
        inTile: If = !1
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Tf.jsx)(eI, {
          amount: tf.gold,
          inTile: If
        }), (0, Tf.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: bf("greenvilleGame:boardExpGain", {
            exp: tf.exp
          })
        })]
      })
    }

    function zI(ff) {
      let {
        view: tf,
        order: If,
        controller: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), {
        slot: Lf,
        items: nf,
        Us: Ef,
        ready: af
      } = If, df = EI(Lf, Ef, bf.accept), sf = nf.reduce(((ff, tf) => {
        let [, If, bf] = tf;
        return ff + Math.max(0, If - bf)
      }), 0);
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Ef && (0, Tf.jsx)(kt.i, {
          onClick: df,
          children: ef("greenvilleGame:lumberBoardAccept")
        }), Ef && (0, Tf.jsx)(kt.q, {
          disabled: !af,
          loading: tf.delivering.includes(Lf),
          onClick: () => {
            bf.deliver(Lf)
          },
          children: ef("greenvilleGame:lumberBoardDeliver")
        }), Ef && !af && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: ef("greenvilleGame:lumberBoardDeliverMissing", {
            count: sf
          })
        }), Ef && Lf !== tf.tracked && (0, Tf.jsx)(kt.db, {
          onClick: () => {
            bf.track(Lf)
          },
          children: ef("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function uI(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = tf.orders[tf.selectedSlot], Lf = dI(ef, tf.tracked), nf = ef.Us && ef.slot === tf.tracked;
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(At, {
          item: ef.items[0][0]
        }),
        name: bf(`greenvilleGame:${ef.titleKey}`),
        badges: (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)(cI, {
            state: Lf
          }), nf && "Ready" === Lf && (0, Tf.jsx)(cI, {
            state: "Tracking"
          })]
        }),
        children: [(0, Tf.jsx)(sI, {
          order: ef
        }), (0, Tf.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:lumberBoardReward")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(DI, {
                order: ef
              })
            })]
          })
        }), (0, Tf.jsx)(zI, {
          view: tf,
          order: ef,
          controller: If
        })]
      })
    }

    function XI(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)(jt, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: tf.orders.map((ff => {
            const ef = dI(ff, tf.tracked);
            return (0, Tf.jsxs)(Rt, {
              icon: (0, Tf.jsx)(At, {
                item: ff.items[0][0]
              }),
              name: bf(`greenvilleGame:${ff.titleKey}`),
              selected: ff.slot === tf.selectedSlot,
              className: Xf()("GreenvilleLumberTicket", ef),
              onSelect: () => {
                If.selectOrder(ff.slot)
              },
              children: [(0, Tf.jsx)(cI, {
                state: ef
              }), (0, Tf.jsx)(sI, {
                order: ff
              }), (0, Tf.jsx)(DI, {
                order: ff,
                inTile: !0
              })]
            }, ff.slot)
          }))
        }), (0, Tf.jsx)(uI, {
          view: tf,
          controller: If
        })]
      })
    }

    function oI(ff) {
      let {
        item: tf
      } = ff;
      return (0, Tf.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Tf.jsx)(At, {
          item: tf
        })
      })
    }

    function CI(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), [ef, Lf, nf] = tf.sellLines[tf.selectedWood], Ef = function(ff, tf) {
        let If = 0,
          bf = 0;
        for (const ef of ff.orders)
          if (ef.Us)
            for (const [ff, Lf, nf] of ef.items) ff === tf && (If += Lf, bf = nf);
        return Math.min(If, bf)
      }(tf, ef), af = tf.sellLines.some((ff => {
        let [, tf] = ff;
        return tf > 0
      }));
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(oI, {
          item: ef
        }),
        name: (0, Tf.jsx)(Yt, {
          item: ef
        }),
        badges: Lf > 0 && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: bf("greenvilleGame:lumberBoardSellHeld", {
            count: Lf
          })
        }),
        children: [(0, Tf.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:boardYouHave")
            }), (0, Tf.jsx)("dd", {
              children: (Ef + Lf).toLocaleString()
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:lumberBoardSellKept")
            }), (0, Tf.jsx)("dd", {
              children: Ef.toLocaleString()
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:lumberBoardSellSpare")
            }), (0, Tf.jsx)("dd", {
              className: Xf()("GreenvilleLumberSpare", {
                None: 0 === Lf
              }),
              children: Lf.toLocaleString()
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:lumberBoardSellEach")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(eI, {
                amount: nf
              })
            })]
          })]
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Tf.jsxs)(kt.q, {
            disabled: 0 === Lf,
            onClick: () => {
              If.sell(ef)
            },
            children: [Lf > 0 && bf("greenvilleGame:lumberBoardSell", {
              count: Lf
            }), 0 === Lf && bf(Ef > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Tf.jsx)(kt.i, {
            disabled: !af,
            onClick: () => {
              If.sell(null)
            },
            children: bf("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function wI(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)(jt, {
          className: "GreenvilleLumberWoodPile",
          children: tf.sellLines.map(((ff, ef) => {
            let [Lf, nf, Ef] = ff;
            return (0, Tf.jsxs)(Rt, {
              icon: (0, Tf.jsx)(oI, {
                item: Lf
              }),
              name: (0, Tf.jsx)(Yt, {
                item: Lf
              }),
              selected: ef === tf.selectedWood,
              className: Xf()("GreenvilleLumberWood", {
                Spare: nf > 0
              }),
              onSelect: () => {
                If.selectWood(ef)
              },
              children: [nf > 0 && (0, Tf.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: bf("greenvilleGame:lumberBoardSellHeld", {
                  count: nf
                })
              }), (0, Tf.jsx)(eI, {
                amount: Ef,
                inTile: !0
              })]
            }, Lf)
          }))
        }), (0, Tf.jsx)(CI, {
          view: tf,
          controller: If
        })]
      })
    }

    function UI(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Uf.f)(Ht, tf.getView()),
        {
          t: bf
        } = (0, jf.B)(),
        ef = function(ff) {
          const {
            t: tf
          } = (0, jf.B)();
          return "delivered" === ff.kind ? tf("greenvilleGame:lumberTimbertoothThanks", {
            order: tf(`greenvilleGame:${ff.titleKey}`)
          }) : "bought" === ff.kind ? tf("greenvilleGame:lumberTimbertoothBought", {
            count: ff.count
          }) : tf("greenvilleGame:lumberBoardIntro")
        }(If.line);
      if (0 === If.orders.length) return null;
      const Lf = If.orders.filter((ff => ff.Us && ff.ready)).length,
        nf = If.sellLines.reduce(((ff, tf) => {
          let [, If] = tf;
          return ff + If
        }), 0);
      return (0, Tf.jsxs)(St, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Tf.jsx)(nI, {
          children: (0, Tf.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bf("greenvilleGame:lumberBoardLevel", {
              level: If.level
            })
          })
        }),
        tabs: (0, Tf.jsx)(Vt, {
          tabs: [{
            id: "orders",
            label: bf("greenvilleGame:lumberBoardOrders"),
            badge: Lf > 0 && (0, Tf.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: bf("greenvilleGame:lumberBoardReadyCount", {
                count: Lf
              })
            })
          }, {
            id: "sell",
            label: bf("greenvilleGame:lumberBoardSellHeading"),
            badge: nf > 0 && (0, Tf.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: bf("greenvilleGame:lumberBoardSellHeld", {
                count: nf
              })
            })
          }],
          selected: If.tab,
          onSelect: tf.selectTab
        }),
        status: {
          speaker: bf("greenvilleGame:lumberTimbertoothName"),
          line: ef
        },
        children: ["orders" === If.tab && (0, Tf.jsx)(XI, {
          view: If,
          controller: tf
        }), "sell" === If.tab && (0, Tf.jsx)(wI, {
          view: If,
          controller: tf
        })]
      })
    }

    function JI(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(fI, null);
      const {
        t: If
      } = (0, jf.B)(), bf = tf.getTracker();
      return null === bf ? null : (0, Tf.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Tf.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: If(`greenvilleGame:${bf.titleKey}`)
        }), (0, Tf.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: bf.items.map((ff => {
            let [tf, If, bf] = ff;
            return (0, Tf.jsxs)("li", {
              className: Xf()("GreenvilleTrackerRow", {
                Done: bf >= If
              }),
              children: [(0, Tf.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Tf.jsx)(Cf.c, {
                  itemName: tf,
                  amount: 0
                })
              }), (0, Tf.jsx)(Yt, {
                item: tf,
                className: "GreenvilleTrackerLabel"
              }), (0, Tf.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(bf, If), "/", If]
              })]
            }, tf)
          }))
        }), bf.ready && (0, Tf.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: If("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const rI = "greenvilleOreBuyerView",
      TI = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class OI extends Ut {
      constructor(ff, tf, If) {
        super(TI, ff, tf), this.sales = void 0, this.serverLines = [], this.select = ff => {
          this.set({
            ...this.getView(),
            selected: ff
          })
        }, this.sell = ff => {
          this.getView().lines.some((tf => {
            let [If, , , bf] = tf;
            return bf > 0 && (null === ff || ff === If)
          })) && (this.sales.push(ff), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ff = this.getView();
          ff.open && this.set({
            ...ff,
            lines: this.getLines()
          })
        }, this.sales = new Ct(If, this.onAnswersTimedOut)
      }
      Fs(ff) {
        if ("close" !== ff[0]) {
          const [, tf, If] = ff, bf = "open" === ff[0] ? ff[3] : null;
          null !== bf && this.sales.takeAnswer(bf);
          const ef = this.getView();
          if ((null !== bf || "refresh" === ff[0]) && !ef.open) return;
          this.serverLines = tf;
          const Lf = tf.findIndex((ff => ff[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: ef.open ? ef.selected : Math.max(0, Lf),
            level: If
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ff = this.sales.getPending();
        return this.serverLines.map((tf => {
          const [If, bf, ef, , Lf] = tf;
          return ff.some((ff => null === ff || ff === If)) ? [If, bf, ef, 0, Lf] : tf
        }))
      }
    }

    function kI(ff) {
      let {
        line: tf,
        level: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), [, , ef, Lf, nf] = tf;
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [Lf > 0 && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: bf("greenvilleGame:oreBuyerHeld", {
            count: Lf
          })
        }), ef > If && (0, Tf.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Tf.jsx)(Ot.b, {
            name: "lock"
          }), bf("greenvilleGame:boardLevelBadge", {
            level: ef
          })]
        }), ef <= If && nf && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: bf("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function KI(ff) {
      let {
        line: tf
      } = ff;
      return (0, Tf.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Tf.jsx)(At, {
          item: tf[0]
        })
      })
    }

    function lI(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = tf.lines[tf.selected], [Lf, nf, Ef, af, df] = ef, sf = Ef > tf.level, Df = tf.lines.some((ff => ff[3] > 0));
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(KI, {
          line: ef
        }),
        name: (0, Tf.jsx)(Yt, {
          item: Lf
        }),
        badges: (0, Tf.jsx)(kI, {
          line: ef,
          level: tf.level
        }),
        children: [(0, Tf.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:boardYouHave")
            }), (0, Tf.jsx)("dd", {
              className: Xf()("GreenvilleOreHeld", {
                None: 0 === af
              }),
              children: af.toLocaleString()
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:oreBuyerPriceEach")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(eI, {
                amount: nf
              })
            })]
          })]
        }), df && (0, Tf.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: bf("greenvilleGame:oreBuyerLegendary")
        }), sf && (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: bf("greenvilleGame:oreBuyerLocked", {
              level: Ef
            })
          }), (0, Tf.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: bf("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Tf.jsxs)(kt.q, {
            disabled: 0 === af,
            onClick: () => {
              If.sell(Lf)
            },
            children: [af > 0 && bf("greenvilleGame:oreBuyerSell", {
              count: af
            }), 0 === af && bf("greenvilleGame:oreBuyerSellNone")]
          }), (0, Tf.jsx)(kt.i, {
            disabled: !Df,
            onClick: () => {
              If.sell(null)
            },
            children: bf("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function BI(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Uf.f)(rI, tf.getView()),
        {
          t: bf
        } = (0, jf.B)();
      return 0 === If.lines.length ? null : (0, Tf.jsxs)(St, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Tf.jsx)(nI, {
          children: (0, Tf.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bf("greenvilleGame:oreBuyerLevel", {
              level: If.level
            })
          })
        }),
        status: {
          speaker: bf("greenvilleGame:oreBuyerName"),
          line: bf("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Tf.jsx)(jt, {
          roomy: !0,
          children: If.lines.map(((ff, bf) => {
            const [ef, Lf, nf, Ef, af] = ff;
            return (0, Tf.jsxs)(Rt, {
              icon: (0, Tf.jsx)(KI, {
                line: ff
              }),
              name: (0, Tf.jsx)(Yt, {
                item: ef
              }),
              selected: bf === If.selected,
              locked: nf > If.level && 0 === Ef,
              className: Xf()("GreenvilleOreTile", {
                Legendary: af
              }),
              onSelect: () => {
                tf.select(bf)
              },
              children: [(0, Tf.jsx)(kI, {
                line: ff,
                level: If.level
              }), (0, Tf.jsx)(eI, {
                amount: Lf,
                inTile: !0
              })]
            }, ef)
          }))
        }), (0, Tf.jsx)(lI, {
          view: If,
          controller: tf
        })]
      })
    }
    const QI = {
      kind: "greet"
    };

    function YI(ff) {
      return ff.every((ff => {
        let [, , tf, If] = ff;
        return If >= tf
      }))
    }

    function AI(ff) {
      let [tf, If, bf, ef, Lf, nf] = ff;
      return {
        slot: tf,
        nameKey: If,
        needs: bf,
        exp: ef,
        gold: Lf,
        Us: nf,
        ready: YI(bf)
      }
    }

    function SI(ff, tf) {
      let [, , If, bf] = ff;
      return tf ? If : If - bf
    }

    function VI(ff, tf) {
      let [If, bf] = ff;
      return If === tf.item && null !== bf === tf.golden
    }

    function jI(ff, tf) {
      return (tf.golden ? ff.goldenLines : ff.sellLines).find((ff => VI(ff, tf)))
    }

    function RI(ff, tf) {
      return "sell" === tf.action ? mI(function(ff, tf, If) {
        const bf = ff => {
          if (null !== tf && !VI(ff, tf)) return ff;
          const [bf, ef, Lf, nf, Ef] = ff;
          return [bf, ef, Lf - SI(ff, If), If ? 0 : nf, Ef]
        };
        return {
          ...ff,
          sellLines: ff.sellLines.map(bf),
          goldenLines: PI(ff.goldenLines.map(bf))
        }
      }(ff, tf.kind, tf.all)) : "accept" === tf.action ? function(ff, tf) {
        var If;
        const {
          needs: bf
        } = ff.orders[tf], ef = ff => {
          const [tf, If, ef, Lf, nf] = ff, Ef = yI(bf, ff);
          return Ef ? [tf, If, ef, Math.min(ef, Lf + Ef[2]), nf] : ff
        };
        return {
          ...ff,
          tracked: null !== (If = ff.tracked) && void 0 !== If ? If : tf,
          orders: ff.orders.map((ff => ff.slot === tf ? {
            ...ff,
            Us: !0
          } : ff)),
          sellLines: ff.sellLines.map(ef),
          goldenLines: ff.goldenLines.map(ef)
        }
      }(ff, tf.slot) : "track" === tf.action ? {
        ...ff,
        tracked: tf.slot
      } : mI(function(ff, tf) {
        const {
          needs: If
        } = ff.orders[tf], bf = ff => {
          const [tf, bf, ef, Lf, nf] = ff, Ef = yI(If, ff);
          return Ef ? [tf, bf, ef - Ef[2], Lf - Ef[2], nf] : ff
        };
        return {
          ...ff,
          sellLines: ff.sellLines.map(bf),
          goldenLines: PI(ff.goldenLines.map(bf)),
          delivering: [...ff.delivering, tf]
        }
      }(ff, tf.slot))
    }

    function PI(ff) {
      return ff.filter((ff => {
        let [, , tf] = ff;
        return tf > 0
      }))
    }

    function yI(ff, tf) {
      let [If, bf] = tf;
      return ff.find((ff => {
        let [tf, ef] = ff;
        return tf === If && ef === bf
      }))
    }

    function mI(ff) {
      const tf = (tf, If) => {
          const bf = (null === If ? ff.sellLines : ff.goldenLines).find((ff => {
            let [If] = ff;
            return If === tf
          }));
          return bf ? bf[2] : 0
        },
        If = ff.orders.map((If => {
          if (ff.delivering.includes(If.slot)) return If;
          const bf = If.needs.map((ff => {
            let [If, bf, ef] = ff;
            return [If, bf, ef, tf(If, bf)]
          }));
          return {
            ...If,
            needs: bf,
            ready: YI(bf)
          }
        }));
      return {
        ...ff,
        orders: If
      }
    }

    function hI(ff) {
      let [, , , tf, If] = ff;
      return [...tf, ...If].reduce(((ff, tf) => {
        let [, , If] = tf;
        return ff + If
      }), 0)
    }
    const vI = "greenvilleFarmBoardView",
      NI = "greenvilleFarmTrackerView",
      GI = {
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
        line: QI
      };
    class ZI extends Ut {
      constructor(ff, tf, If, bf) {
        super(GI, ff, If), this.publishTracker = tf, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = QI, this.selectTab = ff => {
          this.tab = ff, this.set(this.getBoardView())
        }, this.selectOrder = ff => {
          this.selectedOrder = ff, this.set(this.getBoardView())
        }, this.selectProduce = ff => {
          this.selectedProduce = ff, this.set(this.getBoardView())
        }, this.accept = ff => {
          this.getView().orders[ff].Us || this.queue({
            action: "accept",
            slot: ff
          })
        }, this.track = ff => {
          const tf = this.getView();
          tf.tracked !== ff && tf.orders[ff].Us && this.queue({
            action: "track",
            slot: ff
          })
        }, this.deliver = ff => {
          const tf = this.getView(),
            If = tf.orders[ff];
          If.Us && If.ready && !tf.delivering.includes(ff) && this.queue({
            action: "deliver",
            slot: ff
          })
        }, this.sell = (ff, tf) => {
          this.queueSale({
            item: ff,
            golden: tf
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Ct(((ff, tf) => {
          bf(function(ff, tf) {
            return "sell" !== ff.action ? {
              farmAction: ff.action,
              farmSlot: ff.slot,
              greenvilleFarmRequestId: tf
            } : ff.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: tf
            } : null === ff.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: tf
            } : {
              farmAction: ff.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ff.kind.item,
              greenvilleFarmRequestId: tf
            }
          }(ff, tf))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Fs(ff) {
        if ("open" === ff[0]) {
          const If = ff[7],
            bf = null === If ? null : this.commands.takeAnswer(If),
            ef = !this.getView().open;
          if (null !== If && ef) return;
          const Lf = this.board;
          if (this.board = ff, ef) this.onReopened();
          else if (null !== bf) {
            var tf;
            this.line = null !== (tf = function(ff, tf, If) {
              const bf = If[6] - tf[6];
              if (bf <= 0) return null;
              if ("deliver" === ff.action) return {
                kind: "delivered",
                nameKey: tf[1][ff.slot][1],
                gold: bf
              };
              const ef = hI(tf) - hI(If);
              return "sell" === ff.action && ef > 0 ? {
                kind: "sold",
                count: ef,
                gold: bf
              } : null
            }(bf, Lf, ff)) && void 0 !== tf ? tf : this.line
          }
          this.show(this.settleView())
        } else "close" === ff[0] ? this.close() : (this.tracker = null === ff[1] ? null : AI(ff[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = QI;
        const ff = this.toView(this.board).orders.find((ff => ff.Us && ff.ready));
        ff && (this.tab = "orders", this.selectedOrder = ff.slot)
      }
      queueSale(ff, tf) {
        const {
          sellLines: If,
          goldenLines: bf
        } = this.getView();
        [...If, ...bf].some((If => SI(If, tf) > 0 && (null === ff || VI(If, ff)))) && this.queue({
          action: "sell",
          kind: ff,
          all: tf
        })
      }
      toView(ff) {
        let [, tf, If, bf, ef, Lf] = ff;
        return {
          open: !0,
          orders: tf.map(AI),
          tracked: If,
          sellLines: bf,
          goldenLines: ef,
          level: Lf,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ff = this.toView(this.board);
        for (const tf of this.commands.getPending()) ff = RI(ff, tf);
        return {
          ...ff,
          selectedProduce: this.pickProduce(ff)
        }
      }
      settleView() {
        const ff = this.getBoardView();
        return this.commands.Ms() && (this.selectedProduce = ff.selectedProduce), ff
      }
      pickProduce(ff) {
        var tf, If;
        const bf = this.selectedProduce;
        if (bf && jI(ff, bf)) return bf;
        if (bf) return {
          item: bf.item,
          golden: !1
        };
        const [ef, Lf] = null !== (tf = null !== (If = ff.goldenLines[0]) && void 0 !== If ? If : ff.sellLines.find((ff => {
          let [, , tf] = ff;
          return tf > 0
        }))) && void 0 !== tf ? tf : ff.sellLines[0];
        return {
          item: ef,
          golden: null !== Lf
        }
      }
      queue(ff) {
        this.commands.push(ff), this.set(this.getBoardView())
      }
    }
    var xI = If(1782);

    function iI() {
      const ff = (0, ef.useRef)(null);
      return (0, xI.b)(ff), (0, Tf.jsx)("span", {
        ref: ff,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function MI(ff) {
      let {
        item: tf,
        golden: If
      } = ff;
      return (0, Tf.jsx)("span", {
        className: Xf()("GreenvilleFarmProduce", {
          Golden: If
        }),
        children: (0, Tf.jsx)(At, {
          item: tf
        })
      })
    }

    function WI(ff) {
      let {
        item: tf,
        goldenNameKey: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return null !== If ? (0, Tf.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: bf(If)
      }) : (0, Tf.jsx)(Yt, {
        item: tf
      })
    }
    const qI = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function gI(ff, tf) {
      return ff.Us ? ff.ready ? "Ready" : tf ? "Tracking" : "Accepted" : "New"
    }

    function pI(ff) {
      return ff.needs.some((ff => {
        let [, tf] = ff;
        return null !== tf
      }))
    }

    function FI(ff) {
      let {
        order: tf
      } = ff;
      const [If, bf] = tf.needs[0];
      return (0, Tf.jsx)(MI, {
        item: If,
        golden: null !== bf
      })
    }

    function HI(ff) {
      let {
        state: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsx)("span", {
        className: Xf()("GreenvilleBoardBadge GreenvilleFarmState", tf),
        children: If(qI[tf])
      })
    }

    function fb(ff) {
      let {
        needs: tf
      } = ff;
      return (0, Tf.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: tf.map((ff => {
          let [tf, If, bf, ef] = ff;
          const Lf = ef >= bf;
          return (0, Tf.jsxs)("span", {
            className: Xf()("GreenvilleFarmNeed", {
              Met: Lf,
              Golden: null !== If
            }),
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Tf.jsx)(MI, {
                item: tf,
                golden: null !== If
              })
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Tf.jsx)(WI, {
                item: tf,
                goldenNameKey: If
              })
            }), (0, Tf.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Lf && "\u2713 ", Math.min(ef, bf), "/", bf]
            })]
          }, `${tf}|${If}`)
        }))
      })
    }

    function tb(ff) {
      let {
        order: tf,
        inTile: If = !1
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Tf.jsx)(eI, {
          amount: tf.gold,
          inTile: If
        }), (0, Tf.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: bf("greenvilleGame:boardExpGain", {
            exp: tf.exp
          })
        })]
      })
    }

    function Ib(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = tf.orders[tf.selectedOrder], {
        slot: Lf,
        nameKey: nf,
        needs: Ef,
        Us: af,
        ready: df
      } = ef, sf = Lf === tf.tracked, Df = EI(Lf, af, If.accept), zf = Ef.reduce(((ff, tf) => {
        let [, , If, bf] = tf;
        return ff + Math.max(0, If - bf)
      }), 0);
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(FI, {
          order: ef
        }),
        name: bf(nf),
        badges: (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)(HI, {
            state: gI(ef, sf)
          }), pI(ef) && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: bf("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Tf.jsx)(fb, {
          needs: Ef
        }), (0, Tf.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:farmBoardReward")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(tb, {
                order: ef
              })
            })]
          })
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!af && (0, Tf.jsx)(kt.i, {
            onClick: Df,
            children: bf("greenvilleGame:farmOrderAccept")
          }), af && sf && (0, Tf.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Tf.jsx)(Ot.b, {
              name: "crosshairs"
            }), bf("greenvilleGame:farmOrderTracking")]
          }), af && !sf && (0, Tf.jsx)(kt.db, {
            onClick: () => {
              If.track(Lf)
            },
            children: bf("greenvilleGame:farmOrderTrack")
          }), af && (0, Tf.jsx)(kt.q, {
            disabled: !df,
            loading: tf.delivering.includes(Lf),
            onClick: () => {
              If.deliver(Lf)
            },
            children: bf("greenvilleGame:farmOrderDeliver")
          }), af && !df && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: bf("greenvilleGame:farmBoardMissing", {
              count: zf
            })
          })]
        })]
      })
    }

    function bb(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)(jt, {
          roomy: !0,
          children: tf.orders.map((ff => (0, Tf.jsxs)(Rt, {
            icon: (0, Tf.jsx)(FI, {
              order: ff
            }),
            name: bf(ff.nameKey),
            selected: ff.slot === tf.selectedOrder,
            className: Xf()("GreenvilleFarmBasket", {
              WantsGolden: pI(ff)
            }),
            onSelect: () => {
              If.selectOrder(ff.slot)
            },
            children: [(0, Tf.jsx)(HI, {
              state: gI(ff, ff.slot === tf.tracked)
            }), (0, Tf.jsx)(fb, {
              needs: ff.needs
            }), (0, Tf.jsx)(tb, {
              order: ff,
              inTile: !0
            })]
          }, ff.slot)))
        }), (0, Tf.jsx)(Ib, {
          view: tf,
          controller: If
        })]
      })
    }

    function eb(ff) {
      let {
        line: tf,
        selected: If,
        onSelect: bf
      } = ff;
      const [ef, Lf, nf, , Ef] = tf, af = null !== Lf;
      return (0, Tf.jsxs)(Rt, {
        icon: (0, Tf.jsx)(MI, {
          item: ef,
          golden: af
        }),
        name: (0, Tf.jsx)(WI, {
          item: ef,
          goldenNameKey: Lf
        }),
        selected: If,
        className: Xf()("GreenvilleFarmCrate", {
          Golden: af,
          Empty: 0 === nf
        }),
        onSelect: bf,
        children: [af && (0, Tf.jsx)(iI, {}), nf > 0 && (0, Tf.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", nf]
        }), (0, Tf.jsx)(eI, {
          amount: Ef,
          inTile: !0
        })]
      })
    }

    function Lb(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = [...tf.sellLines, ...tf.goldenLines], Lf = ef.some((ff => SI(ff, !1) > 0)), nf = ef.some((ff => SI(ff, !0) > 0));
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Tf.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: bf("greenvilleGame:farmBoardPrices")
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Tf.jsx)(kt.i, {
            disabled: !Lf,
            onClick: If.sellSpare,
            children: bf("greenvilleGame:farmStallSellSurplus")
          }), (0, Tf.jsx)(kt.V, {
            disabled: !nf,
            onClick: If.sellAll,
            children: bf("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function nb(ff) {
      let {
        line: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), [ef, Lf, nf, Ef, af] = tf, df = null !== Lf, sf = SI(tf, !1);
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(MI, {
          item: ef,
          golden: df
        }),
        name: (0, Tf.jsx)(WI, {
          item: ef,
          goldenNameKey: Lf
        }),
        badges: df && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: bf("greenvilleGame:farmBoardGolden")
        }),
        children: [df && (0, Tf.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: bf("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Tf.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:boardYouHave")
            }), (0, Tf.jsx)("dd", {
              children: nf
            })]
          }), Ef > 0 && (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:farmBoardKept")
            }), (0, Tf.jsx)("dd", {
              children: Ef
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:farmBoardSpare")
            }), (0, Tf.jsx)("dd", {
              children: sf
            })]
          }), (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: bf("greenvilleGame:farmBoardPriceEach")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(eI, {
                amount: af
              })
            })]
          })]
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [sf > 0 && (0, Tf.jsx)(kt.q, {
            onClick: () => {
              If.sell(ef, df)
            },
            children: bf("greenvilleGame:farmBoardSell", {
              count: sf
            })
          }), 0 === nf && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: bf("greenvilleGame:farmStallNothing")
          }), nf > 0 && 0 === sf && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: bf("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Eb(ff) {
      let {
        view: tf,
        produce: If,
        controller: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), Lf = ff => {
        const [tf, ef] = ff;
        return (0, Tf.jsx)(eb, {
          line: ff,
          selected: VI(ff, If),
          onSelect: () => {
            bf.selectProduce({
              item: tf,
              golden: null !== ef
            })
          }
        }, `${tf}|${null!==ef}`)
      };
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsxs)(jt, {
          children: [(0, Tf.jsx)(Lb, {
            view: tf,
            controller: bf
          }), tf.goldenLines.length > 0 && (0, Tf.jsxs)(Tf.Fragment, {
            children: [(0, Tf.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: ef("greenvilleGame:farmBoardGoldenCrops")
            }), tf.goldenLines.map(Lf), (0, Tf.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), tf.sellLines.map(Lf)]
        }), (0, Tf.jsx)(nb, {
          line: jI(tf, If),
          controller: bf
        })]
      })
    }

    function ab(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Uf.f)(vI, tf.getView()),
        {
          t: bf
        } = (0, jf.B)(),
        ef = function(ff) {
          const {
            t: tf
          } = (0, jf.B)();
          return "delivered" === ff.kind ? tf("greenvilleGame:tillieDelivered", {
            order: tf(ff.nameKey),
            gold: ff.gold
          }) : "sold" === ff.kind ? tf("greenvilleGame:tillieSold", {
            count: ff.count,
            gold: ff.gold
          }) : tf("greenvilleGame:tillieGreet")
        }(If.line),
        Lf = If.selectedProduce;
      if (null === Lf) return null;
      const nf = function(ff) {
        return ff.orders.filter((ff => ff.Us && ff.ready)).length
      }(If);
      return (0, Tf.jsxs)(St, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Tf.jsx)(nI, {
          children: (0, Tf.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: bf("greenvilleGame:farmBoardLevel", {
              level: If.level
            })
          })
        }),
        tabs: (0, Tf.jsx)(Vt, {
          tabs: [{
            id: "orders",
            label: bf("greenvilleGame:farmBoardOrdersTab"),
            badge: nf > 0 && (0, Tf.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: bf("greenvilleGame:farmBoardReadyCount", {
                count: nf
              })
            })
          }, {
            id: "stall",
            label: bf("greenvilleGame:farmBoardStallTab")
          }],
          selected: If.tab,
          onSelect: tf.selectTab
        }),
        status: {
          speaker: bf("greenvilleGame:farmTillieName"),
          line: ef
        },
        children: ["orders" === If.tab && (0, Tf.jsx)(bb, {
          view: If,
          controller: tf
        }), "stall" === If.tab && (0, Tf.jsx)(Eb, {
          view: If,
          produce: Lf,
          controller: tf
        })]
      })
    }
    var db = If(64277);

    function cb(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(NI, null);
      const {
        t: If
      } = (0, jf.B)(), bf = tf.getTracker();
      return null === bf ? null : (0, Tf.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Tf.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: If(bf.nameKey)
        }), (0, Tf.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: bf.needs.map((ff => {
            let [tf, bf, ef, Lf] = ff;
            return (0, Tf.jsxs)("li", {
              className: Xf()("GreenvilleTrackerRow", {
                Done: Lf >= ef,
                Golden: null !== bf
              }),
              children: [(0, Tf.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Tf.jsx)(Cf.c, {
                  itemName: tf,
                  amount: 0
                })
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === bf ? (0, db.e)(If, tf) : If(bf)
              }), (0, Tf.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Lf, ef), "/", ef]
              })]
            }, `${tf}|${bf}`)
          }))
        }), bf.ready && (0, Tf.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: If("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const sb = "greenvillePlaceView",
      Db = "greenvilleMoodView";
    class zb {
      constructor(ff, tf) {
        this.publishPlace = ff, this.publishMood = tf, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Fs(ff) {
        const tf = performance.now();
        switch (ff[0]) {
          case "hudMood": {
            const [, If, bf, ef, Lf, nf, Ef] = ff;
            return this.mood = {
              energy: If,
              earningsPercent: bf,
              breakEvenEnergy: ef,
              restedEndsAt: Lf > 0 ? tf + Lf : 0,
              adBoosted: nf,
              luckPercent: Ef
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [tf, If, bf] = ff;
            this.place = {
              kind: tf,
              place: If,
              levels: bf
            };
            break
          }
          case "hudJob": {
            const [tf, If, bf, ef, Lf, nf, Ef, af, df] = ff;
            this.place = {
              kind: tf,
              place: If,
              job: bf,
              level: ef,
              expInto: Lf,
              expNeeded: nf,
              status: null === Ef ? null : ub(Ef),
              next: null === af ? null : {
                item: af[0],
                nameKey: af[1],
                level: af[2]
              },
              stats: df.map((ff => {
                let [tf, If, bf, ef] = ff;
                return {
                  stat: tf,
                  value: If,
                  max: bf,
                  boosted: ef
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [If, bf, ef, Lf, nf, Ef, af, df, sf] = ff;
            this.place = {
              kind: If,
              houseName: bf,
              ownerName: ef,
              isOwner: Lf,
              visitorsAllowed: nf,
              pvp: Ef,
              parkour: af,
              runStartedAt: df < 0 ? null : this.getRunStart(tf - df),
              bestTimes: sf.map((ff => {
                let [tf, If] = ff;
                return {
                  playerName: tf,
                  seconds: If
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [tf, If, bf] = ff;
            this.place = {
              kind: tf,
              eliminations: If,
              wins: bf
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ff) {
        var tf;
        const If = "hudHome" === (null === (tf = this.place) || void 0 === tf ? void 0 : tf.kind) ? this.place.runStartedAt : null;
        return null !== If && Math.abs(If - ff) < 500 ? If : ff
      }
    }

    function ub(ff) {
      switch (ff[0]) {
        case "hudTier":
          return {
            kind: ff[0], tierKey: ff[1], locked: ff[2]
          };
        case "hudBay":
          return {
            kind: ff[0], materialKey: ff[1], objectKey: ff[2], percent: ff[3]
          };
        case "hudBayEmpty":
          return {
            kind: ff[0]
          };
        case "hudFarmTier":
          return {
            kind: ff[0], goldenPercent: ff[1]
          }
      }
    }
    var Xb = If(5711),
      ob = If(1297),
      Cb = If(1153),
      wb = If(40070),
      Ub = If(1440),
      Jb = If(876);
    const rb = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Tb = Jb.d.Gs,
      Ob = 1e3 * Tb,
      kb = Tb,
      Kb = kb + 2 * Tb,
      lb = 4 * Kb + kb;

    function Bb(ff, tf, If) {
      return tf >= ff.x0 && tf <= ff.x1 && If >= ff.z0 && If <= ff.z1
    }
    const Qb = rb.e,
      Yb = Object.fromEntries(Object.entries(rb.c).map((ff => {
        let [tf, {
          name: If
        }] = ff;
        return [tf, If]
      })));

    function Ab(ff, tf) {
      return [Ob + kb + ff * Kb, Ob + kb + tf * Kb]
    }

    function Sb() {
      const ff = [];
      Qb.forEach(((tf, If) => {
        tf.forEach(((tf, bf) => {
          if ("residential" !== tf.kind) return;
          const [ef, Lf] = Ab(bf, If);
          for (const [If, nf, Ef] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ff.push({
            chunk: [ef / Tb + If, 0, Lf / Tb + nf],
            facing: Ef,
            neighbourhood: tf.name
          })
        }))
      }));
      const tf = Ob + lb / 2,
        If = ff => {
          let {
            chunk: If
          } = ff;
          return Math.hypot(If[0] * Tb + Tb / 2 - tf, If[2] * Tb + Tb / 2 - tf)
        };
      return ff.sort(((ff, tf) => If(ff) - If(tf)))
    }
    const Vb = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      jb = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Rb(ff, tf) {
      switch (tf) {
        case "quarry":
          return Yb.quarry;
        case "demolitionYard":
          return Yb.industry;
        case "marketStreet":
          return Yb.market;
        case "farm":
          return Yb.farm;
        case "lumberMill":
          return Yb.lumberMill;
        case "supermarket":
          return ff("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ff(`greenvilleGame:${tf}`)
      }
    }

    function Pb(ff) {
      let {
        controller: tf,
        children: If
      } = ff;
      (0, Uf.f)(sb, null);
      const [bf, Lf] = (0, ef.useState)(null), [nf, Ef] = (0, ef.useState)(null);
      (0, Xb.p)(nf, ".RightElements"),
      function(ff) {
        const tf = (0, wb.g)(of.q),
          If = (0, Cb.k)(ob.l);
        (0, ef.useLayoutEffect)((() => {
          if (!ff || null === tf || !If) return;
          const bf = new ResizeObserver((() => {
            ff.style.setProperty("--greenville-top-bar-below", `${Math.ceil(tf-ff.getBoundingClientRect().top)}px`)
          }));
          return bf.observe(ff, {
            box: "border-box"
          }), () => {
            bf.disconnect(), ff.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ff, tf, If])
      }(bf);
      const af = tf.getPlace(),
        df = "hudTown" === (null === af || void 0 === af ? void 0 : af.kind) ? af : null;
      return (0, Tf.jsx)(of.i, {
        placement: "topRight",
        children: (0, Tf.jsx)("div", {
          ref: Lf,
          className: "GreenvilleHudColumn",
          children: (0, Tf.jsxs)("div", {
            ref: Ef,
            className: "GreenvilleHudColumnStack",
            children: [If, df && (0, Tf.jsx)(mb, {
              levels: df.levels
            }), "hudJob" === (null === af || void 0 === af ? void 0 : af.kind) && (0, Tf.jsx)(hb, {
              job: af
            }), "hudHome" === (null === af || void 0 === af ? void 0 : af.kind) && af.bestTimes.length > 0 && (0, Tf.jsx)(vb, {
              home: af
            }), "hudSpleef" === (null === af || void 0 === af ? void 0 : af.kind) && (0, Tf.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, Tf.jsx)(yb, {
                rows: [
                  ["greenvilleGame:spleefEliminations", af.eliminations],
                  ["greenvilleGame:spleefWins", af.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function yb(ff) {
      let {
        rows: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: tf.map((ff => {
          let [tf, bf] = ff;
          return (0, Tf.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: If(tf)
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, It.f)(bf)
            })]
          }, tf)
        }))
      })
    }

    function mb(ff) {
      let {
        levels: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Tf.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: If("greenvilleGame:jobs")
        }), (0, Tf.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: bf.map(((ff, bf) => {
            const ef = tf[bf],
              Lf = If(`greenvilleGame:${ff}`);
            return (0, Tf.jsxs)("li", {
              className: Xf()("GreenvilleJobsStripJob", {
                Max: ef >= 50
              }),
              "aria-label": If("greenvilleGame:jobLevel", {
                job: Lf,
                level: ef
              }),
              children: [(0, Tf.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Tf.jsx)(Cf.c, {
                  itemName: Vb[ff],
                  amount: 0
                })
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: Lf
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: If("greenvilleGame:levelShort", {
                  level: ef
                })
              })]
            }, ff)
          }))
        })]
      })
    }

    function hb(ff) {
      let {
        job: {
          stats: tf,
          next: If
        }
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [tf.length > 0 && (0, Tf.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, Tf.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: tf.map((ff => {
              let {
                stat: tf,
                value: If,
                max: ef,
                boosted: Lf
              } = ff;
              return (0, Tf.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Tf.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: bf(jb[tf])
                }), (0, Tf.jsxs)("span", {
                  className: Xf()("GreenvilleTrackerValue", {
                    Boosted: Lf
                  }),
                  children: [(0, It.f)(If), null !== ef && `/${(0,It.f)(ef)}`]
                })]
              }, tf)
            }))
          })
        }), null !== If && (0, Tf.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: bf("greenvilleGame:nextUnlock")
          }), (0, Tf.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Tf.jsx)(Cf.c, {
                itemName: If.item,
                amount: 0
              })
            }), (0, Tf.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Tf.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: bf(If.nameKey)
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: bf("greenvilleGame:unlockAtLevel", {
                  level: If.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function vb(ff) {
      let {
        home: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, jf.B)(), ef = (0, bI.i)("hiddenPlayerNames");
      return (0, Tf.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, Tf.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Tf.jsx)(Ot.b, {
            name: "trophy"
          }), If("greenvilleGame:parkourBestTimes")]
        }), (0, Tf.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: tf.bestTimes.slice(0, 3).map(((ff, tf) => {
            let {
              playerName: Lf,
              seconds: nf
            } = ff;
            return (0, Tf.jsxs)("li", {
              className: Xf()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === tf
              }),
              children: [(0, Tf.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: tf + 1
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Ub.f)(Lf, ef)
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: If("greenvilleGame:parkourTime", {
                  seconds: nf.toLocaleString(bf.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${tf}|${Lf}`)
          }))
        })]
      })
    }
    const Nb = "greenvilleLevelUpsView";
    class Gb {
      constructor(ff) {
        this.publishReveals = ff, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ff => {
          var tf, If;
          this.dispose(), this.heldAfterToken = null !== (tf = null === (If = this.reveals[0]) || void 0 === If ? void 0 : If.token) && void 0 !== tf ? tf : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ff)
        }, this.celebrate = (ff, tf) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ff,
            gold: tf,
            token: ++this.token
          }])
        }, this.revealed = ff => {
          this.setReveals(this.reveals.filter((tf => tf.token !== ff)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ff => ff.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Fs(ff) {
        const [tf, If, bf] = ff;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: tf,
          level: If,
          unlocks: bf.map((ff => {
            let [tf, If, bf] = ff;
            return {
              item: tf,
              nameKey: If,
              level: bf
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ff) {
        this.reveals = ff, this.publishReveals(this.getReveals())
      }
    }
    const Zb = [{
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
      xb = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      ib = Array.from({
        length: 16
      }, ((ff, tf) => ({
        "--angle": 360 * tf / 16 + tf % 3 * 7 + "deg",
        "--distance": 5 + tf % 4 * 1.2 + "rem",
        "--delay": tf % 5 * 30 + "ms"
      })));

    function Mb(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(Nb, null);
      const If = tf.getReveals();
      return 0 === If.length ? null : (0, Af.createPortal)((0, Tf.jsx)(Wb, {
        reveal: If[0],
        onDone: tf.revealed
      }, If[0].token), document.body)
    }

    function Wb(ff) {
      let {
        reveal: tf,
        onDone: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), Lf = (0, ef.useRef)(null), nf = "levelUp" === tf.kind ? tf.unlocks : [], Ef = 0 === nf.length ? 2600 : 4200;
      return (0, ef.useLayoutEffect)((() => {
        const ff = document.querySelector(".GreenvilleTopBar");
        ff && Lf.current.style.setProperty("--top-bar-bottom", `${ff.getBoundingClientRect().bottom}px`)
      }), []), (0, ef.useEffect)((() => {
        const ff = Lf.current.animate(Zb, {
          duration: Ef,
          fill: "both"
        });
        return ff.onfinish = () => {
          If(tf.token)
        }, () => {
          ff.onfinish = null, ff.cancel()
        }
      }), [tf, Ef, If]), (0, Tf.jsxs)("div", {
        ref: Lf,
        className: Xf()("GreenvilleLevelUpReveal", {
          Plain: 0 === nf.length
        }),
        style: {
          "--reveal-ms": `${Ef}ms`,
          "--unlock-count": nf.length
        },
        role: "status",
        children: [nf.length > 0 && (0, Tf.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Tf.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Tf.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Tf.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Tf.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: ib.map(((ff, tf) => (0, Tf.jsx)("span", {
                style: ff
              }, tf)))
            }), (0, Tf.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: nf.map((ff => (0, Tf.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Tf.jsx)(Cf.c, {
                  itemName: ff.item,
                  amount: 0
                })
              }, `${ff.level}|${ff.nameKey}`)))
            })]
          })
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === tf.kind && (0, Tf.jsx)(qb, {
            levelUp: tf
          }), "celebration" === tf.kind && (0, Tf.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: bf(xb[tf.celebration], {
              gold: (0, It.f)(tf.gold)
            })
          })]
        })]
      })
    }

    function qb(ff) {
      let {
        levelUp: {
          job: tf,
          level: If,
          unlocks: bf
        }
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), Lf = ef(`greenvilleGame:${tf}`);
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [bf.length > 0 && (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ef("greenvilleGame:levelUpUnlockHeading", {
              job: Lf,
              level: 1 === bf.length ? bf[0].level : If
            })
          }), (0, Tf.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: bf.map((ff => (0, Tf.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: ef(ff.nameKey)
            }, `${ff.level}|${ff.nameKey}`)))
          })]
        }), 0 === bf.length && (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: ef("greenvilleGame:levelUpHeading")
          }), (0, Tf.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: ef("greenvilleGame:jobLevel", {
              job: Lf,
              level: If
            })
          })]
        })]
      })
    }
    const gb = "greenvilleMarketView";

    function pb(ff) {
      return ff.map((ff => {
        let [tf, If, bf, ef, Lf, nf] = ff;
        return {
          key: `${tf}|${If}|${bf}|${ef}|${Lf}`,
          icon: tf,
          target: [If, bf, ef],
          item: Lf,
          label: nf
        }
      }))
    }

    function Fb(ff, tf) {
      return tf > 0 ? ff + tf : 0
    }
    class Hb {
      constructor(ff) {
        this.Os = ff, this.view = null
      }
      getView() {
        return this.view
      }
      Fs(ff) {
        const tf = performance.now();
        switch (ff[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [If, bf, ef, Lf, nf, Ef] = ff;
            this.view = {
              job: {
                kind: If,
                goods: bf,
                shelves: Lf,
                speedyEndsAt: Fb(tf, nf),
                onTimeEndsAt: Fb(tf, Ef)
              },
              waypoints: pb(ef)
            };
            break
          }
          case "marketStock": {
            const [If, bf, ef, Lf, nf] = ff;
            this.view = {
              job: {
                kind: If,
                goods: bf,
                shelves: [],
                speedyEndsAt: Fb(tf, Lf),
                onTimeEndsAt: Fb(tf, nf)
              },
              waypoints: pb(ef)
            };
            break
          }
          case "marketDeliver": {
            const [If, bf, ef, Lf, nf, Ef] = ff;
            this.view = {
              job: {
                kind: If,
                parcelsLeft: bf,
                delivered: ef,
                gold: Lf,
                endsAt: tf + Ef
              },
              waypoints: pb(nf)
            };
            break
          }
        }
        this.Os(this.view)
      }
    }
    var fe = If(40519);
    const te = [{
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

    function Ie(ff) {
      var tf;
      let {
        controller: If
      } = ff;
      (0, Uf.f)(gb, null);
      const bf = null === (tf = If.getView()) || void 0 === tf ? void 0 : tf.job;
      return "marketDeliver" !== (null === bf || void 0 === bf ? void 0 : bf.kind) ? null : (0, Tf.jsx)(of.i, {
        placement: "topCentre",
        children: (0, Tf.jsx)(be, {
          endsAt: bf.endsAt,
          delivered: bf.delivered
        })
      })
    }

    function be(ff) {
      let {
        endsAt: tf,
        delivered: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), Lf = (0, fe.f)(tf), nf = (0, ef.useRef)(null), Ef = (0, ef.useRef)(null), af = (0, ef.useRef)({
        endsAt: tf,
        delivered: If
      }), [df, Df] = (0, ef.useState)(null);
      return (0, ef.useLayoutEffect)((() => {
        const ff = If > af.current.delivered ? Math.round((tf - af.current.endsAt) / 1e3) : 0;
        var bf;
        (af.current = {
          endsAt: tf,
          delivered: If
        }, ff <= 0) || (Df((tf => {
          var If;
          return {
            seconds: ff,
            token: (null !== (If = null === tf || void 0 === tf ? void 0 : tf.token) && void 0 !== If ? If : 0) + 1
          }
        })), (0, sf.d)() || (null === (bf = Ef.current) || void 0 === bf || bf.cancel(), Ef.current = nf.current.animate(te, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [tf, If]), (0, ef.useEffect)((() => () => {
        var ff;
        null === (ff = Ef.current) || void 0 === ff || ff.cancel()
      }), []), (0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleMarketCountdown Market", {
          Urgent: Lf < 10
        }),
        role: "timer",
        children: [(0, Tf.jsx)("div", {
          ref: nf,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, fe.b)(Lf)
        }), null !== df && (0, Tf.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Df(null)
          },
          children: bf("greenvilleGame:marketCountdownAdded", {
            seconds: df.seconds
          })
        }, df.token)]
      })
    }

    function ee(ff) {
      var tf;
      let {
        controller: If
      } = ff;
      (0, Uf.f)(gb, null);
      const bf = null === (tf = If.getView()) || void 0 === tf ? void 0 : tf.job;
      return bf ? (0, Tf.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === bf.kind && (0, Tf.jsx)(Ee, {
          shift: bf
        }), "marketDeliver" !== bf.kind && (0, Tf.jsx)(Le, {
          task: bf
        })]
      }) : null
    }

    function Le(ff) {
      let {
        task: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)(), bf = "marketPick" === tf.kind && tf.goods.every((ff => {
        let [, tf] = ff;
        return 0 === tf
      }));
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: If("marketPick" === tf.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Tf.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tf.goods.map((ff => {
            let [tf, bf, ef] = ff;
            return (0, Tf.jsxs)("li", {
              className: Xf()("GreenvilleTrackerRow", {
                Done: 0 === bf
              }),
              children: [(0, Tf.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Tf.jsx)(Cf.c, {
                  itemName: tf,
                  amount: 0
                })
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, db.e)(If, tf)
              }), (0, Tf.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [ef - bf, "/", ef]
              })]
            }, tf)
          }))
        }), bf && (0, Tf.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: If("greenvilleGame:marketPanelReturn")
        }), (0, Tf.jsx)(ne, {
          speedyEndsAt: tf.speedyEndsAt,
          onTimeEndsAt: tf.onTimeEndsAt
        })]
      })
    }

    function ne(ff) {
      let {
        speedyEndsAt: tf,
        onTimeEndsAt: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), ef = (0, fe.f)(tf), Lf = (0, fe.f)(If);
      return ef > 0 ? (0, Tf.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: bf("greenvilleGame:marketPanelSpeedy", {
          seconds: ef
        })
      }) : Lf > 0 ? (0, Tf.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: bf("greenvilleGame:marketPanelOnTime", {
          seconds: Lf
        })
      }) : null
    }

    function Ee(ff) {
      let {
        shift: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: If("greenvilleGame:marketPanelDeliveries")
        }), (0, Tf.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Tf.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: If("greenvilleGame:marketPanelParcels")
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: tf.parcelsLeft
            })]
          }), (0, Tf.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: If("greenvilleGame:marketPanelDelivered")
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: tf.delivered
            })]
          }), (0, Tf.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: If("greenvilleGame:marketPanelEarned")
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Tf.jsx)(Cf.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, It.f)(tf.gold)
            })]
          })]
        }), 0 === tf.parcelsLeft && (0, Tf.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: If("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var ae = If(64107);
    const de = [1, .8, .2],
      ce = .02,
      se = [];
    class De {
      constructor(ff, tf) {
        this.api = ff, this.market = tf, this.shelves = se, this.goods = new Map
      }
      frame() {
        var ff;
        const tf = null === (ff = this.market.getView()) || void 0 === ff ? void 0 : ff.job,
          If = "marketPick" === (null === tf || void 0 === tf ? void 0 : tf.kind) ? tf.shelves : se;
        if (If !== this.shelves) {
          this.shelves = If;
          for (const [ff, tf] of this.goods) {
            If.some((tf => {
              let [If] = tf;
              return If === ff
            })) || (this.disposeMeshes(tf), this.goods.delete(ff))
          }
          for (const [ff, tf] of If) this.goods.has(ff) || this.goods.set(ff, [this.buildMesh(tf, !1), this.buildMesh(tf, !0)])
        }
      }
      dispose() {
        for (const ff of this.goods.values()) this.disposeMeshes(ff);
        this.goods.clear(), this.shelves = se
      }
      buildMesh(ff, tf) {
        const If = [ff[0], ff[1], ff[2]],
          bf = [],
          ef = [];
        for (let Lf = 0; Lf < ff.length; Lf += 6) {
          const nf = [ff[Lf] - If[0] - ce, ff[Lf + 1] - If[1] - ce, ff[Lf + 2] - If[2] - ce],
            Ef = [ff[Lf + 3] - If[0] + ce, ff[Lf + 4] - If[1] + ce, ff[Lf + 5] - If[2] + ce],
            af = [Ef[0] - nf[0], Ef[1] - nf[1], Ef[2] - nf[2]],
            df = [(nf[0] + Ef[0]) / 2, (nf[1] + Ef[1]) / 2, (nf[2] + Ef[2]) / 2];
          tf ? (0, ae.b)(bf, ef, df, af, .06) : (0, ae.i)(bf, ef, df, af)
        }
        return this.api.createGameMesh({
          positions: bf,
          indices: ef
        }, {
          rgb: de,
          alpha: tf ? .85 : .14
        }, If)
      }
      disposeMeshes(ff) {
        for (const tf of ff) this.api.disposeGameMesh(tf)
      }
    }
    const ze = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      ue = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Xe(ff) {
      let {
        market: tf,
        markers: If
      } = ff;
      (0, Uf.f)(gb, null);
      const bf = tf.getView();
      if (null === bf || void 0 === bf || !bf.waypoints.length) return null;
      const {
        job: ef,
        waypoints: Lf
      } = bf, nf = "marketDeliver" === ef.kind ? [] : ef.goods;
      return (0, Tf.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: Lf.map((ff => {
          var tf, bf;
          return (0, Tf.jsx)(oe, {
            waypoint: ff,
            left: null !== (tf = null === (bf = nf.find((tf => {
              let [If] = tf;
              return If === ff.item
            }))) || void 0 === bf ? void 0 : bf[1]) && void 0 !== tf ? tf : null,
            bind: If.waypoints.bindMarker(ff.key)
          }, ff.key)
        }))
      })
    }

    function oe(ff) {
      let {
        waypoint: {
          icon: tf,
          item: If,
          label: bf
        },
        left: ef,
        bind: Lf
      } = ff;
      return (0, Tf.jsxs)(Ce, {
        bind: Lf,
        look: ue[tf],
        label: bf,
        children: [null !== If && (0, Tf.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Tf.jsx)(Cf.c, {
            itemName: If,
            amount: 0
          })
        }), null !== ef && (0, Tf.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", ef]
        }), null === If && (0, Tf.jsx)(Ot.b, {
          name: ze[tf]
        })]
      })
    }

    function Ce(ff) {
      let {
        bind: tf,
        look: If,
        label: bf,
        extra: ef,
        children: Lf
      } = ff;
      return (0, Tf.jsxs)("div", {
        ref: tf,
        className: Xf()("GreenvilleMarketWaypoint", {
          House: "house" === If,
          Shelf: "shelf" === If
        }),
        children: ["house" === If && (0, Tf.jsx)(we, {}), (0, Tf.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Lf
        }), ef, (0, Tf.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== bf && (0, Tf.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: bf
          }), (0, Tf.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function we() {
      const ff = (0, ef.useRef)(null);
      return (0, xI.b)(ff), (0, Tf.jsx)("span", {
        ref: ff,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Ue = {
      labels: "GreenvilleMarketWaypointLabels",
      UD: "GreenvilleMarketWaypointDistance"
    };
    class Je {
      constructor(ff) {
        this.market = ff, this.waypoints = new df.e(Ue, "greenvilleGame:marketDistance")
      }
      frame(ff, tf) {
        this.waypoints.setRender(ff);
        const If = this.market.getView();
        if (If && this.waypoints.hasMarkers())
          for (const {
              key: bf,
              icon: ef,
              target: Lf
            }
            of If.waypoints) {
            const [ff, nf, Ef] = Lf;
            if (this.waypoints.update(bf, ff, nf + 1, Ef, tf), "marketShelf" === ef && "marketPick" === If.job.kind) {
              const If = null !== tf && Math.hypot(ff - tf[0], Ef - tf[2]) < 6;
              this.waypoints.toggleClass(bf, "Near", If)
            }
          }
      }
    }
    const re = "greenvilleMapView",
      Te = {
        open: !1
      };
    class Oe extends Ut {
      constructor(ff, tf, If) {
        super(Te, ff, tf), this.nav = If, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ff) {
        super.set(ff), this.nav.setFullMapOpen(ff.open)
      }
    }
    var ke = If(64547),
      Ke = If(64562);
    const le = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Be(ff, tf) {
      return tf.map(((tf, If) => {
        const bf = tf.lastIndexOf(" "),
          ef = tf.slice(bf + 1);
        let Lf = le[ef];
        return void 0 === Lf && (console.warn(`Greenville street "${tf}" has no suffix abbreviation`), Lf = ef), {
          axis: ff,
          line: If,
          name: tf,
          shortName: tf.slice(0, bf),
          suffix: Lf
        }
      }))
    }
    const Qe = {
        eastWest: Be("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Be("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Ye = {
        kind: "outside"
      };

    function Ae(ff, tf, If) {
      return 100 * (ff + 1) + tf + (If ? 1 : 0)
    }

    function Se(ff, tf, If, bf) {
      return {
        x0: Ob + ff,
        z0: Ob + tf,
        x1: Ob + ff + If - 1,
        z1: Ob + tf + bf - 1
      }
    }
    let Ve = null;

    function je(ff, tf, If, bf) {
      if (bf && "outside" !== bf.kind) {
        const {
          box: If
        } = bf;
        if (!Bb(If, ff, tf) && Bb({
            x0: If.x0 - 2,
            z0: If.z0 - 2,
            x1: If.x1 + 2,
            z1: If.z1 + 2
          }, ff, tf)) return bf
      }
      return function(ff, tf, If) {
        const {
          eastWest: bf,
          northSouth: ef
        } = Qe;
        switch (ff.kind) {
          case "outside":
            return Ye;
          case "street": {
            const tf = ff.segment * Kb + kb,
              If = ff.line * Kb;
            return {
              kind: "street",
              box: "eastWest" === ff.axis ? Se(tf, If, Kb - kb, kb) : Se(If, tf, kb, Kb - kb),
              street: Qe[ff.axis][ff.line],
              block: 100 * (ff.segment + 1)
            }
          }
          case "junction": {
            const Lf = Se(ff.column * Kb, ff.row * Kb, kb, kb),
              nf = [bf[ff.row], ef[ff.column]],
              Ef = "street" === (null === If || void 0 === If ? void 0 : If.kind) ? If.street : "junction" === (null === If || void 0 === If ? void 0 : If.kind) ? If.along : null,
              af = Ef && nf.includes(Ef) ? Ef : Math.abs(Math.sin(tf)) > Math.abs(Math.cos(tf)) ? nf[0] : nf[1];
            return {
              kind: "junction",
              box: Lf,
              along: af,
              cross: af === nf[0] ? nf[1] : nf[0]
            }
          }
          case "plot": {
            const tf = ff.column * Kb + kb + ff.dx * kb,
              If = ff.row * Kb + kb + ff.dz * kb,
              ef = 0 === ff.dz;
            return {
              kind: "plot",
              box: Se(tf, If, kb, kb),
              plotId: (Lf = (Ob + tf) / kb, nf = (Ob + If) / kb, Ve || (Ve = new Map(Sb().map(((ff, tf) => {
                let {
                  chunk: If
                } = ff;
                return [`${If[0]},${If[2]}`, tf + 1]
              })))), Ve.get(`${Lf},${nf}`)),
              number: Ae(ff.column, 0 === ff.dx ? 30 : 70, ef),
              street: bf[ef ? ff.row : ff.row + 1],
              neighbourhood: ff.neighbourhood
            }
          }
          case "tile": {
            const {
              column: tf,
              row: If,
              district: ef
            } = ff;
            return {
              kind: "tile",
              box: Se(tf * Kb + kb, If * Kb + kb, Kb - kb, Kb - kb),
              district: ef,
              number: Ae(tf, 50, !0),
              street: bf[If]
            }
          }
        }
        var Lf, nf
      }(function(ff, tf) {
        const If = ff - Ob,
          bf = tf - Ob;
        if (If < 0 || bf < 0 || If >= lb || bf >= lb) return {
          kind: "outside"
        };
        const ef = Math.floor(If / Kb),
          Lf = Math.floor(bf / Kb),
          nf = If - ef * Kb - kb,
          Ef = bf - Lf * Kb - kb;
        if (nf < 0 && Ef < 0) return {
          kind: "junction",
          column: ef,
          row: Lf
        };
        if (Ef < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Lf,
          segment: ef
        };
        if (nf < 0) return {
          kind: "street",
          axis: "northSouth",
          line: ef,
          segment: Lf
        };
        const af = Qb[Lf][ef];
        return "residential" === af.kind ? {
          kind: "plot",
          column: ef,
          row: Lf,
          dx: Math.floor(nf / kb),
          dz: Math.floor(Ef / kb),
          neighbourhood: af.name
        } : {
          kind: "tile",
          column: ef,
          row: Lf,
          district: af.district
        }
      }(ff, tf), If, bf)
    }

    function Re(ff) {
      switch (ff.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ff.along.name}|${ff.cross.name}`;
        case "plot":
        case "tile":
          return `${ff.kind}|${ff.number}|${ff.street.name}`;
        case "street":
          return `street|${ff.block}|${ff.street.name}`
      }
    }
    const Pe = Jb.d.Gs,
      ye = {
        origin: Ob,
        size: lb,
        HI: -2 * Pe,
        fb: 4 * Pe
      },
      me = new Set(["quarry", "industry"]);
    const he = {
        origin: 1562 * Pe,
        size: 13 * Pe,
        HI: 0,
        fb: 5 * Pe
      },
      ve = If.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Ne = If(64570),
      Ge = If(64553),
      Ze = If(41141),
      xe = If(41134),
      ie = If(912);
    const Me = Jb.d.Gs;
    class We {
      constructor(ff, tf, If) {
        this.api = ff, this.map = tf, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Me, Me), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Cz = !1, this.ids = new Uint16Array(Me * Me), this.tops = new Int32Array(Me * Me), this.edgeIds = new Uint16Array(Me), this.edgeTops = new Int32Array(Me), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ff => {
          this.cancelIdle = null;
          let tf = !1;
          const If = performance.now();
          let bf = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const ef of this.order) {
              if (!this.readVersions(ef)) continue;
              const Lf = !ff.didTimeout && ff.timeRemaining() < 2;
              if (!bf && (Lf || performance.now() - If > 6)) {
                tf = !0;
                break
              }
              bf = !1, this.versions.set(this.current, ef * this.layers), this.paint(ef % this.columns, Math.floor(ef / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(tf ? 0 : 500)
        };
        const {
          origin: bf,
          size: ef,
          HI: Lf,
          fb: nf
        } = tf.area;
        this.columns = ef / Me, this.lowestLayer = Lf / Me, this.layers = (nf - Lf) / Me, this.plots = new Set(If.map((ff => {
          let {
            chunkX: tf,
            chunkZ: If
          } = ff;
          return If * this.columns + tf
        }))), this.heights = new Int32Array(ef * ef).fill(Ze.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = ef, this.canvas.height = ef, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== If.length ? (this.focusOn(bf + ef / 2, bf + ef / 2), Promise.all([(0, xe.d)(), this.drawBakedMap()]).then((ff => {
          let [tf] = ff;
          this.colours = {
            lookup: tf,
            drawn: tf.getDrawnIds()
          }
        }), (ff => {
          console.error("Greenville map: block colours failed to load", ff)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ff) {
        this.host = ff, null === ff || void 0 === ff || ff.replaceChildren(this.canvas)
      }
      focusOn(ff, tf) {
        const {
          columns: If
        } = this, {
          origin: bf
        } = this.map.area, ef = Math.min(If - 1, Math.max(0, Math.floor((ff - bf) / Me))), Lf = Math.min(If - 1, Math.max(0, Math.floor((tf - bf) / Me)));
        ef === this.focus.column && Lf === this.focus.row || (this.focus = {
          column: ef,
          row: Lf
        }, this.order = [...this.plots].sort(((ff, tf) => Math.hypot(ff % If - ef, Math.floor(ff / If) - Lf) - Math.hypot(tf % If - ef, Math.floor(tf / If) - Lf))))
      }
      forget(ff, tf) {
        const If = tf * this.columns + ff;
        this.stale[If] = 1, this.versions.fill(NaN, If * this.layers, (If + 1) * this.layers)
      }
      dispose() {
        var ff, tf;
        null !== this.timer && clearTimeout(this.timer), null === (ff = this.cancelIdle) || void 0 === ff || ff.call(this), this.host = null, this.Cz = !0, null === (tf = this.baked) || void 0 === tf || tf.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ff = await fetch(this.map.imageUrl);
          if (!ff.ok) throw new Error(`HTTP ${ff.status}`);
          const tf = await createImageBitmap(await ff.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Cz) return void tf.close();
          this.baked = tf, this.context.drawImage(tf, 0, 0)
        } catch (ff) {
          console.error("Greenville map: the baked map failed to load", ff)
        }
      }
      schedule(ff) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ie.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), ff)
      }
      readVersions(ff) {
        const {
          origin: tf
        } = this.map.area, If = tf / Me + ff % this.columns, bf = tf / Me + Math.floor(ff / this.columns);
        let ef = !1;
        for (let nf = 0; nf < this.layers; nf++) {
          var Lf;
          const tf = null !== (Lf = this.api.getChunkVersion(If, this.lowestLayer + nf, bf)) && void 0 !== Lf ? Lf : 0;
          this.current[nf] = tf, ef ||= tf !== this.versions[ff * this.layers + nf]
        }
        return ef
      }
      repaintIfPainted(ff, tf) {
        const If = tf * this.columns + ff;
        ff < this.columns && tf < this.columns && 1 === this.painted[If] && this.versions.fill(NaN, If * this.layers, (If + 1) * this.layers)
      }
      storeHeights(ff, tf) {
        const {
          size: If
        } = this.map.area;
        let bf = !1,
          ef = !1;
        for (let Lf = 0; Lf < this.ids.length; Lf++) {
          const nf = Lf % Me,
            Ef = Math.floor(Lf / Me),
            af = (tf * Me + Ef) * If + ff * Me + nf,
            df = 0 === this.ids[Lf] ? Ze.f : this.tops[Lf];
          this.heights[af] !== df && (bf ||= nf === Me - 1, ef ||= Ef === Me - 1, this.heights[af] = df)
        }
        bf && this.repaintIfPainted(ff + 1, tf), ef && this.repaintIfPainted(ff, tf + 1)
      }
      readEdgeHeights(ff, tf, If, bf, ef) {
        const {
          origin: Lf,
          size: nf,
          HI: Ef,
          fb: af
        } = this.map.area;
        this.api.readColumnTops(ff, tf, If, bf, Ef, af, ef, this.edgeIds, this.edgeTops);
        const df = If - ff;
        for (let sf = 0; sf < Me; sf++) {
          const If = (tf - Lf + Math.floor(sf / df)) * nf + ff - Lf + sf % df;
          this.heights[If] = 0 === this.edgeIds[sf] ? Ze.f : this.edgeTops[sf]
        }
      }
      paint(ff, tf, If, bf) {
        const {
          origin: ef,
          size: Lf,
          HI: nf,
          fb: Ef
        } = this.map.area, af = tf * this.columns + ff, df = 1 === this.stale[af];
        this.stale[af] = 0;
        const sf = ef + ff * Me,
          Df = ef + tf * Me,
          zf = Lf - (ff + 1) * Me,
          {
            ids: uf,
            tops: Xf,
            heights: of
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(df && (this.context.clearRect(zf, tf * Me, Me, Me), this.baked && this.context.drawImage(this.baked, zf, tf * Me, Me, Me, zf, tf * Me, Me, Me), uf.fill(0), this.storeHeights(ff, tf)));
        this.painted[af] = 1, this.api.readColumnTops(sf, Df, sf + Me, Df + Me, nf, Ef, bf, uf, Xf), this.storeHeights(ff, tf), this.plots.has(af - 1) || this.readEdgeHeights(sf - 1, Df, sf, Df + Me, bf), this.plots.has(af - this.columns) || this.readEdgeHeights(sf, Df - 1, sf + Me, Df, bf);
        const Cf = this.image.data;
        for (let wf = 0; wf < Me; wf++)
          for (let bf = 0; bf < Me; bf++) {
            const ef = 4 * (wf * Me + Me - 1 - bf),
              nf = uf[wf * Me + bf];
            if (0 === nf) {
              Cf[ef + 3] = 0;
              continue
            }
            const Ef = ff * Me + bf,
              af = tf * Me + wf;
            If.drawPixel(Cf, ef, nf, Xf[wf * Me + bf], of [(af - 1) * Lf + Ef], of [af * Lf + Ef - 1])
          }
        this.context.putImageData(this.image, zf, tf * Me)
      }
    }
    const qe = 5 * Math.PI / 180,
      ge = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class pe {
      constructor(ff) {
        this.onTerrainHost = ff, this.terrainHost = null, this.nD = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ge
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ff => {
          this.terrainHost = ff, this.onTerrainHost()
        }, this.mountWorld = ff => {
          var tf;
          this.nD = ff, this.written = {
            ...ge
          }, null === (tf = this.worldResize) || void 0 === tf || tf.disconnect(), this.worldResize = null, ff && (this.worldResize = new ResizeObserver((ff => {
            let [tf] = ff;
            this.worldPx = {
              width: tf.contentRect.width,
              height: tf.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ff))
        }, this.mountArrow = ff => {
          var tf;
          this.arrowTrack = ff, this.arrow = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.querySelector(".GreenvilleNavArrow")) && void 0 !== tf ? tf : null, this.written = {
            ...ge
          }
        }, this.mountGoal = ff => {
          this.goalTrack = ff, ff && (ff.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ff) {
        this.goal = ff, this.goalTrack && (this.goalTrack.hidden = null === ff), this.written.left = NaN
      }
      write(ff, tf, If, bf, ef, Lf, nf) {
        const {
          nD: Ef,
          arrowTrack: af,
          arrow: df,
          written: sf
        } = this;
        if (!Ef || !af || !df) return;
        const Df = Math.abs(Math.atan2(Math.sin(If - sf.heading), Math.cos(If - sf.heading))),
          zf = Lf !== sf.scale,
          {
            width: uf,
            height: Xf
          } = this.worldPx,
          of = zf || !(Math.hypot((bf - sf.left) * uf, (ef - sf.top) * Xf) < 1),
          Cf = zf || !(Math.hypot(ff - sf.u, tf - sf.v) * Math.min(uf, Xf) * Lf < 1);
        of && (this.written.left = bf, this.written.top = ef, Ef.style.transform = `translate(${100*bf}%, ${100*ef}%) scale(${Lf})`, this.writeGoal(bf, ef, Lf)), Cf && (this.written.u = ff, this.written.v = tf, af.style.transform = `translate(${100*ff}%, ${100*tf}%)`), (zf || Df >= qe) && (df.style.transform = `translate(-50%, -50%) scale(${1/Lf}) rotate(${180+180*If/Math.PI}deg)`, this.written.heading = If), zf && (Ef.style.setProperty("--greenville-map-unzoom", String(1 / Lf)), Ef.style.setProperty("--greenville-map-fade", String(nf)), this.written.scale = Lf)
      }
      writeGoal(ff, tf, If) {
        const {
          goal: bf,
          goalTrack: ef
        } = this;
        if (!bf || !ef) return;
        const Lf = ff + bf[0] * If - .5,
          nf = tf + bf[1] * If - .5,
          Ef = Math.min(1, .4 / Math.max(Math.abs(Lf), Math.abs(nf)));
        ef.style.transform = `translate(${100*(.5+Lf*Ef)}%, ${100*(.5+nf*Ef)}%)`
      }
    }
    const Fe = "greenvilleNavAddress",
      He = "greenvilleNavPlots",
      fL = "greenvilleNavMarkers",
      tL = {
        kind: "outside"
      };
    class IL {
      constructor(ff, tf, If, bf) {
        this.map = ff, this.publishAddress = tf, this.publishPlots = If, this.publishMarkers = bf, this.address = tL, this.addressKey = Re(tL), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Ge.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new pe(this.placeTerrain), this.fullMap = new pe(this.placeTerrain);
        const {
          origin: ef,
          size: Lf
        } = ff.area;
        this.logLocalScale = Math.log(Lf / 80), this.plots = {
          plots: (ff.city ? Sb() : []).map(((ff, tf) => {
            let {
              chunk: If,
              facing: bf
            } = ff;
            return {
              plotId: tf + 1,
              chunkX: If[0] - ef / Jb.d.Gs,
              chunkZ: If[2] - ef / Jb.d.Gs,
              facing: bf,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ff) {
        this.terrain = new We(ff, this.map, this.plots.plots)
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
      setGoal(ff) {
        const {
          origin: tf,
          size: If
        } = this.map.area;
        this.minimap.setGoal(ff && [(tf + If - ff.x) / If, (ff.z - tf) / If])
      }
      Fs(ff) {
        const tf = [...this.plots.plots];
        for (const [Lf, nf, Ef] of "plotsAll" === ff[0] ? ff[1] : [ff[1]]) {
          const ff = tf[Lf - 1];
          var If;
          if (ff.state === nf && ff.mine === Ef || (tf[Lf - 1] = {
              ...ff,
              state: nf,
              mine: Ef
            }), ff.state !== nf) null === (If = this.terrain) || void 0 === If || If.forget(ff.chunkX, ff.chunkZ)
        }
        this.plots = {
          plots: tf,
          animate: "plotsOne" === ff[0]
        };
        const bf = tf.find((ff => ff.mine)),
          ef = this.map.area.origin / Jb.d.Gs;
        this.homeGate = bf ? function(ff, tf, If) {
          const bf = ff[0] * Tb,
            ef = ff[2] * Tb,
            Lf = Tb / 2 + .5;
          return "north" === tf ? [bf + Lf, ef - If] : [bf + Tb - Lf, ef + Tb + If]
        }([bf.chunkX + ef, 0, bf.chunkZ + ef], bf.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ff) {
        this.markers = ff.map((ff => {
          const [tf, If] = [this.toMapUnits(ff[2]), this.toMapUnits(ff[3])];
          return "mapPlace" === ff[0] ? {
            kind: "place",
            place: ff[1],
            x: tf,
            z: If
          } : {
            kind: "npc",
            face: null === ff[1] ? "npc" : `npc_${ff[1]}`,
            x: tf,
            z: If
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ff) {
        ff !== this.fullMapOpen && (this.fullMapOpen = ff, this.fullMapZoom = Ge.f, this.placeTerrain())
      }
      setFullMapZoom(ff) {
        this.fullMapZoom = ff
      }
      frame(ff, tf, If) {
        if (!tf) return;
        const bf = Math.floor(tf[0]),
          ef = Math.floor(tf[1]),
          Lf = Math.floor(tf[2]),
          {
            origin: nf,
            size: Ef
          } = this.map.area;
        if (bf !== this.block.x || ef !== this.block.y || Lf !== this.block.z) {
          bf === this.block.x && Lf === this.block.z || (this.terrain.focusOn(bf, Lf), this.address = je(bf, Lf, ff.cameraHeading, this.address)), this.block = {
            x: bf,
            y: ef,
            z: Lf
          };
          const tf = this.map.city && (af = this.address, df = ef, sf = this.inSewers, !(df >= (sf ? -1 : -3)) && ("street" === af.kind || "junction" === af.kind || "tile" === af.kind && !me.has(af.district))),
            If = Re(this.address);
          If === this.addressKey && tf === this.inSewers || (this.addressKey = If, this.inSewers = tf, this.publishAddress(this.address))
        }
        var af, df, sf;
        const Df = performance.now(),
          zf = function(ff, tf, If, bf) {
            return !ff || bf || "tile" === tf.kind && "quarry" === tf.district ? 1 : If || "plot" !== tf.kind && "tile" !== tf.kind ? 0 : 1
          }(this.map.city, this.address, If, this.inSewers);
        if (this.zoom !== zf) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ff = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Df - this.lastFrameMs) / 150);
          this.zoom += (zf - this.zoom) * (Number.isNaN(ff) ? 1 : ff), Math.abs(zf - this.zoom) < .002 && (this.zoom = zf)
        }
        this.lastFrameMs = Df;
        const uf = (nf + Ef - tf[0]) / Ef,
          Xf = (tf[2] - nf) / Ef,
          of = ff.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ff,
            x: tf,
            y: If
          } = this.fullMapZoom;
          this.fullMap.write(uf, Xf, of, tf, If, ff, 0)
        } else if (this.isMapShown()) {
          const ff = Math.exp(this.zoom * this.logLocalScale),
            tf = uf + (.5 - uf) * this.zoom - uf * ff,
            If = Xf + (.5 - Xf) * this.zoom - Xf * ff;
          this.minimap.write(uf, Xf, of, tf, If, ff, this.zoom)
        }
      }
      toMapUnits(ff) {
        return (ff - this.map.area.origin) / Jb.d.Gs
      }
    }
    const bL = lb / Jb.d.Gs,
      eL = `matrix(-1 0 0 1 ${bL} 0)`,
      LL = .08,
      nL = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      EL = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      aL = {
        quarry: Vb.mining,
        industry: Vb.demolition,
        market: Vb.market,
        lumberMill: Vb.woodcutting,
        farm: Vb.farming,
        dealership: "Light Blue Car"
      },
      dL = {
        drillBay: Vb.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Vb.demolition,
        farmField: Vb.farming,
        woods: Vb.woodcutting
      },
      cL = Qb.flatMap(((ff, tf) => ff.map(((ff, If) => ({
        tile: ff,
        x: 1 + 3 * If,
        z: 1 + 3 * tf
      }))))),
      sL = cL.flatMap((ff => {
        let {
          tile: tf,
          x: If,
          z: bf
        } = ff;
        return "residential" === tf.kind ? [] : [{
          tile: tf,
          x: If,
          z: bf
        }]
      })),
      DL = cL.flatMap((ff => {
        let {
          tile: tf,
          x: If,
          z: bf
        } = ff;
        return "residential" === tf.kind ? [{
          name: tf.name,
          x: If,
          z: bf
        }] : []
      })),
      zL = [...Qe.eastWest, ...Qe.northSouth],
      uL = {
        "--greenville-sewers-fog": 32 / (2 * lb) * 100 + "%"
      },
      XL = {
        "--greenville-map-tile": 2 / bL * 100 + "cqw"
      };

    function oL(ff, tf) {
      return {
        left: (bL - ff) / bL * 100 + "%",
        top: tf / bL * 100 + "%"
      }
    }

    function CL(ff) {
      let {
        axis: tf,
        line: If
      } = ff;
      const bf = .3,
        ef = 3 * If + bf,
        Lf = bL - .6;
      return "eastWest" === tf ? {
        x: bf,
        y: ef,
        width: Lf,
        height: .4
      } : {
        x: ef,
        y: bf,
        width: .4,
        height: Lf
      }
    }

    function wL(ff) {
      let {
        controller: tf,
        full: If = !1
      } = ff;
      const bf = If ? tf.fullMap : tf.minimap;
      (0, Uf.f)(He, null), (0, Uf.f)(Fe, null);
      const ef = tf.isInSewers(),
        {
          plots: Lf,
          animate: nf
        } = tf.getPlots(),
        {
          city: Ef
        } = tf.map;
      return (0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleNavMap", {
          Full: If,
          Sewers: ef
        }),
        style: If ? XL : void 0,
        children: [(0, Tf.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: bf.mountWorld,
          children: (0, Tf.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Ef && (0, Tf.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${bL} ${bL}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Tf.jsxs)("g", {
                transform: eL,
                children: [(0, Tf.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: bL,
                  height: bL
                }), zL.map((ff => (0, Tf.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...CL(ff)
                }, ff.name))), sL.map((ff => {
                  let {
                    tile: tf,
                    x: If,
                    z: bf
                  } = ff;
                  return (0, Tf.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": tf.district,
                    x: If,
                    y: bf,
                    width: 2,
                    height: 2
                  }, tf.district)
                })), Lf.map((ff => (0, Tf.jsx)(rL, {
                  plot: ff,
                  animate: nf
                }, ff.plotId)))]
              })
            }), (0, Tf.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: bf.mountTerrain
            }), Ef && (0, Tf.jsxs)(Tf.Fragment, {
              children: [(0, Tf.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${bL} ${bL}`,
                preserveAspectRatio: "none",
                children: (0, Tf.jsx)("g", {
                  transform: eL,
                  children: Lf.map((ff => (0, Tf.jsx)("rect", {
                    className: Xf()("GreenvilleNavLot", {
                      Vacant: "vacant" === ff.state,
                      Loading: "loading" === ff.state,
                      Mine: ff.mine
                    }),
                    x: ff.chunkX + LL,
                    y: ff.chunkZ + LL,
                    width: .84,
                    height: .84
                  }, ff.plotId)))
                })
              }), ef && (0, Tf.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: ve,
                alt: "",
                draggable: !1
              }), sL.map((ff => {
                let {
                  tile: tf,
                  x: If,
                  z: bf
                } = ff;
                const ef = aL[tf.district];
                return ef && (0, Tf.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: oL(If + 1, bf + 1),
                  children: (0, Tf.jsx)(Cf.c, {
                    itemName: ef,
                    amount: 0
                  })
                }, tf.district)
              })), If && (0, Tf.jsx)(UL, {}), (0, Tf.jsx)(JL, {
                controller: tf
              })]
            }), (0, Tf.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: bf.mountArrow,
              children: [ef && (0, Tf.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: uL
              }), (0, Tf.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Tf.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Tf.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Lf.map((ff => ff.mine && (0, Tf.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: oL(ff.chunkX + .5, ff.chunkZ + ("north" === ff.facing ? 0 : 1)),
              children: (0, Tf.jsx)(Ot.b, {
                name: "house"
              })
            }, ff.plotId)))]
          })
        }), !If && (0, Tf.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: tf.minimap.mountGoal,
          children: (0, Tf.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Tf.jsx)(Ot.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function UL() {
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [sL.map((ff => {
          let {
            tile: tf,
            x: If,
            z: bf
          } = ff;
          return (0, Tf.jsx)("span", {
            className: Xf()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: tf.district in aL
            }),
            style: oL(If + 1, bf + 1),
            children: Yb[tf.district]
          }, tf.district)
        })), DL.map((ff => {
          let {
            name: tf,
            x: If,
            z: bf
          } = ff;
          return (0, Tf.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: oL(If + 1, bf + 1),
            children: tf
          }, tf)
        }))]
      })
    }

    function JL(ff) {
      let {
        controller: tf
      } = ff;
      return (0, Uf.f)(fL, null), (0, Tf.jsx)(Tf.Fragment, {
        children: tf.getMarkers().map(((ff, tf) => (0, Tf.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: oL(ff.x, ff.z),
          children: ["npc" === ff.kind && (0, Tf.jsx)(Ne.d, {
            icon: ff.face
          }), "place" === ff.kind && (0, Tf.jsx)(Cf.c, {
            itemName: dL[ff.place],
            amount: 0
          })]
        }, tf)))
      })
    }
    const rL = (0, ef.memo)((function(ff) {
      let {
        plot: tf,
        animate: If
      } = ff;
      const bf = (0, ef.useRef)(null),
        Lf = (0, ef.useRef)(tf.state),
        nf = (0, ef.useRef)(null);
      return (0, ef.useLayoutEffect)((() => {
        var ff;
        const ef = Lf.current;
        Lf.current = tf.state, ef !== tf.state && (null === (ff = nf.current) || void 0 === ff || ff.cancel(), If && !(0, sf.d)() && ("built" === tf.state ? nf.current = bf.current.animate(nL, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === tf.state && (nf.current = bf.current.animate(EL, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [tf.state]), (0, ef.useEffect)((() => () => {
        var ff;
        null === (ff = nf.current) || void 0 === ff || ff.cancel()
      }), []), (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: tf.chunkX + LL,
          y: tf.chunkZ + LL,
          width: .84,
          height: .84
        }), (0, Tf.jsx)("rect", {
          ref: bf,
          className: Xf()("GreenvilleNavPlotRoof", {
            Loading: "loading" === tf.state,
            Built: "built" === tf.state,
            Mine: tf.mine
          }),
          x: tf.chunkX + LL,
          y: tf.chunkZ + LL,
          width: .84,
          height: .84
        })]
      })
    }));

    function TL(ff) {
      let {
        controller: tf,
        nav: If
      } = ff;
      const bf = (0, Uf.f)(re, tf.getView()),
        {
          t: Lf
        } = (0, jf.B)(),
        nf = (0, ef.useRef)(null);
      return (0, Tf.jsx)(St, {
        open: bf.open,
        onDismiss: tf.dismiss,
        title: Lf("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Tf.jsxs)("div", {
          ref: nf,
          className: "GreenvilleMapFrame",
          children: [(0, Tf.jsx)(wL, {
            controller: If,
            full: !0
          }), (0, Tf.jsx)(OL, {
            frame: nf,
            nav: If
          })]
        })
      })
    }

    function OL(ff) {
      let {
        frame: tf,
        nav: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)(), Lf = (0, Ke.b)(tf, !0, "", 1);
      return (0, ef.useEffect)((() => {
        If.setFullMapZoom(Lf.view)
      }), [If, Lf.view]), (0, Tf.jsx)(ke.d, {
        zoom: Lf,
        zoomInLabel: bf("greenvilleGame:mapZoomIn"),
        zoomOutLabel: bf("greenvilleGame:mapZoomOut")
      })
    }
    var kL = If(1794);

    function KL(ff) {
      let {
        controller: tf,
        onOpen: If
      } = ff;
      const [bf, Lf] = (0, ef.useState)((() => tf.isMapShown()));
      (0, Uf.e)(Fe, (() => {
        Lf(tf.isMapShown())
      }));
      const nf = (0, wf.e)(),
        {
          isTouchScreen: Ef
        } = (0, Sf.m)(["isTouchScreen"]),
        {
          t: af
        } = (0, jf.B)(),
        [df, sf] = (0, ef.useState)(null);
      return function(ff) {
        (0, ef.useLayoutEffect)((() => {
          if (!ff) return;
          const tf = ff.closest(".GreenvilleHudColumnStack"),
            If = new ResizeObserver((() => {
              ff.offsetWidth > 0 && tf.style.setProperty("--greenville-map-width", `${ff.offsetWidth}px`)
            }));
          return If.observe(ff), () => {
            If.disconnect()
          }
        }), [ff])
      }(df), (0, Tf.jsx)("div", {
        className: Xf()("GreenvilleNavRoom", {
          Hidden: nf || !bf
        }),
        children: (0, Tf.jsxs)("button", {
          ref: sf,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": af("greenvilleGame:map"),
          ...(0, kL.d)(If, "pointerup"),
          onMouseDown: ff => {
            ff.preventDefault()
          },
          children: [(0, Tf.jsx)(wL, {
            controller: tf
          }), (0, Tf.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Ef && (0, Tf.jsx)(Ot.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Ef && (0, Tf.jsx)(Vf.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const lL = If.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      BL = If.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      QL = {
        area: ye,
        imageUrl: lL,
        city: !0
      },
      YL = {
        area: he,
        imageUrl: BL,
        city: !1
      };

    function AL(ff) {
      return ff >= 75 ? "face-smile" : ff >= 50 ? "face-diagonal-mouth" : ff >= 25 ? "face-worried" : "face-dizzy"
    }

    function SL(ff) {
      const tf = Math.round(ff);
      return `${tf>0?"+":""}${tf}%`
    }

    function VL(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(Db, null);
      const If = tf.getMood();
      return If ? (0, Tf.jsx)(of.i, {
        placement: "statBars",
        children: (0, Tf.jsx)(jL, {
          mood: If
        })
      }) : null
    }

    function jL(ff) {
      let {
        mood: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)(), bf = function(ff) {
        const [, tf] = (0, ef.useState)(0);
        return (0, ef.useEffect)((() => {
          const If = ff - performance.now();
          if (If <= 0) return;
          const bf = window.setTimeout((() => {
            tf((ff => ff + 1))
          }), If);
          return () => {
            window.clearTimeout(bf)
          }
        }), [ff]), ff > performance.now()
      }(tf.restedEndsAt), {
        energy: Lf,
        breakEvenEnergy: nf,
        luckPercent: Ef
      } = tf, af = null !== Ef && void 0 !== Ef ? Ef : tf.earningsPercent;
      return (0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleMoodChip", {
          Exhausted: Lf < 25,
          Rested: bf,
          Tired: !bf && Lf < nf && Lf >= 25,
          Drained: !bf && Lf < 25
        }),
        role: "img",
        "aria-label": If("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(Lf)
        }),
        children: [(0, Tf.jsx)(Ot.b, {
          name: AL(Lf),
          className: "GreenvilleMoodChipFace"
        }), bf && (0, Tf.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: If("greenvilleGame:moodRestedGlyph")
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${nf}%`
          },
          children: [(0, Tf.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Tf.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,Lf))/100})`
              }
            })
          }), (0, Tf.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Ef && (0, Tf.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Tf.jsx)(Cf.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Tf.jsxs)("span", {
          className: Xf()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(af) > 0,
            Negative: Math.round(af) < 0
          }),
          children: [null !== Ef && (0, Tf.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: If("greenvilleGame:luck")
          }), SL(af)]
        }), tf.adBoosted && (0, Tf.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Tf.jsx)(Ot.b, {
            name: "bolt"
          })
        })]
      })
    }

    function RL(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(sb, null);
      const If = tf.getPlace();
      return "hudHome" !== (null === If || void 0 === If ? void 0 : If.kind) || null === If.runStartedAt ? null : (0, Tf.jsx)(of.i, {
        placement: "topCentre",
        children: (0, Tf.jsx)(PL, {
          startedAt: If.runStartedAt
        })
      })
    }

    function PL(ff) {
      let {
        startedAt: tf
      } = ff;
      const If = Math.max(0, Math.floor(-(0, fe.e)(tf)));
      return (0, Tf.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Tf.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(If / 60), ":", String(If % 60).padStart(2, "0")]
        })
      })
    }
    const yL = "greenvilleSmugglerView",
      mL = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class hL extends Ut {
      constructor(ff, tf, If, bf) {
        super(mL, ff, tf), this.onBought = bf, this.purchases = void 0, this.day = 0, this.select = ff => {
          this.set({
            ...this.getView(),
            selected: ff
          })
        }, this.buy = ff => {
          const tf = this.getView();
          tf.open && this.purchases.Ms() && !tf.soldOutSlots.includes(ff) && this.purchases.push([this.day, ff])
        }, this.purchases = new Ct(((ff, tf) => {
          let [bf, ef] = ff;
          If(bf, ef, tf)
        }), (() => {}))
      }
      Fs(ff) {
        if ("close" === ff[0]) return void this.close();
        const [tf, If, bf, ef, Lf, nf] = ff;
        null !== nf && this.purchases.takeAnswer(nf[0]);
        const Ef = this.getView();
        if ("update" === tf && !Ef.open) return;
        this.day = If;
        const af = bf.findIndex(((ff, tf) => !Lf.includes(tf)));
        let df = "update" === tf ? Ef : mL;
        if (null !== nf) {
          const [, ff, tf] = nf;
          df = {
            statusKey: null === ff ? tf : "greenvilleGame:smugglerBought",
            boughtSlot: ff
          }
        }
        const sf = {
          open: !0,
          deals: bf,
          soldOutSlots: Lf,
          selected: Ef.open ? Ef.selected : Math.max(0, af),
          rotatesAtMs: Date.now() + ef,
          statusKey: df.statusKey,
          boughtSlot: df.boughtSlot
        };
        "open" === tf ? this.show(sf) : this.set(sf), null !== nf && null !== nf[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vL = If(64604);
    const NL = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function GL(ff) {
      let {
        deal: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)(), [bf, ef] = tf;
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: [(0, Tf.jsx)(Yt, {
          item: bf
        }), ef > 1 && ` ${If("greenvilleGame:smugglerAmount",{amount:ef})}`]
      })
    }

    function ZL(ff, tf) {
      return ff.boughtSlot === tf ? "bought" : ff.soldOutSlots.includes(tf) ? "soldOut" : "forSale"
    }

    function xL(ff) {
      let [, , tf, If] = ff;
      return tf < If
    }

    function iL(ff) {
      let {
        state: tf,
        deal: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)(Tf.Fragment, {
        children: ["bought" === tf && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: bf("greenvilleGame:smugglerJustBought")
        }), "soldOut" === tf && (0, Tf.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: bf("greenvilleGame:smugglerSoldOut")
        }), "forSale" === tf && xL(If) && (0, Tf.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Tf.jsx)(Ot.b, {
            name: "cloud-fog"
          }), bf("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const ML = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function WL(ff) {
      let {
        view: tf,
        gold: If,
        controller: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), Lf = tf.selected, nf = tf.deals[Lf], [Ef, , af, df] = nf, sf = ZL(tf, Lf), Df = af > If;
      return (0, Tf.jsxs)(Pt, {
        icon: (0, Tf.jsx)(At, {
          item: Ef
        }),
        name: (0, Tf.jsx)(GL, {
          deal: nf
        }),
        badges: (0, Tf.jsx)(iL, {
          state: sf,
          deal: nf
        }),
        children: [(0, Tf.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Tf.jsxs)("div", {
            children: [(0, Tf.jsx)("dt", {
              children: ef("greenvilleGame:smugglerPrice")
            }), (0, Tf.jsx)("dd", {
              children: (0, Tf.jsx)(eI, {
                amount: af,
                fullAmount: "forSale" === sf ? df : af,
                held: "forSale" === sf ? If : void 0
              })
            })]
          })
        }), (0, Tf.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === sf && Df && (0, Tf.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: ef("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Tf.jsx)(kt.q, {
            disabled: "forSale" !== sf || Df,
            onClick: () => {
              bf.buy(Lf)
            },
            children: ef(ML[sf])
          })]
        })]
      })
    }

    function qL(ff) {
      var tf;
      let {
        controller: If
      } = ff;
      const bf = (0, Uf.f)(yL, If.getView()),
        ef = Et(),
        {
          t: Lf
        } = (0, jf.B)(),
        nf = (0, vL.e)(NL, bf.rotatesAtMs, bf.open);
      return 0 === bf.deals.length ? null : (0, Tf.jsxs)(St, {
        open: bf.open,
        onDismiss: If.dismiss,
        title: Lf("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Tf.jsx)(nI, {
          children: (0, Tf.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nf
          })
        }),
        status: {
          speaker: Lf("greenvilleGame:smugglerName"),
          line: Lf(null !== (tf = bf.statusKey) && void 0 !== tf ? tf : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Tf.jsx)(jt, {
          roomy: !0,
          children: bf.deals.map(((ff, tf) => {
            const [Lf, , nf] = ff, Ef = ZL(bf, tf);
            return (0, Tf.jsxs)(Rt, {
              icon: (0, Tf.jsx)(At, {
                item: Lf
              }),
              name: (0, Tf.jsx)(GL, {
                deal: ff
              }),
              selected: tf === bf.selected,
              locked: "soldOut" === Ef,
              className: Xf()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Ef
              }),
              onSelect: () => {
                If.select(tf)
              },
              children: [(0, Tf.jsx)(iL, {
                state: Ef,
                deal: ff
              }), (0, Tf.jsx)(eI, {
                amount: nf,
                held: "forSale" === Ef ? ef : void 0,
                inTile: !0
              })]
            }, tf)
          }))
        }), (0, Tf.jsx)(WL, {
          view: bf,
          gold: ef,
          controller: If
        })]
      })
    }
    var gL = If(37571);
    const pL = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      FL = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function HL(ff) {
      return ff ? `${ff.number}|${ff.street.name}` : ""
    }

    function fn(ff) {
      let {
        address: tf,
        large: If,
        rootRef: bf
      } = ff;
      const Lf = function(ff) {
          switch (ff.kind) {
            case "junction":
              return [{
                street: ff.along,
                number: null
              }, {
                street: ff.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ff.street,
                number: ff.number
              }, null];
            case "street":
              return [{
                street: ff.street,
                number: ff.block
              }, null]
          }
        }(tf),
        nf = If && "plot" === tf.kind ? tf.neighbourhood : null,
        Ef = (0, ef.useRef)(null),
        af = (0, ef.useRef)(null),
        df = (0, ef.useRef)(Lf),
        Df = (0, ef.useRef)({
          large: If,
          top: 0,
          height: 0
        }),
        zf = (0, ef.useRef)([]),
        uf = (0, ef.useRef)(null);
      (0, ef.useLayoutEffect)((() => {
        const ff = df.current;
        if (df.current = Lf, (0, sf.d)()) return;
        const tf = [];
        if (HL(ff[0]) !== HL(Lf[0]) && tf.push(Ef.current.animate(pL, {
            duration: 180,
            easing: "ease-out"
          })), Lf[1] && !ff[1] && tf.push(af.current.animate(FL, {
            duration: 220,
            easing: "ease-out"
          })), tf.length > 0) {
          for (const ff of zf.current) ff.cancel();
          zf.current = tf
        }
      }), [HL(Lf[0]), HL(Lf[1])]), (0, ef.useLayoutEffect)((() => {
        var ff;
        const tf = bf.current,
          ef = Df.current;
        Df.current = {
          large: If,
          top: tf.offsetTop,
          height: tf.offsetHeight
        }, ef.large === If || 0 === ef.height || 0 === tf.offsetHeight || (0, sf.d)() || (null === (ff = uf.current) || void 0 === ff || ff.cancel(), uf.current = tf.animate([{
          transform: `translateY(${ef.top-tf.offsetTop}px) scale(${ef.height/tf.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [If, nf, HL(Lf[0]), HL(Lf[1])]), (0, ef.useEffect)((() => {
        const ff = bf.current,
          tf = new ResizeObserver((() => {
            Df.current = {
              ...Df.current,
              top: ff.offsetTop,
              height: ff.offsetHeight
            }
          }));
        return tf.observe(ff.parentElement), () => {
          var ff;
          tf.disconnect();
          for (const tf of zf.current) tf.cancel();
          null === (ff = uf.current) || void 0 === ff || ff.cancel()
        }
      }), [bf]);
      const [of, Cf] = Lf;
      return (0, Tf.jsxs)("div", {
        ref: bf,
        className: Xf()("GreenvilleNavSign", {
          Large: If
        }),
        children: [(0, Tf.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== nf && (0, Tf.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: nf
          }), (0, Tf.jsx)(tn, {
            blade: of,
            textRef: Ef
          })]
        }), Cf && (0, Tf.jsx)("div", {
          ref: af,
          className: "GreenvilleNavBlade",
          children: (0, Tf.jsx)(tn, {
            blade: Cf
          })
        })]
      })
    }

    function tn(ff) {
      let {
        blade: tf,
        textRef: If
      } = ff;
      return (0, Tf.jsxs)("span", {
        ref: If,
        className: "GreenvilleNavBladeText",
        children: [null !== tf.number && (0, Tf.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: tf.number
        }), (0, Tf.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [tf.street.shortName, " ", (0, Tf.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: tf.street.suffix
          })]
        })]
      })
    }
    const In = "4rem",
      bn = `translateY(${In}) scale(1.4)`,
      en = [{
        transform: bn,
        opacity: 0
      }, {
        transform: bn,
        opacity: 1,
        offset: .12
      }, {
        transform: bn,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Ln = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function nn(ff) {
      var tf;
      let {
        controller: If,
        nav: bf
      } = ff;
      (0, Uf.f)(sb, null), (0, Uf.f)(Fe, null);
      const {
        t: Lf
      } = (0, jf.B)(), nf = (0, wf.e)(), Ef = (0, ef.useRef)(null), af = (0, ef.useRef)(null), df = (0, ef.useRef)(null), Df = (0, ef.useRef)(null), zf = (0, ef.useRef)(null), uf = (0, ef.useRef)(null), Xf = (0, bI.i)("hiddenPlayerNames"), [Cf, Jf] = (0, ef.useState)(null), {
        top: rf,
        bottom: Of,
        belowToasts: kf
      } = (0, gL.G)(Cf, Cf, !1, !0), Kf = If.getPlace(), lf = bf.getAddress(), Bf = bf.isInSewers(), Qf = Kf && function(ff, tf, If, bf, ef) {
        if (bf) return {
          key: "sewers",
          name: ff("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (tf.kind) {
          case "hudTown":
            return "city" !== tf.place ? {
              key: tf.place,
              name: ff(`greenvilleGame:${tf.place}`),
              eyebrow: null
            } : "tile" === If.kind ? {
              key: `place|${Yb[If.district]}`,
              name: Yb[If.district],
              eyebrow: null
            } : "outside" === If.kind ? {
              key: "city|outside",
              name: ff("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const If = Rb(ff, tf.place);
            return {
              key: `place|${If}`,
              name: If,
              eyebrow: null
            }
          }
          case "hudHome": {
            const If = tf.isOwner ? ff("greenvilleGame:placeYourHouse") : ff("greenvilleGame:homePlayersHouse", {
                player: (0, Ub.f)(tf.ownerName, ef)
              }),
              bf = `home|${tf.ownerName}|${tf.houseName}`;
            return null === tf.houseName ? {
              key: bf,
              name: If,
              eyebrow: null
            } : {
              key: bf,
              name: tf.houseName,
              eyebrow: If
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ff("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(Lf, Kf, lf, Bf, Xf), Yf = Qf ? Qf.key : null;
      (0, ef.useLayoutEffect)((() => {
        var ff, tf, If, bf;
        if (null === Yf) return null === (If = Df.current) || void 0 === If || If.cancel(), void(null === (bf = zf.current) || void 0 === bf || bf.cancel());
        if (Ef.current === Yf) return;
        if (Ef.current = Yf, nf) return;
        const ef = (0, sf.d)();
        null === (ff = Df.current) || void 0 === ff || ff.cancel(), Df.current = af.current.animate(ef ? Ln : en, {
          duration: ef ? 400 : 2200
        }), null === (tf = zf.current) || void 0 === tf || tf.cancel(), !ef && df.current && (zf.current = df.current.animate(function(ff) {
          const tf = `0 calc(${In} + ${(1.4-1)*ff}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: tf,
            offset: .12
          }, {
            translate: tf,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(af.current.offsetHeight), {
          duration: 2200
        }))
      }), [Yf]), (0, ef.useLayoutEffect)((() => () => {
        var ff, tf;
        null === (ff = Df.current) || void 0 === ff || ff.cancel(), null === (tf = zf.current) || void 0 === tf || tf.cancel(), of.q.set(null)
      }), []);
      const Af = Cf && Of;
      if ((0, ef.useLayoutEffect)((() => {
          of.q.set(Af)
        }), [Af]), !Kf) return null;
      let Sf = "outside" === lf.kind || Bf ? null : lf;
      return !Qf || "plot" !== lf.kind && "tile" !== lf.kind ? Qf && Sf && (null === (tf = uf.current) || void 0 === tf ? void 0 : tf.key) === Qf.key && (Sf = uf.current.address) : uf.current = {
        key: Qf.key,
        address: lf
      }, (0, Tf.jsxs)("div", {
        ref: Jf,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === rf ? void 0 : `${rf}px`,
          "--greenville-toasts-clearance": null === kf ? void 0 : `${kf}px`
        },
        children: [Qf && (0, Tf.jsx)(En, {
          title: Qf,
          tagRef: af,
          job: Bf || "hudJob" !== Kf.kind ? null : Kf,
          home: Bf || "hudHome" !== Kf.kind ? null : Kf,
          sewers: Bf
        }), Sf && (0, Tf.jsx)(fn, {
          address: Sf,
          large: !Qf,
          rootRef: df
        })]
      })
    }

    function En(ff) {
      let {
        title: tf,
        tagRef: If,
        job: bf,
        home: ef,
        sewers: Lf
      } = ff;
      return (0, Tf.jsxs)("div", {
        ref: If,
        className: Xf()("GreenvillePlaceTag", {
          Sewers: Lf
        }),
        role: "status",
        children: [null !== tf.eyebrow && (0, Tf.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: tf.eyebrow
        }), (0, Tf.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: tf.name
        }), bf && (0, Tf.jsx)(an, {
          job: bf
        }), ef && (0, Tf.jsx)(cn, {
          home: ef
        })]
      })
    }

    function an(ff) {
      let {
        job: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)(), {
        level: bf,
        expInto: ef,
        expNeeded: Lf
      } = tf, nf = 0 === Lf;
      return (0, Tf.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Tf.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Tf.jsx)(Cf.c, {
            itemName: Vb[tf.job],
            amount: 0
          })
        }), (0, Tf.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: If("greenvilleGame:levelShort", {
            level: bf
          })
        }), (0, Tf.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": nf ? 100 : Math.round(ef / Lf * 100),
          children: (0, Tf.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${nf?1:Math.min(1,ef/Lf)})`
            }
          })
        }), !nf && (0, Tf.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, It.f)(ef), "/", (0, It.f)(Lf)]
        }), nf && (0, Tf.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: If("greenvilleGame:levelMax")
        }), null !== tf.status && (0, Tf.jsx)(dn, {
          status: tf.status
        })]
      })
    }

    function dn(ff) {
      let {
        status: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      switch (tf.kind) {
        case "hudTier":
          return (0, Tf.jsxs)("span", {
            className: Xf()("GreenvillePlaceChip", {
              Locked: tf.locked
            }),
            children: [tf.locked && (0, Tf.jsx)(Ot.b, {
              name: "lock"
            }), If(`greenvilleGame:${tf.tierKey}`)]
          });
        case "hudBay":
          return (0, Tf.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [If("greenvilleGame:demolitionBayObject", {
              material: If(`greenvilleGame:${tf.materialKey}`),
              object: If(`greenvilleGame:${tf.objectKey}`)
            }), (0, Tf.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Tf.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${tf.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Tf.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: If("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Tf.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: If("greenvilleGame:farmGoldenChance", {
              percent: tf.goldenPercent
            })
          })
      }
    }

    function cn(ff) {
      let {
        home: tf
      } = ff;
      const {
        t: If
      } = (0, jf.B)();
      return tf.pvp || tf.parkour || !tf.visitorsAllowed ? (0, Tf.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [tf.pvp && (0, Tf.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: If("greenvilleGame:houseChipPvp")
        }), tf.parkour && (0, Tf.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: If("greenvilleGame:houseChipParkour")
        }), !tf.visitorsAllowed && (0, Tf.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Tf.jsx)(Ot.b, {
            name: "lock"
          }), If("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const sn = "greenvilleTutorialView",
      Dn = "target",
      zn = "home",
      un = Xt.e + 1e4,
      Xn = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Cn(ff) {
      return null === ff ? "" : "jobs" === ff.kind ? ff.kind : `${ff.owner}|${ff.lineKey}|${ff.action}`
    }
    class wn {
      constructor(ff, tf, If, bf, ef) {
        this.markers = ff, this.Os = tf, this.send = If, this.celebrate = bf, this.nav = ef, this.view = Xn, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ff => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ff
          })
        }, this.skip = ff => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ff
          })
        }, this.wz = ff => {
          const tf = this.view.picker;
          null === tf || tf.movingIn || ff === this.getLatestHouse() || (this.tries.push(ff), this.set({
            ...this.view,
            picker: {
              ...tf,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ff = this.view.picker;
          null === ff || ff.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, un), this.set({
            ...this.view,
            picker: {
              ...ff,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ff = this.view.picker;
          null !== ff && this.set({
            ...this.view,
            picker: {
              ...ff,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ff = this.view.picker;
          null !== ff && void 0 !== ff && ff.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ff,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Ct(((ff, tf) => {
          If({
            tutorialAction: "try",
            tutorialHouse: ff,
            greenvilleHouseTryRequestId: tf
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Fs(ff) {
        switch (ff[0]) {
          case "tutCard": {
            const [, tf, If, bf, ef, Lf, nf, Ef, af] = ff;
            this.setCard({
              kind: "step",
              owner: tf,
              lineKey: If,
              byDevice: bf,
              count: ef,
              goal: Lf,
              action: nf,
              target: Ef && {
                x: Ef[0],
                y: Ef[1],
                z: Ef[2],
                labelKey: Ef[3]
              },
              skippable: af
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ff[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var tf;
            const [, If, bf, ef] = ff, Lf = this.view.picker;
            null !== ef && this.tries.takeAnswer(ef), this.confirmedHouse = bf, this.set({
              ...this.view,
              picker: {
                houses: If.map((ff => {
                  let [tf, If, bf] = ff;
                  return {
                    schemName: tf,
                    icon: If,
                    titleKey: bf
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.movingIn) && void 0 !== tf && tf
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
            this.celebrate(ff[1], ff[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ff[1]
            })
        }
      }
      getTarget() {
        const ff = this.view.card;
        return "step" === (null === ff || void 0 === ff ? void 0 : ff.kind) ? ff.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ff = this.nav.getHomeGate(),
          tf = this.getTarget();
        return null === ff || tf && Math.hypot(tf.x - ff[0], tf.z - ff[1]) < 12 ? null : ff
      }
      frame(ff, tf) {
        if (this.markers.setRender(ff), !this.markers.hasMarkers()) return;
        const If = this.getTarget();
        If && this.markers.update(Dn, If.x, If.y + 1, If.z, tf);
        const bf = tf && this.getShownHome();
        bf && this.markers.update(zn, bf[0], 2, bf[1], tf)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ff) {
        Cn(ff) !== Cn(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ff
        });
        const tf = this.getTarget();
        this.nav.setGoal(tf && {
          x: tf.x,
          z: tf.z
        })
      }
      set(ff) {
        this.view = ff, this.Os(ff)
      }
      press(ff) {
        const tf = JSON.stringify(ff);
        this.pressed.has(tf) || (this.pressed.set(tf, setTimeout((() => {
          this.pressed.delete(tf)
        }), 3e3)), this.send(ff))
      }
      forgetPresses() {
        for (const ff of this.pressed.values()) clearTimeout(ff);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ff;
        return null !== (ff = this.tries.getPending().at(-1)) && void 0 !== ff ? ff : this.confirmedHouse
      }
    }
    const Un = "GreenvilleHousePickerTitle";

    function Jn() {}

    function rn(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(sn, null);
      const If = tf.getView().picker;
      return (0, Tf.jsx)(Qt.e, {
        show: null !== If,
        forcePointerUnlock: null !== If,
        close: Jn,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== If && (0, Tf.jsx)(Tn, {
          picker: If,
          controller: tf
        })
      })
    }

    function Tn(ff) {
      let {
        picker: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, jf.B)();
      return (0, Tf.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Un,
        children: [(0, Tf.jsx)("h2", {
          id: Un,
          className: "GreenvilleHousePickerTitle",
          children: bf("greenvilleGame:tutPickerTitle")
        }), (0, Tf.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: tf.houses.map((ff => {
            let {
              schemName: ef,
              icon: Lf,
              titleKey: nf
            } = ff;
            const Ef = ef === tf.selected;
            return (0, Tf.jsxs)("button", {
              type: "button",
              className: Xf()("GreenvilleHousePickerHouse", {
                Selected: Ef
              }),
              "aria-pressed": Ef,
              disabled: tf.movingIn,
              "data-pad-default-focus": Ef || void 0,
              onClick: () => {
                If.wz(ef)
              },
              children: [(0, Tf.jsx)("img", {
                src: `/textures/games/greenville/${Lf}`,
                alt: "",
                draggable: !1
              }), (0, Tf.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: bf(`greenvilleGame:${nf}`)
              })]
            }, ef)
          }))
        }), (0, Tf.jsx)(kt.q, {
          className: "GreenvilleHousePickerMoveIn",
          loading: tf.movingIn,
          onClick: If.moveIn,
          children: bf("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var On = If(64285),
      kn = If(1975),
      Kn = If(2773),
      Bn = If(5955);

    function Qn(ff, tf, If, bf, Lf) {
      const nf = Lf ? null : bf,
        {
          isTouchScreen: Ef
        } = (0, Sf.m)(["isTouchScreen"]),
        af = (0, wf.e)(),
        df = (0, ef.useRef)(1 / 0),
        sf = tf => () => {
          performance.now() >= df.current && !(0, kn.l)() && null === ff.getView().picker && tf()
        },
        Df = !Ef && !af && (null !== If || null !== nf),
        zf = (0, Bn.h)("hudCard", Df ? {
          yes: If && sf(If),
          no: nf && sf(nf)
        } : null);
      return (0, ef.useLayoutEffect)((() => {
        df.current = zf ? performance.now() + Kn.p : 1 / 0
      }), [zf, tf]), zf
    }

    function Yn(ff) {
      let {
        keyCode: tf
      } = ff;
      return (0, Tf.jsx)(Vf.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: tf,
        padHidesKey: !0
      })
    }
    const An = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Sn = new wb.d;

    function Vn() {
      const [ff, tf] = (0, ef.useState)(null);
      return (0, ef.useLayoutEffect)((() => ff ? Sn.claim(ff) : void 0), [ff]), (0, Tf.jsx)("div", {
        ref: tf,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function jn(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(sn, null);
      const If = (0, Cb.k)(ob.l),
        bf = (0, of.s)("topCentre"),
        Lf = (0, wb.g)(Sn),
        nf = If ? Lf : bf,
        [Ef] = (0, ef.useState)((() => {
          const ff = document.createElement("div");
          return ff.style.display = "contents", ff
        }));
      (0, ef.useLayoutEffect)((() => {
        if (nf) return nf.append(Ef), () => {
          Ef.remove()
        }
      }), [nf, Ef]);
      const af = tf.getView().card;
      return nf && (0, Af.createPortal)((0, Tf.jsxs)(Tf.Fragment, {
        children: ["step" === (null === af || void 0 === af ? void 0 : af.kind) && (0, Tf.jsx)(Rn, {
          card: af,
          controller: tf,
          wide: !If
        }), "jobs" === (null === af || void 0 === af ? void 0 : af.kind) && (0, Tf.jsx)(Pn, {
          card: af,
          controller: tf,
          wide: !If
        })]
      }), Ef)
    }

    function Rn(ff) {
      let {
        card: tf,
        controller: If,
        wide: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), {
        isTouchScreen: Lf
      } = (0, Sf.m)(["isTouchScreen"]), nf = ef(`greenvilleGame:${tf.lineKey}${tf.byDevice&&Lf?"Touch":""}`, {
        count: (0, It.f)(tf.count),
        goal: (0, It.f)(tf.goal),
        target: tf.target && ef(tf.target.labelKey)
      }), Ef = tf.goal > 0, af = tf.skippable ? () => {
        If.skip(tf.owner)
      } : null, df = mn(), sf = Qn(If, Cn(tf), "go" === tf.action ? If.go : null, af, df.compact), Df = "go" === tf.action && (0, Tf.jsxs)(kt.q, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: If.go,
        children: [ef("greenvilleGame:tutGo"), sf && (0, Tf.jsx)(Yn, {
          keyCode: "KeyY"
        })]
      });
      return (0, Tf.jsx)(hn, {
        wide: bf,
        fold: df,
        heading: (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: nf
          }), Ef && (0, Tf.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, It.f)(Math.min(tf.count, tf.goal)), "/", (0, It.f)(tf.goal)]
          })]
        }),
        compactAction: Df,
        body: Ef && (0, Tf.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Tf.jsx)("span", {
            style: {
              width: `${Math.min(100,100*tf.count/tf.goal)}%`
            }
          })
        }),
        actions: (Df || af) && (0, Tf.jsxs)(Tf.Fragment, {
          children: [Df, af && (0, Tf.jsx)(yn, {
            owner: tf.owner,
            skip: af,
            showKey: sf
          })]
        })
      })
    }

    function Pn(ff) {
      let {
        card: tf,
        controller: If,
        wide: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)(), Lf = () => {
        If.skip("guide")
      }, nf = mn(), Ef = Qn(If, Cn(tf), null, Lf, nf.compact);
      return (0, Tf.jsx)(hn, {
        wide: bf,
        fold: nf,
        jobs: !0,
        heading: (0, Tf.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: ef("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Tf.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: tf.places.map((ff => (0, Tf.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Tf.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Tf.jsx)(Cf.c, {
                itemName: Vb[An[ff]],
                amount: 0
              })
            }), (0, Tf.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Rb(ef, ff)
            }), (0, Tf.jsx)(kt.q, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                If.goTo(ff)
              },
              children: ef("greenvilleGame:tutGo")
            })]
          }, ff)))
        }),
        actions: (0, Tf.jsx)(yn, {
          owner: "guide",
          skip: Lf,
          showKey: Ef
        })
      })
    }

    function yn(ff) {
      let {
        owner: tf,
        skip: If,
        showKey: bf
      } = ff;
      const {
        t: ef
      } = (0, jf.B)();
      return (0, Tf.jsxs)(kt.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: If,
        children: [ef("guide" === tf ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), bf && (0, Tf.jsx)(Yn, {
          keyCode: "KeyX"
        })]
      })
    }

    function mn() {
      const ff = (0, On.f)(),
        [tf, If] = (0, ef.useState)(!1);
      return {
        phone: ff,
        expanded: tf,
        setExpanded: If,
        compact: ff && !tf
      }
    }

    function hn(ff) {
      let {
        wide: tf,
        fold: {
          phone: If,
          expanded: bf,
          setExpanded: ef,
          compact: Lf
        },
        jobs: nf = !1,
        heading: Ef,
        compactAction: af,
        body: df,
        actions: sf
      } = ff;
      return (0, Tf.jsxs)("div", {
        className: Xf()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: tf,
          Jobs: nf,
          Compact: Lf
        }),
        children: [(0, Tf.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Tf.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [If && (0, Tf.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": bf,
              ...(0, kL.d)((() => {
                ef(!bf)
              }), "pointerup"),
              children: [Ef, (0, Tf.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: bf ? "\u25b4" : "\u25be"
              })]
            }), !If && Ef, Lf && af]
          }), !Lf && df]
        }), !Lf && sf && (0, Tf.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: sf
        })]
      })
    }

    function vn(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(sn, null), (0, Uf.f)(He, null);
      const {
        isTouchScreen: If
      } = (0, Sf.m)(["isTouchScreen"]), {
        t: bf
      } = (0, jf.B)(), ef = tf.getTarget(), Lf = tf.getShownHome();
      return null === ef && null === Lf ? null : (0, Tf.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== ef && (0, Tf.jsx)(Ce, {
          bind: tf.markers.bindMarker(Dn),
          look: "house",
          label: bf(ef.labelKey),
          extra: If && (0, Tf.jsx)(Ot.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Tf.jsx)(Ot.b, {
            name: "flag"
          })
        }), null !== Lf && (0, Tf.jsx)(Ce, {
          bind: tf.markers.bindMarker(zn),
          look: "house",
          label: bf("greenvilleGame:tutMarkHome"),
          children: (0, Tf.jsx)(Ot.b, {
            name: "house"
          })
        })]
      })
    }
    var Nn = If(64607),
      Gn = If(64612);
    class Zn {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.muffle = If, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ff.preloadSounds(["thunderRain"])
      }
      strike(ff, tf, If) {
        const bf = this.api.getCameraPosition(),
          ef = Math.hypot(bf[0] - ff, bf[2] - tf);
        if (ef > 160) return;
        if ("underground" !== this.muffle()) {
          var Lf;
          const ff = .55 * (1 - .6 * ef / 160) * (If ? .35 : 1);
          null === (Lf = this.flashAnimation) || void 0 === Lf || Lf.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ff,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const nf = setTimeout((() => {
          this.thunders.delete(nf), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - ef / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), ef / 60 * 1e3);
        this.thunders.add(nf)
      }
      dispose() {
        var ff;
        null === (ff = this.flashAnimation) || void 0 === ff || ff.cancel(), this.flash.remove();
        for (const tf of this.thunders) clearTimeout(tf);
        this.thunders.clear()
      }
    }
    const xn = {
        rain: {
          style: Gn.b,
          rate: .6
        },
        storm: {
          style: Gn.b,
          rate: 1
        },
        snow: {
          style: {
            ...Gn.d,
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
      Mn = "greenvilleWeatherView";
    class Wn {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.name = If, this.sound = null, ff.preloadSounds([If])
      }
      set(ff, tf) {
        0 === ff ? this.stop() : this.sound ? this.sound.setRelativeVolume(ff).setMuffle(tf) : this.sound = this.api.playSound(this.localPlayerId, this.name, ff, 1, void 0, !0).setMuffle(tf)
      }
      stop() {
        var ff;
        null === (ff = this.sound) || void 0 === ff || ff.stop(), this.sound = null
      }
    }
    class qn {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.publishWeather = If, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Zn(ff, tf, (() => this.muffle())), this.rain = new Wn(ff, tf, "rainLoop"), this.roofPatter = new Wn(ff, tf, "rainOnRoofLoop"), ff.prepareSoundMuffle("underground")
      }
      Fs(ff) {
        if ("weather" === ff[0]) this.weather = ff[1], this.publishWeather(this.weather);
        else if ("lightning" === ff[0]) {
          var tf, If;
          this.lightning.strike(ff[1], ff[2], null !== (tf = null === (If = this.precipitation) || void 0 === If ? void 0 : If.isRoofed()) && void 0 !== tf && tf)
        } else this.inCabin = ff[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ff, tf) {
        this.inSewers = tf;
        const If = performance.now(),
          bf = 0 === this.lastMs ? 0 : Math.min(If - this.lastMs, 250);
        if (this.lastMs = If, this.shown !== this.weather && 0 === this.strength) {
          var ef, Lf;
          this.shown = this.weather;
          const ff = null === (ef = xn[this.shown]) || void 0 === ef ? void 0 : ef.style;
          var nf;
          if (ff && ff !== (null === (Lf = this.precipitation) || void 0 === Lf ? void 0 : Lf.style)) null === (nf = this.precipitation) || void 0 === nf || nf.dispose(), this.precipitation = new Nn.c(this.api, ff)
        }
        const Ef = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = Ef > this.strength ? Math.min(Ef, this.strength + bf / 2e4) : Math.max(Ef, this.strength - bf / 2e4);
        const af = xn[this.shown];
        af && this.precipitation.onAfterRender(ff, this.strength * af.rate);
        const df = (null === af || void 0 === af ? void 0 : af.style) === Gn.b ? this.strength * af.rate : 0;
        this.rain.set(.35 * df, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * df : 0, null)
      }
      dispose() {
        var ff;
        null === (ff = this.precipitation) || void 0 === ff || ff.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const gn = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      pn = {
        clear: gn,
        rain: {
          ...gn,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...gn,
          deliveryGold: 1.5
        },
        snow: {
          ...gn,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...gn,
          smugglerPrice: .75
        }
      },
      Fn = {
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

    function Hn(ff) {
      let {
        controller: tf
      } = ff;
      (0, Uf.f)(Mn, null);
      const {
        t: If
      } = (0, jf.B)(), bf = tf ? tf.getWeather() : "clear";
      if ("clear" === bf) return null;
      const {
        modifier: ef,
        icon: Lf,
        nameKey: nf,
        perkKey: Ef,
        perk: af
      } = Fn[bf], df = If(Ef, {
        percent: Math.round(100 * Math.abs(pn[bf][af] - 1))
      });
      return (0, Tf.jsx)(of.i, {
        placement: "statBars",
        children: (0, Tf.jsxs)("div", {
          className: Xf()("GreenvilleWeatherChip", ef),
          role: "img",
          "aria-label": `${If(nf)}: ${df}`,
          children: [(0, Tf.jsx)(Ot.b, {
            name: Lf,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Tf.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: df
          })]
        })
      })
    }
    const fE = function(ff, tf, If, bf) {
      let sf, {
        localPlayerId: uf
      } = bf;
      const Xf = new Gb((ff => {
          Lf.f.Os(Nb, ff)
        })),
        of = new zf((ff => {
          Lf.f.Os(Df, ff)
        }), Xf.holdFor),
        Cf = {
          onGain: () => {
            sf.playSound(uf, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ff, tf) => {
            sf.playSound(uf, "pickUp", .3, 1 + .5 * ff / Math.max(1, tf - 1))
          }
        },
        wf = [],
        Uf = {
          open: ff => {
            for (const tf of wf) tf !== ff && tf.onMenuClosed();
            (0, af.F)()
          },
          close: af.o,
          dismiss: af.r
        },
        Jf = new OI((ff => {
          Lf.f.Os(rI, ff)
        }), Uf, ((ff, tf) => {
          sf.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ff,
            greenvilleOreSellRequestId: tf
          })
        })),
        rf = new Tt((ff => {
          Lf.f.Os(Jt, ff)
        }), Uf, ((ff, tf) => {
          sf.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ff,
            greenvilleDemolitionPickRequestId: tf
          })
        })),
        Tf = new xt((ff => {
          Lf.f.Os(Gt, ff)
        }), Uf, ((ff, tf) => {
          sf.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ff,
            greenvilleGaragePickRequestId: tf
          })
        })),
        Of = new Hb((ff => {
          Lf.f.Os(gb, ff)
        })),
        kf = new zb((ff => {
          Lf.f.Os(sb, ff)
        }), (ff => {
          Lf.f.Os(Db, ff)
        })),
        Kf = new IL(function(ff) {
          return "profIsland" === ff ? YL : QL
        }(If), (ff => {
          Lf.f.Os(Fe, ff)
        }), (ff => {
          Lf.f.Os(He, ff)
        }), (ff => {
          Lf.f.Os(fL, ff)
        })),
        lf = new Oe((ff => {
          Lf.f.Os(re, ff)
        }), Uf, Kf);
      let Bf = null,
        Qf = null,
        Yf = null,
        Af = null;
      const Sf = new tI((ff => {
          Lf.f.Os(Ht, ff)
        }), (ff => {
          Lf.f.Os(fI, ff)
        }), Uf, (ff => {
          sf.sendMessageToServer("greenvilleLumberAction", ff)
        })),
        Vf = new ZI((ff => {
          Lf.f.Os(vI, ff)
        }), (ff => {
          Lf.f.Os(NI, ff)
        }), Uf, (ff => {
          sf.sendMessageToServer("greenvilleFarmAction", ff)
        })),
        jf = new hL((ff => {
          Lf.f.Os(yL, ff)
        }), Uf, ((ff, tf, If) => {
          sf.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ff,
            smugglerSlot: tf,
            greenvilleSmuggleRequestId: If
          })
        }), (() => {
          (0, nf.e)(sf, uf)
        }));
      wf.push(Jf, rf, Tf, Sf, Vf, jf, lf);
      let Rf = null,
        Pf = null,
        yf = null;
      return {
        onCreate: ff => {
          sf = ff, Kf.start(ff), Bf = new Je(Of), Qf = new De(ff, Of), Af = If ? null : new qn(ff, uf, (ff => {
            Lf.f.Os(Mn, ff)
          })), Yf = new wn(new df.e(Ue, "greenvilleGame:marketDistance"), (ff => {
            Lf.f.Os(sn, ff)
          }), (tf => {
            ff.sendMessageToServer("greenvilleTutorialAction", tf)
          }), Xf.celebrate, Kf), Rf = (0, af.R)((0, ef.createElement)(ef.Fragment, null, (0, ef.createElement)(nn, {
            controller: kf,
            nav: Kf
          }), (0, ef.createElement)(Ff, {
            controller: of
          }), (0, ef.createElement)(Mb, {
            controller: Xf
          }), (0, ef.createElement)(Xe, {
            market: Of,
            markers: Bf
          }), (0, ef.createElement)(vn, {
            controller: Yf
          }), (0, ef.createElement)(rn, {
            controller: Yf
          }), (0, ef.createElement)(Ie, {
            controller: Of
          }), (0, ef.createElement)(jn, {
            controller: Yf
          }), (0, ef.createElement)(VL, {
            controller: kf
          }), (0, ef.createElement)(Hn, {
            controller: Af
          }), (0, ef.createElement)(Pb, {
            controller: kf
          }, (0, ef.createElement)(Vn), (0, ef.createElement)(KL, {
            controller: Kf,
            onOpen: lf.open
          }), (0, ef.createElement)(Dt, {
            sounds: Cf
          }), (0, ef.createElement)(cb, {
            controller: Vf
          }), (0, ef.createElement)(ee, {
            controller: Of
          }), (0, ef.createElement)(JI, {
            controller: Sf
          })), (0, ef.createElement)(RL, {
            controller: kf
          })), {
            content: (0, ef.createElement)(ef.Fragment, null, (0, ef.createElement)(BI, {
              controller: Jf
            }), (0, ef.createElement)(Nt, {
              controller: rf
            }), (0, ef.createElement)(Wt, {
              controller: Tf
            }), (0, ef.createElement)(UI, {
              controller: Sf
            }), (0, ef.createElement)(ab, {
              controller: Vf
            }), (0, ef.createElement)(qL, {
              controller: jf
            }), (0, ef.createElement)(TL, {
              controller: lf,
              nav: Kf
            })),
            onClose: () => {
              for (const ff of wf) ff.onMenuClosed()
            }
          }), Pf = (0, af.M)(lf.open), yf = (0, Ef.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: lf.open
          })
        },
        onClose: () => {
          var ff;
          Rf(), Pf(), yf(), Kf.dispose(), Xf.dispose(), of.dispose(), Jf.dropPresses(), rf.dropPresses(), Tf.dropPresses(), Bf.waypoints.dispose(), Qf.dispose(), Sf.dropPresses(), Vf.dropPresses(), Yf.dispose(), jf.dropPresses(), null === (ff = Af) || void 0 === ff || ff.dispose()
        },
        onAfterRender: (ff, tf) => {
          var If;
          const bf = sf.getPositionView(uf);
          Bf.frame(tf, bf), Qf.frame(), Yf.frame(tf, bf), Kf.frame(tf, bf, sf.isLocalPlayerInVehicle()), null === (If = Af) || void 0 === If || If.frame(tf.cameraPosition, Kf.isInSewers())
        },
        onReceivedMessageFromServer: (ff, tf) => {
          "greenvilleBackpack" === ff ? of.Fs(tf) : "greenvilleOreBuyer" === ff ? Jf.Fs(tf) : "greenvilleLumberMill" === ff ? Sf.Fs(tf) : "greenvilleDemolition" === ff ? rf.Fs(tf) : "greenvilleGarage" === ff ? Tf.Fs(tf) : "greenvilleFarmBoard" === ff ? Vf.Fs(tf) : "greenvilleSmuggler" === ff ? jf.Fs(tf) : "greenvilleMarket" === ff ? Of.Fs(tf) : "greenvilleHud" === ff ? kf.Fs(tf) : "greenvilleLevelUp" === ff ? Xf.Fs(tf) : "greenvillePlots" === ff ? Kf.Fs(tf) : "greenvilleMapMarkers" === ff ? Kf.receiveMarkers(tf) : "greenvilleTutorial" === ff ? Yf.Fs(tf) : "greenvilleWeather" === ff && Af.Fs(tf)
        }
      }
    }
  },
  64545: (ff, tf, If) => {
    function bf(ff) {
      return document.querySelector(`.HotBar [data-inven-idx="${ff}"]`)
    }
    If.d(tf, {
      c: () => bf
    })
  },
  64285: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => Ef,
      h: () => nf
    });
    var bf = If(1158);
    const ef = "(max-height: 420px), (max-width: 650px)";

    function Lf() {
      return (0, bf.c)(ef)
    }

    function nf(ff) {
      return (0, bf.h)(ef, ff)
    }

    function Ef() {
      return (0, bf.f)(ef)
    }
  },
  64294: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff) {
      let tf = bf.get(ff);
      return tf || (tf = {
        hidden: ff.hidden,
        x: NaN,
        y: NaN
      }, bf.set(ff, tf)), tf
    }

    function Lf(ff, tf) {
      const If = ef(ff);
      If.hidden !== tf && (If.hidden = tf, ff.hidden = tf)
    }

    function nf(ff, tf, If) {
      const bf = ef(ff);
      bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
    }
  },
  41141: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => nf
    });
    var bf = If(11847);
    const ef = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Lf = [150, 150, 150],
      nf = -2147483648;
    class Ef {
      constructor(ff) {
        this.averages = ff, this.byId = new Map
      }
      get(ff) {
        var tf, If, nf, Ef, af;
        const df = this.byId.get(ff);
        if (void 0 !== df) return df;
        const sf = null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : "",
          Df = sf.split("|")[0],
          zf = null !== (nf = this.averages[sf]) && void 0 !== nf ? nf : this.averages[Df],
          uf = null !== (Ef = null !== (af = null === zf || void 0 === zf ? void 0 : zf[0]) && void 0 !== af ? af : ef[Df]) && void 0 !== Ef ? Ef : 0 === (null === zf || void 0 === zf ? void 0 : zf.length) ? null : Lf;
        return this.byId.set(ff, uf), uf
      }
      getDrawnIds() {
        const ff = new Uint8Array(65536);
        for (let tf = 1; tf < 65536; tf++) void 0 !== bf.i[tf] && null !== this.get(tf) && (ff[tf] = 1);
        return ff
      }
      drawPixel(ff, tf, If, bf, ef, Lf) {
        const Ef = function(ff, tf, If) {
            const bf = ff - tf + (ff - If);
            return Math.max(.65, Math.min(1.2, .97 + .055 * bf))
          }(bf, ef === nf ? bf : ef, Lf === nf ? bf : Lf),
          af = this.get(If);
        ff[tf] = af[0] * Ef, ff[tf + 1] = af[1] * Ef, ff[tf + 2] = af[2] * Ef, ff[tf + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);