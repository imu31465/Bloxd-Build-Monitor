export const id = 23;
export const ids = [23];
export const modules = {
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  42466: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      g: () => OU
    });
    var nU = eU(70);

    function FU(UU) {
      return KU(UU, TU)
    }

    function OU(UU) {
      return KU(UU, wU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function KU(UU, jU) {
      const [, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        if (0 === UU) return;
        const nU = window.setInterval((() => {
          const nU = jU(UU);
          eU((jU => (null === jU || void 0 === jU ? void 0 : jU.endsAt) === UU && jU.value === nU ? jU : {
            endsAt: UU,
            value: nU
          }))
        }), 250);
        return () => {
          window.clearInterval(nU)
        }
      }), [UU, jU]), jU(UU)
    }

    function TU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function wU(UU) {
      return Math.max(0, Math.ceil(TU(UU)))
    }
  },
  42497: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    const nU = [{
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

    function FU(UU, jU, eU) {
      const FU = Math.abs(UU - jU),
        OU = Date.now() - eU;
      for (const pU of nU)
        if (UU < pU.maxDist) return FU >= pU.hardUpdateDist || OU > pU.timeBetweenSoftChecks && FU >= pU.softUpdateDist;
      return !1
    }
  },
  43358: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(43360);
    async function FU() {
      const {
        averageColors: UU
      } = await eU.e(10).then((() => eU(39671)));
      return new nU.c(UU)
    }
  },
  66820: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(42497),
      FU = eU(1527),
      OU = eU(1586),
      pU = eU(66576),
      KU = eU(66822);
    class TU {
      constructor(UU, jU) {
        var eU;
        this.classes = UU, this.distanceKey = jU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ll = !1, this.nD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.nD), null === (eU = window.visualViewport) || void 0 === eU || eU.addEventListener("resize", this.nD)
      }
      bindMarker(UU) {
        const jU = this.refs.get(UU);
        if (jU) return jU;
        const eU = jU => {
          var nU;
          null === (nU = this.markers.get(UU)) || void 0 === nU || nU.stopObserving(), this.markers.delete(UU), jU && !this.ll ? (this.markers.set(UU, this.mount(jU)), this.refs.set(UU, eU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, eU), eU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, jU, eU, nU, FU) {
        const OU = this.markers.get(UU);
        OU && (OU.target ??= [0, 0, 0], OU.target[0] = jU, OU.target[1] = eU, OU.target[2] = nU, this.place(OU), this.Kp(OU, FU && Math.hypot(jU - FU[0], eU - FU[1], nU - FU[2])))
      }
      toggleClass(UU, jU, eU) {
        var nU;
        null === (nU = this.markers.get(UU)) || void 0 === nU || nU.root.classList.toggle(jU, eU)
      }
      dispose() {
        var UU;
        this.ll = !0, window.removeEventListener("resize", this.nD), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.nD);
        for (const jU of this.markers.values()) jU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: jU,
          viewport: eU
        } = this;
        if (!jU || !UU.target) return;
        const nU = (50 - jU.screenBandPct.y) / 100 * eU.height,
          FU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + nU
          },
          OU = jU.projectWorldPosToViewport(UU.target),
          TU = null !== OU && void 0 !== OU ? OU : jU.projectWorldPosToScreenPos(UU.target),
          wU = (0, KU.b)({
            x: TU.x,
            y: TU.y,
            text: OU
          }, FU, eU);
        (0, pU.d)(UU.root, Math.round(100 * wU.x) / 100, Math.round(100 * wU.y) / 100)
      }
      Kp(UU, jU) {
        if (null === jU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const eU = Date.now();
        (null === UU.metres || (0, nU.b)(jU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(jU), UU.metresShownAt = eU, UU.distance.textContent = (0, FU.H)(OU.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const jU = {
            root: UU,
            distance: UU.querySelector(`.${this.classes.distance}`),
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
          eU = UU.querySelector(`.${this.classes.labels}`),
          nU = new ResizeObserver((() => {
            jU.halfSize = {
              width: Math.max(UU.offsetWidth, eU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, jU.labelsBelow = eU.offsetTop + eU.offsetHeight - UU.offsetHeight, this.place(jU)
          }));
        return nU.observe(UU, {
          box: "border-box"
        }), nU.observe(eU, {
          box: "border-box"
        }), jU.stopObserving = () => {
          nU.disconnect()
        }, jU
      }
    }
  },
  66388: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      h: () => KU,
      i: () => wU,
      k: () => uU,
      l: () => AU,
      n: () => qU
    });
    const nU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      FU = [0, 1, 2, 0, 2, 3],
      OU = [4, 5];

    function pU(UU, jU, eU, nU, FU) {
      for (let pU = 0; pU < 6; pU++) OU.includes(pU) === FU && lU(UU, jU, eU, nU, pU)
    }

    function KU(UU, jU, eU, nU) {
      for (let FU = 0; FU < 6; FU++) lU(UU, jU, eU, nU, FU)
    }

    function TU(UU, jU, eU, nU, FU) {
      for (let OU = 0; OU < 3; OU++) {
        const [pU, TU] = [(OU + 1) % 3, (OU + 2) % 3];
        for (const wU of [-1, 1])
          for (const qU of [-1, 1]) {
            const uU = [eU[0], eU[1], eU[2]];
            uU[pU] += wU * nU[pU] / 2, uU[TU] += qU * nU[TU] / 2;
            const AU = [FU, FU, FU];
            AU[OU] = nU[OU] + FU, KU(UU, jU, uU, AU)
          }
      }
    }

    function wU(UU, jU, eU, OU, pU) {
      for (let KU = 0; KU < 6; KU++)
        for (const TU of [0, 1]) {
          const [wU, qU, uU] = [TU + 2, TU + 1, (TU + 3) % 4], AU = UU.length / 3;
          for (const [jU, FU] of [
              [TU, qU],
              [wU, qU],
              [wU, uU],
              [TU, uU]
            ])
            for (let TU = 0; TU < 3; TU++) {
              const wU = nU[3 * (4 * KU + jU) + TU],
                qU = nU[3 * (4 * KU + FU) + TU];
              UU.push((wU + (qU - wU) * pU) * OU / 2 + eU[TU])
            }
          for (const UU of FU) jU.push(AU + UU)
        }
    }

    function qU(UU, jU, eU) {
      const nU = [jU[0] - UU[0], jU[1] - UU[1], jU[2] - UU[2]],
        FU = [(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2],
        OU = [];
      for (let pU = 0; pU < 3; pU++) {
        const KU = (pU + 1) % 3,
          TU = (pU + 2) % 3;
        for (const wU of [UU[KU], jU[KU]])
          for (const qU of [UU[TU], jU[TU]]) {
            const UU = [0, 0, 0],
              jU = [eU, eU, eU];
            UU[pU] = FU[pU], jU[pU] = nU[pU] + eU, UU[KU] = wU, UU[TU] = qU, OU.push([UU, jU])
          }
      }
      return OU
    }

    function uU(UU, jU, eU) {
      const nU = jU[0][0],
        FU = [],
        OU = [];
      for (const [pU, TU] of jU) KU(FU, OU, [pU[0] - nU[0], pU[1] - nU[1], pU[2] - nU[2]], TU);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function AU(UU, jU, eU, nU) {
      const FU = [],
        OU = [];
      for (const [pU, TU, wU, qU, uU, AU] of jU) KU(FU, OU, [qU + .5, uU + .5, AU + .5], [pU, TU, wU]);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function lU(UU, jU, eU, OU, pU) {
      let [KU, TU, wU] = eU, [qU, uU, AU] = OU;
      const lU = UU.length / 3;
      for (let FU = 4 * pU; FU < 4 * pU + 4; FU++) UU.push(nU[3 * FU] * qU / 2 + KU, nU[3 * FU + 1] * uU / 2 + TU, nU[3 * FU + 2] * AU / 2 + wU);
      for (const nU of FU) jU.push(lU + nU)
    }
  },
  66560: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(474),
      FU = eU(39407),
      OU = eU(6426);

    function pU(UU) {
      const jU = (0, OU.d)(UU);
      return (0, nU.Qb)(UU, void 0 === jU ? void 0 : (0, FU.displayNameOf)(jU))
    }

    function KU(UU, jU) {
      return UU(pU(jU))
    }
  },
  66834: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => dp
    });
    const nU = ["market", "demolition", "mining", "woodcutting", "farming"];
    var FU = eU(70),
      OU = eU(22),
      pU = eU(66839),
      KU = eU(4383),
      TU = eU(4375),
      wU = eU(66820),
      qU = eU(4880);
    const uU = "greenvilleBackpackView";
    class AU {
      constructor(UU, jU) {
        this.Au = UU, this.onCentredBurst = jU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Gu(UU) {
        if ("hide" === UU[0]) this.view = null;
        else if ("show" === UU[0]) {
          var jU, eU;
          const [, nU, FU, OU, pU] = UU;
          this.view = {
            bag: nU,
            capacity: FU,
            shardsPerItem: OU,
            pile: pU.flatMap((UU => {
              let [jU, eU] = UU;
              return Array(eU).fill(jU)
            })),
            total: pU.reduce(((UU, jU) => {
              let [, eU] = jU;
              return UU + eU
            }), 0),
            contents: pU,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (jU = null === (eU = this.view) || void 0 === eU ? void 0 : eU.unload) && void 0 !== jU ? jU : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${UU[0]} with no backpack shown`);
          if ("unload" === UU[0]) {
            const jU = this.view.total >= this.view.capacity && !(0, qU.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: UU[1],
                bursting: jU
              }
            }, jU && this.startBurst()
          } else {
            var nU, FU;
            const jU = UU[1],
              eU = this.view.contents.find((UU => {
                let [eU] = UU;
                return eU === jU
              })),
              OU = this.view.contents.filter((UU => {
                let [eU] = UU;
                return eU !== jU
              })),
              pU = null !== (nU = null === eU || void 0 === eU ? void 0 : eU[1]) && void 0 !== nU ? nU : 0,
              KU = null !== (FU = null === eU || void 0 === eU ? void 0 : eU[2]) && void 0 !== FU ? FU : 0;
            "shard" === UU[0] ? this.view = {
              ...this.view,
              contents: [...OU, [jU, pU, KU + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...OU, [jU, pU + 1, 0]],
              pile: [...this.view.pile, jU],
              arrival: {
                item: jU,
                token: ++this.arrivalToken,
                fromShards: KU > 0
              }
            }
          }
        }
        this.Au(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var UU;
          this.burstTimer = null;
          const jU = null === (UU = this.view) || void 0 === UU ? void 0 : UU.unload;
          jU && (this.view = {
            ...this.view,
            unload: {
              ...jU,
              bursting: !1
            }
          }, this.Au(this.view))
        }), 900)
      }
    }
    var lU = eU(1406),
      JU = eU.n(lU),
      WU = eU(42433),
      aU = eU(2841),
      zU = eU(5438),
      fU = eU(1970);
    const tU = eU.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const HU = eU.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var DU = eU(1435);
    const RU = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: tU,
          front: HU
        }
      },
      LU = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      SU = (0, FU.forwardRef)((function(UU, jU) {
        let {
          bag: eU,
          contents: nU,
          pile: FU,
          capacity: OU,
          full: pU,
          children: KU
        } = UU;
        const TU = RU[eU];
        return (0, DU.jsxs)("div", {
          ref: jU,
          className: JU()("GreenvilleBackpackBag", TU.className, {
            Full: pU
          }),
          children: [KU, (0, DU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: TU.back,
            alt: "",
            draggable: !1
          }), "rucksack" === eU && (0, DU.jsx)(NU, {
            contents: nU,
            capacity: OU
          }), "basket" === eU && (0, DU.jsx)(XU, {
            pile: FU
          }), null !== TU.front && (0, DU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: TU.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function cU() {
      for (const {
          back: UU,
          front: jU
        }
        of Object.values(RU))
        for (const eU of null === jU ? [UU] : [UU, jU]) {
          const UU = new Image;
          UU.src = eU, UU.decode().catch((UU => {
            console.error("[greenville] bag art failed to load", eU, UU)
          }))
        }
    }

    function NU(UU) {
      let {
        contents: jU,
        capacity: eU
      } = UU;
      const nU = [...jU].sort(((UU, jU) => {
        let [eU] = UU, [nU] = jU;
        return eU.localeCompare(nU)
      }));
      let FU = 0;
      return (0, DU.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: nU.map((UU => {
          let [jU, nU] = UU;
          const OU = Math.min(1 - FU, nU / eU),
            pU = (0, DU.jsx)(oU, {
              item: jU,
              below: FU,
              share: OU
            }, jU);
          return FU += OU, pU
        }))
      })
    }

    function XU(UU) {
      let {
        pile: jU
      } = UU;
      return (0, DU.jsx)(DU.Fragment, {
        children: jU.map(((UU, jU) => {
          const [eU, nU, FU] = LU[jU];
          return (0, DU.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${eU}%`,
              top: `${nU}%`,
              rotate: `${FU}deg`
            },
            children: (0, DU.jsx)(aU.c, {
              itemName: UU,
              amount: 0
            })
          }, jU)
        }))
      })
    }
    const oU = (0, FU.memo)((function(UU) {
      let {
        item: jU,
        below: eU,
        share: nU
      } = UU;
      return (0, DU.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${eU})`,
          height: `calc(var(--rise) * ${nU} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((UU, eU) => (0, DU.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, DU.jsx)(aU.c, {
            itemName: jU,
            amount: 0
          })
        }, eU)))
      })
    }));
    var EU = eU(91),
      BU = eU(15),
      ZU = eU(2650),
      rU = eU(1527);
    const YU = [{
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

    function IU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = jU.left + jU.width / 2 - (eU.left + eU.width / 2);
      return UU.animate([{
        transform: `translate(${nU}px, ${jU.bottom-eU.bottom}px) scale(${jU.width/eU.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function GU(UU) {
      let {
        view: jU,
        bursting: eU,
        leaving: nU,
        bagRef: OU,
        cornerBag: pU,
        leftFrom: KU
      } = UU;
      const {
        t: TU
      } = (0, rU.P)(), {
        isTouchScreen: wU
      } = (0, BU.p)(["isTouchScreen"]), uU = (0, FU.useRef)(null), AU = (0, FU.useRef)(eU).current;
      return (0, FU.useLayoutEffect)((() => {
        const UU = uU.current,
          jU = AU || (0, qU.b)() ? null : IU(UU, pU.current.getBoundingClientRect());
        return () => {
          KU.current = UU.getBoundingClientRect(), null === jU || void 0 === jU || jU.cancel()
        }
      }), [AU, pU, KU]), (0, FU.useLayoutEffect)((() => {
        if (!eU || (0, qU.b)()) return;
        const UU = OU.current.animate(YU, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          UU.cancel()
        }
      }), [eU, OU]), (0, EU.createPortal)((0, DU.jsxs)("div", {
        className: JU()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === jU.bag,
          Bursting: eU,
          Leaving: nU
        }),
        role: "status",
        children: [(0, DU.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: TU("basket" === jU.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, DU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, DU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, DU.jsx)("div", {
            ref: uU,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, DU.jsx)(SU, {
              ref: OU,
              bag: jU.bag,
              contents: jU.contents,
              pile: jU.pile,
              capacity: jU.capacity,
              full: !eU
            })
          })]
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === jU.bag && TU("greenvilleGame:basketReturnClerk"), "rucksack" === jU.bag && wU && TU("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === jU.bag && !wU && (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)(ZU.d, {
              noaAction: "SpecialAction2"
            }), TU("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var hU = eU(2690),
      VU = eU(66846);
    const yU = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let iU = 1;

    function gU(UU) {
      let {
        x: jU,
        y: eU
      } = UU;
      return {
        x: Math.min(Math.max(jU, 32), window.innerWidth - 32),
        y: Math.min(Math.max(eU, 32), window.innerHeight - 32)
      }
    }

    function QU(UU) {
      let {
        unload: jU,
        from: eU
      } = UU;
      const nU = (0, zU.e)(),
        [OU, pU] = (0, FU.useState)([]),
        [KU, TU] = (0, FU.useState)([]),
        wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)(null === jU || void 0 === jU ? void 0 : jU.token);
      (0, FU.useLayoutEffect)((() => {
        if (null !== jU && jU.token !== uU.current && (uU.current = jU.token, !nU && !(0, qU.b)())) {
          const UU = function(UU, jU) {
            const eU = Math.max(1, Math.min(4, Math.floor(14 / UU.items.length))),
              nU = [];
            for (const [OU, pU] of UU.items) {
              const UU = Math.min(pU, eU);
              for (let jU = 0; jU < UU; jU++) nU.push({
                item: OU,
                gain: jU === UU - 1 ? pU : null
              })
            }
            const FU = {
              x: jU.left + jU.width / 2,
              y: jU.top + .55 * jU.height
            };
            return nU.map(((UU, eU) => {
              let {
                item: OU,
                gain: pU
              } = UU;
              const KU = (240 * (eU + .5) / nU.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                TU = jU.height * (.6 + .35 * Math.random());
              return {
                id: iU++,
                item: OU,
                order: eU,
                from: FU,
                burstTo: gU({
                  x: FU.x + Math.cos(KU) * TU,
                  y: FU.y + Math.sin(KU) * TU
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: pU
              }
            }))
          }(jU, eU.current.getBoundingClientRect());
          pU((jU => [...jU, ...UU]))
        }
      }), [jU]), (0, FU.useEffect)((() => () => {
        var UU;
        null === (UU = wU.current) || void 0 === UU || UU.cancel()
      }), []);
      const AU = (0, FU.useCallback)(((UU, jU) => {
          var eU;
          null !== jU && void 0 !== jU && jU.slot && (null === (eU = wU.current) || void 0 === eU || eU.cancel(), wU.current = jU.element.animate(yU, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== jU && null !== UU.gain) {
            const eU = jU.element.getBoundingClientRect(),
              nU = {
                id: UU.id,
                item: UU.item,
                count: UU.gain,
                at: {
                  x: eU.left + eU.width / 2,
                  y: eU.top
                }
              };
            TU((UU => [...UU, nU]))
          }
          pU((jU => jU.filter((jU => jU.id !== UU.id))))
        }), []),
        lU = (0, FU.useCallback)((UU => {
          TU((jU => jU.filter((jU => jU.id !== UU))))
        }), []);
      return (0, EU.createPortal)((0, DU.jsxs)(DU.Fragment, {
        children: [OU.map((UU => (0, DU.jsx)(mU, {
          flight: UU,
          onLanded: AU
        }, UU.id))), KU.map((UU => (0, DU.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: UU.at.x,
            top: UU.at.y
          },
          onAnimationEnd: () => {
            lU(UU.id)
          },
          children: ["+", UU.count, (0, DU.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, DU.jsx)(aU.c, {
              itemName: UU.item,
              amount: 0
            })
          })]
        }, UU.id)))]
      }), document.body)
    }

    function CU(UU, jU, eU) {
      let {
        x: nU,
        y: FU
      } = UU;
      return `translate(${nU}px, ${FU}px) scale(${jU}) rotate(${eU}deg)`
    }

    function mU(UU) {
      let {
        flight: jU,
        onLanded: eU
      } = UU;
      const nU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        const {
          from: UU,
          burstTo: FU,
          spinDeg: OU,
          order: pU
        } = jU, KU = nU.current, TU = KU.animate([{
          transform: CU(UU, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: CU(FU, 1.3, OU),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * pU,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let wU = null;
        return TU.onfinish = () => {
          const UU = function(UU) {
            const jU = hU.gameBridge.latest("hotbar").items.findIndex((jU => (null === jU || void 0 === jU ? void 0 : jU.name) === UU)),
              eU = -1 === jU ? null : (0, VU.c)(jU);
            if (null !== eU) return {
              element: eU,
              slot: !0
            };
            const nU = document.querySelector(".HotBar");
            return null === nU ? null : {
              element: nU,
              slot: !1
            }
          }(jU.item);
          if (null === UU) return void eU(jU, null);
          const nU = UU.element.getBoundingClientRect();
          wU = KU.animate([{
            transform: CU(FU, 1.3, OU),
            easing: "ease-out"
          }, {
            transform: CU({
              x: FU.x,
              y: FU.y - 24
            }, 1.4, 1.1 * OU),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: CU({
              x: nU.left + nU.width / 2,
              y: nU.top + nU.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * pU,
            fill: "both"
          }), wU.onfinish = () => {
            eU(jU, UU)
          }
        }, () => {
          TU.onfinish = null, TU.cancel(), null !== wU && (wU.onfinish = null, wU.cancel())
        }
      }), [jU, eU]), (0, DU.jsx)("div", {
        ref: nU,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, DU.jsx)(aU.c, {
          itemName: jU.item,
          amount: 0
        })
      })
    }
    const kU = 1800,
      sU = [{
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
      bU = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let MU = 1;

    function xU(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(uU, null), (0, FU.useEffect)(cU, []);
      const eU = jU.getView();
      return null === eU ? null : (0, DU.jsx)(WU.g, {
        placement: "bottomLeft",
        children: (0, DU.jsx)(vU, {
          view: eU
        })
      })
    }

    function vU(UU) {
      let {
        view: jU
      } = UU;
      const eU = (0, zU.e)(),
        [nU, OU] = (0, FU.useState)([]),
        pU = (0, FU.useRef)(null),
        KU = (0, FU.useRef)(null),
        TU = (0, FU.useRef)(null),
        wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)([]),
        AU = (0, FU.useRef)({
          arrival: jU.arrival,
          showToken: jU.showToken
        }),
        {
          arrival: lU,
          showToken: WU,
          unload: fU
        } = jU,
        tU = null !== fU && fU.bursting;
      (0, FU.useLayoutEffect)((() => {
        var UU;
        if (WU !== AU.current.showToken) OU([]);
        else if (null !== lU && lU.token !== (null === (UU = AU.current.arrival) || void 0 === UU ? void 0 : UU.token) && !(0, qU.b)()) {
          const UU = {
            id: MU++,
            item: lU.item,
            fromShards: lU.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          OU((jU => jU.length < 6 ? [...jU, UU] : jU))
        }
        AU.current = {
          arrival: lU,
          showToken: WU
        }
      }), [lU, WU]), (0, FU.useEffect)((() => () => {
        for (const UU of uU.current) UU.cancel()
      }), []);
      const HU = (0, FU.useCallback)((() => {
          for (const UU of uU.current) UU.cancel();
          uU.current = [pU.current.animate(sU, {
            duration: 300,
            easing: "ease-out"
          }), wU.current.animate(bU, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        RU = (0, FU.useCallback)((UU => {
          OU((jU => jU.filter((jU => jU.id !== UU)))), HU()
        }), [HU]),
        LU = jU.total - nU.length,
        cU = LU >= jU.capacity,
        NU = function(UU) {
          const [jU, eU] = (0, FU.useState)(null);
          return (0, FU.useLayoutEffect)((() => {
            if (!UU) return void eU(null);
            eU("shown");
            const jU = window.setTimeout((() => {
                eU("leaving")
              }), kU),
              nU = window.setTimeout((() => {
                eU(null)
              }), 2050);
            return () => {
              window.clearTimeout(jU), window.clearTimeout(nU)
            }
          }), [UU]), jU
        }("basket" === jU.bag && cU),
        XU = !eU && ("basket" === jU.bag ? null !== NU : cU || tU);
      (0, FU.useLayoutEffect)((() => {
        const UU = TU.current;
        if (XU || null === UU) return;
        if (TU.current = null, (0, qU.b)()) return;
        const jU = IU(pU.current, UU);
        return () => {
          jU.cancel()
        }
      }), [XU]);
      const oU = jU.contents.map((UU => {
          let [eU, FU, OU] = UU;
          const pU = nU.filter((UU => UU.item === eU)),
            KU = pU.some((UU => UU.fromShards));
          return [eU, FU - pU.length, KU ? jU.shardsPerItem : OU]
        })),
        EU = oU.filter((UU => {
          let [, jU, eU] = UU;
          return jU > 0 || eU > 0
        })).reverse().slice(0, 4);
      return (0, DU.jsxs)("div", {
        className: JU()("GreenvilleBackpack", {
          Basket: "basket" === jU.bag,
          Away: XU
        }),
        children: [(0, DU.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, DU.jsx)("span", {
            ref: wU,
            className: JU()("GreenvilleBackpackTotal", {
              Full: cU
            }),
            children: LU
          }), (0, DU.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", jU.capacity]
          })]
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, DU.jsx)(SU, {
            ref: pU,
            bag: jU.bag,
            contents: oU,
            pile: jU.pile.slice(0, jU.pile.length - nU.length),
            capacity: jU.capacity,
            full: cU,
            children: nU.map((UU => (0, DU.jsx)(dU, {
              drop: UU,
              onLanded: RU
            }, UU.id)))
          }), XU && (0, DU.jsx)(GU, {
            view: jU,
            bursting: tU,
            leaving: "leaving" === NU,
            bagRef: KU,
            cornerBag: pU,
            leftFrom: TU
          }), (0, DU.jsx)(QU, {
            unload: fU,
            from: XU ? KU : pU
          }), (0, DU.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: EU.length > 0 && (0, DU.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: EU.map((UU => {
                let [eU, nU, FU] = UU;
                return (0, DU.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, DU.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, DU.jsx)(aU.c, {
                      itemName: eU,
                      amount: 0
                    })
                  }), nU > 0 && (0, DU.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", nU]
                  }), FU > 0 && (0, DU.jsx)(PU, {
                    shards: FU,
                    shardsPerItem: jU.shardsPerItem
                  })]
                }, eU)
              }))
            })
          })]
        })]
      })
    }

    function PU(UU) {
      let {
        shards: jU,
        shardsPerItem: eU
      } = UU;
      return (0, DU.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: eU
        }, ((UU, eU) => (0, DU.jsx)("span", {
          className: JU()("GreenvilleBackpackShard", {
            Filled: eU < jU
          })
        }, eU)))
      })
    }

    function dU(UU) {
      let {
        drop: jU,
        onLanded: eU
      } = UU;
      const nU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        const {
          driftEm: UU,
          spinDeg: FU
        } = jU, OU = nU.current.animate([{
          transform: `translate(${UU}em, -3.2em) rotate(${FU}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*UU}em, -2.4em) rotate(${.7*FU}deg) scale(1.1)`,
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
        return OU.onfinish = () => {
          eU(jU.id)
        }, () => {
          OU.onfinish = null, OU.cancel()
        }
      }), [jU, eU]), (0, DU.jsx)("div", {
        ref: nU,
        className: "GreenvilleBackpackFalling",
        children: (0, DU.jsx)(aU.c, {
          itemName: jU.item,
          amount: 0
        })
      })
    }
    var Uj = eU(39448),
      jj = eU(4340),
      ej = eU(1621),
      nj = eU(4714);
    const Fj = "gold",
      Oj = "Gold Coin";

    function pj() {
      var UU, jU;
      return null !== (UU = null === (jU = (0, jj.h)("currencyAmounts")) || void 0 === jU ? void 0 : jU[Fj].amount) && void 0 !== UU ? UU : 0
    }
    const Kj = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Tj = [{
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
    let wj = 1;

    function qj(UU) {
      var jU;
      let {
        sounds: eU
      } = UU;
      const nU = null === (jU = (0, jj.h)("currencyAmounts")) || void 0 === jU ? void 0 : jU[Fj];
      return !nU || nU.hidden ? null : (0, DU.jsx)(uj, {
        gold: nU.amount,
        sounds: eU
      })
    }

    function uj(UU) {
      let {
        gold: jU,
        sounds: eU
      } = UU;
      const nU = (0, zU.e)(),
        [OU, pU] = (0, FU.useState)([]),
        KU = (0, FU.useRef)(null),
        TU = (0, FU.useRef)(null),
        wU = (0, FU.useRef)(null),
        uU = (0, FU.useRef)(null),
        AU = (0, FU.useRef)(jU);
      (0, FU.useLayoutEffect)((() => {
        const UU = jU - AU.current;
        if (AU.current = jU, !(UU <= 0) && (eU.onGain(), !nU && !(0, qU.b)())) {
          const jU = function(UU) {
            const jU = Math.max(1, Math.min(8, Math.floor(UU))),
              eU = Math.floor(UU / jU),
              nU = [];
            for (let FU = 0; FU < jU; FU++) {
              const OU = -Math.PI / 2 + (1 === jU ? 0 : 2.4 * (FU / (jU - 1) - .5)) + .3 * (Math.random() - .5),
                pU = 40 + 35 * Math.random();
              nU.push({
                id: wj++,
                burst: {
                  x: Math.cos(OU) * pU,
                  y: Math.sin(OU) * pU
                },
                gold: FU === jU - 1 ? UU - eU * (jU - 1) : eU,
                delayMs: 45 * FU,
                step: FU,
                steps: jU
              })
            }
            return nU
          }(UU);
          pU((UU => [...UU, ...jU.slice(0, Math.max(0, 24 - UU.length))]))
        }
      }), [jU]), (0, FU.useEffect)((() => () => {
        var UU;
        null === (UU = wU.current) || void 0 === UU || UU.cancel()
      }), []), (0, FU.useLayoutEffect)((() => () => {
        nj.g.setInFlight(Fj, 0)
      }), []);
      const lU = (0, FU.useCallback)(((UU, jU) => {
          uU.current = jU, eU.onCoinLanded(UU.step, UU.steps), pU((jU => jU.filter((jU => {
            let {
              id: eU
            } = jU;
            return eU !== UU.id
          }))))
        }), [eU]),
        JU = OU.length,
        WU = (0, FU.useRef)(JU);
      (0, FU.useEffect)((() => {
        var UU, jU;
        JU < WU.current && (null === (UU = wU.current) || void 0 === UU || UU.cancel(), wU.current = (null !== (jU = uU.current) && void 0 !== jU ? jU : KU.current).animate(0 === JU ? Tj : Kj, {
          duration: 0 === JU ? 380 : 160,
          easing: "ease-out"
        }));
        WU.current = JU
      }), [JU]);
      const fU = OU.reduce(((UU, jU) => UU + jU.gold), 0);
      return (0, FU.useLayoutEffect)((() => {
        nj.g.setInFlight(Fj, fU)
      }), [fU]), (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(ej.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, DU.jsxs)("div", {
            ref: KU,
            className: "GreenvilleGoldPurseBody",
            children: [(0, DU.jsx)("span", {
              ref: TU,
              className: "GreenvilleGoldPurseIcon",
              children: (0, DU.jsx)(aU.c, {
                itemName: Oj,
                amount: 0
              })
            }), (0, DU.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Uj.g)(Math.max(0, jU - fU))
            })]
          })
        }), (0, EU.createPortal)(OU.map((UU => (0, DU.jsx)(Aj, {
          coin: UU,
          target: TU,
          onLanded: lU
        }, UU.id))), document.body)]
      })
    }

    function Aj(UU) {
      let {
        coin: jU,
        target: eU,
        onLanded: nU
      } = UU;
      const OU = (0, FU.useRef)(null),
        [pU] = (0, FU.useState)((() => nj.g.getLanding(Fj))),
        [KU, TU] = (0, FU.useState)(null !== pU);
      return (0, FU.useEffect)((() => {
        const UU = (null !== pU && void 0 !== pU ? pU : eU.current).getBoundingClientRect(),
          {
            burst: FU
          } = jU,
          KU = window.innerWidth / 2,
          wU = window.innerHeight / 2,
          qU = UU.left + UU.width / 2,
          uU = UU.top + UU.height / 2,
          AU = OU.current.animate([{
            transform: `translate(${KU}px, ${wU}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${KU+.7*FU.x}px, ${wU+.7*FU.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${KU+FU.x}px, ${wU+FU.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${KU+FU.x}px, ${wU+FU.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${qU}px, ${uU}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: jU.delayMs,
            fill: "both"
          });
        let lU = AU;
        lU.onfinish = () => {
          nU(jU, pU)
        };
        const JU = nj.g.subscribe((() => {
          var UU;
          if (null === pU || lU !== AU || nj.g.hasLanding(Fj, pU)) return;
          const FU = eU.current.getBoundingClientRect();
          AU.commitStyles(), lU = OU.current.animate([{
            transform: `translate(${FU.left+FU.width/2}px, ${FU.top+FU.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + jU.delayMs - Number(null !== (UU = AU.currentTime) && void 0 !== UU ? UU : 0)),
            easing: "ease-in",
            fill: "both"
          }), lU.onfinish = () => {
            nU(jU, null)
          }, AU.onfinish = null, AU.cancel(), TU(!1)
        }));
        return () => {
          JU(), lU.onfinish = null, lU.cancel()
        }
      }), [jU, eU, pU, nU]), (0, DU.jsx)("div", {
        ref: OU,
        className: JU()("GreenvilleGoldCoin", {
          IntoMenu: KU
        }),
        children: (0, DU.jsx)(aU.c, {
          itemName: Oj,
          amount: 0
        })
      })
    }
    var lj = eU(46763);
    class Jj {
      constructor(UU) {
        this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lj.c;
        this.timer ??= setTimeout(this.onTimeout, UU)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Wj {
      constructor(UU, jU) {
        this.send = UU, this.onAnswersTimedOut = jU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const UU = performance.now();
          for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= lj.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Jj(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((UU => {
          let {
            request: jU
          } = UU;
          return jU
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(UU) {
        const jU = this.nextId++;
        this.unanswered.push({
          request: UU,
          id: jU,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(UU, jU)
      }
      takeAnswer(UU) {
        const jU = this.unanswered.findIndex((jU => jU.id === UU));
        if (-1 === jU) return null;
        const {
          request: eU
        } = this.unanswered[jU];
        return this.unanswered.splice(0, jU + 1), this.waitForOldest(), eU
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + lj.c - performance.now()))
      }
    }
    class aj {
      constructor(UU, jU, eU) {
        this.confirmed = UU, this.send = jU, this.onAnswersTimedOut = eU, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Jj(this.onAnswerTimeout)
      }
      confirm(UU) {
        this.confirmed = UU
      }
      getLastPending() {
        var UU, jU;
        return null !== (UU = this.held) && void 0 !== UU ? UU : null === (jU = this.sent) || void 0 === jU ? void 0 : jU.Jl
      }
      getLatest() {
        var UU;
        return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(UU) {
        void 0 === this.sent ? this.sendPick(UU) : this.held = UU
      }
      takeAnswer(UU, jU) {
        var eU;
        this.confirmed = jU, UU === (null === (eU = this.sent) || void 0 === eU ? void 0 : eU.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(UU) {
        this.sent = {
          Jl: UU,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(UU, this.sent.id)
      }
      sendHeld() {
        const UU = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
      }
    }
    class zj {
      constructor(UU, jU, eU) {
        this.closed = UU, this.Au = jU, this.menu = eU, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = UU
      }
      getView() {
        return this.view
      }
      show(UU) {
        this.set(UU), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(UU) {
        this.view = UU, this.Au(UU)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const fj = "greenvilleDepotView",
      tj = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Hj extends zj {
      constructor(UU, jU, eU) {
        super(tj, UU, jU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.Jl = UU => {
          const jU = this.getView();
          UU !== jU.picked && (this.picks.push(UU), this.set({
            ...jU,
            picked: UU,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            picked: this.picks.getLatest()
          })
        }, this.picks = new aj(0, eU, this.onAnswersTimedOut)
      }
      Gu(UU) {
        if ("openDepot" === UU[0]) {
          const jU = UU[4];
          null !== jU && this.picks.takeAnswer(jU, UU[2]);
          const eU = this.getView();
          if (null !== jU && !eU.open) return;
          this.picks.confirm(UU[2]);
          const nU = this.picks.getLatest(),
            FU = !eU.open;
          this.show({
            open: !0,
            explosives: UU[1],
            picked: nU,
            selected: FU ? nU : eU.selected,
            level: UU[3],
            line: FU ? "demolitionDepotIntro" : eU.line
          })
        } else "closeDepot" !== UU[0] && "hide" !== UU[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Dj = eU(1899),
      Rj = eU(1979),
      Lj = eU(39407),
      Sj = eU(6426),
      cj = eU(2648),
      Nj = eU(7146);

    function Xj(UU) {
      var jU;
      let {
        item: eU,
        className: nU
      } = UU;
      return (0, DU.jsx)(cj.c, {
        className: nU,
        text: null !== (jU = (0, Lj.displayNameOf)((0, Sj.d)(eU))) && void 0 !== jU ? jU : eU
      })
    }

    function oj(UU) {
      let {
        item: jU
      } = UU;
      return (0, DU.jsx)(aU.c, {
        itemName: jU,
        amount: 0
      })
    }

    function Ej(UU) {
      let {
        open: jU,
        onDismiss: eU,
        title: nU,
        className: FU,
        headerExtra: OU,
        tabs: pU,
        status: KU,
        children: TU
      } = UU;
      const wU = `${FU}Title`;
      return (0, DU.jsx)(Nj.d, {
        show: jU,
        close: eU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, DU.jsxs)("section", {
          className: JU()("GreenvilleBoard", FU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": wU,
          children: [(0, DU.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, DU.jsx)("h2", {
              id: wU,
              className: "VisuallyHidden",
              children: nU
            }), OU, (0, DU.jsx)(Rj.l, {
              onClick: eU
            })]
          }), pU, (0, DU.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: TU
          }), KU && (0, DU.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: KU.speaker
            }), KU.line]
          })]
        })
      })
    }

    function Bj(UU) {
      let {
        tabs: jU,
        selected: eU,
        onSelect: nU
      } = UU;
      return (0, DU.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: jU.map((UU => {
          const jU = UU.id === eU;
          return (0, DU.jsxs)("button", {
            type: "button",
            className: JU()("GreenvilleBoardTab", {
              Selected: jU
            }),
            "aria-pressed": jU,
            "data-pad-tab": !0,
            "data-pad-selected": jU ? "true" : void 0,
            onClick: () => {
              nU(UU.id)
            },
            children: [UU.label, UU.badge]
          }, UU.id)
        }))
      })
    }

    function Zj(UU) {
      let {
        className: jU,
        roomy: eU = !1,
        children: nU
      } = UU;
      return (0, DU.jsx)("div", {
        className: JU()("GreenvilleBoardTiles", jU, {
          Roomy: eU
        }),
        style: eU ? {
          "--tile-columns": (OU = FU.Children.count(nU), OU <= 3 ? OU : Math.min(4, Math.ceil(OU / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: nU
      });
      var OU
    }

    function rj(UU) {
      let {
        icon: jU,
        name: eU,
        selected: nU,
        locked: FU = !1,
        className: OU,
        onSelect: pU,
        children: KU
      } = UU;
      return (0, DU.jsxs)("button", {
        type: "button",
        className: JU()("GreenvilleBoardTile", OU, {
          Selected: nU,
          Locked: FU
        }),
        "aria-pressed": nU,
        "data-pad-default-focus": nU || void 0,
        onClick: pU,
        children: [(0, DU.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: jU
        }), (0, DU.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: eU
        }), KU]
      })
    }

    function Yj(UU) {
      let {
        icon: jU,
        name: eU,
        badges: nU,
        children: FU
      } = UU;
      return (0, DU.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, DU.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, DU.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: jU
            })
          }), (0, DU.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, DU.jsx)("h3", {
              children: eU
            }), nU && (0, DU.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: nU
            })]
          })]
        }), FU]
      })
    }

    function Ij(UU) {
      let {
        level: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, DU.jsx)(Dj.c, {
          name: "lock"
        }), eU("greenvilleGame:boardLevelBadge", {
          level: jU
        })]
      })
    }

    function Gj() {
      const {
        t: UU
      } = (0, rU.P)();
      return (0, DU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:demolitionDepotPicked")
      })
    }

    function hj(UU) {
      let {
        line: jU,
        picked: eU,
        level: nU
      } = UU;
      const FU = jU[3];
      return (0, DU.jsxs)(DU.Fragment, {
        children: [eU && (0, DU.jsx)(Gj, {}), FU > nU && (0, DU.jsx)(Ij, {
          level: FU
        })]
      })
    }

    function Vj(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = jU.selected, OU = jU.explosives[FU], [pU, KU, TU, wU, qU] = OU, uU = FU === jU.picked, AU = wU > jU.level;
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(oj, {
          item: pU
        }),
        name: nU(`greenvilleGame:${KU}`),
        badges: AU && (0, DU.jsx)(Ij, {
          level: wU
        }),
        children: [(0, DU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: nU(`greenvilleGame:${TU}`)
        }), (0, DU.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: nU("greenvilleGame:demolitionDepotMaxLive", {
            count: qU
          })
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [uU && (0, DU.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: nU("greenvilleGame:demolitionDepotPicked")
          }), !uU && (0, DU.jsx)(Rj.f, {
            disabled: AU,
            onClick: () => {
              eU.Jl(FU)
            },
            children: nU("greenvilleGame:demolitionDepotLoad")
          }), AU && (0, DU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: nU("greenvilleGame:demolitionDepotLocked", {
              level: wU
            })
          })]
        })]
      })
    }

    function yj(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, fU.i)(fj, jU.getView()),
        {
          t: nU
        } = (0, rU.P)();
      return 0 === eU.explosives.length ? null : (0, DU.jsxs)(Ej, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, DU.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: nU("greenvilleGame:demolitionDepotLevel", {
            level: eU.level
          })
        }),
        status: {
          speaker: nU("greenvilleGame:demolitionGrubnikName"),
          line: nU(`greenvilleGame:${eU.line}`)
        },
        children: [(0, DU.jsx)(Zj, {
          roomy: !0,
          children: eU.explosives.map(((UU, FU) => {
            const [OU, pU, KU, TU, wU] = UU;
            return (0, DU.jsxs)(rj, {
              icon: (0, DU.jsx)(oj, {
                item: OU
              }),
              name: nU(`greenvilleGame:${pU}`),
              selected: FU === eU.selected,
              locked: TU > eU.level,
              className: JU()("GreenvilleDepotCrate", {
                Picked: FU === eU.picked
              }),
              onSelect: () => {
                jU.select(FU)
              },
              children: [(0, DU.jsx)(hj, {
                line: UU,
                picked: FU === eU.picked,
                level: eU.level
              }), (0, DU.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: nU("greenvilleGame:demolitionDepotMaxLive", {
                  count: wU
                })
              }), (0, DU.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: nU(`greenvilleGame:${KU}`)
              })]
            }, OU)
          }))
        }), (0, DU.jsx)(Vj, {
          view: eU,
          controller: jU
        })]
      })
    }
    const ij = "greenvilleGarageView",
      gj = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Qj extends zj {
      constructor(UU, jU, eU) {
        super(gj, UU, jU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.Jl = UU => {
          UU !== this.picks.getLastPending() && (this.picks.push(UU), this.set({
            ...this.getView(),
            out: UU,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new aj(null, eU, this.onAnswersTimedOut)
      }
      Gu(UU) {
        if ("open" === UU[0]) {
          var jU;
          const eU = UU[3];
          null !== eU && this.picks.takeAnswer(eU, UU[2]);
          const nU = this.getView();
          if (null !== eU && !nU.open) return;
          this.picks.confirm(UU[2]);
          const FU = UU[1],
            OU = this.picks.getLatest(),
            pU = !nU.open;
          this.show({
            open: !0,
            cars: FU,
            out: OU,
            awaiting: !this.picks.isEmpty(),
            selected: pU ? null !== (jU = null !== OU && void 0 !== OU ? OU : FU[0]) && void 0 !== jU ? jU : null : nU.selected,
            line: pU ? "dealershipGarageIntro" : nU.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Cj() {
      const {
        t: UU
      } = (0, rU.P)();
      return (0, DU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:dealershipGarageOut")
      })
    }

    function mj(UU) {
      let {
        car: jU,
        out: eU,
        awaiting: nU,
        controller: FU
      } = UU;
      const {
        t: OU
      } = (0, rU.P)();
      return (0, DU.jsx)(Yj, {
        icon: (0, DU.jsx)(oj, {
          item: jU
        }),
        name: (0, DU.jsx)(Xj, {
          item: jU
        }),
        children: (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [eU && (0, DU.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: OU("greenvilleGame:dealershipGarageOut")
          }), (0, DU.jsx)(Rj.f, {
            disabled: eU && nU,
            onClick: () => {
              FU.Jl(jU)
            },
            children: OU(eU ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function kj(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, fU.i)(ij, jU.getView()),
        {
          t: nU
        } = (0, rU.P)(),
        FU = 0 === eU.cars.length;
      return (0, DU.jsxs)(Ej, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: nU("greenvilleGame:dealershipDelName"),
          line: nU(FU ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${eU.line}`)
        },
        children: [!FU && (0, DU.jsx)(Zj, {
          roomy: !0,
          children: eU.cars.map((UU => {
            const nU = UU === eU.out;
            return (0, DU.jsx)(rj, {
              icon: (0, DU.jsx)(oj, {
                item: UU
              }),
              name: (0, DU.jsx)(Xj, {
                item: UU
              }),
              selected: UU === eU.selected,
              className: JU()("GreenvilleGarageBay", {
                Out: nU
              }),
              onSelect: () => {
                jU.select(UU)
              },
              children: nU && (0, DU.jsx)(Cj, {})
            }, UU)
          }))
        }), null !== eU.selected && (0, DU.jsx)(mj, {
          car: eU.selected,
          out: eU.selected === eU.out,
          awaiting: eU.awaiting,
          controller: jU
        })]
      })
    }
    const sj = {
        kind: "intro"
      },
      bj = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: sj
      };

    function Mj(UU) {
      let [jU, eU, nU, FU, OU, pU] = UU;
      return {
        slot: jU,
        titleKey: eU,
        items: nU,
        exp: FU,
        gold: OU,
        accepted: pU,
        ready: nU.every((UU => {
          let [, jU, eU] = UU;
          return eU >= jU
        }))
      }
    }

    function xj(UU, jU) {
      return "sell" === jU.action ? function(UU, jU) {
        const eU = UU.sellLines.map((UU => {
          const [eU, , nU] = UU;
          return null !== jU && jU !== eU ? UU : [eU, 0, nU]
        }));
        return {
          ...UU,
          sellLines: eU
        }
      }(UU, jU.item) : "accept" === jU.action ? function(UU, jU) {
        var eU;
        const nU = UU.orders[jU];
        return {
          ...UU,
          tracked: null !== (eU = UU.tracked) && void 0 !== eU ? eU : jU,
          orders: UU.orders.map((UU => UU === nU ? {
            ...UU,
            accepted: !0
          } : UU)),
          sellLines: UU.sellLines.map((UU => {
            const [jU, eU, FU] = UU, OU = nU.items.find((UU => {
              let [eU] = UU;
              return eU === jU
            }));
            return void 0 === OU ? UU : [jU, Math.max(0, eU - OU[1]), FU]
          }))
        }
      }(UU, jU.slot) : "track" === jU.action ? {
        ...UU,
        tracked: jU.slot
      } : {
        ...UU,
        delivering: [...UU.delivering, jU.slot]
      }
    }
    const vj = "greenvilleLumberMillView",
      Pj = "greenvilleLumberTrackerView";
    class dj extends zj {
      constructor(UU, jU, eU, nU) {
        super(bj, UU, eU), this.publishTracker = jU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = sj, this.selectTab = UU => {
          this.tab = UU, this.set({
            ...this.getView(),
            tab: UU
          })
        }, this.selectOrder = UU => {
          this.selectedSlot = UU, this.set({
            ...this.getView(),
            selectedSlot: UU
          })
        }, this.selectWood = UU => {
          this.selectedWood = UU, this.set({
            ...this.getView(),
            selectedWood: UU
          })
        }, this.accept = UU => {
          this.findOrder(UU).accepted || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          this.getView().tracked !== UU && this.findOrder(UU).accepted && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const jU = this.findOrder(UU);
          jU.accepted && jU.ready && !this.getView().delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = UU => {
          this.getView().sellLines.some((jU => {
            let [eU, nU] = jU;
            return nU > 0 && (null === UU || UU === eU)
          })) && this.queue({
            action: "sell",
            item: UU
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Wj(((UU, jU) => {
          nU(function(UU, jU) {
            return "sell" === UU.action ? {
              lumberAction: "sell",
              lumberSellItem: UU.item,
              greenvilleLumberRequestId: jU
            } : {
              lumberAction: UU.action,
              lumberSlot: UU.slot,
              greenvilleLumberRequestId: jU
            }
          }(UU, jU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Gu(UU) {
        if ("open" === UU[0]) {
          const eU = UU[5],
            nU = null === eU ? null : this.commands.takeAnswer(eU),
            FU = !this.getView().open;
          if (null !== eU && FU) return;
          if (FU) this.onReopened(UU);
          else if (null !== nU) {
            var jU;
            this.line = null !== (jU = function(UU, jU, eU) {
              if ("deliver" === UU.action) {
                const [, nU] = jU[1][UU.slot];
                return eU[1][UU.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: nU
                }
              }
              if ("sell" !== UU.action) return null;
              let nU = 0;
              return jU[3].forEach(((jU, FU) => {
                let [OU, pU] = jU;
                null !== UU.item && UU.item !== OU || (nU += Math.max(0, pU - eU[3][FU][1]))
              })), nU > 0 ? {
                kind: "bought",
                count: nU
              } : null
            }(nU, this.board, UU)) && void 0 !== jU ? jU : this.line
          }
          this.board = UU, this.show(this.getBoardView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : Mj(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(UU) {
        return this.getView().orders.find((jU => jU.slot === UU))
      }
      onReopened(UU) {
        let [, jU, , eU] = UU;
        const nU = jU.map(Mj).find((UU => UU.accepted && UU.ready)),
          FU = eU.findIndex((UU => {
            let [, jU] = UU;
            return jU > 0
          }));
        void 0 === nU && -1 !== FU || (this.tab = "orders"), void 0 !== nU && (this.selectedSlot = nU.slot), -1 === FU || this.selectedWood < eU.length && eU[this.selectedWood][1] > 0 || (this.selectedWood = FU), this.line = sj
      }
      getBoardView() {
        const [, UU, jU, eU, nU] = this.board;
        let FU = {
          open: !0,
          orders: UU.map(Mj),
          tracked: jU,
          sellLines: eU,
          level: nU,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const OU of this.commands.getPending()) FU = xj(FU, OU);
        return FU
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var Ue = eU(1863),
      je = eU(2742);

    function ee(UU) {
      let {
        amount: jU,
        fullAmount: eU = jU,
        item: nU = Oj,
        held: FU,
        inTile: OU = !1,
        iconRef: pU
      } = UU;
      return (0, DU.jsx)(Ue.f, {
        delayShow: 200,
        hoverOnly: OU,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, DU.jsx)(ne, {
          item: nU,
          amount: jU,
          held: FU
        }),
        children: (0, DU.jsxs)("span", {
          className: JU()("GreenvilleBoardChip", {
            Short: void 0 !== FU && FU < jU
          }),
          children: [(0, DU.jsx)("span", {
            ref: pU,
            className: "GreenvilleBoardChipIcon",
            children: (0, DU.jsx)(oj, {
              item: nU
            })
          }), eU > jU && (0, DU.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: eU.toLocaleString()
          }), jU.toLocaleString()]
        })
      })
    }

    function ne(UU) {
      let {
        item: jU,
        amount: eU,
        held: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), OU = (0, je.h)("itemInfo", (UU => UU[jU]));
      return (0, DU.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, DU.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, DU.jsx)(oj, {
              item: jU
            })
          }), (0, DU.jsx)(Xj, {
            item: jU,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === OU || void 0 === OU ? void 0 : OU.description) && (0, DU.jsx)(cj.c, {
          text: OU.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== nU && (0, DU.jsxs)("div", {
          className: JU()("GreenvilleChipTooltipHeld", {
            Short: nU < eU
          }),
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: FU("greenvilleGame:boardYouHave")
          }), (0, DU.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: nU.toLocaleString()
            }), ` / ${eU.toLocaleString()}`]
          }), (0, DU.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, DU.jsx)("span", {
              style: {
                width: (eU > 0 ? 100 * Math.min(1, nU / eU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Fe(UU) {
      let {
        children: jU
      } = UU;
      const eU = (0, FU.useRef)(null);
      (0, nj.k)(Fj, eU);
      const nU = (0, nj.n)(Fj, pj());
      return (0, DU.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [jU, (0, DU.jsx)(ee, {
          amount: nU,
          iconRef: eU
        })]
      })
    }

    function Oe(UU, jU, eU) {
      const nU = (0, FU.useRef)({
          slot: UU,
          accepted: jU
        }),
        OU = (0, FU.useRef)(-1 / 0);
      return (0, FU.useLayoutEffect)((() => {
        nU.current.slot === UU && nU.current.accepted && !jU && (OU.current = performance.now()), nU.current = {
          slot: UU,
          accepted: jU
        }
      }), [UU, jU]), () => {
        performance.now() - OU.current >= 500 && eU(UU)
      }
    }
    const pe = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Ke(UU, jU) {
      return UU.accepted ? UU.ready ? "Ready" : UU.slot === jU ? "Tracking" : "Accepted" : "New"
    }

    function Te(UU) {
      let {
        state: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsx)("span", {
        className: JU()("GreenvilleBoardBadge GreenvilleLumberState", jU, {
          Muted: "Accepted" === jU
        }),
        children: eU(`greenvilleGame:${pe[jU]}`)
      })
    }

    function we(UU) {
      let {
        order: jU
      } = UU;
      return (0, DU.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: jU.items.map((UU => {
          let [jU, eU, nU] = UU;
          const FU = nU >= eU;
          return (0, DU.jsxs)("span", {
            className: JU()("GreenvilleLumberNeed", {
              Met: FU
            }),
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, DU.jsx)(oj, {
                item: jU
              })
            }), (0, DU.jsx)(Xj, {
              item: jU,
              className: "GreenvilleLumberNeedName"
            }), (0, DU.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(nU, eU).toLocaleString(), "/", eU.toLocaleString()]
            }), (0, DU.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: FU && "\u2713"
            })]
          }, jU)
        }))
      })
    }

    function qe(UU) {
      let {
        order: jU,
        inTile: eU = !1
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, DU.jsx)(ee, {
          amount: jU.gold,
          inTile: eU
        }), (0, DU.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: nU("greenvilleGame:boardExpGain", {
            exp: jU.exp
          })
        })]
      })
    }

    function ue(UU) {
      let {
        view: jU,
        order: eU,
        controller: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), {
        slot: OU,
        items: pU,
        accepted: KU,
        ready: TU
      } = eU, wU = Oe(OU, KU, nU.accept), qU = pU.reduce(((UU, jU) => {
        let [, eU, nU] = jU;
        return UU + Math.max(0, eU - nU)
      }), 0);
      return (0, DU.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!KU && (0, DU.jsx)(Rj.f, {
          onClick: wU,
          children: FU("greenvilleGame:lumberBoardAccept")
        }), KU && (0, DU.jsx)(Rj.o, {
          disabled: !TU,
          loading: jU.delivering.includes(OU),
          onClick: () => {
            nU.deliver(OU)
          },
          children: FU("greenvilleGame:lumberBoardDeliver")
        }), KU && !TU && (0, DU.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: FU("greenvilleGame:lumberBoardDeliverMissing", {
            count: qU
          })
        }), KU && OU !== jU.tracked && (0, DU.jsx)(Rj.Z, {
          onClick: () => {
            nU.track(OU)
          },
          children: FU("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Ae(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = jU.orders[jU.selectedSlot], OU = Ke(FU, jU.tracked), pU = FU.accepted && FU.slot === jU.tracked;
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(oj, {
          item: FU.items[0][0]
        }),
        name: nU(`greenvilleGame:${FU.titleKey}`),
        badges: (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)(Te, {
            state: OU
          }), pU && "Ready" === OU && (0, DU.jsx)(Te, {
            state: "Tracking"
          })]
        }),
        children: [(0, DU.jsx)(we, {
          order: FU
        }), (0, DU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:lumberBoardReward")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(qe, {
                order: FU
              })
            })]
          })
        }), (0, DU.jsx)(ue, {
          view: jU,
          order: FU,
          controller: eU
        })]
      })
    }

    function le(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(Zj, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: jU.orders.map((UU => {
            const FU = Ke(UU, jU.tracked);
            return (0, DU.jsxs)(rj, {
              icon: (0, DU.jsx)(oj, {
                item: UU.items[0][0]
              }),
              name: nU(`greenvilleGame:${UU.titleKey}`),
              selected: UU.slot === jU.selectedSlot,
              className: JU()("GreenvilleLumberTicket", FU),
              onSelect: () => {
                eU.selectOrder(UU.slot)
              },
              children: [(0, DU.jsx)(Te, {
                state: FU
              }), (0, DU.jsx)(we, {
                order: UU
              }), (0, DU.jsx)(qe, {
                order: UU,
                inTile: !0
              })]
            }, UU.slot)
          }))
        }), (0, DU.jsx)(Ae, {
          view: jU,
          controller: eU
        })]
      })
    }

    function Je(UU) {
      let {
        item: jU
      } = UU;
      return (0, DU.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, DU.jsx)(oj, {
          item: jU
        })
      })
    }

    function We(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), [FU, OU, pU] = jU.sellLines[jU.selectedWood], KU = function(UU, jU) {
        let eU = 0,
          nU = 0;
        for (const FU of UU.orders)
          if (FU.accepted)
            for (const [UU, OU, pU] of FU.items) UU === jU && (eU += OU, nU = pU);
        return Math.min(eU, nU)
      }(jU, FU), TU = jU.sellLines.some((UU => {
        let [, jU] = UU;
        return jU > 0
      }));
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(Je, {
          item: FU
        }),
        name: (0, DU.jsx)(Xj, {
          item: FU
        }),
        badges: OU > 0 && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: nU("greenvilleGame:lumberBoardSellHeld", {
            count: OU
          })
        }),
        children: [(0, DU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:boardYouHave")
            }), (0, DU.jsx)("dd", {
              children: (KU + OU).toLocaleString()
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:lumberBoardSellKept")
            }), (0, DU.jsx)("dd", {
              children: KU.toLocaleString()
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:lumberBoardSellSpare")
            }), (0, DU.jsx)("dd", {
              className: JU()("GreenvilleLumberSpare", {
                None: 0 === OU
              }),
              children: OU.toLocaleString()
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:lumberBoardSellEach")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(ee, {
                amount: pU
              })
            })]
          })]
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, DU.jsxs)(Rj.o, {
            disabled: 0 === OU,
            onClick: () => {
              eU.sell(FU)
            },
            children: [OU > 0 && nU("greenvilleGame:lumberBoardSell", {
              count: OU
            }), 0 === OU && nU(KU > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, DU.jsx)(Rj.f, {
            disabled: !TU,
            onClick: () => {
              eU.sell(null)
            },
            children: nU("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function ae(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(Zj, {
          className: "GreenvilleLumberWoodPile",
          children: jU.sellLines.map(((UU, FU) => {
            let [OU, pU, KU] = UU;
            return (0, DU.jsxs)(rj, {
              icon: (0, DU.jsx)(Je, {
                item: OU
              }),
              name: (0, DU.jsx)(Xj, {
                item: OU
              }),
              selected: FU === jU.selectedWood,
              className: JU()("GreenvilleLumberWood", {
                Spare: pU > 0
              }),
              onSelect: () => {
                eU.selectWood(FU)
              },
              children: [pU > 0 && (0, DU.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: nU("greenvilleGame:lumberBoardSellHeld", {
                  count: pU
                })
              }), (0, DU.jsx)(ee, {
                amount: KU,
                inTile: !0
              })]
            }, OU)
          }))
        }), (0, DU.jsx)(We, {
          view: jU,
          controller: eU
        })]
      })
    }

    function ze(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, fU.i)(vj, jU.getView()),
        {
          t: nU
        } = (0, rU.P)(),
        FU = function(UU) {
          const {
            t: jU
          } = (0, rU.P)();
          return "delivered" === UU.kind ? jU("greenvilleGame:lumberTimbertoothThanks", {
            order: jU(`greenvilleGame:${UU.titleKey}`)
          }) : "bought" === UU.kind ? jU("greenvilleGame:lumberTimbertoothBought", {
            count: UU.count
          }) : jU("greenvilleGame:lumberBoardIntro")
        }(eU.line);
      if (0 === eU.orders.length) return null;
      const OU = eU.orders.filter((UU => UU.accepted && UU.ready)).length,
        pU = eU.sellLines.reduce(((UU, jU) => {
          let [, eU] = jU;
          return UU + eU
        }), 0);
      return (0, DU.jsxs)(Ej, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, DU.jsx)(Fe, {
          children: (0, DU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nU("greenvilleGame:lumberBoardLevel", {
              level: eU.level
            })
          })
        }),
        tabs: (0, DU.jsx)(Bj, {
          tabs: [{
            id: "orders",
            label: nU("greenvilleGame:lumberBoardOrders"),
            badge: OU > 0 && (0, DU.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: nU("greenvilleGame:lumberBoardReadyCount", {
                count: OU
              })
            })
          }, {
            id: "sell",
            label: nU("greenvilleGame:lumberBoardSellHeading"),
            badge: pU > 0 && (0, DU.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: nU("greenvilleGame:lumberBoardSellHeld", {
                count: pU
              })
            })
          }],
          selected: eU.tab,
          onSelect: jU.selectTab
        }),
        status: {
          speaker: nU("greenvilleGame:lumberTimbertoothName"),
          line: FU
        },
        children: ["orders" === eU.tab && (0, DU.jsx)(le, {
          view: eU,
          controller: jU
        }), "sell" === eU.tab && (0, DU.jsx)(ae, {
          view: eU,
          controller: jU
        })]
      })
    }

    function fe(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(Pj, null);
      const {
        t: eU
      } = (0, rU.P)(), nU = jU.getTracker();
      return null === nU ? null : (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, DU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eU(`greenvilleGame:${nU.titleKey}`)
        }), (0, DU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: nU.items.map((UU => {
            let [jU, eU, nU] = UU;
            return (0, DU.jsxs)("li", {
              className: JU()("GreenvilleTrackerRow", {
                Done: nU >= eU
              }),
              children: [(0, DU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, DU.jsx)(aU.c, {
                  itemName: jU,
                  amount: 0
                })
              }), (0, DU.jsx)(Xj, {
                item: jU,
                className: "GreenvilleTrackerLabel"
              }), (0, DU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(nU, eU), "/", eU]
              })]
            }, jU)
          }))
        }), nU.ready && (0, DU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eU("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const te = "greenvilleOreBuyerView",
      He = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class De extends zj {
      constructor(UU, jU, eU) {
        super(He, UU, jU), this.sales = void 0, this.serverLines = [], this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.sell = UU => {
          this.getView().lines.some((jU => {
            let [eU, , , nU] = jU;
            return nU > 0 && (null === UU || UU === eU)
          })) && (this.sales.push(UU), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            lines: this.getLines()
          })
        }, this.sales = new Wj(eU, this.onAnswersTimedOut)
      }
      Gu(UU) {
        if ("close" !== UU[0]) {
          const [, jU, eU] = UU, nU = "open" === UU[0] ? UU[3] : null;
          null !== nU && this.sales.takeAnswer(nU);
          const FU = this.getView();
          if ((null !== nU || "refresh" === UU[0]) && !FU.open) return;
          this.serverLines = jU;
          const OU = jU.findIndex((UU => UU[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: FU.open ? FU.selected : Math.max(0, OU),
            level: eU
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const UU = this.sales.getPending();
        return this.serverLines.map((jU => {
          const [eU, nU, FU, , OU] = jU;
          return UU.some((UU => null === UU || UU === eU)) ? [eU, nU, FU, 0, OU] : jU
        }))
      }
    }

    function Re(UU) {
      let {
        line: jU,
        level: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), [, , FU, OU, pU] = jU;
      return (0, DU.jsxs)(DU.Fragment, {
        children: [OU > 0 && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: nU("greenvilleGame:oreBuyerHeld", {
            count: OU
          })
        }), FU > eU && (0, DU.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, DU.jsx)(Dj.c, {
            name: "lock"
          }), nU("greenvilleGame:boardLevelBadge", {
            level: FU
          })]
        }), FU <= eU && pU && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: nU("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Le(UU) {
      let {
        line: jU
      } = UU;
      return (0, DU.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, DU.jsx)(oj, {
          item: jU[0]
        })
      })
    }

    function Se(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = jU.lines[jU.selected], [OU, pU, KU, TU, wU] = FU, qU = KU > jU.level, uU = jU.lines.some((UU => UU[3] > 0));
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(Le, {
          line: FU
        }),
        name: (0, DU.jsx)(Xj, {
          item: OU
        }),
        badges: (0, DU.jsx)(Re, {
          line: FU,
          level: jU.level
        }),
        children: [(0, DU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:boardYouHave")
            }), (0, DU.jsx)("dd", {
              className: JU()("GreenvilleOreHeld", {
                None: 0 === TU
              }),
              children: TU.toLocaleString()
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:oreBuyerPriceEach")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(ee, {
                amount: pU
              })
            })]
          })]
        }), wU && (0, DU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: nU("greenvilleGame:oreBuyerLegendary")
        }), qU && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: nU("greenvilleGame:oreBuyerLocked", {
              level: KU
            })
          }), (0, DU.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: nU("greenvilleGame:oreBuyerTip")
          })]
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, DU.jsxs)(Rj.o, {
            disabled: 0 === TU,
            onClick: () => {
              eU.sell(OU)
            },
            children: [TU > 0 && nU("greenvilleGame:oreBuyerSell", {
              count: TU
            }), 0 === TU && nU("greenvilleGame:oreBuyerSellNone")]
          }), (0, DU.jsx)(Rj.f, {
            disabled: !uU,
            onClick: () => {
              eU.sell(null)
            },
            children: nU("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function ce(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, fU.i)(te, jU.getView()),
        {
          t: nU
        } = (0, rU.P)();
      return 0 === eU.lines.length ? null : (0, DU.jsxs)(Ej, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, DU.jsx)(Fe, {
          children: (0, DU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nU("greenvilleGame:oreBuyerLevel", {
              level: eU.level
            })
          })
        }),
        status: {
          speaker: nU("greenvilleGame:oreBuyerName"),
          line: nU("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, DU.jsx)(Zj, {
          roomy: !0,
          children: eU.lines.map(((UU, nU) => {
            const [FU, OU, pU, KU, TU] = UU;
            return (0, DU.jsxs)(rj, {
              icon: (0, DU.jsx)(Le, {
                line: UU
              }),
              name: (0, DU.jsx)(Xj, {
                item: FU
              }),
              selected: nU === eU.selected,
              locked: pU > eU.level && 0 === KU,
              className: JU()("GreenvilleOreTile", {
                Legendary: TU
              }),
              onSelect: () => {
                jU.select(nU)
              },
              children: [(0, DU.jsx)(Re, {
                line: UU,
                level: eU.level
              }), (0, DU.jsx)(ee, {
                amount: OU,
                inTile: !0
              })]
            }, FU)
          }))
        }), (0, DU.jsx)(Se, {
          view: eU,
          controller: jU
        })]
      })
    }
    const Ne = {
      kind: "greet"
    };

    function Xe(UU) {
      return UU.every((UU => {
        let [, , jU, eU] = UU;
        return eU >= jU
      }))
    }

    function oe(UU) {
      let [jU, eU, nU, FU, OU, pU] = UU;
      return {
        slot: jU,
        nameKey: eU,
        needs: nU,
        exp: FU,
        gold: OU,
        accepted: pU,
        ready: Xe(nU)
      }
    }

    function Ee(UU, jU) {
      let [, , eU, nU] = UU;
      return jU ? eU : eU - nU
    }

    function Be(UU, jU) {
      let [eU, nU] = UU;
      return eU === jU.item && null !== nU === jU.golden
    }

    function Ze(UU, jU) {
      return (jU.golden ? UU.goldenLines : UU.sellLines).find((UU => Be(UU, jU)))
    }

    function re(UU, jU) {
      return "sell" === jU.action ? Ge(function(UU, jU, eU) {
        const nU = UU => {
          if (null !== jU && !Be(UU, jU)) return UU;
          const [nU, FU, OU, pU, KU] = UU;
          return [nU, FU, OU - Ee(UU, eU), eU ? 0 : pU, KU]
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(nU),
          goldenLines: Ye(UU.goldenLines.map(nU))
        }
      }(UU, jU.kind, jU.all)) : "accept" === jU.action ? function(UU, jU) {
        var eU;
        const {
          needs: nU
        } = UU.orders[jU], FU = UU => {
          const [jU, eU, FU, OU, pU] = UU, KU = Ie(nU, UU);
          return KU ? [jU, eU, FU, Math.min(FU, OU + KU[2]), pU] : UU
        };
        return {
          ...UU,
          tracked: null !== (eU = UU.tracked) && void 0 !== eU ? eU : jU,
          orders: UU.orders.map((UU => UU.slot === jU ? {
            ...UU,
            accepted: !0
          } : UU)),
          sellLines: UU.sellLines.map(FU),
          goldenLines: UU.goldenLines.map(FU)
        }
      }(UU, jU.slot) : "track" === jU.action ? {
        ...UU,
        tracked: jU.slot
      } : Ge(function(UU, jU) {
        const {
          needs: eU
        } = UU.orders[jU], nU = UU => {
          const [jU, nU, FU, OU, pU] = UU, KU = Ie(eU, UU);
          return KU ? [jU, nU, FU - KU[2], OU - KU[2], pU] : UU
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(nU),
          goldenLines: Ye(UU.goldenLines.map(nU)),
          delivering: [...UU.delivering, jU]
        }
      }(UU, jU.slot))
    }

    function Ye(UU) {
      return UU.filter((UU => {
        let [, , jU] = UU;
        return jU > 0
      }))
    }

    function Ie(UU, jU) {
      let [eU, nU] = jU;
      return UU.find((UU => {
        let [jU, FU] = UU;
        return jU === eU && FU === nU
      }))
    }

    function Ge(UU) {
      const jU = (jU, eU) => {
          const nU = (null === eU ? UU.sellLines : UU.goldenLines).find((UU => {
            let [eU] = UU;
            return eU === jU
          }));
          return nU ? nU[2] : 0
        },
        eU = UU.orders.map((eU => {
          if (UU.delivering.includes(eU.slot)) return eU;
          const nU = eU.needs.map((UU => {
            let [eU, nU, FU] = UU;
            return [eU, nU, FU, jU(eU, nU)]
          }));
          return {
            ...eU,
            needs: nU,
            ready: Xe(nU)
          }
        }));
      return {
        ...UU,
        orders: eU
      }
    }

    function he(UU) {
      let [, , , jU, eU] = UU;
      return [...jU, ...eU].reduce(((UU, jU) => {
        let [, , eU] = jU;
        return UU + eU
      }), 0)
    }
    const Ve = "greenvilleFarmBoardView",
      ye = "greenvilleFarmTrackerView",
      ie = {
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
        line: Ne
      };
    class ge extends zj {
      constructor(UU, jU, eU, nU) {
        super(ie, UU, eU), this.publishTracker = jU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Ne, this.selectTab = UU => {
          this.tab = UU, this.set(this.getBoardView())
        }, this.selectOrder = UU => {
          this.selectedOrder = UU, this.set(this.getBoardView())
        }, this.selectProduce = UU => {
          this.selectedProduce = UU, this.set(this.getBoardView())
        }, this.accept = UU => {
          this.getView().orders[UU].accepted || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          const jU = this.getView();
          jU.tracked !== UU && jU.orders[UU].accepted && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const jU = this.getView(),
            eU = jU.orders[UU];
          eU.accepted && eU.ready && !jU.delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = (UU, jU) => {
          this.queueSale({
            item: UU,
            golden: jU
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Wj(((UU, jU) => {
          nU(function(UU, jU) {
            return "sell" !== UU.action ? {
              farmAction: UU.action,
              farmSlot: UU.slot,
              greenvilleFarmRequestId: jU
            } : UU.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: jU
            } : null === UU.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: jU
            } : {
              farmAction: UU.kind.golden ? "sellGolden" : "sell",
              farmSellItem: UU.kind.item,
              greenvilleFarmRequestId: jU
            }
          }(UU, jU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Gu(UU) {
        if ("open" === UU[0]) {
          const eU = UU[7],
            nU = null === eU ? null : this.commands.takeAnswer(eU),
            FU = !this.getView().open;
          if (null !== eU && FU) return;
          const OU = this.board;
          if (this.board = UU, FU) this.onReopened();
          else if (null !== nU) {
            var jU;
            this.line = null !== (jU = function(UU, jU, eU) {
              const nU = eU[6] - jU[6];
              if (nU <= 0) return null;
              if ("deliver" === UU.action) return {
                kind: "delivered",
                nameKey: jU[1][UU.slot][1],
                gold: nU
              };
              const FU = he(jU) - he(eU);
              return "sell" === UU.action && FU > 0 ? {
                kind: "sold",
                count: FU,
                gold: nU
              } : null
            }(nU, OU, UU)) && void 0 !== jU ? jU : this.line
          }
          this.show(this.settleView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : oe(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Ne;
        const UU = this.toView(this.board).orders.find((UU => UU.accepted && UU.ready));
        UU && (this.tab = "orders", this.selectedOrder = UU.slot)
      }
      queueSale(UU, jU) {
        const {
          sellLines: eU,
          goldenLines: nU
        } = this.getView();
        [...eU, ...nU].some((eU => Ee(eU, jU) > 0 && (null === UU || Be(eU, UU)))) && this.queue({
          action: "sell",
          kind: UU,
          all: jU
        })
      }
      toView(UU) {
        let [, jU, eU, nU, FU, OU] = UU;
        return {
          open: !0,
          orders: jU.map(oe),
          tracked: eU,
          sellLines: nU,
          goldenLines: FU,
          level: OU,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let UU = this.toView(this.board);
        for (const jU of this.commands.getPending()) UU = re(UU, jU);
        return {
          ...UU,
          selectedProduce: this.pickProduce(UU)
        }
      }
      settleView() {
        const UU = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = UU.selectedProduce), UU
      }
      pickProduce(UU) {
        var jU, eU;
        const nU = this.selectedProduce;
        if (nU && Ze(UU, nU)) return nU;
        if (nU) return {
          item: nU.item,
          golden: !1
        };
        const [FU, OU] = null !== (jU = null !== (eU = UU.goldenLines[0]) && void 0 !== eU ? eU : UU.sellLines.find((UU => {
          let [, , jU] = UU;
          return jU > 0
        }))) && void 0 !== jU ? jU : UU.sellLines[0];
        return {
          item: FU,
          golden: null !== OU
        }
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var Qe = eU(1988);

    function Ce() {
      const UU = (0, FU.useRef)(null);
      return (0, Qe.d)(UU), (0, DU.jsx)("span", {
        ref: UU,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function me(UU) {
      let {
        item: jU,
        golden: eU
      } = UU;
      return (0, DU.jsx)("span", {
        className: JU()("GreenvilleFarmProduce", {
          Golden: eU
        }),
        children: (0, DU.jsx)(oj, {
          item: jU
        })
      })
    }

    function ke(UU) {
      let {
        item: jU,
        goldenNameKey: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return null !== eU ? (0, DU.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: nU(eU)
      }) : (0, DU.jsx)(Xj, {
        item: jU
      })
    }
    const se = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function be(UU, jU) {
      return UU.accepted ? UU.ready ? "Ready" : jU ? "Tracking" : "Accepted" : "New"
    }

    function Me(UU) {
      return UU.needs.some((UU => {
        let [, jU] = UU;
        return null !== jU
      }))
    }

    function xe(UU) {
      let {
        order: jU
      } = UU;
      const [eU, nU] = jU.needs[0];
      return (0, DU.jsx)(me, {
        item: eU,
        golden: null !== nU
      })
    }

    function ve(UU) {
      let {
        state: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsx)("span", {
        className: JU()("GreenvilleBoardBadge GreenvilleFarmState", jU),
        children: eU(se[jU])
      })
    }

    function Pe(UU) {
      let {
        needs: jU
      } = UU;
      return (0, DU.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: jU.map((UU => {
          let [jU, eU, nU, FU] = UU;
          const OU = FU >= nU;
          return (0, DU.jsxs)("span", {
            className: JU()("GreenvilleFarmNeed", {
              Met: OU,
              Golden: null !== eU
            }),
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, DU.jsx)(me, {
                item: jU,
                golden: null !== eU
              })
            }), (0, DU.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, DU.jsx)(ke, {
                item: jU,
                goldenNameKey: eU
              })
            }), (0, DU.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [OU && "\u2713 ", Math.min(FU, nU), "/", nU]
            })]
          }, `${jU}|${eU}`)
        }))
      })
    }

    function de(UU) {
      let {
        order: jU,
        inTile: eU = !1
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, DU.jsx)(ee, {
          amount: jU.gold,
          inTile: eU
        }), (0, DU.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: nU("greenvilleGame:boardExpGain", {
            exp: jU.exp
          })
        })]
      })
    }

    function Un(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = jU.orders[jU.selectedOrder], {
        slot: OU,
        nameKey: pU,
        needs: KU,
        accepted: TU,
        ready: wU
      } = FU, qU = OU === jU.tracked, uU = Oe(OU, TU, eU.accept), AU = KU.reduce(((UU, jU) => {
        let [, , eU, nU] = jU;
        return UU + Math.max(0, eU - nU)
      }), 0);
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(xe, {
          order: FU
        }),
        name: nU(pU),
        badges: (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)(ve, {
            state: be(FU, qU)
          }), Me(FU) && (0, DU.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: nU("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, DU.jsx)(Pe, {
          needs: KU
        }), (0, DU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:farmBoardReward")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(de, {
                order: FU
              })
            })]
          })
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!TU && (0, DU.jsx)(Rj.f, {
            onClick: uU,
            children: nU("greenvilleGame:farmOrderAccept")
          }), TU && qU && (0, DU.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, DU.jsx)(Dj.c, {
              name: "crosshairs"
            }), nU("greenvilleGame:farmOrderTracking")]
          }), TU && !qU && (0, DU.jsx)(Rj.Z, {
            onClick: () => {
              eU.track(OU)
            },
            children: nU("greenvilleGame:farmOrderTrack")
          }), TU && (0, DU.jsx)(Rj.o, {
            disabled: !wU,
            loading: jU.delivering.includes(OU),
            onClick: () => {
              eU.deliver(OU)
            },
            children: nU("greenvilleGame:farmOrderDeliver")
          }), TU && !wU && (0, DU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: nU("greenvilleGame:farmBoardMissing", {
              count: AU
            })
          })]
        })]
      })
    }

    function jn(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(Zj, {
          roomy: !0,
          children: jU.orders.map((UU => (0, DU.jsxs)(rj, {
            icon: (0, DU.jsx)(xe, {
              order: UU
            }),
            name: nU(UU.nameKey),
            selected: UU.slot === jU.selectedOrder,
            className: JU()("GreenvilleFarmBasket", {
              WantsGolden: Me(UU)
            }),
            onSelect: () => {
              eU.selectOrder(UU.slot)
            },
            children: [(0, DU.jsx)(ve, {
              state: be(UU, UU.slot === jU.tracked)
            }), (0, DU.jsx)(Pe, {
              needs: UU.needs
            }), (0, DU.jsx)(de, {
              order: UU,
              inTile: !0
            })]
          }, UU.slot)))
        }), (0, DU.jsx)(Un, {
          view: jU,
          controller: eU
        })]
      })
    }

    function en(UU) {
      let {
        line: jU,
        selected: eU,
        onSelect: nU
      } = UU;
      const [FU, OU, pU, , KU] = jU, TU = null !== OU;
      return (0, DU.jsxs)(rj, {
        icon: (0, DU.jsx)(me, {
          item: FU,
          golden: TU
        }),
        name: (0, DU.jsx)(ke, {
          item: FU,
          goldenNameKey: OU
        }),
        selected: eU,
        className: JU()("GreenvilleFarmCrate", {
          Golden: TU,
          Empty: 0 === pU
        }),
        onSelect: nU,
        children: [TU && (0, DU.jsx)(Ce, {}), pU > 0 && (0, DU.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", pU]
        }), (0, DU.jsx)(ee, {
          amount: KU,
          inTile: !0
        })]
      })
    }

    function nn(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = [...jU.sellLines, ...jU.goldenLines], OU = FU.some((UU => Ee(UU, !1) > 0)), pU = FU.some((UU => Ee(UU, !0) > 0));
      return (0, DU.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, DU.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: nU("greenvilleGame:farmBoardPrices")
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, DU.jsx)(Rj.f, {
            disabled: !OU,
            onClick: eU.sellSpare,
            children: nU("greenvilleGame:farmStallSellSurplus")
          }), (0, DU.jsx)(Rj.T, {
            disabled: !pU,
            onClick: eU.sellAll,
            children: nU("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function Fn(UU) {
      let {
        line: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), [FU, OU, pU, KU, TU] = jU, wU = null !== OU, qU = Ee(jU, !1);
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(me, {
          item: FU,
          golden: wU
        }),
        name: (0, DU.jsx)(ke, {
          item: FU,
          goldenNameKey: OU
        }),
        badges: wU && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: nU("greenvilleGame:farmBoardGolden")
        }),
        children: [wU && (0, DU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: nU("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, DU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:boardYouHave")
            }), (0, DU.jsx)("dd", {
              children: pU
            })]
          }), KU > 0 && (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:farmBoardKept")
            }), (0, DU.jsx)("dd", {
              children: KU
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:farmBoardSpare")
            }), (0, DU.jsx)("dd", {
              children: qU
            })]
          }), (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: nU("greenvilleGame:farmBoardPriceEach")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(ee, {
                amount: TU
              })
            })]
          })]
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [qU > 0 && (0, DU.jsx)(Rj.o, {
            onClick: () => {
              eU.sell(FU, wU)
            },
            children: nU("greenvilleGame:farmBoardSell", {
              count: qU
            })
          }), 0 === pU && (0, DU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: nU("greenvilleGame:farmStallNothing")
          }), pU > 0 && 0 === qU && (0, DU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: nU("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function On(UU) {
      let {
        view: jU,
        produce: eU,
        controller: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), OU = UU => {
        const [jU, FU] = UU;
        return (0, DU.jsx)(en, {
          line: UU,
          selected: Be(UU, eU),
          onSelect: () => {
            nU.selectProduce({
              item: jU,
              golden: null !== FU
            })
          }
        }, `${jU}|${null!==FU}`)
      };
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsxs)(Zj, {
          children: [(0, DU.jsx)(nn, {
            view: jU,
            controller: nU
          }), jU.goldenLines.length > 0 && (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: FU("greenvilleGame:farmBoardGoldenCrops")
            }), jU.goldenLines.map(OU), (0, DU.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), jU.sellLines.map(OU)]
        }), (0, DU.jsx)(Fn, {
          line: Ze(jU, eU),
          controller: nU
        })]
      })
    }

    function pn(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, fU.i)(Ve, jU.getView()),
        {
          t: nU
        } = (0, rU.P)(),
        FU = function(UU) {
          const {
            t: jU
          } = (0, rU.P)();
          return "delivered" === UU.kind ? jU("greenvilleGame:tillieDelivered", {
            order: jU(UU.nameKey),
            gold: UU.gold
          }) : "sold" === UU.kind ? jU("greenvilleGame:tillieSold", {
            count: UU.count,
            gold: UU.gold
          }) : jU("greenvilleGame:tillieGreet")
        }(eU.line),
        OU = eU.selectedProduce;
      if (null === OU) return null;
      const pU = function(UU) {
        return UU.orders.filter((UU => UU.accepted && UU.ready)).length
      }(eU);
      return (0, DU.jsxs)(Ej, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, DU.jsx)(Fe, {
          children: (0, DU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: nU("greenvilleGame:farmBoardLevel", {
              level: eU.level
            })
          })
        }),
        tabs: (0, DU.jsx)(Bj, {
          tabs: [{
            id: "orders",
            label: nU("greenvilleGame:farmBoardOrdersTab"),
            badge: pU > 0 && (0, DU.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: nU("greenvilleGame:farmBoardReadyCount", {
                count: pU
              })
            })
          }, {
            id: "stall",
            label: nU("greenvilleGame:farmBoardStallTab")
          }],
          selected: eU.tab,
          onSelect: jU.selectTab
        }),
        status: {
          speaker: nU("greenvilleGame:farmTillieName"),
          line: FU
        },
        children: ["orders" === eU.tab && (0, DU.jsx)(jn, {
          view: eU,
          controller: jU
        }), "stall" === eU.tab && (0, DU.jsx)(On, {
          view: eU,
          produce: OU,
          controller: jU
        })]
      })
    }
    var Kn = eU(66560);

    function Tn(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(ye, null);
      const {
        t: eU
      } = (0, rU.P)(), nU = jU.getTracker();
      return null === nU ? null : (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, DU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eU(nU.nameKey)
        }), (0, DU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: nU.needs.map((UU => {
            let [jU, nU, FU, OU] = UU;
            return (0, DU.jsxs)("li", {
              className: JU()("GreenvilleTrackerRow", {
                Done: OU >= FU,
                Golden: null !== nU
              }),
              children: [(0, DU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, DU.jsx)(aU.c, {
                  itemName: jU,
                  amount: 0
                })
              }), (0, DU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === nU ? (0, Kn.f)(eU, jU) : eU(nU)
              }), (0, DU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(OU, FU), "/", FU]
              })]
            }, `${jU}|${nU}`)
          }))
        }), nU.ready && (0, DU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eU("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const wn = "greenvillePlaceView",
      qn = "greenvilleMoodView";
    class un {
      constructor(UU, jU) {
        this.publishPlace = UU, this.publishMood = jU, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Gu(UU) {
        const jU = performance.now();
        switch (UU[0]) {
          case "hudMood": {
            const [, eU, nU, FU, OU, pU, KU] = UU;
            return this.mood = {
              energy: eU,
              earningsPercent: nU,
              breakEvenEnergy: FU,
              restedEndsAt: OU > 0 ? jU + OU : 0,
              adBoosted: pU,
              luckPercent: KU
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [jU, eU, nU] = UU;
            this.place = {
              kind: jU,
              place: eU,
              levels: nU
            };
            break
          }
          case "hudJob": {
            const [jU, eU, nU, FU, OU, pU, KU, TU, wU] = UU;
            this.place = {
              kind: jU,
              place: eU,
              job: nU,
              level: FU,
              expInto: OU,
              expNeeded: pU,
              status: null === KU ? null : An(KU),
              next: null === TU ? null : {
                item: TU[0],
                nameKey: TU[1],
                level: TU[2]
              },
              stats: wU.map((UU => {
                let [jU, eU, nU, FU] = UU;
                return {
                  stat: jU,
                  value: eU,
                  max: nU,
                  boosted: FU
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [eU, nU, FU, OU, pU, KU, TU, wU, qU] = UU;
            this.place = {
              kind: eU,
              houseName: nU,
              ownerName: FU,
              isOwner: OU,
              visitorsAllowed: pU,
              pvp: KU,
              parkour: TU,
              runStartedAt: wU < 0 ? null : this.getRunStart(jU - wU),
              bestTimes: qU.map((UU => {
                let [jU, eU] = UU;
                return {
                  playerName: jU,
                  seconds: eU
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [jU, eU, nU] = UU;
            this.place = {
              kind: jU,
              eliminations: eU,
              wins: nU
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(UU) {
        var jU;
        const eU = "hudHome" === (null === (jU = this.place) || void 0 === jU ? void 0 : jU.kind) ? this.place.runStartedAt : null;
        return null !== eU && Math.abs(eU - UU) < 500 ? eU : UU
      }
    }

    function An(UU) {
      switch (UU[0]) {
        case "hudTier":
          return {
            kind: UU[0], tierKey: UU[1], locked: UU[2]
          };
        case "hudBay":
          return {
            kind: UU[0], materialKey: UU[1], objectKey: UU[2], percent: UU[3]
          };
        case "hudBayEmpty":
          return {
            kind: UU[0]
          };
        case "hudFarmTier":
          return {
            kind: UU[0], goldenPercent: UU[1]
          }
      }
    }
    var Jn = eU(6554),
      Wn = eU(1466),
      an = eU(1173),
      zn = eU(6818),
      fn = eU(1600),
      tn = eU(938);
    const Hn = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"i":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Dn = tn.g.ou,
      Rn = 1e3 * Dn,
      Ln = Dn,
      Sn = Ln + 2 * Dn,
      cn = 4 * Sn + Ln;

    function Nn(UU, jU, eU) {
      return jU >= UU.x0 && jU <= UU.x1 && eU >= UU.z0 && eU <= UU.z1
    }
    const Xn = Hn.i,
      En = Object.fromEntries(Object.entries(Hn.e).map((UU => {
        let [jU, {
          name: eU
        }] = UU;
        return [jU, eU]
      })));

    function Bn(UU, jU) {
      return [Rn + Ln + UU * Sn, Rn + Ln + jU * Sn]
    }

    function Zn() {
      const UU = [];
      Xn.forEach(((jU, eU) => {
        jU.forEach(((jU, nU) => {
          if ("residential" !== jU.kind) return;
          const [FU, OU] = Bn(nU, eU);
          for (const [eU, pU, KU] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) UU.push({
            chunk: [FU / Dn + eU, 0, OU / Dn + pU],
            facing: KU,
            neighbourhood: jU.name
          })
        }))
      }));
      const jU = Rn + cn / 2,
        eU = UU => {
          let {
            chunk: eU
          } = UU;
          return Math.hypot(eU[0] * Dn + Dn / 2 - jU, eU[2] * Dn + Dn / 2 - jU)
        };
      return UU.sort(((UU, jU) => eU(UU) - eU(jU)))
    }
    const rn = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Yn = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function In(UU, jU) {
      switch (jU) {
        case "quarry":
          return En.quarry;
        case "demolitionYard":
          return En.industry;
        case "marketStreet":
          return En.market;
        case "farm":
          return En.farm;
        case "lumberMill":
          return En.lumberMill;
        case "supermarket":
          return UU("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return UU(`greenvilleGame:${jU}`)
      }
    }

    function Gn(UU) {
      let {
        controller: jU,
        children: eU
      } = UU;
      (0, fU.i)(wn, null);
      const [nU, OU] = (0, FU.useState)(null), [pU, KU] = (0, FU.useState)(null);
      (0, Jn.l)(pU, ".RightElements"),
      function(UU) {
        const jU = (0, zn.f)(WU.r),
          eU = (0, an.o)(Wn.s);
        (0, FU.useLayoutEffect)((() => {
          if (!UU || null === jU || !eU) return;
          const nU = new ResizeObserver((() => {
            UU.style.setProperty("--greenville-top-bar-below", `${Math.ceil(jU-UU.getBoundingClientRect().top)}px`)
          }));
          return nU.observe(UU, {
            box: "border-box"
          }), () => {
            nU.disconnect(), UU.style.removeProperty("--greenville-top-bar-below")
          }
        }), [UU, jU, eU])
      }(nU);
      const TU = jU.getPlace(),
        wU = "hudTown" === (null === TU || void 0 === TU ? void 0 : TU.kind) ? TU : null;
      return (0, DU.jsx)(WU.g, {
        placement: "topRight",
        children: (0, DU.jsx)("div", {
          ref: OU,
          className: "GreenvilleHudColumn",
          children: (0, DU.jsxs)("div", {
            ref: KU,
            className: "GreenvilleHudColumnStack",
            children: [eU, wU && (0, DU.jsx)(Vn, {
              levels: wU.levels
            }), "hudJob" === (null === TU || void 0 === TU ? void 0 : TU.kind) && (0, DU.jsx)(yn, {
              job: TU
            }), "hudHome" === (null === TU || void 0 === TU ? void 0 : TU.kind) && TU.bestTimes.length > 0 && (0, DU.jsx)(gn, {
              home: TU
            }), "hudSpleef" === (null === TU || void 0 === TU ? void 0 : TU.kind) && (0, DU.jsx)(ej.c, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, DU.jsx)(hn, {
                rows: [
                  ["greenvilleGame:spleefEliminations", TU.eliminations],
                  ["greenvilleGame:spleefWins", TU.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function hn(UU) {
      let {
        rows: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: jU.map((UU => {
          let [jU, nU] = UU;
          return (0, DU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eU(jU)
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Uj.g)(nU)
            })]
          }, jU)
        }))
      })
    }

    function Vn(UU) {
      let {
        levels: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, DU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eU("greenvilleGame:jobs")
        }), (0, DU.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: nU.map(((UU, nU) => {
            const FU = jU[nU],
              OU = eU(`greenvilleGame:${UU}`);
            return (0, DU.jsxs)("li", {
              className: JU()("GreenvilleJobsStripJob", {
                Max: FU >= 50
              }),
              "aria-label": eU("greenvilleGame:jobLevel", {
                job: OU,
                level: FU
              }),
              children: [(0, DU.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, DU.jsx)(aU.c, {
                  itemName: rn[UU],
                  amount: 0
                })
              }), (0, DU.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: OU
              }), (0, DU.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: eU("greenvilleGame:levelShort", {
                  level: FU
                })
              })]
            }, UU)
          }))
        })]
      })
    }

    function yn(UU) {
      let {
        job: {
          stats: jU,
          next: eU
        }
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [jU.length > 0 && (0, DU.jsx)(ej.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, DU.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: jU.map((UU => {
              let {
                stat: jU,
                value: eU,
                max: FU,
                boosted: OU
              } = UU;
              return (0, DU.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, DU.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: nU(Yn[jU])
                }), (0, DU.jsxs)("span", {
                  className: JU()("GreenvilleTrackerValue", {
                    Boosted: OU
                  }),
                  children: [(0, Uj.g)(eU), null !== FU && `/${(0,Uj.g)(FU)}`]
                })]
              }, jU)
            }))
          })
        }), null !== eU && (0, DU.jsxs)(ej.c, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: nU("greenvilleGame:nextUnlock")
          }), (0, DU.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, DU.jsx)(aU.c, {
                itemName: eU.item,
                amount: 0
              })
            }), (0, DU.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, DU.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: nU(eU.nameKey)
              }), (0, DU.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: nU("greenvilleGame:unlockAtLevel", {
                  level: eU.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function gn(UU) {
      let {
        home: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, rU.P)(), FU = (0, je.j)("hiddenPlayerNames");
      return (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, DU.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, DU.jsx)(Dj.c, {
            name: "trophy"
          }), eU("greenvilleGame:parkourBestTimes")]
        }), (0, DU.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: jU.bestTimes.slice(0, 3).map(((UU, jU) => {
            let {
              playerName: OU,
              seconds: pU
            } = UU;
            return (0, DU.jsxs)("li", {
              className: JU()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === jU
              }),
              children: [(0, DU.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: jU + 1
              }), (0, DU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, fn.d)(OU, FU)
              }), (0, DU.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: eU("greenvilleGame:parkourTime", {
                  seconds: pU.toLocaleString(nU.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${jU}|${OU}`)
          }))
        })]
      })
    }
    const Qn = "greenvilleLevelUpsView";
    class Cn {
      constructor(UU) {
        this.publishReveals = UU, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = UU => {
          var jU, eU;
          this.dispose(), this.heldAfterToken = null !== (jU = null === (eU = this.reveals[0]) || void 0 === eU ? void 0 : eU.token) && void 0 !== jU ? jU : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), UU)
        }, this.celebrate = (UU, jU) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: UU,
            gold: jU,
            token: ++this.token
          }])
        }, this.revealed = UU => {
          this.setReveals(this.reveals.filter((jU => jU.token !== UU)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((UU => UU.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Gu(UU) {
        const [jU, eU, nU] = UU;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: jU,
          level: eU,
          unlocks: nU.map((UU => {
            let [jU, eU, nU] = UU;
            return {
              item: jU,
              nameKey: eU,
              level: nU
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(UU) {
        this.reveals = UU, this.publishReveals(this.getReveals())
      }
    }
    const mn = [{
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
      kn = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      sn = Array.from({
        length: 16
      }, ((UU, jU) => ({
        "--angle": 360 * jU / 16 + jU % 3 * 7 + "deg",
        "--distance": 5 + jU % 4 * 1.2 + "rem",
        "--delay": jU % 5 * 30 + "ms"
      })));

    function bn(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(Qn, null);
      const eU = jU.getReveals();
      return 0 === eU.length ? null : (0, EU.createPortal)((0, DU.jsx)(Mn, {
        reveal: eU[0],
        onDone: jU.revealed
      }, eU[0].token), document.body)
    }

    function Mn(UU) {
      let {
        reveal: jU,
        onDone: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), OU = (0, FU.useRef)(null), pU = "levelUp" === jU.kind ? jU.unlocks : [], KU = 0 === pU.length ? 2600 : 4200;
      return (0, FU.useLayoutEffect)((() => {
        const UU = document.querySelector(".GreenvilleTopBar");
        UU && OU.current.style.setProperty("--top-bar-bottom", `${UU.getBoundingClientRect().bottom}px`)
      }), []), (0, FU.useEffect)((() => {
        const UU = OU.current.animate(mn, {
          duration: KU,
          fill: "both"
        });
        return UU.onfinish = () => {
          eU(jU.token)
        }, () => {
          UU.onfinish = null, UU.cancel()
        }
      }), [jU, KU, eU]), (0, DU.jsxs)("div", {
        ref: OU,
        className: JU()("GreenvilleLevelUpReveal", {
          Plain: 0 === pU.length
        }),
        style: {
          "--reveal-ms": `${KU}ms`,
          "--unlock-count": pU.length
        },
        role: "status",
        children: [pU.length > 0 && (0, DU.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, DU.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, DU.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, DU.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, DU.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: sn.map(((UU, jU) => (0, DU.jsx)("span", {
                style: UU
              }, jU)))
            }), (0, DU.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: pU.map((UU => (0, DU.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, DU.jsx)(aU.c, {
                  itemName: UU.item,
                  amount: 0
                })
              }, `${UU.level}|${UU.nameKey}`)))
            })]
          })
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === jU.kind && (0, DU.jsx)(xn, {
            levelUp: jU
          }), "celebration" === jU.kind && (0, DU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: nU(kn[jU.celebration], {
              gold: (0, Uj.g)(jU.gold)
            })
          })]
        })]
      })
    }

    function xn(UU) {
      let {
        levelUp: {
          job: jU,
          level: eU,
          unlocks: nU
        }
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), OU = FU(`greenvilleGame:${jU}`);
      return (0, DU.jsxs)(DU.Fragment, {
        children: [nU.length > 0 && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: FU("greenvilleGame:levelUpUnlockHeading", {
              job: OU,
              level: 1 === nU.length ? nU[0].level : eU
            })
          }), (0, DU.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: nU.map((UU => (0, DU.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: FU(UU.nameKey)
            }, `${UU.level}|${UU.nameKey}`)))
          })]
        }), 0 === nU.length && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: FU("greenvilleGame:levelUpHeading")
          }), (0, DU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: FU("greenvilleGame:jobLevel", {
              job: OU,
              level: eU
            })
          })]
        })]
      })
    }
    const vn = "greenvilleMarketView";

    function Pn(UU) {
      return UU.map((UU => {
        let [jU, eU, nU, FU, OU, pU] = UU;
        return {
          key: `${jU}|${eU}|${nU}|${FU}|${OU}`,
          icon: jU,
          target: [eU, nU, FU],
          item: OU,
          label: pU
        }
      }))
    }

    function dn(UU, jU) {
      return jU > 0 ? UU + jU : 0
    }
    class UF {
      constructor(UU) {
        this.Au = UU, this.view = null
      }
      getView() {
        return this.view
      }
      Gu(UU) {
        const jU = performance.now();
        switch (UU[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [eU, nU, FU, OU, pU, KU] = UU;
            this.view = {
              job: {
                kind: eU,
                goods: nU,
                shelves: OU,
                speedyEndsAt: dn(jU, pU),
                onTimeEndsAt: dn(jU, KU)
              },
              waypoints: Pn(FU)
            };
            break
          }
          case "marketStock": {
            const [eU, nU, FU, OU, pU] = UU;
            this.view = {
              job: {
                kind: eU,
                goods: nU,
                shelves: [],
                speedyEndsAt: dn(jU, OU),
                onTimeEndsAt: dn(jU, pU)
              },
              waypoints: Pn(FU)
            };
            break
          }
          case "marketDeliver": {
            const [eU, nU, FU, OU, pU, KU] = UU;
            this.view = {
              job: {
                kind: eU,
                parcelsLeft: nU,
                delivered: FU,
                gold: OU,
                endsAt: jU + KU
              },
              waypoints: Pn(pU)
            };
            break
          }
        }
        this.Au(this.view)
      }
    }
    var jF = eU(42466);
    const eF = [{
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

    function nF(UU) {
      var jU;
      let {
        controller: eU
      } = UU;
      (0, fU.i)(vn, null);
      const nU = null === (jU = eU.getView()) || void 0 === jU ? void 0 : jU.job;
      return "marketDeliver" !== (null === nU || void 0 === nU ? void 0 : nU.kind) ? null : (0, DU.jsx)(WU.g, {
        placement: "topCentre",
        children: (0, DU.jsx)(FF, {
          endsAt: nU.endsAt,
          delivered: nU.delivered
        })
      })
    }

    function FF(UU) {
      let {
        endsAt: jU,
        delivered: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), OU = (0, jF.g)(jU), pU = (0, FU.useRef)(null), KU = (0, FU.useRef)(null), TU = (0, FU.useRef)({
        endsAt: jU,
        delivered: eU
      }), [wU, uU] = (0, FU.useState)(null);
      return (0, FU.useLayoutEffect)((() => {
        const UU = eU > TU.current.delivered ? Math.round((jU - TU.current.endsAt) / 1e3) : 0;
        var nU;
        (TU.current = {
          endsAt: jU,
          delivered: eU
        }, UU <= 0) || (uU((jU => {
          var eU;
          return {
            seconds: UU,
            token: (null !== (eU = null === jU || void 0 === jU ? void 0 : jU.token) && void 0 !== eU ? eU : 0) + 1
          }
        })), (0, qU.b)() || (null === (nU = KU.current) || void 0 === nU || nU.cancel(), KU.current = pU.current.animate(eF, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [jU, eU]), (0, FU.useEffect)((() => () => {
        var UU;
        null === (UU = KU.current) || void 0 === UU || UU.cancel()
      }), []), (0, DU.jsxs)("div", {
        className: JU()("GreenvilleMarketCountdown Market", {
          Urgent: OU < 10
        }),
        role: "timer",
        children: [(0, DU.jsx)("div", {
          ref: pU,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, jF.b)(OU)
        }), null !== wU && (0, DU.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            uU(null)
          },
          children: nU("greenvilleGame:marketCountdownAdded", {
            seconds: wU.seconds
          })
        }, wU.token)]
      })
    }

    function OF(UU) {
      var jU;
      let {
        controller: eU
      } = UU;
      (0, fU.i)(vn, null);
      const nU = null === (jU = eU.getView()) || void 0 === jU ? void 0 : jU.job;
      return nU ? (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === nU.kind && (0, DU.jsx)(TF, {
          shift: nU
        }), "marketDeliver" !== nU.kind && (0, DU.jsx)(pF, {
          task: nU
        })]
      }) : null
    }

    function pF(UU) {
      let {
        task: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)(), nU = "marketPick" === jU.kind && jU.goods.every((UU => {
        let [, jU] = UU;
        return 0 === jU
      }));
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eU("marketPick" === jU.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, DU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: jU.goods.map((UU => {
            let [jU, nU, FU] = UU;
            return (0, DU.jsxs)("li", {
              className: JU()("GreenvilleTrackerRow", {
                Done: 0 === nU
              }),
              children: [(0, DU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, DU.jsx)(aU.c, {
                  itemName: jU,
                  amount: 0
                })
              }), (0, DU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Kn.f)(eU, jU)
              }), (0, DU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [FU - nU, "/", FU]
              })]
            }, jU)
          }))
        }), nU && (0, DU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eU("greenvilleGame:marketPanelReturn")
        }), (0, DU.jsx)(KF, {
          speedyEndsAt: jU.speedyEndsAt,
          onTimeEndsAt: jU.onTimeEndsAt
        })]
      })
    }

    function KF(UU) {
      let {
        speedyEndsAt: jU,
        onTimeEndsAt: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), FU = (0, jF.g)(jU), OU = (0, jF.g)(eU);
      return FU > 0 ? (0, DU.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: nU("greenvilleGame:marketPanelSpeedy", {
          seconds: FU
        })
      }) : OU > 0 ? (0, DU.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: nU("greenvilleGame:marketPanelOnTime", {
          seconds: OU
        })
      }) : null
    }

    function TF(UU) {
      let {
        shift: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: eU("greenvilleGame:marketPanelDeliveries")
        }), (0, DU.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, DU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eU("greenvilleGame:marketPanelParcels")
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jU.parcelsLeft
            })]
          }), (0, DU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eU("greenvilleGame:marketPanelDelivered")
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jU.delivered
            })]
          }), (0, DU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: eU("greenvilleGame:marketPanelEarned")
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, DU.jsx)(aU.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Uj.g)(jU.gold)
            })]
          })]
        }), 0 === jU.parcelsLeft && (0, DU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: eU("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var wF = eU(66388);
    const qF = [1, .8, .2],
      uF = .02,
      AF = [];
    class lF {
      constructor(UU, jU) {
        this.api = UU, this.market = jU, this.shelves = AF, this.goods = new Map
      }
      frame() {
        var UU;
        const jU = null === (UU = this.market.getView()) || void 0 === UU ? void 0 : UU.job,
          eU = "marketPick" === (null === jU || void 0 === jU ? void 0 : jU.kind) ? jU.shelves : AF;
        if (eU !== this.shelves) {
          this.shelves = eU;
          for (const [UU, jU] of this.goods) {
            eU.some((jU => {
              let [eU] = jU;
              return eU === UU
            })) || (this.disposeMeshes(jU), this.goods.delete(UU))
          }
          for (const [UU, jU] of eU) this.goods.has(UU) || this.goods.set(UU, [this.buildMesh(jU, !1), this.buildMesh(jU, !0)])
        }
      }
      dispose() {
        for (const UU of this.goods.values()) this.disposeMeshes(UU);
        this.goods.clear(), this.shelves = AF
      }
      buildMesh(UU, jU) {
        const eU = [UU[0], UU[1], UU[2]],
          nU = [],
          FU = [];
        for (let OU = 0; OU < UU.length; OU += 6) {
          const pU = [UU[OU] - eU[0] - uF, UU[OU + 1] - eU[1] - uF, UU[OU + 2] - eU[2] - uF],
            KU = [UU[OU + 3] - eU[0] + uF, UU[OU + 4] - eU[1] + uF, UU[OU + 5] - eU[2] + uF],
            TU = [KU[0] - pU[0], KU[1] - pU[1], KU[2] - pU[2]],
            wU = [(pU[0] + KU[0]) / 2, (pU[1] + KU[1]) / 2, (pU[2] + KU[2]) / 2];
          jU ? (0, wF.b)(nU, FU, wU, TU, .06) : (0, wF.h)(nU, FU, wU, TU)
        }
        return this.api.createGameMesh({
          positions: nU,
          indices: FU
        }, {
          rgb: qF,
          alpha: jU ? .85 : .14
        }, eU)
      }
      disposeMeshes(UU) {
        for (const jU of UU) this.api.disposeGameMesh(jU)
      }
    }
    const JF = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      WF = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function aF(UU) {
      let {
        market: jU,
        markers: eU
      } = UU;
      (0, fU.i)(vn, null);
      const nU = jU.getView();
      if (null === nU || void 0 === nU || !nU.waypoints.length) return null;
      const {
        job: FU,
        waypoints: OU
      } = nU, pU = "marketDeliver" === FU.kind ? [] : FU.goods;
      return (0, DU.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: OU.map((UU => {
          var jU, nU;
          return (0, DU.jsx)(zF, {
            waypoint: UU,
            left: null !== (jU = null === (nU = pU.find((jU => {
              let [eU] = jU;
              return eU === UU.item
            }))) || void 0 === nU ? void 0 : nU[1]) && void 0 !== jU ? jU : null,
            bind: eU.waypoints.bindMarker(UU.key)
          }, UU.key)
        }))
      })
    }

    function zF(UU) {
      let {
        waypoint: {
          icon: jU,
          item: eU,
          label: nU
        },
        left: FU,
        bind: OU
      } = UU;
      return (0, DU.jsxs)(fF, {
        bind: OU,
        look: WF[jU],
        label: nU,
        children: [null !== eU && (0, DU.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, DU.jsx)(aU.c, {
            itemName: eU,
            amount: 0
          })
        }), null !== FU && (0, DU.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", FU]
        }), null === eU && (0, DU.jsx)(Dj.c, {
          name: JF[jU]
        })]
      })
    }

    function fF(UU) {
      let {
        bind: jU,
        look: eU,
        label: nU,
        extra: FU,
        children: OU
      } = UU;
      return (0, DU.jsxs)("div", {
        ref: jU,
        className: JU()("GreenvilleMarketWaypoint", {
          House: "house" === eU,
          Shelf: "shelf" === eU
        }),
        children: ["house" === eU && (0, DU.jsx)(tF, {}), (0, DU.jsx)(ej.c, {
          level: "plain" === eU ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: OU
        }), FU, (0, DU.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== nU && (0, DU.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: nU
          }), (0, DU.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function tF() {
      const UU = (0, FU.useRef)(null);
      return (0, Qe.d)(UU), (0, DU.jsx)("span", {
        ref: UU,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const HF = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class DF {
      constructor(UU) {
        this.market = UU, this.waypoints = new wU.b(HF, "greenvilleGame:marketDistance")
      }
      frame(UU, jU) {
        this.waypoints.setRender(UU);
        const eU = this.market.getView();
        if (eU && this.waypoints.hasMarkers())
          for (const {
              key: nU,
              icon: FU,
              target: OU
            }
            of eU.waypoints) {
            const [UU, pU, KU] = OU;
            if (this.waypoints.update(nU, UU, pU + 1, KU, jU), "marketShelf" === FU && "marketPick" === eU.job.kind) {
              const eU = null !== jU && Math.hypot(UU - jU[0], KU - jU[2]) < 6;
              this.waypoints.toggleClass(nU, "Near", eU)
            }
          }
      }
    }
    const RF = "greenvilleMapView",
      LF = {
        open: !1
      };
    class SF extends zj {
      constructor(UU, jU, eU) {
        super(LF, UU, jU), this.nav = eU, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(UU) {
        super.set(UU), this.nav.setFullMapOpen(UU.open)
      }
    }
    var cF = eU(66849),
      NF = eU(66859);
    const XF = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function oF(UU, jU) {
      return jU.map(((jU, eU) => {
        const nU = jU.lastIndexOf(" "),
          FU = jU.slice(nU + 1);
        let OU = XF[FU];
        return void 0 === OU && (console.warn(`Greenville street "${jU}" has no suffix abbreviation`), OU = FU), {
          axis: UU,
          line: eU,
          name: jU,
          shortName: jU.slice(0, nU),
          suffix: OU
        }
      }))
    }
    const EF = {
        eastWest: oF("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: oF("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      BF = {
        kind: "outside"
      };

    function ZF(UU, jU, eU) {
      return 100 * (UU + 1) + jU + (eU ? 1 : 0)
    }

    function rF(UU, jU, eU, nU) {
      return {
        x0: Rn + UU,
        z0: Rn + jU,
        x1: Rn + UU + eU - 1,
        z1: Rn + jU + nU - 1
      }
    }
    let YF = null;

    function IF(UU, jU, eU, nU) {
      if (nU && "outside" !== nU.kind) {
        const {
          box: eU
        } = nU;
        if (!Nn(eU, UU, jU) && Nn({
            x0: eU.x0 - 2,
            z0: eU.z0 - 2,
            x1: eU.x1 + 2,
            z1: eU.z1 + 2
          }, UU, jU)) return nU
      }
      return function(UU, jU, eU) {
        const {
          eastWest: nU,
          northSouth: FU
        } = EF;
        switch (UU.kind) {
          case "outside":
            return BF;
          case "street": {
            const jU = UU.segment * Sn + Ln,
              eU = UU.line * Sn;
            return {
              kind: "street",
              box: "eastWest" === UU.axis ? rF(jU, eU, Sn - Ln, Ln) : rF(eU, jU, Ln, Sn - Ln),
              street: EF[UU.axis][UU.line],
              block: 100 * (UU.segment + 1)
            }
          }
          case "junction": {
            const OU = rF(UU.column * Sn, UU.row * Sn, Ln, Ln),
              pU = [nU[UU.row], FU[UU.column]],
              KU = "street" === (null === eU || void 0 === eU ? void 0 : eU.kind) ? eU.street : "junction" === (null === eU || void 0 === eU ? void 0 : eU.kind) ? eU.along : null,
              TU = KU && pU.includes(KU) ? KU : Math.abs(Math.sin(jU)) > Math.abs(Math.cos(jU)) ? pU[0] : pU[1];
            return {
              kind: "junction",
              box: OU,
              along: TU,
              cross: TU === pU[0] ? pU[1] : pU[0]
            }
          }
          case "plot": {
            const jU = UU.column * Sn + Ln + UU.dx * Ln,
              eU = UU.row * Sn + Ln + UU.dz * Ln,
              FU = 0 === UU.dz;
            return {
              kind: "plot",
              box: rF(jU, eU, Ln, Ln),
              plotId: (OU = (Rn + jU) / Ln, pU = (Rn + eU) / Ln, YF || (YF = new Map(Zn().map(((UU, jU) => {
                let {
                  chunk: eU
                } = UU;
                return [`${eU[0]},${eU[2]}`, jU + 1]
              })))), YF.get(`${OU},${pU}`)),
              number: ZF(UU.column, 0 === UU.dx ? 30 : 70, FU),
              street: nU[FU ? UU.row : UU.row + 1],
              neighbourhood: UU.neighbourhood
            }
          }
          case "tile": {
            const {
              column: jU,
              row: eU,
              district: FU
            } = UU;
            return {
              kind: "tile",
              box: rF(jU * Sn + Ln, eU * Sn + Ln, Sn - Ln, Sn - Ln),
              district: FU,
              number: ZF(jU, 50, !0),
              street: nU[eU]
            }
          }
        }
        var OU, pU
      }(function(UU, jU) {
        const eU = UU - Rn,
          nU = jU - Rn;
        if (eU < 0 || nU < 0 || eU >= cn || nU >= cn) return {
          kind: "outside"
        };
        const FU = Math.floor(eU / Sn),
          OU = Math.floor(nU / Sn),
          pU = eU - FU * Sn - Ln,
          KU = nU - OU * Sn - Ln;
        if (pU < 0 && KU < 0) return {
          kind: "junction",
          column: FU,
          row: OU
        };
        if (KU < 0) return {
          kind: "street",
          axis: "eastWest",
          line: OU,
          segment: FU
        };
        if (pU < 0) return {
          kind: "street",
          axis: "northSouth",
          line: FU,
          segment: OU
        };
        const TU = Xn[OU][FU];
        return "residential" === TU.kind ? {
          kind: "plot",
          column: FU,
          row: OU,
          dx: Math.floor(pU / Ln),
          dz: Math.floor(KU / Ln),
          neighbourhood: TU.name
        } : {
          kind: "tile",
          column: FU,
          row: OU,
          district: TU.district
        }
      }(UU, jU), eU, nU)
    }

    function GF(UU) {
      switch (UU.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${UU.along.name}|${UU.cross.name}`;
        case "plot":
        case "tile":
          return `${UU.kind}|${UU.number}|${UU.street.name}`;
        case "street":
          return `street|${UU.block}|${UU.street.name}`
      }
    }
    const hF = tn.g.ou,
      VF = {
        origin: Rn,
        size: cn,
        SF: -2 * hF,
        cF: 4 * hF
      },
      yF = new Set(["quarry", "industry"]);
    const iF = {
        origin: 1562 * hF,
        size: 13 * hF,
        SF: 0,
        cF: 5 * hF
      },
      gF = eU.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var QF = eU(66868),
      CF = eU(66853),
      mF = eU(43360),
      kF = eU(43358),
      sF = eU(966);
    const bF = tn.g.ou;
    class MF {
      constructor(UU, jU, eU) {
        this.api = UU, this.map = jU, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(bF, bF), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.ll = !1, this.ids = new Uint16Array(bF * bF), this.tops = new Int32Array(bF * bF), this.edgeIds = new Uint16Array(bF), this.edgeTops = new Int32Array(bF), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = UU => {
          this.cancelIdle = null;
          let jU = !1;
          const eU = performance.now();
          let nU = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const FU of this.order) {
              if (!this.readVersions(FU)) continue;
              const OU = !UU.didTimeout && UU.timeRemaining() < 2;
              if (!nU && (OU || performance.now() - eU > 6)) {
                jU = !0;
                break
              }
              nU = !1, this.versions.set(this.current, FU * this.layers), this.paint(FU % this.columns, Math.floor(FU / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(jU ? 0 : 500)
        };
        const {
          origin: nU,
          size: FU,
          SF: OU,
          cF: pU
        } = jU.area;
        this.columns = FU / bF, this.lowestLayer = OU / bF, this.layers = (pU - OU) / bF, this.plots = new Set(eU.map((UU => {
          let {
            chunkX: jU,
            chunkZ: eU
          } = UU;
          return eU * this.columns + jU
        }))), this.heights = new Int32Array(FU * FU).fill(mF.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = FU, this.canvas.height = FU, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== eU.length ? (this.focusOn(nU + FU / 2, nU + FU / 2), Promise.all([(0, kF.b)(), this.drawBakedMap()]).then((UU => {
          let [jU] = UU;
          this.colours = {
            lookup: jU,
            drawn: jU.getDrawnIds()
          }
        }), (UU => {
          console.error("Greenville map: block colours failed to load", UU)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(UU) {
        this.host = UU, null === UU || void 0 === UU || UU.replaceChildren(this.canvas)
      }
      focusOn(UU, jU) {
        const {
          columns: eU
        } = this, {
          origin: nU
        } = this.map.area, FU = Math.min(eU - 1, Math.max(0, Math.floor((UU - nU) / bF))), OU = Math.min(eU - 1, Math.max(0, Math.floor((jU - nU) / bF)));
        FU === this.focus.column && OU === this.focus.row || (this.focus = {
          column: FU,
          row: OU
        }, this.order = [...this.plots].sort(((UU, jU) => Math.hypot(UU % eU - FU, Math.floor(UU / eU) - OU) - Math.hypot(jU % eU - FU, Math.floor(jU / eU) - OU))))
      }
      forget(UU, jU) {
        const eU = jU * this.columns + UU;
        this.stale[eU] = 1, this.versions.fill(NaN, eU * this.layers, (eU + 1) * this.layers)
      }
      dispose() {
        var UU, jU;
        null !== this.timer && clearTimeout(this.timer), null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.host = null, this.ll = !0, null === (jU = this.baked) || void 0 === jU || jU.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const UU = await fetch(this.map.imageUrl);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          const jU = await createImageBitmap(await UU.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.ll) return void jU.close();
          this.baked = jU, this.context.drawImage(jU, 0, 0)
        } catch (UU) {
          console.error("Greenville map: the baked map failed to load", UU)
        }
      }
      schedule(UU) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, sF.c)(this.pass, {
            timeoutMs: 1e3
          })
        }), UU)
      }
      readVersions(UU) {
        const {
          origin: jU
        } = this.map.area, eU = jU / bF + UU % this.columns, nU = jU / bF + Math.floor(UU / this.columns);
        let FU = !1;
        for (let pU = 0; pU < this.layers; pU++) {
          var OU;
          const jU = null !== (OU = this.api.getChunkVersion(eU, this.lowestLayer + pU, nU)) && void 0 !== OU ? OU : 0;
          this.current[pU] = jU, FU ||= jU !== this.versions[UU * this.layers + pU]
        }
        return FU
      }
      repaintIfPainted(UU, jU) {
        const eU = jU * this.columns + UU;
        UU < this.columns && jU < this.columns && 1 === this.painted[eU] && this.versions.fill(NaN, eU * this.layers, (eU + 1) * this.layers)
      }
      storeHeights(UU, jU) {
        const {
          size: eU
        } = this.map.area;
        let nU = !1,
          FU = !1;
        for (let OU = 0; OU < this.ids.length; OU++) {
          const pU = OU % bF,
            KU = Math.floor(OU / bF),
            TU = (jU * bF + KU) * eU + UU * bF + pU,
            wU = 0 === this.ids[OU] ? mF.e : this.tops[OU];
          this.heights[TU] !== wU && (nU ||= pU === bF - 1, FU ||= KU === bF - 1, this.heights[TU] = wU)
        }
        nU && this.repaintIfPainted(UU + 1, jU), FU && this.repaintIfPainted(UU, jU + 1)
      }
      readEdgeHeights(UU, jU, eU, nU, FU) {
        const {
          origin: OU,
          size: pU,
          SF: KU,
          cF: TU
        } = this.map.area;
        this.api.readColumnTops(UU, jU, eU, nU, KU, TU, FU, this.edgeIds, this.edgeTops);
        const wU = eU - UU;
        for (let qU = 0; qU < bF; qU++) {
          const eU = (jU - OU + Math.floor(qU / wU)) * pU + UU - OU + qU % wU;
          this.heights[eU] = 0 === this.edgeIds[qU] ? mF.e : this.edgeTops[qU]
        }
      }
      paint(UU, jU, eU, nU) {
        const {
          origin: FU,
          size: OU,
          SF: pU,
          cF: KU
        } = this.map.area, TU = jU * this.columns + UU, wU = 1 === this.stale[TU];
        this.stale[TU] = 0;
        const qU = FU + UU * bF,
          uU = FU + jU * bF,
          AU = OU - (UU + 1) * bF,
          {
            ids: lU,
            tops: JU,
            heights: WU
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(wU && (this.context.clearRect(AU, jU * bF, bF, bF), this.baked && this.context.drawImage(this.baked, AU, jU * bF, bF, bF, AU, jU * bF, bF, bF), lU.fill(0), this.storeHeights(UU, jU)));
        this.painted[TU] = 1, this.api.readColumnTops(qU, uU, qU + bF, uU + bF, pU, KU, nU, lU, JU), this.storeHeights(UU, jU), this.plots.has(TU - 1) || this.readEdgeHeights(qU - 1, uU, qU, uU + bF, nU), this.plots.has(TU - this.columns) || this.readEdgeHeights(qU, uU - 1, qU + bF, uU, nU);
        const aU = this.image.data;
        for (let zU = 0; zU < bF; zU++)
          for (let nU = 0; nU < bF; nU++) {
            const FU = 4 * (zU * bF + bF - 1 - nU),
              pU = lU[zU * bF + nU];
            if (0 === pU) {
              aU[FU + 3] = 0;
              continue
            }
            const KU = UU * bF + nU,
              TU = jU * bF + zU;
            eU.drawPixel(aU, FU, pU, JU[zU * bF + nU], WU[(TU - 1) * OU + KU], WU[TU * OU + KU - 1])
          }
        this.context.putImageData(this.image, AU, jU * bF)
      }
    }
    const xF = 5 * Math.PI / 180,
      vF = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class PF {
      constructor(UU) {
        this.onTerrainHost = UU, this.terrainHost = null, this.Cu = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...vF
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = UU => {
          this.terrainHost = UU, this.onTerrainHost()
        }, this.mountWorld = UU => {
          var jU;
          this.Cu = UU, this.written = {
            ...vF
          }, null === (jU = this.worldResize) || void 0 === jU || jU.disconnect(), this.worldResize = null, UU && (this.worldResize = new ResizeObserver((UU => {
            let [jU] = UU;
            this.worldPx = {
              width: jU.contentRect.width,
              height: jU.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(UU))
        }, this.mountArrow = UU => {
          var jU;
          this.arrowTrack = UU, this.arrow = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".GreenvilleNavArrow")) && void 0 !== jU ? jU : null, this.written = {
            ...vF
          }
        }, this.mountGoal = UU => {
          this.goalTrack = UU, UU && (UU.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(UU) {
        this.goal = UU, this.goalTrack && (this.goalTrack.hidden = null === UU), this.written.left = NaN
      }
      write(UU, jU, eU, nU, FU, OU, pU) {
        const {
          Cu: KU,
          arrowTrack: TU,
          arrow: wU,
          written: qU
        } = this;
        if (!KU || !TU || !wU) return;
        const uU = Math.abs(Math.atan2(Math.sin(eU - qU.heading), Math.cos(eU - qU.heading))),
          AU = OU !== qU.scale,
          {
            width: lU,
            height: JU
          } = this.worldPx,
          WU = AU || !(Math.hypot((nU - qU.left) * lU, (FU - qU.top) * JU) < 1),
          aU = AU || !(Math.hypot(UU - qU.u, jU - qU.v) * Math.min(lU, JU) * OU < 1);
        WU && (this.written.left = nU, this.written.top = FU, KU.style.transform = `translate(${100*nU}%, ${100*FU}%) scale(${OU})`, this.writeGoal(nU, FU, OU)), aU && (this.written.u = UU, this.written.v = jU, TU.style.transform = `translate(${100*UU}%, ${100*jU}%)`), (AU || uU >= xF) && (wU.style.transform = `translate(-50%, -50%) scale(${1/OU}) rotate(${180+180*eU/Math.PI}deg)`, this.written.heading = eU), AU && (KU.style.setProperty("--greenville-map-unzoom", String(1 / OU)), KU.style.setProperty("--greenville-map-fade", String(pU)), this.written.scale = OU)
      }
      writeGoal(UU, jU, eU) {
        const {
          goal: nU,
          goalTrack: FU
        } = this;
        if (!nU || !FU) return;
        const OU = UU + nU[0] * eU - .5,
          pU = jU + nU[1] * eU - .5,
          KU = Math.min(1, .4 / Math.max(Math.abs(OU), Math.abs(pU)));
        FU.style.transform = `translate(${100*(.5+OU*KU)}%, ${100*(.5+pU*KU)}%)`
      }
    }
    const dF = "greenvilleNavAddress",
      UO = "greenvilleNavPlots",
      jO = "greenvilleNavMarkers",
      eO = {
        kind: "outside"
      };
    class nO {
      constructor(UU, jU, eU, nU) {
        this.map = UU, this.publishAddress = jU, this.publishPlots = eU, this.publishMarkers = nU, this.address = eO, this.addressKey = GF(eO), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = CF.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new PF(this.placeTerrain), this.fullMap = new PF(this.placeTerrain);
        const {
          origin: FU,
          size: OU
        } = UU.area;
        this.logLocalScale = Math.log(OU / 80), this.plots = {
          plots: (UU.city ? Zn() : []).map(((UU, jU) => {
            let {
              chunk: eU,
              facing: nU
            } = UU;
            return {
              plotId: jU + 1,
              chunkX: eU[0] - FU / tn.g.ou,
              chunkZ: eU[2] - FU / tn.g.ou,
              facing: nU,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(UU) {
        this.terrain = new MF(UU, this.map, this.plots.plots)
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
      setGoal(UU) {
        const {
          origin: jU,
          size: eU
        } = this.map.area;
        this.minimap.setGoal(UU && [(jU + eU - UU.x) / eU, (UU.z - jU) / eU])
      }
      Gu(UU) {
        const jU = [...this.plots.plots];
        for (const [OU, pU, KU] of "plotsAll" === UU[0] ? UU[1] : [UU[1]]) {
          const UU = jU[OU - 1];
          var eU;
          if (UU.state === pU && UU.mine === KU || (jU[OU - 1] = {
              ...UU,
              state: pU,
              mine: KU
            }), UU.state !== pU) null === (eU = this.terrain) || void 0 === eU || eU.forget(UU.chunkX, UU.chunkZ)
        }
        this.plots = {
          plots: jU,
          animate: "plotsOne" === UU[0]
        };
        const nU = jU.find((UU => UU.mine)),
          FU = this.map.area.origin / tn.g.ou;
        this.homeGate = nU ? function(UU, jU, eU) {
          const nU = UU[0] * Dn,
            FU = UU[2] * Dn,
            OU = Dn / 2 + .5;
          return "north" === jU ? [nU + OU, FU - eU] : [nU + Dn - OU, FU + Dn + eU]
        }([nU.chunkX + FU, 0, nU.chunkZ + FU], nU.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(UU) {
        this.markers = UU.map((UU => {
          const [jU, eU] = [this.toMapUnits(UU[2]), this.toMapUnits(UU[3])];
          return "mapPlace" === UU[0] ? {
            kind: "place",
            place: UU[1],
            x: jU,
            z: eU
          } : {
            kind: "npc",
            face: null === UU[1] ? "npc" : `npc_${UU[1]}`,
            x: jU,
            z: eU
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(UU) {
        UU !== this.fullMapOpen && (this.fullMapOpen = UU, this.fullMapZoom = CF.e, this.placeTerrain())
      }
      setFullMapZoom(UU) {
        this.fullMapZoom = UU
      }
      frame(UU, jU, eU) {
        if (!jU) return;
        const nU = Math.floor(jU[0]),
          FU = Math.floor(jU[1]),
          OU = Math.floor(jU[2]),
          {
            origin: pU,
            size: KU
          } = this.map.area;
        if (nU !== this.block.x || FU !== this.block.y || OU !== this.block.z) {
          nU === this.block.x && OU === this.block.z || (this.terrain.focusOn(nU, OU), this.address = IF(nU, OU, UU.cameraHeading, this.address)), this.block = {
            x: nU,
            y: FU,
            z: OU
          };
          const jU = this.map.city && (TU = this.address, wU = FU, qU = this.inSewers, !(wU >= (qU ? -1 : -3)) && ("street" === TU.kind || "junction" === TU.kind || "tile" === TU.kind && !yF.has(TU.district))),
            eU = GF(this.address);
          eU === this.addressKey && jU === this.inSewers || (this.addressKey = eU, this.inSewers = jU, this.publishAddress(this.address))
        }
        var TU, wU, qU;
        const uU = performance.now(),
          AU = function(UU, jU, eU, nU) {
            return !UU || nU || "tile" === jU.kind && "quarry" === jU.district ? 1 : eU || "plot" !== jU.kind && "tile" !== jU.kind ? 0 : 1
          }(this.map.city, this.address, eU, this.inSewers);
        if (this.zoom !== AU) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const UU = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(uU - this.lastFrameMs) / 150);
          this.zoom += (AU - this.zoom) * (Number.isNaN(UU) ? 1 : UU), Math.abs(AU - this.zoom) < .002 && (this.zoom = AU)
        }
        this.lastFrameMs = uU;
        const lU = (pU + KU - jU[0]) / KU,
          JU = (jU[2] - pU) / KU,
          WU = UU.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: UU,
            x: jU,
            y: eU
          } = this.fullMapZoom;
          this.fullMap.write(lU, JU, WU, jU, eU, UU, 0)
        } else if (this.isMapShown()) {
          const UU = Math.exp(this.zoom * this.logLocalScale),
            jU = lU + (.5 - lU) * this.zoom - lU * UU,
            eU = JU + (.5 - JU) * this.zoom - JU * UU;
          this.minimap.write(lU, JU, WU, jU, eU, UU, this.zoom)
        }
      }
      toMapUnits(UU) {
        return (UU - this.map.area.origin) / tn.g.ou
      }
    }
    const FO = cn / tn.g.ou,
      OO = `matrix(-1 0 0 1 ${FO} 0)`,
      pO = .08,
      KO = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      TO = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      wO = {
        quarry: rn.mining,
        industry: rn.demolition,
        market: rn.market,
        lumberMill: rn.woodcutting,
        farm: rn.farming,
        dealership: "Light Blue Car"
      },
      qO = {
        drillBay: rn.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: rn.demolition,
        farmField: rn.farming,
        woods: rn.woodcutting
      },
      uO = Xn.flatMap(((UU, jU) => UU.map(((UU, eU) => ({
        tile: UU,
        x: 1 + 3 * eU,
        z: 1 + 3 * jU
      }))))),
      AO = uO.flatMap((UU => {
        let {
          tile: jU,
          x: eU,
          z: nU
        } = UU;
        return "residential" === jU.kind ? [] : [{
          tile: jU,
          x: eU,
          z: nU
        }]
      })),
      lO = uO.flatMap((UU => {
        let {
          tile: jU,
          x: eU,
          z: nU
        } = UU;
        return "residential" === jU.kind ? [{
          name: jU.name,
          x: eU,
          z: nU
        }] : []
      })),
      JO = [...EF.eastWest, ...EF.northSouth],
      WO = {
        "--greenville-sewers-fog": 32 / (2 * cn) * 100 + "%"
      },
      aO = {
        "--greenville-map-tile": 2 / FO * 100 + "cqw"
      };

    function zO(UU, jU) {
      return {
        left: (FO - UU) / FO * 100 + "%",
        top: jU / FO * 100 + "%"
      }
    }

    function fO(UU) {
      let {
        axis: jU,
        line: eU
      } = UU;
      const nU = .3,
        FU = 3 * eU + nU,
        OU = FO - .6;
      return "eastWest" === jU ? {
        x: nU,
        y: FU,
        width: OU,
        height: .4
      } : {
        x: FU,
        y: nU,
        width: .4,
        height: OU
      }
    }

    function tO(UU) {
      let {
        controller: jU,
        full: eU = !1
      } = UU;
      const nU = eU ? jU.fullMap : jU.minimap;
      (0, fU.i)(UO, null), (0, fU.i)(dF, null);
      const FU = jU.isInSewers(),
        {
          plots: OU,
          animate: pU
        } = jU.getPlots(),
        {
          city: KU
        } = jU.map;
      return (0, DU.jsxs)("div", {
        className: JU()("GreenvilleNavMap", {
          Full: eU,
          Sewers: FU
        }),
        style: eU ? aO : void 0,
        children: [(0, DU.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: nU.mountWorld,
          children: (0, DU.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [KU && (0, DU.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${FO} ${FO}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, DU.jsxs)("g", {
                transform: OO,
                children: [(0, DU.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: FO,
                  height: FO
                }), JO.map((UU => (0, DU.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...fO(UU)
                }, UU.name))), AO.map((UU => {
                  let {
                    tile: jU,
                    x: eU,
                    z: nU
                  } = UU;
                  return (0, DU.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": jU.district,
                    x: eU,
                    y: nU,
                    width: 2,
                    height: 2
                  }, jU.district)
                })), OU.map((UU => (0, DU.jsx)(RO, {
                  plot: UU,
                  animate: pU
                }, UU.plotId)))]
              })
            }), (0, DU.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: nU.mountTerrain
            }), KU && (0, DU.jsxs)(DU.Fragment, {
              children: [(0, DU.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${FO} ${FO}`,
                preserveAspectRatio: "none",
                children: (0, DU.jsx)("g", {
                  transform: OO,
                  children: OU.map((UU => (0, DU.jsx)("rect", {
                    className: JU()("GreenvilleNavLot", {
                      Vacant: "vacant" === UU.state,
                      Loading: "loading" === UU.state,
                      Mine: UU.mine
                    }),
                    x: UU.chunkX + pO,
                    y: UU.chunkZ + pO,
                    width: .84,
                    height: .84
                  }, UU.plotId)))
                })
              }), FU && (0, DU.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: gF,
                alt: "",
                draggable: !1
              }), AO.map((UU => {
                let {
                  tile: jU,
                  x: eU,
                  z: nU
                } = UU;
                const FU = wO[jU.district];
                return FU && (0, DU.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: zO(eU + 1, nU + 1),
                  children: (0, DU.jsx)(aU.c, {
                    itemName: FU,
                    amount: 0
                  })
                }, jU.district)
              })), eU && (0, DU.jsx)(HO, {}), (0, DU.jsx)(DO, {
                controller: jU
              })]
            }), (0, DU.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: nU.mountArrow,
              children: [FU && (0, DU.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: WO
              }), (0, DU.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, DU.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, DU.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), OU.map((UU => UU.mine && (0, DU.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: zO(UU.chunkX + .5, UU.chunkZ + ("north" === UU.facing ? 0 : 1)),
              children: (0, DU.jsx)(Dj.c, {
                name: "house"
              })
            }, UU.plotId)))]
          })
        }), !eU && (0, DU.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: jU.minimap.mountGoal,
          children: (0, DU.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, DU.jsx)(Dj.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function HO() {
      return (0, DU.jsxs)(DU.Fragment, {
        children: [AO.map((UU => {
          let {
            tile: jU,
            x: eU,
            z: nU
          } = UU;
          return (0, DU.jsx)("span", {
            className: JU()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: jU.district in wO
            }),
            style: zO(eU + 1, nU + 1),
            children: En[jU.district]
          }, jU.district)
        })), lO.map((UU => {
          let {
            name: jU,
            x: eU,
            z: nU
          } = UU;
          return (0, DU.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: zO(eU + 1, nU + 1),
            children: jU
          }, jU)
        }))]
      })
    }

    function DO(UU) {
      let {
        controller: jU
      } = UU;
      return (0, fU.i)(jO, null), (0, DU.jsx)(DU.Fragment, {
        children: jU.getMarkers().map(((UU, jU) => (0, DU.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: zO(UU.x, UU.z),
          children: ["npc" === UU.kind && (0, DU.jsx)(QF.c, {
            icon: UU.face
          }), "place" === UU.kind && (0, DU.jsx)(aU.c, {
            itemName: qO[UU.place],
            amount: 0
          })]
        }, jU)))
      })
    }
    const RO = (0, FU.memo)((function(UU) {
      let {
        plot: jU,
        animate: eU
      } = UU;
      const nU = (0, FU.useRef)(null),
        OU = (0, FU.useRef)(jU.state),
        pU = (0, FU.useRef)(null);
      return (0, FU.useLayoutEffect)((() => {
        var UU;
        const FU = OU.current;
        OU.current = jU.state, FU !== jU.state && (null === (UU = pU.current) || void 0 === UU || UU.cancel(), eU && !(0, qU.b)() && ("built" === jU.state ? pU.current = nU.current.animate(KO, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === jU.state && (pU.current = nU.current.animate(TO, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [jU.state]), (0, FU.useEffect)((() => () => {
        var UU;
        null === (UU = pU.current) || void 0 === UU || UU.cancel()
      }), []), (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: jU.chunkX + pO,
          y: jU.chunkZ + pO,
          width: .84,
          height: .84
        }), (0, DU.jsx)("rect", {
          ref: nU,
          className: JU()("GreenvilleNavPlotRoof", {
            Loading: "loading" === jU.state,
            Built: "built" === jU.state,
            Mine: jU.mine
          }),
          x: jU.chunkX + pO,
          y: jU.chunkZ + pO,
          width: .84,
          height: .84
        })]
      })
    }));

    function LO(UU) {
      let {
        controller: jU,
        nav: eU
      } = UU;
      const nU = (0, fU.i)(RF, jU.getView()),
        {
          t: OU
        } = (0, rU.P)(),
        pU = (0, FU.useRef)(null);
      return (0, DU.jsx)(Ej, {
        open: nU.open,
        onDismiss: jU.dismiss,
        title: OU("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, DU.jsxs)("div", {
          ref: pU,
          className: "GreenvilleMapFrame",
          children: [(0, DU.jsx)(tO, {
            controller: eU,
            full: !0
          }), (0, DU.jsx)(SO, {
            frame: pU,
            nav: eU
          })]
        })
      })
    }

    function SO(UU) {
      let {
        frame: jU,
        nav: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)(), OU = (0, NF.c)(jU, !0, "", 1);
      return (0, FU.useEffect)((() => {
        eU.setFullMapZoom(OU.view)
      }), [eU, OU.view]), (0, DU.jsx)(cF.d, {
        zoom: OU,
        zoomInLabel: nU("greenvilleGame:mapZoomIn"),
        zoomOutLabel: nU("greenvilleGame:mapZoomOut")
      })
    }
    var cO = eU(1995);

    function NO(UU) {
      let {
        controller: jU,
        onOpen: eU
      } = UU;
      const [nU, OU] = (0, FU.useState)((() => jU.isMapShown()));
      (0, fU.f)(dF, (() => {
        OU(jU.isMapShown())
      }));
      const pU = (0, zU.e)(),
        {
          isTouchScreen: KU
        } = (0, BU.p)(["isTouchScreen"]),
        {
          t: TU
        } = (0, rU.P)(),
        [wU, qU] = (0, FU.useState)(null);
      return function(UU) {
        (0, FU.useLayoutEffect)((() => {
          if (!UU) return;
          const jU = UU.closest(".GreenvilleHudColumnStack"),
            eU = new ResizeObserver((() => {
              UU.offsetWidth > 0 && jU.style.setProperty("--greenville-map-width", `${UU.offsetWidth}px`)
            }));
          return eU.observe(UU), () => {
            eU.disconnect()
          }
        }), [UU])
      }(wU), (0, DU.jsx)("div", {
        className: JU()("GreenvilleNavRoom", {
          Hidden: pU || !nU
        }),
        children: (0, DU.jsxs)(ej.c, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: qU,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": TU("greenvilleGame:map"),
          ...(0, cO.h)(eU, "pointerup"),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          children: [(0, DU.jsx)(tO, {
            controller: jU
          }), (0, DU.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [KU && (0, DU.jsx)(Dj.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !KU && (0, DU.jsx)(ZU.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const XO = eU.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      oO = eU.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      EO = {
        area: VF,
        imageUrl: XO,
        city: !0
      },
      BO = {
        area: iF,
        imageUrl: oO,
        city: !1
      };

    function ZO(UU) {
      return UU >= 75 ? "face-smile" : UU >= 50 ? "face-diagonal-mouth" : UU >= 25 ? "face-worried" : "face-dizzy"
    }

    function rO(UU) {
      const jU = Math.round(UU);
      return `${jU>0?"+":""}${jU}%`
    }

    function YO(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(qn, null);
      const eU = jU.getMood();
      return eU ? (0, DU.jsx)(WU.g, {
        placement: "statBars",
        children: (0, DU.jsx)(IO, {
          mood: eU
        })
      }) : null
    }

    function IO(UU) {
      let {
        mood: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)(), nU = function(UU) {
        const [, jU] = (0, FU.useState)(0);
        return (0, FU.useEffect)((() => {
          const eU = UU - performance.now();
          if (eU <= 0) return;
          const nU = window.setTimeout((() => {
            jU((UU => UU + 1))
          }), eU);
          return () => {
            window.clearTimeout(nU)
          }
        }), [UU]), UU > performance.now()
      }(jU.restedEndsAt), {
        energy: OU,
        breakEvenEnergy: pU,
        luckPercent: KU
      } = jU, TU = null !== KU && void 0 !== KU ? KU : jU.earningsPercent;
      return (0, DU.jsxs)("div", {
        className: JU()("GreenvilleMoodChip", {
          Exhausted: OU < 25,
          Rested: nU,
          Tired: !nU && OU < pU && OU >= 25,
          Drained: !nU && OU < 25
        }),
        role: "img",
        "aria-label": eU("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(OU)
        }),
        children: [(0, DU.jsx)(Dj.c, {
          name: ZO(OU),
          className: "GreenvilleMoodChipFace"
        }), nU && (0, DU.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: eU("greenvilleGame:moodRestedGlyph")
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${pU}%`
          },
          children: [(0, DU.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, DU.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,OU))/100})`
              }
            })
          }), (0, DU.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === KU && (0, DU.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, DU.jsx)(aU.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, DU.jsxs)("span", {
          className: JU()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(TU) > 0,
            Negative: Math.round(TU) < 0
          }),
          children: [null !== KU && (0, DU.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: eU("greenvilleGame:luck")
          }), rO(TU)]
        }), jU.adBoosted && (0, DU.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, DU.jsx)(Dj.c, {
            name: "bolt"
          })
        })]
      })
    }

    function GO(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(wn, null);
      const eU = jU.getPlace();
      return "hudHome" !== (null === eU || void 0 === eU ? void 0 : eU.kind) || null === eU.runStartedAt ? null : (0, DU.jsx)(WU.g, {
        placement: "topCentre",
        children: (0, DU.jsx)(hO, {
          startedAt: eU.runStartedAt
        })
      })
    }

    function hO(UU) {
      let {
        startedAt: jU
      } = UU;
      const eU = Math.max(0, Math.floor(-(0, jF.e)(jU)));
      return (0, DU.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, DU.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(eU / 60), ":", String(eU % 60).padStart(2, "0")]
        })
      })
    }
    const VO = "greenvilleSmugglerView",
      yO = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class iO extends zj {
      constructor(UU, jU, eU, nU) {
        super(yO, UU, jU), this.onBought = nU, this.purchases = void 0, this.day = 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.buy = UU => {
          const jU = this.getView();
          jU.open && this.purchases.isEmpty() && !jU.soldOutSlots.includes(UU) && this.purchases.push([this.day, UU])
        }, this.purchases = new Wj(((UU, jU) => {
          let [nU, FU] = UU;
          eU(nU, FU, jU)
        }), (() => {}))
      }
      Gu(UU) {
        if ("close" === UU[0]) return void this.close();
        const [jU, eU, nU, FU, OU, pU] = UU;
        null !== pU && this.purchases.takeAnswer(pU[0]);
        const KU = this.getView();
        if ("update" === jU && !KU.open) return;
        this.day = eU;
        const TU = nU.findIndex(((UU, jU) => !OU.includes(jU)));
        let wU = "update" === jU ? KU : yO;
        if (null !== pU) {
          const [, UU, jU] = pU;
          wU = {
            statusKey: null === UU ? jU : "greenvilleGame:smugglerBought",
            boughtSlot: UU
          }
        }
        const qU = {
          open: !0,
          deals: nU,
          soldOutSlots: OU,
          selected: KU.open ? KU.selected : Math.max(0, TU),
          rotatesAtMs: Date.now() + FU,
          statusKey: wU.statusKey,
          boughtSlot: wU.boughtSlot
        };
        "open" === jU ? this.show(qU) : this.set(qU), null !== pU && null !== pU[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var gO = eU(66911);
    const QO = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function CO(UU) {
      let {
        deal: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)(), [nU, FU] = jU;
      return (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsx)(Xj, {
          item: nU
        }), FU > 1 && ` ${eU("greenvilleGame:smugglerAmount",{amount:FU})}`]
      })
    }

    function mO(UU, jU) {
      return UU.boughtSlot === jU ? "bought" : UU.soldOutSlots.includes(jU) ? "soldOut" : "forSale"
    }

    function kO(UU) {
      let [, , jU, eU] = UU;
      return jU < eU
    }

    function sO(UU) {
      let {
        state: jU,
        deal: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: ["bought" === jU && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: nU("greenvilleGame:smugglerJustBought")
        }), "soldOut" === jU && (0, DU.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: nU("greenvilleGame:smugglerSoldOut")
        }), "forSale" === jU && kO(eU) && (0, DU.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, DU.jsx)(Dj.c, {
            name: "cloud-fog"
          }), nU("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const bO = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function MO(UU) {
      let {
        view: jU,
        gold: eU,
        controller: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), OU = jU.selected, pU = jU.deals[OU], [KU, , TU, wU] = pU, qU = mO(jU, OU), uU = TU > eU;
      return (0, DU.jsxs)(Yj, {
        icon: (0, DU.jsx)(oj, {
          item: KU
        }),
        name: (0, DU.jsx)(CO, {
          deal: pU
        }),
        badges: (0, DU.jsx)(sO, {
          state: qU,
          deal: pU
        }),
        children: [(0, DU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, DU.jsxs)("div", {
            children: [(0, DU.jsx)("dt", {
              children: FU("greenvilleGame:smugglerPrice")
            }), (0, DU.jsx)("dd", {
              children: (0, DU.jsx)(ee, {
                amount: TU,
                fullAmount: "forSale" === qU ? wU : TU,
                held: "forSale" === qU ? eU : void 0
              })
            })]
          })
        }), (0, DU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === qU && uU && (0, DU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: FU("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, DU.jsx)(Rj.o, {
            disabled: "forSale" !== qU || uU,
            onClick: () => {
              nU.buy(OU)
            },
            children: FU(bO[qU])
          })]
        })]
      })
    }

    function xO(UU) {
      var jU;
      let {
        controller: eU
      } = UU;
      const nU = (0, fU.i)(VO, eU.getView()),
        FU = pj(),
        {
          t: OU
        } = (0, rU.P)(),
        pU = (0, gO.d)(QO, nU.rotatesAtMs, nU.open);
      return 0 === nU.deals.length ? null : (0, DU.jsxs)(Ej, {
        open: nU.open,
        onDismiss: eU.dismiss,
        title: OU("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, DU.jsx)(Fe, {
          children: (0, DU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pU
          })
        }),
        status: {
          speaker: OU("greenvilleGame:smugglerName"),
          line: OU(null !== (jU = nU.statusKey) && void 0 !== jU ? jU : "greenvilleGame:smugglerIntro")
        },
        children: [(0, DU.jsx)(Zj, {
          roomy: !0,
          children: nU.deals.map(((UU, jU) => {
            const [OU, , pU] = UU, KU = mO(nU, jU);
            return (0, DU.jsxs)(rj, {
              icon: (0, DU.jsx)(oj, {
                item: OU
              }),
              name: (0, DU.jsx)(CO, {
                deal: UU
              }),
              selected: jU === nU.selected,
              locked: "soldOut" === KU,
              className: JU()("GreenvilleSmugglerPocket", {
                Bought: "bought" === KU
              }),
              onSelect: () => {
                eU.select(jU)
              },
              children: [(0, DU.jsx)(sO, {
                state: KU,
                deal: UU
              }), (0, DU.jsx)(ee, {
                amount: pU,
                held: "forSale" === KU ? FU : void 0,
                inTile: !0
              })]
            }, jU)
          }))
        }), (0, DU.jsx)(MO, {
          view: nU,
          gold: FU,
          controller: eU
        })]
      })
    }
    var vO = eU(42487);
    const PO = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      dO = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Up(UU) {
      return UU ? `${UU.number}|${UU.street.name}` : ""
    }

    function jp(UU) {
      let {
        address: jU,
        large: eU,
        rootRef: nU
      } = UU;
      const OU = function(UU) {
          switch (UU.kind) {
            case "junction":
              return [{
                street: UU.along,
                number: null
              }, {
                street: UU.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: UU.street,
                number: UU.number
              }, null];
            case "street":
              return [{
                street: UU.street,
                number: UU.block
              }, null]
          }
        }(jU),
        pU = eU && "plot" === jU.kind ? jU.neighbourhood : null,
        KU = (0, FU.useRef)(null),
        TU = (0, FU.useRef)(null),
        wU = (0, FU.useRef)(OU),
        uU = (0, FU.useRef)({
          large: eU,
          top: 0,
          height: 0
        }),
        AU = (0, FU.useRef)([]),
        lU = (0, FU.useRef)(null);
      (0, FU.useLayoutEffect)((() => {
        const UU = wU.current;
        if (wU.current = OU, (0, qU.b)()) return;
        const jU = [];
        if (Up(UU[0]) !== Up(OU[0]) && jU.push(KU.current.animate(PO, {
            duration: 180,
            easing: "ease-out"
          })), OU[1] && !UU[1] && jU.push(TU.current.animate(dO, {
            duration: 220,
            easing: "ease-out"
          })), jU.length > 0) {
          for (const UU of AU.current) UU.cancel();
          AU.current = jU
        }
      }), [Up(OU[0]), Up(OU[1])]), (0, FU.useLayoutEffect)((() => {
        var UU;
        const jU = nU.current,
          FU = uU.current;
        uU.current = {
          large: eU,
          top: jU.offsetTop,
          height: jU.offsetHeight
        }, FU.large === eU || 0 === FU.height || 0 === jU.offsetHeight || (0, qU.b)() || (null === (UU = lU.current) || void 0 === UU || UU.cancel(), lU.current = jU.animate([{
          transform: `translateY(${FU.top-jU.offsetTop}px) scale(${FU.height/jU.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [eU, pU, Up(OU[0]), Up(OU[1])]), (0, FU.useEffect)((() => {
        const UU = nU.current,
          jU = new ResizeObserver((() => {
            uU.current = {
              ...uU.current,
              top: UU.offsetTop,
              height: UU.offsetHeight
            }
          }));
        return jU.observe(UU.parentElement), () => {
          var UU;
          jU.disconnect();
          for (const jU of AU.current) jU.cancel();
          null === (UU = lU.current) || void 0 === UU || UU.cancel()
        }
      }), [nU]);
      const [WU, aU] = OU;
      return (0, DU.jsxs)("div", {
        ref: nU,
        className: JU()("GreenvilleNavSign", {
          Large: eU
        }),
        children: [(0, DU.jsxs)(ej.c, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== pU && (0, DU.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: pU
          }), (0, DU.jsx)(ep, {
            blade: WU,
            textRef: KU
          })]
        }), aU && (0, DU.jsx)(ej.c, {
          level: 3,
          ref: TU,
          className: "GreenvilleNavBlade",
          children: (0, DU.jsx)(ep, {
            blade: aU
          })
        })]
      })
    }

    function ep(UU) {
      let {
        blade: jU,
        textRef: eU
      } = UU;
      return (0, DU.jsxs)("span", {
        ref: eU,
        className: "GreenvilleNavBladeText",
        children: [null !== jU.number && (0, DU.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: jU.number
        }), (0, DU.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [jU.street.shortName, " ", (0, DU.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: jU.street.suffix
          })]
        })]
      })
    }
    const np = "4rem",
      Fp = `translateY(${np}) scale(1.4)`,
      Op = [{
        transform: Fp,
        opacity: 0
      }, {
        transform: Fp,
        opacity: 1,
        offset: .12
      }, {
        transform: Fp,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      pp = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Kp(UU) {
      var jU;
      let {
        controller: eU,
        nav: nU
      } = UU;
      (0, fU.i)(wn, null), (0, fU.i)(dF, null);
      const {
        t: OU
      } = (0, rU.P)(), pU = (0, zU.e)(), KU = (0, FU.useRef)(null), TU = (0, FU.useRef)(null), wU = (0, FU.useRef)(null), uU = (0, FU.useRef)(null), AU = (0, FU.useRef)(null), lU = (0, FU.useRef)(null), JU = (0, je.j)("hiddenPlayerNames"), [aU, tU] = (0, FU.useState)(null), {
        top: HU,
        bottom: RU,
        belowToasts: LU
      } = (0, vO.K)(aU, aU, !1, !0), SU = eU.getPlace(), cU = nU.getAddress(), NU = nU.isInSewers(), XU = SU && function(UU, jU, eU, nU, FU) {
        if (nU) return {
          key: "sewers",
          name: UU("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (jU.kind) {
          case "hudTown":
            return "city" !== jU.place ? {
              key: jU.place,
              name: UU(`greenvilleGame:${jU.place}`),
              eyebrow: null
            } : "tile" === eU.kind ? {
              key: `place|${En[eU.district]}`,
              name: En[eU.district],
              eyebrow: null
            } : "outside" === eU.kind ? {
              key: "city|outside",
              name: UU("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const eU = In(UU, jU.place);
            return {
              key: `place|${eU}`,
              name: eU,
              eyebrow: null
            }
          }
          case "hudHome": {
            const eU = jU.isOwner ? UU("greenvilleGame:placeYourHouse") : UU("greenvilleGame:homePlayersHouse", {
                player: (0, fn.d)(jU.ownerName, FU)
              }),
              nU = `home|${jU.ownerName}|${jU.houseName}`;
            return null === jU.houseName ? {
              key: nU,
              name: eU,
              eyebrow: null
            } : {
              key: nU,
              name: jU.houseName,
              eyebrow: eU
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: UU("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(OU, SU, cU, NU, JU), oU = XU ? XU.key : null;
      (0, FU.useLayoutEffect)((() => {
        var UU, jU, eU, nU;
        if (null === oU) return null === (eU = uU.current) || void 0 === eU || eU.cancel(), void(null === (nU = AU.current) || void 0 === nU || nU.cancel());
        if (KU.current === oU) return;
        if (KU.current = oU, pU) return;
        const FU = (0, qU.b)();
        null === (UU = uU.current) || void 0 === UU || UU.cancel(), uU.current = TU.current.animate(FU ? pp : Op, {
          duration: FU ? 400 : 2200
        }), null === (jU = AU.current) || void 0 === jU || jU.cancel(), !FU && wU.current && (AU.current = wU.current.animate(function(UU) {
          const jU = `0 calc(${np} + ${(1.4-1)*UU}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: jU,
            offset: .12
          }, {
            translate: jU,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(TU.current.offsetHeight), {
          duration: 2200
        }))
      }), [oU]), (0, FU.useLayoutEffect)((() => () => {
        var UU, jU;
        null === (UU = uU.current) || void 0 === UU || UU.cancel(), null === (jU = AU.current) || void 0 === jU || jU.cancel(), WU.r.set(null)
      }), []);
      const EU = aU && RU;
      if ((0, FU.useLayoutEffect)((() => {
          WU.r.set(EU)
        }), [EU]), !SU) return null;
      let BU = "outside" === cU.kind || NU ? null : cU;
      return !XU || "plot" !== cU.kind && "tile" !== cU.kind ? XU && BU && (null === (jU = lU.current) || void 0 === jU ? void 0 : jU.key) === XU.key && (BU = lU.current.address) : lU.current = {
        key: XU.key,
        address: cU
      }, (0, DU.jsxs)("div", {
        ref: tU,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === HU ? void 0 : `${HU}px`,
          "--greenville-toasts-clearance": null === LU ? void 0 : `${LU}px`
        },
        children: [XU && (0, DU.jsx)(Tp, {
          title: XU,
          tagRef: TU,
          job: NU || "hudJob" !== SU.kind ? null : SU,
          home: NU || "hudHome" !== SU.kind ? null : SU,
          sewers: NU
        }), BU && (0, DU.jsx)(jp, {
          address: BU,
          large: !XU,
          rootRef: wU
        })]
      })
    }

    function Tp(UU) {
      let {
        title: jU,
        tagRef: eU,
        job: nU,
        home: FU,
        sewers: OU
      } = UU;
      return (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        ref: eU,
        className: JU()("GreenvillePlaceTag", {
          Sewers: OU
        }),
        role: "status",
        children: [null !== jU.eyebrow && (0, DU.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: jU.eyebrow
        }), (0, DU.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: jU.name
        }), nU && (0, DU.jsx)(wp, {
          job: nU
        }), FU && (0, DU.jsx)(Ap, {
          home: FU
        })]
      })
    }

    function wp(UU) {
      let {
        job: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)(), {
        level: nU,
        expInto: FU,
        expNeeded: OU
      } = jU, pU = 0 === OU;
      return (0, DU.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, DU.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, DU.jsx)(aU.c, {
            itemName: rn[jU.job],
            amount: 0
          })
        }), (0, DU.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: eU("greenvilleGame:levelShort", {
            level: nU
          })
        }), (0, DU.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pU ? 100 : Math.round(FU / OU * 100),
          children: (0, DU.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${pU?1:Math.min(1,FU/OU)})`
            }
          })
        }), !pU && (0, DU.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Uj.g)(FU), "/", (0, Uj.g)(OU)]
        }), pU && (0, DU.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: eU("greenvilleGame:levelMax")
        }), null !== jU.status && (0, DU.jsx)(qp, {
          status: jU.status
        })]
      })
    }

    function qp(UU) {
      let {
        status: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      switch (jU.kind) {
        case "hudTier":
          return (0, DU.jsxs)("span", {
            className: JU()("GreenvillePlaceChip", {
              Locked: jU.locked
            }),
            children: [jU.locked && (0, DU.jsx)(Dj.c, {
              name: "lock"
            }), eU(`greenvilleGame:${jU.tierKey}`)]
          });
        case "hudBay":
          return (0, DU.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [eU("greenvilleGame:demolitionBayObject", {
              material: eU(`greenvilleGame:${jU.materialKey}`),
              object: eU(`greenvilleGame:${jU.objectKey}`)
            }), (0, DU.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, DU.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${jU.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, DU.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: eU("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, DU.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: eU("greenvilleGame:farmGoldenChance", {
              percent: jU.goldenPercent
            })
          })
      }
    }

    function Ap(UU) {
      let {
        home: jU
      } = UU;
      const {
        t: eU
      } = (0, rU.P)();
      return jU.pvp || jU.parkour || !jU.visitorsAllowed ? (0, DU.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [jU.pvp && (0, DU.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: eU("greenvilleGame:houseChipPvp")
        }), jU.parkour && (0, DU.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: eU("greenvilleGame:houseChipParkour")
        }), !jU.visitorsAllowed && (0, DU.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, DU.jsx)(Dj.c, {
            name: "lock"
          }), eU("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const lp = "greenvilleTutorialView",
      Jp = "target",
      Wp = "home",
      ap = lj.c + 1e4,
      zp = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function fp(UU) {
      return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
    }
    class tp {
      constructor(UU, jU, eU, nU, FU) {
        this.markers = UU, this.Au = jU, this.send = eU, this.celebrate = nU, this.nav = FU, this.view = zp, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = UU => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: UU
          })
        }, this.skip = UU => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: UU
          })
        }, this.Jl = UU => {
          const jU = this.view.picker;
          null === jU || jU.movingIn || UU === this.getLatestHouse() || (this.tries.push(UU), this.set({
            ...this.view,
            picker: {
              ...jU,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const UU = this.view.picker;
          null === UU || UU.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ap), this.set({
            ...this.view,
            picker: {
              ...UU,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const UU = this.view.picker;
          null !== UU && this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const UU = this.view.picker;
          null !== UU && void 0 !== UU && UU.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Wj(((UU, jU) => {
          eU({
            tutorialAction: "try",
            tutorialHouse: UU,
            greenvilleHouseTryRequestId: jU
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Gu(UU) {
        switch (UU[0]) {
          case "tutCard": {
            const [, jU, eU, nU, FU, OU, pU, KU, TU] = UU;
            this.setCard({
              kind: "step",
              owner: jU,
              lineKey: eU,
              byDevice: nU,
              count: FU,
              goal: OU,
              action: pU,
              target: KU && {
                x: KU[0],
                y: KU[1],
                z: KU[2],
                labelKey: KU[3]
              },
              skippable: TU
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: UU[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var jU;
            const [, eU, nU, FU] = UU, OU = this.view.picker;
            null !== FU && this.tries.takeAnswer(FU), this.confirmedHouse = nU, this.set({
              ...this.view,
              picker: {
                houses: eU.map((UU => {
                  let [jU, eU, nU] = UU;
                  return {
                    schemName: jU,
                    icon: eU,
                    titleKey: nU
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (jU = null === OU || void 0 === OU ? void 0 : OU.movingIn) && void 0 !== jU && jU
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
            this.celebrate(UU[1], UU[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: UU[1]
            })
        }
      }
      getTarget() {
        const UU = this.view.card;
        return "step" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const UU = this.nav.getHomeGate(),
          jU = this.getTarget();
        return null === UU || jU && Math.hypot(jU.x - UU[0], jU.z - UU[1]) < 12 ? null : UU
      }
      frame(UU, jU) {
        if (this.markers.setRender(UU), !this.markers.hasMarkers()) return;
        const eU = this.getTarget();
        eU && this.markers.update(Jp, eU.x, eU.y + 1, eU.z, jU);
        const nU = jU && this.getShownHome();
        nU && this.markers.update(Wp, nU[0], 2, nU[1], jU)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(UU) {
        fp(UU) !== fp(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: UU
        });
        const jU = this.getTarget();
        this.nav.setGoal(jU && {
          x: jU.x,
          z: jU.z
        })
      }
      set(UU) {
        this.view = UU, this.Au(UU)
      }
      press(UU) {
        const jU = JSON.stringify(UU);
        this.pressed.has(jU) || (this.pressed.set(jU, setTimeout((() => {
          this.pressed.delete(jU)
        }), 3e3)), this.send(UU))
      }
      forgetPresses() {
        for (const UU of this.pressed.values()) clearTimeout(UU);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var UU;
        return null !== (UU = this.tries.getPending().at(-1)) && void 0 !== UU ? UU : this.confirmedHouse
      }
    }
    const Hp = "GreenvilleHousePickerTitle";

    function Dp() {}

    function Rp(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(lp, null);
      const eU = jU.getView().picker;
      return (0, DU.jsx)(Nj.d, {
        show: null !== eU,
        forcePointerUnlock: null !== eU,
        close: Dp,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== eU && (0, DU.jsx)(Lp, {
          picker: eU,
          controller: jU
        })
      })
    }

    function Lp(UU) {
      let {
        picker: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, rU.P)();
      return (0, DU.jsxs)(ej.c, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Hp,
        children: [(0, DU.jsx)("h2", {
          id: Hp,
          className: "GreenvilleHousePickerTitle",
          children: nU("greenvilleGame:tutPickerTitle")
        }), (0, DU.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: jU.houses.map((UU => {
            let {
              schemName: FU,
              icon: OU,
              titleKey: pU
            } = UU;
            const KU = FU === jU.selected;
            return (0, DU.jsxs)("button", {
              type: "button",
              className: JU()("GreenvilleHousePickerHouse", {
                Selected: KU
              }),
              "aria-pressed": KU,
              disabled: jU.movingIn,
              "data-pad-default-focus": KU || void 0,
              onClick: () => {
                eU.Jl(FU)
              },
              children: [(0, DU.jsx)("img", {
                src: `/textures/games/greenville/${OU}`,
                alt: "",
                draggable: !1
              }), (0, DU.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: nU(`greenvilleGame:${pU}`)
              })]
            }, FU)
          }))
        }), (0, DU.jsx)(Rj.o, {
          className: "GreenvilleHousePickerMoveIn",
          loading: jU.movingIn,
          onClick: eU.moveIn,
          children: nU("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Sp = eU(66567),
      cp = eU(2228),
      Np = eU(3132),
      Xp = eU(6786);

    function op(UU, jU, eU, nU, OU) {
      const pU = OU ? null : nU,
        {
          isTouchScreen: KU
        } = (0, BU.p)(["isTouchScreen"]),
        TU = (0, zU.e)(),
        wU = (0, FU.useRef)(1 / 0),
        qU = jU => () => performance.now() >= wU.current && !(0, cp.s)() && null === UU.getView().picker && (jU(), !0),
        uU = !KU && !TU && (null !== eU || null !== pU),
        AU = (0, Xp.h)("hudCard", uU ? {
          yes: eU && qU(eU),
          no: pU && qU(pU)
        } : null);
      return (0, FU.useLayoutEffect)((() => {
        wU.current = AU ? performance.now() + Np.l : 1 / 0
      }), [AU, jU]), AU
    }

    function Ep(UU) {
      let {
        keyCode: jU
      } = UU;
      return (0, DU.jsx)(ZU.d, {
        className: "GreenvilleTutorialCardKey",
        keyCode: jU,
        padHidesKey: !0
      })
    }
    const Bp = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Zp = new zn.d;

    function rp() {
      const [UU, jU] = (0, FU.useState)(null);
      return (0, FU.useLayoutEffect)((() => UU ? Zp.claim(UU) : void 0), [UU]), (0, DU.jsx)("div", {
        ref: jU,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function Yp(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(lp, null);
      const eU = (0, an.o)(Wn.s),
        nU = (0, WU.s)("topCentre"),
        OU = (0, zn.f)(Zp),
        pU = eU ? OU : nU,
        [KU] = (0, FU.useState)((() => {
          const UU = document.createElement("div");
          return UU.style.display = "contents", UU
        }));
      (0, FU.useLayoutEffect)((() => {
        if (pU) return pU.append(KU), () => {
          KU.remove()
        }
      }), [pU, KU]);
      const TU = jU.getView().card;
      return pU && (0, EU.createPortal)((0, DU.jsxs)(DU.Fragment, {
        children: ["step" === (null === TU || void 0 === TU ? void 0 : TU.kind) && (0, DU.jsx)(Ip, {
          card: TU,
          controller: jU,
          wide: !eU
        }), "jobs" === (null === TU || void 0 === TU ? void 0 : TU.kind) && (0, DU.jsx)(Gp, {
          card: TU,
          controller: jU,
          wide: !eU
        })]
      }), KU)
    }

    function Ip(UU) {
      let {
        card: jU,
        controller: eU,
        wide: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), {
        isTouchScreen: OU
      } = (0, BU.p)(["isTouchScreen"]), pU = FU(`greenvilleGame:${jU.lineKey}${jU.byDevice&&OU?"Touch":""}`, {
        count: (0, Uj.g)(jU.count),
        goal: (0, Uj.g)(jU.goal),
        target: jU.target && FU(jU.target.labelKey)
      }), KU = jU.goal > 0, TU = jU.skippable ? () => {
        eU.skip(jU.owner)
      } : null, wU = Vp(), qU = op(eU, fp(jU), "go" === jU.action ? eU.go : null, TU, wU.compact), uU = "go" === jU.action && (0, DU.jsxs)(Rj.o, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: eU.go,
        children: [FU("greenvilleGame:tutGo"), qU && (0, DU.jsx)(Ep, {
          keyCode: "KeyY"
        })]
      });
      return (0, DU.jsx)(yp, {
        wide: nU,
        fold: wU,
        heading: (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: pU
          }), KU && (0, DU.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Uj.g)(Math.min(jU.count, jU.goal)), "/", (0, Uj.g)(jU.goal)]
          })]
        }),
        compactAction: uU,
        body: KU && (0, DU.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, DU.jsx)("span", {
            style: {
              width: `${Math.min(100,100*jU.count/jU.goal)}%`
            }
          })
        }),
        actions: (uU || TU) && (0, DU.jsxs)(DU.Fragment, {
          children: [uU, TU && (0, DU.jsx)(hp, {
            owner: jU.owner,
            skip: TU,
            showKey: qU
          })]
        })
      })
    }

    function Gp(UU) {
      let {
        card: jU,
        controller: eU,
        wide: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)(), OU = () => {
        eU.skip("guide")
      }, pU = Vp(), KU = op(eU, fp(jU), null, OU, pU.compact);
      return (0, DU.jsx)(yp, {
        wide: nU,
        fold: pU,
        jobs: !0,
        heading: (0, DU.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: FU("greenvilleGame:tutJobsTitle")
        }),
        body: (0, DU.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: jU.places.map((UU => (0, DU.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, DU.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, DU.jsx)(aU.c, {
                itemName: rn[Bp[UU]],
                amount: 0
              })
            }), (0, DU.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: In(FU, UU)
            }), (0, DU.jsx)(Rj.o, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                eU.goTo(UU)
              },
              children: FU("greenvilleGame:tutGo")
            })]
          }, UU)))
        }),
        actions: (0, DU.jsx)(hp, {
          owner: "guide",
          skip: OU,
          showKey: KU
        })
      })
    }

    function hp(UU) {
      let {
        owner: jU,
        skip: eU,
        showKey: nU
      } = UU;
      const {
        t: FU
      } = (0, rU.P)();
      return (0, DU.jsxs)(Rj.i, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: eU,
        children: [FU("guide" === jU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), nU && (0, DU.jsx)(Ep, {
          keyCode: "KeyX"
        })]
      })
    }

    function Vp() {
      const UU = (0, Sp.f)(),
        [jU, eU] = (0, FU.useState)(!1);
      return {
        phone: UU,
        expanded: jU,
        setExpanded: eU,
        compact: UU && !jU
      }
    }

    function yp(UU) {
      let {
        wide: jU,
        fold: {
          phone: eU,
          expanded: nU,
          setExpanded: FU,
          compact: OU
        },
        jobs: pU = !1,
        heading: KU,
        compactAction: TU,
        body: wU,
        actions: qU
      } = UU;
      return (0, DU.jsxs)(ej.c, {
        level: 3,
        surface: "hud",
        className: JU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: jU,
          Jobs: pU,
          Compact: OU
        }),
        children: [(0, DU.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, DU.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [eU && (0, DU.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": nU,
              ...(0, cO.h)((() => {
                FU(!nU)
              }), "pointerup"),
              children: [KU, (0, DU.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: nU ? "\u25b4" : "\u25be"
              })]
            }), !eU && KU, OU && TU]
          }), !OU && wU]
        }), !OU && qU && (0, DU.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: qU
        })]
      })
    }

    function ip(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(lp, null), (0, fU.i)(UO, null);
      const {
        isTouchScreen: eU
      } = (0, BU.p)(["isTouchScreen"]), {
        t: nU
      } = (0, rU.P)(), FU = jU.getTarget(), OU = jU.getShownHome();
      return null === FU && null === OU ? null : (0, DU.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== FU && (0, DU.jsx)(fF, {
          bind: jU.markers.bindMarker(Jp),
          look: "house",
          label: nU(FU.labelKey),
          extra: eU && (0, DU.jsx)(Dj.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, DU.jsx)(Dj.c, {
            name: "flag"
          })
        }), null !== OU && (0, DU.jsx)(fF, {
          bind: jU.markers.bindMarker(Wp),
          look: "house",
          label: nU("greenvilleGame:tutMarkHome"),
          children: (0, DU.jsx)(Dj.c, {
            name: "house"
          })
        })]
      })
    }
    var gp = eU(66919),
      Qp = eU(66922);
    class Cp {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.muffle = eU, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), UU.preloadSounds(["thunderRain"])
      }
      strike(UU, jU, eU) {
        const nU = this.api.getCameraPosition(),
          FU = Math.hypot(nU[0] - UU, nU[2] - jU);
        if (FU > 160) return;
        if ("underground" !== this.muffle()) {
          var OU;
          const UU = .55 * (1 - .6 * FU / 160) * (eU ? .35 : 1);
          null === (OU = this.flashAnimation) || void 0 === OU || OU.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: UU,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const pU = setTimeout((() => {
          this.thunders.delete(pU), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - FU / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), FU / 60 * 1e3);
        this.thunders.add(pU)
      }
      dispose() {
        var UU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flash.remove();
        for (const jU of this.thunders) clearTimeout(jU);
        this.thunders.clear()
      }
    }
    const mp = {
        rain: {
          style: Qp.b,
          rate: .6
        },
        storm: {
          style: Qp.b,
          rate: 1
        },
        snow: {
          style: {
            ...Qp.e,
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
      kp = "greenvilleWeatherView";
    class sp {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.name = eU, this.sound = null, UU.preloadSounds([eU])
      }
      set(UU, jU) {
        0 === UU ? this.stop() : this.sound ? this.sound.setRelativeVolume(UU).setMuffle(jU) : this.sound = this.api.playSound(this.localPlayerId, this.name, UU, 1, void 0, !0).setMuffle(jU)
      }
      stop() {
        var UU;
        null === (UU = this.sound) || void 0 === UU || UU.stop(), this.sound = null
      }
    }
    class bp {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.publishWeather = eU, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Cp(UU, jU, (() => this.muffle())), this.rain = new sp(UU, jU, "rainLoop"), this.roofPatter = new sp(UU, jU, "rainOnRoofLoop"), UU.prepareSoundMuffle("underground")
      }
      Gu(UU) {
        if ("weather" === UU[0]) this.weather = UU[1], this.publishWeather(this.weather);
        else if ("lightning" === UU[0]) {
          var jU, eU;
          this.lightning.strike(UU[1], UU[2], null !== (jU = null === (eU = this.precipitation) || void 0 === eU ? void 0 : eU.isRoofed()) && void 0 !== jU && jU)
        } else this.inCabin = UU[1]
      }
      getWeather() {
        return this.weather
      }
      frame(UU, jU) {
        this.inSewers = jU;
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250);
        if (this.lastMs = eU, this.shown !== this.weather && 0 === this.strength) {
          var FU, OU;
          this.shown = this.weather;
          const UU = null === (FU = mp[this.shown]) || void 0 === FU ? void 0 : FU.style;
          var pU;
          if (UU && UU !== (null === (OU = this.precipitation) || void 0 === OU ? void 0 : OU.style)) null === (pU = this.precipitation) || void 0 === pU || pU.dispose(), this.precipitation = new gp.b(this.api, UU)
        }
        const KU = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = KU > this.strength ? Math.min(KU, this.strength + nU / 2e4) : Math.max(KU, this.strength - nU / 2e4);
        const TU = mp[this.shown];
        TU && this.precipitation.onAfterRender(UU, this.strength * TU.rate);
        const wU = (null === TU || void 0 === TU ? void 0 : TU.style) === Qp.b ? this.strength * TU.rate : 0;
        this.rain.set(.35 * wU, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * wU : 0, null)
      }
      dispose() {
        var UU;
        null === (UU = this.precipitation) || void 0 === UU || UU.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Mp = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      xp = {
        clear: Mp,
        rain: {
          ...Mp,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Mp,
          deliveryGold: 1.5
        },
        snow: {
          ...Mp,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Mp,
          smugglerPrice: .75
        }
      },
      vp = {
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

    function Pp(UU) {
      let {
        controller: jU
      } = UU;
      (0, fU.i)(kp, null);
      const {
        t: eU
      } = (0, rU.P)(), nU = jU ? jU.getWeather() : "clear";
      if ("clear" === nU) return null;
      const {
        modifier: FU,
        icon: OU,
        nameKey: pU,
        perkKey: KU,
        perk: TU
      } = vp[nU], wU = eU(KU, {
        percent: Math.round(100 * Math.abs(xp[nU][TU] - 1))
      });
      return (0, DU.jsx)(WU.g, {
        placement: "statBars",
        children: (0, DU.jsxs)("div", {
          className: JU()("GreenvilleWeatherChip", FU),
          role: "img",
          "aria-label": `${eU(pU)}: ${wU}`,
          children: [(0, DU.jsx)(Dj.c, {
            name: OU,
            className: "GreenvilleWeatherChipIcon"
          }), (0, DU.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: wU
          })]
        })
      })
    }
    const dp = function(UU, jU, eU, nU) {
      let qU, {
        localPlayerId: lU
      } = nU;
      const JU = new Cn((UU => {
          OU.m.Au(Qn, UU)
        })),
        WU = new AU((UU => {
          OU.m.Au(uU, UU)
        }), JU.holdFor),
        aU = {
          onGain: () => {
            qU.playSound(lU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (UU, jU) => {
            qU.playSound(lU, "pickUp", .3, 1 + .5 * UU / Math.max(1, jU - 1))
          }
        },
        zU = [],
        fU = {
          open: UU => {
            for (const jU of zU) jU !== UU && jU.onMenuClosed();
            (0, TU.A)()
          },
          close: TU.m,
          dismiss: TU.n
        },
        tU = new De((UU => {
          OU.m.Au(te, UU)
        }), fU, ((UU, jU) => {
          qU.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: UU,
            greenvilleOreSellRequestId: jU
          })
        })),
        HU = new Hj((UU => {
          OU.m.Au(fj, UU)
        }), fU, ((UU, jU) => {
          qU.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: UU,
            greenvilleDemolitionPickRequestId: jU
          })
        })),
        DU = new Qj((UU => {
          OU.m.Au(ij, UU)
        }), fU, ((UU, jU) => {
          qU.sendMessageToServer("greenvilleGaragePick", {
            garageCar: UU,
            greenvilleGaragePickRequestId: jU
          })
        })),
        RU = new UF((UU => {
          OU.m.Au(vn, UU)
        })),
        LU = new un((UU => {
          OU.m.Au(wn, UU)
        }), (UU => {
          OU.m.Au(qn, UU)
        })),
        SU = new nO(function(UU) {
          return "profIsland" === UU ? BO : EO
        }(eU), (UU => {
          OU.m.Au(dF, UU)
        }), (UU => {
          OU.m.Au(UO, UU)
        }), (UU => {
          OU.m.Au(jO, UU)
        })),
        cU = new SF((UU => {
          OU.m.Au(RF, UU)
        }), fU, SU);
      let NU = null,
        XU = null,
        oU = null,
        EU = null;
      const BU = new dj((UU => {
          OU.m.Au(vj, UU)
        }), (UU => {
          OU.m.Au(Pj, UU)
        }), fU, (UU => {
          qU.sendMessageToServer("greenvilleLumberAction", UU)
        })),
        ZU = new ge((UU => {
          OU.m.Au(Ve, UU)
        }), (UU => {
          OU.m.Au(ye, UU)
        }), fU, (UU => {
          qU.sendMessageToServer("greenvilleFarmAction", UU)
        })),
        rU = new iO((UU => {
          OU.m.Au(VO, UU)
        }), fU, ((UU, jU, eU) => {
          qU.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: UU,
            smugglerSlot: jU,
            greenvilleSmuggleRequestId: eU
          })
        }), (() => {
          (0, pU.d)(qU, lU)
        }));
      zU.push(tU, HU, DU, BU, ZU, rU, cU);
      let YU = null,
        IU = null,
        GU = null;
      return {
        onCreate: UU => {
          qU = UU, SU.start(UU), NU = new DF(RU), XU = new lF(UU, RU), EU = eU ? null : new bp(UU, lU, (UU => {
            OU.m.Au(kp, UU)
          })), oU = new tp(new wU.b(HF, "greenvilleGame:marketDistance"), (UU => {
            OU.m.Au(lp, UU)
          }), (jU => {
            UU.sendMessageToServer("greenvilleTutorialAction", jU)
          }), JU.celebrate, SU), YU = (0, TU.K)((0, FU.createElement)(FU.Fragment, null, (0, FU.createElement)(Kp, {
            controller: LU,
            nav: SU
          }), (0, FU.createElement)(xU, {
            controller: WU
          }), (0, FU.createElement)(bn, {
            controller: JU
          }), (0, FU.createElement)(aF, {
            market: RU,
            markers: NU
          }), (0, FU.createElement)(ip, {
            controller: oU
          }), (0, FU.createElement)(Rp, {
            controller: oU
          }), (0, FU.createElement)(nF, {
            controller: RU
          }), (0, FU.createElement)(Yp, {
            controller: oU
          }), (0, FU.createElement)(YO, {
            controller: LU
          }), (0, FU.createElement)(Pp, {
            controller: EU
          }), (0, FU.createElement)(Gn, {
            controller: LU
          }, (0, FU.createElement)(rp), (0, FU.createElement)(NO, {
            controller: SU,
            onOpen: cU.open
          }), (0, FU.createElement)(qj, {
            sounds: aU
          }), (0, FU.createElement)(Tn, {
            controller: ZU
          }), (0, FU.createElement)(OF, {
            controller: RU
          }), (0, FU.createElement)(fe, {
            controller: BU
          })), (0, FU.createElement)(GO, {
            controller: LU
          })), {
            content: (0, FU.createElement)(FU.Fragment, null, (0, FU.createElement)(ce, {
              controller: tU
            }), (0, FU.createElement)(yj, {
              controller: HU
            }), (0, FU.createElement)(kj, {
              controller: DU
            }), (0, FU.createElement)(ze, {
              controller: BU
            }), (0, FU.createElement)(pn, {
              controller: ZU
            }), (0, FU.createElement)(xO, {
              controller: rU
            }), (0, FU.createElement)(LO, {
              controller: cU,
              nav: SU
            })),
            onClose: () => {
              for (const UU of zU) UU.onMenuClosed()
            }
          }), IU = (0, TU.I)(cU.open), GU = (0, KU.s)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: cU.open
          })
        },
        onClose: () => {
          var UU;
          YU(), IU(), GU(), SU.dispose(), JU.dispose(), WU.dispose(), tU.dropPresses(), HU.dropPresses(), DU.dropPresses(), NU.waypoints.dispose(), XU.dispose(), BU.dropPresses(), ZU.dropPresses(), oU.dispose(), rU.dropPresses(), null === (UU = EU) || void 0 === UU || UU.dispose()
        },
        onAfterRender: (UU, jU) => {
          var eU;
          const nU = qU.getPositionView(lU);
          NU.frame(jU, nU), XU.frame(), oU.frame(jU, nU), SU.frame(jU, nU, qU.isLocalPlayerInVehicle()), null === (eU = EU) || void 0 === eU || eU.frame(jU.cameraPosition, SU.isInSewers())
        },
        onReceivedMessageFromServer: (UU, jU) => {
          "greenvilleBackpack" === UU ? WU.Gu(jU) : "greenvilleOreBuyer" === UU ? tU.Gu(jU) : "greenvilleLumberMill" === UU ? BU.Gu(jU) : "greenvilleDemolition" === UU ? HU.Gu(jU) : "greenvilleGarage" === UU ? DU.Gu(jU) : "greenvilleFarmBoard" === UU ? ZU.Gu(jU) : "greenvilleSmuggler" === UU ? rU.Gu(jU) : "greenvilleMarket" === UU ? RU.Gu(jU) : "greenvilleHud" === UU ? LU.Gu(jU) : "greenvilleLevelUp" === UU ? JU.Gu(jU) : "greenvillePlots" === UU ? SU.Gu(jU) : "greenvilleMapMarkers" === UU ? SU.receiveMarkers(jU) : "greenvilleTutorial" === UU ? oU.Gu(jU) : "greenvilleWeather" === UU && EU.Gu(jU)
        }
      }
    }
  },
  66381: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => OU
    });
    const nU = 1 / .6,
      FU = {
        kind: "smokePuff"
      };
    class OU {
      constructor(UU, jU, eU) {
        this.style = UU, this.capacity = jU, this.half = eU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, jU, eU) {
        var nU;
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eU === this.lastFrame) return !1;
        if (this.lastFrame = eU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const OU = null !== (nU = this.particles) && void 0 !== nU ? nU : this.make(UU, jU, eU);
        return OU && (OU.moveTo(jU, this.half), OU.emit(FU)), !0
      }
      make(UU, jU, eU) {
        if (eU - this.failedFrame < this.retryFrames && eU >= this.failedFrame) return null;
        const OU = UU.createParticles(function(UU, jU) {
          var eU;
          const [
            [OU, pU, KU],
            [TU, wU, qU]
          ] = UU.colours, [uU, AU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, lU = {
            minColor: [OU, pU, KU, uU],
            maxColor: [TU, wU, qU, AU]
          }, JU = [{
            timeFraction: 0,
            ...lU
          }];
          return UU.hold && JU.push({
            timeFraction: UU.hold,
            ...lU
          }), JU.push({
            timeFraction: 1,
            minColor: [OU, pU, KU, 0],
            maxColor: [TU, wU, qU, 0]
          }), {
            texture: null !== (eU = UU.texture) && void 0 !== eU ? eU : UU.soft ? FU : "square_particle",
            capacity: jU,
            minLifeTime: UU.life[0] / nU,
            maxLifeTime: UU.life[1] / nU,
            minEmitPower: UU.power[0] * nU,
            maxEmitPower: UU.power[1] * nU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * nU * nU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: JU,
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: jU,
          half: this.half
        });
        return OU.isLive() ? (this.retryFrames = 0, this.particles = OU, OU) : (OU.dispose(), this.failedFrame = eU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66919: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(113);
    class FU {
      constructor(UU, jU) {
        this.api = UU, this.style = jU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, nU.isMobile)() ? jU.touch : jU.desktop;
        const {
          half: eU,
          low: FU,
          high: OU
        } = jU.box;
        this.boxHalfExtents = [eU, (OU - FU) / 2, eU]
      }
      onAfterRender(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250) / 1e3;
        this.lastMs = eU;
        const {
          half: FU,
          low: OU,
          high: pU
        } = this.style.box, KU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > FU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], KU && this.dispose(), (KU || eU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const TU = this.tier.perS * jU;
        if (this.roofed || TU <= 0) return void(this.budget = 0);
        const wU = this.at;
        let qU;
        wU[0] = UU[0], wU[1] = UU[1] + (OU + pU) / 2, wU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + TU * nU, TU / 4), qU = Math.floor(this.budget), this.budget -= qU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: wU,
          half: this.boxHalfExtents
        }), qU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), qU > 0 && (this.system.moveTo(wU, this.boxHalfExtents), this.system.emit(qU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [jU, eU, nU] = UU;
        const FU = Math.floor(jU),
          OU = Math.floor(nU);
        let pU = 0;
        for (let KU = Math.floor(eU) + 1; KU <= Math.floor(eU) + this.style.box.high; KU++)
          if (pU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(FU, KU, OU)) ? pU + 1 : 0, pU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66846: (UU, jU, eU) => {
    function nU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  66922: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      e: () => TU
    });
    var nU = eU(4005),
      FU = eU(66381);

    function OU(UU, jU, eU, nU) {
      let [FU, OU, pU] = UU;
      return [{
        timeFraction: 0,
        minColor: [FU, OU, pU, 0]
      }, {
        timeFraction: eU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: nU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: 1,
        minColor: [FU, OU, pU, 0]
      }]
    }
    const pU = [8, 12],
      KU = .3,
      TU = {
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
          minLifeTime: pU[0] / FU.c,
          maxLifeTime: pU[1] / FU.c,
          minEmitPower: 1.1 * FU.c * .8,
          maxEmitPower: 1.1 * FU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KU, -1, KU],
          colorGradients: OU([245, 250, 255], .9, .12, .85),
          blendMode: nU.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      wU = [.9, 1.2],
      qU = [.04, .1],
      uU = {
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
          minLifeTime: wU[0] / FU.c,
          maxLifeTime: wU[1] / FU.c,
          minEmitPower: 14 * FU.c * .9,
          maxEmitPower: 14 * FU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [qU[0], -1, qU[0]],
          dir2: [qU[1], -1, qU[1]],
          colorGradients: OU([190, 210, 235], .6, .08, .9),
          blendMode: nU.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66567: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => KU,
      h: () => pU
    });
    var nU = eU(1180);
    const FU = "(max-height: 420px), (max-width: 650px)";

    function OU() {
      return (0, nU.c)(FU)
    }

    function pU(UU) {
      return (0, nU.g)(FU, UU)
    }

    function KU() {
      return (0, nU.f)(FU)
    }
  },
  66576: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU
    });
    const nU = new WeakMap;

    function FU(UU) {
      let jU = nU.get(UU);
      return jU || (jU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, nU.set(UU, jU)), jU
    }

    function OU(UU, jU) {
      const eU = FU(UU);
      eU.hidden !== jU && (eU.hidden = jU, UU.hidden = jU)
    }

    function pU(UU, jU, eU) {
      const nU = FU(UU);
      nU.x === jU && nU.y === eU || (nU.x = jU, nU.y = eU, UU.style.translate = `${jU}vw ${eU}vh`)
    }
  },
  43360: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      e: () => pU
    });
    var nU = eU(9945);
    const FU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      OU = [150, 150, 150],
      pU = -2147483648;
    class KU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var jU, eU, pU, KU, TU;
        const wU = this.byId.get(UU);
        if (void 0 !== wU) return wU;
        const qU = null !== (jU = null === (eU = nU.j[UU]) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : "",
          uU = qU.split("|")[0],
          AU = null !== (pU = this.averages[qU]) && void 0 !== pU ? pU : this.averages[uU],
          lU = null !== (KU = null !== (TU = null === AU || void 0 === AU ? void 0 : AU[0]) && void 0 !== TU ? TU : FU[uU]) && void 0 !== KU ? KU : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : OU;
        return this.byId.set(UU, lU), lU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let jU = 1; jU < 65536; jU++) void 0 !== nU.j[jU] && null !== this.get(jU) && (UU[jU] = 1);
        return UU
      }
      drawPixel(UU, jU, eU, nU, FU, OU) {
        const KU = function(UU, jU, eU) {
            const nU = UU - jU + (UU - eU);
            return Math.max(.65, Math.min(1.2, .97 + .055 * nU))
          }(nU, FU === pU ? nU : FU, OU === pU ? nU : OU),
          TU = this.get(eU);
        UU[jU] = TU[0] * KU, UU[jU + 1] = TU[1] * KU, UU[jU + 2] = TU[2] * KU, UU[jU + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);