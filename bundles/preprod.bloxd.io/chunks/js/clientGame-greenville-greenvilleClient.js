export const id = 23;
export const ids = [23];
export const modules = {
  42034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Re,
      E: () => Ke,
      c: () => Xe,
      d: () => He,
      h: () => he,
      i: () => ue,
      j: () => le,
      k: () => se,
      m: () => Qe,
      q: () => xe,
      s: () => de,
      v: () => Ve,
      z: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(5008),
      ye = Ne(4402),
      Ye = Ne(29),
      te = Ne(6684);
    const le = 8,
      se = "InGameHeaderContainer",
      Qe = "TopRightElements",
      xe = "TopRightAlerts";

    function Re(ee) {
      const [Pe] = (0, qe.d)(), [Ne, ye] = (0, Me.useState)(!1);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = document.querySelector(`.${se}`),
          Ne = document.querySelector(`.${Qe}`),
          Me = () => {
            const Me = ee.getBoundingClientRect(),
              qe = Pe ? Pe.getBoundingClientRect().right : 0,
              Ye = Ne ? Ne.getBoundingClientRect().left : window.innerWidth,
              te = Me.left < qe + le,
              se = Me.right > Ye - le;
            ye(te || se)
          };
        Me();
        const qe = new ResizeObserver(Me);
        return qe.observe(ee), Pe && qe.observe(Pe), Ne && qe.observe(Ne), () => {
          qe.disconnect()
        }
      }), [ee, Pe]), Ne
    }
    const Le = `.InGameUi .${se}`,
      me = [Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = `.InGameUi .${Qe}`,
      ue = `${he} .${te.b}`,
      He = "cornerPushed",
      Xe = 1e3;

    function de(ee, Pe, Ne) {
      for (const Me of Ne) Pe.includes(Me) || ee.observe(Me);
      for (const Me of Pe) Ne.includes(Me) || ee.unobserve(Me);
      return Ne
    }

    function Ve(ee, Pe) {
      return Se(ee).some((ee => Ze(ee, Pe)))
    }

    function Fe(ee, Pe) {
      return Se(ee).some((ee => {
        var Ne;
        return ee.getBoundingClientRect().bottom > Pe.top && 0 !== (null === (Ne = ee.closest(`.${te.j}-exit`)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().height) && Ze(ee, Pe)
      }))
    }

    function Se(ee) {
      return Array.from(ee.querySelectorAll(`:scope > .${te.j} .NotificationToast`))
    }

    function Ze(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = new DOMMatrixReadOnly(getComputedStyle(ee).transform).m41;
      return Ne.width > 0 && Pe.left < Ne.right - Me + le && Pe.right > Ne.left - Me - le
    }
    const je = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = new ResizeObserver((() => {
          Se()
        }));
        Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
        let te = [],
          Re = null;

        function He(ee, Pe, Ne) {
          se((Me => Me.top === ee && Me.bottom === Pe && Me.belowToasts === Ne ? Me : {
            top: ee,
            bottom: Pe,
            belowToasts: Ne
          }))
        }

        function Fe(ee) {
          var Ne, Me;
          const qe = null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          return Math.ceil(ee + le / 2) - Math.round(qe)
        }

        function Se() {
          var Pe;
          const ye = ee.getBoundingClientRect(),
            Ye = Math.ceil(ye.bottom),
            se = function() {
              var ee, Pe;
              const Ne = me.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              Re = qe ? document.querySelector(ue) : null;
              const ye = null === (ee = Re) || void 0 === ee ? void 0 : ee.closest(he),
                Ye = null === (Pe = Re) || void 0 === Pe ? void 0 : Pe.closest(`.${xe}`);
              return te = de(Me, te, Re && ye && Ye ? [...Ne, Re, ye, Ye] : Ne), Ne
            }(),
            Qe = function(ee) {
              if (!Re) return null;
              const Pe = Re.getBoundingClientRect();
              return Pe.height <= 0 ? null : Ve(Re, ee) ? Fe(Pe.bottom) : null
            }(ye),
            Xe = se.filter((ee => {
              const Pe = ee.getBoundingClientRect();
              return Pe.width > 0 && Pe.height > 0 && ye.left < Pe.right + le && ye.right > Pe.left - le
            }));
          if (0 === Xe.length && !Ne) return void He(null, Ye, Qe);
          const Se = se.find((ee => ee.matches(Le)));
          He(Fe(Math.max(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.getBoundingClientRect().bottom) && void 0 !== Pe ? Pe : 0, ...Xe.map((ee => ee.getBoundingClientRect().bottom)))), Ye, Qe)
        }
        Qe.current = Se;
        const Ze = setInterval(Se, Xe);
        Se(), window.addEventListener("resize", Se);
        const je = (0, Ye.m)(ye.f, Se);
        return () => {
          Qe.current = null, Me.disconnect(), clearInterval(Ze), window.removeEventListener("resize", Se), je()
        }
      }), [ee, Pe, Ne, qe]), (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
      }), [te.top, te.belowToasts]), te
    }
  },
  42015: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => qe,
      j: () => ye
    });
    var Me = Ne(64);

    function qe(ee) {
      return te(ee, le)
    }

    function ye(ee) {
      return te(ee, se)
    }

    function Ye(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function te(ee, Pe) {
      const [, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        if (0 === ee) return;
        const Me = window.setInterval((() => {
          const Me = Pe(ee);
          Ne((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.endsAt) === ee && Pe.value === Me ? Pe : {
            endsAt: ee,
            value: Me
          }))
        }), 250);
        return () => {
          window.clearInterval(Me)
        }
      }), [ee, Pe]), Pe(ee)
    }

    function le(ee) {
      return (ee - performance.now()) / 1e3
    }

    function se(ee) {
      return Math.max(0, Math.ceil(le(ee)))
    }
  },
  42049: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    const Me = [{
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

    function qe(ee, Pe, Ne) {
      const qe = Math.abs(ee - Pe),
        ye = Date.now() - Ne;
      for (const Ye of Me)
        if (ee < Ye.maxDist) return qe >= Ye.hardUpdateDist || ye > Ye.timeBetweenSoftChecks && qe >= Ye.softUpdateDist;
      return !1
    }
  },
  42908: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(42916);
    async function qe() {
      const {
        averageColors: ee
      } = await Ne.e(10).then((() => Ne(39170)));
      return new Me.d(ee)
    }
  },
  66255: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le
    });
    var Me = Ne(42049),
      qe = Ne(1535),
      ye = Ne(1590),
      Ye = Ne(66031),
      te = Ne(66257);
    class le {
      constructor(ee, Pe) {
        var Ne;
        this.classes = ee, this.distanceKey = Pe, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.DL = !1, this.cX = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cX), null === (Ne = window.visualViewport) || void 0 === Ne || Ne.addEventListener("resize", this.cX)
      }
      bindMarker(ee) {
        const Pe = this.refs.get(ee);
        if (Pe) return Pe;
        const Ne = Pe => {
          var Me;
          null === (Me = this.markers.get(ee)) || void 0 === Me || Me.stopObserving(), this.markers.delete(ee), Pe && !this.DL ? (this.markers.set(ee, this.mount(Pe)), this.refs.set(ee, Ne)) : this.refs.delete(ee)
        };
        return this.refs.set(ee, Ne), Ne
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ee) {
        this.render = ee
      }
      update(ee, Pe, Ne, Me, qe) {
        const ye = this.markers.get(ee);
        ye && (ye.target ??= [0, 0, 0], ye.target[0] = Pe, ye.target[1] = Ne, ye.target[2] = Me, this.place(ye), this.Yq(ye, qe && Math.hypot(Pe - qe[0], Ne - qe[1], Me - qe[2])))
      }
      toggleClass(ee, Pe, Ne) {
        var Me;
        null === (Me = this.markers.get(ee)) || void 0 === Me || Me.root.classList.toggle(Pe, Ne)
      }
      dispose() {
        var ee;
        this.DL = !0, window.removeEventListener("resize", this.cX), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", this.cX);
        for (const Pe of this.markers.values()) Pe.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ee) {
        const {
          render: Pe,
          viewport: Ne
        } = this;
        if (!Pe || !ee.target) return;
        const Me = (50 - Pe.screenBandPct.y) / 100 * Ne.height,
          qe = {
            x: ee.halfSize.width + 8,
            top: ee.halfSize.height + 8,
            bottom: ee.halfSize.height + ee.labelsBelow + Me
          },
          ye = Pe.projectWorldPosToViewport(ee.target),
          le = null !== ye && void 0 !== ye ? ye : Pe.projectWorldPosToScreenPos(ee.target),
          se = (0, te.b)({
            x: le.x,
            y: le.y,
            text: ye
          }, qe, Ne);
        (0, Ye.d)(ee.root, Math.round(100 * se.x) / 100, Math.round(100 * se.y) / 100)
      }
      Yq(ee, Pe) {
        if (null === Pe) return void(null !== ee.metres && (ee.metres = null, ee.distance.textContent = ""));
        const Ne = Date.now();
        (null === ee.metres || (0, Me.e)(Pe, ee.metres, ee.metresShownAt)) && (ee.metres = Math.round(Pe), ee.metresShownAt = Ne, ee.distance.textContent = (0, qe.z)(ye.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ee.metres)
        }))
      }
      mount(ee) {
        const Pe = {
            root: ee,
            distance: ee.querySelector(`.${this.classes.distance}`),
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
          Ne = ee.querySelector(`.${this.classes.labels}`),
          Me = new ResizeObserver((() => {
            Pe.halfSize = {
              width: Math.max(ee.offsetWidth, Ne.offsetWidth) / 2,
              height: ee.offsetHeight / 2
            }, Pe.labelsBelow = Ne.offsetTop + Ne.offsetHeight - ee.offsetHeight, this.place(Pe)
          }));
        return Me.observe(ee, {
          box: "border-box"
        }), Me.observe(Ne, {
          box: "border-box"
        }), Pe.stopObserving = () => {
          Me.disconnect()
        }, Pe
      }
    }
  },
  65850: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => Ye,
      i: () => te,
      j: () => se,
      m: () => xe,
      n: () => Re,
      p: () => Qe
    });
    const Me = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qe = [0, 1, 2, 0, 2, 3],
      ye = [4, 5];

    function Ye(ee, Pe, Ne, Me, qe) {
      for (let Ye = 0; Ye < 6; Ye++) ye.includes(Ye) === qe && Le(ee, Pe, Ne, Me, Ye)
    }

    function te(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < 6; qe++) Le(ee, Pe, Ne, Me, qe)
    }

    function le(ee, Pe, Ne, Me, qe) {
      for (let ye = 0; ye < 3; ye++) {
        const [Ye, le] = [(ye + 1) % 3, (ye + 2) % 3];
        for (const se of [-1, 1])
          for (const Qe of [-1, 1]) {
            const xe = [Ne[0], Ne[1], Ne[2]];
            xe[Ye] += se * Me[Ye] / 2, xe[le] += Qe * Me[le] / 2;
            const Re = [qe, qe, qe];
            Re[ye] = Me[ye] + qe, te(ee, Pe, xe, Re)
          }
      }
    }

    function se(ee, Pe, Ne, ye, Ye) {
      for (let te = 0; te < 6; te++)
        for (const le of [0, 1]) {
          const [se, Qe, xe] = [le + 2, le + 1, (le + 3) % 4], Re = ee.length / 3;
          for (const [Pe, qe] of [
              [le, Qe],
              [se, Qe],
              [se, xe],
              [le, xe]
            ])
            for (let le = 0; le < 3; le++) {
              const se = Me[3 * (4 * te + Pe) + le],
                Qe = Me[3 * (4 * te + qe) + le];
              ee.push((se + (Qe - se) * Ye) * ye / 2 + Ne[le])
            }
          for (const ee of qe) Pe.push(Re + ee)
        }
    }

    function Qe(ee, Pe, Ne) {
      const Me = [Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2]],
        qe = [(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2],
        ye = [];
      for (let Ye = 0; Ye < 3; Ye++) {
        const te = (Ye + 1) % 3,
          le = (Ye + 2) % 3;
        for (const se of [ee[te], Pe[te]])
          for (const Qe of [ee[le], Pe[le]]) {
            const ee = [0, 0, 0],
              Pe = [Ne, Ne, Ne];
            ee[Ye] = qe[Ye], Pe[Ye] = Me[Ye] + Ne, ee[te] = se, ee[le] = Qe, ye.push([ee, Pe])
          }
      }
      return ye
    }

    function xe(ee, Pe, Ne) {
      const Me = Pe[0][0],
        qe = [],
        ye = [];
      for (const [Ye, le] of Pe) te(qe, ye, [Ye[0] - Me[0], Ye[1] - Me[1], Ye[2] - Me[2]], le);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Re(ee, Pe, Ne, Me) {
      const qe = [],
        ye = [];
      for (const [Ye, le, se, Qe, xe, Re] of Pe) te(qe, ye, [Qe + .5, xe + .5, Re + .5], [Ye, le, se]);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Le(ee, Pe, Ne, ye, Ye) {
      let [te, le, se] = Ne, [Qe, xe, Re] = ye;
      const Le = ee.length / 3;
      for (let qe = 4 * Ye; qe < 4 * Ye + 4; qe++) ee.push(Me[3 * qe] * Qe / 2 + te, Me[3 * qe + 1] * xe / 2 + le, Me[3 * qe + 2] * Re / 2 + se);
      for (const Me of qe) Pe.push(Le + Me)
    }
  },
  66014: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => te
    });
    var Me = Ne(459),
      qe = Ne(38923),
      ye = Ne(6316);

    function Ye(ee) {
      const Pe = (0, ye.c)(ee);
      return (0, Me.Ub)(ee, void 0 === Pe ? void 0 : (0, qe.displayNameOf)(Pe))
    }

    function te(ee, Pe) {
      return ee(Ye(Pe))
    }
  },
  66272: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => iY
    });
    const Me = ["market", "demolition", "mining", "woodcutting", "farming"];
    var qe = Ne(64),
      ye = Ne(29),
      Ye = Ne(66277),
      te = Ne(4295),
      le = Ne(4286),
      se = Ne(66255),
      Qe = Ne(4803);
    const xe = "greenvilleBackpackView";
    class Re {
      constructor(ee, Pe) {
        this.Dx = ee, this.onCentredBurst = Pe, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      qR(ee) {
        if ("hide" === ee[0]) this.view = null;
        else if ("show" === ee[0]) {
          var Pe, Ne;
          const [, Me, qe, ye, Ye] = ee;
          this.view = {
            bag: Me,
            capacity: qe,
            shardsPerItem: ye,
            pile: Ye.flatMap((ee => {
              let [Pe, Ne] = ee;
              return Array(Ne).fill(Pe)
            })),
            total: Ye.reduce(((ee, Pe) => {
              let [, Ne] = Pe;
              return ee + Ne
            }), 0),
            contents: Ye,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Pe = null === (Ne = this.view) || void 0 === Ne ? void 0 : Ne.unload) && void 0 !== Pe ? Pe : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ee[0]} with no backpack shown`);
          if ("unload" === ee[0]) {
            const Pe = this.view.total >= this.view.capacity && !(0, Qe.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ee[1],
                bursting: Pe
              }
            }, Pe && this.startBurst()
          } else {
            var Me, qe;
            const Pe = ee[1],
              Ne = this.view.contents.find((ee => {
                let [Ne] = ee;
                return Ne === Pe
              })),
              ye = this.view.contents.filter((ee => {
                let [Ne] = ee;
                return Ne !== Pe
              })),
              Ye = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Me ? Me : 0,
              te = null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne[2]) && void 0 !== qe ? qe : 0;
            "shard" === ee[0] ? this.view = {
              ...this.view,
              contents: [...ye, [Pe, Ye, te + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...ye, [Pe, Ye + 1, 0]],
              pile: [...this.view.pile, Pe],
              arrival: {
                item: Pe,
                token: ++this.arrivalToken,
                fromShards: te > 0
              }
            }
          }
        }
        this.Dx(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ee;
          this.burstTimer = null;
          const Pe = null === (ee = this.view) || void 0 === ee ? void 0 : ee.unload;
          Pe && (this.view = {
            ...this.view,
            unload: {
              ...Pe,
              bursting: !1
            }
          }, this.Dx(this.view))
        }), 900)
      }
    }
    var Le = Ne(1373),
      me = Ne.n(Le),
      he = Ne(41984),
      ue = Ne(2814),
      He = Ne(5353),
      Xe = Ne(1966);
    const de = Ne.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const Ve = Ne.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var Fe = Ne(1411);
    const Se = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: de,
          front: Ve
        }
      },
      Ze = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      je = (0, qe.forwardRef)((function(ee, Pe) {
        let {
          bag: Ne,
          contents: Me,
          pile: qe,
          capacity: ye,
          full: Ye,
          children: te
        } = ee;
        const le = Se[Ne];
        return (0, Fe.jsxs)("div", {
          ref: Pe,
          className: me()("GreenvilleBackpackBag", le.className, {
            Full: Ye
          }),
          children: [te, (0, Fe.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: le.back,
            alt: "",
            draggable: !1
          }), "rucksack" === Ne && (0, Fe.jsx)(ze, {
            contents: Me,
            capacity: ye
          }), "basket" === Ne && (0, Fe.jsx)(We, {
            pile: qe
          }), null !== le.front && (0, Fe.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: le.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Ke() {
      for (const {
          back: ee,
          front: Pe
        }
        of Object.values(Se))
        for (const Ne of null === Pe ? [ee] : [ee, Pe]) {
          const ee = new Image;
          ee.src = Ne, ee.decode().catch((ee => {
            console.error("[greenville] bag art failed to load", Ne, ee)
          }))
        }
    }

    function ze(ee) {
      let {
        contents: Pe,
        capacity: Ne
      } = ee;
      const Me = [...Pe].sort(((ee, Pe) => {
        let [Ne] = ee, [Me] = Pe;
        return Ne.localeCompare(Me)
      }));
      let qe = 0;
      return (0, Fe.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: Me.map((ee => {
          let [Pe, Me] = ee;
          const ye = Math.min(1 - qe, Me / Ne),
            Ye = (0, Fe.jsx)(ke, {
              item: Pe,
              below: qe,
              share: ye
            }, Pe);
          return qe += ye, Ye
        }))
      })
    }

    function We(ee) {
      let {
        pile: Pe
      } = ee;
      return (0, Fe.jsx)(Fe.Fragment, {
        children: Pe.map(((ee, Pe) => {
          const [Ne, Me, qe] = Ze[Pe];
          return (0, Fe.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${Ne}%`,
              top: `${Me}%`,
              rotate: `${qe}deg`
            },
            children: (0, Fe.jsx)(ue.c, {
              itemName: ee,
              amount: 0
            })
          }, Pe)
        }))
      })
    }
    const ke = (0, qe.memo)((function(ee) {
      let {
        item: Pe,
        below: Ne,
        share: Me
      } = ee;
      return (0, Fe.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Ne})`,
          height: `calc(var(--rise) * ${Me} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ee, Ne) => (0, Fe.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, Fe.jsx)(ue.c, {
            itemName: Pe,
            amount: 0
          })
        }, Ne)))
      })
    }));
    var De = Ne(80),
      Je = Ne(23),
      ve = Ne(2614),
      pe = Ne(1535);
    const Ae = [{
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

    function ne(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = Pe.left + Pe.width / 2 - (Ne.left + Ne.width / 2);
      return ee.animate([{
        transform: `translate(${Me}px, ${Pe.bottom-Ne.bottom}px) scale(${Pe.width/Ne.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ue(ee) {
      let {
        view: Pe,
        bursting: Ne,
        leaving: Me,
        bagRef: ye,
        cornerBag: Ye,
        leftFrom: te
      } = ee;
      const {
        t: le
      } = (0, pe.D)(), {
        isTouchScreen: se
      } = (0, Je.m)(["isTouchScreen"]), xe = (0, qe.useRef)(null), Re = (0, qe.useRef)(Ne).current;
      return (0, qe.useLayoutEffect)((() => {
        const ee = xe.current,
          Pe = Re || (0, Qe.b)() ? null : ne(ee, Ye.current.getBoundingClientRect());
        return () => {
          te.current = ee.getBoundingClientRect(), null === Pe || void 0 === Pe || Pe.cancel()
        }
      }), [Re, Ye, te]), (0, qe.useLayoutEffect)((() => {
        if (!Ne || (0, Qe.b)()) return;
        const ee = ye.current.animate(Ae, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ee.cancel()
        }
      }), [Ne, ye]), (0, De.createPortal)((0, Fe.jsxs)("div", {
        className: me()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Pe.bag,
          Bursting: Ne,
          Leaving: Me
        }),
        role: "status",
        children: [(0, Fe.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: le("basket" === Pe.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, Fe.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, Fe.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, Fe.jsx)("div", {
            ref: xe,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, Fe.jsx)(je, {
              ref: ye,
              bag: Pe.bag,
              contents: Pe.contents,
              pile: Pe.pile,
              capacity: Pe.capacity,
              full: !Ne
            })
          })]
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Pe.bag && le("greenvilleGame:basketReturnClerk"), "rucksack" === Pe.bag && se && le("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Pe.bag && !se && (0, Fe.jsxs)(Fe.Fragment, {
            children: [(0, Fe.jsx)(ve.e, {
              noaAction: "SpecialAction2"
            }), le("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var we = Ne(2640),
      Ee = Ne(66280);
    const Te = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let oe = 1;

    function ge(ee) {
      let {
        x: Pe,
        y: Ne
      } = ee;
      return {
        x: Math.min(Math.max(Pe, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Ne, 32), window.innerHeight - 32)
      }
    }

    function Ge(ee) {
      let {
        unload: Pe,
        from: Ne
      } = ee;
      const Me = (0, He.b)(),
        [ye, Ye] = (0, qe.useState)([]),
        [te, le] = (0, qe.useState)([]),
        se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)(null === Pe || void 0 === Pe ? void 0 : Pe.token);
      (0, qe.useLayoutEffect)((() => {
        if (null !== Pe && Pe.token !== xe.current && (xe.current = Pe.token, !Me && !(0, Qe.b)())) {
          const ee = function(ee, Pe) {
            const Ne = Math.max(1, Math.min(4, Math.floor(14 / ee.items.length))),
              Me = [];
            for (const [ye, Ye] of ee.items) {
              const ee = Math.min(Ye, Ne);
              for (let Pe = 0; Pe < ee; Pe++) Me.push({
                item: ye,
                gain: Pe === ee - 1 ? Ye : null
              })
            }
            const qe = {
              x: Pe.left + Pe.width / 2,
              y: Pe.top + .55 * Pe.height
            };
            return Me.map(((ee, Ne) => {
              let {
                item: ye,
                gain: Ye
              } = ee;
              const te = (240 * (Ne + .5) / Me.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                le = Pe.height * (.6 + .35 * Math.random());
              return {
                id: oe++,
                item: ye,
                order: Ne,
                from: qe,
                burstTo: ge({
                  x: qe.x + Math.cos(te) * le,
                  y: qe.y + Math.sin(te) * le
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Ye
              }
            }))
          }(Pe, Ne.current.getBoundingClientRect());
          Ye((Pe => [...Pe, ...ee]))
        }
      }), [Pe]), (0, qe.useEffect)((() => () => {
        var ee;
        null === (ee = se.current) || void 0 === ee || ee.cancel()
      }), []);
      const Re = (0, qe.useCallback)(((ee, Pe) => {
          var Ne;
          null !== Pe && void 0 !== Pe && Pe.slot && (null === (Ne = se.current) || void 0 === Ne || Ne.cancel(), se.current = Pe.element.animate(Te, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Pe && null !== ee.gain) {
            const Ne = Pe.element.getBoundingClientRect(),
              Me = {
                id: ee.id,
                item: ee.item,
                count: ee.gain,
                at: {
                  x: Ne.left + Ne.width / 2,
                  y: Ne.top
                }
              };
            le((ee => [...ee, Me]))
          }
          Ye((Pe => Pe.filter((Pe => Pe.id !== ee.id))))
        }), []),
        Le = (0, qe.useCallback)((ee => {
          le((Pe => Pe.filter((Pe => Pe.id !== ee))))
        }), []);
      return (0, De.createPortal)((0, Fe.jsxs)(Fe.Fragment, {
        children: [ye.map((ee => (0, Fe.jsx)(Be, {
          flight: ee,
          onLanded: Re
        }, ee.id))), te.map((ee => (0, Fe.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ee.at.x,
            top: ee.at.y
          },
          onAnimationEnd: () => {
            Le(ee.id)
          },
          children: ["+", ee.count, (0, Fe.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, Fe.jsx)(ue.c, {
              itemName: ee.item,
              amount: 0
            })
          })]
        }, ee.id)))]
      }), document.body)
    }

    function re(ee, Pe, Ne) {
      let {
        x: Me,
        y: qe
      } = ee;
      return `translate(${Me}px, ${qe}px) scale(${Pe}) rotate(${Ne}deg)`
    }

    function Be(ee) {
      let {
        flight: Pe,
        onLanded: Ne
      } = ee;
      const Me = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        const {
          from: ee,
          burstTo: qe,
          spinDeg: ye,
          order: Ye
        } = Pe, te = Me.current, le = te.animate([{
          transform: re(ee, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: re(qe, 1.3, ye),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Ye,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let se = null;
        return le.onfinish = () => {
          const ee = function(ee) {
            const Pe = we.gameBridge.latest("hotbar").items.findIndex((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.name) === ee)),
              Ne = -1 === Pe ? null : (0, Ee.c)(Pe);
            if (null !== Ne) return {
              element: Ne,
              slot: !0
            };
            const Me = document.querySelector(".HotBar");
            return null === Me ? null : {
              element: Me,
              slot: !1
            }
          }(Pe.item);
          if (null === ee) return void Ne(Pe, null);
          const Me = ee.element.getBoundingClientRect();
          se = te.animate([{
            transform: re(qe, 1.3, ye),
            easing: "ease-out"
          }, {
            transform: re({
              x: qe.x,
              y: qe.y - 24
            }, 1.4, 1.1 * ye),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: re({
              x: Me.left + Me.width / 2,
              y: Me.top + Me.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Ye,
            fill: "both"
          }), se.onfinish = () => {
            Ne(Pe, ee)
          }
        }, () => {
          le.onfinish = null, le.cancel(), null !== se && (se.onfinish = null, se.cancel())
        }
      }), [Pe, Ne]), (0, Fe.jsx)("div", {
        ref: Me,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, Fe.jsx)(ue.c, {
          itemName: Pe.item,
          amount: 0
        })
      })
    }
    const Ce = 1800,
      fe = [{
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
      Ie = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let ie = 1;

    function Oe(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(xe, null), (0, qe.useEffect)(Ke, []);
      const Ne = Pe.getView();
      return null === Ne ? null : (0, Fe.jsx)(he.f, {
        placement: "bottomLeft",
        children: (0, Fe.jsx)(ce, {
          view: Ne
        })
      })
    }

    function ce(ee) {
      let {
        view: Pe
      } = ee;
      const Ne = (0, He.b)(),
        [Me, ye] = (0, qe.useState)([]),
        Ye = (0, qe.useRef)(null),
        te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null),
        se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)([]),
        Re = (0, qe.useRef)({
          arrival: Pe.arrival,
          showToken: Pe.showToken
        }),
        {
          arrival: Le,
          showToken: he,
          unload: Xe
        } = Pe,
        de = null !== Xe && Xe.bursting;
      (0, qe.useLayoutEffect)((() => {
        var ee;
        if (he !== Re.current.showToken) ye([]);
        else if (null !== Le && Le.token !== (null === (ee = Re.current.arrival) || void 0 === ee ? void 0 : ee.token) && !(0, Qe.b)()) {
          const ee = {
            id: ie++,
            item: Le.item,
            fromShards: Le.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          ye((Pe => Pe.length < 6 ? [...Pe, ee] : Pe))
        }
        Re.current = {
          arrival: Le,
          showToken: he
        }
      }), [Le, he]), (0, qe.useEffect)((() => () => {
        for (const ee of xe.current) ee.cancel()
      }), []);
      const Ve = (0, qe.useCallback)((() => {
          for (const ee of xe.current) ee.cancel();
          xe.current = [Ye.current.animate(fe, {
            duration: 300,
            easing: "ease-out"
          }), se.current.animate(Ie, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Se = (0, qe.useCallback)((ee => {
          ye((Pe => Pe.filter((Pe => Pe.id !== ee)))), Ve()
        }), [Ve]),
        Ze = Pe.total - Me.length,
        Ke = Ze >= Pe.capacity,
        ze = function(ee) {
          const [Pe, Ne] = (0, qe.useState)(null);
          return (0, qe.useLayoutEffect)((() => {
            if (!ee) return void Ne(null);
            Ne("shown");
            const Pe = window.setTimeout((() => {
                Ne("leaving")
              }), Ce),
              Me = window.setTimeout((() => {
                Ne(null)
              }), 2050);
            return () => {
              window.clearTimeout(Pe), window.clearTimeout(Me)
            }
          }), [ee]), Pe
        }("basket" === Pe.bag && Ke),
        We = !Ne && ("basket" === Pe.bag ? null !== ze : Ke || de);
      (0, qe.useLayoutEffect)((() => {
        const ee = le.current;
        if (We || null === ee) return;
        if (le.current = null, (0, Qe.b)()) return;
        const Pe = ne(Ye.current, ee);
        return () => {
          Pe.cancel()
        }
      }), [We]);
      const ke = Pe.contents.map((ee => {
          let [Ne, qe, ye] = ee;
          const Ye = Me.filter((ee => ee.item === Ne)),
            te = Ye.some((ee => ee.fromShards));
          return [Ne, qe - Ye.length, te ? Pe.shardsPerItem : ye]
        })),
        De = ke.filter((ee => {
          let [, Pe, Ne] = ee;
          return Pe > 0 || Ne > 0
        })).reverse().slice(0, 4);
      return (0, Fe.jsxs)("div", {
        className: me()("GreenvilleBackpack", {
          Basket: "basket" === Pe.bag,
          Away: We
        }),
        children: [(0, Fe.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, Fe.jsx)("span", {
            ref: se,
            className: me()("GreenvilleBackpackTotal", {
              Full: Ke
            }),
            children: Ze
          }), (0, Fe.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Pe.capacity]
          })]
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, Fe.jsx)(je, {
            ref: Ye,
            bag: Pe.bag,
            contents: ke,
            pile: Pe.pile.slice(0, Pe.pile.length - Me.length),
            capacity: Pe.capacity,
            full: Ke,
            children: Me.map((ee => (0, Fe.jsx)(be, {
              drop: ee,
              onLanded: Se
            }, ee.id)))
          }), We && (0, Fe.jsx)(Ue, {
            view: Pe,
            bursting: de,
            leaving: "leaving" === ze,
            bagRef: te,
            cornerBag: Ye,
            leftFrom: le
          }), (0, Fe.jsx)(Ge, {
            unload: Xe,
            from: We ? te : Ye
          }), (0, Fe.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: De.length > 0 && (0, Fe.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: De.map((ee => {
                let [Ne, Me, qe] = ee;
                return (0, Fe.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, Fe.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, Fe.jsx)(ue.c, {
                      itemName: Ne,
                      amount: 0
                    })
                  }), Me > 0 && (0, Fe.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Me]
                  }), qe > 0 && (0, Fe.jsx)(ae, {
                    shards: qe,
                    shardsPerItem: Pe.shardsPerItem
                  })]
                }, Ne)
              }))
            })
          })]
        })]
      })
    }

    function ae(ee) {
      let {
        shards: Pe,
        shardsPerItem: Ne
      } = ee;
      return (0, Fe.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Ne
        }, ((ee, Ne) => (0, Fe.jsx)("span", {
          className: me()("GreenvilleBackpackShard", {
            Filled: Ne < Pe
          })
        }, Ne)))
      })
    }

    function be(ee) {
      let {
        drop: Pe,
        onLanded: Ne
      } = ee;
      const Me = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        const {
          driftEm: ee,
          spinDeg: qe
        } = Pe, ye = Me.current.animate([{
          transform: `translate(${ee}em, -3.2em) rotate(${qe}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ee}em, -2.4em) rotate(${.7*qe}deg) scale(1.1)`,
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
        return ye.onfinish = () => {
          Ne(Pe.id)
        }, () => {
          ye.onfinish = null, ye.cancel()
        }
      }), [Pe, Ne]), (0, Fe.jsx)("div", {
        ref: Me,
        className: "GreenvilleBackpackFalling",
        children: (0, Fe.jsx)(ue.c, {
          itemName: Pe.item,
          amount: 0
        })
      })
    }
    var eP = Ne(38953),
      PP = Ne(4262),
      NP = Ne(1623),
      MP = Ne(4631);
    const qP = "gold",
      yP = "Gold Coin";

    function YP() {
      var ee, Pe;
      return null !== (ee = null === (Pe = (0, PP.j)("currencyAmounts")) || void 0 === Pe ? void 0 : Pe[qP].amount) && void 0 !== ee ? ee : 0
    }
    const tP = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      lP = [{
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
    let sP = 1;

    function QP(ee) {
      var Pe;
      let {
        sounds: Ne
      } = ee;
      const Me = null === (Pe = (0, PP.j)("currencyAmounts")) || void 0 === Pe ? void 0 : Pe[qP];
      return !Me || Me.hidden ? null : (0, Fe.jsx)(xP, {
        gold: Me.amount,
        sounds: Ne
      })
    }

    function xP(ee) {
      let {
        gold: Pe,
        sounds: Ne
      } = ee;
      const Me = (0, He.b)(),
        [ye, Ye] = (0, qe.useState)([]),
        te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null),
        se = (0, qe.useRef)(null),
        xe = (0, qe.useRef)(null),
        Re = (0, qe.useRef)(Pe);
      (0, qe.useLayoutEffect)((() => {
        const ee = Pe - Re.current;
        if (Re.current = Pe, !(ee <= 0) && (Ne.onGain(), !Me && !(0, Qe.b)())) {
          const Pe = function(ee) {
            const Pe = Math.max(1, Math.min(8, Math.floor(ee))),
              Ne = Math.floor(ee / Pe),
              Me = [];
            for (let qe = 0; qe < Pe; qe++) {
              const ye = -Math.PI / 2 + (1 === Pe ? 0 : 2.4 * (qe / (Pe - 1) - .5)) + .3 * (Math.random() - .5),
                Ye = 40 + 35 * Math.random();
              Me.push({
                id: sP++,
                burst: {
                  x: Math.cos(ye) * Ye,
                  y: Math.sin(ye) * Ye
                },
                gold: qe === Pe - 1 ? ee - Ne * (Pe - 1) : Ne,
                delayMs: 45 * qe,
                step: qe,
                steps: Pe
              })
            }
            return Me
          }(ee);
          Ye((ee => [...ee, ...Pe.slice(0, Math.max(0, 24 - ee.length))]))
        }
      }), [Pe]), (0, qe.useEffect)((() => () => {
        var ee;
        null === (ee = se.current) || void 0 === ee || ee.cancel()
      }), []), (0, qe.useLayoutEffect)((() => () => {
        MP.f.setInFlight(qP, 0)
      }), []);
      const Le = (0, qe.useCallback)(((ee, Pe) => {
          xe.current = Pe, Ne.onCoinLanded(ee.step, ee.steps), Ye((Pe => Pe.filter((Pe => {
            let {
              id: Ne
            } = Pe;
            return Ne !== ee.id
          }))))
        }), [Ne]),
        me = ye.length,
        he = (0, qe.useRef)(me);
      (0, qe.useEffect)((() => {
        var ee, Pe;
        me < he.current && (null === (ee = se.current) || void 0 === ee || ee.cancel(), se.current = (null !== (Pe = xe.current) && void 0 !== Pe ? Pe : te.current).animate(0 === me ? lP : tP, {
          duration: 0 === me ? 380 : 160,
          easing: "ease-out"
        }));
        he.current = me
      }), [me]);
      const Xe = ye.reduce(((ee, Pe) => ee + Pe.gold), 0);
      return (0, qe.useLayoutEffect)((() => {
        MP.f.setInFlight(qP, Xe)
      }), [Xe]), (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(NP.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, Fe.jsxs)("div", {
            ref: te,
            className: "GreenvilleGoldPurseBody",
            children: [(0, Fe.jsx)("span", {
              ref: le,
              className: "GreenvilleGoldPurseIcon",
              children: (0, Fe.jsx)(ue.c, {
                itemName: yP,
                amount: 0
              })
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, eP.e)(Math.max(0, Pe - Xe))
            })]
          })
        }), (0, De.createPortal)(ye.map((ee => (0, Fe.jsx)(RP, {
          coin: ee,
          target: le,
          onLanded: Le
        }, ee.id))), document.body)]
      })
    }

    function RP(ee) {
      let {
        coin: Pe,
        target: Ne,
        onLanded: Me
      } = ee;
      const ye = (0, qe.useRef)(null),
        [Ye] = (0, qe.useState)((() => MP.f.getLanding(qP))),
        [te, le] = (0, qe.useState)(null !== Ye);
      return (0, qe.useEffect)((() => {
        const ee = (null !== Ye && void 0 !== Ye ? Ye : Ne.current).getBoundingClientRect(),
          {
            burst: qe
          } = Pe,
          te = window.innerWidth / 2,
          se = window.innerHeight / 2,
          Qe = ee.left + ee.width / 2,
          xe = ee.top + ee.height / 2,
          Re = ye.current.animate([{
            transform: `translate(${te}px, ${se}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${te+.7*qe.x}px, ${se+.7*qe.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${te+qe.x}px, ${se+qe.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${te+qe.x}px, ${se+qe.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Qe}px, ${xe}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Pe.delayMs,
            fill: "both"
          });
        let Le = Re;
        Le.onfinish = () => {
          Me(Pe, Ye)
        };
        const me = MP.f.subscribe((() => {
          var ee;
          if (null === Ye || Le !== Re || MP.f.hasLanding(qP, Ye)) return;
          const qe = Ne.current.getBoundingClientRect();
          Re.commitStyles(), Le = ye.current.animate([{
            transform: `translate(${qe.left+qe.width/2}px, ${qe.top+qe.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Pe.delayMs - Number(null !== (ee = Re.currentTime) && void 0 !== ee ? ee : 0)),
            easing: "ease-in",
            fill: "both"
          }), Le.onfinish = () => {
            Me(Pe, null)
          }, Re.onfinish = null, Re.cancel(), le(!1)
        }));
        return () => {
          me(), Le.onfinish = null, Le.cancel()
        }
      }), [Pe, Ne, Ye, Me]), (0, Fe.jsx)("div", {
        ref: ye,
        className: me()("GreenvilleGoldCoin", {
          IntoMenu: te
        }),
        children: (0, Fe.jsx)(ue.c, {
          itemName: yP,
          amount: 0
        })
      })
    }
    var LP = Ne(46244);
    class mP {
      constructor(ee) {
        this.onTimedOut = ee, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LP.e;
        this.timer ??= setTimeout(this.onTimeout, ee)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class hP {
      constructor(ee, Pe) {
        this.send = ee, this.onAnswersTimedOut = Pe, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ee = performance.now();
          for (; this.unanswered.length > 0 && ee - this.unanswered[0].sentAtMs >= LP.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new mP(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ee => {
          let {
            request: Pe
          } = ee;
          return Pe
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(ee) {
        const Pe = this.nextId++;
        this.unanswered.push({
          request: ee,
          id: Pe,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ee, Pe)
      }
      takeAnswer(ee) {
        const Pe = this.unanswered.findIndex((Pe => Pe.id === ee));
        if (-1 === Pe) return null;
        const {
          request: Ne
        } = this.unanswered[Pe];
        return this.unanswered.splice(0, Pe + 1), this.waitForOldest(), Ne
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + LP.e - performance.now()))
      }
    }
    class uP {
      constructor(ee, Pe, Ne) {
        this.confirmed = ee, this.send = Pe, this.onAnswersTimedOut = Ne, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new mP(this.onAnswerTimeout)
      }
      confirm(ee) {
        this.confirmed = ee
      }
      getLastPending() {
        var ee, Pe;
        return null !== (ee = this.held) && void 0 !== ee ? ee : null === (Pe = this.sent) || void 0 === Pe ? void 0 : Pe.JL
      }
      getLatest() {
        var ee;
        return null !== (ee = this.getLastPending()) && void 0 !== ee ? ee : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(ee) {
        void 0 === this.sent ? this.sendPick(ee) : this.held = ee
      }
      takeAnswer(ee, Pe) {
        var Ne;
        this.confirmed = Pe, ee === (null === (Ne = this.sent) || void 0 === Ne ? void 0 : Ne.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ee) {
        this.sent = {
          JL: ee,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ee, this.sent.id)
      }
      sendHeld() {
        const ee = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ee && ee !== this.confirmed && (this.sendPick(ee), !0)
      }
    }
    class HP {
      constructor(ee, Pe, Ne) {
        this.closed = ee, this.Dx = Pe, this.menu = Ne, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ee
      }
      getView() {
        return this.view
      }
      show(ee) {
        this.set(ee), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ee) {
        this.view = ee, this.Dx(ee)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const XP = "greenvilleDepotView",
      dP = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class VP extends HP {
      constructor(ee, Pe, Ne) {
        super(dP, ee, Pe), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.JL = ee => {
          const Pe = this.getView();
          ee !== Pe.picked && (this.picks.push(ee), this.set({
            ...Pe,
            picked: ee,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            picked: this.picks.getLatest()
          })
        }, this.picks = new uP(0, Ne, this.onAnswersTimedOut)
      }
      qR(ee) {
        if ("openDepot" === ee[0]) {
          const Pe = ee[4];
          null !== Pe && this.picks.takeAnswer(Pe, ee[2]);
          const Ne = this.getView();
          if (null !== Pe && !Ne.open) return;
          this.picks.confirm(ee[2]);
          const Me = this.picks.getLatest(),
            qe = !Ne.open;
          this.show({
            open: !0,
            explosives: ee[1],
            picked: Me,
            selected: qe ? Me : Ne.selected,
            level: ee[3],
            line: qe ? "demolitionDepotIntro" : Ne.line
          })
        } else "closeDepot" !== ee[0] && "hide" !== ee[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var FP = Ne(1874),
      SP = Ne(1974),
      ZP = Ne(38923),
      jP = Ne(6316),
      KP = Ne(2610),
      zP = Ne(7031);

    function WP(ee) {
      var Pe;
      let {
        item: Ne,
        className: Me
      } = ee;
      return (0, Fe.jsx)(KP.b, {
        className: Me,
        text: null !== (Pe = (0, ZP.displayNameOf)((0, jP.c)(Ne))) && void 0 !== Pe ? Pe : Ne
      })
    }

    function kP(ee) {
      let {
        item: Pe
      } = ee;
      return (0, Fe.jsx)(ue.c, {
        itemName: Pe,
        amount: 0
      })
    }

    function DP(ee) {
      let {
        open: Pe,
        onDismiss: Ne,
        title: Me,
        className: qe,
        headerExtra: ye,
        tabs: Ye,
        status: te,
        children: le
      } = ee;
      const se = `${qe}Title`;
      return (0, Fe.jsx)(zP.c, {
        show: Pe,
        close: Ne,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, Fe.jsxs)("section", {
          className: me()("GreenvilleBoard", qe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": se,
          children: [(0, Fe.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, Fe.jsx)("h2", {
              id: se,
              className: "VisuallyHidden",
              children: Me
            }), ye, (0, Fe.jsx)(SP.l, {
              onClick: Ne
            })]
          }), Ye, (0, Fe.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: le
          }), te && (0, Fe.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: te.speaker
            }), te.line]
          })]
        })
      })
    }

    function JP(ee) {
      let {
        tabs: Pe,
        selected: Ne,
        onSelect: Me
      } = ee;
      return (0, Fe.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Pe.map((ee => {
          const Pe = ee.id === Ne;
          return (0, Fe.jsxs)("button", {
            type: "button",
            className: me()("GreenvilleBoardTab", {
              Selected: Pe
            }),
            "aria-pressed": Pe,
            "data-pad-tab": !0,
            "data-pad-selected": Pe ? "true" : void 0,
            onClick: () => {
              Me(ee.id)
            },
            children: [ee.label, ee.badge]
          }, ee.id)
        }))
      })
    }

    function vP(ee) {
      let {
        className: Pe,
        roomy: Ne = !1,
        children: Me
      } = ee;
      return (0, Fe.jsx)("div", {
        className: me()("GreenvilleBoardTiles", Pe, {
          Roomy: Ne
        }),
        style: Ne ? {
          "--tile-columns": (ye = qe.Children.count(Me), ye <= 3 ? ye : Math.min(4, Math.ceil(ye / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Me
      });
      var ye
    }

    function pP(ee) {
      let {
        icon: Pe,
        name: Ne,
        selected: Me,
        locked: qe = !1,
        className: ye,
        onSelect: Ye,
        children: te
      } = ee;
      return (0, Fe.jsxs)("button", {
        type: "button",
        className: me()("GreenvilleBoardTile", ye, {
          Selected: Me,
          Locked: qe
        }),
        "aria-pressed": Me,
        "data-pad-default-focus": Me || void 0,
        onClick: Ye,
        children: [(0, Fe.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Pe
        }), (0, Fe.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Ne
        }), te]
      })
    }

    function AP(ee) {
      let {
        icon: Pe,
        name: Ne,
        badges: Me,
        children: qe
      } = ee;
      return (0, Fe.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, Fe.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, Fe.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Pe
            })
          }), (0, Fe.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, Fe.jsx)("h3", {
              children: Ne
            }), Me && (0, Fe.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Me
            })]
          })]
        }), qe]
      })
    }

    function nP(ee) {
      let {
        level: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, Fe.jsx)(FP.b, {
          name: "lock"
        }), Ne("greenvilleGame:boardLevelBadge", {
          level: Pe
        })]
      })
    }

    function UP() {
      const {
        t: ee
      } = (0, pe.D)();
      return (0, Fe.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:demolitionDepotPicked")
      })
    }

    function wP(ee) {
      let {
        line: Pe,
        picked: Ne,
        level: Me
      } = ee;
      const qe = Pe[3];
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [Ne && (0, Fe.jsx)(UP, {}), qe > Me && (0, Fe.jsx)(nP, {
          level: qe
        })]
      })
    }

    function EP(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = Pe.selected, ye = Pe.explosives[qe], [Ye, te, le, se, Qe] = ye, xe = qe === Pe.picked, Re = se > Pe.level;
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(kP, {
          item: Ye
        }),
        name: Me(`greenvilleGame:${te}`),
        badges: Re && (0, Fe.jsx)(nP, {
          level: se
        }),
        children: [(0, Fe.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Me(`greenvilleGame:${le}`)
        }), (0, Fe.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Me("greenvilleGame:demolitionDepotMaxLive", {
            count: Qe
          })
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [xe && (0, Fe.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Me("greenvilleGame:demolitionDepotPicked")
          }), !xe && (0, Fe.jsx)(SP.e, {
            disabled: Re,
            onClick: () => {
              Ne.JL(qe)
            },
            children: Me("greenvilleGame:demolitionDepotLoad")
          }), Re && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:demolitionDepotLocked", {
              level: se
            })
          })]
        })]
      })
    }

    function TP(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Xe.k)(XP, Pe.getView()),
        {
          t: Me
        } = (0, pe.D)();
      return 0 === Ne.explosives.length ? null : (0, Fe.jsxs)(DP, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, Fe.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Me("greenvilleGame:demolitionDepotLevel", {
            level: Ne.level
          })
        }),
        status: {
          speaker: Me("greenvilleGame:demolitionGrubnikName"),
          line: Me(`greenvilleGame:${Ne.line}`)
        },
        children: [(0, Fe.jsx)(vP, {
          roomy: !0,
          children: Ne.explosives.map(((ee, qe) => {
            const [ye, Ye, te, le, se] = ee;
            return (0, Fe.jsxs)(pP, {
              icon: (0, Fe.jsx)(kP, {
                item: ye
              }),
              name: Me(`greenvilleGame:${Ye}`),
              selected: qe === Ne.selected,
              locked: le > Ne.level,
              className: me()("GreenvilleDepotCrate", {
                Picked: qe === Ne.picked
              }),
              onSelect: () => {
                Pe.select(qe)
              },
              children: [(0, Fe.jsx)(wP, {
                line: ee,
                picked: qe === Ne.picked,
                level: Ne.level
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Me("greenvilleGame:demolitionDepotMaxLive", {
                  count: se
                })
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Me(`greenvilleGame:${te}`)
              })]
            }, ye)
          }))
        }), (0, Fe.jsx)(EP, {
          view: Ne,
          controller: Pe
        })]
      })
    }
    const oP = "greenvilleGarageView",
      gP = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class GP extends HP {
      constructor(ee, Pe, Ne) {
        super(gP, ee, Pe), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.JL = ee => {
          ee !== this.picks.getLastPending() && (this.picks.push(ee), this.set({
            ...this.getView(),
            out: ee,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new uP(null, Ne, this.onAnswersTimedOut)
      }
      qR(ee) {
        if ("open" === ee[0]) {
          var Pe;
          const Ne = ee[3];
          null !== Ne && this.picks.takeAnswer(Ne, ee[2]);
          const Me = this.getView();
          if (null !== Ne && !Me.open) return;
          this.picks.confirm(ee[2]);
          const qe = ee[1],
            ye = this.picks.getLatest(),
            Ye = !Me.open;
          this.show({
            open: !0,
            cars: qe,
            out: ye,
            awaiting: !this.picks.isEmpty(),
            selected: Ye ? null !== (Pe = null !== ye && void 0 !== ye ? ye : qe[0]) && void 0 !== Pe ? Pe : null : Me.selected,
            line: Ye ? "dealershipGarageIntro" : Me.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function rP() {
      const {
        t: ee
      } = (0, pe.D)();
      return (0, Fe.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:dealershipGarageOut")
      })
    }

    function BP(ee) {
      let {
        car: Pe,
        out: Ne,
        awaiting: Me,
        controller: qe
      } = ee;
      const {
        t: ye
      } = (0, pe.D)();
      return (0, Fe.jsx)(AP, {
        icon: (0, Fe.jsx)(kP, {
          item: Pe
        }),
        name: (0, Fe.jsx)(WP, {
          item: Pe
        }),
        children: (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ne && (0, Fe.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: ye("greenvilleGame:dealershipGarageOut")
          }), (0, Fe.jsx)(SP.e, {
            disabled: Ne && Me,
            onClick: () => {
              qe.JL(Pe)
            },
            children: ye(Ne ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function CP(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Xe.k)(oP, Pe.getView()),
        {
          t: Me
        } = (0, pe.D)(),
        qe = 0 === Ne.cars.length;
      return (0, Fe.jsxs)(DP, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Me("greenvilleGame:dealershipDelName"),
          line: Me(qe ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Ne.line}`)
        },
        children: [!qe && (0, Fe.jsx)(vP, {
          roomy: !0,
          children: Ne.cars.map((ee => {
            const Me = ee === Ne.out;
            return (0, Fe.jsx)(pP, {
              icon: (0, Fe.jsx)(kP, {
                item: ee
              }),
              name: (0, Fe.jsx)(WP, {
                item: ee
              }),
              selected: ee === Ne.selected,
              className: me()("GreenvilleGarageBay", {
                Out: Me
              }),
              onSelect: () => {
                Pe.select(ee)
              },
              children: Me && (0, Fe.jsx)(rP, {})
            }, ee)
          }))
        }), null !== Ne.selected && (0, Fe.jsx)(BP, {
          car: Ne.selected,
          out: Ne.selected === Ne.out,
          awaiting: Ne.awaiting,
          controller: Pe
        })]
      })
    }
    const fP = {
        kind: "intro"
      },
      IP = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: fP
      };

    function iP(ee) {
      let [Pe, Ne, Me, qe, ye, Ye] = ee;
      return {
        slot: Pe,
        titleKey: Ne,
        items: Me,
        exp: qe,
        gold: ye,
        accepted: Ye,
        ready: Me.every((ee => {
          let [, Pe, Ne] = ee;
          return Ne >= Pe
        }))
      }
    }

    function OP(ee, Pe) {
      return "sell" === Pe.action ? function(ee, Pe) {
        const Ne = ee.sellLines.map((ee => {
          const [Ne, , Me] = ee;
          return null !== Pe && Pe !== Ne ? ee : [Ne, 0, Me]
        }));
        return {
          ...ee,
          sellLines: Ne
        }
      }(ee, Pe.item) : "accept" === Pe.action ? function(ee, Pe) {
        var Ne;
        const Me = ee.orders[Pe];
        return {
          ...ee,
          tracked: null !== (Ne = ee.tracked) && void 0 !== Ne ? Ne : Pe,
          orders: ee.orders.map((ee => ee === Me ? {
            ...ee,
            accepted: !0
          } : ee)),
          sellLines: ee.sellLines.map((ee => {
            const [Pe, Ne, qe] = ee, ye = Me.items.find((ee => {
              let [Ne] = ee;
              return Ne === Pe
            }));
            return void 0 === ye ? ee : [Pe, Math.max(0, Ne - ye[1]), qe]
          }))
        }
      }(ee, Pe.slot) : "track" === Pe.action ? {
        ...ee,
        tracked: Pe.slot
      } : {
        ...ee,
        delivering: [...ee.delivering, Pe.slot]
      }
    }
    const cP = "greenvilleLumberMillView",
      aP = "greenvilleLumberTrackerView";
    class bP extends HP {
      constructor(ee, Pe, Ne, Me) {
        super(IP, ee, Ne), this.publishTracker = Pe, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = fP, this.selectTab = ee => {
          this.tab = ee, this.set({
            ...this.getView(),
            tab: ee
          })
        }, this.selectOrder = ee => {
          this.selectedSlot = ee, this.set({
            ...this.getView(),
            selectedSlot: ee
          })
        }, this.selectWood = ee => {
          this.selectedWood = ee, this.set({
            ...this.getView(),
            selectedWood: ee
          })
        }, this.accept = ee => {
          this.findOrder(ee).accepted || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          this.getView().tracked !== ee && this.findOrder(ee).accepted && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Pe = this.findOrder(ee);
          Pe.accepted && Pe.ready && !this.getView().delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = ee => {
          this.getView().sellLines.some((Pe => {
            let [Ne, Me] = Pe;
            return Me > 0 && (null === ee || ee === Ne)
          })) && this.queue({
            action: "sell",
            item: ee
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new hP(((ee, Pe) => {
          Me(function(ee, Pe) {
            return "sell" === ee.action ? {
              lumberAction: "sell",
              lumberSellItem: ee.item,
              greenvilleLumberRequestId: Pe
            } : {
              lumberAction: ee.action,
              lumberSlot: ee.slot,
              greenvilleLumberRequestId: Pe
            }
          }(ee, Pe))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      qR(ee) {
        if ("open" === ee[0]) {
          const Ne = ee[5],
            Me = null === Ne ? null : this.commands.takeAnswer(Ne),
            qe = !this.getView().open;
          if (null !== Ne && qe) return;
          if (qe) this.onReopened(ee);
          else if (null !== Me) {
            var Pe;
            this.line = null !== (Pe = function(ee, Pe, Ne) {
              if ("deliver" === ee.action) {
                const [, Me] = Pe[1][ee.slot];
                return Ne[1][ee.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Me
                }
              }
              if ("sell" !== ee.action) return null;
              let Me = 0;
              return Pe[3].forEach(((Pe, qe) => {
                let [ye, Ye] = Pe;
                null !== ee.item && ee.item !== ye || (Me += Math.max(0, Ye - Ne[3][qe][1]))
              })), Me > 0 ? {
                kind: "bought",
                count: Me
              } : null
            }(Me, this.board, ee)) && void 0 !== Pe ? Pe : this.line
          }
          this.board = ee, this.show(this.getBoardView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : iP(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ee) {
        return this.getView().orders.find((Pe => Pe.slot === ee))
      }
      onReopened(ee) {
        let [, Pe, , Ne] = ee;
        const Me = Pe.map(iP).find((ee => ee.accepted && ee.ready)),
          qe = Ne.findIndex((ee => {
            let [, Pe] = ee;
            return Pe > 0
          }));
        void 0 === Me && -1 !== qe || (this.tab = "orders"), void 0 !== Me && (this.selectedSlot = Me.slot), -1 === qe || this.selectedWood < Ne.length && Ne[this.selectedWood][1] > 0 || (this.selectedWood = qe), this.line = fP
      }
      getBoardView() {
        const [, ee, Pe, Ne, Me] = this.board;
        let qe = {
          open: !0,
          orders: ee.map(iP),
          tracked: Pe,
          sellLines: Ne,
          level: Me,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const ye of this.commands.getPending()) qe = OP(qe, ye);
        return qe
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var eN = Ne(1847),
      PN = Ne(2705);

    function NN(ee) {
      let {
        amount: Pe,
        fullAmount: Ne = Pe,
        item: Me = yP,
        held: qe,
        inTile: ye = !1,
        iconRef: Ye
      } = ee;
      return (0, Fe.jsx)(eN.i, {
        delayShow: 200,
        hoverOnly: ye,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, Fe.jsx)(MN, {
          item: Me,
          amount: Pe,
          held: qe
        }),
        children: (0, Fe.jsxs)("span", {
          className: me()("GreenvilleBoardChip", {
            Short: void 0 !== qe && qe < Pe
          }),
          children: [(0, Fe.jsx)("span", {
            ref: Ye,
            className: "GreenvilleBoardChipIcon",
            children: (0, Fe.jsx)(kP, {
              item: Me
            })
          }), Ne > Pe && (0, Fe.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: Ne.toLocaleString()
          }), Pe.toLocaleString()]
        })
      })
    }

    function MN(ee) {
      let {
        item: Pe,
        amount: Ne,
        held: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), ye = (0, PN.i)("itemInfo", (ee => ee[Pe]));
      return (0, Fe.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, Fe.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, Fe.jsx)(kP, {
              item: Pe
            })
          }), (0, Fe.jsx)(WP, {
            item: Pe,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === ye || void 0 === ye ? void 0 : ye.description) && (0, Fe.jsx)(KP.b, {
          text: ye.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Me && (0, Fe.jsxs)("div", {
          className: me()("GreenvilleChipTooltipHeld", {
            Short: Me < Ne
          }),
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: qe("greenvilleGame:boardYouHave")
          }), (0, Fe.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Me.toLocaleString()
            }), ` / ${Ne.toLocaleString()}`]
          }), (0, Fe.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, Fe.jsx)("span", {
              style: {
                width: (Ne > 0 ? 100 * Math.min(1, Me / Ne) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function qN(ee) {
      let {
        children: Pe
      } = ee;
      const Ne = (0, qe.useRef)(null);
      (0, MP.i)(qP, Ne);
      const Me = (0, MP.k)(qP, YP());
      return (0, Fe.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Pe, (0, Fe.jsx)(NN, {
          amount: Me,
          iconRef: Ne
        })]
      })
    }

    function yN(ee, Pe, Ne) {
      const Me = (0, qe.useRef)({
          slot: ee,
          accepted: Pe
        }),
        ye = (0, qe.useRef)(-1 / 0);
      return (0, qe.useLayoutEffect)((() => {
        Me.current.slot === ee && Me.current.accepted && !Pe && (ye.current = performance.now()), Me.current = {
          slot: ee,
          accepted: Pe
        }
      }), [ee, Pe]), () => {
        performance.now() - ye.current >= 500 && Ne(ee)
      }
    }
    const YN = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function tN(ee, Pe) {
      return ee.accepted ? ee.ready ? "Ready" : ee.slot === Pe ? "Tracking" : "Accepted" : "New"
    }

    function lN(ee) {
      let {
        state: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsx)("span", {
        className: me()("GreenvilleBoardBadge GreenvilleLumberState", Pe, {
          Muted: "Accepted" === Pe
        }),
        children: Ne(`greenvilleGame:${YN[Pe]}`)
      })
    }

    function sN(ee) {
      let {
        order: Pe
      } = ee;
      return (0, Fe.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Pe.items.map((ee => {
          let [Pe, Ne, Me] = ee;
          const qe = Me >= Ne;
          return (0, Fe.jsxs)("span", {
            className: me()("GreenvilleLumberNeed", {
              Met: qe
            }),
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, Fe.jsx)(kP, {
                item: Pe
              })
            }), (0, Fe.jsx)(WP, {
              item: Pe,
              className: "GreenvilleLumberNeedName"
            }), (0, Fe.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Me, Ne).toLocaleString(), "/", Ne.toLocaleString()]
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: qe && "\u2713"
            })]
          }, Pe)
        }))
      })
    }

    function QN(ee) {
      let {
        order: Pe,
        inTile: Ne = !1
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, Fe.jsx)(NN, {
          amount: Pe.gold,
          inTile: Ne
        }), (0, Fe.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Me("greenvilleGame:boardExpGain", {
            exp: Pe.exp
          })
        })]
      })
    }

    function xN(ee) {
      let {
        view: Pe,
        order: Ne,
        controller: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), {
        slot: ye,
        items: Ye,
        accepted: te,
        ready: le
      } = Ne, se = yN(ye, te, Me.accept), Qe = Ye.reduce(((ee, Pe) => {
        let [, Ne, Me] = Pe;
        return ee + Math.max(0, Ne - Me)
      }), 0);
      return (0, Fe.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!te && (0, Fe.jsx)(SP.e, {
          onClick: se,
          children: qe("greenvilleGame:lumberBoardAccept")
        }), te && (0, Fe.jsx)(SP.m, {
          disabled: !le,
          loading: Pe.delivering.includes(ye),
          onClick: () => {
            Me.deliver(ye)
          },
          children: qe("greenvilleGame:lumberBoardDeliver")
        }), te && !le && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: qe("greenvilleGame:lumberBoardDeliverMissing", {
            count: Qe
          })
        }), te && ye !== Pe.tracked && (0, Fe.jsx)(SP.Z, {
          onClick: () => {
            Me.track(ye)
          },
          children: qe("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function RN(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = Pe.orders[Pe.selectedSlot], ye = tN(qe, Pe.tracked), Ye = qe.accepted && qe.slot === Pe.tracked;
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(kP, {
          item: qe.items[0][0]
        }),
        name: Me(`greenvilleGame:${qe.titleKey}`),
        badges: (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)(lN, {
            state: ye
          }), Ye && "Ready" === ye && (0, Fe.jsx)(lN, {
            state: "Tracking"
          })]
        }),
        children: [(0, Fe.jsx)(sN, {
          order: qe
        }), (0, Fe.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:lumberBoardReward")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(QN, {
                order: qe
              })
            })]
          })
        }), (0, Fe.jsx)(xN, {
          view: Pe,
          order: qe,
          controller: Ne
        })]
      })
    }

    function LN(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(vP, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Pe.orders.map((ee => {
            const qe = tN(ee, Pe.tracked);
            return (0, Fe.jsxs)(pP, {
              icon: (0, Fe.jsx)(kP, {
                item: ee.items[0][0]
              }),
              name: Me(`greenvilleGame:${ee.titleKey}`),
              selected: ee.slot === Pe.selectedSlot,
              className: me()("GreenvilleLumberTicket", qe),
              onSelect: () => {
                Ne.selectOrder(ee.slot)
              },
              children: [(0, Fe.jsx)(lN, {
                state: qe
              }), (0, Fe.jsx)(sN, {
                order: ee
              }), (0, Fe.jsx)(QN, {
                order: ee,
                inTile: !0
              })]
            }, ee.slot)
          }))
        }), (0, Fe.jsx)(RN, {
          view: Pe,
          controller: Ne
        })]
      })
    }

    function mN(ee) {
      let {
        item: Pe
      } = ee;
      return (0, Fe.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, Fe.jsx)(kP, {
          item: Pe
        })
      })
    }

    function hN(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), [qe, ye, Ye] = Pe.sellLines[Pe.selectedWood], te = function(ee, Pe) {
        let Ne = 0,
          Me = 0;
        for (const qe of ee.orders)
          if (qe.accepted)
            for (const [ee, ye, Ye] of qe.items) ee === Pe && (Ne += ye, Me = Ye);
        return Math.min(Ne, Me)
      }(Pe, qe), le = Pe.sellLines.some((ee => {
        let [, Pe] = ee;
        return Pe > 0
      }));
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(mN, {
          item: qe
        }),
        name: (0, Fe.jsx)(WP, {
          item: qe
        }),
        badges: ye > 0 && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Me("greenvilleGame:lumberBoardSellHeld", {
            count: ye
          })
        }),
        children: [(0, Fe.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:boardYouHave")
            }), (0, Fe.jsx)("dd", {
              children: (te + ye).toLocaleString()
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:lumberBoardSellKept")
            }), (0, Fe.jsx)("dd", {
              children: te.toLocaleString()
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:lumberBoardSellSpare")
            }), (0, Fe.jsx)("dd", {
              className: me()("GreenvilleLumberSpare", {
                None: 0 === ye
              }),
              children: ye.toLocaleString()
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:lumberBoardSellEach")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(NN, {
                amount: Ye
              })
            })]
          })]
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Fe.jsxs)(SP.m, {
            disabled: 0 === ye,
            onClick: () => {
              Ne.sell(qe)
            },
            children: [ye > 0 && Me("greenvilleGame:lumberBoardSell", {
              count: ye
            }), 0 === ye && Me(te > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, Fe.jsx)(SP.e, {
            disabled: !le,
            onClick: () => {
              Ne.sell(null)
            },
            children: Me("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function uN(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(vP, {
          className: "GreenvilleLumberWoodPile",
          children: Pe.sellLines.map(((ee, qe) => {
            let [ye, Ye, te] = ee;
            return (0, Fe.jsxs)(pP, {
              icon: (0, Fe.jsx)(mN, {
                item: ye
              }),
              name: (0, Fe.jsx)(WP, {
                item: ye
              }),
              selected: qe === Pe.selectedWood,
              className: me()("GreenvilleLumberWood", {
                Spare: Ye > 0
              }),
              onSelect: () => {
                Ne.selectWood(qe)
              },
              children: [Ye > 0 && (0, Fe.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Me("greenvilleGame:lumberBoardSellHeld", {
                  count: Ye
                })
              }), (0, Fe.jsx)(NN, {
                amount: te,
                inTile: !0
              })]
            }, ye)
          }))
        }), (0, Fe.jsx)(hN, {
          view: Pe,
          controller: Ne
        })]
      })
    }

    function HN(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Xe.k)(cP, Pe.getView()),
        {
          t: Me
        } = (0, pe.D)(),
        qe = function(ee) {
          const {
            t: Pe
          } = (0, pe.D)();
          return "delivered" === ee.kind ? Pe("greenvilleGame:lumberTimbertoothThanks", {
            order: Pe(`greenvilleGame:${ee.titleKey}`)
          }) : "bought" === ee.kind ? Pe("greenvilleGame:lumberTimbertoothBought", {
            count: ee.count
          }) : Pe("greenvilleGame:lumberBoardIntro")
        }(Ne.line);
      if (0 === Ne.orders.length) return null;
      const ye = Ne.orders.filter((ee => ee.accepted && ee.ready)).length,
        Ye = Ne.sellLines.reduce(((ee, Pe) => {
          let [, Ne] = Pe;
          return ee + Ne
        }), 0);
      return (0, Fe.jsxs)(DP, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, Fe.jsx)(qN, {
          children: (0, Fe.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Me("greenvilleGame:lumberBoardLevel", {
              level: Ne.level
            })
          })
        }),
        tabs: (0, Fe.jsx)(JP, {
          tabs: [{
            id: "orders",
            label: Me("greenvilleGame:lumberBoardOrders"),
            badge: ye > 0 && (0, Fe.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Me("greenvilleGame:lumberBoardReadyCount", {
                count: ye
              })
            })
          }, {
            id: "sell",
            label: Me("greenvilleGame:lumberBoardSellHeading"),
            badge: Ye > 0 && (0, Fe.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Me("greenvilleGame:lumberBoardSellHeld", {
                count: Ye
              })
            })
          }],
          selected: Ne.tab,
          onSelect: Pe.selectTab
        }),
        status: {
          speaker: Me("greenvilleGame:lumberTimbertoothName"),
          line: qe
        },
        children: ["orders" === Ne.tab && (0, Fe.jsx)(LN, {
          view: Ne,
          controller: Pe
        }), "sell" === Ne.tab && (0, Fe.jsx)(uN, {
          view: Ne,
          controller: Pe
        })]
      })
    }

    function XN(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(aP, null);
      const {
        t: Ne
      } = (0, pe.D)(), Me = Pe.getTracker();
      return null === Me ? null : (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Fe.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ne(`greenvilleGame:${Me.titleKey}`)
        }), (0, Fe.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Me.items.map((ee => {
            let [Pe, Ne, Me] = ee;
            return (0, Fe.jsxs)("li", {
              className: me()("GreenvilleTrackerRow", {
                Done: Me >= Ne
              }),
              children: [(0, Fe.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Fe.jsx)(ue.c, {
                  itemName: Pe,
                  amount: 0
                })
              }), (0, Fe.jsx)(WP, {
                item: Pe,
                className: "GreenvilleTrackerLabel"
              }), (0, Fe.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Me, Ne), "/", Ne]
              })]
            }, Pe)
          }))
        }), Me.ready && (0, Fe.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ne("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const dN = "greenvilleOreBuyerView",
      VN = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class FN extends HP {
      constructor(ee, Pe, Ne) {
        super(VN, ee, Pe), this.sales = void 0, this.serverLines = [], this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.sell = ee => {
          this.getView().lines.some((Pe => {
            let [Ne, , , Me] = Pe;
            return Me > 0 && (null === ee || ee === Ne)
          })) && (this.sales.push(ee), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            lines: this.getLines()
          })
        }, this.sales = new hP(Ne, this.onAnswersTimedOut)
      }
      qR(ee) {
        if ("close" !== ee[0]) {
          const [, Pe, Ne] = ee, Me = "open" === ee[0] ? ee[3] : null;
          null !== Me && this.sales.takeAnswer(Me);
          const qe = this.getView();
          if ((null !== Me || "refresh" === ee[0]) && !qe.open) return;
          this.serverLines = Pe;
          const ye = Pe.findIndex((ee => ee[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: qe.open ? qe.selected : Math.max(0, ye),
            level: Ne
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ee = this.sales.getPending();
        return this.serverLines.map((Pe => {
          const [Ne, Me, qe, , ye] = Pe;
          return ee.some((ee => null === ee || ee === Ne)) ? [Ne, Me, qe, 0, ye] : Pe
        }))
      }
    }

    function SN(ee) {
      let {
        line: Pe,
        level: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), [, , qe, ye, Ye] = Pe;
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [ye > 0 && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Me("greenvilleGame:oreBuyerHeld", {
            count: ye
          })
        }), qe > Ne && (0, Fe.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, Fe.jsx)(FP.b, {
            name: "lock"
          }), Me("greenvilleGame:boardLevelBadge", {
            level: qe
          })]
        }), qe <= Ne && Ye && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Me("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function ZN(ee) {
      let {
        line: Pe
      } = ee;
      return (0, Fe.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, Fe.jsx)(kP, {
          item: Pe[0]
        })
      })
    }

    function jN(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = Pe.lines[Pe.selected], [ye, Ye, te, le, se] = qe, Qe = te > Pe.level, xe = Pe.lines.some((ee => ee[3] > 0));
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(ZN, {
          line: qe
        }),
        name: (0, Fe.jsx)(WP, {
          item: ye
        }),
        badges: (0, Fe.jsx)(SN, {
          line: qe,
          level: Pe.level
        }),
        children: [(0, Fe.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:boardYouHave")
            }), (0, Fe.jsx)("dd", {
              className: me()("GreenvilleOreHeld", {
                None: 0 === le
              }),
              children: le.toLocaleString()
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:oreBuyerPriceEach")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(NN, {
                amount: Ye
              })
            })]
          })]
        }), se && (0, Fe.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Me("greenvilleGame:oreBuyerLegendary")
        }), Qe && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:oreBuyerLocked", {
              level: te
            })
          }), (0, Fe.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Me("greenvilleGame:oreBuyerTip")
          })]
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, Fe.jsxs)(SP.m, {
            disabled: 0 === le,
            onClick: () => {
              Ne.sell(ye)
            },
            children: [le > 0 && Me("greenvilleGame:oreBuyerSell", {
              count: le
            }), 0 === le && Me("greenvilleGame:oreBuyerSellNone")]
          }), (0, Fe.jsx)(SP.e, {
            disabled: !xe,
            onClick: () => {
              Ne.sell(null)
            },
            children: Me("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function KN(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Xe.k)(dN, Pe.getView()),
        {
          t: Me
        } = (0, pe.D)();
      return 0 === Ne.lines.length ? null : (0, Fe.jsxs)(DP, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, Fe.jsx)(qN, {
          children: (0, Fe.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Me("greenvilleGame:oreBuyerLevel", {
              level: Ne.level
            })
          })
        }),
        status: {
          speaker: Me("greenvilleGame:oreBuyerName"),
          line: Me("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, Fe.jsx)(vP, {
          roomy: !0,
          children: Ne.lines.map(((ee, Me) => {
            const [qe, ye, Ye, te, le] = ee;
            return (0, Fe.jsxs)(pP, {
              icon: (0, Fe.jsx)(ZN, {
                line: ee
              }),
              name: (0, Fe.jsx)(WP, {
                item: qe
              }),
              selected: Me === Ne.selected,
              locked: Ye > Ne.level && 0 === te,
              className: me()("GreenvilleOreTile", {
                Legendary: le
              }),
              onSelect: () => {
                Pe.select(Me)
              },
              children: [(0, Fe.jsx)(SN, {
                line: ee,
                level: Ne.level
              }), (0, Fe.jsx)(NN, {
                amount: ye,
                inTile: !0
              })]
            }, qe)
          }))
        }), (0, Fe.jsx)(jN, {
          view: Ne,
          controller: Pe
        })]
      })
    }
    const zN = {
      kind: "greet"
    };

    function WN(ee) {
      return ee.every((ee => {
        let [, , Pe, Ne] = ee;
        return Ne >= Pe
      }))
    }

    function kN(ee) {
      let [Pe, Ne, Me, qe, ye, Ye] = ee;
      return {
        slot: Pe,
        nameKey: Ne,
        needs: Me,
        exp: qe,
        gold: ye,
        accepted: Ye,
        ready: WN(Me)
      }
    }

    function DN(ee, Pe) {
      let [, , Ne, Me] = ee;
      return Pe ? Ne : Ne - Me
    }

    function JN(ee, Pe) {
      let [Ne, Me] = ee;
      return Ne === Pe.item && null !== Me === Pe.golden
    }

    function vN(ee, Pe) {
      return (Pe.golden ? ee.goldenLines : ee.sellLines).find((ee => JN(ee, Pe)))
    }

    function pN(ee, Pe) {
      return "sell" === Pe.action ? UN(function(ee, Pe, Ne) {
        const Me = ee => {
          if (null !== Pe && !JN(ee, Pe)) return ee;
          const [Me, qe, ye, Ye, te] = ee;
          return [Me, qe, ye - DN(ee, Ne), Ne ? 0 : Ye, te]
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(Me),
          goldenLines: AN(ee.goldenLines.map(Me))
        }
      }(ee, Pe.kind, Pe.all)) : "accept" === Pe.action ? function(ee, Pe) {
        var Ne;
        const {
          needs: Me
        } = ee.orders[Pe], qe = ee => {
          const [Pe, Ne, qe, ye, Ye] = ee, te = nN(Me, ee);
          return te ? [Pe, Ne, qe, Math.min(qe, ye + te[2]), Ye] : ee
        };
        return {
          ...ee,
          tracked: null !== (Ne = ee.tracked) && void 0 !== Ne ? Ne : Pe,
          orders: ee.orders.map((ee => ee.slot === Pe ? {
            ...ee,
            accepted: !0
          } : ee)),
          sellLines: ee.sellLines.map(qe),
          goldenLines: ee.goldenLines.map(qe)
        }
      }(ee, Pe.slot) : "track" === Pe.action ? {
        ...ee,
        tracked: Pe.slot
      } : UN(function(ee, Pe) {
        const {
          needs: Ne
        } = ee.orders[Pe], Me = ee => {
          const [Pe, Me, qe, ye, Ye] = ee, te = nN(Ne, ee);
          return te ? [Pe, Me, qe - te[2], ye - te[2], Ye] : ee
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(Me),
          goldenLines: AN(ee.goldenLines.map(Me)),
          delivering: [...ee.delivering, Pe]
        }
      }(ee, Pe.slot))
    }

    function AN(ee) {
      return ee.filter((ee => {
        let [, , Pe] = ee;
        return Pe > 0
      }))
    }

    function nN(ee, Pe) {
      let [Ne, Me] = Pe;
      return ee.find((ee => {
        let [Pe, qe] = ee;
        return Pe === Ne && qe === Me
      }))
    }

    function UN(ee) {
      const Pe = (Pe, Ne) => {
          const Me = (null === Ne ? ee.sellLines : ee.goldenLines).find((ee => {
            let [Ne] = ee;
            return Ne === Pe
          }));
          return Me ? Me[2] : 0
        },
        Ne = ee.orders.map((Ne => {
          if (ee.delivering.includes(Ne.slot)) return Ne;
          const Me = Ne.needs.map((ee => {
            let [Ne, Me, qe] = ee;
            return [Ne, Me, qe, Pe(Ne, Me)]
          }));
          return {
            ...Ne,
            needs: Me,
            ready: WN(Me)
          }
        }));
      return {
        ...ee,
        orders: Ne
      }
    }

    function wN(ee) {
      let [, , , Pe, Ne] = ee;
      return [...Pe, ...Ne].reduce(((ee, Pe) => {
        let [, , Ne] = Pe;
        return ee + Ne
      }), 0)
    }
    const EN = "greenvilleFarmBoardView",
      TN = "greenvilleFarmTrackerView",
      oN = {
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
        line: zN
      };
    class gN extends HP {
      constructor(ee, Pe, Ne, Me) {
        super(oN, ee, Ne), this.publishTracker = Pe, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = zN, this.selectTab = ee => {
          this.tab = ee, this.set(this.getBoardView())
        }, this.selectOrder = ee => {
          this.selectedOrder = ee, this.set(this.getBoardView())
        }, this.selectProduce = ee => {
          this.selectedProduce = ee, this.set(this.getBoardView())
        }, this.accept = ee => {
          this.getView().orders[ee].accepted || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          const Pe = this.getView();
          Pe.tracked !== ee && Pe.orders[ee].accepted && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Pe = this.getView(),
            Ne = Pe.orders[ee];
          Ne.accepted && Ne.ready && !Pe.delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = (ee, Pe) => {
          this.queueSale({
            item: ee,
            golden: Pe
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new hP(((ee, Pe) => {
          Me(function(ee, Pe) {
            return "sell" !== ee.action ? {
              farmAction: ee.action,
              farmSlot: ee.slot,
              greenvilleFarmRequestId: Pe
            } : ee.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Pe
            } : null === ee.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Pe
            } : {
              farmAction: ee.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ee.kind.item,
              greenvilleFarmRequestId: Pe
            }
          }(ee, Pe))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      qR(ee) {
        if ("open" === ee[0]) {
          const Ne = ee[7],
            Me = null === Ne ? null : this.commands.takeAnswer(Ne),
            qe = !this.getView().open;
          if (null !== Ne && qe) return;
          const ye = this.board;
          if (this.board = ee, qe) this.onReopened();
          else if (null !== Me) {
            var Pe;
            this.line = null !== (Pe = function(ee, Pe, Ne) {
              const Me = Ne[6] - Pe[6];
              if (Me <= 0) return null;
              if ("deliver" === ee.action) return {
                kind: "delivered",
                nameKey: Pe[1][ee.slot][1],
                gold: Me
              };
              const qe = wN(Pe) - wN(Ne);
              return "sell" === ee.action && qe > 0 ? {
                kind: "sold",
                count: qe,
                gold: Me
              } : null
            }(Me, ye, ee)) && void 0 !== Pe ? Pe : this.line
          }
          this.show(this.settleView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : kN(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = zN;
        const ee = this.toView(this.board).orders.find((ee => ee.accepted && ee.ready));
        ee && (this.tab = "orders", this.selectedOrder = ee.slot)
      }
      queueSale(ee, Pe) {
        const {
          sellLines: Ne,
          goldenLines: Me
        } = this.getView();
        [...Ne, ...Me].some((Ne => DN(Ne, Pe) > 0 && (null === ee || JN(Ne, ee)))) && this.queue({
          action: "sell",
          kind: ee,
          all: Pe
        })
      }
      toView(ee) {
        let [, Pe, Ne, Me, qe, ye] = ee;
        return {
          open: !0,
          orders: Pe.map(kN),
          tracked: Ne,
          sellLines: Me,
          goldenLines: qe,
          level: ye,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ee = this.toView(this.board);
        for (const Pe of this.commands.getPending()) ee = pN(ee, Pe);
        return {
          ...ee,
          selectedProduce: this.pickProduce(ee)
        }
      }
      settleView() {
        const ee = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = ee.selectedProduce), ee
      }
      pickProduce(ee) {
        var Pe, Ne;
        const Me = this.selectedProduce;
        if (Me && vN(ee, Me)) return Me;
        if (Me) return {
          item: Me.item,
          golden: !1
        };
        const [qe, ye] = null !== (Pe = null !== (Ne = ee.goldenLines[0]) && void 0 !== Ne ? Ne : ee.sellLines.find((ee => {
          let [, , Pe] = ee;
          return Pe > 0
        }))) && void 0 !== Pe ? Pe : ee.sellLines[0];
        return {
          item: qe,
          golden: null !== ye
        }
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var GN = Ne(1986);

    function rN() {
      const ee = (0, qe.useRef)(null);
      return (0, GN.e)(ee), (0, Fe.jsx)("span", {
        ref: ee,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function BN(ee) {
      let {
        item: Pe,
        golden: Ne
      } = ee;
      return (0, Fe.jsx)("span", {
        className: me()("GreenvilleFarmProduce", {
          Golden: Ne
        }),
        children: (0, Fe.jsx)(kP, {
          item: Pe
        })
      })
    }

    function CN(ee) {
      let {
        item: Pe,
        goldenNameKey: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return null !== Ne ? (0, Fe.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Me(Ne)
      }) : (0, Fe.jsx)(WP, {
        item: Pe
      })
    }
    const fN = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function IN(ee, Pe) {
      return ee.accepted ? ee.ready ? "Ready" : Pe ? "Tracking" : "Accepted" : "New"
    }

    function iN(ee) {
      return ee.needs.some((ee => {
        let [, Pe] = ee;
        return null !== Pe
      }))
    }

    function ON(ee) {
      let {
        order: Pe
      } = ee;
      const [Ne, Me] = Pe.needs[0];
      return (0, Fe.jsx)(BN, {
        item: Ne,
        golden: null !== Me
      })
    }

    function cN(ee) {
      let {
        state: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsx)("span", {
        className: me()("GreenvilleBoardBadge GreenvilleFarmState", Pe),
        children: Ne(fN[Pe])
      })
    }

    function aN(ee) {
      let {
        needs: Pe
      } = ee;
      return (0, Fe.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Pe.map((ee => {
          let [Pe, Ne, Me, qe] = ee;
          const ye = qe >= Me;
          return (0, Fe.jsxs)("span", {
            className: me()("GreenvilleFarmNeed", {
              Met: ye,
              Golden: null !== Ne
            }),
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, Fe.jsx)(BN, {
                item: Pe,
                golden: null !== Ne
              })
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, Fe.jsx)(CN, {
                item: Pe,
                goldenNameKey: Ne
              })
            }), (0, Fe.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [ye && "\u2713 ", Math.min(qe, Me), "/", Me]
            })]
          }, `${Pe}|${Ne}`)
        }))
      })
    }

    function bN(ee) {
      let {
        order: Pe,
        inTile: Ne = !1
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, Fe.jsx)(NN, {
          amount: Pe.gold,
          inTile: Ne
        }), (0, Fe.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Me("greenvilleGame:boardExpGain", {
            exp: Pe.exp
          })
        })]
      })
    }

    function eM(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = Pe.orders[Pe.selectedOrder], {
        slot: ye,
        nameKey: Ye,
        needs: te,
        accepted: le,
        ready: se
      } = qe, Qe = ye === Pe.tracked, xe = yN(ye, le, Ne.accept), Re = te.reduce(((ee, Pe) => {
        let [, , Ne, Me] = Pe;
        return ee + Math.max(0, Ne - Me)
      }), 0);
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(ON, {
          order: qe
        }),
        name: Me(Ye),
        badges: (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)(cN, {
            state: IN(qe, Qe)
          }), iN(qe) && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Me("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, Fe.jsx)(aN, {
          needs: te
        }), (0, Fe.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:farmBoardReward")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(bN, {
                order: qe
              })
            })]
          })
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!le && (0, Fe.jsx)(SP.e, {
            onClick: xe,
            children: Me("greenvilleGame:farmOrderAccept")
          }), le && Qe && (0, Fe.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, Fe.jsx)(FP.b, {
              name: "crosshairs"
            }), Me("greenvilleGame:farmOrderTracking")]
          }), le && !Qe && (0, Fe.jsx)(SP.Z, {
            onClick: () => {
              Ne.track(ye)
            },
            children: Me("greenvilleGame:farmOrderTrack")
          }), le && (0, Fe.jsx)(SP.m, {
            disabled: !se,
            loading: Pe.delivering.includes(ye),
            onClick: () => {
              Ne.deliver(ye)
            },
            children: Me("greenvilleGame:farmOrderDeliver")
          }), le && !se && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:farmBoardMissing", {
              count: Re
            })
          })]
        })]
      })
    }

    function PM(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(vP, {
          roomy: !0,
          children: Pe.orders.map((ee => (0, Fe.jsxs)(pP, {
            icon: (0, Fe.jsx)(ON, {
              order: ee
            }),
            name: Me(ee.nameKey),
            selected: ee.slot === Pe.selectedOrder,
            className: me()("GreenvilleFarmBasket", {
              WantsGolden: iN(ee)
            }),
            onSelect: () => {
              Ne.selectOrder(ee.slot)
            },
            children: [(0, Fe.jsx)(cN, {
              state: IN(ee, ee.slot === Pe.tracked)
            }), (0, Fe.jsx)(aN, {
              needs: ee.needs
            }), (0, Fe.jsx)(bN, {
              order: ee,
              inTile: !0
            })]
          }, ee.slot)))
        }), (0, Fe.jsx)(eM, {
          view: Pe,
          controller: Ne
        })]
      })
    }

    function NM(ee) {
      let {
        line: Pe,
        selected: Ne,
        onSelect: Me
      } = ee;
      const [qe, ye, Ye, , te] = Pe, le = null !== ye;
      return (0, Fe.jsxs)(pP, {
        icon: (0, Fe.jsx)(BN, {
          item: qe,
          golden: le
        }),
        name: (0, Fe.jsx)(CN, {
          item: qe,
          goldenNameKey: ye
        }),
        selected: Ne,
        className: me()("GreenvilleFarmCrate", {
          Golden: le,
          Empty: 0 === Ye
        }),
        onSelect: Me,
        children: [le && (0, Fe.jsx)(rN, {}), Ye > 0 && (0, Fe.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Ye]
        }), (0, Fe.jsx)(NN, {
          amount: te,
          inTile: !0
        })]
      })
    }

    function MM(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = [...Pe.sellLines, ...Pe.goldenLines], ye = qe.some((ee => DN(ee, !1) > 0)), Ye = qe.some((ee => DN(ee, !0) > 0));
      return (0, Fe.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, Fe.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Me("greenvilleGame:farmBoardPrices")
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, Fe.jsx)(SP.e, {
            disabled: !ye,
            onClick: Ne.sellSpare,
            children: Me("greenvilleGame:farmStallSellSurplus")
          }), (0, Fe.jsx)(SP.R, {
            disabled: !Ye,
            onClick: Ne.sellAll,
            children: Me("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function qM(ee) {
      let {
        line: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), [qe, ye, Ye, te, le] = Pe, se = null !== ye, Qe = DN(Pe, !1);
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(BN, {
          item: qe,
          golden: se
        }),
        name: (0, Fe.jsx)(CN, {
          item: qe,
          goldenNameKey: ye
        }),
        badges: se && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Me("greenvilleGame:farmBoardGolden")
        }),
        children: [se && (0, Fe.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Me("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, Fe.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:boardYouHave")
            }), (0, Fe.jsx)("dd", {
              children: Ye
            })]
          }), te > 0 && (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:farmBoardKept")
            }), (0, Fe.jsx)("dd", {
              children: te
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:farmBoardSpare")
            }), (0, Fe.jsx)("dd", {
              children: Qe
            })]
          }), (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: Me("greenvilleGame:farmBoardPriceEach")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(NN, {
                amount: le
              })
            })]
          })]
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Qe > 0 && (0, Fe.jsx)(SP.m, {
            onClick: () => {
              Ne.sell(qe, se)
            },
            children: Me("greenvilleGame:farmBoardSell", {
              count: Qe
            })
          }), 0 === Ye && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:farmStallNothing")
          }), Ye > 0 && 0 === Qe && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function yM(ee) {
      let {
        view: Pe,
        produce: Ne,
        controller: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), ye = ee => {
        const [Pe, qe] = ee;
        return (0, Fe.jsx)(NM, {
          line: ee,
          selected: JN(ee, Ne),
          onSelect: () => {
            Me.selectProduce({
              item: Pe,
              golden: null !== qe
            })
          }
        }, `${Pe}|${null!==qe}`)
      };
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsxs)(vP, {
          children: [(0, Fe.jsx)(MM, {
            view: Pe,
            controller: Me
          }), Pe.goldenLines.length > 0 && (0, Fe.jsxs)(Fe.Fragment, {
            children: [(0, Fe.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: qe("greenvilleGame:farmBoardGoldenCrops")
            }), Pe.goldenLines.map(ye), (0, Fe.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Pe.sellLines.map(ye)]
        }), (0, Fe.jsx)(qM, {
          line: vN(Pe, Ne),
          controller: Me
        })]
      })
    }

    function YM(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Xe.k)(EN, Pe.getView()),
        {
          t: Me
        } = (0, pe.D)(),
        qe = function(ee) {
          const {
            t: Pe
          } = (0, pe.D)();
          return "delivered" === ee.kind ? Pe("greenvilleGame:tillieDelivered", {
            order: Pe(ee.nameKey),
            gold: ee.gold
          }) : "sold" === ee.kind ? Pe("greenvilleGame:tillieSold", {
            count: ee.count,
            gold: ee.gold
          }) : Pe("greenvilleGame:tillieGreet")
        }(Ne.line),
        ye = Ne.selectedProduce;
      if (null === ye) return null;
      const Ye = function(ee) {
        return ee.orders.filter((ee => ee.accepted && ee.ready)).length
      }(Ne);
      return (0, Fe.jsxs)(DP, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, Fe.jsx)(qN, {
          children: (0, Fe.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Me("greenvilleGame:farmBoardLevel", {
              level: Ne.level
            })
          })
        }),
        tabs: (0, Fe.jsx)(JP, {
          tabs: [{
            id: "orders",
            label: Me("greenvilleGame:farmBoardOrdersTab"),
            badge: Ye > 0 && (0, Fe.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Me("greenvilleGame:farmBoardReadyCount", {
                count: Ye
              })
            })
          }, {
            id: "stall",
            label: Me("greenvilleGame:farmBoardStallTab")
          }],
          selected: Ne.tab,
          onSelect: Pe.selectTab
        }),
        status: {
          speaker: Me("greenvilleGame:farmTillieName"),
          line: qe
        },
        children: ["orders" === Ne.tab && (0, Fe.jsx)(PM, {
          view: Ne,
          controller: Pe
        }), "stall" === Ne.tab && (0, Fe.jsx)(yM, {
          view: Ne,
          produce: ye,
          controller: Pe
        })]
      })
    }
    var tM = Ne(66014);

    function lM(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(TN, null);
      const {
        t: Ne
      } = (0, pe.D)(), Me = Pe.getTracker();
      return null === Me ? null : (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Fe.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ne(Me.nameKey)
        }), (0, Fe.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Me.needs.map((ee => {
            let [Pe, Me, qe, ye] = ee;
            return (0, Fe.jsxs)("li", {
              className: me()("GreenvilleTrackerRow", {
                Done: ye >= qe,
                Golden: null !== Me
              }),
              children: [(0, Fe.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Fe.jsx)(ue.c, {
                  itemName: Pe,
                  amount: 0
                })
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Me ? (0, tM.f)(Ne, Pe) : Ne(Me)
              }), (0, Fe.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(ye, qe), "/", qe]
              })]
            }, `${Pe}|${Me}`)
          }))
        }), Me.ready && (0, Fe.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ne("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const sM = "greenvillePlaceView",
      QM = "greenvilleMoodView";
    class xM {
      constructor(ee, Pe) {
        this.publishPlace = ee, this.publishMood = Pe, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      qR(ee) {
        const Pe = performance.now();
        switch (ee[0]) {
          case "hudMood": {
            const [, Ne, Me, qe, ye, Ye, te] = ee;
            return this.mood = {
              energy: Ne,
              earningsPercent: Me,
              breakEvenEnergy: qe,
              restedEndsAt: ye > 0 ? Pe + ye : 0,
              adBoosted: Ye,
              luckPercent: te
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Pe, Ne, Me] = ee;
            this.place = {
              kind: Pe,
              place: Ne,
              levels: Me
            };
            break
          }
          case "hudJob": {
            const [Pe, Ne, Me, qe, ye, Ye, te, le, se] = ee;
            this.place = {
              kind: Pe,
              place: Ne,
              job: Me,
              level: qe,
              expInto: ye,
              expNeeded: Ye,
              status: null === te ? null : RM(te),
              next: null === le ? null : {
                item: le[0],
                nameKey: le[1],
                level: le[2]
              },
              stats: se.map((ee => {
                let [Pe, Ne, Me, qe] = ee;
                return {
                  stat: Pe,
                  value: Ne,
                  max: Me,
                  boosted: qe
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Ne, Me, qe, ye, Ye, te, le, se, Qe] = ee;
            this.place = {
              kind: Ne,
              houseName: Me,
              ownerName: qe,
              isOwner: ye,
              visitorsAllowed: Ye,
              pvp: te,
              parkour: le,
              runStartedAt: se < 0 ? null : this.getRunStart(Pe - se),
              bestTimes: Qe.map((ee => {
                let [Pe, Ne] = ee;
                return {
                  playerName: Pe,
                  seconds: Ne
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Pe, Ne, Me] = ee;
            this.place = {
              kind: Pe,
              eliminations: Ne,
              wins: Me
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ee) {
        var Pe;
        const Ne = "hudHome" === (null === (Pe = this.place) || void 0 === Pe ? void 0 : Pe.kind) ? this.place.runStartedAt : null;
        return null !== Ne && Math.abs(Ne - ee) < 500 ? Ne : ee
      }
    }

    function RM(ee) {
      switch (ee[0]) {
        case "hudTier":
          return {
            kind: ee[0], tierKey: ee[1], locked: ee[2]
          };
        case "hudBay":
          return {
            kind: ee[0], materialKey: ee[1], objectKey: ee[2], percent: ee[3]
          };
        case "hudBayEmpty":
          return {
            kind: ee[0]
          };
        case "hudFarmTier":
          return {
            kind: ee[0], goldenPercent: ee[1]
          }
      }
    }
    var LM = Ne(6426),
      mM = Ne(1449),
      hM = Ne(1159),
      uM = Ne(6700),
      HM = Ne(1600),
      XM = Ne(923);
    const dM = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      VM = XM.d.ix,
      FM = 1e3 * VM,
      SM = VM,
      ZM = SM + 2 * VM,
      jM = 4 * ZM + SM;

    function KM(ee, Pe, Ne) {
      return Pe >= ee.x0 && Pe <= ee.x1 && Ne >= ee.z0 && Ne <= ee.z1
    }
    const zM = dM.f,
      WM = Object.fromEntries(Object.entries(dM.c).map((ee => {
        let [Pe, {
          name: Ne
        }] = ee;
        return [Pe, Ne]
      })));

    function kM(ee, Pe) {
      return [FM + SM + ee * ZM, FM + SM + Pe * ZM]
    }

    function DM() {
      const ee = [];
      zM.forEach(((Pe, Ne) => {
        Pe.forEach(((Pe, Me) => {
          if ("residential" !== Pe.kind) return;
          const [qe, ye] = kM(Me, Ne);
          for (const [Ne, Ye, te] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ee.push({
            chunk: [qe / VM + Ne, 0, ye / VM + Ye],
            facing: te,
            neighbourhood: Pe.name
          })
        }))
      }));
      const Pe = FM + jM / 2,
        Ne = ee => {
          let {
            chunk: Ne
          } = ee;
          return Math.hypot(Ne[0] * VM + VM / 2 - Pe, Ne[2] * VM + VM / 2 - Pe)
        };
      return ee.sort(((ee, Pe) => Ne(ee) - Ne(Pe)))
    }
    const JM = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      vM = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function pM(ee, Pe) {
      switch (Pe) {
        case "quarry":
          return WM.quarry;
        case "demolitionYard":
          return WM.industry;
        case "marketStreet":
          return WM.market;
        case "farm":
          return WM.farm;
        case "lumberMill":
          return WM.lumberMill;
        case "supermarket":
          return ee("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ee(`greenvilleGame:${Pe}`)
      }
    }

    function AM(ee) {
      let {
        controller: Pe,
        children: Ne
      } = ee;
      (0, Xe.k)(sM, null);
      const [Me, ye] = (0, qe.useState)(null), [Ye, te] = (0, qe.useState)(null);
      (0, LM.n)(Ye, ".RightElements"),
      function(ee) {
        const Pe = (0, uM.h)(he.q),
          Ne = (0, hM.l)(mM.m);
        (0, qe.useLayoutEffect)((() => {
          if (!ee || null === Pe || !Ne) return;
          const Me = new ResizeObserver((() => {
            ee.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Pe-ee.getBoundingClientRect().top)}px`)
          }));
          return Me.observe(ee, {
            box: "border-box"
          }), () => {
            Me.disconnect(), ee.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ee, Pe, Ne])
      }(Me);
      const le = Pe.getPlace(),
        se = "hudTown" === (null === le || void 0 === le ? void 0 : le.kind) ? le : null;
      return (0, Fe.jsx)(he.f, {
        placement: "topRight",
        children: (0, Fe.jsx)("div", {
          ref: ye,
          className: "GreenvilleHudColumn",
          children: (0, Fe.jsxs)("div", {
            ref: te,
            className: "GreenvilleHudColumnStack",
            children: [Ne, se && (0, Fe.jsx)(UM, {
              levels: se.levels
            }), "hudJob" === (null === le || void 0 === le ? void 0 : le.kind) && (0, Fe.jsx)(wM, {
              job: le
            }), "hudHome" === (null === le || void 0 === le ? void 0 : le.kind) && le.bestTimes.length > 0 && (0, Fe.jsx)(EM, {
              home: le
            }), "hudSpleef" === (null === le || void 0 === le ? void 0 : le.kind) && (0, Fe.jsx)(NP.e, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, Fe.jsx)(nM, {
                rows: [
                  ["greenvilleGame:spleefEliminations", le.eliminations],
                  ["greenvilleGame:spleefWins", le.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function nM(ee) {
      let {
        rows: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Pe.map((ee => {
          let [Pe, Me] = ee;
          return (0, Fe.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ne(Pe)
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, eP.e)(Me)
            })]
          }, Pe)
        }))
      })
    }

    function UM(ee) {
      let {
        levels: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, Fe.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ne("greenvilleGame:jobs")
        }), (0, Fe.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Me.map(((ee, Me) => {
            const qe = Pe[Me],
              ye = Ne(`greenvilleGame:${ee}`);
            return (0, Fe.jsxs)("li", {
              className: me()("GreenvilleJobsStripJob", {
                Max: qe >= 50
              }),
              "aria-label": Ne("greenvilleGame:jobLevel", {
                job: ye,
                level: qe
              }),
              children: [(0, Fe.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, Fe.jsx)(ue.c, {
                  itemName: JM[ee],
                  amount: 0
                })
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: ye
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Ne("greenvilleGame:levelShort", {
                  level: qe
                })
              })]
            }, ee)
          }))
        })]
      })
    }

    function wM(ee) {
      let {
        job: {
          stats: Pe,
          next: Ne
        }
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [Pe.length > 0 && (0, Fe.jsx)(NP.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, Fe.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Pe.map((ee => {
              let {
                stat: Pe,
                value: Ne,
                max: qe,
                boosted: ye
              } = ee;
              return (0, Fe.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, Fe.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Me(vM[Pe])
                }), (0, Fe.jsxs)("span", {
                  className: me()("GreenvilleTrackerValue", {
                    Boosted: ye
                  }),
                  children: [(0, eP.e)(Ne), null !== qe && `/${(0,eP.e)(qe)}`]
                })]
              }, Pe)
            }))
          })
        }), null !== Ne && (0, Fe.jsxs)(NP.e, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Me("greenvilleGame:nextUnlock")
          }), (0, Fe.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, Fe.jsx)(ue.c, {
                itemName: Ne.item,
                amount: 0
              })
            }), (0, Fe.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, Fe.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Me(Ne.nameKey)
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Me("greenvilleGame:unlockAtLevel", {
                  level: Ne.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function EM(ee) {
      let {
        home: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, pe.D)(), qe = (0, PN.m)("hiddenPlayerNames");
      return (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, Fe.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, Fe.jsx)(FP.b, {
            name: "trophy"
          }), Ne("greenvilleGame:parkourBestTimes")]
        }), (0, Fe.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Pe.bestTimes.slice(0, 3).map(((ee, Pe) => {
            let {
              playerName: ye,
              seconds: Ye
            } = ee;
            return (0, Fe.jsxs)("li", {
              className: me()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Pe
              }),
              children: [(0, Fe.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Pe + 1
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, HM.g)(ye, qe)
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Ne("greenvilleGame:parkourTime", {
                  seconds: Ye.toLocaleString(Me.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Pe}|${ye}`)
          }))
        })]
      })
    }
    const TM = "greenvilleLevelUpsView";
    class oM {
      constructor(ee) {
        this.publishReveals = ee, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ee => {
          var Pe, Ne;
          this.dispose(), this.heldAfterToken = null !== (Pe = null === (Ne = this.reveals[0]) || void 0 === Ne ? void 0 : Ne.token) && void 0 !== Pe ? Pe : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ee)
        }, this.celebrate = (ee, Pe) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ee,
            gold: Pe,
            token: ++this.token
          }])
        }, this.revealed = ee => {
          this.setReveals(this.reveals.filter((Pe => Pe.token !== ee)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ee => ee.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      qR(ee) {
        const [Pe, Ne, Me] = ee;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Pe,
          level: Ne,
          unlocks: Me.map((ee => {
            let [Pe, Ne, Me] = ee;
            return {
              item: Pe,
              nameKey: Ne,
              level: Me
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ee) {
        this.reveals = ee, this.publishReveals(this.getReveals())
      }
    }
    const gM = [{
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
      GM = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      rM = Array.from({
        length: 16
      }, ((ee, Pe) => ({
        "--angle": 360 * Pe / 16 + Pe % 3 * 7 + "deg",
        "--distance": 5 + Pe % 4 * 1.2 + "rem",
        "--delay": Pe % 5 * 30 + "ms"
      })));

    function BM(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(TM, null);
      const Ne = Pe.getReveals();
      return 0 === Ne.length ? null : (0, De.createPortal)((0, Fe.jsx)(CM, {
        reveal: Ne[0],
        onDone: Pe.revealed
      }, Ne[0].token), document.body)
    }

    function CM(ee) {
      let {
        reveal: Pe,
        onDone: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), ye = (0, qe.useRef)(null), Ye = "levelUp" === Pe.kind ? Pe.unlocks : [], te = 0 === Ye.length ? 2600 : 4200;
      return (0, qe.useLayoutEffect)((() => {
        const ee = document.querySelector(".GreenvilleTopBar");
        ee && ye.current.style.setProperty("--top-bar-bottom", `${ee.getBoundingClientRect().bottom}px`)
      }), []), (0, qe.useEffect)((() => {
        const ee = ye.current.animate(gM, {
          duration: te,
          fill: "both"
        });
        return ee.onfinish = () => {
          Ne(Pe.token)
        }, () => {
          ee.onfinish = null, ee.cancel()
        }
      }), [Pe, te, Ne]), (0, Fe.jsxs)("div", {
        ref: ye,
        className: me()("GreenvilleLevelUpReveal", {
          Plain: 0 === Ye.length
        }),
        style: {
          "--reveal-ms": `${te}ms`,
          "--unlock-count": Ye.length
        },
        role: "status",
        children: [Ye.length > 0 && (0, Fe.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, Fe.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, Fe.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, Fe.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, Fe.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: rM.map(((ee, Pe) => (0, Fe.jsx)("span", {
                style: ee
              }, Pe)))
            }), (0, Fe.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Ye.map((ee => (0, Fe.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, Fe.jsx)(ue.c, {
                  itemName: ee.item,
                  amount: 0
                })
              }, `${ee.level}|${ee.nameKey}`)))
            })]
          })
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Pe.kind && (0, Fe.jsx)(fM, {
            levelUp: Pe
          }), "celebration" === Pe.kind && (0, Fe.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Me(GM[Pe.celebration], {
              gold: (0, eP.e)(Pe.gold)
            })
          })]
        })]
      })
    }

    function fM(ee) {
      let {
        levelUp: {
          job: Pe,
          level: Ne,
          unlocks: Me
        }
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), ye = qe(`greenvilleGame:${Pe}`);
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [Me.length > 0 && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: qe("greenvilleGame:levelUpUnlockHeading", {
              job: ye,
              level: 1 === Me.length ? Me[0].level : Ne
            })
          }), (0, Fe.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Me.map((ee => (0, Fe.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: qe(ee.nameKey)
            }, `${ee.level}|${ee.nameKey}`)))
          })]
        }), 0 === Me.length && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: qe("greenvilleGame:levelUpHeading")
          }), (0, Fe.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: qe("greenvilleGame:jobLevel", {
              job: ye,
              level: Ne
            })
          })]
        })]
      })
    }
    const IM = "greenvilleMarketView";

    function iM(ee) {
      return ee.map((ee => {
        let [Pe, Ne, Me, qe, ye, Ye] = ee;
        return {
          key: `${Pe}|${Ne}|${Me}|${qe}|${ye}`,
          icon: Pe,
          target: [Ne, Me, qe],
          item: ye,
          label: Ye
        }
      }))
    }

    function OM(ee, Pe) {
      return Pe > 0 ? ee + Pe : 0
    }
    class cM {
      constructor(ee) {
        this.Dx = ee, this.view = null
      }
      getView() {
        return this.view
      }
      qR(ee) {
        const Pe = performance.now();
        switch (ee[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [Ne, Me, qe, ye, Ye, te] = ee;
            this.view = {
              job: {
                kind: Ne,
                goods: Me,
                shelves: ye,
                speedyEndsAt: OM(Pe, Ye),
                onTimeEndsAt: OM(Pe, te)
              },
              waypoints: iM(qe)
            };
            break
          }
          case "marketStock": {
            const [Ne, Me, qe, ye, Ye] = ee;
            this.view = {
              job: {
                kind: Ne,
                goods: Me,
                shelves: [],
                speedyEndsAt: OM(Pe, ye),
                onTimeEndsAt: OM(Pe, Ye)
              },
              waypoints: iM(qe)
            };
            break
          }
          case "marketDeliver": {
            const [Ne, Me, qe, ye, Ye, te] = ee;
            this.view = {
              job: {
                kind: Ne,
                parcelsLeft: Me,
                delivered: qe,
                gold: ye,
                endsAt: Pe + te
              },
              waypoints: iM(Ye)
            };
            break
          }
        }
        this.Dx(this.view)
      }
    }
    var aM = Ne(42015);
    const bM = [{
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

    function eq(ee) {
      var Pe;
      let {
        controller: Ne
      } = ee;
      (0, Xe.k)(IM, null);
      const Me = null === (Pe = Ne.getView()) || void 0 === Pe ? void 0 : Pe.job;
      return "marketDeliver" !== (null === Me || void 0 === Me ? void 0 : Me.kind) ? null : (0, Fe.jsx)(he.f, {
        placement: "topCentre",
        children: (0, Fe.jsx)(Pq, {
          endsAt: Me.endsAt,
          delivered: Me.delivered
        })
      })
    }

    function Pq(ee) {
      let {
        endsAt: Pe,
        delivered: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), ye = (0, aM.j)(Pe), Ye = (0, qe.useRef)(null), te = (0, qe.useRef)(null), le = (0, qe.useRef)({
        endsAt: Pe,
        delivered: Ne
      }), [se, xe] = (0, qe.useState)(null);
      return (0, qe.useLayoutEffect)((() => {
        const ee = Ne > le.current.delivered ? Math.round((Pe - le.current.endsAt) / 1e3) : 0;
        var Me;
        (le.current = {
          endsAt: Pe,
          delivered: Ne
        }, ee <= 0) || (xe((Pe => {
          var Ne;
          return {
            seconds: ee,
            token: (null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.token) && void 0 !== Ne ? Ne : 0) + 1
          }
        })), (0, Qe.b)() || (null === (Me = te.current) || void 0 === Me || Me.cancel(), te.current = Ye.current.animate(bM, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Pe, Ne]), (0, qe.useEffect)((() => () => {
        var ee;
        null === (ee = te.current) || void 0 === ee || ee.cancel()
      }), []), (0, Fe.jsxs)("div", {
        className: me()("GreenvilleMarketCountdown Market", {
          Urgent: ye < 10
        }),
        role: "timer",
        children: [(0, Fe.jsx)("div", {
          ref: Ye,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, aM.d)(ye)
        }), null !== se && (0, Fe.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            xe(null)
          },
          children: Me("greenvilleGame:marketCountdownAdded", {
            seconds: se.seconds
          })
        }, se.token)]
      })
    }

    function Nq(ee) {
      var Pe;
      let {
        controller: Ne
      } = ee;
      (0, Xe.k)(IM, null);
      const Me = null === (Pe = Ne.getView()) || void 0 === Pe ? void 0 : Pe.job;
      return Me ? (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Me.kind && (0, Fe.jsx)(yq, {
          shift: Me
        }), "marketDeliver" !== Me.kind && (0, Fe.jsx)(Mq, {
          task: Me
        })]
      }) : null
    }

    function Mq(ee) {
      let {
        task: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)(), Me = "marketPick" === Pe.kind && Pe.goods.every((ee => {
        let [, Pe] = ee;
        return 0 === Pe
      }));
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ne("marketPick" === Pe.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, Fe.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Pe.goods.map((ee => {
            let [Pe, Me, qe] = ee;
            return (0, Fe.jsxs)("li", {
              className: me()("GreenvilleTrackerRow", {
                Done: 0 === Me
              }),
              children: [(0, Fe.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, Fe.jsx)(ue.c, {
                  itemName: Pe,
                  amount: 0
                })
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, tM.f)(Ne, Pe)
              }), (0, Fe.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [qe - Me, "/", qe]
              })]
            }, Pe)
          }))
        }), Me && (0, Fe.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ne("greenvilleGame:marketPanelReturn")
        }), (0, Fe.jsx)(qq, {
          speedyEndsAt: Pe.speedyEndsAt,
          onTimeEndsAt: Pe.onTimeEndsAt
        })]
      })
    }

    function qq(ee) {
      let {
        speedyEndsAt: Pe,
        onTimeEndsAt: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), qe = (0, aM.j)(Pe), ye = (0, aM.j)(Ne);
      return qe > 0 ? (0, Fe.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Me("greenvilleGame:marketPanelSpeedy", {
          seconds: qe
        })
      }) : ye > 0 ? (0, Fe.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: Me("greenvilleGame:marketPanelOnTime", {
          seconds: ye
        })
      }) : null
    }

    function yq(ee) {
      let {
        shift: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Ne("greenvilleGame:marketPanelDeliveries")
        }), (0, Fe.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, Fe.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ne("greenvilleGame:marketPanelParcels")
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Pe.parcelsLeft
            })]
          }), (0, Fe.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ne("greenvilleGame:marketPanelDelivered")
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Pe.delivered
            })]
          }), (0, Fe.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Ne("greenvilleGame:marketPanelEarned")
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, Fe.jsx)(ue.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, eP.e)(Pe.gold)
            })]
          })]
        }), 0 === Pe.parcelsLeft && (0, Fe.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Ne("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Yq = Ne(65850);
    const tq = [1, .8, .2],
      lq = .02,
      sq = [];
    class Qq {
      constructor(ee, Pe) {
        this.api = ee, this.market = Pe, this.shelves = sq, this.goods = new Map
      }
      frame() {
        var ee;
        const Pe = null === (ee = this.market.getView()) || void 0 === ee ? void 0 : ee.job,
          Ne = "marketPick" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? Pe.shelves : sq;
        if (Ne !== this.shelves) {
          this.shelves = Ne;
          for (const [ee, Pe] of this.goods) {
            Ne.some((Pe => {
              let [Ne] = Pe;
              return Ne === ee
            })) || (this.disposeMeshes(Pe), this.goods.delete(ee))
          }
          for (const [ee, Pe] of Ne) this.goods.has(ee) || this.goods.set(ee, [this.buildMesh(Pe, !1), this.buildMesh(Pe, !0)])
        }
      }
      dispose() {
        for (const ee of this.goods.values()) this.disposeMeshes(ee);
        this.goods.clear(), this.shelves = sq
      }
      buildMesh(ee, Pe) {
        const Ne = [ee[0], ee[1], ee[2]],
          Me = [],
          qe = [];
        for (let ye = 0; ye < ee.length; ye += 6) {
          const Ye = [ee[ye] - Ne[0] - lq, ee[ye + 1] - Ne[1] - lq, ee[ye + 2] - Ne[2] - lq],
            te = [ee[ye + 3] - Ne[0] + lq, ee[ye + 4] - Ne[1] + lq, ee[ye + 5] - Ne[2] + lq],
            le = [te[0] - Ye[0], te[1] - Ye[1], te[2] - Ye[2]],
            se = [(Ye[0] + te[0]) / 2, (Ye[1] + te[1]) / 2, (Ye[2] + te[2]) / 2];
          Pe ? (0, Yq.d)(Me, qe, se, le, .06) : (0, Yq.i)(Me, qe, se, le)
        }
        return this.api.createGameMesh({
          positions: Me,
          indices: qe
        }, {
          rgb: tq,
          alpha: Pe ? .85 : .14
        }, Ne)
      }
      disposeMeshes(ee) {
        for (const Pe of ee) this.api.disposeGameMesh(Pe)
      }
    }
    const xq = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Rq = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Lq(ee) {
      let {
        market: Pe,
        markers: Ne
      } = ee;
      (0, Xe.k)(IM, null);
      const Me = Pe.getView();
      if (null === Me || void 0 === Me || !Me.waypoints.length) return null;
      const {
        job: qe,
        waypoints: ye
      } = Me, Ye = "marketDeliver" === qe.kind ? [] : qe.goods;
      return (0, Fe.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: ye.map((ee => {
          var Pe, Me;
          return (0, Fe.jsx)(mq, {
            waypoint: ee,
            left: null !== (Pe = null === (Me = Ye.find((Pe => {
              let [Ne] = Pe;
              return Ne === ee.item
            }))) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Pe ? Pe : null,
            bind: Ne.waypoints.bindMarker(ee.key)
          }, ee.key)
        }))
      })
    }

    function mq(ee) {
      let {
        waypoint: {
          icon: Pe,
          item: Ne,
          label: Me
        },
        left: qe,
        bind: ye
      } = ee;
      return (0, Fe.jsxs)(hq, {
        bind: ye,
        look: Rq[Pe],
        label: Me,
        children: [null !== Ne && (0, Fe.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, Fe.jsx)(ue.c, {
            itemName: Ne,
            amount: 0
          })
        }), null !== qe && (0, Fe.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", qe]
        }), null === Ne && (0, Fe.jsx)(FP.b, {
          name: xq[Pe]
        })]
      })
    }

    function hq(ee) {
      let {
        bind: Pe,
        look: Ne,
        label: Me,
        extra: qe,
        children: ye
      } = ee;
      return (0, Fe.jsxs)("div", {
        ref: Pe,
        className: me()("GreenvilleMarketWaypoint", {
          House: "house" === Ne,
          Shelf: "shelf" === Ne
        }),
        children: ["house" === Ne && (0, Fe.jsx)(uq, {}), (0, Fe.jsx)(NP.e, {
          level: "plain" === Ne ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: ye
        }), qe, (0, Fe.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Me && (0, Fe.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Me
          }), (0, Fe.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function uq() {
      const ee = (0, qe.useRef)(null);
      return (0, GN.e)(ee), (0, Fe.jsx)("span", {
        ref: ee,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Hq = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Xq {
      constructor(ee) {
        this.market = ee, this.waypoints = new se.e(Hq, "greenvilleGame:marketDistance")
      }
      frame(ee, Pe) {
        this.waypoints.setRender(ee);
        const Ne = this.market.getView();
        if (Ne && this.waypoints.hasMarkers())
          for (const {
              key: Me,
              icon: qe,
              target: ye
            }
            of Ne.waypoints) {
            const [ee, Ye, te] = ye;
            if (this.waypoints.update(Me, ee, Ye + 1, te, Pe), "marketShelf" === qe && "marketPick" === Ne.job.kind) {
              const Ne = null !== Pe && Math.hypot(ee - Pe[0], te - Pe[2]) < 6;
              this.waypoints.toggleClass(Me, "Near", Ne)
            }
          }
      }
    }
    const dq = "greenvilleMapView",
      Vq = {
        open: !1
      };
    class Fq extends HP {
      constructor(ee, Pe, Ne) {
        super(Vq, ee, Pe), this.nav = Ne, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ee) {
        super.set(ee), this.nav.setFullMapOpen(ee.open)
      }
    }
    var Sq = Ne(66285),
      Zq = Ne(66299);
    const jq = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Kq(ee, Pe) {
      return Pe.map(((Pe, Ne) => {
        const Me = Pe.lastIndexOf(" "),
          qe = Pe.slice(Me + 1);
        let ye = jq[qe];
        return void 0 === ye && (console.warn(`Greenville street "${Pe}" has no suffix abbreviation`), ye = qe), {
          axis: ee,
          line: Ne,
          name: Pe,
          shortName: Pe.slice(0, Me),
          suffix: ye
        }
      }))
    }
    const zq = {
        eastWest: Kq("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Kq("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Wq = {
        kind: "outside"
      };

    function kq(ee, Pe, Ne) {
      return 100 * (ee + 1) + Pe + (Ne ? 1 : 0)
    }

    function Dq(ee, Pe, Ne, Me) {
      return {
        x0: FM + ee,
        z0: FM + Pe,
        x1: FM + ee + Ne - 1,
        z1: FM + Pe + Me - 1
      }
    }
    let Jq = null;

    function vq(ee, Pe, Ne, Me) {
      if (Me && "outside" !== Me.kind) {
        const {
          box: Ne
        } = Me;
        if (!KM(Ne, ee, Pe) && KM({
            x0: Ne.x0 - 2,
            z0: Ne.z0 - 2,
            x1: Ne.x1 + 2,
            z1: Ne.z1 + 2
          }, ee, Pe)) return Me
      }
      return function(ee, Pe, Ne) {
        const {
          eastWest: Me,
          northSouth: qe
        } = zq;
        switch (ee.kind) {
          case "outside":
            return Wq;
          case "street": {
            const Pe = ee.segment * ZM + SM,
              Ne = ee.line * ZM;
            return {
              kind: "street",
              box: "eastWest" === ee.axis ? Dq(Pe, Ne, ZM - SM, SM) : Dq(Ne, Pe, SM, ZM - SM),
              street: zq[ee.axis][ee.line],
              block: 100 * (ee.segment + 1)
            }
          }
          case "junction": {
            const ye = Dq(ee.column * ZM, ee.row * ZM, SM, SM),
              Ye = [Me[ee.row], qe[ee.column]],
              te = "street" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? Ne.street : "junction" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? Ne.along : null,
              le = te && Ye.includes(te) ? te : Math.abs(Math.sin(Pe)) > Math.abs(Math.cos(Pe)) ? Ye[0] : Ye[1];
            return {
              kind: "junction",
              box: ye,
              along: le,
              cross: le === Ye[0] ? Ye[1] : Ye[0]
            }
          }
          case "plot": {
            const Pe = ee.column * ZM + SM + ee.dx * SM,
              Ne = ee.row * ZM + SM + ee.dz * SM,
              qe = 0 === ee.dz;
            return {
              kind: "plot",
              box: Dq(Pe, Ne, SM, SM),
              plotId: (ye = (FM + Pe) / SM, Ye = (FM + Ne) / SM, Jq || (Jq = new Map(DM().map(((ee, Pe) => {
                let {
                  chunk: Ne
                } = ee;
                return [`${Ne[0]},${Ne[2]}`, Pe + 1]
              })))), Jq.get(`${ye},${Ye}`)),
              number: kq(ee.column, 0 === ee.dx ? 30 : 70, qe),
              street: Me[qe ? ee.row : ee.row + 1],
              neighbourhood: ee.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Pe,
              row: Ne,
              district: qe
            } = ee;
            return {
              kind: "tile",
              box: Dq(Pe * ZM + SM, Ne * ZM + SM, ZM - SM, ZM - SM),
              district: qe,
              number: kq(Pe, 50, !0),
              street: Me[Ne]
            }
          }
        }
        var ye, Ye
      }(function(ee, Pe) {
        const Ne = ee - FM,
          Me = Pe - FM;
        if (Ne < 0 || Me < 0 || Ne >= jM || Me >= jM) return {
          kind: "outside"
        };
        const qe = Math.floor(Ne / ZM),
          ye = Math.floor(Me / ZM),
          Ye = Ne - qe * ZM - SM,
          te = Me - ye * ZM - SM;
        if (Ye < 0 && te < 0) return {
          kind: "junction",
          column: qe,
          row: ye
        };
        if (te < 0) return {
          kind: "street",
          axis: "eastWest",
          line: ye,
          segment: qe
        };
        if (Ye < 0) return {
          kind: "street",
          axis: "northSouth",
          line: qe,
          segment: ye
        };
        const le = zM[ye][qe];
        return "residential" === le.kind ? {
          kind: "plot",
          column: qe,
          row: ye,
          dx: Math.floor(Ye / SM),
          dz: Math.floor(te / SM),
          neighbourhood: le.name
        } : {
          kind: "tile",
          column: qe,
          row: ye,
          district: le.district
        }
      }(ee, Pe), Ne, Me)
    }

    function pq(ee) {
      switch (ee.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ee.along.name}|${ee.cross.name}`;
        case "plot":
        case "tile":
          return `${ee.kind}|${ee.number}|${ee.street.name}`;
        case "street":
          return `street|${ee.block}|${ee.street.name}`
      }
    }
    const Aq = XM.d.ix,
      nq = {
        origin: FM,
        size: jM,
        oP: -2 * Aq,
        gP: 4 * Aq
      },
      Uq = new Set(["quarry", "industry"]);
    const wq = {
        origin: 1562 * Aq,
        size: 13 * Aq,
        oP: 0,
        gP: 5 * Aq
      },
      Eq = Ne.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Tq = Ne(66312),
      oq = Ne(66290),
      gq = Ne(42916),
      Gq = Ne(42908),
      rq = Ne(948);
    const Bq = XM.d.ix;
    class Cq {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.map = Pe, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Bq, Bq), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.DL = !1, this.ids = new Uint16Array(Bq * Bq), this.tops = new Int32Array(Bq * Bq), this.edgeIds = new Uint16Array(Bq), this.edgeTops = new Int32Array(Bq), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ee => {
          this.cancelIdle = null;
          let Pe = !1;
          const Ne = performance.now();
          let Me = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const qe of this.order) {
              if (!this.readVersions(qe)) continue;
              const ye = !ee.didTimeout && ee.timeRemaining() < 2;
              if (!Me && (ye || performance.now() - Ne > 6)) {
                Pe = !0;
                break
              }
              Me = !1, this.versions.set(this.current, qe * this.layers), this.paint(qe % this.columns, Math.floor(qe / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Pe ? 0 : 500)
        };
        const {
          origin: Me,
          size: qe,
          oP: ye,
          gP: Ye
        } = Pe.area;
        this.columns = qe / Bq, this.lowestLayer = ye / Bq, this.layers = (Ye - ye) / Bq, this.plots = new Set(Ne.map((ee => {
          let {
            chunkX: Pe,
            chunkZ: Ne
          } = ee;
          return Ne * this.columns + Pe
        }))), this.heights = new Int32Array(qe * qe).fill(gq.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = qe, this.canvas.height = qe, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Ne.length ? (this.focusOn(Me + qe / 2, Me + qe / 2), Promise.all([(0, Gq.c)(), this.drawBakedMap()]).then((ee => {
          let [Pe] = ee;
          this.colours = {
            lookup: Pe,
            drawn: Pe.getDrawnIds()
          }
        }), (ee => {
          console.error("Greenville map: block colours failed to load", ee)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ee) {
        this.host = ee, null === ee || void 0 === ee || ee.replaceChildren(this.canvas)
      }
      focusOn(ee, Pe) {
        const {
          columns: Ne
        } = this, {
          origin: Me
        } = this.map.area, qe = Math.min(Ne - 1, Math.max(0, Math.floor((ee - Me) / Bq))), ye = Math.min(Ne - 1, Math.max(0, Math.floor((Pe - Me) / Bq)));
        qe === this.focus.column && ye === this.focus.row || (this.focus = {
          column: qe,
          row: ye
        }, this.order = [...this.plots].sort(((ee, Pe) => Math.hypot(ee % Ne - qe, Math.floor(ee / Ne) - ye) - Math.hypot(Pe % Ne - qe, Math.floor(Pe / Ne) - ye))))
      }
      forget(ee, Pe) {
        const Ne = Pe * this.columns + ee;
        this.stale[Ne] = 1, this.versions.fill(NaN, Ne * this.layers, (Ne + 1) * this.layers)
      }
      dispose() {
        var ee, Pe;
        null !== this.timer && clearTimeout(this.timer), null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.host = null, this.DL = !0, null === (Pe = this.baked) || void 0 === Pe || Pe.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ee = await fetch(this.map.imageUrl);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          const Pe = await createImageBitmap(await ee.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.DL) return void Pe.close();
          this.baked = Pe, this.context.drawImage(Pe, 0, 0)
        } catch (ee) {
          console.error("Greenville map: the baked map failed to load", ee)
        }
      }
      schedule(ee) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, rq.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), ee)
      }
      readVersions(ee) {
        const {
          origin: Pe
        } = this.map.area, Ne = Pe / Bq + ee % this.columns, Me = Pe / Bq + Math.floor(ee / this.columns);
        let qe = !1;
        for (let Ye = 0; Ye < this.layers; Ye++) {
          var ye;
          const Pe = null !== (ye = this.api.getChunkVersion(Ne, this.lowestLayer + Ye, Me)) && void 0 !== ye ? ye : 0;
          this.current[Ye] = Pe, qe ||= Pe !== this.versions[ee * this.layers + Ye]
        }
        return qe
      }
      repaintIfPainted(ee, Pe) {
        const Ne = Pe * this.columns + ee;
        ee < this.columns && Pe < this.columns && 1 === this.painted[Ne] && this.versions.fill(NaN, Ne * this.layers, (Ne + 1) * this.layers)
      }
      storeHeights(ee, Pe) {
        const {
          size: Ne
        } = this.map.area;
        let Me = !1,
          qe = !1;
        for (let ye = 0; ye < this.ids.length; ye++) {
          const Ye = ye % Bq,
            te = Math.floor(ye / Bq),
            le = (Pe * Bq + te) * Ne + ee * Bq + Ye,
            se = 0 === this.ids[ye] ? gq.e : this.tops[ye];
          this.heights[le] !== se && (Me ||= Ye === Bq - 1, qe ||= te === Bq - 1, this.heights[le] = se)
        }
        Me && this.repaintIfPainted(ee + 1, Pe), qe && this.repaintIfPainted(ee, Pe + 1)
      }
      readEdgeHeights(ee, Pe, Ne, Me, qe) {
        const {
          origin: ye,
          size: Ye,
          oP: te,
          gP: le
        } = this.map.area;
        this.api.readColumnTops(ee, Pe, Ne, Me, te, le, qe, this.edgeIds, this.edgeTops);
        const se = Ne - ee;
        for (let Qe = 0; Qe < Bq; Qe++) {
          const Ne = (Pe - ye + Math.floor(Qe / se)) * Ye + ee - ye + Qe % se;
          this.heights[Ne] = 0 === this.edgeIds[Qe] ? gq.e : this.edgeTops[Qe]
        }
      }
      paint(ee, Pe, Ne, Me) {
        const {
          origin: qe,
          size: ye,
          oP: Ye,
          gP: te
        } = this.map.area, le = Pe * this.columns + ee, se = 1 === this.stale[le];
        this.stale[le] = 0;
        const Qe = qe + ee * Bq,
          xe = qe + Pe * Bq,
          Re = ye - (ee + 1) * Bq,
          {
            ids: Le,
            tops: me,
            heights: he
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(se && (this.context.clearRect(Re, Pe * Bq, Bq, Bq), this.baked && this.context.drawImage(this.baked, Re, Pe * Bq, Bq, Bq, Re, Pe * Bq, Bq, Bq), Le.fill(0), this.storeHeights(ee, Pe)));
        this.painted[le] = 1, this.api.readColumnTops(Qe, xe, Qe + Bq, xe + Bq, Ye, te, Me, Le, me), this.storeHeights(ee, Pe), this.plots.has(le - 1) || this.readEdgeHeights(Qe - 1, xe, Qe, xe + Bq, Me), this.plots.has(le - this.columns) || this.readEdgeHeights(Qe, xe - 1, Qe + Bq, xe, Me);
        const ue = this.image.data;
        for (let He = 0; He < Bq; He++)
          for (let Me = 0; Me < Bq; Me++) {
            const qe = 4 * (He * Bq + Bq - 1 - Me),
              Ye = Le[He * Bq + Me];
            if (0 === Ye) {
              ue[qe + 3] = 0;
              continue
            }
            const te = ee * Bq + Me,
              le = Pe * Bq + He;
            Ne.drawPixel(ue, qe, Ye, me[He * Bq + Me], he[(le - 1) * ye + te], he[le * ye + te - 1])
          }
        this.context.putImageData(this.image, Re, Pe * Bq)
      }
    }
    const fq = 5 * Math.PI / 180,
      Iq = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class iq {
      constructor(ee) {
        this.onTerrainHost = ee, this.terrainHost = null, this.xR = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Iq
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ee => {
          this.terrainHost = ee, this.onTerrainHost()
        }, this.mountWorld = ee => {
          var Pe;
          this.xR = ee, this.written = {
            ...Iq
          }, null === (Pe = this.worldResize) || void 0 === Pe || Pe.disconnect(), this.worldResize = null, ee && (this.worldResize = new ResizeObserver((ee => {
            let [Pe] = ee;
            this.worldPx = {
              width: Pe.contentRect.width,
              height: Pe.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ee))
        }, this.mountArrow = ee => {
          var Pe;
          this.arrowTrack = ee, this.arrow = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".GreenvilleNavArrow")) && void 0 !== Pe ? Pe : null, this.written = {
            ...Iq
          }
        }, this.mountGoal = ee => {
          this.goalTrack = ee, ee && (ee.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ee) {
        this.goal = ee, this.goalTrack && (this.goalTrack.hidden = null === ee), this.written.left = NaN
      }
      write(ee, Pe, Ne, Me, qe, ye, Ye) {
        const {
          xR: te,
          arrowTrack: le,
          arrow: se,
          written: Qe
        } = this;
        if (!te || !le || !se) return;
        const xe = Math.abs(Math.atan2(Math.sin(Ne - Qe.heading), Math.cos(Ne - Qe.heading))),
          Re = ye !== Qe.scale,
          {
            width: Le,
            height: me
          } = this.worldPx,
          he = Re || !(Math.hypot((Me - Qe.left) * Le, (qe - Qe.top) * me) < 1),
          ue = Re || !(Math.hypot(ee - Qe.u, Pe - Qe.v) * Math.min(Le, me) * ye < 1);
        he && (this.written.left = Me, this.written.top = qe, te.style.transform = `translate(${100*Me}%, ${100*qe}%) scale(${ye})`, this.writeGoal(Me, qe, ye)), ue && (this.written.u = ee, this.written.v = Pe, le.style.transform = `translate(${100*ee}%, ${100*Pe}%)`), (Re || xe >= fq) && (se.style.transform = `translate(-50%, -50%) scale(${1/ye}) rotate(${180+180*Ne/Math.PI}deg)`, this.written.heading = Ne), Re && (te.style.setProperty("--greenville-map-unzoom", String(1 / ye)), te.style.setProperty("--greenville-map-fade", String(Ye)), this.written.scale = ye)
      }
      writeGoal(ee, Pe, Ne) {
        const {
          goal: Me,
          goalTrack: qe
        } = this;
        if (!Me || !qe) return;
        const ye = ee + Me[0] * Ne - .5,
          Ye = Pe + Me[1] * Ne - .5,
          te = Math.min(1, .4 / Math.max(Math.abs(ye), Math.abs(Ye)));
        qe.style.transform = `translate(${100*(.5+ye*te)}%, ${100*(.5+Ye*te)}%)`
      }
    }
    const Oq = "greenvilleNavAddress",
      cq = "greenvilleNavPlots",
      aq = "greenvilleNavMarkers",
      bq = {
        kind: "outside"
      };
    class ey {
      constructor(ee, Pe, Ne, Me) {
        this.map = ee, this.publishAddress = Pe, this.publishPlots = Ne, this.publishMarkers = Me, this.address = bq, this.addressKey = pq(bq), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = oq.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new iq(this.placeTerrain), this.fullMap = new iq(this.placeTerrain);
        const {
          origin: qe,
          size: ye
        } = ee.area;
        this.logLocalScale = Math.log(ye / 80), this.plots = {
          plots: (ee.city ? DM() : []).map(((ee, Pe) => {
            let {
              chunk: Ne,
              facing: Me
            } = ee;
            return {
              plotId: Pe + 1,
              chunkX: Ne[0] - qe / XM.d.ix,
              chunkZ: Ne[2] - qe / XM.d.ix,
              facing: Me,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ee) {
        this.terrain = new Cq(ee, this.map, this.plots.plots)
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
      setGoal(ee) {
        const {
          origin: Pe,
          size: Ne
        } = this.map.area;
        this.minimap.setGoal(ee && [(Pe + Ne - ee.x) / Ne, (ee.z - Pe) / Ne])
      }
      qR(ee) {
        const Pe = [...this.plots.plots];
        for (const [ye, Ye, te] of "plotsAll" === ee[0] ? ee[1] : [ee[1]]) {
          const ee = Pe[ye - 1];
          var Ne;
          if (ee.state === Ye && ee.mine === te || (Pe[ye - 1] = {
              ...ee,
              state: Ye,
              mine: te
            }), ee.state !== Ye) null === (Ne = this.terrain) || void 0 === Ne || Ne.forget(ee.chunkX, ee.chunkZ)
        }
        this.plots = {
          plots: Pe,
          animate: "plotsOne" === ee[0]
        };
        const Me = Pe.find((ee => ee.mine)),
          qe = this.map.area.origin / XM.d.ix;
        this.homeGate = Me ? function(ee, Pe, Ne) {
          const Me = ee[0] * VM,
            qe = ee[2] * VM,
            ye = VM / 2 + .5;
          return "north" === Pe ? [Me + ye, qe - Ne] : [Me + VM - ye, qe + VM + Ne]
        }([Me.chunkX + qe, 0, Me.chunkZ + qe], Me.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ee) {
        this.markers = ee.map((ee => {
          const [Pe, Ne] = [this.toMapUnits(ee[2]), this.toMapUnits(ee[3])];
          return "mapPlace" === ee[0] ? {
            kind: "place",
            place: ee[1],
            x: Pe,
            z: Ne
          } : {
            kind: "npc",
            face: null === ee[1] ? "npc" : `npc_${ee[1]}`,
            x: Pe,
            z: Ne
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ee) {
        ee !== this.fullMapOpen && (this.fullMapOpen = ee, this.fullMapZoom = oq.e, this.placeTerrain())
      }
      setFullMapZoom(ee) {
        this.fullMapZoom = ee
      }
      frame(ee, Pe, Ne) {
        if (!Pe) return;
        const Me = Math.floor(Pe[0]),
          qe = Math.floor(Pe[1]),
          ye = Math.floor(Pe[2]),
          {
            origin: Ye,
            size: te
          } = this.map.area;
        if (Me !== this.block.x || qe !== this.block.y || ye !== this.block.z) {
          Me === this.block.x && ye === this.block.z || (this.terrain.focusOn(Me, ye), this.address = vq(Me, ye, ee.cameraHeading, this.address)), this.block = {
            x: Me,
            y: qe,
            z: ye
          };
          const Pe = this.map.city && (le = this.address, se = qe, Qe = this.inSewers, !(se >= (Qe ? -1 : -3)) && ("street" === le.kind || "junction" === le.kind || "tile" === le.kind && !Uq.has(le.district))),
            Ne = pq(this.address);
          Ne === this.addressKey && Pe === this.inSewers || (this.addressKey = Ne, this.inSewers = Pe, this.publishAddress(this.address))
        }
        var le, se, Qe;
        const xe = performance.now(),
          Re = function(ee, Pe, Ne, Me) {
            return !ee || Me || "tile" === Pe.kind && "quarry" === Pe.district ? 1 : Ne || "plot" !== Pe.kind && "tile" !== Pe.kind ? 0 : 1
          }(this.map.city, this.address, Ne, this.inSewers);
        if (this.zoom !== Re) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ee = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(xe - this.lastFrameMs) / 150);
          this.zoom += (Re - this.zoom) * (Number.isNaN(ee) ? 1 : ee), Math.abs(Re - this.zoom) < .002 && (this.zoom = Re)
        }
        this.lastFrameMs = xe;
        const Le = (Ye + te - Pe[0]) / te,
          me = (Pe[2] - Ye) / te,
          he = ee.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ee,
            x: Pe,
            y: Ne
          } = this.fullMapZoom;
          this.fullMap.write(Le, me, he, Pe, Ne, ee, 0)
        } else if (this.isMapShown()) {
          const ee = Math.exp(this.zoom * this.logLocalScale),
            Pe = Le + (.5 - Le) * this.zoom - Le * ee,
            Ne = me + (.5 - me) * this.zoom - me * ee;
          this.minimap.write(Le, me, he, Pe, Ne, ee, this.zoom)
        }
      }
      toMapUnits(ee) {
        return (ee - this.map.area.origin) / XM.d.ix
      }
    }
    const Py = jM / XM.d.ix,
      Ny = `matrix(-1 0 0 1 ${Py} 0)`,
      My = .08,
      qy = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      yy = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Yy = {
        quarry: JM.mining,
        industry: JM.demolition,
        market: JM.market,
        lumberMill: JM.woodcutting,
        farm: JM.farming,
        dealership: "Light Blue Car"
      },
      ty = {
        drillBay: JM.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: JM.demolition,
        farmField: JM.farming,
        woods: JM.woodcutting
      },
      ly = zM.flatMap(((ee, Pe) => ee.map(((ee, Ne) => ({
        tile: ee,
        x: 1 + 3 * Ne,
        z: 1 + 3 * Pe
      }))))),
      sy = ly.flatMap((ee => {
        let {
          tile: Pe,
          x: Ne,
          z: Me
        } = ee;
        return "residential" === Pe.kind ? [] : [{
          tile: Pe,
          x: Ne,
          z: Me
        }]
      })),
      Qy = ly.flatMap((ee => {
        let {
          tile: Pe,
          x: Ne,
          z: Me
        } = ee;
        return "residential" === Pe.kind ? [{
          name: Pe.name,
          x: Ne,
          z: Me
        }] : []
      })),
      xy = [...zq.eastWest, ...zq.northSouth],
      Ry = {
        "--greenville-sewers-fog": 32 / (2 * jM) * 100 + "%"
      },
      Ly = {
        "--greenville-map-tile": 2 / Py * 100 + "cqw"
      };

    function my(ee, Pe) {
      return {
        left: (Py - ee) / Py * 100 + "%",
        top: Pe / Py * 100 + "%"
      }
    }

    function hy(ee) {
      let {
        axis: Pe,
        line: Ne
      } = ee;
      const Me = .3,
        qe = 3 * Ne + Me,
        ye = Py - .6;
      return "eastWest" === Pe ? {
        x: Me,
        y: qe,
        width: ye,
        height: .4
      } : {
        x: qe,
        y: Me,
        width: .4,
        height: ye
      }
    }

    function uy(ee) {
      let {
        controller: Pe,
        full: Ne = !1
      } = ee;
      const Me = Ne ? Pe.fullMap : Pe.minimap;
      (0, Xe.k)(cq, null), (0, Xe.k)(Oq, null);
      const qe = Pe.isInSewers(),
        {
          plots: ye,
          animate: Ye
        } = Pe.getPlots(),
        {
          city: te
        } = Pe.map;
      return (0, Fe.jsxs)("div", {
        className: me()("GreenvilleNavMap", {
          Full: Ne,
          Sewers: qe
        }),
        style: Ne ? Ly : void 0,
        children: [(0, Fe.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Me.mountWorld,
          children: (0, Fe.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [te && (0, Fe.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Py} ${Py}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, Fe.jsxs)("g", {
                transform: Ny,
                children: [(0, Fe.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Py,
                  height: Py
                }), xy.map((ee => (0, Fe.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...hy(ee)
                }, ee.name))), sy.map((ee => {
                  let {
                    tile: Pe,
                    x: Ne,
                    z: Me
                  } = ee;
                  return (0, Fe.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Pe.district,
                    x: Ne,
                    y: Me,
                    width: 2,
                    height: 2
                  }, Pe.district)
                })), ye.map((ee => (0, Fe.jsx)(dy, {
                  plot: ee,
                  animate: Ye
                }, ee.plotId)))]
              })
            }), (0, Fe.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Me.mountTerrain
            }), te && (0, Fe.jsxs)(Fe.Fragment, {
              children: [(0, Fe.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Py} ${Py}`,
                preserveAspectRatio: "none",
                children: (0, Fe.jsx)("g", {
                  transform: Ny,
                  children: ye.map((ee => (0, Fe.jsx)("rect", {
                    className: me()("GreenvilleNavLot", {
                      Vacant: "vacant" === ee.state,
                      Loading: "loading" === ee.state,
                      Mine: ee.mine
                    }),
                    x: ee.chunkX + My,
                    y: ee.chunkZ + My,
                    width: .84,
                    height: .84
                  }, ee.plotId)))
                })
              }), qe && (0, Fe.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Eq,
                alt: "",
                draggable: !1
              }), sy.map((ee => {
                let {
                  tile: Pe,
                  x: Ne,
                  z: Me
                } = ee;
                const qe = Yy[Pe.district];
                return qe && (0, Fe.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: my(Ne + 1, Me + 1),
                  children: (0, Fe.jsx)(ue.c, {
                    itemName: qe,
                    amount: 0
                  })
                }, Pe.district)
              })), Ne && (0, Fe.jsx)(Hy, {}), (0, Fe.jsx)(Xy, {
                controller: Pe
              })]
            }), (0, Fe.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Me.mountArrow,
              children: [qe && (0, Fe.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Ry
              }), (0, Fe.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, Fe.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, Fe.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), ye.map((ee => ee.mine && (0, Fe.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: my(ee.chunkX + .5, ee.chunkZ + ("north" === ee.facing ? 0 : 1)),
              children: (0, Fe.jsx)(FP.b, {
                name: "house"
              })
            }, ee.plotId)))]
          })
        }), !Ne && (0, Fe.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Pe.minimap.mountGoal,
          children: (0, Fe.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, Fe.jsx)(FP.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Hy() {
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [sy.map((ee => {
          let {
            tile: Pe,
            x: Ne,
            z: Me
          } = ee;
          return (0, Fe.jsx)("span", {
            className: me()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Pe.district in Yy
            }),
            style: my(Ne + 1, Me + 1),
            children: WM[Pe.district]
          }, Pe.district)
        })), Qy.map((ee => {
          let {
            name: Pe,
            x: Ne,
            z: Me
          } = ee;
          return (0, Fe.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: my(Ne + 1, Me + 1),
            children: Pe
          }, Pe)
        }))]
      })
    }

    function Xy(ee) {
      let {
        controller: Pe
      } = ee;
      return (0, Xe.k)(aq, null), (0, Fe.jsx)(Fe.Fragment, {
        children: Pe.getMarkers().map(((ee, Pe) => (0, Fe.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: my(ee.x, ee.z),
          children: ["npc" === ee.kind && (0, Fe.jsx)(Tq.c, {
            icon: ee.face
          }), "place" === ee.kind && (0, Fe.jsx)(ue.c, {
            itemName: ty[ee.place],
            amount: 0
          })]
        }, Pe)))
      })
    }
    const dy = (0, qe.memo)((function(ee) {
      let {
        plot: Pe,
        animate: Ne
      } = ee;
      const Me = (0, qe.useRef)(null),
        ye = (0, qe.useRef)(Pe.state),
        Ye = (0, qe.useRef)(null);
      return (0, qe.useLayoutEffect)((() => {
        var ee;
        const qe = ye.current;
        ye.current = Pe.state, qe !== Pe.state && (null === (ee = Ye.current) || void 0 === ee || ee.cancel(), Ne && !(0, Qe.b)() && ("built" === Pe.state ? Ye.current = Me.current.animate(qy, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Pe.state && (Ye.current = Me.current.animate(yy, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Pe.state]), (0, qe.useEffect)((() => () => {
        var ee;
        null === (ee = Ye.current) || void 0 === ee || ee.cancel()
      }), []), (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Pe.chunkX + My,
          y: Pe.chunkZ + My,
          width: .84,
          height: .84
        }), (0, Fe.jsx)("rect", {
          ref: Me,
          className: me()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Pe.state,
            Built: "built" === Pe.state,
            Mine: Pe.mine
          }),
          x: Pe.chunkX + My,
          y: Pe.chunkZ + My,
          width: .84,
          height: .84
        })]
      })
    }));

    function Vy(ee) {
      let {
        controller: Pe,
        nav: Ne
      } = ee;
      const Me = (0, Xe.k)(dq, Pe.getView()),
        {
          t: ye
        } = (0, pe.D)(),
        Ye = (0, qe.useRef)(null);
      return (0, Fe.jsx)(DP, {
        open: Me.open,
        onDismiss: Pe.dismiss,
        title: ye("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, Fe.jsxs)("div", {
          ref: Ye,
          className: "GreenvilleMapFrame",
          children: [(0, Fe.jsx)(uy, {
            controller: Ne,
            full: !0
          }), (0, Fe.jsx)(Fy, {
            frame: Ye,
            nav: Ne
          })]
        })
      })
    }

    function Fy(ee) {
      let {
        frame: Pe,
        nav: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)(), ye = (0, Zq.c)(Pe, !0, "", 1);
      return (0, qe.useEffect)((() => {
        Ne.setFullMapZoom(ye.view)
      }), [Ne, ye.view]), (0, Fe.jsx)(Sq.e, {
        zoom: ye,
        zoomInLabel: Me("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Me("greenvilleGame:mapZoomOut")
      })
    }
    var Sy = Ne(1989);

    function Zy(ee) {
      let {
        controller: Pe,
        onOpen: Ne
      } = ee;
      const [Me, ye] = (0, qe.useState)((() => Pe.isMapShown()));
      (0, Xe.i)(Oq, (() => {
        ye(Pe.isMapShown())
      }));
      const Ye = (0, He.b)(),
        {
          isTouchScreen: te
        } = (0, Je.m)(["isTouchScreen"]),
        {
          t: le
        } = (0, pe.D)(),
        [se, Qe] = (0, qe.useState)(null);
      return function(ee) {
        (0, qe.useLayoutEffect)((() => {
          if (!ee) return;
          const Pe = ee.closest(".GreenvilleHudColumnStack"),
            Ne = new ResizeObserver((() => {
              ee.offsetWidth > 0 && Pe.style.setProperty("--greenville-map-width", `${ee.offsetWidth}px`)
            }));
          return Ne.observe(ee), () => {
            Ne.disconnect()
          }
        }), [ee])
      }(se), (0, Fe.jsx)("div", {
        className: me()("GreenvilleNavRoom", {
          Hidden: Ye || !Me
        }),
        children: (0, Fe.jsxs)(NP.e, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: Qe,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": le("greenvilleGame:map"),
          ...(0, Sy.h)(Ne, "pointerup"),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          children: [(0, Fe.jsx)(uy, {
            controller: Pe
          }), (0, Fe.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [te && (0, Fe.jsx)(FP.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !te && (0, Fe.jsx)(ve.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const jy = Ne.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ky = Ne.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      zy = {
        area: nq,
        imageUrl: jy,
        city: !0
      },
      Wy = {
        area: wq,
        imageUrl: Ky,
        city: !1
      };

    function ky(ee) {
      return ee >= 75 ? "face-smile" : ee >= 50 ? "face-diagonal-mouth" : ee >= 25 ? "face-worried" : "face-dizzy"
    }

    function Dy(ee) {
      const Pe = Math.round(ee);
      return `${Pe>0?"+":""}${Pe}%`
    }

    function Jy(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(QM, null);
      const Ne = Pe.getMood();
      return Ne ? (0, Fe.jsx)(he.f, {
        placement: "statBars",
        children: (0, Fe.jsx)(vy, {
          mood: Ne
        })
      }) : null
    }

    function vy(ee) {
      let {
        mood: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)(), Me = function(ee) {
        const [, Pe] = (0, qe.useState)(0);
        return (0, qe.useEffect)((() => {
          const Ne = ee - performance.now();
          if (Ne <= 0) return;
          const Me = window.setTimeout((() => {
            Pe((ee => ee + 1))
          }), Ne);
          return () => {
            window.clearTimeout(Me)
          }
        }), [ee]), ee > performance.now()
      }(Pe.restedEndsAt), {
        energy: ye,
        breakEvenEnergy: Ye,
        luckPercent: te
      } = Pe, le = null !== te && void 0 !== te ? te : Pe.earningsPercent;
      return (0, Fe.jsxs)("div", {
        className: me()("GreenvilleMoodChip", {
          Exhausted: ye < 25,
          Rested: Me,
          Tired: !Me && ye < Ye && ye >= 25,
          Drained: !Me && ye < 25
        }),
        role: "img",
        "aria-label": Ne("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(ye)
        }),
        children: [(0, Fe.jsx)(FP.b, {
          name: ky(ye),
          className: "GreenvilleMoodChipFace"
        }), Me && (0, Fe.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Ne("greenvilleGame:moodRestedGlyph")
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Ye}%`
          },
          children: [(0, Fe.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, Fe.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,ye))/100})`
              }
            })
          }), (0, Fe.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === te && (0, Fe.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, Fe.jsx)(ue.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, Fe.jsxs)("span", {
          className: me()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(le) > 0,
            Negative: Math.round(le) < 0
          }),
          children: [null !== te && (0, Fe.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Ne("greenvilleGame:luck")
          }), Dy(le)]
        }), Pe.adBoosted && (0, Fe.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, Fe.jsx)(FP.b, {
            name: "bolt"
          })
        })]
      })
    }

    function py(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(sM, null);
      const Ne = Pe.getPlace();
      return "hudHome" !== (null === Ne || void 0 === Ne ? void 0 : Ne.kind) || null === Ne.runStartedAt ? null : (0, Fe.jsx)(he.f, {
        placement: "topCentre",
        children: (0, Fe.jsx)(Ay, {
          startedAt: Ne.runStartedAt
        })
      })
    }

    function Ay(ee) {
      let {
        startedAt: Pe
      } = ee;
      const Ne = Math.max(0, Math.floor(-(0, aM.g)(Pe)));
      return (0, Fe.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, Fe.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Ne / 60), ":", String(Ne % 60).padStart(2, "0")]
        })
      })
    }
    const ny = "greenvilleSmugglerView",
      Uy = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class wy extends HP {
      constructor(ee, Pe, Ne, Me) {
        super(Uy, ee, Pe), this.onBought = Me, this.purchases = void 0, this.day = 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.buy = ee => {
          const Pe = this.getView();
          Pe.open && this.purchases.isEmpty() && !Pe.soldOutSlots.includes(ee) && this.purchases.push([this.day, ee])
        }, this.purchases = new hP(((ee, Pe) => {
          let [Me, qe] = ee;
          Ne(Me, qe, Pe)
        }), (() => {}))
      }
      qR(ee) {
        if ("close" === ee[0]) return void this.close();
        const [Pe, Ne, Me, qe, ye, Ye] = ee;
        null !== Ye && this.purchases.takeAnswer(Ye[0]);
        const te = this.getView();
        if ("update" === Pe && !te.open) return;
        this.day = Ne;
        const le = Me.findIndex(((ee, Pe) => !ye.includes(Pe)));
        let se = "update" === Pe ? te : Uy;
        if (null !== Ye) {
          const [, ee, Pe] = Ye;
          se = {
            statusKey: null === ee ? Pe : "greenvilleGame:smugglerBought",
            boughtSlot: ee
          }
        }
        const Qe = {
          open: !0,
          deals: Me,
          soldOutSlots: ye,
          selected: te.open ? te.selected : Math.max(0, le),
          rotatesAtMs: Date.now() + qe,
          statusKey: se.statusKey,
          boughtSlot: se.boughtSlot
        };
        "open" === Pe ? this.show(Qe) : this.set(Qe), null !== Ye && null !== Ye[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Ey = Ne(66344);
    const Ty = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function oy(ee) {
      let {
        deal: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)(), [Me, qe] = Pe;
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(WP, {
          item: Me
        }), qe > 1 && ` ${Ne("greenvilleGame:smugglerAmount",{amount:qe})}`]
      })
    }

    function gy(ee, Pe) {
      return ee.boughtSlot === Pe ? "bought" : ee.soldOutSlots.includes(Pe) ? "soldOut" : "forSale"
    }

    function Gy(ee) {
      let [, , Pe, Ne] = ee;
      return Pe < Ne
    }

    function ry(ee) {
      let {
        state: Pe,
        deal: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: ["bought" === Pe && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Me("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Pe && (0, Fe.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Me("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Pe && Gy(Ne) && (0, Fe.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, Fe.jsx)(FP.b, {
            name: "cloud-fog"
          }), Me("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const By = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Cy(ee) {
      let {
        view: Pe,
        gold: Ne,
        controller: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), ye = Pe.selected, Ye = Pe.deals[ye], [te, , le, se] = Ye, Qe = gy(Pe, ye), xe = le > Ne;
      return (0, Fe.jsxs)(AP, {
        icon: (0, Fe.jsx)(kP, {
          item: te
        }),
        name: (0, Fe.jsx)(oy, {
          deal: Ye
        }),
        badges: (0, Fe.jsx)(ry, {
          state: Qe,
          deal: Ye
        }),
        children: [(0, Fe.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, Fe.jsxs)("div", {
            children: [(0, Fe.jsx)("dt", {
              children: qe("greenvilleGame:smugglerPrice")
            }), (0, Fe.jsx)("dd", {
              children: (0, Fe.jsx)(NN, {
                amount: le,
                fullAmount: "forSale" === Qe ? se : le,
                held: "forSale" === Qe ? Ne : void 0
              })
            })]
          })
        }), (0, Fe.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === Qe && xe && (0, Fe.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: qe("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, Fe.jsx)(SP.m, {
            disabled: "forSale" !== Qe || xe,
            onClick: () => {
              Me.buy(ye)
            },
            children: qe(By[Qe])
          })]
        })]
      })
    }

    function fy(ee) {
      var Pe;
      let {
        controller: Ne
      } = ee;
      const Me = (0, Xe.k)(ny, Ne.getView()),
        qe = YP(),
        {
          t: ye
        } = (0, pe.D)(),
        Ye = (0, Ey.e)(Ty, Me.rotatesAtMs, Me.open);
      return 0 === Me.deals.length ? null : (0, Fe.jsxs)(DP, {
        open: Me.open,
        onDismiss: Ne.dismiss,
        title: ye("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, Fe.jsx)(qN, {
          children: (0, Fe.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ye
          })
        }),
        status: {
          speaker: ye("greenvilleGame:smugglerName"),
          line: ye(null !== (Pe = Me.statusKey) && void 0 !== Pe ? Pe : "greenvilleGame:smugglerIntro")
        },
        children: [(0, Fe.jsx)(vP, {
          roomy: !0,
          children: Me.deals.map(((ee, Pe) => {
            const [ye, , Ye] = ee, te = gy(Me, Pe);
            return (0, Fe.jsxs)(pP, {
              icon: (0, Fe.jsx)(kP, {
                item: ye
              }),
              name: (0, Fe.jsx)(oy, {
                deal: ee
              }),
              selected: Pe === Me.selected,
              locked: "soldOut" === te,
              className: me()("GreenvilleSmugglerPocket", {
                Bought: "bought" === te
              }),
              onSelect: () => {
                Ne.select(Pe)
              },
              children: [(0, Fe.jsx)(ry, {
                state: te,
                deal: ee
              }), (0, Fe.jsx)(NN, {
                amount: Ye,
                held: "forSale" === te ? qe : void 0,
                inTile: !0
              })]
            }, Pe)
          }))
        }), (0, Fe.jsx)(Cy, {
          view: Me,
          gold: qe,
          controller: Ne
        })]
      })
    }
    var Iy = Ne(42034);
    const iy = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Oy = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function cy(ee) {
      return ee ? `${ee.number}|${ee.street.name}` : ""
    }

    function ay(ee) {
      let {
        address: Pe,
        large: Ne,
        rootRef: Me
      } = ee;
      const ye = function(ee) {
          switch (ee.kind) {
            case "junction":
              return [{
                street: ee.along,
                number: null
              }, {
                street: ee.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ee.street,
                number: ee.number
              }, null];
            case "street":
              return [{
                street: ee.street,
                number: ee.block
              }, null]
          }
        }(Pe),
        Ye = Ne && "plot" === Pe.kind ? Pe.neighbourhood : null,
        te = (0, qe.useRef)(null),
        le = (0, qe.useRef)(null),
        se = (0, qe.useRef)(ye),
        xe = (0, qe.useRef)({
          large: Ne,
          top: 0,
          height: 0
        }),
        Re = (0, qe.useRef)([]),
        Le = (0, qe.useRef)(null);
      (0, qe.useLayoutEffect)((() => {
        const ee = se.current;
        if (se.current = ye, (0, Qe.b)()) return;
        const Pe = [];
        if (cy(ee[0]) !== cy(ye[0]) && Pe.push(te.current.animate(iy, {
            duration: 180,
            easing: "ease-out"
          })), ye[1] && !ee[1] && Pe.push(le.current.animate(Oy, {
            duration: 220,
            easing: "ease-out"
          })), Pe.length > 0) {
          for (const ee of Re.current) ee.cancel();
          Re.current = Pe
        }
      }), [cy(ye[0]), cy(ye[1])]), (0, qe.useLayoutEffect)((() => {
        var ee;
        const Pe = Me.current,
          qe = xe.current;
        xe.current = {
          large: Ne,
          top: Pe.offsetTop,
          height: Pe.offsetHeight
        }, qe.large === Ne || 0 === qe.height || 0 === Pe.offsetHeight || (0, Qe.b)() || (null === (ee = Le.current) || void 0 === ee || ee.cancel(), Le.current = Pe.animate([{
          transform: `translateY(${qe.top-Pe.offsetTop}px) scale(${qe.height/Pe.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Ne, Ye, cy(ye[0]), cy(ye[1])]), (0, qe.useEffect)((() => {
        const ee = Me.current,
          Pe = new ResizeObserver((() => {
            xe.current = {
              ...xe.current,
              top: ee.offsetTop,
              height: ee.offsetHeight
            }
          }));
        return Pe.observe(ee.parentElement), () => {
          var ee;
          Pe.disconnect();
          for (const Pe of Re.current) Pe.cancel();
          null === (ee = Le.current) || void 0 === ee || ee.cancel()
        }
      }), [Me]);
      const [he, ue] = ye;
      return (0, Fe.jsxs)("div", {
        ref: Me,
        className: me()("GreenvilleNavSign", {
          Large: Ne
        }),
        children: [(0, Fe.jsxs)(NP.e, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== Ye && (0, Fe.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Ye
          }), (0, Fe.jsx)(by, {
            blade: he,
            textRef: te
          })]
        }), ue && (0, Fe.jsx)(NP.e, {
          level: 3,
          ref: le,
          className: "GreenvilleNavBlade",
          children: (0, Fe.jsx)(by, {
            blade: ue
          })
        })]
      })
    }

    function by(ee) {
      let {
        blade: Pe,
        textRef: Ne
      } = ee;
      return (0, Fe.jsxs)("span", {
        ref: Ne,
        className: "GreenvilleNavBladeText",
        children: [null !== Pe.number && (0, Fe.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Pe.number
        }), (0, Fe.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Pe.street.shortName, " ", (0, Fe.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Pe.street.suffix
          })]
        })]
      })
    }
    const eY = "4rem",
      PY = `translateY(${eY}) scale(1.4)`,
      NY = [{
        transform: PY,
        opacity: 0
      }, {
        transform: PY,
        opacity: 1,
        offset: .12
      }, {
        transform: PY,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      MY = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function qY(ee) {
      var Pe;
      let {
        controller: Ne,
        nav: Me
      } = ee;
      (0, Xe.k)(sM, null), (0, Xe.k)(Oq, null);
      const {
        t: ye
      } = (0, pe.D)(), Ye = (0, He.b)(), te = (0, qe.useRef)(null), le = (0, qe.useRef)(null), se = (0, qe.useRef)(null), xe = (0, qe.useRef)(null), Re = (0, qe.useRef)(null), Le = (0, qe.useRef)(null), me = (0, PN.m)("hiddenPlayerNames"), [ue, de] = (0, qe.useState)(null), {
        top: Ve,
        bottom: Se,
        belowToasts: Ze
      } = (0, Iy.E)(ue, ue, !1, !0), je = Ne.getPlace(), Ke = Me.getAddress(), ze = Me.isInSewers(), We = je && function(ee, Pe, Ne, Me, qe) {
        if (Me) return {
          key: "sewers",
          name: ee("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Pe.kind) {
          case "hudTown":
            return "city" !== Pe.place ? {
              key: Pe.place,
              name: ee(`greenvilleGame:${Pe.place}`),
              eyebrow: null
            } : "tile" === Ne.kind ? {
              key: `place|${WM[Ne.district]}`,
              name: WM[Ne.district],
              eyebrow: null
            } : "outside" === Ne.kind ? {
              key: "city|outside",
              name: ee("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Ne = pM(ee, Pe.place);
            return {
              key: `place|${Ne}`,
              name: Ne,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Ne = Pe.isOwner ? ee("greenvilleGame:placeYourHouse") : ee("greenvilleGame:homePlayersHouse", {
                player: (0, HM.g)(Pe.ownerName, qe)
              }),
              Me = `home|${Pe.ownerName}|${Pe.houseName}`;
            return null === Pe.houseName ? {
              key: Me,
              name: Ne,
              eyebrow: null
            } : {
              key: Me,
              name: Pe.houseName,
              eyebrow: Ne
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ee("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(ye, je, Ke, ze, me), ke = We ? We.key : null;
      (0, qe.useLayoutEffect)((() => {
        var ee, Pe, Ne, Me;
        if (null === ke) return null === (Ne = xe.current) || void 0 === Ne || Ne.cancel(), void(null === (Me = Re.current) || void 0 === Me || Me.cancel());
        if (te.current === ke) return;
        if (te.current = ke, Ye) return;
        const qe = (0, Qe.b)();
        null === (ee = xe.current) || void 0 === ee || ee.cancel(), xe.current = le.current.animate(qe ? MY : NY, {
          duration: qe ? 400 : 2200
        }), null === (Pe = Re.current) || void 0 === Pe || Pe.cancel(), !qe && se.current && (Re.current = se.current.animate(function(ee) {
          const Pe = `0 calc(${eY} + ${(1.4-1)*ee}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Pe,
            offset: .12
          }, {
            translate: Pe,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(le.current.offsetHeight), {
          duration: 2200
        }))
      }), [ke]), (0, qe.useLayoutEffect)((() => () => {
        var ee, Pe;
        null === (ee = xe.current) || void 0 === ee || ee.cancel(), null === (Pe = Re.current) || void 0 === Pe || Pe.cancel(), he.q.set(null)
      }), []);
      const De = ue && Se;
      if ((0, qe.useLayoutEffect)((() => {
          he.q.set(De)
        }), [De]), !je) return null;
      let Je = "outside" === Ke.kind || ze ? null : Ke;
      return !We || "plot" !== Ke.kind && "tile" !== Ke.kind ? We && Je && (null === (Pe = Le.current) || void 0 === Pe ? void 0 : Pe.key) === We.key && (Je = Le.current.address) : Le.current = {
        key: We.key,
        address: Ke
      }, (0, Fe.jsxs)("div", {
        ref: de,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === Ve ? void 0 : `${Ve}px`,
          "--greenville-toasts-clearance": null === Ze ? void 0 : `${Ze}px`
        },
        children: [We && (0, Fe.jsx)(yY, {
          title: We,
          tagRef: le,
          job: ze || "hudJob" !== je.kind ? null : je,
          home: ze || "hudHome" !== je.kind ? null : je,
          sewers: ze
        }), Je && (0, Fe.jsx)(ay, {
          address: Je,
          large: !We,
          rootRef: se
        })]
      })
    }

    function yY(ee) {
      let {
        title: Pe,
        tagRef: Ne,
        job: Me,
        home: qe,
        sewers: ye
      } = ee;
      return (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        ref: Ne,
        className: me()("GreenvillePlaceTag", {
          Sewers: ye
        }),
        role: "status",
        children: [null !== Pe.eyebrow && (0, Fe.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Pe.eyebrow
        }), (0, Fe.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Pe.name
        }), Me && (0, Fe.jsx)(YY, {
          job: Me
        }), qe && (0, Fe.jsx)(lY, {
          home: qe
        })]
      })
    }

    function YY(ee) {
      let {
        job: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)(), {
        level: Me,
        expInto: qe,
        expNeeded: ye
      } = Pe, Ye = 0 === ye;
      return (0, Fe.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, Fe.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, Fe.jsx)(ue.c, {
            itemName: JM[Pe.job],
            amount: 0
          })
        }), (0, Fe.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Ne("greenvilleGame:levelShort", {
            level: Me
          })
        }), (0, Fe.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ye ? 100 : Math.round(qe / ye * 100),
          children: (0, Fe.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Ye?1:Math.min(1,qe/ye)})`
            }
          })
        }), !Ye && (0, Fe.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, eP.e)(qe), "/", (0, eP.e)(ye)]
        }), Ye && (0, Fe.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Ne("greenvilleGame:levelMax")
        }), null !== Pe.status && (0, Fe.jsx)(tY, {
          status: Pe.status
        })]
      })
    }

    function tY(ee) {
      let {
        status: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      switch (Pe.kind) {
        case "hudTier":
          return (0, Fe.jsxs)("span", {
            className: me()("GreenvillePlaceChip", {
              Locked: Pe.locked
            }),
            children: [Pe.locked && (0, Fe.jsx)(FP.b, {
              name: "lock"
            }), Ne(`greenvilleGame:${Pe.tierKey}`)]
          });
        case "hudBay":
          return (0, Fe.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Ne("greenvilleGame:demolitionBayObject", {
              material: Ne(`greenvilleGame:${Pe.materialKey}`),
              object: Ne(`greenvilleGame:${Pe.objectKey}`)
            }), (0, Fe.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, Fe.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Pe.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, Fe.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Ne("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, Fe.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Ne("greenvilleGame:farmGoldenChance", {
              percent: Pe.goldenPercent
            })
          })
      }
    }

    function lY(ee) {
      let {
        home: Pe
      } = ee;
      const {
        t: Ne
      } = (0, pe.D)();
      return Pe.pvp || Pe.parkour || !Pe.visitorsAllowed ? (0, Fe.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Pe.pvp && (0, Fe.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Ne("greenvilleGame:houseChipPvp")
        }), Pe.parkour && (0, Fe.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Ne("greenvilleGame:houseChipParkour")
        }), !Pe.visitorsAllowed && (0, Fe.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, Fe.jsx)(FP.b, {
            name: "lock"
          }), Ne("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const sY = "greenvilleTutorialView",
      QY = "target",
      xY = "home",
      RY = LP.e + 1e4,
      LY = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function mY(ee) {
      return null === ee ? "" : "jobs" === ee.kind ? ee.kind : `${ee.owner}|${ee.lineKey}|${ee.action}`
    }
    class hY {
      constructor(ee, Pe, Ne, Me, qe) {
        this.markers = ee, this.Dx = Pe, this.send = Ne, this.celebrate = Me, this.nav = qe, this.view = LY, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ee => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ee
          })
        }, this.skip = ee => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ee
          })
        }, this.JL = ee => {
          const Pe = this.view.picker;
          null === Pe || Pe.movingIn || ee === this.getLatestHouse() || (this.tries.push(ee), this.set({
            ...this.view,
            picker: {
              ...Pe,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ee = this.view.picker;
          null === ee || ee.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, RY), this.set({
            ...this.view,
            picker: {
              ...ee,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ee = this.view.picker;
          null !== ee && this.set({
            ...this.view,
            picker: {
              ...ee,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ee = this.view.picker;
          null !== ee && void 0 !== ee && ee.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ee,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new hP(((ee, Pe) => {
          Ne({
            tutorialAction: "try",
            tutorialHouse: ee,
            greenvilleHouseTryRequestId: Pe
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      qR(ee) {
        switch (ee[0]) {
          case "tutCard": {
            const [, Pe, Ne, Me, qe, ye, Ye, te, le] = ee;
            this.setCard({
              kind: "step",
              owner: Pe,
              lineKey: Ne,
              byDevice: Me,
              count: qe,
              goal: ye,
              action: Ye,
              target: te && {
                x: te[0],
                y: te[1],
                z: te[2],
                labelKey: te[3]
              },
              skippable: le
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ee[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Pe;
            const [, Ne, Me, qe] = ee, ye = this.view.picker;
            null !== qe && this.tries.takeAnswer(qe), this.confirmedHouse = Me, this.set({
              ...this.view,
              picker: {
                houses: Ne.map((ee => {
                  let [Pe, Ne, Me] = ee;
                  return {
                    schemName: Pe,
                    icon: Ne,
                    titleKey: Me
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.movingIn) && void 0 !== Pe && Pe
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
            this.celebrate(ee[1], ee[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ee[1]
            })
        }
      }
      getTarget() {
        const ee = this.view.card;
        return "step" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ee = this.nav.getHomeGate(),
          Pe = this.getTarget();
        return null === ee || Pe && Math.hypot(Pe.x - ee[0], Pe.z - ee[1]) < 12 ? null : ee
      }
      frame(ee, Pe) {
        if (this.markers.setRender(ee), !this.markers.hasMarkers()) return;
        const Ne = this.getTarget();
        Ne && this.markers.update(QY, Ne.x, Ne.y + 1, Ne.z, Pe);
        const Me = Pe && this.getShownHome();
        Me && this.markers.update(xY, Me[0], 2, Me[1], Pe)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ee) {
        mY(ee) !== mY(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ee
        });
        const Pe = this.getTarget();
        this.nav.setGoal(Pe && {
          x: Pe.x,
          z: Pe.z
        })
      }
      set(ee) {
        this.view = ee, this.Dx(ee)
      }
      press(ee) {
        const Pe = JSON.stringify(ee);
        this.pressed.has(Pe) || (this.pressed.set(Pe, setTimeout((() => {
          this.pressed.delete(Pe)
        }), 3e3)), this.send(ee))
      }
      forgetPresses() {
        for (const ee of this.pressed.values()) clearTimeout(ee);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ee;
        return null !== (ee = this.tries.getPending().at(-1)) && void 0 !== ee ? ee : this.confirmedHouse
      }
    }
    const uY = "GreenvilleHousePickerTitle";

    function HY() {}

    function XY(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(sY, null);
      const Ne = Pe.getView().picker;
      return (0, Fe.jsx)(zP.c, {
        show: null !== Ne,
        forcePointerUnlock: null !== Ne,
        close: HY,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Ne && (0, Fe.jsx)(dY, {
          picker: Ne,
          controller: Pe
        })
      })
    }

    function dY(ee) {
      let {
        picker: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, pe.D)();
      return (0, Fe.jsxs)(NP.e, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": uY,
        children: [(0, Fe.jsx)("h2", {
          id: uY,
          className: "GreenvilleHousePickerTitle",
          children: Me("greenvilleGame:tutPickerTitle")
        }), (0, Fe.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Pe.houses.map((ee => {
            let {
              schemName: qe,
              icon: ye,
              titleKey: Ye
            } = ee;
            const te = qe === Pe.selected;
            return (0, Fe.jsxs)("button", {
              type: "button",
              className: me()("GreenvilleHousePickerHouse", {
                Selected: te
              }),
              "aria-pressed": te,
              disabled: Pe.movingIn,
              "data-pad-default-focus": te || void 0,
              onClick: () => {
                Ne.JL(qe)
              },
              children: [(0, Fe.jsx)("img", {
                src: `/textures/games/greenville/${ye}`,
                alt: "",
                draggable: !1
              }), (0, Fe.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Me(`greenvilleGame:${Ye}`)
              })]
            }, qe)
          }))
        }), (0, Fe.jsx)(SP.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Pe.movingIn,
          onClick: Ne.moveIn,
          children: Me("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var VY = Ne(66023),
      FY = Ne(2197),
      SY = Ne(3087),
      ZY = Ne(6662);

    function jY(ee, Pe, Ne, Me, ye) {
      const Ye = ye ? null : Me,
        {
          isTouchScreen: te
        } = (0, Je.m)(["isTouchScreen"]),
        le = (0, He.b)(),
        se = (0, qe.useRef)(1 / 0),
        Qe = Pe => () => performance.now() >= se.current && !(0, FY.r)() && null === ee.getView().picker && (Pe(), !0),
        xe = !te && !le && (null !== Ne || null !== Ye),
        Re = (0, ZY.e)("hudCard", xe ? {
          yes: Ne && Qe(Ne),
          no: Ye && Qe(Ye)
        } : null);
      return (0, qe.useLayoutEffect)((() => {
        se.current = Re ? performance.now() + SY.t : 1 / 0
      }), [Re, Pe]), Re
    }

    function KY(ee) {
      let {
        keyCode: Pe
      } = ee;
      return (0, Fe.jsx)(ve.e, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Pe,
        padHidesKey: !0
      })
    }
    const zY = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      WY = new uM.e;

    function kY() {
      const [ee, Pe] = (0, qe.useState)(null);
      return (0, qe.useLayoutEffect)((() => ee ? WY.claim(ee) : void 0), [ee]), (0, Fe.jsx)("div", {
        ref: Pe,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function DY(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(sY, null);
      const Ne = (0, hM.l)(mM.m),
        Me = (0, he.r)("topCentre"),
        ye = (0, uM.h)(WY),
        Ye = Ne ? ye : Me,
        [te] = (0, qe.useState)((() => {
          const ee = document.createElement("div");
          return ee.style.display = "contents", ee
        }));
      (0, qe.useLayoutEffect)((() => {
        if (Ye) return Ye.append(te), () => {
          te.remove()
        }
      }), [Ye, te]);
      const le = Pe.getView().card;
      return Ye && (0, De.createPortal)((0, Fe.jsxs)(Fe.Fragment, {
        children: ["step" === (null === le || void 0 === le ? void 0 : le.kind) && (0, Fe.jsx)(JY, {
          card: le,
          controller: Pe,
          wide: !Ne
        }), "jobs" === (null === le || void 0 === le ? void 0 : le.kind) && (0, Fe.jsx)(vY, {
          card: le,
          controller: Pe,
          wide: !Ne
        })]
      }), te)
    }

    function JY(ee) {
      let {
        card: Pe,
        controller: Ne,
        wide: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), {
        isTouchScreen: ye
      } = (0, Je.m)(["isTouchScreen"]), Ye = qe(`greenvilleGame:${Pe.lineKey}${Pe.byDevice&&ye?"Touch":""}`, {
        count: (0, eP.e)(Pe.count),
        goal: (0, eP.e)(Pe.goal),
        target: Pe.target && qe(Pe.target.labelKey)
      }), te = Pe.goal > 0, le = Pe.skippable ? () => {
        Ne.skip(Pe.owner)
      } : null, se = AY(), Qe = jY(Ne, mY(Pe), "go" === Pe.action ? Ne.go : null, le, se.compact), xe = "go" === Pe.action && (0, Fe.jsxs)(SP.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: Ne.go,
        children: [qe("greenvilleGame:tutGo"), Qe && (0, Fe.jsx)(KY, {
          keyCode: "KeyY"
        })]
      });
      return (0, Fe.jsx)(nY, {
        wide: Me,
        fold: se,
        heading: (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Ye
          }), te && (0, Fe.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, eP.e)(Math.min(Pe.count, Pe.goal)), "/", (0, eP.e)(Pe.goal)]
          })]
        }),
        compactAction: xe,
        body: te && (0, Fe.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, Fe.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Pe.count/Pe.goal)}%`
            }
          })
        }),
        actions: (xe || le) && (0, Fe.jsxs)(Fe.Fragment, {
          children: [xe, le && (0, Fe.jsx)(pY, {
            owner: Pe.owner,
            skip: le,
            showKey: Qe
          })]
        })
      })
    }

    function vY(ee) {
      let {
        card: Pe,
        controller: Ne,
        wide: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)(), ye = () => {
        Ne.skip("guide")
      }, Ye = AY(), te = jY(Ne, mY(Pe), null, ye, Ye.compact);
      return (0, Fe.jsx)(nY, {
        wide: Me,
        fold: Ye,
        jobs: !0,
        heading: (0, Fe.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: qe("greenvilleGame:tutJobsTitle")
        }),
        body: (0, Fe.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Pe.places.map((ee => (0, Fe.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, Fe.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, Fe.jsx)(ue.c, {
                itemName: JM[zY[ee]],
                amount: 0
              })
            }), (0, Fe.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: pM(qe, ee)
            }), (0, Fe.jsx)(SP.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Ne.goTo(ee)
              },
              children: qe("greenvilleGame:tutGo")
            })]
          }, ee)))
        }),
        actions: (0, Fe.jsx)(pY, {
          owner: "guide",
          skip: ye,
          showKey: te
        })
      })
    }

    function pY(ee) {
      let {
        owner: Pe,
        skip: Ne,
        showKey: Me
      } = ee;
      const {
        t: qe
      } = (0, pe.D)();
      return (0, Fe.jsxs)(SP.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: Ne,
        children: [qe("guide" === Pe ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Me && (0, Fe.jsx)(KY, {
          keyCode: "KeyX"
        })]
      })
    }

    function AY() {
      const ee = (0, VY.f)(),
        [Pe, Ne] = (0, qe.useState)(!1);
      return {
        phone: ee,
        expanded: Pe,
        setExpanded: Ne,
        compact: ee && !Pe
      }
    }

    function nY(ee) {
      let {
        wide: Pe,
        fold: {
          phone: Ne,
          expanded: Me,
          setExpanded: qe,
          compact: ye
        },
        jobs: Ye = !1,
        heading: te,
        compactAction: le,
        body: se,
        actions: Qe
      } = ee;
      return (0, Fe.jsxs)(NP.e, {
        level: 3,
        surface: "hud",
        className: me()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Pe,
          Jobs: Ye,
          Compact: ye
        }),
        children: [(0, Fe.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, Fe.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [Ne && (0, Fe.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": Me,
              ...(0, Sy.h)((() => {
                qe(!Me)
              }), "pointerup"),
              children: [te, (0, Fe.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: Me ? "\u25b4" : "\u25be"
              })]
            }), !Ne && te, ye && le]
          }), !ye && se]
        }), !ye && Qe && (0, Fe.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: Qe
        })]
      })
    }

    function UY(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(sY, null), (0, Xe.k)(cq, null);
      const {
        isTouchScreen: Ne
      } = (0, Je.m)(["isTouchScreen"]), {
        t: Me
      } = (0, pe.D)(), qe = Pe.getTarget(), ye = Pe.getShownHome();
      return null === qe && null === ye ? null : (0, Fe.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== qe && (0, Fe.jsx)(hq, {
          bind: Pe.markers.bindMarker(QY),
          look: "house",
          label: Me(qe.labelKey),
          extra: Ne && (0, Fe.jsx)(FP.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, Fe.jsx)(FP.b, {
            name: "flag"
          })
        }), null !== ye && (0, Fe.jsx)(hq, {
          bind: Pe.markers.bindMarker(xY),
          look: "house",
          label: Me("greenvilleGame:tutMarkHome"),
          children: (0, Fe.jsx)(FP.b, {
            name: "house"
          })
        })]
      })
    }
    var wY = Ne(66346),
      EY = Ne(66349);
    class TY {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.muffle = Ne, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ee.preloadSounds(["thunderRain"])
      }
      strike(ee, Pe, Ne) {
        const Me = this.api.getCameraPosition(),
          qe = Math.hypot(Me[0] - ee, Me[2] - Pe);
        if (qe > 160) return;
        if ("underground" !== this.muffle()) {
          var ye;
          const ee = .55 * (1 - .6 * qe / 160) * (Ne ? .35 : 1);
          null === (ye = this.flashAnimation) || void 0 === ye || ye.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ee,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Ye = setTimeout((() => {
          this.thunders.delete(Ye), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - qe / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), qe / 60 * 1e3);
        this.thunders.add(Ye)
      }
      dispose() {
        var ee;
        null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flash.remove();
        for (const Pe of this.thunders) clearTimeout(Pe);
        this.thunders.clear()
      }
    }
    const oY = {
        rain: {
          style: EY.c,
          rate: .6
        },
        storm: {
          style: EY.c,
          rate: 1
        },
        snow: {
          style: {
            ...EY.g,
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
      gY = "greenvilleWeatherView";
    class GY {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.name = Ne, this.sound = null, ee.preloadSounds([Ne])
      }
      set(ee, Pe) {
        0 === ee ? this.stop() : this.sound ? this.sound.setRelativeVolume(ee).setMuffle(Pe) : this.sound = this.api.playSound(this.localPlayerId, this.name, ee, 1, void 0, !0).setMuffle(Pe)
      }
      stop() {
        var ee;
        null === (ee = this.sound) || void 0 === ee || ee.stop(), this.sound = null
      }
    }
    class rY {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.publishWeather = Ne, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new TY(ee, Pe, (() => this.muffle())), this.rain = new GY(ee, Pe, "rainLoop"), this.roofPatter = new GY(ee, Pe, "rainOnRoofLoop"), ee.prepareSoundMuffle("underground")
      }
      qR(ee) {
        if ("weather" === ee[0]) this.weather = ee[1], this.publishWeather(this.weather);
        else if ("lightning" === ee[0]) {
          var Pe, Ne;
          this.lightning.strike(ee[1], ee[2], null !== (Pe = null === (Ne = this.precipitation) || void 0 === Ne ? void 0 : Ne.isRoofed()) && void 0 !== Pe && Pe)
        } else this.inCabin = ee[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ee, Pe) {
        this.inSewers = Pe;
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250);
        if (this.lastMs = Ne, this.shown !== this.weather && 0 === this.strength) {
          var qe, ye;
          this.shown = this.weather;
          const ee = null === (qe = oY[this.shown]) || void 0 === qe ? void 0 : qe.style;
          var Ye;
          if (ee && ee !== (null === (ye = this.precipitation) || void 0 === ye ? void 0 : ye.style)) null === (Ye = this.precipitation) || void 0 === Ye || Ye.dispose(), this.precipitation = new wY.e(this.api, ee)
        }
        const te = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = te > this.strength ? Math.min(te, this.strength + Me / 2e4) : Math.max(te, this.strength - Me / 2e4);
        const le = oY[this.shown];
        le && this.precipitation.onAfterRender(ee, this.strength * le.rate);
        const se = (null === le || void 0 === le ? void 0 : le.style) === EY.c ? this.strength * le.rate : 0;
        this.rain.set(.35 * se, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * se : 0, null)
      }
      dispose() {
        var ee;
        null === (ee = this.precipitation) || void 0 === ee || ee.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const BY = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      CY = {
        clear: BY,
        rain: {
          ...BY,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...BY,
          deliveryGold: 1.5
        },
        snow: {
          ...BY,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...BY,
          smugglerPrice: .75
        }
      },
      fY = {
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

    function IY(ee) {
      let {
        controller: Pe
      } = ee;
      (0, Xe.k)(gY, null);
      const {
        t: Ne
      } = (0, pe.D)(), Me = Pe ? Pe.getWeather() : "clear";
      if ("clear" === Me) return null;
      const {
        modifier: qe,
        icon: ye,
        nameKey: Ye,
        perkKey: te,
        perk: le
      } = fY[Me], se = Ne(te, {
        percent: Math.round(100 * Math.abs(CY[Me][le] - 1))
      });
      return (0, Fe.jsx)(he.f, {
        placement: "statBars",
        children: (0, Fe.jsxs)("div", {
          className: me()("GreenvilleWeatherChip", qe),
          role: "img",
          "aria-label": `${Ne(Ye)}: ${se}`,
          children: [(0, Fe.jsx)(FP.b, {
            name: ye,
            className: "GreenvilleWeatherChipIcon"
          }), (0, Fe.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: se
          })]
        })
      })
    }
    const iY = function(ee, Pe, Ne, Me) {
      let Qe, {
        localPlayerId: Le
      } = Me;
      const me = new oM((ee => {
          ye.l.Dx(TM, ee)
        })),
        he = new Re((ee => {
          ye.l.Dx(xe, ee)
        }), me.holdFor),
        ue = {
          onGain: () => {
            Qe.playSound(Le, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ee, Pe) => {
            Qe.playSound(Le, "pickUp", .3, 1 + .5 * ee / Math.max(1, Pe - 1))
          }
        },
        He = [],
        Xe = {
          open: ee => {
            for (const Pe of He) Pe !== ee && Pe.onMenuClosed();
            (0, le.B)()
          },
          close: le.n,
          dismiss: le.o
        },
        de = new FN((ee => {
          ye.l.Dx(dN, ee)
        }), Xe, ((ee, Pe) => {
          Qe.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ee,
            greenvilleOreSellRequestId: Pe
          })
        })),
        Ve = new VP((ee => {
          ye.l.Dx(XP, ee)
        }), Xe, ((ee, Pe) => {
          Qe.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ee,
            greenvilleDemolitionPickRequestId: Pe
          })
        })),
        Fe = new GP((ee => {
          ye.l.Dx(oP, ee)
        }), Xe, ((ee, Pe) => {
          Qe.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ee,
            greenvilleGaragePickRequestId: Pe
          })
        })),
        Se = new cM((ee => {
          ye.l.Dx(IM, ee)
        })),
        Ze = new xM((ee => {
          ye.l.Dx(sM, ee)
        }), (ee => {
          ye.l.Dx(QM, ee)
        })),
        je = new ey(function(ee) {
          return "profIsland" === ee ? Wy : zy
        }(Ne), (ee => {
          ye.l.Dx(Oq, ee)
        }), (ee => {
          ye.l.Dx(cq, ee)
        }), (ee => {
          ye.l.Dx(aq, ee)
        })),
        Ke = new Fq((ee => {
          ye.l.Dx(dq, ee)
        }), Xe, je);
      let ze = null,
        We = null,
        ke = null,
        De = null;
      const Je = new bP((ee => {
          ye.l.Dx(cP, ee)
        }), (ee => {
          ye.l.Dx(aP, ee)
        }), Xe, (ee => {
          Qe.sendMessageToServer("greenvilleLumberAction", ee)
        })),
        ve = new gN((ee => {
          ye.l.Dx(EN, ee)
        }), (ee => {
          ye.l.Dx(TN, ee)
        }), Xe, (ee => {
          Qe.sendMessageToServer("greenvilleFarmAction", ee)
        })),
        pe = new wy((ee => {
          ye.l.Dx(ny, ee)
        }), Xe, ((ee, Pe, Ne) => {
          Qe.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ee,
            smugglerSlot: Pe,
            greenvilleSmuggleRequestId: Ne
          })
        }), (() => {
          (0, Ye.e)(Qe, Le)
        }));
      He.push(de, Ve, Fe, Je, ve, pe, Ke);
      let Ae = null,
        ne = null,
        Ue = null;
      return {
        onCreate: ee => {
          Qe = ee, je.start(ee), ze = new Xq(Se), We = new Qq(ee, Se), De = Ne ? null : new rY(ee, Le, (ee => {
            ye.l.Dx(gY, ee)
          })), ke = new hY(new se.e(Hq, "greenvilleGame:marketDistance"), (ee => {
            ye.l.Dx(sY, ee)
          }), (Pe => {
            ee.sendMessageToServer("greenvilleTutorialAction", Pe)
          }), me.celebrate, je), Ae = (0, le.P)((0, qe.createElement)(qe.Fragment, null, (0, qe.createElement)(qY, {
            controller: Ze,
            nav: je
          }), (0, qe.createElement)(Oe, {
            controller: he
          }), (0, qe.createElement)(BM, {
            controller: me
          }), (0, qe.createElement)(Lq, {
            market: Se,
            markers: ze
          }), (0, qe.createElement)(UY, {
            controller: ke
          }), (0, qe.createElement)(XY, {
            controller: ke
          }), (0, qe.createElement)(eq, {
            controller: Se
          }), (0, qe.createElement)(DY, {
            controller: ke
          }), (0, qe.createElement)(Jy, {
            controller: Ze
          }), (0, qe.createElement)(IY, {
            controller: De
          }), (0, qe.createElement)(AM, {
            controller: Ze
          }, (0, qe.createElement)(kY), (0, qe.createElement)(Zy, {
            controller: je,
            onOpen: Ke.open
          }), (0, qe.createElement)(QP, {
            sounds: ue
          }), (0, qe.createElement)(lM, {
            controller: ve
          }), (0, qe.createElement)(Nq, {
            controller: Se
          }), (0, qe.createElement)(XN, {
            controller: Je
          })), (0, qe.createElement)(py, {
            controller: Ze
          })), {
            content: (0, qe.createElement)(qe.Fragment, null, (0, qe.createElement)(KN, {
              controller: de
            }), (0, qe.createElement)(TP, {
              controller: Ve
            }), (0, qe.createElement)(CP, {
              controller: Fe
            }), (0, qe.createElement)(HN, {
              controller: Je
            }), (0, qe.createElement)(YM, {
              controller: ve
            }), (0, qe.createElement)(fy, {
              controller: pe
            }), (0, qe.createElement)(Vy, {
              controller: Ke,
              nav: je
            })),
            onClose: () => {
              for (const ee of He) ee.onMenuClosed()
            }
          }), ne = (0, le.N)(Ke.open), Ue = (0, te.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Ke.open
          })
        },
        onClose: () => {
          var ee;
          Ae(), ne(), Ue(), je.dispose(), me.dispose(), he.dispose(), de.dropPresses(), Ve.dropPresses(), Fe.dropPresses(), ze.waypoints.dispose(), We.dispose(), Je.dropPresses(), ve.dropPresses(), ke.dispose(), pe.dropPresses(), null === (ee = De) || void 0 === ee || ee.dispose()
        },
        onAfterRender: (ee, Pe) => {
          var Ne;
          const Me = Qe.getPositionView(Le);
          ze.frame(Pe, Me), We.frame(), ke.frame(Pe, Me), je.frame(Pe, Me, Qe.isLocalPlayerInVehicle()), null === (Ne = De) || void 0 === Ne || Ne.frame(Pe.cameraPosition, je.isInSewers())
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          "greenvilleBackpack" === ee ? he.qR(Pe) : "greenvilleOreBuyer" === ee ? de.qR(Pe) : "greenvilleLumberMill" === ee ? Je.qR(Pe) : "greenvilleDemolition" === ee ? Ve.qR(Pe) : "greenvilleGarage" === ee ? Fe.qR(Pe) : "greenvilleFarmBoard" === ee ? ve.qR(Pe) : "greenvilleSmuggler" === ee ? pe.qR(Pe) : "greenvilleMarket" === ee ? Se.qR(Pe) : "greenvilleHud" === ee ? Ze.qR(Pe) : "greenvilleLevelUp" === ee ? me.qR(Pe) : "greenvillePlots" === ee ? je.qR(Pe) : "greenvilleMapMarkers" === ee ? je.receiveMarkers(Pe) : "greenvilleTutorial" === ee ? ke.qR(Pe) : "greenvilleWeather" === ee && De.qR(Pe)
        }
      }
    }
  },
  65841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye
    });
    const Me = 1 / .6,
      qe = {
        kind: "smokePuff"
      };
    class ye {
      constructor(ee, Pe, Ne) {
        this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Pe, Ne) {
        var Me;
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ne === this.lastFrame) return !1;
        if (this.lastFrame = Ne, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
        return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
      }
      make(ee, Pe, Ne) {
        if (Ne - this.failedFrame < this.retryFrames && Ne >= this.failedFrame) return null;
        const ye = ee.createParticles(function(ee, Pe) {
          var Ne;
          const [
            [ye, Ye, te],
            [le, se, Qe]
          ] = ee.colours, [xe, Re] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha, Le = {
            minColor: [ye, Ye, te, xe],
            maxColor: [le, se, Qe, Re]
          }, me = [{
            timeFraction: 0,
            ...Le
          }];
          return ee.hold && me.push({
            timeFraction: ee.hold,
            ...Le
          }), me.push({
            timeFraction: 1,
            minColor: [ye, Ye, te, 0],
            maxColor: [le, se, Qe, 0]
          }), {
            texture: null !== (Ne = ee.texture) && void 0 !== Ne ? Ne : ee.soft ? qe : "square_particle",
            capacity: Pe,
            minLifeTime: ee.life[0] / Me,
            maxLifeTime: ee.life[1] / Me,
            minEmitPower: ee.power[0] * Me,
            maxEmitPower: ee.power[1] * Me,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Me * Me, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: me,
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pe,
          half: this.half
        });
        return ye.isLive() ? (this.retryFrames = 0, this.particles = ye, ye) : (ye.dispose(), this.failedFrame = Ne, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66346: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(99);
    class qe {
      constructor(ee, Pe) {
        this.api = ee, this.style = Pe, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Me.isMobile)() ? Pe.touch : Pe.desktop;
        const {
          half: Ne,
          low: qe,
          high: ye
        } = Pe.box;
        this.boxHalfExtents = [Ne, (ye - qe) / 2, Ne]
      }
      onAfterRender(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250) / 1e3;
        this.lastMs = Ne;
        const {
          half: qe,
          low: ye,
          high: Ye
        } = this.style.box, te = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > qe;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], te && this.dispose(), (te || Ne >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ne + 250, this.roofed = this.hasRoof(ee)), !this.api.particlesEnabled()) return void this.dispose();
        const le = this.tier.perS * Pe;
        if (this.roofed || le <= 0) return void(this.budget = 0);
        const se = this.at;
        let Qe;
        se[0] = ee[0], se[1] = ee[1] + (ye + Ye) / 2, se[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + le * Me, le / 4), Qe = Math.floor(this.budget), this.budget -= Qe) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: se,
          half: this.boxHalfExtents
        }), Qe = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Qe > 0 && (this.system.moveTo(se, this.boxHalfExtents), this.system.emit(Qe))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Pe, Ne, Me] = ee;
        const qe = Math.floor(Pe),
          ye = Math.floor(Me);
        let Ye = 0;
        for (let te = Math.floor(Ne) + 1; te <= Math.floor(Ne) + this.style.box.high; te++)
          if (Ye = this.api.isSolidToPlayerBlockId(this.api.getBlockId(qe, te, ye)) ? Ye + 1 : 0, Ye >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66280: (ee, Pe, Ne) => {
    function Me(ee) {
      return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
    }
    Ne.d(Pe, {
      c: () => Me
    })
  },
  66349: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      g: () => le
    });
    var Me = Ne(3955),
      qe = Ne(65841);

    function ye(ee, Pe, Ne, Me) {
      let [qe, ye, Ye] = ee;
      return [{
        timeFraction: 0,
        minColor: [qe, ye, Ye, 0]
      }, {
        timeFraction: Ne,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: Me,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: 1,
        minColor: [qe, ye, Ye, 0]
      }]
    }
    const Ye = [8, 12],
      te = .3,
      le = {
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
          minLifeTime: Ye[0] / qe.e,
          maxLifeTime: Ye[1] / qe.e,
          minEmitPower: 1.1 * qe.e * .8,
          maxEmitPower: 1.1 * qe.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [te, -1, te],
          colorGradients: ye([245, 250, 255], .9, .12, .85),
          blendMode: Me.i.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      se = [.9, 1.2],
      Qe = [.04, .1],
      xe = {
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
          minLifeTime: se[0] / qe.e,
          maxLifeTime: se[1] / qe.e,
          minEmitPower: 14 * qe.e * .9,
          maxEmitPower: 14 * qe.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Qe[0], -1, Qe[0]],
          dir2: [Qe[1], -1, Qe[1]],
          colorGradients: ye([190, 210, 235], .6, .08, .9),
          blendMode: Me.i.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66023: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      f: () => te,
      j: () => Ye
    });
    var Me = Ne(1163);
    const qe = "(max-height: 420px), (max-width: 650px)";

    function ye() {
      return (0, Me.e)(qe)
    }

    function Ye(ee) {
      return (0, Me.k)(qe, ee)
    }

    function te() {
      return (0, Me.i)(qe)
    }
  },
  66031: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    const Me = new WeakMap;

    function qe(ee) {
      let Pe = Me.get(ee);
      return Pe || (Pe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Me.set(ee, Pe)), Pe
    }

    function ye(ee, Pe) {
      const Ne = qe(ee);
      Ne.hidden !== Pe && (Ne.hidden = Pe, ee.hidden = Pe)
    }

    function Ye(ee, Pe, Ne) {
      const Me = qe(ee);
      Me.x === Pe && Me.y === Ne || (Me.x = Pe, Me.y = Ne, ee.style.translate = `${Pe}vw ${Ne}vh`)
    }
  },
  42916: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => Ye
    });
    var Me = Ne(9736);
    const qe = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ye = [150, 150, 150],
      Ye = -2147483648;
    class te {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Pe, Ne, Ye, te, le;
        const se = this.byId.get(ee);
        if (void 0 !== se) return se;
        const Qe = null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : "",
          xe = Qe.split("|")[0],
          Re = null !== (Ye = this.averages[Qe]) && void 0 !== Ye ? Ye : this.averages[xe],
          Le = null !== (te = null !== (le = null === Re || void 0 === Re ? void 0 : Re[0]) && void 0 !== le ? le : qe[xe]) && void 0 !== te ? te : 0 === (null === Re || void 0 === Re ? void 0 : Re.length) ? null : ye;
        return this.byId.set(ee, Le), Le
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Pe = 1; Pe < 65536; Pe++) void 0 !== Me.e[Pe] && null !== this.get(Pe) && (ee[Pe] = 1);
        return ee
      }
      drawPixel(ee, Pe, Ne, Me, qe, ye) {
        const te = function(ee, Pe, Ne) {
            const Me = ee - Pe + (ee - Ne);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Me))
          }(Me, qe === Ye ? Me : qe, ye === Ye ? Me : ye),
          le = this.get(Ne);
        ee[Pe] = le[0] * te, ee[Pe + 1] = le[1] * te, ee[Pe + 2] = le[2] * te, ee[Pe + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);