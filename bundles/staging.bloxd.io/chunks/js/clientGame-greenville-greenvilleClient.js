export const id = 23;
export const ids = [23];
export const modules = {
  42503: (II, JI, iI) => {
    iI.d(JI, {
      B: () => kI,
      E: () => nI,
      c: () => HI,
      e: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => wI,
      p: () => MI,
      q: () => uI,
      s: () => xI,
      u: () => qI,
      v: () => hI,
      x: () => ZI
    });
    var pI = iI(66),
      rI = iI(5109),
      mI = iI(4523),
      EI = iI(19),
      gI = iI(6708);
    const wI = 8,
      MI = "InGameHeaderContainer",
      uI = "TopRightElements",
      xI = "TopRightAlerts";

    function kI(II) {
      const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const JI = document.querySelector(`.${MI}`),
          iI = document.querySelector(`.${uI}`),
          pI = () => {
            const pI = II.getBoundingClientRect(),
              rI = JI ? JI.getBoundingClientRect().right : 0,
              EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
              gI = pI.left < rI + wI,
              MI = pI.right > EI - wI;
            mI(gI || MI)
          };
        pI();
        const rI = new ResizeObserver(pI);
        return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
          rI.disconnect()
        }
      }), [II, JI]), iI
    }
    const eI = `.InGameUi .${MI}`,
      PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      DI = `.InGameUi .${uI}`,
      LI = `${DI} .${gI.d}`,
      XI = "cornerPushed",
      HI = 1e3;

    function qI(II, JI, iI) {
      for (const pI of iI) JI.includes(pI) || II.observe(pI);
      for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
      return iI
    }

    function hI(II, JI) {
      return KI(II).some((II => yI(II, JI)))
    }

    function ZI(II, JI) {
      return KI(II).some((II => {
        var iI;
        return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
      }))
    }

    function KI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
    }

    function yI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
    }
    const cI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const pI = new ResizeObserver((() => {
          KI()
        }));
        pI.observe(II), JI && JI !== II && pI.observe(JI);
        let gI = [],
          kI = null;

        function XI(II, JI, iI) {
          MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
            top: II,
            bottom: JI,
            belowToasts: iI
          }))
        }

        function ZI(II) {
          var iI, pI;
          const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
          return Math.ceil(II + wI / 2) - Math.round(rI)
        }

        function KI() {
          var JI;
          const mI = II.getBoundingClientRect(),
            EI = Math.ceil(mI.bottom),
            MI = function() {
              var II, JI;
              const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
              kI = rI ? document.querySelector(LI) : null;
              const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
                EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
              return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
            }(),
            uI = function(II) {
              if (!kI) return null;
              const JI = kI.getBoundingClientRect();
              return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
            }(mI),
            HI = MI.filter((II => {
              const JI = II.getBoundingClientRect();
              return JI.width > 0 && JI.height > 0 && mI.left < JI.right + wI && mI.right > JI.left - wI
            }));
          if (0 === HI.length && !iI) return void XI(null, EI, uI);
          const KI = MI.find((II => II.matches(eI)));
          XI(ZI(Math.max(null !== (JI = null === KI || void 0 === KI ? void 0 : KI.getBoundingClientRect().bottom) && void 0 !== JI ? JI : 0, ...HI.map((II => II.getBoundingClientRect().bottom)))), EI, uI)
        }
        uI.current = KI;
        const yI = setInterval(KI, HI);
        KI(), window.addEventListener("resize", KI);
        const cI = (0, EI.r)(mI.g, KI);
        return () => {
          uI.current = null, pI.disconnect(), clearInterval(yI), window.removeEventListener("resize", KI), cI()
        }
      }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [gI.top, gI.belowToasts]), gI
    }
  },
  42480: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => rI,
      i: () => mI
    });
    var pI = iI(66);

    function rI(II) {
      return gI(II, wI)
    }

    function mI(II) {
      return gI(II, MI)
    }

    function EI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, JI) {
      const [, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        if (0 === II) return;
        const pI = window.setInterval((() => {
          const pI = JI(II);
          iI((JI => (null === JI || void 0 === JI ? void 0 : JI.endsAt) === II && JI.value === pI ? JI : {
            endsAt: II,
            value: pI
          }))
        }), 250);
        return () => {
          window.clearInterval(pI)
        }
      }), [II, JI]), JI(II)
    }

    function wI(II) {
      return (II - performance.now()) / 1e3
    }

    function MI(II) {
      return Math.max(0, Math.ceil(wI(II)))
    }
  },
  42515: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    const pI = [{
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

    function rI(II, JI, iI) {
      const rI = Math.abs(II - JI),
        mI = Date.now() - iI;
      for (const EI of pI)
        if (II < EI.maxDist) return rI >= EI.hardUpdateDist || mI > EI.timeBetweenSoftChecks && rI >= EI.softUpdateDist;
      return !1
    }
  },
  43413: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(43417);
    async function rI() {
      const {
        averageColors: II
      } = await iI.e(10).then((() => iI(39517)));
      return new pI.b(II)
    }
  },
  67144: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(42515),
      rI = iI(1566),
      mI = iI(1612),
      EI = iI(66908),
      gI = iI(67152);
    class wI {
      constructor(II, JI) {
        var iI;
        this.classes = II, this.distanceKey = JI, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.De = !1, this.mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mq), null === (iI = window.visualViewport) || void 0 === iI || iI.addEventListener("resize", this.mq)
      }
      bindMarker(II) {
        const JI = this.refs.get(II);
        if (JI) return JI;
        const iI = JI => {
          var pI;
          null === (pI = this.markers.get(II)) || void 0 === pI || pI.stopObserving(), this.markers.delete(II), JI && !this.De ? (this.markers.set(II, this.mount(JI)), this.refs.set(II, iI)) : this.refs.delete(II)
        };
        return this.refs.set(II, iI), iI
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(II) {
        this.render = II
      }
      update(II, JI, iI, pI, rI) {
        const mI = this.markers.get(II);
        mI && (mI.target ??= [0, 0, 0], mI.target[0] = JI, mI.target[1] = iI, mI.target[2] = pI, this.place(mI), this.SJ(mI, rI && Math.hypot(JI - rI[0], iI - rI[1], pI - rI[2])))
      }
      toggleClass(II, JI, iI) {
        var pI;
        null === (pI = this.markers.get(II)) || void 0 === pI || pI.root.classList.toggle(JI, iI)
      }
      dispose() {
        var II;
        this.De = !0, window.removeEventListener("resize", this.mq), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", this.mq);
        for (const JI of this.markers.values()) JI.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(II) {
        const {
          render: JI,
          viewport: iI
        } = this;
        if (!JI || !II.target) return;
        const pI = (50 - JI.screenBandPct.y) / 100 * iI.height,
          rI = {
            x: II.halfSize.width + 8,
            top: II.halfSize.height + 8,
            bottom: II.halfSize.height + II.labelsBelow + pI
          },
          mI = JI.projectWorldPosToViewport(II.target),
          wI = null !== mI && void 0 !== mI ? mI : JI.projectWorldPosToScreenPos(II.target),
          MI = (0, gI.b)({
            x: wI.x,
            y: wI.y,
            text: mI
          }, rI, iI);
        (0, EI.c)(II.root, Math.round(100 * MI.x) / 100, Math.round(100 * MI.y) / 100)
      }
      SJ(II, JI) {
        if (null === JI) return void(null !== II.metres && (II.metres = null, II.distance.textContent = ""));
        const iI = Date.now();
        (null === II.metres || (0, pI.e)(JI, II.metres, II.metresShownAt)) && (II.metres = Math.round(JI), II.metresShownAt = iI, II.distance.textContent = (0, rI.x)(mI.i.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(II.metres)
        }))
      }
      mount(II) {
        const JI = {
            root: II,
            distance: II.querySelector(`.${this.classes.distance}`),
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
          iI = II.querySelector(`.${this.classes.labels}`),
          pI = new ResizeObserver((() => {
            JI.halfSize = {
              width: Math.max(II.offsetWidth, iI.offsetWidth) / 2,
              height: II.offsetHeight / 2
            }, JI.labelsBelow = iI.offsetTop + iI.offsetHeight - II.offsetHeight, this.place(JI)
          }));
        return pI.observe(II, {
          box: "border-box"
        }), pI.observe(iI, {
          box: "border-box"
        }), JI.stopObserving = () => {
          pI.disconnect()
        }, JI
      }
    }
  },
  66766: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => EI,
      g: () => gI,
      k: () => MI,
      l: () => xI,
      p: () => kI,
      q: () => uI
    });
    const pI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rI = [0, 1, 2, 0, 2, 3],
      mI = [4, 5];

    function EI(II, JI, iI, pI, rI) {
      for (let EI = 0; EI < 6; EI++) mI.includes(EI) === rI && eI(II, JI, iI, pI, EI)
    }

    function gI(II, JI, iI, pI) {
      for (let rI = 0; rI < 6; rI++) eI(II, JI, iI, pI, rI)
    }

    function wI(II, JI, iI, pI, rI) {
      for (let mI = 0; mI < 3; mI++) {
        const [EI, wI] = [(mI + 1) % 3, (mI + 2) % 3];
        for (const MI of [-1, 1])
          for (const uI of [-1, 1]) {
            const xI = [iI[0], iI[1], iI[2]];
            xI[EI] += MI * pI[EI] / 2, xI[wI] += uI * pI[wI] / 2;
            const kI = [rI, rI, rI];
            kI[mI] = pI[mI] + rI, gI(II, JI, xI, kI)
          }
      }
    }

    function MI(II, JI, iI, mI, EI) {
      for (let gI = 0; gI < 6; gI++)
        for (const wI of [0, 1]) {
          const [MI, uI, xI] = [wI + 2, wI + 1, (wI + 3) % 4], kI = II.length / 3;
          for (const [JI, rI] of [
              [wI, uI],
              [MI, uI],
              [MI, xI],
              [wI, xI]
            ])
            for (let wI = 0; wI < 3; wI++) {
              const MI = pI[3 * (4 * gI + JI) + wI],
                uI = pI[3 * (4 * gI + rI) + wI];
              II.push((MI + (uI - MI) * EI) * mI / 2 + iI[wI])
            }
          for (const II of rI) JI.push(kI + II)
        }
    }

    function uI(II, JI, iI) {
      const pI = [JI[0] - II[0], JI[1] - II[1], JI[2] - II[2]],
        rI = [(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2],
        mI = [];
      for (let EI = 0; EI < 3; EI++) {
        const gI = (EI + 1) % 3,
          wI = (EI + 2) % 3;
        for (const MI of [II[gI], JI[gI]])
          for (const uI of [II[wI], JI[wI]]) {
            const II = [0, 0, 0],
              JI = [iI, iI, iI];
            II[EI] = rI[EI], JI[EI] = pI[EI] + iI, II[gI] = MI, II[wI] = uI, mI.push([II, JI])
          }
      }
      return mI
    }

    function xI(II, JI, iI) {
      const pI = JI[0][0],
        rI = [],
        mI = [];
      for (const [EI, wI] of JI) gI(rI, mI, [EI[0] - pI[0], EI[1] - pI[1], EI[2] - pI[2]], wI);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function kI(II, JI, iI, pI) {
      const rI = [],
        mI = [];
      for (const [EI, wI, MI, uI, xI, kI] of JI) gI(rI, mI, [uI + .5, xI + .5, kI + .5], [EI, wI, MI]);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function eI(II, JI, iI, mI, EI) {
      let [gI, wI, MI] = iI, [uI, xI, kI] = mI;
      const eI = II.length / 3;
      for (let rI = 4 * EI; rI < 4 * EI + 4; rI++) II.push(pI[3 * rI] * uI / 2 + gI, pI[3 * rI + 1] * xI / 2 + wI, pI[3 * rI + 2] * kI / 2 + MI);
      for (const pI of rI) JI.push(eI + pI)
    }
  },
  66900: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(468),
      rI = iI(39084),
      mI = iI(6334);

    function EI(II) {
      const JI = (0, mI.e)(II);
      return (0, pI.$b)(II, void 0 === JI ? void 0 : (0, rI.displayNameOf)(JI))
    }

    function gI(II, JI) {
      return II(EI(JI))
    }
  },
  67162: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => BE
    });
    const pI = ["market", "demolition", "mining", "woodcutting", "farming"];
    var rI = iI(66),
      mI = iI(19),
      EI = iI(67170),
      gI = iI(4420),
      wI = iI(4411),
      MI = iI(67144),
      uI = iI(4891);
    const xI = "greenvilleBackpackView";
    class kI {
      constructor(II, JI) {
        this.Mx = II, this.onCentredBurst = JI, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      jx(II) {
        if ("hide" === II[0]) this.view = null;
        else if ("show" === II[0]) {
          var JI, iI;
          const [, pI, rI, mI, EI] = II;
          this.view = {
            bag: pI,
            capacity: rI,
            shardsPerItem: mI,
            pile: EI.flatMap((II => {
              let [JI, iI] = II;
              return Array(iI).fill(JI)
            })),
            total: EI.reduce(((II, JI) => {
              let [, iI] = JI;
              return II + iI
            }), 0),
            contents: EI,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (JI = null === (iI = this.view) || void 0 === iI ? void 0 : iI.unload) && void 0 !== JI ? JI : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${II[0]} with no backpack shown`);
          if ("unload" === II[0]) {
            const JI = this.view.total >= this.view.capacity && !(0, uI.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: II[1],
                bursting: JI
              }
            }, JI && this.startBurst()
          } else {
            var pI, rI;
            const JI = II[1],
              iI = this.view.contents.find((II => {
                let [iI] = II;
                return iI === JI
              })),
              mI = this.view.contents.filter((II => {
                let [iI] = II;
                return iI !== JI
              })),
              EI = null !== (pI = null === iI || void 0 === iI ? void 0 : iI[1]) && void 0 !== pI ? pI : 0,
              gI = null !== (rI = null === iI || void 0 === iI ? void 0 : iI[2]) && void 0 !== rI ? rI : 0;
            "shard" === II[0] ? this.view = {
              ...this.view,
              contents: [...mI, [JI, EI, gI + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...mI, [JI, EI + 1, 0]],
              pile: [...this.view.pile, JI],
              arrival: {
                item: JI,
                token: ++this.arrivalToken,
                fromShards: gI > 0
              }
            }
          }
        }
        this.Mx(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var II;
          this.burstTimer = null;
          const JI = null === (II = this.view) || void 0 === II ? void 0 : II.unload;
          JI && (this.view = {
            ...this.view,
            unload: {
              ...JI,
              bursting: !1
            }
          }, this.Mx(this.view))
        }), 900)
      }
    }
    var eI = iI(1427),
      PI = iI.n(eI),
      DI = iI(42458),
      LI = iI(2821),
      XI = iI(5438),
      HI = iI(2002);
    const qI = iI.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const hI = iI.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var ZI = iI(1453);
    const KI = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: qI,
          front: hI
        }
      },
      yI = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      cI = (0, rI.forwardRef)((function(II, JI) {
        let {
          bag: iI,
          contents: pI,
          pile: rI,
          capacity: mI,
          full: EI,
          children: gI
        } = II;
        const wI = KI[iI];
        return (0, ZI.jsxs)("div", {
          ref: JI,
          className: PI()("GreenvilleBackpackBag", wI.className, {
            Full: EI
          }),
          children: [gI, (0, ZI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: wI.back,
            alt: "",
            draggable: !1
          }), "rucksack" === iI && (0, ZI.jsx)(CI, {
            contents: pI,
            capacity: mI
          }), "basket" === iI && (0, ZI.jsx)(FI, {
            pile: rI
          }), null !== wI.front && (0, ZI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: wI.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function nI() {
      for (const {
          back: II,
          front: JI
        }
        of Object.values(KI))
        for (const iI of null === JI ? [II] : [II, JI]) {
          const II = new Image;
          II.src = iI, II.decode().catch((II => {
            console.error("[greenville] bag art failed to load", iI, II)
          }))
        }
    }

    function CI(II) {
      let {
        contents: JI,
        capacity: iI
      } = II;
      const pI = [...JI].sort(((II, JI) => {
        let [iI] = II, [pI] = JI;
        return iI.localeCompare(pI)
      }));
      let rI = 0;
      return (0, ZI.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: pI.map((II => {
          let [JI, pI] = II;
          const mI = Math.min(1 - rI, pI / iI),
            EI = (0, ZI.jsx)(NI, {
              item: JI,
              below: rI,
              share: mI
            }, JI);
          return rI += mI, EI
        }))
      })
    }

    function FI(II) {
      let {
        pile: JI
      } = II;
      return (0, ZI.jsx)(ZI.Fragment, {
        children: JI.map(((II, JI) => {
          const [iI, pI, rI] = yI[JI];
          return (0, ZI.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${iI}%`,
              top: `${pI}%`,
              rotate: `${rI}deg`
            },
            children: (0, ZI.jsx)(LI.e, {
              itemName: II,
              amount: 0
            })
          }, JI)
        }))
      })
    }
    const NI = (0, rI.memo)((function(II) {
      let {
        item: JI,
        below: iI,
        share: pI
      } = II;
      return (0, ZI.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${iI})`,
          height: `calc(var(--rise) * ${pI} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((II, iI) => (0, ZI.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, ZI.jsx)(LI.e, {
            itemName: JI,
            amount: 0
          })
        }, iI)))
      })
    }));
    var AI = iI(88),
      VI = iI(12),
      bI = iI(2648),
      WI = iI(1566);
    const GI = [{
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

    function jI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = JI.left + JI.width / 2 - (iI.left + iI.width / 2);
      return II.animate([{
        transform: `translate(${pI}px, ${JI.bottom-iI.bottom}px) scale(${JI.width/iI.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function oI(II) {
      let {
        view: JI,
        bursting: iI,
        leaving: pI,
        bagRef: mI,
        cornerBag: EI,
        leftFrom: gI
      } = II;
      const {
        t: wI
      } = (0, WI.D)(), {
        isTouchScreen: MI
      } = (0, VI.o)(["isTouchScreen"]), xI = (0, rI.useRef)(null), kI = (0, rI.useRef)(iI).current;
      return (0, rI.useLayoutEffect)((() => {
        const II = xI.current,
          JI = kI || (0, uI.b)() ? null : jI(II, EI.current.getBoundingClientRect());
        return () => {
          gI.current = II.getBoundingClientRect(), null === JI || void 0 === JI || JI.cancel()
        }
      }), [kI, EI, gI]), (0, rI.useLayoutEffect)((() => {
        if (!iI || (0, uI.b)()) return;
        const II = mI.current.animate(GI, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          II.cancel()
        }
      }), [iI, mI]), (0, AI.createPortal)((0, ZI.jsxs)("div", {
        className: PI()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === JI.bag,
          Bursting: iI,
          Leaving: pI
        }),
        role: "status",
        children: [(0, ZI.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: wI("basket" === JI.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, ZI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, ZI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, ZI.jsx)("div", {
            ref: xI,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, ZI.jsx)(cI, {
              ref: mI,
              bag: JI.bag,
              contents: JI.contents,
              pile: JI.pile,
              capacity: JI.capacity,
              full: !iI
            })
          })]
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === JI.bag && wI("greenvilleGame:basketReturnClerk"), "rucksack" === JI.bag && MI && wI("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === JI.bag && !MI && (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsx)(bI.d, {
              noaAction: "SpecialAction2"
            }), wI("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var fI = iI(2679),
      sI = iI(67178);
    const tI = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let SI = 1;

    function TI(II) {
      let {
        x: JI,
        y: iI
      } = II;
      return {
        x: Math.min(Math.max(JI, 32), window.innerWidth - 32),
        y: Math.min(Math.max(iI, 32), window.innerHeight - 32)
      }
    }

    function dI(II) {
      let {
        unload: JI,
        from: iI
      } = II;
      const pI = (0, XI.c)(),
        [mI, EI] = (0, rI.useState)([]),
        [gI, wI] = (0, rI.useState)([]),
        MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)(null === JI || void 0 === JI ? void 0 : JI.token);
      (0, rI.useLayoutEffect)((() => {
        if (null !== JI && JI.token !== xI.current && (xI.current = JI.token, !pI && !(0, uI.b)())) {
          const II = function(II, JI) {
            const iI = Math.max(1, Math.min(4, Math.floor(14 / II.items.length))),
              pI = [];
            for (const [mI, EI] of II.items) {
              const II = Math.min(EI, iI);
              for (let JI = 0; JI < II; JI++) pI.push({
                item: mI,
                gain: JI === II - 1 ? EI : null
              })
            }
            const rI = {
              x: JI.left + JI.width / 2,
              y: JI.top + .55 * JI.height
            };
            return pI.map(((II, iI) => {
              let {
                item: mI,
                gain: EI
              } = II;
              const gI = (240 * (iI + .5) / pI.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                wI = JI.height * (.6 + .35 * Math.random());
              return {
                id: SI++,
                item: mI,
                order: iI,
                from: rI,
                burstTo: TI({
                  x: rI.x + Math.cos(gI) * wI,
                  y: rI.y + Math.sin(gI) * wI
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: EI
              }
            }))
          }(JI, iI.current.getBoundingClientRect());
          EI((JI => [...JI, ...II]))
        }
      }), [JI]), (0, rI.useEffect)((() => () => {
        var II;
        null === (II = MI.current) || void 0 === II || II.cancel()
      }), []);
      const kI = (0, rI.useCallback)(((II, JI) => {
          var iI;
          null !== JI && void 0 !== JI && JI.slot && (null === (iI = MI.current) || void 0 === iI || iI.cancel(), MI.current = JI.element.animate(tI, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== JI && null !== II.gain) {
            const iI = JI.element.getBoundingClientRect(),
              pI = {
                id: II.id,
                item: II.item,
                count: II.gain,
                at: {
                  x: iI.left + iI.width / 2,
                  y: iI.top
                }
              };
            wI((II => [...II, pI]))
          }
          EI((JI => JI.filter((JI => JI.id !== II.id))))
        }), []),
        eI = (0, rI.useCallback)((II => {
          wI((JI => JI.filter((JI => JI.id !== II))))
        }), []);
      return (0, AI.createPortal)((0, ZI.jsxs)(ZI.Fragment, {
        children: [mI.map((II => (0, ZI.jsx)(OI, {
          flight: II,
          onLanded: kI
        }, II.id))), gI.map((II => (0, ZI.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: II.at.x,
            top: II.at.y
          },
          onAnimationEnd: () => {
            eI(II.id)
          },
          children: ["+", II.count, (0, ZI.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, ZI.jsx)(LI.e, {
              itemName: II.item,
              amount: 0
            })
          })]
        }, II.id)))]
      }), document.body)
    }

    function aI(II, JI, iI) {
      let {
        x: pI,
        y: rI
      } = II;
      return `translate(${pI}px, ${rI}px) scale(${JI}) rotate(${iI}deg)`
    }

    function OI(II) {
      let {
        flight: JI,
        onLanded: iI
      } = II;
      const pI = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        const {
          from: II,
          burstTo: rI,
          spinDeg: mI,
          order: EI
        } = JI, gI = pI.current, wI = gI.animate([{
          transform: aI(II, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: aI(rI, 1.3, mI),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * EI,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let MI = null;
        return wI.onfinish = () => {
          const II = function(II) {
            const JI = fI.gameBridge.latest("hotbar").items.findIndex((JI => (null === JI || void 0 === JI ? void 0 : JI.name) === II)),
              iI = -1 === JI ? null : (0, sI.d)(JI);
            if (null !== iI) return {
              element: iI,
              slot: !0
            };
            const pI = document.querySelector(".HotBar");
            return null === pI ? null : {
              element: pI,
              slot: !1
            }
          }(JI.item);
          if (null === II) return void iI(JI, null);
          const pI = II.element.getBoundingClientRect();
          MI = gI.animate([{
            transform: aI(rI, 1.3, mI),
            easing: "ease-out"
          }, {
            transform: aI({
              x: rI.x,
              y: rI.y - 24
            }, 1.4, 1.1 * mI),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: aI({
              x: pI.left + pI.width / 2,
              y: pI.top + pI.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * EI,
            fill: "both"
          }), MI.onfinish = () => {
            iI(JI, II)
          }
        }, () => {
          wI.onfinish = null, wI.cancel(), null !== MI && (MI.onfinish = null, MI.cancel())
        }
      }), [JI, iI]), (0, ZI.jsx)("div", {
        ref: pI,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, ZI.jsx)(LI.e, {
          itemName: JI.item,
          amount: 0
        })
      })
    }
    const YI = 1800,
      RI = [{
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
      QI = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let UI = 1;

    function lI(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(xI, null), (0, rI.useEffect)(nI, []);
      const iI = JI.getView();
      return null === iI ? null : (0, ZI.jsx)(DI.f, {
        placement: "bottomLeft",
        children: (0, ZI.jsx)(vI, {
          view: iI
        })
      })
    }

    function vI(II) {
      let {
        view: JI
      } = II;
      const iI = (0, XI.c)(),
        [pI, mI] = (0, rI.useState)([]),
        EI = (0, rI.useRef)(null),
        gI = (0, rI.useRef)(null),
        wI = (0, rI.useRef)(null),
        MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)([]),
        kI = (0, rI.useRef)({
          arrival: JI.arrival,
          showToken: JI.showToken
        }),
        {
          arrival: eI,
          showToken: DI,
          unload: HI
        } = JI,
        qI = null !== HI && HI.bursting;
      (0, rI.useLayoutEffect)((() => {
        var II;
        if (DI !== kI.current.showToken) mI([]);
        else if (null !== eI && eI.token !== (null === (II = kI.current.arrival) || void 0 === II ? void 0 : II.token) && !(0, uI.b)()) {
          const II = {
            id: UI++,
            item: eI.item,
            fromShards: eI.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          mI((JI => JI.length < 6 ? [...JI, II] : JI))
        }
        kI.current = {
          arrival: eI,
          showToken: DI
        }
      }), [eI, DI]), (0, rI.useEffect)((() => () => {
        for (const II of xI.current) II.cancel()
      }), []);
      const hI = (0, rI.useCallback)((() => {
          for (const II of xI.current) II.cancel();
          xI.current = [EI.current.animate(RI, {
            duration: 300,
            easing: "ease-out"
          }), MI.current.animate(QI, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        KI = (0, rI.useCallback)((II => {
          mI((JI => JI.filter((JI => JI.id !== II)))), hI()
        }), [hI]),
        yI = JI.total - pI.length,
        nI = yI >= JI.capacity,
        CI = function(II) {
          const [JI, iI] = (0, rI.useState)(null);
          return (0, rI.useLayoutEffect)((() => {
            if (!II) return void iI(null);
            iI("shown");
            const JI = window.setTimeout((() => {
                iI("leaving")
              }), YI),
              pI = window.setTimeout((() => {
                iI(null)
              }), 2050);
            return () => {
              window.clearTimeout(JI), window.clearTimeout(pI)
            }
          }), [II]), JI
        }("basket" === JI.bag && nI),
        FI = !iI && ("basket" === JI.bag ? null !== CI : nI || qI);
      (0, rI.useLayoutEffect)((() => {
        const II = wI.current;
        if (FI || null === II) return;
        if (wI.current = null, (0, uI.b)()) return;
        const JI = jI(EI.current, II);
        return () => {
          JI.cancel()
        }
      }), [FI]);
      const NI = JI.contents.map((II => {
          let [iI, rI, mI] = II;
          const EI = pI.filter((II => II.item === iI)),
            gI = EI.some((II => II.fromShards));
          return [iI, rI - EI.length, gI ? JI.shardsPerItem : mI]
        })),
        AI = NI.filter((II => {
          let [, JI, iI] = II;
          return JI > 0 || iI > 0
        })).reverse().slice(0, 4);
      return (0, ZI.jsxs)("div", {
        className: PI()("GreenvilleBackpack", {
          Basket: "basket" === JI.bag,
          Away: FI
        }),
        children: [(0, ZI.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ZI.jsx)("span", {
            ref: MI,
            className: PI()("GreenvilleBackpackTotal", {
              Full: nI
            }),
            children: yI
          }), (0, ZI.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", JI.capacity]
          })]
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ZI.jsx)(cI, {
            ref: EI,
            bag: JI.bag,
            contents: NI,
            pile: JI.pile.slice(0, JI.pile.length - pI.length),
            capacity: JI.capacity,
            full: nI,
            children: pI.map((II => (0, ZI.jsx)(BI, {
              drop: II,
              onLanded: KI
            }, II.id)))
          }), FI && (0, ZI.jsx)(oI, {
            view: JI,
            bursting: qI,
            leaving: "leaving" === CI,
            bagRef: gI,
            cornerBag: EI,
            leftFrom: wI
          }), (0, ZI.jsx)(dI, {
            unload: HI,
            from: FI ? gI : EI
          }), (0, ZI.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: AI.length > 0 && (0, ZI.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: AI.map((II => {
                let [iI, pI, rI] = II;
                return (0, ZI.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ZI.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ZI.jsx)(LI.e, {
                      itemName: iI,
                      amount: 0
                    })
                  }), pI > 0 && (0, ZI.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", pI]
                  }), rI > 0 && (0, ZI.jsx)(zI, {
                    shards: rI,
                    shardsPerItem: JI.shardsPerItem
                  })]
                }, iI)
              }))
            })
          })]
        })]
      })
    }

    function zI(II) {
      let {
        shards: JI,
        shardsPerItem: iI
      } = II;
      return (0, ZI.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: iI
        }, ((II, iI) => (0, ZI.jsx)("span", {
          className: PI()("GreenvilleBackpackShard", {
            Filled: iI < JI
          })
        }, iI)))
      })
    }

    function BI(II) {
      let {
        drop: JI,
        onLanded: iI
      } = II;
      const pI = (0, rI.useRef)(null);
      return (0, rI.useLayoutEffect)((() => {
        const {
          driftEm: II,
          spinDeg: rI
        } = JI, mI = pI.current.animate([{
          transform: `translate(${II}em, -3.2em) rotate(${rI}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*II}em, -2.4em) rotate(${.7*rI}deg) scale(1.1)`,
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
        return mI.onfinish = () => {
          iI(JI.id)
        }, () => {
          mI.onfinish = null, mI.cancel()
        }
      }), [JI, iI]), (0, ZI.jsx)("div", {
        ref: pI,
        className: "GreenvilleBackpackFalling",
        children: (0, ZI.jsx)(LI.e, {
          itemName: JI.item,
          amount: 0
        })
      })
    }
    var IJ = iI(39130),
      JJ = iI(4376),
      iJ = iI(1639),
      pJ = iI(4766);
    const rJ = "gold",
      mJ = "Gold Coin";

    function EJ() {
      var II, JI;
      return null !== (II = null === (JI = (0, JJ.m)("currencyAmounts")) || void 0 === JI ? void 0 : JI[rJ].amount) && void 0 !== II ? II : 0
    }
    const gJ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      wJ = [{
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
    let MJ = 1;

    function uJ(II) {
      var JI;
      let {
        sounds: iI
      } = II;
      const pI = null === (JI = (0, JJ.m)("currencyAmounts")) || void 0 === JI ? void 0 : JI[rJ];
      return !pI || pI.hidden ? null : (0, ZI.jsx)(xJ, {
        gold: pI.amount,
        sounds: iI
      })
    }

    function xJ(II) {
      let {
        gold: JI,
        sounds: iI
      } = II;
      const pI = (0, XI.c)(),
        [mI, EI] = (0, rI.useState)([]),
        gI = (0, rI.useRef)(null),
        wI = (0, rI.useRef)(null),
        MI = (0, rI.useRef)(null),
        xI = (0, rI.useRef)(null),
        kI = (0, rI.useRef)(JI);
      (0, rI.useLayoutEffect)((() => {
        const II = JI - kI.current;
        if (kI.current = JI, !(II <= 0) && (iI.onGain(), !pI && !(0, uI.b)())) {
          const JI = function(II) {
            const JI = Math.max(1, Math.min(8, Math.floor(II))),
              iI = Math.floor(II / JI),
              pI = [];
            for (let rI = 0; rI < JI; rI++) {
              const mI = -Math.PI / 2 + (1 === JI ? 0 : 2.4 * (rI / (JI - 1) - .5)) + .3 * (Math.random() - .5),
                EI = 40 + 35 * Math.random();
              pI.push({
                id: MJ++,
                burst: {
                  x: Math.cos(mI) * EI,
                  y: Math.sin(mI) * EI
                },
                gold: rI === JI - 1 ? II - iI * (JI - 1) : iI,
                delayMs: 45 * rI,
                step: rI,
                steps: JI
              })
            }
            return pI
          }(II);
          EI((II => [...II, ...JI.slice(0, Math.max(0, 24 - II.length))]))
        }
      }), [JI]), (0, rI.useEffect)((() => () => {
        var II;
        null === (II = MI.current) || void 0 === II || II.cancel()
      }), []), (0, rI.useLayoutEffect)((() => () => {
        pJ.g.setInFlight(rJ, 0)
      }), []);
      const eI = (0, rI.useCallback)(((II, JI) => {
          xI.current = JI, iI.onCoinLanded(II.step, II.steps), EI((JI => JI.filter((JI => {
            let {
              id: iI
            } = JI;
            return iI !== II.id
          }))))
        }), [iI]),
        PI = mI.length,
        DI = (0, rI.useRef)(PI);
      (0, rI.useEffect)((() => {
        var II, JI;
        PI < DI.current && (null === (II = MI.current) || void 0 === II || II.cancel(), MI.current = (null !== (JI = xI.current) && void 0 !== JI ? JI : gI.current).animate(0 === PI ? wJ : gJ, {
          duration: 0 === PI ? 380 : 160,
          easing: "ease-out"
        }));
        DI.current = PI
      }), [PI]);
      const HI = mI.reduce(((II, JI) => II + JI.gold), 0);
      return (0, rI.useLayoutEffect)((() => {
        pJ.g.setInFlight(rJ, HI)
      }), [HI]), (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(iJ.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, ZI.jsxs)("div", {
            ref: gI,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ZI.jsx)("span", {
              ref: wI,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ZI.jsx)(LI.e, {
                itemName: mJ,
                amount: 0
              })
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, IJ.e)(Math.max(0, JI - HI))
            })]
          })
        }), (0, AI.createPortal)(mI.map((II => (0, ZI.jsx)(kJ, {
          coin: II,
          target: wI,
          onLanded: eI
        }, II.id))), document.body)]
      })
    }

    function kJ(II) {
      let {
        coin: JI,
        target: iI,
        onLanded: pI
      } = II;
      const mI = (0, rI.useRef)(null),
        [EI] = (0, rI.useState)((() => pJ.g.getLanding(rJ))),
        [gI, wI] = (0, rI.useState)(null !== EI);
      return (0, rI.useEffect)((() => {
        const II = (null !== EI && void 0 !== EI ? EI : iI.current).getBoundingClientRect(),
          {
            burst: rI
          } = JI,
          gI = window.innerWidth / 2,
          MI = window.innerHeight / 2,
          uI = II.left + II.width / 2,
          xI = II.top + II.height / 2,
          kI = mI.current.animate([{
            transform: `translate(${gI}px, ${MI}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${gI+.7*rI.x}px, ${MI+.7*rI.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${gI+rI.x}px, ${MI+rI.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${gI+rI.x}px, ${MI+rI.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${uI}px, ${xI}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: JI.delayMs,
            fill: "both"
          });
        let eI = kI;
        eI.onfinish = () => {
          pI(JI, EI)
        };
        const PI = pJ.g.subscribe((() => {
          var II;
          if (null === EI || eI !== kI || pJ.g.hasLanding(rJ, EI)) return;
          const rI = iI.current.getBoundingClientRect();
          kI.commitStyles(), eI = mI.current.animate([{
            transform: `translate(${rI.left+rI.width/2}px, ${rI.top+rI.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + JI.delayMs - Number(null !== (II = kI.currentTime) && void 0 !== II ? II : 0)),
            easing: "ease-in",
            fill: "both"
          }), eI.onfinish = () => {
            pI(JI, null)
          }, kI.onfinish = null, kI.cancel(), wI(!1)
        }));
        return () => {
          PI(), eI.onfinish = null, eI.cancel()
        }
      }), [JI, iI, EI, pI]), (0, ZI.jsx)("div", {
        ref: mI,
        className: PI()("GreenvilleGoldCoin", {
          IntoMenu: gI
        }),
        children: (0, ZI.jsx)(LI.e, {
          itemName: mJ,
          amount: 0
        })
      })
    }
    var eJ = iI(47009);
    class PJ {
      constructor(II) {
        this.onTimedOut = II, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eJ.b;
        this.timer ??= setTimeout(this.onTimeout, II)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class DJ {
      constructor(II, JI) {
        this.send = II, this.onAnswersTimedOut = JI, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const II = performance.now();
          for (; this.unanswered.length > 0 && II - this.unanswered[0].sentAtMs >= eJ.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new PJ(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((II => {
          let {
            request: JI
          } = II;
          return JI
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(II) {
        const JI = this.nextId++;
        this.unanswered.push({
          request: II,
          id: JI,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(II, JI)
      }
      takeAnswer(II) {
        const JI = this.unanswered.findIndex((JI => JI.id === II));
        if (-1 === JI) return null;
        const {
          request: iI
        } = this.unanswered[JI];
        return this.unanswered.splice(0, JI + 1), this.waitForOldest(), iI
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + eJ.b - performance.now()))
      }
    }
    class LJ {
      constructor(II, JI, iI) {
        this.confirmed = II, this.send = JI, this.onAnswersTimedOut = iI, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new PJ(this.onAnswerTimeout)
      }
      confirm(II) {
        this.confirmed = II
      }
      getLastPending() {
        var II, JI;
        return null !== (II = this.held) && void 0 !== II ? II : null === (JI = this.sent) || void 0 === JI ? void 0 : JI.Le
      }
      getLatest() {
        var II;
        return null !== (II = this.getLastPending()) && void 0 !== II ? II : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(II) {
        void 0 === this.sent ? this.sendPick(II) : this.held = II
      }
      takeAnswer(II, JI) {
        var iI;
        this.confirmed = JI, II === (null === (iI = this.sent) || void 0 === iI ? void 0 : iI.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(II) {
        this.sent = {
          Le: II,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(II, this.sent.id)
      }
      sendHeld() {
        const II = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== II && II !== this.confirmed && (this.sendPick(II), !0)
      }
    }
    class XJ {
      constructor(II, JI, iI) {
        this.closed = II, this.Mx = JI, this.menu = iI, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = II
      }
      getView() {
        return this.view
      }
      show(II) {
        this.set(II), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(II) {
        this.view = II, this.Mx(II)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const HJ = "greenvilleDepotView",
      qJ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class hJ extends XJ {
      constructor(II, JI, iI) {
        super(qJ, II, JI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.Le = II => {
          const JI = this.getView();
          II !== JI.picked && (this.picks.push(II), this.set({
            ...JI,
            picked: II,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            picked: this.picks.getLatest()
          })
        }, this.picks = new LJ(0, iI, this.onAnswersTimedOut)
      }
      jx(II) {
        if ("openDepot" === II[0]) {
          const JI = II[4];
          null !== JI && this.picks.takeAnswer(JI, II[2]);
          const iI = this.getView();
          if (null !== JI && !iI.open) return;
          this.picks.confirm(II[2]);
          const pI = this.picks.getLatest(),
            rI = !iI.open;
          this.show({
            open: !0,
            explosives: II[1],
            picked: pI,
            selected: rI ? pI : iI.selected,
            level: II[3],
            line: rI ? "demolitionDepotIntro" : iI.line
          })
        } else "closeDepot" !== II[0] && "hide" !== II[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ZJ = iI(1908),
      KJ = iI(2008),
      yJ = iI(39084),
      cJ = iI(6334),
      nJ = iI(2640),
      CJ = iI(7080);

    function FJ(II) {
      var JI;
      let {
        item: iI,
        className: pI
      } = II;
      return (0, ZI.jsx)(nJ.c, {
        className: pI,
        text: null !== (JI = (0, yJ.displayNameOf)((0, cJ.e)(iI))) && void 0 !== JI ? JI : iI
      })
    }

    function NJ(II) {
      let {
        item: JI
      } = II;
      return (0, ZI.jsx)(LI.e, {
        itemName: JI,
        amount: 0
      })
    }

    function AJ(II) {
      let {
        open: JI,
        onDismiss: iI,
        title: pI,
        className: rI,
        headerExtra: mI,
        tabs: EI,
        status: gI,
        children: wI
      } = II;
      const MI = `${rI}Title`;
      return (0, ZI.jsx)(CJ.c, {
        show: JI,
        close: iI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ZI.jsxs)("section", {
          className: PI()("GreenvilleBoard", rI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": MI,
          children: [(0, ZI.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ZI.jsx)("h2", {
              id: MI,
              className: "VisuallyHidden",
              children: pI
            }), mI, (0, ZI.jsx)(KJ.l, {
              onClick: iI
            })]
          }), EI, (0, ZI.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: wI
          }), gI && (0, ZI.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: gI.speaker
            }), gI.line]
          })]
        })
      })
    }

    function VJ(II) {
      let {
        tabs: JI,
        selected: iI,
        onSelect: pI
      } = II;
      return (0, ZI.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: JI.map((II => {
          const JI = II.id === iI;
          return (0, ZI.jsxs)("button", {
            type: "button",
            className: PI()("GreenvilleBoardTab", {
              Selected: JI
            }),
            "aria-pressed": JI,
            "data-pad-tab": !0,
            "data-pad-selected": JI ? "true" : void 0,
            onClick: () => {
              pI(II.id)
            },
            children: [II.label, II.badge]
          }, II.id)
        }))
      })
    }

    function bJ(II) {
      let {
        className: JI,
        roomy: iI = !1,
        children: pI
      } = II;
      return (0, ZI.jsx)("div", {
        className: PI()("GreenvilleBoardTiles", JI, {
          Roomy: iI
        }),
        style: iI ? {
          "--tile-columns": (mI = rI.Children.count(pI), mI <= 3 ? mI : Math.min(4, Math.ceil(mI / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: pI
      });
      var mI
    }

    function WJ(II) {
      let {
        icon: JI,
        name: iI,
        selected: pI,
        locked: rI = !1,
        className: mI,
        onSelect: EI,
        children: gI
      } = II;
      return (0, ZI.jsxs)("button", {
        type: "button",
        className: PI()("GreenvilleBoardTile", mI, {
          Selected: pI,
          Locked: rI
        }),
        "aria-pressed": pI,
        "data-pad-default-focus": pI || void 0,
        onClick: EI,
        children: [(0, ZI.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: JI
        }), (0, ZI.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: iI
        }), gI]
      })
    }

    function GJ(II) {
      let {
        icon: JI,
        name: iI,
        badges: pI,
        children: rI
      } = II;
      return (0, ZI.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ZI.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ZI.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: JI
            })
          }), (0, ZI.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ZI.jsx)("h3", {
              children: iI
            }), pI && (0, ZI.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: pI
            })]
          })]
        }), rI]
      })
    }

    function jJ(II) {
      let {
        level: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ZI.jsx)(ZJ.d, {
          name: "lock"
        }), iI("greenvilleGame:boardLevelBadge", {
          level: JI
        })]
      })
    }

    function oJ() {
      const {
        t: II
      } = (0, WI.D)();
      return (0, ZI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:demolitionDepotPicked")
      })
    }

    function fJ(II) {
      let {
        line: JI,
        picked: iI,
        level: pI
      } = II;
      const rI = JI[3];
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [iI && (0, ZI.jsx)(oJ, {}), rI > pI && (0, ZI.jsx)(jJ, {
          level: rI
        })]
      })
    }

    function sJ(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = JI.selected, mI = JI.explosives[rI], [EI, gI, wI, MI, uI] = mI, xI = rI === JI.picked, kI = MI > JI.level;
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(NJ, {
          item: EI
        }),
        name: pI(`greenvilleGame:${gI}`),
        badges: kI && (0, ZI.jsx)(jJ, {
          level: MI
        }),
        children: [(0, ZI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pI(`greenvilleGame:${wI}`)
        }), (0, ZI.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: pI("greenvilleGame:demolitionDepotMaxLive", {
            count: uI
          })
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [xI && (0, ZI.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: pI("greenvilleGame:demolitionDepotPicked")
          }), !xI && (0, ZI.jsx)(KJ.g, {
            disabled: kI,
            onClick: () => {
              iI.Le(rI)
            },
            children: pI("greenvilleGame:demolitionDepotLoad")
          }), kI && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pI("greenvilleGame:demolitionDepotLocked", {
              level: MI
            })
          })]
        })]
      })
    }

    function tJ(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, HI.h)(HJ, JI.getView()),
        {
          t: pI
        } = (0, WI.D)();
      return 0 === iI.explosives.length ? null : (0, ZI.jsxs)(AJ, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ZI.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: pI("greenvilleGame:demolitionDepotLevel", {
            level: iI.level
          })
        }),
        status: {
          speaker: pI("greenvilleGame:demolitionGrubnikName"),
          line: pI(`greenvilleGame:${iI.line}`)
        },
        children: [(0, ZI.jsx)(bJ, {
          roomy: !0,
          children: iI.explosives.map(((II, rI) => {
            const [mI, EI, gI, wI, MI] = II;
            return (0, ZI.jsxs)(WJ, {
              icon: (0, ZI.jsx)(NJ, {
                item: mI
              }),
              name: pI(`greenvilleGame:${EI}`),
              selected: rI === iI.selected,
              locked: wI > iI.level,
              className: PI()("GreenvilleDepotCrate", {
                Picked: rI === iI.picked
              }),
              onSelect: () => {
                JI.select(rI)
              },
              children: [(0, ZI.jsx)(fJ, {
                line: II,
                picked: rI === iI.picked,
                level: iI.level
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: pI("greenvilleGame:demolitionDepotMaxLive", {
                  count: MI
                })
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: pI(`greenvilleGame:${gI}`)
              })]
            }, mI)
          }))
        }), (0, ZI.jsx)(sJ, {
          view: iI,
          controller: JI
        })]
      })
    }
    const SJ = "greenvilleGarageView",
      TJ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class dJ extends XJ {
      constructor(II, JI, iI) {
        super(TJ, II, JI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.Le = II => {
          II !== this.picks.getLastPending() && (this.picks.push(II), this.set({
            ...this.getView(),
            out: II,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new LJ(null, iI, this.onAnswersTimedOut)
      }
      jx(II) {
        if ("open" === II[0]) {
          var JI;
          const iI = II[3];
          null !== iI && this.picks.takeAnswer(iI, II[2]);
          const pI = this.getView();
          if (null !== iI && !pI.open) return;
          this.picks.confirm(II[2]);
          const rI = II[1],
            mI = this.picks.getLatest(),
            EI = !pI.open;
          this.show({
            open: !0,
            cars: rI,
            out: mI,
            awaiting: !this.picks.isEmpty(),
            selected: EI ? null !== (JI = null !== mI && void 0 !== mI ? mI : rI[0]) && void 0 !== JI ? JI : null : pI.selected,
            line: EI ? "dealershipGarageIntro" : pI.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function aJ() {
      const {
        t: II
      } = (0, WI.D)();
      return (0, ZI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:dealershipGarageOut")
      })
    }

    function OJ(II) {
      let {
        car: JI,
        out: iI,
        awaiting: pI,
        controller: rI
      } = II;
      const {
        t: mI
      } = (0, WI.D)();
      return (0, ZI.jsx)(GJ, {
        icon: (0, ZI.jsx)(NJ, {
          item: JI
        }),
        name: (0, ZI.jsx)(FJ, {
          item: JI
        }),
        children: (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [iI && (0, ZI.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: mI("greenvilleGame:dealershipGarageOut")
          }), (0, ZI.jsx)(KJ.g, {
            disabled: iI && pI,
            onClick: () => {
              rI.Le(JI)
            },
            children: mI(iI ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function YJ(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, HI.h)(SJ, JI.getView()),
        {
          t: pI
        } = (0, WI.D)(),
        rI = 0 === iI.cars.length;
      return (0, ZI.jsxs)(AJ, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: pI("greenvilleGame:dealershipDelName"),
          line: pI(rI ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${iI.line}`)
        },
        children: [!rI && (0, ZI.jsx)(bJ, {
          roomy: !0,
          children: iI.cars.map((II => {
            const pI = II === iI.out;
            return (0, ZI.jsx)(WJ, {
              icon: (0, ZI.jsx)(NJ, {
                item: II
              }),
              name: (0, ZI.jsx)(FJ, {
                item: II
              }),
              selected: II === iI.selected,
              className: PI()("GreenvilleGarageBay", {
                Out: pI
              }),
              onSelect: () => {
                JI.select(II)
              },
              children: pI && (0, ZI.jsx)(aJ, {})
            }, II)
          }))
        }), null !== iI.selected && (0, ZI.jsx)(OJ, {
          car: iI.selected,
          out: iI.selected === iI.out,
          awaiting: iI.awaiting,
          controller: JI
        })]
      })
    }
    const RJ = {
        kind: "intro"
      },
      QJ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: RJ
      };

    function UJ(II) {
      let [JI, iI, pI, rI, mI, EI] = II;
      return {
        slot: JI,
        titleKey: iI,
        items: pI,
        exp: rI,
        gold: mI,
        Rg: EI,
        ready: pI.every((II => {
          let [, JI, iI] = II;
          return iI >= JI
        }))
      }
    }

    function lJ(II, JI) {
      return "sell" === JI.action ? function(II, JI) {
        const iI = II.sellLines.map((II => {
          const [iI, , pI] = II;
          return null !== JI && JI !== iI ? II : [iI, 0, pI]
        }));
        return {
          ...II,
          sellLines: iI
        }
      }(II, JI.item) : "accept" === JI.action ? function(II, JI) {
        var iI;
        const pI = II.orders[JI];
        return {
          ...II,
          tracked: null !== (iI = II.tracked) && void 0 !== iI ? iI : JI,
          orders: II.orders.map((II => II === pI ? {
            ...II,
            Rg: !0
          } : II)),
          sellLines: II.sellLines.map((II => {
            const [JI, iI, rI] = II, mI = pI.items.find((II => {
              let [iI] = II;
              return iI === JI
            }));
            return void 0 === mI ? II : [JI, Math.max(0, iI - mI[1]), rI]
          }))
        }
      }(II, JI.slot) : "track" === JI.action ? {
        ...II,
        tracked: JI.slot
      } : {
        ...II,
        delivering: [...II.delivering, JI.slot]
      }
    }
    const vJ = "greenvilleLumberMillView",
      zJ = "greenvilleLumberTrackerView";
    class BJ extends XJ {
      constructor(II, JI, iI, pI) {
        super(QJ, II, iI), this.publishTracker = JI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = RJ, this.selectTab = II => {
          this.tab = II, this.set({
            ...this.getView(),
            tab: II
          })
        }, this.selectOrder = II => {
          this.selectedSlot = II, this.set({
            ...this.getView(),
            selectedSlot: II
          })
        }, this.selectWood = II => {
          this.selectedWood = II, this.set({
            ...this.getView(),
            selectedWood: II
          })
        }, this.accept = II => {
          this.findOrder(II).Rg || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          this.getView().tracked !== II && this.findOrder(II).Rg && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const JI = this.findOrder(II);
          JI.Rg && JI.ready && !this.getView().delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = II => {
          this.getView().sellLines.some((JI => {
            let [iI, pI] = JI;
            return pI > 0 && (null === II || II === iI)
          })) && this.queue({
            action: "sell",
            item: II
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new DJ(((II, JI) => {
          pI(function(II, JI) {
            return "sell" === II.action ? {
              lumberAction: "sell",
              lumberSellItem: II.item,
              greenvilleLumberRequestId: JI
            } : {
              lumberAction: II.action,
              lumberSlot: II.slot,
              greenvilleLumberRequestId: JI
            }
          }(II, JI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      jx(II) {
        if ("open" === II[0]) {
          const iI = II[5],
            pI = null === iI ? null : this.commands.takeAnswer(iI),
            rI = !this.getView().open;
          if (null !== iI && rI) return;
          if (rI) this.onReopened(II);
          else if (null !== pI) {
            var JI;
            this.line = null !== (JI = function(II, JI, iI) {
              if ("deliver" === II.action) {
                const [, pI] = JI[1][II.slot];
                return iI[1][II.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: pI
                }
              }
              if ("sell" !== II.action) return null;
              let pI = 0;
              return JI[3].forEach(((JI, rI) => {
                let [mI, EI] = JI;
                null !== II.item && II.item !== mI || (pI += Math.max(0, EI - iI[3][rI][1]))
              })), pI > 0 ? {
                kind: "bought",
                count: pI
              } : null
            }(pI, this.board, II)) && void 0 !== JI ? JI : this.line
          }
          this.board = II, this.show(this.getBoardView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : UJ(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(II) {
        return this.getView().orders.find((JI => JI.slot === II))
      }
      onReopened(II) {
        let [, JI, , iI] = II;
        const pI = JI.map(UJ).find((II => II.Rg && II.ready)),
          rI = iI.findIndex((II => {
            let [, JI] = II;
            return JI > 0
          }));
        void 0 === pI && -1 !== rI || (this.tab = "orders"), void 0 !== pI && (this.selectedSlot = pI.slot), -1 === rI || this.selectedWood < iI.length && iI[this.selectedWood][1] > 0 || (this.selectedWood = rI), this.line = RJ
      }
      getBoardView() {
        const [, II, JI, iI, pI] = this.board;
        let rI = {
          open: !0,
          orders: II.map(UJ),
          tracked: JI,
          sellLines: iI,
          level: pI,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const mI of this.commands.getPending()) rI = lJ(rI, mI);
        return rI
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var Ii = iI(1868),
      Ji = iI(2734);

    function ii(II) {
      let {
        amount: JI,
        fullAmount: iI = JI,
        item: pI = mJ,
        held: rI,
        inTile: mI = !1,
        iconRef: EI
      } = II;
      return (0, ZI.jsx)(Ii.g, {
        delayShow: 200,
        hoverOnly: mI,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ZI.jsx)(ri, {
          item: pI,
          amount: JI,
          held: rI
        }),
        children: (0, ZI.jsxs)("span", {
          className: PI()("GreenvilleBoardChip", {
            Short: void 0 !== rI && rI < JI
          }),
          children: [(0, ZI.jsx)("span", {
            ref: EI,
            className: "GreenvilleBoardChipIcon",
            children: (0, ZI.jsx)(NJ, {
              item: pI
            })
          }), iI > JI && (0, ZI.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: iI.toLocaleString()
          }), JI.toLocaleString()]
        })
      })
    }

    function ri(II) {
      let {
        item: JI,
        amount: iI,
        held: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), mI = (0, Ji.l)("itemInfo", (II => II[JI]));
      return (0, ZI.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ZI.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ZI.jsx)(NJ, {
              item: JI
            })
          }), (0, ZI.jsx)(FJ, {
            item: JI,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === mI || void 0 === mI ? void 0 : mI.description) && (0, ZI.jsx)(nJ.c, {
          text: mI.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== pI && (0, ZI.jsxs)("div", {
          className: PI()("GreenvilleChipTooltipHeld", {
            Short: pI < iI
          }),
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: rI("greenvilleGame:boardYouHave")
          }), (0, ZI.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: pI.toLocaleString()
            }), ` / ${iI.toLocaleString()}`]
          }), (0, ZI.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ZI.jsx)("span", {
              style: {
                width: (iI > 0 ? 100 * Math.min(1, pI / iI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function mi(II) {
      let {
        children: JI
      } = II;
      const iI = (0, rI.useRef)(null);
      (0, pJ.k)(rJ, iI);
      const pI = (0, pJ.o)(rJ, EJ());
      return (0, ZI.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [JI, (0, ZI.jsx)(ii, {
          amount: pI,
          iconRef: iI
        })]
      })
    }

    function Ei(II, JI, iI) {
      const pI = (0, rI.useRef)({
          slot: II,
          Rg: JI
        }),
        mI = (0, rI.useRef)(-1 / 0);
      return (0, rI.useLayoutEffect)((() => {
        pI.current.slot === II && pI.current.Rg && !JI && (mI.current = performance.now()), pI.current = {
          slot: II,
          Rg: JI
        }
      }), [II, JI]), () => {
        performance.now() - mI.current >= 500 && iI(II)
      }
    }
    const gi = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function wi(II, JI) {
      return II.Rg ? II.ready ? "Ready" : II.slot === JI ? "Tracking" : "Accepted" : "New"
    }

    function Mi(II) {
      let {
        state: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsx)("span", {
        className: PI()("GreenvilleBoardBadge GreenvilleLumberState", JI, {
          Muted: "Accepted" === JI
        }),
        children: iI(`greenvilleGame:${gi[JI]}`)
      })
    }

    function ui(II) {
      let {
        order: JI
      } = II;
      return (0, ZI.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: JI.items.map((II => {
          let [JI, iI, pI] = II;
          const rI = pI >= iI;
          return (0, ZI.jsxs)("span", {
            className: PI()("GreenvilleLumberNeed", {
              Met: rI
            }),
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ZI.jsx)(NJ, {
                item: JI
              })
            }), (0, ZI.jsx)(FJ, {
              item: JI,
              className: "GreenvilleLumberNeedName"
            }), (0, ZI.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(pI, iI).toLocaleString(), "/", iI.toLocaleString()]
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: rI && "\u2713"
            })]
          }, JI)
        }))
      })
    }

    function xi(II) {
      let {
        order: JI,
        inTile: iI = !1
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ZI.jsx)(ii, {
          amount: JI.gold,
          inTile: iI
        }), (0, ZI.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: pI("greenvilleGame:boardExpGain", {
            exp: JI.exp
          })
        })]
      })
    }

    function ki(II) {
      let {
        view: JI,
        order: iI,
        controller: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), {
        slot: mI,
        items: EI,
        Rg: gI,
        ready: wI
      } = iI, MI = Ei(mI, gI, pI.accept), uI = EI.reduce(((II, JI) => {
        let [, iI, pI] = JI;
        return II + Math.max(0, iI - pI)
      }), 0);
      return (0, ZI.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!gI && (0, ZI.jsx)(KJ.g, {
          onClick: MI,
          children: rI("greenvilleGame:lumberBoardAccept")
        }), gI && (0, ZI.jsx)(KJ.p, {
          disabled: !wI,
          loading: JI.delivering.includes(mI),
          onClick: () => {
            pI.deliver(mI)
          },
          children: rI("greenvilleGame:lumberBoardDeliver")
        }), gI && !wI && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: rI("greenvilleGame:lumberBoardDeliverMissing", {
            count: uI
          })
        }), gI && mI !== JI.tracked && (0, ZI.jsx)(KJ.V, {
          onClick: () => {
            pI.track(mI)
          },
          children: rI("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function ei(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = JI.orders[JI.selectedSlot], mI = wi(rI, JI.tracked), EI = rI.Rg && rI.slot === JI.tracked;
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(NJ, {
          item: rI.items[0][0]
        }),
        name: pI(`greenvilleGame:${rI.titleKey}`),
        badges: (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)(Mi, {
            state: mI
          }), EI && "Ready" === mI && (0, ZI.jsx)(Mi, {
            state: "Tracking"
          })]
        }),
        children: [(0, ZI.jsx)(ui, {
          order: rI
        }), (0, ZI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:lumberBoardReward")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(xi, {
                order: rI
              })
            })]
          })
        }), (0, ZI.jsx)(ki, {
          view: JI,
          order: rI,
          controller: iI
        })]
      })
    }

    function Pi(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(bJ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: JI.orders.map((II => {
            const rI = wi(II, JI.tracked);
            return (0, ZI.jsxs)(WJ, {
              icon: (0, ZI.jsx)(NJ, {
                item: II.items[0][0]
              }),
              name: pI(`greenvilleGame:${II.titleKey}`),
              selected: II.slot === JI.selectedSlot,
              className: PI()("GreenvilleLumberTicket", rI),
              onSelect: () => {
                iI.selectOrder(II.slot)
              },
              children: [(0, ZI.jsx)(Mi, {
                state: rI
              }), (0, ZI.jsx)(ui, {
                order: II
              }), (0, ZI.jsx)(xi, {
                order: II,
                inTile: !0
              })]
            }, II.slot)
          }))
        }), (0, ZI.jsx)(ei, {
          view: JI,
          controller: iI
        })]
      })
    }

    function Di(II) {
      let {
        item: JI
      } = II;
      return (0, ZI.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ZI.jsx)(NJ, {
          item: JI
        })
      })
    }

    function Li(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), [rI, mI, EI] = JI.sellLines[JI.selectedWood], gI = function(II, JI) {
        let iI = 0,
          pI = 0;
        for (const rI of II.orders)
          if (rI.Rg)
            for (const [II, mI, EI] of rI.items) II === JI && (iI += mI, pI = EI);
        return Math.min(iI, pI)
      }(JI, rI), wI = JI.sellLines.some((II => {
        let [, JI] = II;
        return JI > 0
      }));
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(Di, {
          item: rI
        }),
        name: (0, ZI.jsx)(FJ, {
          item: rI
        }),
        badges: mI > 0 && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pI("greenvilleGame:lumberBoardSellHeld", {
            count: mI
          })
        }),
        children: [(0, ZI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:boardYouHave")
            }), (0, ZI.jsx)("dd", {
              children: (gI + mI).toLocaleString()
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:lumberBoardSellKept")
            }), (0, ZI.jsx)("dd", {
              children: gI.toLocaleString()
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:lumberBoardSellSpare")
            }), (0, ZI.jsx)("dd", {
              className: PI()("GreenvilleLumberSpare", {
                None: 0 === mI
              }),
              children: mI.toLocaleString()
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:lumberBoardSellEach")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(ii, {
                amount: EI
              })
            })]
          })]
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ZI.jsxs)(KJ.p, {
            disabled: 0 === mI,
            onClick: () => {
              iI.sell(rI)
            },
            children: [mI > 0 && pI("greenvilleGame:lumberBoardSell", {
              count: mI
            }), 0 === mI && pI(gI > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ZI.jsx)(KJ.g, {
            disabled: !wI,
            onClick: () => {
              iI.sell(null)
            },
            children: pI("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Xi(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(bJ, {
          className: "GreenvilleLumberWoodPile",
          children: JI.sellLines.map(((II, rI) => {
            let [mI, EI, gI] = II;
            return (0, ZI.jsxs)(WJ, {
              icon: (0, ZI.jsx)(Di, {
                item: mI
              }),
              name: (0, ZI.jsx)(FJ, {
                item: mI
              }),
              selected: rI === JI.selectedWood,
              className: PI()("GreenvilleLumberWood", {
                Spare: EI > 0
              }),
              onSelect: () => {
                iI.selectWood(rI)
              },
              children: [EI > 0 && (0, ZI.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: pI("greenvilleGame:lumberBoardSellHeld", {
                  count: EI
                })
              }), (0, ZI.jsx)(ii, {
                amount: gI,
                inTile: !0
              })]
            }, mI)
          }))
        }), (0, ZI.jsx)(Li, {
          view: JI,
          controller: iI
        })]
      })
    }

    function Hi(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, HI.h)(vJ, JI.getView()),
        {
          t: pI
        } = (0, WI.D)(),
        rI = function(II) {
          const {
            t: JI
          } = (0, WI.D)();
          return "delivered" === II.kind ? JI("greenvilleGame:lumberTimbertoothThanks", {
            order: JI(`greenvilleGame:${II.titleKey}`)
          }) : "bought" === II.kind ? JI("greenvilleGame:lumberTimbertoothBought", {
            count: II.count
          }) : JI("greenvilleGame:lumberBoardIntro")
        }(iI.line);
      if (0 === iI.orders.length) return null;
      const mI = iI.orders.filter((II => II.Rg && II.ready)).length,
        EI = iI.sellLines.reduce(((II, JI) => {
          let [, iI] = JI;
          return II + iI
        }), 0);
      return (0, ZI.jsxs)(AJ, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ZI.jsx)(mi, {
          children: (0, ZI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pI("greenvilleGame:lumberBoardLevel", {
              level: iI.level
            })
          })
        }),
        tabs: (0, ZI.jsx)(VJ, {
          tabs: [{
            id: "orders",
            label: pI("greenvilleGame:lumberBoardOrders"),
            badge: mI > 0 && (0, ZI.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: pI("greenvilleGame:lumberBoardReadyCount", {
                count: mI
              })
            })
          }, {
            id: "sell",
            label: pI("greenvilleGame:lumberBoardSellHeading"),
            badge: EI > 0 && (0, ZI.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: pI("greenvilleGame:lumberBoardSellHeld", {
                count: EI
              })
            })
          }],
          selected: iI.tab,
          onSelect: JI.selectTab
        }),
        status: {
          speaker: pI("greenvilleGame:lumberTimbertoothName"),
          line: rI
        },
        children: ["orders" === iI.tab && (0, ZI.jsx)(Pi, {
          view: iI,
          controller: JI
        }), "sell" === iI.tab && (0, ZI.jsx)(Xi, {
          view: iI,
          controller: JI
        })]
      })
    }

    function qi(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(zJ, null);
      const {
        t: iI
      } = (0, WI.D)(), pI = JI.getTracker();
      return null === pI ? null : (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iI(`greenvilleGame:${pI.titleKey}`)
        }), (0, ZI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pI.items.map((II => {
            let [JI, iI, pI] = II;
            return (0, ZI.jsxs)("li", {
              className: PI()("GreenvilleTrackerRow", {
                Done: pI >= iI
              }),
              children: [(0, ZI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZI.jsx)(LI.e, {
                  itemName: JI,
                  amount: 0
                })
              }), (0, ZI.jsx)(FJ, {
                item: JI,
                className: "GreenvilleTrackerLabel"
              }), (0, ZI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(pI, iI), "/", iI]
              })]
            }, JI)
          }))
        }), pI.ready && (0, ZI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iI("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const Zi = "greenvilleOreBuyerView",
      Ki = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class yi extends XJ {
      constructor(II, JI, iI) {
        super(Ki, II, JI), this.sales = void 0, this.serverLines = [], this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.sell = II => {
          this.getView().lines.some((JI => {
            let [iI, , , pI] = JI;
            return pI > 0 && (null === II || II === iI)
          })) && (this.sales.push(II), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            lines: this.getLines()
          })
        }, this.sales = new DJ(iI, this.onAnswersTimedOut)
      }
      jx(II) {
        if ("close" !== II[0]) {
          const [, JI, iI] = II, pI = "open" === II[0] ? II[3] : null;
          null !== pI && this.sales.takeAnswer(pI);
          const rI = this.getView();
          if ((null !== pI || "refresh" === II[0]) && !rI.open) return;
          this.serverLines = JI;
          const mI = JI.findIndex((II => II[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: rI.open ? rI.selected : Math.max(0, mI),
            level: iI
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const II = this.sales.getPending();
        return this.serverLines.map((JI => {
          const [iI, pI, rI, , mI] = JI;
          return II.some((II => null === II || II === iI)) ? [iI, pI, rI, 0, mI] : JI
        }))
      }
    }

    function ci(II) {
      let {
        line: JI,
        level: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), [, , rI, mI, EI] = JI;
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [mI > 0 && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pI("greenvilleGame:oreBuyerHeld", {
            count: mI
          })
        }), rI > iI && (0, ZI.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ZI.jsx)(ZJ.d, {
            name: "lock"
          }), pI("greenvilleGame:boardLevelBadge", {
            level: rI
          })]
        }), rI <= iI && EI && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: pI("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function ni(II) {
      let {
        line: JI
      } = II;
      return (0, ZI.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ZI.jsx)(NJ, {
          item: JI[0]
        })
      })
    }

    function Ci(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = JI.lines[JI.selected], [mI, EI, gI, wI, MI] = rI, uI = gI > JI.level, xI = JI.lines.some((II => II[3] > 0));
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(ni, {
          line: rI
        }),
        name: (0, ZI.jsx)(FJ, {
          item: mI
        }),
        badges: (0, ZI.jsx)(ci, {
          line: rI,
          level: JI.level
        }),
        children: [(0, ZI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:boardYouHave")
            }), (0, ZI.jsx)("dd", {
              className: PI()("GreenvilleOreHeld", {
                None: 0 === wI
              }),
              children: wI.toLocaleString()
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:oreBuyerPriceEach")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(ii, {
                amount: EI
              })
            })]
          })]
        }), MI && (0, ZI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pI("greenvilleGame:oreBuyerLegendary")
        }), uI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: pI("greenvilleGame:oreBuyerLocked", {
              level: gI
            })
          }), (0, ZI.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: pI("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ZI.jsxs)(KJ.p, {
            disabled: 0 === wI,
            onClick: () => {
              iI.sell(mI)
            },
            children: [wI > 0 && pI("greenvilleGame:oreBuyerSell", {
              count: wI
            }), 0 === wI && pI("greenvilleGame:oreBuyerSellNone")]
          }), (0, ZI.jsx)(KJ.g, {
            disabled: !xI,
            onClick: () => {
              iI.sell(null)
            },
            children: pI("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Fi(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, HI.h)(Zi, JI.getView()),
        {
          t: pI
        } = (0, WI.D)();
      return 0 === iI.lines.length ? null : (0, ZI.jsxs)(AJ, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ZI.jsx)(mi, {
          children: (0, ZI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pI("greenvilleGame:oreBuyerLevel", {
              level: iI.level
            })
          })
        }),
        status: {
          speaker: pI("greenvilleGame:oreBuyerName"),
          line: pI("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ZI.jsx)(bJ, {
          roomy: !0,
          children: iI.lines.map(((II, pI) => {
            const [rI, mI, EI, gI, wI] = II;
            return (0, ZI.jsxs)(WJ, {
              icon: (0, ZI.jsx)(ni, {
                line: II
              }),
              name: (0, ZI.jsx)(FJ, {
                item: rI
              }),
              selected: pI === iI.selected,
              locked: EI > iI.level && 0 === gI,
              className: PI()("GreenvilleOreTile", {
                Legendary: wI
              }),
              onSelect: () => {
                JI.select(pI)
              },
              children: [(0, ZI.jsx)(ci, {
                line: II,
                level: iI.level
              }), (0, ZI.jsx)(ii, {
                amount: mI,
                inTile: !0
              })]
            }, rI)
          }))
        }), (0, ZI.jsx)(Ci, {
          view: iI,
          controller: JI
        })]
      })
    }
    const Ni = {
      kind: "greet"
    };

    function Ai(II) {
      return II.every((II => {
        let [, , JI, iI] = II;
        return iI >= JI
      }))
    }

    function Vi(II) {
      let [JI, iI, pI, rI, mI, EI] = II;
      return {
        slot: JI,
        nameKey: iI,
        needs: pI,
        exp: rI,
        gold: mI,
        Rg: EI,
        ready: Ai(pI)
      }
    }

    function bi(II, JI) {
      let [, , iI, pI] = II;
      return JI ? iI : iI - pI
    }

    function Wi(II, JI) {
      let [iI, pI] = II;
      return iI === JI.item && null !== pI === JI.golden
    }

    function Gi(II, JI) {
      return (JI.golden ? II.goldenLines : II.sellLines).find((II => Wi(II, JI)))
    }

    function ji(II, JI) {
      return "sell" === JI.action ? si(function(II, JI, iI) {
        const pI = II => {
          if (null !== JI && !Wi(II, JI)) return II;
          const [pI, rI, mI, EI, gI] = II;
          return [pI, rI, mI - bi(II, iI), iI ? 0 : EI, gI]
        };
        return {
          ...II,
          sellLines: II.sellLines.map(pI),
          goldenLines: oi(II.goldenLines.map(pI))
        }
      }(II, JI.kind, JI.all)) : "accept" === JI.action ? function(II, JI) {
        var iI;
        const {
          needs: pI
        } = II.orders[JI], rI = II => {
          const [JI, iI, rI, mI, EI] = II, gI = fi(pI, II);
          return gI ? [JI, iI, rI, Math.min(rI, mI + gI[2]), EI] : II
        };
        return {
          ...II,
          tracked: null !== (iI = II.tracked) && void 0 !== iI ? iI : JI,
          orders: II.orders.map((II => II.slot === JI ? {
            ...II,
            Rg: !0
          } : II)),
          sellLines: II.sellLines.map(rI),
          goldenLines: II.goldenLines.map(rI)
        }
      }(II, JI.slot) : "track" === JI.action ? {
        ...II,
        tracked: JI.slot
      } : si(function(II, JI) {
        const {
          needs: iI
        } = II.orders[JI], pI = II => {
          const [JI, pI, rI, mI, EI] = II, gI = fi(iI, II);
          return gI ? [JI, pI, rI - gI[2], mI - gI[2], EI] : II
        };
        return {
          ...II,
          sellLines: II.sellLines.map(pI),
          goldenLines: oi(II.goldenLines.map(pI)),
          delivering: [...II.delivering, JI]
        }
      }(II, JI.slot))
    }

    function oi(II) {
      return II.filter((II => {
        let [, , JI] = II;
        return JI > 0
      }))
    }

    function fi(II, JI) {
      let [iI, pI] = JI;
      return II.find((II => {
        let [JI, rI] = II;
        return JI === iI && rI === pI
      }))
    }

    function si(II) {
      const JI = (JI, iI) => {
          const pI = (null === iI ? II.sellLines : II.goldenLines).find((II => {
            let [iI] = II;
            return iI === JI
          }));
          return pI ? pI[2] : 0
        },
        iI = II.orders.map((iI => {
          if (II.delivering.includes(iI.slot)) return iI;
          const pI = iI.needs.map((II => {
            let [iI, pI, rI] = II;
            return [iI, pI, rI, JI(iI, pI)]
          }));
          return {
            ...iI,
            needs: pI,
            ready: Ai(pI)
          }
        }));
      return {
        ...II,
        orders: iI
      }
    }

    function ti(II) {
      let [, , , JI, iI] = II;
      return [...JI, ...iI].reduce(((II, JI) => {
        let [, , iI] = JI;
        return II + iI
      }), 0)
    }
    const Si = "greenvilleFarmBoardView",
      Ti = "greenvilleFarmTrackerView",
      di = {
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
        line: Ni
      };
    class ai extends XJ {
      constructor(II, JI, iI, pI) {
        super(di, II, iI), this.publishTracker = JI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Ni, this.selectTab = II => {
          this.tab = II, this.set(this.getBoardView())
        }, this.selectOrder = II => {
          this.selectedOrder = II, this.set(this.getBoardView())
        }, this.selectProduce = II => {
          this.selectedProduce = II, this.set(this.getBoardView())
        }, this.accept = II => {
          this.getView().orders[II].Rg || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          const JI = this.getView();
          JI.tracked !== II && JI.orders[II].Rg && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const JI = this.getView(),
            iI = JI.orders[II];
          iI.Rg && iI.ready && !JI.delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = (II, JI) => {
          this.queueSale({
            item: II,
            golden: JI
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new DJ(((II, JI) => {
          pI(function(II, JI) {
            return "sell" !== II.action ? {
              farmAction: II.action,
              farmSlot: II.slot,
              greenvilleFarmRequestId: JI
            } : II.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: JI
            } : null === II.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: JI
            } : {
              farmAction: II.kind.golden ? "sellGolden" : "sell",
              farmSellItem: II.kind.item,
              greenvilleFarmRequestId: JI
            }
          }(II, JI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      jx(II) {
        if ("open" === II[0]) {
          const iI = II[7],
            pI = null === iI ? null : this.commands.takeAnswer(iI),
            rI = !this.getView().open;
          if (null !== iI && rI) return;
          const mI = this.board;
          if (this.board = II, rI) this.onReopened();
          else if (null !== pI) {
            var JI;
            this.line = null !== (JI = function(II, JI, iI) {
              const pI = iI[6] - JI[6];
              if (pI <= 0) return null;
              if ("deliver" === II.action) return {
                kind: "delivered",
                nameKey: JI[1][II.slot][1],
                gold: pI
              };
              const rI = ti(JI) - ti(iI);
              return "sell" === II.action && rI > 0 ? {
                kind: "sold",
                count: rI,
                gold: pI
              } : null
            }(pI, mI, II)) && void 0 !== JI ? JI : this.line
          }
          this.show(this.settleView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : Vi(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Ni;
        const II = this.toView(this.board).orders.find((II => II.Rg && II.ready));
        II && (this.tab = "orders", this.selectedOrder = II.slot)
      }
      queueSale(II, JI) {
        const {
          sellLines: iI,
          goldenLines: pI
        } = this.getView();
        [...iI, ...pI].some((iI => bi(iI, JI) > 0 && (null === II || Wi(iI, II)))) && this.queue({
          action: "sell",
          kind: II,
          all: JI
        })
      }
      toView(II) {
        let [, JI, iI, pI, rI, mI] = II;
        return {
          open: !0,
          orders: JI.map(Vi),
          tracked: iI,
          sellLines: pI,
          goldenLines: rI,
          level: mI,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let II = this.toView(this.board);
        for (const JI of this.commands.getPending()) II = ji(II, JI);
        return {
          ...II,
          selectedProduce: this.pickProduce(II)
        }
      }
      settleView() {
        const II = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = II.selectedProduce), II
      }
      pickProduce(II) {
        var JI, iI;
        const pI = this.selectedProduce;
        if (pI && Gi(II, pI)) return pI;
        if (pI) return {
          item: pI.item,
          golden: !1
        };
        const [rI, mI] = null !== (JI = null !== (iI = II.goldenLines[0]) && void 0 !== iI ? iI : II.sellLines.find((II => {
          let [, , JI] = II;
          return JI > 0
        }))) && void 0 !== JI ? JI : II.sellLines[0];
        return {
          item: rI,
          golden: null !== mI
        }
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var Oi = iI(2028);

    function Yi() {
      const II = (0, rI.useRef)(null);
      return (0, Oi.d)(II), (0, ZI.jsx)("span", {
        ref: II,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Ri(II) {
      let {
        item: JI,
        golden: iI
      } = II;
      return (0, ZI.jsx)("span", {
        className: PI()("GreenvilleFarmProduce", {
          Golden: iI
        }),
        children: (0, ZI.jsx)(NJ, {
          item: JI
        })
      })
    }

    function Qi(II) {
      let {
        item: JI,
        goldenNameKey: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return null !== iI ? (0, ZI.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: pI(iI)
      }) : (0, ZI.jsx)(FJ, {
        item: JI
      })
    }
    const Ui = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function li(II, JI) {
      return II.Rg ? II.ready ? "Ready" : JI ? "Tracking" : "Accepted" : "New"
    }

    function vi(II) {
      return II.needs.some((II => {
        let [, JI] = II;
        return null !== JI
      }))
    }

    function zi(II) {
      let {
        order: JI
      } = II;
      const [iI, pI] = JI.needs[0];
      return (0, ZI.jsx)(Ri, {
        item: iI,
        golden: null !== pI
      })
    }

    function Bi(II) {
      let {
        state: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsx)("span", {
        className: PI()("GreenvilleBoardBadge GreenvilleFarmState", JI),
        children: iI(Ui[JI])
      })
    }

    function Ip(II) {
      let {
        needs: JI
      } = II;
      return (0, ZI.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: JI.map((II => {
          let [JI, iI, pI, rI] = II;
          const mI = rI >= pI;
          return (0, ZI.jsxs)("span", {
            className: PI()("GreenvilleFarmNeed", {
              Met: mI,
              Golden: null !== iI
            }),
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ZI.jsx)(Ri, {
                item: JI,
                golden: null !== iI
              })
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ZI.jsx)(Qi, {
                item: JI,
                goldenNameKey: iI
              })
            }), (0, ZI.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [mI && "\u2713 ", Math.min(rI, pI), "/", pI]
            })]
          }, `${JI}|${iI}`)
        }))
      })
    }

    function Jp(II) {
      let {
        order: JI,
        inTile: iI = !1
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ZI.jsx)(ii, {
          amount: JI.gold,
          inTile: iI
        }), (0, ZI.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: pI("greenvilleGame:boardExpGain", {
            exp: JI.exp
          })
        })]
      })
    }

    function ip(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = JI.orders[JI.selectedOrder], {
        slot: mI,
        nameKey: EI,
        needs: gI,
        Rg: wI,
        ready: MI
      } = rI, uI = mI === JI.tracked, xI = Ei(mI, wI, iI.accept), kI = gI.reduce(((II, JI) => {
        let [, , iI, pI] = JI;
        return II + Math.max(0, iI - pI)
      }), 0);
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(zi, {
          order: rI
        }),
        name: pI(EI),
        badges: (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)(Bi, {
            state: li(rI, uI)
          }), vi(rI) && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: pI("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ZI.jsx)(Ip, {
          needs: gI
        }), (0, ZI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:farmBoardReward")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(Jp, {
                order: rI
              })
            })]
          })
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!wI && (0, ZI.jsx)(KJ.g, {
            onClick: xI,
            children: pI("greenvilleGame:farmOrderAccept")
          }), wI && uI && (0, ZI.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ZI.jsx)(ZJ.d, {
              name: "crosshairs"
            }), pI("greenvilleGame:farmOrderTracking")]
          }), wI && !uI && (0, ZI.jsx)(KJ.V, {
            onClick: () => {
              iI.track(mI)
            },
            children: pI("greenvilleGame:farmOrderTrack")
          }), wI && (0, ZI.jsx)(KJ.p, {
            disabled: !MI,
            loading: JI.delivering.includes(mI),
            onClick: () => {
              iI.deliver(mI)
            },
            children: pI("greenvilleGame:farmOrderDeliver")
          }), wI && !MI && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pI("greenvilleGame:farmBoardMissing", {
              count: kI
            })
          })]
        })]
      })
    }

    function pp(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(bJ, {
          roomy: !0,
          children: JI.orders.map((II => (0, ZI.jsxs)(WJ, {
            icon: (0, ZI.jsx)(zi, {
              order: II
            }),
            name: pI(II.nameKey),
            selected: II.slot === JI.selectedOrder,
            className: PI()("GreenvilleFarmBasket", {
              WantsGolden: vi(II)
            }),
            onSelect: () => {
              iI.selectOrder(II.slot)
            },
            children: [(0, ZI.jsx)(Bi, {
              state: li(II, II.slot === JI.tracked)
            }), (0, ZI.jsx)(Ip, {
              needs: II.needs
            }), (0, ZI.jsx)(Jp, {
              order: II,
              inTile: !0
            })]
          }, II.slot)))
        }), (0, ZI.jsx)(ip, {
          view: JI,
          controller: iI
        })]
      })
    }

    function rp(II) {
      let {
        line: JI,
        selected: iI,
        onSelect: pI
      } = II;
      const [rI, mI, EI, , gI] = JI, wI = null !== mI;
      return (0, ZI.jsxs)(WJ, {
        icon: (0, ZI.jsx)(Ri, {
          item: rI,
          golden: wI
        }),
        name: (0, ZI.jsx)(Qi, {
          item: rI,
          goldenNameKey: mI
        }),
        selected: iI,
        className: PI()("GreenvilleFarmCrate", {
          Golden: wI,
          Empty: 0 === EI
        }),
        onSelect: pI,
        children: [wI && (0, ZI.jsx)(Yi, {}), EI > 0 && (0, ZI.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", EI]
        }), (0, ZI.jsx)(ii, {
          amount: gI,
          inTile: !0
        })]
      })
    }

    function mp(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = [...JI.sellLines, ...JI.goldenLines], mI = rI.some((II => bi(II, !1) > 0)), EI = rI.some((II => bi(II, !0) > 0));
      return (0, ZI.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ZI.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: pI("greenvilleGame:farmBoardPrices")
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ZI.jsx)(KJ.g, {
            disabled: !mI,
            onClick: iI.sellSpare,
            children: pI("greenvilleGame:farmStallSellSurplus")
          }), (0, ZI.jsx)(KJ.Q, {
            disabled: !EI,
            onClick: iI.sellAll,
            children: pI("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Ep(II) {
      let {
        line: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), [rI, mI, EI, gI, wI] = JI, MI = null !== mI, uI = bi(JI, !1);
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(Ri, {
          item: rI,
          golden: MI
        }),
        name: (0, ZI.jsx)(Qi, {
          item: rI,
          goldenNameKey: mI
        }),
        badges: MI && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: pI("greenvilleGame:farmBoardGolden")
        }),
        children: [MI && (0, ZI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pI("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ZI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:boardYouHave")
            }), (0, ZI.jsx)("dd", {
              children: EI
            })]
          }), gI > 0 && (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:farmBoardKept")
            }), (0, ZI.jsx)("dd", {
              children: gI
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:farmBoardSpare")
            }), (0, ZI.jsx)("dd", {
              children: uI
            })]
          }), (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: pI("greenvilleGame:farmBoardPriceEach")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(ii, {
                amount: wI
              })
            })]
          })]
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [uI > 0 && (0, ZI.jsx)(KJ.p, {
            onClick: () => {
              iI.sell(rI, MI)
            },
            children: pI("greenvilleGame:farmBoardSell", {
              count: uI
            })
          }), 0 === EI && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pI("greenvilleGame:farmStallNothing")
          }), EI > 0 && 0 === uI && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pI("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function gp(II) {
      let {
        view: JI,
        produce: iI,
        controller: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), mI = II => {
        const [JI, rI] = II;
        return (0, ZI.jsx)(rp, {
          line: II,
          selected: Wi(II, iI),
          onSelect: () => {
            pI.selectProduce({
              item: JI,
              golden: null !== rI
            })
          }
        }, `${JI}|${null!==rI}`)
      };
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsxs)(bJ, {
          children: [(0, ZI.jsx)(mp, {
            view: JI,
            controller: pI
          }), JI.goldenLines.length > 0 && (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: rI("greenvilleGame:farmBoardGoldenCrops")
            }), JI.goldenLines.map(mI), (0, ZI.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), JI.sellLines.map(mI)]
        }), (0, ZI.jsx)(Ep, {
          line: Gi(JI, iI),
          controller: pI
        })]
      })
    }

    function wp(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, HI.h)(Si, JI.getView()),
        {
          t: pI
        } = (0, WI.D)(),
        rI = function(II) {
          const {
            t: JI
          } = (0, WI.D)();
          return "delivered" === II.kind ? JI("greenvilleGame:tillieDelivered", {
            order: JI(II.nameKey),
            gold: II.gold
          }) : "sold" === II.kind ? JI("greenvilleGame:tillieSold", {
            count: II.count,
            gold: II.gold
          }) : JI("greenvilleGame:tillieGreet")
        }(iI.line),
        mI = iI.selectedProduce;
      if (null === mI) return null;
      const EI = function(II) {
        return II.orders.filter((II => II.Rg && II.ready)).length
      }(iI);
      return (0, ZI.jsxs)(AJ, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ZI.jsx)(mi, {
          children: (0, ZI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pI("greenvilleGame:farmBoardLevel", {
              level: iI.level
            })
          })
        }),
        tabs: (0, ZI.jsx)(VJ, {
          tabs: [{
            id: "orders",
            label: pI("greenvilleGame:farmBoardOrdersTab"),
            badge: EI > 0 && (0, ZI.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: pI("greenvilleGame:farmBoardReadyCount", {
                count: EI
              })
            })
          }, {
            id: "stall",
            label: pI("greenvilleGame:farmBoardStallTab")
          }],
          selected: iI.tab,
          onSelect: JI.selectTab
        }),
        status: {
          speaker: pI("greenvilleGame:farmTillieName"),
          line: rI
        },
        children: ["orders" === iI.tab && (0, ZI.jsx)(pp, {
          view: iI,
          controller: JI
        }), "stall" === iI.tab && (0, ZI.jsx)(gp, {
          view: iI,
          produce: mI,
          controller: JI
        })]
      })
    }
    var Mp = iI(66900);

    function xp(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(Ti, null);
      const {
        t: iI
      } = (0, WI.D)(), pI = JI.getTracker();
      return null === pI ? null : (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iI(pI.nameKey)
        }), (0, ZI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pI.needs.map((II => {
            let [JI, pI, rI, mI] = II;
            return (0, ZI.jsxs)("li", {
              className: PI()("GreenvilleTrackerRow", {
                Done: mI >= rI,
                Golden: null !== pI
              }),
              children: [(0, ZI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZI.jsx)(LI.e, {
                  itemName: JI,
                  amount: 0
                })
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === pI ? (0, Mp.e)(iI, JI) : iI(pI)
              }), (0, ZI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(mI, rI), "/", rI]
              })]
            }, `${JI}|${pI}`)
          }))
        }), pI.ready && (0, ZI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iI("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const kp = "greenvillePlaceView",
      ep = "greenvilleMoodView";
    class Pp {
      constructor(II, JI) {
        this.publishPlace = II, this.publishMood = JI, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      jx(II) {
        const JI = performance.now();
        switch (II[0]) {
          case "hudMood": {
            const [, iI, pI, rI, mI, EI, gI] = II;
            return this.mood = {
              energy: iI,
              earningsPercent: pI,
              breakEvenEnergy: rI,
              restedEndsAt: mI > 0 ? JI + mI : 0,
              adBoosted: EI,
              luckPercent: gI
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [JI, iI, pI] = II;
            this.place = {
              kind: JI,
              place: iI,
              levels: pI
            };
            break
          }
          case "hudJob": {
            const [JI, iI, pI, rI, mI, EI, gI, wI, MI] = II;
            this.place = {
              kind: JI,
              place: iI,
              job: pI,
              level: rI,
              expInto: mI,
              expNeeded: EI,
              status: null === gI ? null : Dp(gI),
              next: null === wI ? null : {
                item: wI[0],
                nameKey: wI[1],
                level: wI[2]
              },
              stats: MI.map((II => {
                let [JI, iI, pI, rI] = II;
                return {
                  stat: JI,
                  value: iI,
                  max: pI,
                  boosted: rI
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [iI, pI, rI, mI, EI, gI, wI, MI, uI] = II;
            this.place = {
              kind: iI,
              houseName: pI,
              ownerName: rI,
              isOwner: mI,
              visitorsAllowed: EI,
              pvp: gI,
              parkour: wI,
              runStartedAt: MI < 0 ? null : this.getRunStart(JI - MI),
              bestTimes: uI.map((II => {
                let [JI, iI] = II;
                return {
                  playerName: JI,
                  seconds: iI
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [JI, iI, pI] = II;
            this.place = {
              kind: JI,
              eliminations: iI,
              wins: pI
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(II) {
        var JI;
        const iI = "hudHome" === (null === (JI = this.place) || void 0 === JI ? void 0 : JI.kind) ? this.place.runStartedAt : null;
        return null !== iI && Math.abs(iI - II) < 500 ? iI : II
      }
    }

    function Dp(II) {
      switch (II[0]) {
        case "hudTier":
          return {
            kind: II[0], tierKey: II[1], locked: II[2]
          };
        case "hudBay":
          return {
            kind: II[0], materialKey: II[1], objectKey: II[2], percent: II[3]
          };
        case "hudBayEmpty":
          return {
            kind: II[0]
          };
        case "hudFarmTier":
          return {
            kind: II[0], goldenPercent: II[1]
          }
      }
    }
    var Lp = iI(6446),
      Xp = iI(1477),
      Hp = iI(1182),
      qp = iI(6727),
      hp = iI(1622),
      Zp = iI(955);
    const Kp = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"h":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      yp = Zp.g.Fx,
      cp = 1e3 * yp,
      np = yp,
      Cp = np + 2 * yp,
      Fp = 4 * Cp + np;

    function Np(II, JI, iI) {
      return JI >= II.x0 && JI <= II.x1 && iI >= II.z0 && iI <= II.z1
    }
    const Ap = Kp.h,
      Vp = Object.fromEntries(Object.entries(Kp.d).map((II => {
        let [JI, {
          name: iI
        }] = II;
        return [JI, iI]
      })));

    function bp(II, JI) {
      return [cp + np + II * Cp, cp + np + JI * Cp]
    }

    function Wp() {
      const II = [];
      Ap.forEach(((JI, iI) => {
        JI.forEach(((JI, pI) => {
          if ("residential" !== JI.kind) return;
          const [rI, mI] = bp(pI, iI);
          for (const [iI, EI, gI] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) II.push({
            chunk: [rI / yp + iI, 0, mI / yp + EI],
            facing: gI,
            neighbourhood: JI.name
          })
        }))
      }));
      const JI = cp + Fp / 2,
        iI = II => {
          let {
            chunk: iI
          } = II;
          return Math.hypot(iI[0] * yp + yp / 2 - JI, iI[2] * yp + yp / 2 - JI)
        };
      return II.sort(((II, JI) => iI(II) - iI(JI)))
    }
    const Gp = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      jp = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function op(II, JI) {
      switch (JI) {
        case "quarry":
          return Vp.quarry;
        case "demolitionYard":
          return Vp.industry;
        case "marketStreet":
          return Vp.market;
        case "farm":
          return Vp.farm;
        case "lumberMill":
          return Vp.lumberMill;
        case "supermarket":
          return II("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return II(`greenvilleGame:${JI}`)
      }
    }

    function fp(II) {
      let {
        controller: JI,
        children: iI
      } = II;
      (0, HI.h)(kp, null);
      const [pI, mI] = (0, rI.useState)(null), [EI, gI] = (0, rI.useState)(null);
      (0, Lp.p)(EI, ".RightElements"),
      function(II) {
        const JI = (0, qp.g)(DI.s),
          iI = (0, Hp.n)(Xp.t);
        (0, rI.useLayoutEffect)((() => {
          if (!II || null === JI || !iI) return;
          const pI = new ResizeObserver((() => {
            II.style.setProperty("--greenville-top-bar-below", `${Math.ceil(JI-II.getBoundingClientRect().top)}px`)
          }));
          return pI.observe(II, {
            box: "border-box"
          }), () => {
            pI.disconnect(), II.style.removeProperty("--greenville-top-bar-below")
          }
        }), [II, JI, iI])
      }(pI);
      const wI = JI.getPlace(),
        MI = "hudTown" === (null === wI || void 0 === wI ? void 0 : wI.kind) ? wI : null;
      return (0, ZI.jsx)(DI.f, {
        placement: "topRight",
        children: (0, ZI.jsx)("div", {
          ref: mI,
          className: "GreenvilleHudColumn",
          children: (0, ZI.jsxs)("div", {
            ref: gI,
            className: "GreenvilleHudColumnStack",
            children: [iI, MI && (0, ZI.jsx)(tp, {
              levels: MI.levels
            }), "hudJob" === (null === wI || void 0 === wI ? void 0 : wI.kind) && (0, ZI.jsx)(Sp, {
              job: wI
            }), "hudHome" === (null === wI || void 0 === wI ? void 0 : wI.kind) && wI.bestTimes.length > 0 && (0, ZI.jsx)(Tp, {
              home: wI
            }), "hudSpleef" === (null === wI || void 0 === wI ? void 0 : wI.kind) && (0, ZI.jsx)(iJ.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, ZI.jsx)(sp, {
                rows: [
                  ["greenvilleGame:spleefEliminations", wI.eliminations],
                  ["greenvilleGame:spleefWins", wI.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function sp(II) {
      let {
        rows: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: JI.map((II => {
          let [JI, pI] = II;
          return (0, ZI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iI(JI)
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, IJ.e)(pI)
            })]
          }, JI)
        }))
      })
    }

    function tp(II) {
      let {
        levels: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ZI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iI("greenvilleGame:jobs")
        }), (0, ZI.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: pI.map(((II, pI) => {
            const rI = JI[pI],
              mI = iI(`greenvilleGame:${II}`);
            return (0, ZI.jsxs)("li", {
              className: PI()("GreenvilleJobsStripJob", {
                Max: rI >= 50
              }),
              "aria-label": iI("greenvilleGame:jobLevel", {
                job: mI,
                level: rI
              }),
              children: [(0, ZI.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ZI.jsx)(LI.e, {
                  itemName: Gp[II],
                  amount: 0
                })
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: mI
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: iI("greenvilleGame:levelShort", {
                  level: rI
                })
              })]
            }, II)
          }))
        })]
      })
    }

    function Sp(II) {
      let {
        job: {
          stats: JI,
          next: iI
        }
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [JI.length > 0 && (0, ZI.jsx)(iJ.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, ZI.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: JI.map((II => {
              let {
                stat: JI,
                value: iI,
                max: rI,
                boosted: mI
              } = II;
              return (0, ZI.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ZI.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: pI(jp[JI])
                }), (0, ZI.jsxs)("span", {
                  className: PI()("GreenvilleTrackerValue", {
                    Boosted: mI
                  }),
                  children: [(0, IJ.e)(iI), null !== rI && `/${(0,IJ.e)(rI)}`]
                })]
              }, JI)
            }))
          })
        }), null !== iI && (0, ZI.jsxs)(iJ.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: pI("greenvilleGame:nextUnlock")
          }), (0, ZI.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ZI.jsx)(LI.e, {
                itemName: iI.item,
                amount: 0
              })
            }), (0, ZI.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ZI.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: pI(iI.nameKey)
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: pI("greenvilleGame:unlockAtLevel", {
                  level: iI.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Tp(II) {
      let {
        home: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, WI.D)(), rI = (0, Ji.n)("hiddenPlayerNames");
      return (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, ZI.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ZI.jsx)(ZJ.d, {
            name: "trophy"
          }), iI("greenvilleGame:parkourBestTimes")]
        }), (0, ZI.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: JI.bestTimes.slice(0, 3).map(((II, JI) => {
            let {
              playerName: mI,
              seconds: EI
            } = II;
            return (0, ZI.jsxs)("li", {
              className: PI()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === JI
              }),
              children: [(0, ZI.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: JI + 1
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, hp.d)(mI, rI)
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: iI("greenvilleGame:parkourTime", {
                  seconds: EI.toLocaleString(pI.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${JI}|${mI}`)
          }))
        })]
      })
    }
    const dp = "greenvilleLevelUpsView";
    class ap {
      constructor(II) {
        this.publishReveals = II, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = II => {
          var JI, iI;
          this.dispose(), this.heldAfterToken = null !== (JI = null === (iI = this.reveals[0]) || void 0 === iI ? void 0 : iI.token) && void 0 !== JI ? JI : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), II)
        }, this.celebrate = (II, JI) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: II,
            gold: JI,
            token: ++this.token
          }])
        }, this.revealed = II => {
          this.setReveals(this.reveals.filter((JI => JI.token !== II)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((II => II.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      jx(II) {
        const [JI, iI, pI] = II;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: JI,
          level: iI,
          unlocks: pI.map((II => {
            let [JI, iI, pI] = II;
            return {
              item: JI,
              nameKey: iI,
              level: pI
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(II) {
        this.reveals = II, this.publishReveals(this.getReveals())
      }
    }
    const Op = [{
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
      Yp = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Rp = Array.from({
        length: 16
      }, ((II, JI) => ({
        "--angle": 360 * JI / 16 + JI % 3 * 7 + "deg",
        "--distance": 5 + JI % 4 * 1.2 + "rem",
        "--delay": JI % 5 * 30 + "ms"
      })));

    function Qp(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(dp, null);
      const iI = JI.getReveals();
      return 0 === iI.length ? null : (0, AI.createPortal)((0, ZI.jsx)(Up, {
        reveal: iI[0],
        onDone: JI.revealed
      }, iI[0].token), document.body)
    }

    function Up(II) {
      let {
        reveal: JI,
        onDone: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), mI = (0, rI.useRef)(null), EI = "levelUp" === JI.kind ? JI.unlocks : [], gI = 0 === EI.length ? 2600 : 4200;
      return (0, rI.useLayoutEffect)((() => {
        const II = document.querySelector(".GreenvilleTopBar");
        II && mI.current.style.setProperty("--top-bar-bottom", `${II.getBoundingClientRect().bottom}px`)
      }), []), (0, rI.useEffect)((() => {
        const II = mI.current.animate(Op, {
          duration: gI,
          fill: "both"
        });
        return II.onfinish = () => {
          iI(JI.token)
        }, () => {
          II.onfinish = null, II.cancel()
        }
      }), [JI, gI, iI]), (0, ZI.jsxs)("div", {
        ref: mI,
        className: PI()("GreenvilleLevelUpReveal", {
          Plain: 0 === EI.length
        }),
        style: {
          "--reveal-ms": `${gI}ms`,
          "--unlock-count": EI.length
        },
        role: "status",
        children: [EI.length > 0 && (0, ZI.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, ZI.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, ZI.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, ZI.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, ZI.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Rp.map(((II, JI) => (0, ZI.jsx)("span", {
                style: II
              }, JI)))
            }), (0, ZI.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: EI.map((II => (0, ZI.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ZI.jsx)(LI.e, {
                  itemName: II.item,
                  amount: 0
                })
              }, `${II.level}|${II.nameKey}`)))
            })]
          })
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === JI.kind && (0, ZI.jsx)(lp, {
            levelUp: JI
          }), "celebration" === JI.kind && (0, ZI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: pI(Yp[JI.celebration], {
              gold: (0, IJ.e)(JI.gold)
            })
          })]
        })]
      })
    }

    function lp(II) {
      let {
        levelUp: {
          job: JI,
          level: iI,
          unlocks: pI
        }
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), mI = rI(`greenvilleGame:${JI}`);
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [pI.length > 0 && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: rI("greenvilleGame:levelUpUnlockHeading", {
              job: mI,
              level: 1 === pI.length ? pI[0].level : iI
            })
          }), (0, ZI.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: pI.map((II => (0, ZI.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: rI(II.nameKey)
            }, `${II.level}|${II.nameKey}`)))
          })]
        }), 0 === pI.length && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: rI("greenvilleGame:levelUpHeading")
          }), (0, ZI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: rI("greenvilleGame:jobLevel", {
              job: mI,
              level: iI
            })
          })]
        })]
      })
    }
    const vp = "greenvilleMarketView";

    function zp(II) {
      return II.map((II => {
        let [JI, iI, pI, rI, mI, EI] = II;
        return {
          key: `${JI}|${iI}|${pI}|${rI}|${mI}`,
          icon: JI,
          target: [iI, pI, rI],
          item: mI,
          label: EI
        }
      }))
    }

    function Bp(II, JI) {
      return JI > 0 ? II + JI : 0
    }
    class Ir {
      constructor(II) {
        this.Mx = II, this.view = null
      }
      getView() {
        return this.view
      }
      jx(II) {
        const JI = performance.now();
        switch (II[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [iI, pI, rI, mI, EI, gI] = II;
            this.view = {
              job: {
                kind: iI,
                goods: pI,
                shelves: mI,
                speedyEndsAt: Bp(JI, EI),
                onTimeEndsAt: Bp(JI, gI)
              },
              waypoints: zp(rI)
            };
            break
          }
          case "marketStock": {
            const [iI, pI, rI, mI, EI] = II;
            this.view = {
              job: {
                kind: iI,
                goods: pI,
                shelves: [],
                speedyEndsAt: Bp(JI, mI),
                onTimeEndsAt: Bp(JI, EI)
              },
              waypoints: zp(rI)
            };
            break
          }
          case "marketDeliver": {
            const [iI, pI, rI, mI, EI, gI] = II;
            this.view = {
              job: {
                kind: iI,
                parcelsLeft: pI,
                delivered: rI,
                gold: mI,
                endsAt: JI + gI
              },
              waypoints: zp(EI)
            };
            break
          }
        }
        this.Mx(this.view)
      }
    }
    var Jr = iI(42480);
    const ir = [{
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

    function pr(II) {
      var JI;
      let {
        controller: iI
      } = II;
      (0, HI.h)(vp, null);
      const pI = null === (JI = iI.getView()) || void 0 === JI ? void 0 : JI.job;
      return "marketDeliver" !== (null === pI || void 0 === pI ? void 0 : pI.kind) ? null : (0, ZI.jsx)(DI.f, {
        placement: "topCentre",
        children: (0, ZI.jsx)(rr, {
          endsAt: pI.endsAt,
          delivered: pI.delivered
        })
      })
    }

    function rr(II) {
      let {
        endsAt: JI,
        delivered: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), mI = (0, Jr.i)(JI), EI = (0, rI.useRef)(null), gI = (0, rI.useRef)(null), wI = (0, rI.useRef)({
        endsAt: JI,
        delivered: iI
      }), [MI, xI] = (0, rI.useState)(null);
      return (0, rI.useLayoutEffect)((() => {
        const II = iI > wI.current.delivered ? Math.round((JI - wI.current.endsAt) / 1e3) : 0;
        var pI;
        (wI.current = {
          endsAt: JI,
          delivered: iI
        }, II <= 0) || (xI((JI => {
          var iI;
          return {
            seconds: II,
            token: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.token) && void 0 !== iI ? iI : 0) + 1
          }
        })), (0, uI.b)() || (null === (pI = gI.current) || void 0 === pI || pI.cancel(), gI.current = EI.current.animate(ir, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [JI, iI]), (0, rI.useEffect)((() => () => {
        var II;
        null === (II = gI.current) || void 0 === II || II.cancel()
      }), []), (0, ZI.jsxs)("div", {
        className: PI()("GreenvilleMarketCountdown Market", {
          Urgent: mI < 10
        }),
        role: "timer",
        children: [(0, ZI.jsx)("div", {
          ref: EI,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Jr.d)(mI)
        }), null !== MI && (0, ZI.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            xI(null)
          },
          children: pI("greenvilleGame:marketCountdownAdded", {
            seconds: MI.seconds
          })
        }, MI.token)]
      })
    }

    function mr(II) {
      var JI;
      let {
        controller: iI
      } = II;
      (0, HI.h)(vp, null);
      const pI = null === (JI = iI.getView()) || void 0 === JI ? void 0 : JI.job;
      return pI ? (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === pI.kind && (0, ZI.jsx)(wr, {
          shift: pI
        }), "marketDeliver" !== pI.kind && (0, ZI.jsx)(Er, {
          task: pI
        })]
      }) : null
    }

    function Er(II) {
      let {
        task: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)(), pI = "marketPick" === JI.kind && JI.goods.every((II => {
        let [, JI] = II;
        return 0 === JI
      }));
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iI("marketPick" === JI.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ZI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: JI.goods.map((II => {
            let [JI, pI, rI] = II;
            return (0, ZI.jsxs)("li", {
              className: PI()("GreenvilleTrackerRow", {
                Done: 0 === pI
              }),
              children: [(0, ZI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ZI.jsx)(LI.e, {
                  itemName: JI,
                  amount: 0
                })
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Mp.e)(iI, JI)
              }), (0, ZI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [rI - pI, "/", rI]
              })]
            }, JI)
          }))
        }), pI && (0, ZI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iI("greenvilleGame:marketPanelReturn")
        }), (0, ZI.jsx)(gr, {
          speedyEndsAt: JI.speedyEndsAt,
          onTimeEndsAt: JI.onTimeEndsAt
        })]
      })
    }

    function gr(II) {
      let {
        speedyEndsAt: JI,
        onTimeEndsAt: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), rI = (0, Jr.i)(JI), mI = (0, Jr.i)(iI);
      return rI > 0 ? (0, ZI.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: pI("greenvilleGame:marketPanelSpeedy", {
          seconds: rI
        })
      }) : mI > 0 ? (0, ZI.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: pI("greenvilleGame:marketPanelOnTime", {
          seconds: mI
        })
      }) : null
    }

    function wr(II) {
      let {
        shift: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iI("greenvilleGame:marketPanelDeliveries")
        }), (0, ZI.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ZI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iI("greenvilleGame:marketPanelParcels")
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JI.parcelsLeft
            })]
          }), (0, ZI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iI("greenvilleGame:marketPanelDelivered")
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JI.delivered
            })]
          }), (0, ZI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iI("greenvilleGame:marketPanelEarned")
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ZI.jsx)(LI.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, IJ.e)(JI.gold)
            })]
          })]
        }), 0 === JI.parcelsLeft && (0, ZI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iI("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Mr = iI(66766);
    const ur = [1, .8, .2],
      xr = .02,
      kr = [];
    class er {
      constructor(II, JI) {
        this.api = II, this.market = JI, this.shelves = kr, this.goods = new Map
      }
      frame() {
        var II;
        const JI = null === (II = this.market.getView()) || void 0 === II ? void 0 : II.job,
          iI = "marketPick" === (null === JI || void 0 === JI ? void 0 : JI.kind) ? JI.shelves : kr;
        if (iI !== this.shelves) {
          this.shelves = iI;
          for (const [II, JI] of this.goods) {
            iI.some((JI => {
              let [iI] = JI;
              return iI === II
            })) || (this.disposeMeshes(JI), this.goods.delete(II))
          }
          for (const [II, JI] of iI) this.goods.has(II) || this.goods.set(II, [this.buildMesh(JI, !1), this.buildMesh(JI, !0)])
        }
      }
      dispose() {
        for (const II of this.goods.values()) this.disposeMeshes(II);
        this.goods.clear(), this.shelves = kr
      }
      buildMesh(II, JI) {
        const iI = [II[0], II[1], II[2]],
          pI = [],
          rI = [];
        for (let mI = 0; mI < II.length; mI += 6) {
          const EI = [II[mI] - iI[0] - xr, II[mI + 1] - iI[1] - xr, II[mI + 2] - iI[2] - xr],
            gI = [II[mI + 3] - iI[0] + xr, II[mI + 4] - iI[1] + xr, II[mI + 5] - iI[2] + xr],
            wI = [gI[0] - EI[0], gI[1] - EI[1], gI[2] - EI[2]],
            MI = [(EI[0] + gI[0]) / 2, (EI[1] + gI[1]) / 2, (EI[2] + gI[2]) / 2];
          JI ? (0, Mr.b)(pI, rI, MI, wI, .06) : (0, Mr.g)(pI, rI, MI, wI)
        }
        return this.api.createGameMesh({
          positions: pI,
          indices: rI
        }, {
          rgb: ur,
          alpha: JI ? .85 : .14
        }, iI)
      }
      disposeMeshes(II) {
        for (const JI of II) this.api.disposeGameMesh(JI)
      }
    }
    const Pr = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Dr = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Lr(II) {
      let {
        market: JI,
        markers: iI
      } = II;
      (0, HI.h)(vp, null);
      const pI = JI.getView();
      if (null === pI || void 0 === pI || !pI.waypoints.length) return null;
      const {
        job: rI,
        waypoints: mI
      } = pI, EI = "marketDeliver" === rI.kind ? [] : rI.goods;
      return (0, ZI.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: mI.map((II => {
          var JI, pI;
          return (0, ZI.jsx)(Xr, {
            waypoint: II,
            left: null !== (JI = null === (pI = EI.find((JI => {
              let [iI] = JI;
              return iI === II.item
            }))) || void 0 === pI ? void 0 : pI[1]) && void 0 !== JI ? JI : null,
            bind: iI.waypoints.bindMarker(II.key)
          }, II.key)
        }))
      })
    }

    function Xr(II) {
      let {
        waypoint: {
          icon: JI,
          item: iI,
          label: pI
        },
        left: rI,
        bind: mI
      } = II;
      return (0, ZI.jsxs)(Hr, {
        bind: mI,
        look: Dr[JI],
        label: pI,
        children: [null !== iI && (0, ZI.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ZI.jsx)(LI.e, {
            itemName: iI,
            amount: 0
          })
        }), null !== rI && (0, ZI.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", rI]
        }), null === iI && (0, ZI.jsx)(ZJ.d, {
          name: Pr[JI]
        })]
      })
    }

    function Hr(II) {
      let {
        bind: JI,
        look: iI,
        label: pI,
        extra: rI,
        children: mI
      } = II;
      return (0, ZI.jsxs)("div", {
        ref: JI,
        className: PI()("GreenvilleMarketWaypoint", {
          House: "house" === iI,
          Shelf: "shelf" === iI
        }),
        children: ["house" === iI && (0, ZI.jsx)(qr, {}), (0, ZI.jsx)(iJ.d, {
          level: "plain" === iI ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: mI
        }), rI, (0, ZI.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== pI && (0, ZI.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: pI
          }), (0, ZI.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function qr() {
      const II = (0, rI.useRef)(null);
      return (0, Oi.d)(II), (0, ZI.jsx)("span", {
        ref: II,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const hr = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Zr {
      constructor(II) {
        this.market = II, this.waypoints = new MI.b(hr, "greenvilleGame:marketDistance")
      }
      frame(II, JI) {
        this.waypoints.setRender(II);
        const iI = this.market.getView();
        if (iI && this.waypoints.hasMarkers())
          for (const {
              key: pI,
              icon: rI,
              target: mI
            }
            of iI.waypoints) {
            const [II, EI, gI] = mI;
            if (this.waypoints.update(pI, II, EI + 1, gI, JI), "marketShelf" === rI && "marketPick" === iI.job.kind) {
              const iI = null !== JI && Math.hypot(II - JI[0], gI - JI[2]) < 6;
              this.waypoints.toggleClass(pI, "Near", iI)
            }
          }
      }
    }
    const Kr = "greenvilleMapView",
      yr = {
        open: !1
      };
    class cr extends XJ {
      constructor(II, JI, iI) {
        super(yr, II, JI), this.nav = iI, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(II) {
        super.set(II), this.nav.setFullMapOpen(II.open)
      }
    }
    var nr = iI(67184),
      Cr = iI(67199);
    const Fr = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Nr(II, JI) {
      return JI.map(((JI, iI) => {
        const pI = JI.lastIndexOf(" "),
          rI = JI.slice(pI + 1);
        let mI = Fr[rI];
        return void 0 === mI && (console.warn(`Greenville street "${JI}" has no suffix abbreviation`), mI = rI), {
          axis: II,
          line: iI,
          name: JI,
          shortName: JI.slice(0, pI),
          suffix: mI
        }
      }))
    }
    const Ar = {
        eastWest: Nr("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Nr("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Vr = {
        kind: "outside"
      };

    function br(II, JI, iI) {
      return 100 * (II + 1) + JI + (iI ? 1 : 0)
    }

    function Wr(II, JI, iI, pI) {
      return {
        x0: cp + II,
        z0: cp + JI,
        x1: cp + II + iI - 1,
        z1: cp + JI + pI - 1
      }
    }
    let Gr = null;

    function jr(II, JI, iI, pI) {
      if (pI && "outside" !== pI.kind) {
        const {
          box: iI
        } = pI;
        if (!Np(iI, II, JI) && Np({
            x0: iI.x0 - 2,
            z0: iI.z0 - 2,
            x1: iI.x1 + 2,
            z1: iI.z1 + 2
          }, II, JI)) return pI
      }
      return function(II, JI, iI) {
        const {
          eastWest: pI,
          northSouth: rI
        } = Ar;
        switch (II.kind) {
          case "outside":
            return Vr;
          case "street": {
            const JI = II.segment * Cp + np,
              iI = II.line * Cp;
            return {
              kind: "street",
              box: "eastWest" === II.axis ? Wr(JI, iI, Cp - np, np) : Wr(iI, JI, np, Cp - np),
              street: Ar[II.axis][II.line],
              block: 100 * (II.segment + 1)
            }
          }
          case "junction": {
            const mI = Wr(II.column * Cp, II.row * Cp, np, np),
              EI = [pI[II.row], rI[II.column]],
              gI = "street" === (null === iI || void 0 === iI ? void 0 : iI.kind) ? iI.street : "junction" === (null === iI || void 0 === iI ? void 0 : iI.kind) ? iI.along : null,
              wI = gI && EI.includes(gI) ? gI : Math.abs(Math.sin(JI)) > Math.abs(Math.cos(JI)) ? EI[0] : EI[1];
            return {
              kind: "junction",
              box: mI,
              along: wI,
              cross: wI === EI[0] ? EI[1] : EI[0]
            }
          }
          case "plot": {
            const JI = II.column * Cp + np + II.dx * np,
              iI = II.row * Cp + np + II.dz * np,
              rI = 0 === II.dz;
            return {
              kind: "plot",
              box: Wr(JI, iI, np, np),
              plotId: (mI = (cp + JI) / np, EI = (cp + iI) / np, Gr || (Gr = new Map(Wp().map(((II, JI) => {
                let {
                  chunk: iI
                } = II;
                return [`${iI[0]},${iI[2]}`, JI + 1]
              })))), Gr.get(`${mI},${EI}`)),
              number: br(II.column, 0 === II.dx ? 30 : 70, rI),
              street: pI[rI ? II.row : II.row + 1],
              neighbourhood: II.neighbourhood
            }
          }
          case "tile": {
            const {
              column: JI,
              row: iI,
              district: rI
            } = II;
            return {
              kind: "tile",
              box: Wr(JI * Cp + np, iI * Cp + np, Cp - np, Cp - np),
              district: rI,
              number: br(JI, 50, !0),
              street: pI[iI]
            }
          }
        }
        var mI, EI
      }(function(II, JI) {
        const iI = II - cp,
          pI = JI - cp;
        if (iI < 0 || pI < 0 || iI >= Fp || pI >= Fp) return {
          kind: "outside"
        };
        const rI = Math.floor(iI / Cp),
          mI = Math.floor(pI / Cp),
          EI = iI - rI * Cp - np,
          gI = pI - mI * Cp - np;
        if (EI < 0 && gI < 0) return {
          kind: "junction",
          column: rI,
          row: mI
        };
        if (gI < 0) return {
          kind: "street",
          axis: "eastWest",
          line: mI,
          segment: rI
        };
        if (EI < 0) return {
          kind: "street",
          axis: "northSouth",
          line: rI,
          segment: mI
        };
        const wI = Ap[mI][rI];
        return "residential" === wI.kind ? {
          kind: "plot",
          column: rI,
          row: mI,
          dx: Math.floor(EI / np),
          dz: Math.floor(gI / np),
          neighbourhood: wI.name
        } : {
          kind: "tile",
          column: rI,
          row: mI,
          district: wI.district
        }
      }(II, JI), iI, pI)
    }

    function or(II) {
      switch (II.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${II.along.name}|${II.cross.name}`;
        case "plot":
        case "tile":
          return `${II.kind}|${II.number}|${II.street.name}`;
        case "street":
          return `street|${II.block}|${II.street.name}`
      }
    }
    const fr = Zp.g.Fx,
      sr = {
        origin: cp,
        size: Fp,
        Tr: -2 * fr,
        dr: 4 * fr
      },
      tr = new Set(["quarry", "industry"]);
    const Sr = {
        origin: 1562 * fr,
        size: 13 * fr,
        Tr: 0,
        dr: 5 * fr
      },
      Tr = iI.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var dr = iI(67215),
      ar = iI(67191),
      Or = iI(43417),
      Yr = iI(43413),
      Rr = iI(976);
    const Qr = Zp.g.Fx;
    class Ur {
      constructor(II, JI, iI) {
        this.api = II, this.map = JI, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Qr, Qr), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.De = !1, this.ids = new Uint16Array(Qr * Qr), this.tops = new Int32Array(Qr * Qr), this.edgeIds = new Uint16Array(Qr), this.edgeTops = new Int32Array(Qr), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = II => {
          this.cancelIdle = null;
          let JI = !1;
          const iI = performance.now();
          let pI = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const rI of this.order) {
              if (!this.readVersions(rI)) continue;
              const mI = !II.didTimeout && II.timeRemaining() < 2;
              if (!pI && (mI || performance.now() - iI > 6)) {
                JI = !0;
                break
              }
              pI = !1, this.versions.set(this.current, rI * this.layers), this.paint(rI % this.columns, Math.floor(rI / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(JI ? 0 : 500)
        };
        const {
          origin: pI,
          size: rI,
          Tr: mI,
          dr: EI
        } = JI.area;
        this.columns = rI / Qr, this.lowestLayer = mI / Qr, this.layers = (EI - mI) / Qr, this.plots = new Set(iI.map((II => {
          let {
            chunkX: JI,
            chunkZ: iI
          } = II;
          return iI * this.columns + JI
        }))), this.heights = new Int32Array(rI * rI).fill(Or.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = rI, this.canvas.height = rI, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== iI.length ? (this.focusOn(pI + rI / 2, pI + rI / 2), Promise.all([(0, Yr.d)(), this.drawBakedMap()]).then((II => {
          let [JI] = II;
          this.colours = {
            lookup: JI,
            drawn: JI.getDrawnIds()
          }
        }), (II => {
          console.error("Greenville map: block colours failed to load", II)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(II) {
        this.host = II, null === II || void 0 === II || II.replaceChildren(this.canvas)
      }
      focusOn(II, JI) {
        const {
          columns: iI
        } = this, {
          origin: pI
        } = this.map.area, rI = Math.min(iI - 1, Math.max(0, Math.floor((II - pI) / Qr))), mI = Math.min(iI - 1, Math.max(0, Math.floor((JI - pI) / Qr)));
        rI === this.focus.column && mI === this.focus.row || (this.focus = {
          column: rI,
          row: mI
        }, this.order = [...this.plots].sort(((II, JI) => Math.hypot(II % iI - rI, Math.floor(II / iI) - mI) - Math.hypot(JI % iI - rI, Math.floor(JI / iI) - mI))))
      }
      forget(II, JI) {
        const iI = JI * this.columns + II;
        this.stale[iI] = 1, this.versions.fill(NaN, iI * this.layers, (iI + 1) * this.layers)
      }
      dispose() {
        var II, JI;
        null !== this.timer && clearTimeout(this.timer), null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.host = null, this.De = !0, null === (JI = this.baked) || void 0 === JI || JI.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const II = await fetch(this.map.imageUrl);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          const JI = await createImageBitmap(await II.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.De) return void JI.close();
          this.baked = JI, this.context.drawImage(JI, 0, 0)
        } catch (II) {
          console.error("Greenville map: the baked map failed to load", II)
        }
      }
      schedule(II) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Rr.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), II)
      }
      readVersions(II) {
        const {
          origin: JI
        } = this.map.area, iI = JI / Qr + II % this.columns, pI = JI / Qr + Math.floor(II / this.columns);
        let rI = !1;
        for (let EI = 0; EI < this.layers; EI++) {
          var mI;
          const JI = null !== (mI = this.api.getChunkVersion(iI, this.lowestLayer + EI, pI)) && void 0 !== mI ? mI : 0;
          this.current[EI] = JI, rI ||= JI !== this.versions[II * this.layers + EI]
        }
        return rI
      }
      repaintIfPainted(II, JI) {
        const iI = JI * this.columns + II;
        II < this.columns && JI < this.columns && 1 === this.painted[iI] && this.versions.fill(NaN, iI * this.layers, (iI + 1) * this.layers)
      }
      storeHeights(II, JI) {
        const {
          size: iI
        } = this.map.area;
        let pI = !1,
          rI = !1;
        for (let mI = 0; mI < this.ids.length; mI++) {
          const EI = mI % Qr,
            gI = Math.floor(mI / Qr),
            wI = (JI * Qr + gI) * iI + II * Qr + EI,
            MI = 0 === this.ids[mI] ? Or.d : this.tops[mI];
          this.heights[wI] !== MI && (pI ||= EI === Qr - 1, rI ||= gI === Qr - 1, this.heights[wI] = MI)
        }
        pI && this.repaintIfPainted(II + 1, JI), rI && this.repaintIfPainted(II, JI + 1)
      }
      readEdgeHeights(II, JI, iI, pI, rI) {
        const {
          origin: mI,
          size: EI,
          Tr: gI,
          dr: wI
        } = this.map.area;
        this.api.readColumnTops(II, JI, iI, pI, gI, wI, rI, this.edgeIds, this.edgeTops);
        const MI = iI - II;
        for (let uI = 0; uI < Qr; uI++) {
          const iI = (JI - mI + Math.floor(uI / MI)) * EI + II - mI + uI % MI;
          this.heights[iI] = 0 === this.edgeIds[uI] ? Or.d : this.edgeTops[uI]
        }
      }
      paint(II, JI, iI, pI) {
        const {
          origin: rI,
          size: mI,
          Tr: EI,
          dr: gI
        } = this.map.area, wI = JI * this.columns + II, MI = 1 === this.stale[wI];
        this.stale[wI] = 0;
        const uI = rI + II * Qr,
          xI = rI + JI * Qr,
          kI = mI - (II + 1) * Qr,
          {
            ids: eI,
            tops: PI,
            heights: DI
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(MI && (this.context.clearRect(kI, JI * Qr, Qr, Qr), this.baked && this.context.drawImage(this.baked, kI, JI * Qr, Qr, Qr, kI, JI * Qr, Qr, Qr), eI.fill(0), this.storeHeights(II, JI)));
        this.painted[wI] = 1, this.api.readColumnTops(uI, xI, uI + Qr, xI + Qr, EI, gI, pI, eI, PI), this.storeHeights(II, JI), this.plots.has(wI - 1) || this.readEdgeHeights(uI - 1, xI, uI, xI + Qr, pI), this.plots.has(wI - this.columns) || this.readEdgeHeights(uI, xI - 1, uI + Qr, xI, pI);
        const LI = this.image.data;
        for (let XI = 0; XI < Qr; XI++)
          for (let pI = 0; pI < Qr; pI++) {
            const rI = 4 * (XI * Qr + Qr - 1 - pI),
              EI = eI[XI * Qr + pI];
            if (0 === EI) {
              LI[rI + 3] = 0;
              continue
            }
            const gI = II * Qr + pI,
              wI = JI * Qr + XI;
            iI.drawPixel(LI, rI, EI, PI[XI * Qr + pI], DI[(wI - 1) * mI + gI], DI[wI * mI + gI - 1])
          }
        this.context.putImageData(this.image, kI, JI * Qr)
      }
    }
    const lr = 5 * Math.PI / 180,
      vr = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class zr {
      constructor(II) {
        this.onTerrainHost = II, this.terrainHost = null, this.Qx = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...vr
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = II => {
          this.terrainHost = II, this.onTerrainHost()
        }, this.mountWorld = II => {
          var JI;
          this.Qx = II, this.written = {
            ...vr
          }, null === (JI = this.worldResize) || void 0 === JI || JI.disconnect(), this.worldResize = null, II && (this.worldResize = new ResizeObserver((II => {
            let [JI] = II;
            this.worldPx = {
              width: JI.contentRect.width,
              height: JI.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(II))
        }, this.mountArrow = II => {
          var JI;
          this.arrowTrack = II, this.arrow = null !== (JI = null === II || void 0 === II ? void 0 : II.querySelector(".GreenvilleNavArrow")) && void 0 !== JI ? JI : null, this.written = {
            ...vr
          }
        }, this.mountGoal = II => {
          this.goalTrack = II, II && (II.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(II) {
        this.goal = II, this.goalTrack && (this.goalTrack.hidden = null === II), this.written.left = NaN
      }
      write(II, JI, iI, pI, rI, mI, EI) {
        const {
          Qx: gI,
          arrowTrack: wI,
          arrow: MI,
          written: uI
        } = this;
        if (!gI || !wI || !MI) return;
        const xI = Math.abs(Math.atan2(Math.sin(iI - uI.heading), Math.cos(iI - uI.heading))),
          kI = mI !== uI.scale,
          {
            width: eI,
            height: PI
          } = this.worldPx,
          DI = kI || !(Math.hypot((pI - uI.left) * eI, (rI - uI.top) * PI) < 1),
          LI = kI || !(Math.hypot(II - uI.u, JI - uI.v) * Math.min(eI, PI) * mI < 1);
        DI && (this.written.left = pI, this.written.top = rI, gI.style.transform = `translate(${100*pI}%, ${100*rI}%) scale(${mI})`, this.writeGoal(pI, rI, mI)), LI && (this.written.u = II, this.written.v = JI, wI.style.transform = `translate(${100*II}%, ${100*JI}%)`), (kI || xI >= lr) && (MI.style.transform = `translate(-50%, -50%) scale(${1/mI}) rotate(${180+180*iI/Math.PI}deg)`, this.written.heading = iI), kI && (gI.style.setProperty("--greenville-map-unzoom", String(1 / mI)), gI.style.setProperty("--greenville-map-fade", String(EI)), this.written.scale = mI)
      }
      writeGoal(II, JI, iI) {
        const {
          goal: pI,
          goalTrack: rI
        } = this;
        if (!pI || !rI) return;
        const mI = II + pI[0] * iI - .5,
          EI = JI + pI[1] * iI - .5,
          gI = Math.min(1, .4 / Math.max(Math.abs(mI), Math.abs(EI)));
        rI.style.transform = `translate(${100*(.5+mI*gI)}%, ${100*(.5+EI*gI)}%)`
      }
    }
    const Br = "greenvilleNavAddress",
      Im = "greenvilleNavPlots",
      Jm = "greenvilleNavMarkers",
      im = {
        kind: "outside"
      };
    class pm {
      constructor(II, JI, iI, pI) {
        this.map = II, this.publishAddress = JI, this.publishPlots = iI, this.publishMarkers = pI, this.address = im, this.addressKey = or(im), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = ar.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new zr(this.placeTerrain), this.fullMap = new zr(this.placeTerrain);
        const {
          origin: rI,
          size: mI
        } = II.area;
        this.logLocalScale = Math.log(mI / 80), this.plots = {
          plots: (II.city ? Wp() : []).map(((II, JI) => {
            let {
              chunk: iI,
              facing: pI
            } = II;
            return {
              plotId: JI + 1,
              chunkX: iI[0] - rI / Zp.g.Fx,
              chunkZ: iI[2] - rI / Zp.g.Fx,
              facing: pI,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(II) {
        this.terrain = new Ur(II, this.map, this.plots.plots)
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
      setGoal(II) {
        const {
          origin: JI,
          size: iI
        } = this.map.area;
        this.minimap.setGoal(II && [(JI + iI - II.x) / iI, (II.z - JI) / iI])
      }
      jx(II) {
        const JI = [...this.plots.plots];
        for (const [mI, EI, gI] of "plotsAll" === II[0] ? II[1] : [II[1]]) {
          const II = JI[mI - 1];
          var iI;
          if (II.state === EI && II.mine === gI || (JI[mI - 1] = {
              ...II,
              state: EI,
              mine: gI
            }), II.state !== EI) null === (iI = this.terrain) || void 0 === iI || iI.forget(II.chunkX, II.chunkZ)
        }
        this.plots = {
          plots: JI,
          animate: "plotsOne" === II[0]
        };
        const pI = JI.find((II => II.mine)),
          rI = this.map.area.origin / Zp.g.Fx;
        this.homeGate = pI ? function(II, JI, iI) {
          const pI = II[0] * yp,
            rI = II[2] * yp,
            mI = yp / 2 + .5;
          return "north" === JI ? [pI + mI, rI - iI] : [pI + yp - mI, rI + yp + iI]
        }([pI.chunkX + rI, 0, pI.chunkZ + rI], pI.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(II) {
        this.markers = II.map((II => {
          const [JI, iI] = [this.toMapUnits(II[2]), this.toMapUnits(II[3])];
          return "mapPlace" === II[0] ? {
            kind: "place",
            place: II[1],
            x: JI,
            z: iI
          } : {
            kind: "npc",
            face: null === II[1] ? "npc" : `npc_${II[1]}`,
            x: JI,
            z: iI
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(II) {
        II !== this.fullMapOpen && (this.fullMapOpen = II, this.fullMapZoom = ar.g, this.placeTerrain())
      }
      setFullMapZoom(II) {
        this.fullMapZoom = II
      }
      frame(II, JI, iI) {
        if (!JI) return;
        const pI = Math.floor(JI[0]),
          rI = Math.floor(JI[1]),
          mI = Math.floor(JI[2]),
          {
            origin: EI,
            size: gI
          } = this.map.area;
        if (pI !== this.block.x || rI !== this.block.y || mI !== this.block.z) {
          pI === this.block.x && mI === this.block.z || (this.terrain.focusOn(pI, mI), this.address = jr(pI, mI, II.cameraHeading, this.address)), this.block = {
            x: pI,
            y: rI,
            z: mI
          };
          const JI = this.map.city && (wI = this.address, MI = rI, uI = this.inSewers, !(MI >= (uI ? -1 : -3)) && ("street" === wI.kind || "junction" === wI.kind || "tile" === wI.kind && !tr.has(wI.district))),
            iI = or(this.address);
          iI === this.addressKey && JI === this.inSewers || (this.addressKey = iI, this.inSewers = JI, this.publishAddress(this.address))
        }
        var wI, MI, uI;
        const xI = performance.now(),
          kI = function(II, JI, iI, pI) {
            return !II || pI || "tile" === JI.kind && "quarry" === JI.district ? 1 : iI || "plot" !== JI.kind && "tile" !== JI.kind ? 0 : 1
          }(this.map.city, this.address, iI, this.inSewers);
        if (this.zoom !== kI) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const II = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(xI - this.lastFrameMs) / 150);
          this.zoom += (kI - this.zoom) * (Number.isNaN(II) ? 1 : II), Math.abs(kI - this.zoom) < .002 && (this.zoom = kI)
        }
        this.lastFrameMs = xI;
        const eI = (EI + gI - JI[0]) / gI,
          PI = (JI[2] - EI) / gI,
          DI = II.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: II,
            x: JI,
            y: iI
          } = this.fullMapZoom;
          this.fullMap.write(eI, PI, DI, JI, iI, II, 0)
        } else if (this.isMapShown()) {
          const II = Math.exp(this.zoom * this.logLocalScale),
            JI = eI + (.5 - eI) * this.zoom - eI * II,
            iI = PI + (.5 - PI) * this.zoom - PI * II;
          this.minimap.write(eI, PI, DI, JI, iI, II, this.zoom)
        }
      }
      toMapUnits(II) {
        return (II - this.map.area.origin) / Zp.g.Fx
      }
    }
    const rm = Fp / Zp.g.Fx,
      mm = `matrix(-1 0 0 1 ${rm} 0)`,
      Em = .08,
      gm = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      wm = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Mm = {
        quarry: Gp.mining,
        industry: Gp.demolition,
        market: Gp.market,
        lumberMill: Gp.woodcutting,
        farm: Gp.farming,
        dealership: "Light Blue Car"
      },
      um = {
        drillBay: Gp.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: Gp.demolition,
        farmField: Gp.farming,
        woods: Gp.woodcutting
      },
      xm = Ap.flatMap(((II, JI) => II.map(((II, iI) => ({
        tile: II,
        x: 1 + 3 * iI,
        z: 1 + 3 * JI
      }))))),
      km = xm.flatMap((II => {
        let {
          tile: JI,
          x: iI,
          z: pI
        } = II;
        return "residential" === JI.kind ? [] : [{
          tile: JI,
          x: iI,
          z: pI
        }]
      })),
      em = xm.flatMap((II => {
        let {
          tile: JI,
          x: iI,
          z: pI
        } = II;
        return "residential" === JI.kind ? [{
          name: JI.name,
          x: iI,
          z: pI
        }] : []
      })),
      Pm = [...Ar.eastWest, ...Ar.northSouth],
      Dm = {
        "--greenville-sewers-fog": 32 / (2 * Fp) * 100 + "%"
      },
      Lm = {
        "--greenville-map-tile": 2 / rm * 100 + "cqw"
      };

    function Xm(II, JI) {
      return {
        left: (rm - II) / rm * 100 + "%",
        top: JI / rm * 100 + "%"
      }
    }

    function Hm(II) {
      let {
        axis: JI,
        line: iI
      } = II;
      const pI = .3,
        rI = 3 * iI + pI,
        mI = rm - .6;
      return "eastWest" === JI ? {
        x: pI,
        y: rI,
        width: mI,
        height: .4
      } : {
        x: rI,
        y: pI,
        width: .4,
        height: mI
      }
    }

    function qm(II) {
      let {
        controller: JI,
        full: iI = !1
      } = II;
      const pI = iI ? JI.fullMap : JI.minimap;
      (0, HI.h)(Im, null), (0, HI.h)(Br, null);
      const rI = JI.isInSewers(),
        {
          plots: mI,
          animate: EI
        } = JI.getPlots(),
        {
          city: gI
        } = JI.map;
      return (0, ZI.jsxs)("div", {
        className: PI()("GreenvilleNavMap", {
          Full: iI,
          Sewers: rI
        }),
        style: iI ? Lm : void 0,
        children: [(0, ZI.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: pI.mountWorld,
          children: (0, ZI.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [gI && (0, ZI.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${rm} ${rm}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ZI.jsxs)("g", {
                transform: mm,
                children: [(0, ZI.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: rm,
                  height: rm
                }), Pm.map((II => (0, ZI.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Hm(II)
                }, II.name))), km.map((II => {
                  let {
                    tile: JI,
                    x: iI,
                    z: pI
                  } = II;
                  return (0, ZI.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": JI.district,
                    x: iI,
                    y: pI,
                    width: 2,
                    height: 2
                  }, JI.district)
                })), mI.map((II => (0, ZI.jsx)(Km, {
                  plot: II,
                  animate: EI
                }, II.plotId)))]
              })
            }), (0, ZI.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: pI.mountTerrain
            }), gI && (0, ZI.jsxs)(ZI.Fragment, {
              children: [(0, ZI.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${rm} ${rm}`,
                preserveAspectRatio: "none",
                children: (0, ZI.jsx)("g", {
                  transform: mm,
                  children: mI.map((II => (0, ZI.jsx)("rect", {
                    className: PI()("GreenvilleNavLot", {
                      Vacant: "vacant" === II.state,
                      Loading: "loading" === II.state,
                      Mine: II.mine
                    }),
                    x: II.chunkX + Em,
                    y: II.chunkZ + Em,
                    width: .84,
                    height: .84
                  }, II.plotId)))
                })
              }), rI && (0, ZI.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Tr,
                alt: "",
                draggable: !1
              }), km.map((II => {
                let {
                  tile: JI,
                  x: iI,
                  z: pI
                } = II;
                const rI = Mm[JI.district];
                return rI && (0, ZI.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Xm(iI + 1, pI + 1),
                  children: (0, ZI.jsx)(LI.e, {
                    itemName: rI,
                    amount: 0
                  })
                }, JI.district)
              })), iI && (0, ZI.jsx)(hm, {}), (0, ZI.jsx)(Zm, {
                controller: JI
              })]
            }), (0, ZI.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: pI.mountArrow,
              children: [rI && (0, ZI.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Dm
              }), (0, ZI.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ZI.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ZI.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), mI.map((II => II.mine && (0, ZI.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Xm(II.chunkX + .5, II.chunkZ + ("north" === II.facing ? 0 : 1)),
              children: (0, ZI.jsx)(ZJ.d, {
                name: "house"
              })
            }, II.plotId)))]
          })
        }), !iI && (0, ZI.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: JI.minimap.mountGoal,
          children: (0, ZI.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ZI.jsx)(ZJ.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function hm() {
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [km.map((II => {
          let {
            tile: JI,
            x: iI,
            z: pI
          } = II;
          return (0, ZI.jsx)("span", {
            className: PI()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: JI.district in Mm
            }),
            style: Xm(iI + 1, pI + 1),
            children: Vp[JI.district]
          }, JI.district)
        })), em.map((II => {
          let {
            name: JI,
            x: iI,
            z: pI
          } = II;
          return (0, ZI.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Xm(iI + 1, pI + 1),
            children: JI
          }, JI)
        }))]
      })
    }

    function Zm(II) {
      let {
        controller: JI
      } = II;
      return (0, HI.h)(Jm, null), (0, ZI.jsx)(ZI.Fragment, {
        children: JI.getMarkers().map(((II, JI) => (0, ZI.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Xm(II.x, II.z),
          children: ["npc" === II.kind && (0, ZI.jsx)(dr.c, {
            icon: II.face
          }), "place" === II.kind && (0, ZI.jsx)(LI.e, {
            itemName: um[II.place],
            amount: 0
          })]
        }, JI)))
      })
    }
    const Km = (0, rI.memo)((function(II) {
      let {
        plot: JI,
        animate: iI
      } = II;
      const pI = (0, rI.useRef)(null),
        mI = (0, rI.useRef)(JI.state),
        EI = (0, rI.useRef)(null);
      return (0, rI.useLayoutEffect)((() => {
        var II;
        const rI = mI.current;
        mI.current = JI.state, rI !== JI.state && (null === (II = EI.current) || void 0 === II || II.cancel(), iI && !(0, uI.b)() && ("built" === JI.state ? EI.current = pI.current.animate(gm, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === JI.state && (EI.current = pI.current.animate(wm, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [JI.state]), (0, rI.useEffect)((() => () => {
        var II;
        null === (II = EI.current) || void 0 === II || II.cancel()
      }), []), (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: JI.chunkX + Em,
          y: JI.chunkZ + Em,
          width: .84,
          height: .84
        }), (0, ZI.jsx)("rect", {
          ref: pI,
          className: PI()("GreenvilleNavPlotRoof", {
            Loading: "loading" === JI.state,
            Built: "built" === JI.state,
            Mine: JI.mine
          }),
          x: JI.chunkX + Em,
          y: JI.chunkZ + Em,
          width: .84,
          height: .84
        })]
      })
    }));

    function ym(II) {
      let {
        controller: JI,
        nav: iI
      } = II;
      const pI = (0, HI.h)(Kr, JI.getView()),
        {
          t: mI
        } = (0, WI.D)(),
        EI = (0, rI.useRef)(null);
      return (0, ZI.jsx)(AJ, {
        open: pI.open,
        onDismiss: JI.dismiss,
        title: mI("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ZI.jsxs)("div", {
          ref: EI,
          className: "GreenvilleMapFrame",
          children: [(0, ZI.jsx)(qm, {
            controller: iI,
            full: !0
          }), (0, ZI.jsx)(cm, {
            frame: EI,
            nav: iI
          })]
        })
      })
    }

    function cm(II) {
      let {
        frame: JI,
        nav: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)(), mI = (0, Cr.b)(JI, !0, "", 1);
      return (0, rI.useEffect)((() => {
        iI.setFullMapZoom(mI.view)
      }), [iI, mI.view]), (0, ZI.jsx)(nr.b, {
        zoom: mI,
        zoomInLabel: pI("greenvilleGame:mapZoomIn"),
        zoomOutLabel: pI("greenvilleGame:mapZoomOut")
      })
    }
    var nm = iI(2046);

    function Cm(II) {
      let {
        controller: JI,
        onOpen: iI
      } = II;
      const [pI, mI] = (0, rI.useState)((() => JI.isMapShown()));
      (0, HI.d)(Br, (() => {
        mI(JI.isMapShown())
      }));
      const EI = (0, XI.c)(),
        {
          isTouchScreen: gI
        } = (0, VI.o)(["isTouchScreen"]),
        {
          t: wI
        } = (0, WI.D)(),
        [MI, uI] = (0, rI.useState)(null);
      return function(II) {
        (0, rI.useLayoutEffect)((() => {
          if (!II) return;
          const JI = II.closest(".GreenvilleHudColumnStack"),
            iI = new ResizeObserver((() => {
              II.offsetWidth > 0 && JI.style.setProperty("--greenville-map-width", `${II.offsetWidth}px`)
            }));
          return iI.observe(II), () => {
            iI.disconnect()
          }
        }), [II])
      }(MI), (0, ZI.jsx)("div", {
        className: PI()("GreenvilleNavRoom", {
          Hidden: EI || !pI
        }),
        children: (0, ZI.jsxs)(iJ.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: uI,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": wI("greenvilleGame:map"),
          ...(0, nm.h)(iI, "pointerup"),
          onMouseDown: II => {
            II.preventDefault()
          },
          children: [(0, ZI.jsx)(qm, {
            controller: JI
          }), (0, ZI.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [gI && (0, ZI.jsx)(ZJ.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !gI && (0, ZI.jsx)(bI.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const Fm = iI.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Nm = iI.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Am = {
        area: sr,
        imageUrl: Fm,
        city: !0
      },
      Vm = {
        area: Sr,
        imageUrl: Nm,
        city: !1
      };

    function bm(II) {
      return II >= 75 ? "face-smile" : II >= 50 ? "face-diagonal-mouth" : II >= 25 ? "face-worried" : "face-dizzy"
    }

    function Wm(II) {
      const JI = Math.round(II);
      return `${JI>0?"+":""}${JI}%`
    }

    function Gm(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(ep, null);
      const iI = JI.getMood();
      return iI ? (0, ZI.jsx)(DI.f, {
        placement: "statBars",
        children: (0, ZI.jsx)(jm, {
          mood: iI
        })
      }) : null
    }

    function jm(II) {
      let {
        mood: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)(), pI = function(II) {
        const [, JI] = (0, rI.useState)(0);
        return (0, rI.useEffect)((() => {
          const iI = II - performance.now();
          if (iI <= 0) return;
          const pI = window.setTimeout((() => {
            JI((II => II + 1))
          }), iI);
          return () => {
            window.clearTimeout(pI)
          }
        }), [II]), II > performance.now()
      }(JI.restedEndsAt), {
        energy: mI,
        breakEvenEnergy: EI,
        luckPercent: gI
      } = JI, wI = null !== gI && void 0 !== gI ? gI : JI.earningsPercent;
      return (0, ZI.jsxs)("div", {
        className: PI()("GreenvilleMoodChip", {
          Exhausted: mI < 25,
          Rested: pI,
          Tired: !pI && mI < EI && mI >= 25,
          Drained: !pI && mI < 25
        }),
        role: "img",
        "aria-label": iI("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(mI)
        }),
        children: [(0, ZI.jsx)(ZJ.d, {
          name: bm(mI),
          className: "GreenvilleMoodChipFace"
        }), pI && (0, ZI.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: iI("greenvilleGame:moodRestedGlyph")
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${EI}%`
          },
          children: [(0, ZI.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ZI.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,mI))/100})`
              }
            })
          }), (0, ZI.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === gI && (0, ZI.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ZI.jsx)(LI.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ZI.jsxs)("span", {
          className: PI()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(wI) > 0,
            Negative: Math.round(wI) < 0
          }),
          children: [null !== gI && (0, ZI.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: iI("greenvilleGame:luck")
          }), Wm(wI)]
        }), JI.adBoosted && (0, ZI.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ZI.jsx)(ZJ.d, {
            name: "bolt"
          })
        })]
      })
    }

    function om(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(kp, null);
      const iI = JI.getPlace();
      return "hudHome" !== (null === iI || void 0 === iI ? void 0 : iI.kind) || null === iI.runStartedAt ? null : (0, ZI.jsx)(DI.f, {
        placement: "topCentre",
        children: (0, ZI.jsx)(fm, {
          startedAt: iI.runStartedAt
        })
      })
    }

    function fm(II) {
      let {
        startedAt: JI
      } = II;
      const iI = Math.max(0, Math.floor(-(0, Jr.g)(JI)));
      return (0, ZI.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ZI.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(iI / 60), ":", String(iI % 60).padStart(2, "0")]
        })
      })
    }
    const sm = "greenvilleSmugglerView",
      tm = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Sm extends XJ {
      constructor(II, JI, iI, pI) {
        super(tm, II, JI), this.onBought = pI, this.purchases = void 0, this.day = 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.buy = II => {
          const JI = this.getView();
          JI.open && this.purchases.isEmpty() && !JI.soldOutSlots.includes(II) && this.purchases.push([this.day, II])
        }, this.purchases = new DJ(((II, JI) => {
          let [pI, rI] = II;
          iI(pI, rI, JI)
        }), (() => {}))
      }
      jx(II) {
        if ("close" === II[0]) return void this.close();
        const [JI, iI, pI, rI, mI, EI] = II;
        null !== EI && this.purchases.takeAnswer(EI[0]);
        const gI = this.getView();
        if ("update" === JI && !gI.open) return;
        this.day = iI;
        const wI = pI.findIndex(((II, JI) => !mI.includes(JI)));
        let MI = "update" === JI ? gI : tm;
        if (null !== EI) {
          const [, II, JI] = EI;
          MI = {
            statusKey: null === II ? JI : "greenvilleGame:smugglerBought",
            boughtSlot: II
          }
        }
        const uI = {
          open: !0,
          deals: pI,
          soldOutSlots: mI,
          selected: gI.open ? gI.selected : Math.max(0, wI),
          rotatesAtMs: Date.now() + rI,
          statusKey: MI.statusKey,
          boughtSlot: MI.boughtSlot
        };
        "open" === JI ? this.show(uI) : this.set(uI), null !== EI && null !== EI[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Tm = iI(67250);
    const dm = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function am(II) {
      let {
        deal: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)(), [pI, rI] = JI;
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(FJ, {
          item: pI
        }), rI > 1 && ` ${iI("greenvilleGame:smugglerAmount",{amount:rI})}`]
      })
    }

    function Om(II, JI) {
      return II.boughtSlot === JI ? "bought" : II.soldOutSlots.includes(JI) ? "soldOut" : "forSale"
    }

    function Ym(II) {
      let [, , JI, iI] = II;
      return JI < iI
    }

    function Rm(II) {
      let {
        state: JI,
        deal: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: ["bought" === JI && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pI("greenvilleGame:smugglerJustBought")
        }), "soldOut" === JI && (0, ZI.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: pI("greenvilleGame:smugglerSoldOut")
        }), "forSale" === JI && Ym(iI) && (0, ZI.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, ZI.jsx)(ZJ.d, {
            name: "cloud-fog"
          }), pI("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Qm = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Um(II) {
      let {
        view: JI,
        gold: iI,
        controller: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), mI = JI.selected, EI = JI.deals[mI], [gI, , wI, MI] = EI, uI = Om(JI, mI), xI = wI > iI;
      return (0, ZI.jsxs)(GJ, {
        icon: (0, ZI.jsx)(NJ, {
          item: gI
        }),
        name: (0, ZI.jsx)(am, {
          deal: EI
        }),
        badges: (0, ZI.jsx)(Rm, {
          state: uI,
          deal: EI
        }),
        children: [(0, ZI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ZI.jsxs)("div", {
            children: [(0, ZI.jsx)("dt", {
              children: rI("greenvilleGame:smugglerPrice")
            }), (0, ZI.jsx)("dd", {
              children: (0, ZI.jsx)(ii, {
                amount: wI,
                fullAmount: "forSale" === uI ? MI : wI,
                held: "forSale" === uI ? iI : void 0
              })
            })]
          })
        }), (0, ZI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === uI && xI && (0, ZI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: rI("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, ZI.jsx)(KJ.p, {
            disabled: "forSale" !== uI || xI,
            onClick: () => {
              pI.buy(mI)
            },
            children: rI(Qm[uI])
          })]
        })]
      })
    }

    function lm(II) {
      var JI;
      let {
        controller: iI
      } = II;
      const pI = (0, HI.h)(sm, iI.getView()),
        rI = EJ(),
        {
          t: mI
        } = (0, WI.D)(),
        EI = (0, Tm.c)(dm, pI.rotatesAtMs, pI.open);
      return 0 === pI.deals.length ? null : (0, ZI.jsxs)(AJ, {
        open: pI.open,
        onDismiss: iI.dismiss,
        title: mI("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, ZI.jsx)(mi, {
          children: (0, ZI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: EI
          })
        }),
        status: {
          speaker: mI("greenvilleGame:smugglerName"),
          line: mI(null !== (JI = pI.statusKey) && void 0 !== JI ? JI : "greenvilleGame:smugglerIntro")
        },
        children: [(0, ZI.jsx)(bJ, {
          roomy: !0,
          children: pI.deals.map(((II, JI) => {
            const [mI, , EI] = II, gI = Om(pI, JI);
            return (0, ZI.jsxs)(WJ, {
              icon: (0, ZI.jsx)(NJ, {
                item: mI
              }),
              name: (0, ZI.jsx)(am, {
                deal: II
              }),
              selected: JI === pI.selected,
              locked: "soldOut" === gI,
              className: PI()("GreenvilleSmugglerPocket", {
                Bought: "bought" === gI
              }),
              onSelect: () => {
                iI.select(JI)
              },
              children: [(0, ZI.jsx)(Rm, {
                state: gI,
                deal: II
              }), (0, ZI.jsx)(ii, {
                amount: EI,
                held: "forSale" === gI ? rI : void 0,
                inTile: !0
              })]
            }, JI)
          }))
        }), (0, ZI.jsx)(Um, {
          view: pI,
          gold: rI,
          controller: iI
        })]
      })
    }
    var zm = iI(42503);
    const Bm = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      IE = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function JE(II) {
      return II ? `${II.number}|${II.street.name}` : ""
    }

    function iE(II) {
      let {
        address: JI,
        large: iI,
        rootRef: pI
      } = II;
      const mI = function(II) {
          switch (II.kind) {
            case "junction":
              return [{
                street: II.along,
                number: null
              }, {
                street: II.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: II.street,
                number: II.number
              }, null];
            case "street":
              return [{
                street: II.street,
                number: II.block
              }, null]
          }
        }(JI),
        EI = iI && "plot" === JI.kind ? JI.neighbourhood : null,
        gI = (0, rI.useRef)(null),
        wI = (0, rI.useRef)(null),
        MI = (0, rI.useRef)(mI),
        xI = (0, rI.useRef)({
          large: iI,
          top: 0,
          height: 0
        }),
        kI = (0, rI.useRef)([]),
        eI = (0, rI.useRef)(null);
      (0, rI.useLayoutEffect)((() => {
        const II = MI.current;
        if (MI.current = mI, (0, uI.b)()) return;
        const JI = [];
        if (JE(II[0]) !== JE(mI[0]) && JI.push(gI.current.animate(Bm, {
            duration: 180,
            easing: "ease-out"
          })), mI[1] && !II[1] && JI.push(wI.current.animate(IE, {
            duration: 220,
            easing: "ease-out"
          })), JI.length > 0) {
          for (const II of kI.current) II.cancel();
          kI.current = JI
        }
      }), [JE(mI[0]), JE(mI[1])]), (0, rI.useLayoutEffect)((() => {
        var II;
        const JI = pI.current,
          rI = xI.current;
        xI.current = {
          large: iI,
          top: JI.offsetTop,
          height: JI.offsetHeight
        }, rI.large === iI || 0 === rI.height || 0 === JI.offsetHeight || (0, uI.b)() || (null === (II = eI.current) || void 0 === II || II.cancel(), eI.current = JI.animate([{
          transform: `translateY(${rI.top-JI.offsetTop}px) scale(${rI.height/JI.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [iI, EI, JE(mI[0]), JE(mI[1])]), (0, rI.useEffect)((() => {
        const II = pI.current,
          JI = new ResizeObserver((() => {
            xI.current = {
              ...xI.current,
              top: II.offsetTop,
              height: II.offsetHeight
            }
          }));
        return JI.observe(II.parentElement), () => {
          var II;
          JI.disconnect();
          for (const JI of kI.current) JI.cancel();
          null === (II = eI.current) || void 0 === II || II.cancel()
        }
      }), [pI]);
      const [DI, LI] = mI;
      return (0, ZI.jsxs)("div", {
        ref: pI,
        className: PI()("GreenvilleNavSign", {
          Large: iI
        }),
        children: [(0, ZI.jsxs)(iJ.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== EI && (0, ZI.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: EI
          }), (0, ZI.jsx)(pE, {
            blade: DI,
            textRef: gI
          })]
        }), LI && (0, ZI.jsx)(iJ.d, {
          level: 3,
          ref: wI,
          className: "GreenvilleNavBlade",
          children: (0, ZI.jsx)(pE, {
            blade: LI
          })
        })]
      })
    }

    function pE(II) {
      let {
        blade: JI,
        textRef: iI
      } = II;
      return (0, ZI.jsxs)("span", {
        ref: iI,
        className: "GreenvilleNavBladeText",
        children: [null !== JI.number && (0, ZI.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: JI.number
        }), (0, ZI.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [JI.street.shortName, " ", (0, ZI.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: JI.street.suffix
          })]
        })]
      })
    }
    const rE = "4rem",
      mE = `translateY(${rE}) scale(1.4)`,
      EE = [{
        transform: mE,
        opacity: 0
      }, {
        transform: mE,
        opacity: 1,
        offset: .12
      }, {
        transform: mE,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      gE = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function wE(II) {
      var JI;
      let {
        controller: iI,
        nav: pI
      } = II;
      (0, HI.h)(kp, null), (0, HI.h)(Br, null);
      const {
        t: mI
      } = (0, WI.D)(), EI = (0, XI.c)(), gI = (0, rI.useRef)(null), wI = (0, rI.useRef)(null), MI = (0, rI.useRef)(null), xI = (0, rI.useRef)(null), kI = (0, rI.useRef)(null), eI = (0, rI.useRef)(null), PI = (0, Ji.n)("hiddenPlayerNames"), [LI, qI] = (0, rI.useState)(null), {
        top: hI,
        bottom: KI,
        belowToasts: yI
      } = (0, zm.E)(LI, LI, !1, !0), cI = iI.getPlace(), nI = pI.getAddress(), CI = pI.isInSewers(), FI = cI && function(II, JI, iI, pI, rI) {
        if (pI) return {
          key: "sewers",
          name: II("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (JI.kind) {
          case "hudTown":
            return "city" !== JI.place ? {
              key: JI.place,
              name: II(`greenvilleGame:${JI.place}`),
              eyebrow: null
            } : "tile" === iI.kind ? {
              key: `place|${Vp[iI.district]}`,
              name: Vp[iI.district],
              eyebrow: null
            } : "outside" === iI.kind ? {
              key: "city|outside",
              name: II("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const iI = op(II, JI.place);
            return {
              key: `place|${iI}`,
              name: iI,
              eyebrow: null
            }
          }
          case "hudHome": {
            const iI = JI.isOwner ? II("greenvilleGame:placeYourHouse") : II("greenvilleGame:homePlayersHouse", {
                player: (0, hp.d)(JI.ownerName, rI)
              }),
              pI = `home|${JI.ownerName}|${JI.houseName}`;
            return null === JI.houseName ? {
              key: pI,
              name: iI,
              eyebrow: null
            } : {
              key: pI,
              name: JI.houseName,
              eyebrow: iI
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: II("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(mI, cI, nI, CI, PI), NI = FI ? FI.key : null;
      (0, rI.useLayoutEffect)((() => {
        var II, JI, iI, pI;
        if (null === NI) return null === (iI = xI.current) || void 0 === iI || iI.cancel(), void(null === (pI = kI.current) || void 0 === pI || pI.cancel());
        if (gI.current === NI) return;
        if (gI.current = NI, EI) return;
        const rI = (0, uI.b)();
        null === (II = xI.current) || void 0 === II || II.cancel(), xI.current = wI.current.animate(rI ? gE : EE, {
          duration: rI ? 400 : 2200
        }), null === (JI = kI.current) || void 0 === JI || JI.cancel(), !rI && MI.current && (kI.current = MI.current.animate(function(II) {
          const JI = `0 calc(${rE} + ${(1.4-1)*II}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: JI,
            offset: .12
          }, {
            translate: JI,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(wI.current.offsetHeight), {
          duration: 2200
        }))
      }), [NI]), (0, rI.useLayoutEffect)((() => () => {
        var II, JI;
        null === (II = xI.current) || void 0 === II || II.cancel(), null === (JI = kI.current) || void 0 === JI || JI.cancel(), DI.s.set(null)
      }), []);
      const AI = LI && KI;
      if ((0, rI.useLayoutEffect)((() => {
          DI.s.set(AI)
        }), [AI]), !cI) return null;
      let VI = "outside" === nI.kind || CI ? null : nI;
      return !FI || "plot" !== nI.kind && "tile" !== nI.kind ? FI && VI && (null === (JI = eI.current) || void 0 === JI ? void 0 : JI.key) === FI.key && (VI = eI.current.address) : eI.current = {
        key: FI.key,
        address: nI
      }, (0, ZI.jsxs)("div", {
        ref: qI,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === hI ? void 0 : `${hI}px`,
          "--greenville-toasts-clearance": null === yI ? void 0 : `${yI}px`
        },
        children: [FI && (0, ZI.jsx)(ME, {
          title: FI,
          tagRef: wI,
          job: CI || "hudJob" !== cI.kind ? null : cI,
          home: CI || "hudHome" !== cI.kind ? null : cI,
          sewers: CI
        }), VI && (0, ZI.jsx)(iE, {
          address: VI,
          large: !FI,
          rootRef: MI
        })]
      })
    }

    function ME(II) {
      let {
        title: JI,
        tagRef: iI,
        job: pI,
        home: rI,
        sewers: mI
      } = II;
      return (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        ref: iI,
        className: PI()("GreenvillePlaceTag", {
          Sewers: mI
        }),
        role: "status",
        children: [null !== JI.eyebrow && (0, ZI.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: JI.eyebrow
        }), (0, ZI.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: JI.name
        }), pI && (0, ZI.jsx)(uE, {
          job: pI
        }), rI && (0, ZI.jsx)(kE, {
          home: rI
        })]
      })
    }

    function uE(II) {
      let {
        job: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)(), {
        level: pI,
        expInto: rI,
        expNeeded: mI
      } = JI, EI = 0 === mI;
      return (0, ZI.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ZI.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ZI.jsx)(LI.e, {
            itemName: Gp[JI.job],
            amount: 0
          })
        }), (0, ZI.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: iI("greenvilleGame:levelShort", {
            level: pI
          })
        }), (0, ZI.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": EI ? 100 : Math.round(rI / mI * 100),
          children: (0, ZI.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${EI?1:Math.min(1,rI/mI)})`
            }
          })
        }), !EI && (0, ZI.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, IJ.e)(rI), "/", (0, IJ.e)(mI)]
        }), EI && (0, ZI.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: iI("greenvilleGame:levelMax")
        }), null !== JI.status && (0, ZI.jsx)(xE, {
          status: JI.status
        })]
      })
    }

    function xE(II) {
      let {
        status: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      switch (JI.kind) {
        case "hudTier":
          return (0, ZI.jsxs)("span", {
            className: PI()("GreenvillePlaceChip", {
              Locked: JI.locked
            }),
            children: [JI.locked && (0, ZI.jsx)(ZJ.d, {
              name: "lock"
            }), iI(`greenvilleGame:${JI.tierKey}`)]
          });
        case "hudBay":
          return (0, ZI.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [iI("greenvilleGame:demolitionBayObject", {
              material: iI(`greenvilleGame:${JI.materialKey}`),
              object: iI(`greenvilleGame:${JI.objectKey}`)
            }), (0, ZI.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ZI.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${JI.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ZI.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: iI("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ZI.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: iI("greenvilleGame:farmGoldenChance", {
              percent: JI.goldenPercent
            })
          })
      }
    }

    function kE(II) {
      let {
        home: JI
      } = II;
      const {
        t: iI
      } = (0, WI.D)();
      return JI.pvp || JI.parkour || !JI.visitorsAllowed ? (0, ZI.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [JI.pvp && (0, ZI.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: iI("greenvilleGame:houseChipPvp")
        }), JI.parkour && (0, ZI.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: iI("greenvilleGame:houseChipParkour")
        }), !JI.visitorsAllowed && (0, ZI.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ZI.jsx)(ZJ.d, {
            name: "lock"
          }), iI("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const eE = "greenvilleTutorialView",
      PE = "target",
      DE = "home",
      LE = eJ.b + 1e4,
      XE = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function HE(II) {
      return null === II ? "" : "jobs" === II.kind ? II.kind : `${II.owner}|${II.lineKey}|${II.action}`
    }
    class qE {
      constructor(II, JI, iI, pI, rI) {
        this.markers = II, this.Mx = JI, this.send = iI, this.celebrate = pI, this.nav = rI, this.view = XE, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = II => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: II
          })
        }, this.skip = II => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: II
          })
        }, this.Le = II => {
          const JI = this.view.picker;
          null === JI || JI.movingIn || II === this.getLatestHouse() || (this.tries.push(II), this.set({
            ...this.view,
            picker: {
              ...JI,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const II = this.view.picker;
          null === II || II.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, LE), this.set({
            ...this.view,
            picker: {
              ...II,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const II = this.view.picker;
          null !== II && this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const II = this.view.picker;
          null !== II && void 0 !== II && II.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new DJ(((II, JI) => {
          iI({
            tutorialAction: "try",
            tutorialHouse: II,
            greenvilleHouseTryRequestId: JI
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      jx(II) {
        switch (II[0]) {
          case "tutCard": {
            const [, JI, iI, pI, rI, mI, EI, gI, wI] = II;
            this.setCard({
              kind: "step",
              owner: JI,
              lineKey: iI,
              byDevice: pI,
              count: rI,
              goal: mI,
              action: EI,
              target: gI && {
                x: gI[0],
                y: gI[1],
                z: gI[2],
                labelKey: gI[3]
              },
              skippable: wI
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: II[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var JI;
            const [, iI, pI, rI] = II, mI = this.view.picker;
            null !== rI && this.tries.takeAnswer(rI), this.confirmedHouse = pI, this.set({
              ...this.view,
              picker: {
                houses: iI.map((II => {
                  let [JI, iI, pI] = II;
                  return {
                    schemName: JI,
                    icon: iI,
                    titleKey: pI
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (JI = null === mI || void 0 === mI ? void 0 : mI.movingIn) && void 0 !== JI && JI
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
            this.celebrate(II[1], II[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: II[1]
            })
        }
      }
      getTarget() {
        const II = this.view.card;
        return "step" === (null === II || void 0 === II ? void 0 : II.kind) ? II.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const II = this.nav.getHomeGate(),
          JI = this.getTarget();
        return null === II || JI && Math.hypot(JI.x - II[0], JI.z - II[1]) < 12 ? null : II
      }
      frame(II, JI) {
        if (this.markers.setRender(II), !this.markers.hasMarkers()) return;
        const iI = this.getTarget();
        iI && this.markers.update(PE, iI.x, iI.y + 1, iI.z, JI);
        const pI = JI && this.getShownHome();
        pI && this.markers.update(DE, pI[0], 2, pI[1], JI)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(II) {
        HE(II) !== HE(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: II
        });
        const JI = this.getTarget();
        this.nav.setGoal(JI && {
          x: JI.x,
          z: JI.z
        })
      }
      set(II) {
        this.view = II, this.Mx(II)
      }
      press(II) {
        const JI = JSON.stringify(II);
        this.pressed.has(JI) || (this.pressed.set(JI, setTimeout((() => {
          this.pressed.delete(JI)
        }), 3e3)), this.send(II))
      }
      forgetPresses() {
        for (const II of this.pressed.values()) clearTimeout(II);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var II;
        return null !== (II = this.tries.getPending().at(-1)) && void 0 !== II ? II : this.confirmedHouse
      }
    }
    const hE = "GreenvilleHousePickerTitle";

    function ZE() {}

    function KE(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(eE, null);
      const iI = JI.getView().picker;
      return (0, ZI.jsx)(CJ.c, {
        show: null !== iI,
        forcePointerUnlock: null !== iI,
        close: ZE,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== iI && (0, ZI.jsx)(yE, {
          picker: iI,
          controller: JI
        })
      })
    }

    function yE(II) {
      let {
        picker: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(iJ.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": hE,
        children: [(0, ZI.jsx)("h2", {
          id: hE,
          className: "GreenvilleHousePickerTitle",
          children: pI("greenvilleGame:tutPickerTitle")
        }), (0, ZI.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: JI.houses.map((II => {
            let {
              schemName: rI,
              icon: mI,
              titleKey: EI
            } = II;
            const gI = rI === JI.selected;
            return (0, ZI.jsxs)("button", {
              type: "button",
              className: PI()("GreenvilleHousePickerHouse", {
                Selected: gI
              }),
              "aria-pressed": gI,
              disabled: JI.movingIn,
              "data-pad-default-focus": gI || void 0,
              onClick: () => {
                iI.Le(rI)
              },
              children: [(0, ZI.jsx)("img", {
                src: `/textures/games/greenville/${mI}`,
                alt: "",
                draggable: !1
              }), (0, ZI.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: pI(`greenvilleGame:${EI}`)
              })]
            }, rI)
          }))
        }), (0, ZI.jsx)(KJ.p, {
          className: "GreenvilleHousePickerMoveIn",
          loading: JI.movingIn,
          onClick: iI.moveIn,
          children: pI("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var cE = iI(66903),
      nE = iI(2228),
      CE = iI(3093),
      FE = iI(6692);

    function NE(II, JI, iI, pI, mI) {
      const EI = mI ? null : pI,
        {
          isTouchScreen: gI
        } = (0, VI.o)(["isTouchScreen"]),
        wI = (0, XI.c)(),
        MI = (0, rI.useRef)(1 / 0),
        uI = JI => () => performance.now() >= MI.current && !(0, nE.v)() && null === II.getView().picker && (JI(), !0),
        xI = !gI && !wI && (null !== iI || null !== EI),
        kI = (0, FE.f)("hudCard", xI ? {
          yes: iI && uI(iI),
          no: EI && uI(EI)
        } : null);
      return (0, rI.useLayoutEffect)((() => {
        MI.current = kI ? performance.now() + CE.v : 1 / 0
      }), [kI, JI]), kI
    }

    function AE(II) {
      let {
        keyCode: JI
      } = II;
      return (0, ZI.jsx)(bI.d, {
        className: "GreenvilleTutorialCardKey",
        keyCode: JI,
        padHidesKey: !0
      })
    }
    const VE = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      bE = new qp.d;

    function WE() {
      const [II, JI] = (0, rI.useState)(null);
      return (0, rI.useLayoutEffect)((() => II ? bE.claim(II) : void 0), [II]), (0, ZI.jsx)("div", {
        ref: JI,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function GE(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(eE, null);
      const iI = (0, Hp.n)(Xp.t),
        pI = (0, DI.v)("topCentre"),
        mI = (0, qp.g)(bE),
        EI = iI ? mI : pI,
        [gI] = (0, rI.useState)((() => {
          const II = document.createElement("div");
          return II.style.display = "contents", II
        }));
      (0, rI.useLayoutEffect)((() => {
        if (EI) return EI.append(gI), () => {
          gI.remove()
        }
      }), [EI, gI]);
      const wI = JI.getView().card;
      return EI && (0, AI.createPortal)((0, ZI.jsxs)(ZI.Fragment, {
        children: ["step" === (null === wI || void 0 === wI ? void 0 : wI.kind) && (0, ZI.jsx)(jE, {
          card: wI,
          controller: JI,
          wide: !iI
        }), "jobs" === (null === wI || void 0 === wI ? void 0 : wI.kind) && (0, ZI.jsx)(oE, {
          card: wI,
          controller: JI,
          wide: !iI
        })]
      }), gI)
    }

    function jE(II) {
      let {
        card: JI,
        controller: iI,
        wide: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), {
        isTouchScreen: mI
      } = (0, VI.o)(["isTouchScreen"]), EI = rI(`greenvilleGame:${JI.lineKey}${JI.byDevice&&mI?"Touch":""}`, {
        count: (0, IJ.e)(JI.count),
        goal: (0, IJ.e)(JI.goal),
        target: JI.target && rI(JI.target.labelKey)
      }), gI = JI.goal > 0, wI = JI.skippable ? () => {
        iI.skip(JI.owner)
      } : null, MI = sE(), uI = NE(iI, HE(JI), "go" === JI.action ? iI.go : null, wI, MI.compact), xI = "go" === JI.action && (0, ZI.jsxs)(KJ.p, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: iI.go,
        children: [rI("greenvilleGame:tutGo"), uI && (0, ZI.jsx)(AE, {
          keyCode: "KeyY"
        })]
      });
      return (0, ZI.jsx)(tE, {
        wide: pI,
        fold: MI,
        heading: (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: EI
          }), gI && (0, ZI.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, IJ.e)(Math.min(JI.count, JI.goal)), "/", (0, IJ.e)(JI.goal)]
          })]
        }),
        compactAction: xI,
        body: gI && (0, ZI.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ZI.jsx)("span", {
            style: {
              width: `${Math.min(100,100*JI.count/JI.goal)}%`
            }
          })
        }),
        actions: (xI || wI) && (0, ZI.jsxs)(ZI.Fragment, {
          children: [xI, wI && (0, ZI.jsx)(fE, {
            owner: JI.owner,
            skip: wI,
            showKey: uI
          })]
        })
      })
    }

    function oE(II) {
      let {
        card: JI,
        controller: iI,
        wide: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)(), mI = () => {
        iI.skip("guide")
      }, EI = sE(), gI = NE(iI, HE(JI), null, mI, EI.compact);
      return (0, ZI.jsx)(tE, {
        wide: pI,
        fold: EI,
        jobs: !0,
        heading: (0, ZI.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: rI("greenvilleGame:tutJobsTitle")
        }),
        body: (0, ZI.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: JI.places.map((II => (0, ZI.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ZI.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ZI.jsx)(LI.e, {
                itemName: Gp[VE[II]],
                amount: 0
              })
            }), (0, ZI.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: op(rI, II)
            }), (0, ZI.jsx)(KJ.p, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                iI.goTo(II)
              },
              children: rI("greenvilleGame:tutGo")
            })]
          }, II)))
        }),
        actions: (0, ZI.jsx)(fE, {
          owner: "guide",
          skip: mI,
          showKey: gI
        })
      })
    }

    function fE(II) {
      let {
        owner: JI,
        skip: iI,
        showKey: pI
      } = II;
      const {
        t: rI
      } = (0, WI.D)();
      return (0, ZI.jsxs)(KJ.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: iI,
        children: [rI("guide" === JI ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), pI && (0, ZI.jsx)(AE, {
          keyCode: "KeyX"
        })]
      })
    }

    function sE() {
      const II = (0, cE.f)(),
        [JI, iI] = (0, rI.useState)(!1);
      return {
        phone: II,
        expanded: JI,
        setExpanded: iI,
        compact: II && !JI
      }
    }

    function tE(II) {
      let {
        wide: JI,
        fold: {
          phone: iI,
          expanded: pI,
          setExpanded: rI,
          compact: mI
        },
        jobs: EI = !1,
        heading: gI,
        compactAction: wI,
        body: MI,
        actions: uI
      } = II;
      return (0, ZI.jsxs)(iJ.d, {
        level: 3,
        surface: "hud",
        className: PI()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: JI,
          Jobs: EI,
          Compact: mI
        }),
        children: [(0, ZI.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, ZI.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [iI && (0, ZI.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": pI,
              ...(0, nm.h)((() => {
                rI(!pI)
              }), "pointerup"),
              children: [gI, (0, ZI.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: pI ? "\u25b4" : "\u25be"
              })]
            }), !iI && gI, mI && wI]
          }), !mI && MI]
        }), !mI && uI && (0, ZI.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: uI
        })]
      })
    }

    function SE(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(eE, null), (0, HI.h)(Im, null);
      const {
        isTouchScreen: iI
      } = (0, VI.o)(["isTouchScreen"]), {
        t: pI
      } = (0, WI.D)(), rI = JI.getTarget(), mI = JI.getShownHome();
      return null === rI && null === mI ? null : (0, ZI.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== rI && (0, ZI.jsx)(Hr, {
          bind: JI.markers.bindMarker(PE),
          look: "house",
          label: pI(rI.labelKey),
          extra: iI && (0, ZI.jsx)(ZJ.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ZI.jsx)(ZJ.d, {
            name: "flag"
          })
        }), null !== mI && (0, ZI.jsx)(Hr, {
          bind: JI.markers.bindMarker(DE),
          look: "house",
          label: pI("greenvilleGame:tutMarkHome"),
          children: (0, ZI.jsx)(ZJ.d, {
            name: "house"
          })
        })]
      })
    }
    var TE = iI(67252),
      dE = iI(67259);
    class aE {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.muffle = iI, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), II.preloadSounds(["thunderRain"])
      }
      strike(II, JI, iI) {
        const pI = this.api.getCameraPosition(),
          rI = Math.hypot(pI[0] - II, pI[2] - JI);
        if (rI > 160) return;
        if ("underground" !== this.muffle()) {
          var mI;
          const II = .55 * (1 - .6 * rI / 160) * (iI ? .35 : 1);
          null === (mI = this.flashAnimation) || void 0 === mI || mI.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: II,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const EI = setTimeout((() => {
          this.thunders.delete(EI), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - rI / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), rI / 60 * 1e3);
        this.thunders.add(EI)
      }
      dispose() {
        var II;
        null === (II = this.flashAnimation) || void 0 === II || II.cancel(), this.flash.remove();
        for (const JI of this.thunders) clearTimeout(JI);
        this.thunders.clear()
      }
    }
    const OE = {
        rain: {
          style: dE.c,
          rate: .6
        },
        storm: {
          style: dE.c,
          rate: 1
        },
        snow: {
          style: {
            ...dE.d,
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
      YE = "greenvilleWeatherView";
    class RE {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.name = iI, this.sound = null, II.preloadSounds([iI])
      }
      set(II, JI) {
        0 === II ? this.stop() : this.sound ? this.sound.setRelativeVolume(II).setMuffle(JI) : this.sound = this.api.playSound(this.localPlayerId, this.name, II, 1, void 0, !0).setMuffle(JI)
      }
      stop() {
        var II;
        null === (II = this.sound) || void 0 === II || II.stop(), this.sound = null
      }
    }
    class QE {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.publishWeather = iI, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new aE(II, JI, (() => this.muffle())), this.rain = new RE(II, JI, "rainLoop"), this.roofPatter = new RE(II, JI, "rainOnRoofLoop"), II.prepareSoundMuffle("underground")
      }
      jx(II) {
        if ("weather" === II[0]) this.weather = II[1], this.publishWeather(this.weather);
        else if ("lightning" === II[0]) {
          var JI, iI;
          this.lightning.strike(II[1], II[2], null !== (JI = null === (iI = this.precipitation) || void 0 === iI ? void 0 : iI.isRoofed()) && void 0 !== JI && JI)
        } else this.inCabin = II[1]
      }
      getWeather() {
        return this.weather
      }
      frame(II, JI) {
        this.inSewers = JI;
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250);
        if (this.lastMs = iI, this.shown !== this.weather && 0 === this.strength) {
          var rI, mI;
          this.shown = this.weather;
          const II = null === (rI = OE[this.shown]) || void 0 === rI ? void 0 : rI.style;
          var EI;
          if (II && II !== (null === (mI = this.precipitation) || void 0 === mI ? void 0 : mI.style)) null === (EI = this.precipitation) || void 0 === EI || EI.dispose(), this.precipitation = new TE.e(this.api, II)
        }
        const gI = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = gI > this.strength ? Math.min(gI, this.strength + pI / 2e4) : Math.max(gI, this.strength - pI / 2e4);
        const wI = OE[this.shown];
        wI && this.precipitation.onAfterRender(II, this.strength * wI.rate);
        const MI = (null === wI || void 0 === wI ? void 0 : wI.style) === dE.c ? this.strength * wI.rate : 0;
        this.rain.set(.35 * MI, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * MI : 0, null)
      }
      dispose() {
        var II;
        null === (II = this.precipitation) || void 0 === II || II.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const UE = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      lE = {
        clear: UE,
        rain: {
          ...UE,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...UE,
          deliveryGold: 1.5
        },
        snow: {
          ...UE,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...UE,
          smugglerPrice: .75
        }
      },
      vE = {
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

    function zE(II) {
      let {
        controller: JI
      } = II;
      (0, HI.h)(YE, null);
      const {
        t: iI
      } = (0, WI.D)(), pI = JI ? JI.getWeather() : "clear";
      if ("clear" === pI) return null;
      const {
        modifier: rI,
        icon: mI,
        nameKey: EI,
        perkKey: gI,
        perk: wI
      } = vE[pI], MI = iI(gI, {
        percent: Math.round(100 * Math.abs(lE[pI][wI] - 1))
      });
      return (0, ZI.jsx)(DI.f, {
        placement: "statBars",
        children: (0, ZI.jsxs)("div", {
          className: PI()("GreenvilleWeatherChip", rI),
          role: "img",
          "aria-label": `${iI(EI)}: ${MI}`,
          children: [(0, ZI.jsx)(ZJ.d, {
            name: mI,
            className: "GreenvilleWeatherChipIcon"
          }), (0, ZI.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: MI
          })]
        })
      })
    }
    const BE = function(II, JI, iI, pI) {
      let uI, {
        localPlayerId: eI
      } = pI;
      const PI = new ap((II => {
          mI.p.Mx(dp, II)
        })),
        DI = new kI((II => {
          mI.p.Mx(xI, II)
        }), PI.holdFor),
        LI = {
          onGain: () => {
            uI.playSound(eI, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (II, JI) => {
            uI.playSound(eI, "pickUp", .3, 1 + .5 * II / Math.max(1, JI - 1))
          }
        },
        XI = [],
        HI = {
          open: II => {
            for (const JI of XI) JI !== II && JI.onMenuClosed();
            (0, wI.G)()
          },
          close: wI.n,
          dismiss: wI.p
        },
        qI = new yi((II => {
          mI.p.Mx(Zi, II)
        }), HI, ((II, JI) => {
          uI.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: II,
            greenvilleOreSellRequestId: JI
          })
        })),
        hI = new hJ((II => {
          mI.p.Mx(HJ, II)
        }), HI, ((II, JI) => {
          uI.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: II,
            greenvilleDemolitionPickRequestId: JI
          })
        })),
        ZI = new dJ((II => {
          mI.p.Mx(SJ, II)
        }), HI, ((II, JI) => {
          uI.sendMessageToServer("greenvilleGaragePick", {
            garageCar: II,
            greenvilleGaragePickRequestId: JI
          })
        })),
        KI = new Ir((II => {
          mI.p.Mx(vp, II)
        })),
        yI = new Pp((II => {
          mI.p.Mx(kp, II)
        }), (II => {
          mI.p.Mx(ep, II)
        })),
        cI = new pm(function(II) {
          return "profIsland" === II ? Vm : Am
        }(iI), (II => {
          mI.p.Mx(Br, II)
        }), (II => {
          mI.p.Mx(Im, II)
        }), (II => {
          mI.p.Mx(Jm, II)
        })),
        nI = new cr((II => {
          mI.p.Mx(Kr, II)
        }), HI, cI);
      let CI = null,
        FI = null,
        NI = null,
        AI = null;
      const VI = new BJ((II => {
          mI.p.Mx(vJ, II)
        }), (II => {
          mI.p.Mx(zJ, II)
        }), HI, (II => {
          uI.sendMessageToServer("greenvilleLumberAction", II)
        })),
        bI = new ai((II => {
          mI.p.Mx(Si, II)
        }), (II => {
          mI.p.Mx(Ti, II)
        }), HI, (II => {
          uI.sendMessageToServer("greenvilleFarmAction", II)
        })),
        WI = new Sm((II => {
          mI.p.Mx(sm, II)
        }), HI, ((II, JI, iI) => {
          uI.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: II,
            smugglerSlot: JI,
            greenvilleSmuggleRequestId: iI
          })
        }), (() => {
          (0, EI.b)(uI, eI)
        }));
      XI.push(qI, hI, ZI, VI, bI, WI, nI);
      let GI = null,
        jI = null,
        oI = null;
      return {
        onCreate: II => {
          uI = II, cI.start(II), CI = new Zr(KI), FI = new er(II, KI), AI = iI ? null : new QE(II, eI, (II => {
            mI.p.Mx(YE, II)
          })), NI = new qE(new MI.b(hr, "greenvilleGame:marketDistance"), (II => {
            mI.p.Mx(eE, II)
          }), (JI => {
            II.sendMessageToServer("greenvilleTutorialAction", JI)
          }), PI.celebrate, cI), GI = (0, wI.S)((0, rI.createElement)(rI.Fragment, null, (0, rI.createElement)(wE, {
            controller: yI,
            nav: cI
          }), (0, rI.createElement)(lI, {
            controller: DI
          }), (0, rI.createElement)(Qp, {
            controller: PI
          }), (0, rI.createElement)(Lr, {
            market: KI,
            markers: CI
          }), (0, rI.createElement)(SE, {
            controller: NI
          }), (0, rI.createElement)(KE, {
            controller: NI
          }), (0, rI.createElement)(pr, {
            controller: KI
          }), (0, rI.createElement)(GE, {
            controller: NI
          }), (0, rI.createElement)(Gm, {
            controller: yI
          }), (0, rI.createElement)(zE, {
            controller: AI
          }), (0, rI.createElement)(fp, {
            controller: yI
          }, (0, rI.createElement)(WE), (0, rI.createElement)(Cm, {
            controller: cI,
            onOpen: nI.open
          }), (0, rI.createElement)(uJ, {
            sounds: LI
          }), (0, rI.createElement)(xp, {
            controller: bI
          }), (0, rI.createElement)(mr, {
            controller: KI
          }), (0, rI.createElement)(qi, {
            controller: VI
          })), (0, rI.createElement)(om, {
            controller: yI
          })), {
            content: (0, rI.createElement)(rI.Fragment, null, (0, rI.createElement)(Fi, {
              controller: qI
            }), (0, rI.createElement)(tJ, {
              controller: hI
            }), (0, rI.createElement)(YJ, {
              controller: ZI
            }), (0, rI.createElement)(Hi, {
              controller: VI
            }), (0, rI.createElement)(wp, {
              controller: bI
            }), (0, rI.createElement)(lm, {
              controller: WI
            }), (0, rI.createElement)(ym, {
              controller: nI,
              nav: cI
            })),
            onClose: () => {
              for (const II of XI) II.onMenuClosed()
            }
          }), jI = (0, wI.N)(nI.open), oI = (0, gI.w)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: nI.open
          })
        },
        onClose: () => {
          var II;
          GI(), jI(), oI(), cI.dispose(), PI.dispose(), DI.dispose(), qI.dropPresses(), hI.dropPresses(), ZI.dropPresses(), CI.waypoints.dispose(), FI.dispose(), VI.dropPresses(), bI.dropPresses(), NI.dispose(), WI.dropPresses(), null === (II = AI) || void 0 === II || II.dispose()
        },
        onAfterRender: (II, JI) => {
          var iI;
          const pI = uI.getPositionView(eI);
          CI.frame(JI, pI), FI.frame(), NI.frame(JI, pI), cI.frame(JI, pI, uI.isLocalPlayerInVehicle()), null === (iI = AI) || void 0 === iI || iI.frame(JI.cameraPosition, cI.isInSewers())
        },
        onReceivedMessageFromServer: (II, JI) => {
          "greenvilleBackpack" === II ? DI.jx(JI) : "greenvilleOreBuyer" === II ? qI.jx(JI) : "greenvilleLumberMill" === II ? VI.jx(JI) : "greenvilleDemolition" === II ? hI.jx(JI) : "greenvilleGarage" === II ? ZI.jx(JI) : "greenvilleFarmBoard" === II ? bI.jx(JI) : "greenvilleSmuggler" === II ? WI.jx(JI) : "greenvilleMarket" === II ? KI.jx(JI) : "greenvilleHud" === II ? yI.jx(JI) : "greenvilleLevelUp" === II ? PI.jx(JI) : "greenvillePlots" === II ? cI.jx(JI) : "greenvilleMapMarkers" === II ? cI.receiveMarkers(JI) : "greenvilleTutorial" === II ? NI.jx(JI) : "greenvilleWeather" === II && AI.jx(JI)
        }
      }
    }
  },
  66752: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => mI
    });
    const pI = 1 / .6,
      rI = {
        kind: "smokePuff"
      };
    class mI {
      constructor(II, JI, iI) {
        this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, JI, iI) {
        var pI;
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iI === this.lastFrame) return !1;
        if (this.lastFrame = iI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
        return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
      }
      make(II, JI, iI) {
        if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
        const mI = II.createParticles(function(II, JI) {
          var iI;
          const [
            [mI, EI, gI],
            [wI, MI, uI]
          ] = II.colours, [xI, kI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, eI = {
            minColor: [mI, EI, gI, xI],
            maxColor: [wI, MI, uI, kI]
          }, PI = [{
            timeFraction: 0,
            ...eI
          }];
          return II.hold && PI.push({
            timeFraction: II.hold,
            ...eI
          }), PI.push({
            timeFraction: 1,
            minColor: [mI, EI, gI, 0],
            maxColor: [wI, MI, uI, 0]
          }), {
            texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
            capacity: JI,
            minLifeTime: II.life[0] / pI,
            maxLifeTime: II.life[1] / pI,
            minEmitPower: II.power[0] * pI,
            maxEmitPower: II.power[1] * pI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * pI * pI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: PI,
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: JI,
          half: this.half
        });
        return mI.isLive() ? (this.retryFrames = 0, this.particles = mI, mI) : (mI.dispose(), this.failedFrame = iI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  67252: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(114);
    class rI {
      constructor(II, JI) {
        this.api = II, this.style = JI, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pI.isMobile)() ? JI.touch : JI.desktop;
        const {
          half: iI,
          low: rI,
          high: mI
        } = JI.box;
        this.boxHalfExtents = [iI, (mI - rI) / 2, iI]
      }
      onAfterRender(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250) / 1e3;
        this.lastMs = iI;
        const {
          half: rI,
          low: mI,
          high: EI
        } = this.style.box, gI = Math.hypot(II[0] - this.last[0], II[1] - this.last[1], II[2] - this.last[2]) > rI;
        if (this.last[0] = II[0], this.last[1] = II[1], this.last[2] = II[2], gI && this.dispose(), (gI || iI >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iI + 250, this.roofed = this.hasRoof(II)), !this.api.particlesEnabled()) return void this.dispose();
        const wI = this.tier.perS * JI;
        if (this.roofed || wI <= 0) return void(this.budget = 0);
        const MI = this.at;
        let uI;
        MI[0] = II[0], MI[1] = II[1] + (mI + EI) / 2, MI[2] = II[2], this.system ? (this.budget = Math.min(this.budget + wI * pI, wI / 4), uI = Math.floor(this.budget), this.budget -= uI) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: MI,
          half: this.boxHalfExtents
        }), uI = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), uI > 0 && (this.system.moveTo(MI, this.boxHalfExtents), this.system.emit(uI))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      hasRoof(II) {
        let [JI, iI, pI] = II;
        const rI = Math.floor(JI),
          mI = Math.floor(pI);
        let EI = 0;
        for (let gI = Math.floor(iI) + 1; gI <= Math.floor(iI) + this.style.box.high; gI++)
          if (EI = this.api.isSolidToPlayerBlockId(this.api.getBlockId(rI, gI, mI)) ? EI + 1 : 0, EI >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  67178: (II, JI, iI) => {
    function pI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    iI.d(JI, {
      d: () => pI
    })
  },
  67259: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => wI
    });
    var pI = iI(4034),
      rI = iI(66752);

    function mI(II, JI, iI, pI) {
      let [rI, mI, EI] = II;
      return [{
        timeFraction: 0,
        minColor: [rI, mI, EI, 0]
      }, {
        timeFraction: iI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: pI,
        minColor: [rI, mI, EI, JI]
      }, {
        timeFraction: 1,
        minColor: [rI, mI, EI, 0]
      }]
    }
    const EI = [8, 12],
      gI = .3,
      wI = {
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
          minLifeTime: EI[0] / rI.b,
          maxLifeTime: EI[1] / rI.b,
          minEmitPower: 1.1 * rI.b * .8,
          maxEmitPower: 1.1 * rI.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [gI, -1, gI],
          colorGradients: mI([245, 250, 255], .9, .12, .85),
          blendMode: pI.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      MI = [.9, 1.2],
      uI = [.04, .1],
      xI = {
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
          minLifeTime: MI[0] / rI.b,
          maxLifeTime: MI[1] / rI.b,
          minEmitPower: 14 * rI.b * .9,
          maxEmitPower: 14 * rI.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [uI[0], -1, uI[0]],
          dir2: [uI[1], -1, uI[1]],
          colorGradients: mI([190, 210, 235], .6, .08, .9),
          blendMode: pI.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66903: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => gI,
      g: () => EI
    });
    var pI = iI(1189);
    const rI = "(max-height: 420px), (max-width: 650px)";

    function mI() {
      return (0, pI.d)(rI)
    }

    function EI(II) {
      return (0, pI.i)(rI, II)
    }

    function gI() {
      return (0, pI.e)(rI)
    }
  },
  66908: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    const pI = new WeakMap;

    function rI(II) {
      let JI = pI.get(II);
      return JI || (JI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, pI.set(II, JI)), JI
    }

    function mI(II, JI) {
      const iI = rI(II);
      iI.hidden !== JI && (iI.hidden = JI, II.hidden = JI)
    }

    function EI(II, JI, iI) {
      const pI = rI(II);
      pI.x === JI && pI.y === iI || (pI.x = JI, pI.y = iI, II.style.translate = `${JI}vw ${iI}vh`)
    }
  },
  43417: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      d: () => EI
    });
    var pI = iI(12989);
    const rI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      mI = [150, 150, 150],
      EI = -2147483648;
    class gI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var JI, iI, EI, gI, wI;
        const MI = this.byId.get(II);
        if (void 0 !== MI) return MI;
        const uI = null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : "",
          xI = uI.split("|")[0],
          kI = null !== (EI = this.averages[uI]) && void 0 !== EI ? EI : this.averages[xI],
          eI = null !== (gI = null !== (wI = null === kI || void 0 === kI ? void 0 : kI[0]) && void 0 !== wI ? wI : rI[xI]) && void 0 !== gI ? gI : 0 === (null === kI || void 0 === kI ? void 0 : kI.length) ? null : mI;
        return this.byId.set(II, eI), eI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let JI = 1; JI < 65536; JI++) void 0 !== pI.e[JI] && null !== this.get(JI) && (II[JI] = 1);
        return II
      }
      drawPixel(II, JI, iI, pI, rI, mI) {
        const gI = function(II, JI, iI) {
            const pI = II - JI + (II - iI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pI))
          }(pI, rI === EI ? pI : rI, mI === EI ? pI : mI),
          wI = this.get(iI);
        II[JI] = wI[0] * gI, II[JI + 1] = wI[1] * gI, II[JI + 2] = wI[2] * gI, II[JI + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);