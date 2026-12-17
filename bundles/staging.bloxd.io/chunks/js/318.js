export const id = 318;
export const ids = [92, 318];
export const modules = {
  42773: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      c: () => pU,
      g: () => AU,
      i: () => qU,
      m: () => wU,
      p: () => TU
    });
    var nU = eU(70),
      FU = eU(966);
    const OU = {
      frame: UU => {
        const jU = requestAnimationFrame((() => {
          UU()
        }));
        return () => {
          cancelAnimationFrame(jU)
        }
      },
      afterFrame: UU => {
        const jU = setTimeout(UU, 0);
        return () => {
          clearTimeout(jU)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU.c,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = UU, this.page = jU, this.onHiddenMount = eU, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (UU(), () => {}) : (jU ? this.waiting.unshift(UU) : this.waiting.push(UU), this.schedule(), () => {
          const jU = this.waiting.indexOf(UU);
          jU >= 0 && (this.waiting.splice(jU, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(UU) {
        this.finishing = !0, this.allMounted.length = 0;
        const jU = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? UU() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(jU))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? jU() : this.page.afterFrame(jU)
      }
      whenAllMounted(UU) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (UU(), () => {}) : (this.allMounted.push(UU), () => {
          const jU = this.allMounted.indexOf(UU);
          jU >= 0 && this.allMounted.splice(jU, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const jU = performance.now();
        for (; this.waiting.length > 0 && UU() && (this.mountNext(), !(performance.now() - jU >= 30)););
      }
      mountWhile(UU) {
        for (; this.waiting.length > 0 && UU();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((UU => {
          this.cancelIdle = null, this.mountForTask((() => UU.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const UU = this.waiting.shift(),
          jU = !this.shown,
          eU = performance.now();
        try {
          UU()
        } finally {
          jU && this.onHiddenMount(performance.now() - eU), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const UU of this.allMounted.splice(0)) UU()
        }
      }
      stop() {
        var UU, jU, eU;
        null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null, null === (jU = this.cancelFrame) || void 0 === jU || jU.call(this), this.cancelFrame = null, null === (eU = this.cancelAfterFrame) || void 0 === eU || eU.call(this), this.cancelAfterFrame = null
      }
    }
    let KU = null;

    function TU(UU) {
      return KU = UU, () => {
        KU === UU && (KU = null)
      }
    }

    function wU() {
      var UU;
      null === (UU = KU) || void 0 === UU || UU.hurry()
    }

    function qU(UU) {
      null !== KU ? KU.finish(UU) : UU()
    }
    const uU = (0, nU.createContext)(null);

    function AU(UU) {
      let {
        children: jU,
        first: eU = !1
      } = UU;
      const FU = (0, nU.useContext)(uU),
        [OU, pU] = (0, nU.useState)(null === FU);
      return (0, nU.useEffect)((() => {
        if (!OU && null !== FU) return FU.request((() => {
          pU(!0)
        }), eU)
      }), [eU, OU, FU]), OU ? (0, nU.createElement)(nU.Fragment, null, jU) : null
    }
  },
  42208: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => pU,
      g: () => TU,
      k: () => wU
    });
    let nU = 0;
    const FU = new Set;

    function OU() {
      for (const UU of [...FU]) UU()
    }

    function pU(UU) {
      let jU = !0;
      nU++, 1 === nU && OU();
      const eU = () => {
        jU && (jU = !1, null === UU || void 0 === UU || UU.removeEventListener("abort", eU), nU--, 0 === nU && OU())
      };
      return null !== UU && void 0 !== UU && UU.aborted ? eU() : null === UU || void 0 === UU || UU.addEventListener("abort", eU, {
        once: !0
      }), eU
    }

    function KU(UU, jU) {
      const eU = pU(jU);
      return UU.then(eU, eU), UU
    }

    function TU() {
      return nU > 0
    }

    function wU(UU) {
      return FU.add(UU), () => {
        FU.delete(UU)
      }
    }
  },
  42573: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU
    });
    var nU = eU(41826);
    let FU = null;

    function OU(UU) {
      FU = UU
    }

    function pU() {
      const UU = FU;
      if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.fC)) return null;
      if ((0, nU.i)(UU)) return !1;
      try {
        return UU.fC()
      } catch (jU) {
        return (0, nU.l)(UU, jU), !1
      }
    }
  },
  41626: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => RU,
      E: () => SU,
      d: () => ZU,
      e: () => tU,
      g: () => BU,
      h: () => cU,
      k: () => DU,
      o: () => LU,
      p: () => HU,
      t: () => rU,
      x: () => NU,
      z: () => XU
    });
    var nU = eU(7332);
    const FU = 30,
      OU = 4,
      pU = 10,
      KU = 5,
      TU = 3;
    let wU = 0,
      qU = [],
      uU = !1,
      AU = !1,
      lU = null,
      JU = !1,
      WU = Number.NEGATIVE_INFINITY,
      aU = [],
      zU = [],
      fU = [];

    function tU() {
      0 === wU && (uU = !1, AU = !1, lU = null, JU = !1), wU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, wU--)
      }
    }

    function HU() {
      var UU;
      let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU,
        eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      wU + qU.length === 0 && (uU = !1);
      const nU = {
        fps: jU,
        costAware: null !== (UU = eU.costAware) && void 0 !== UU && UU
      };
      return nU.costAware && !qU.some(oU) && (zU = []), qU.push(nU), () => {
        const UU = qU.indexOf(nU);
        UU >= 0 && qU.splice(UU, 1)
      }
    }

    function DU(UU) {
      UU && !AU && (AU = !0, lU = performance.now())
    }

    function RU() {
      return lU
    }

    function LU(UU) {
      JU = UU
    }

    function SU() {
      return JU
    }

    function cU(UU) {
      uU = UU
    }

    function NU() {
      return wU > 0
    }

    function XU(UU) {
      if ((0, nU.d)(UU), wU + qU.length > 0) {
        const jU = EU() ? zU.length < TU ? 0 : Math.min(...zU) : 0;
        if (uU || UU - WU < function(UU, jU) {
            return Math.max(1e3 / UU, pU * jU)
          }(Math.min(wU > 0 ? FU : 1 / 0, ...qU.map((UU => UU.fps))), jU) - OU) return !1
      }
      return WU = UU, !0
    }

    function oU(UU) {
      return UU.costAware
    }

    function EU() {
      return 0 === wU && qU.length > 0 && qU.every(oU)
    }

    function BU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fU.push(UU), () => (fU = fU.filter((jU => jU !== UU)), UU)
    }

    function ZU(UU) {
      return aU.push(UU), () => {
        aU = aU.filter((jU => jU !== UU))
      }
    }

    function rU(UU) {
      EU() && (zU.push(UU), zU.length > KU && zU.shift());
      for (const nU of fU) nU.draws++, nU.costMs += UU, nU.maxMs = Math.max(nU.maxMs, UU);
      if (0 === aU.length) return;
      const jU = aU;
      aU = [];
      for (const nU of jU) try {
        nU()
      } catch (eU) {
        console.warn("[bloxd-previews] an after-draw callback threw", eU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);