export const id = 318;
export const ids = [92, 318];
export const modules = {
  42409: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      e: () => IO,
      i: () => gO,
      k: () => QO,
      o: () => aO,
      q: () => kO
    });
    var TO = MO(63),
      SO = MO(888);
    const HO = {
      frame: OO => {
        const DO = requestAnimationFrame((() => {
          OO()
        }));
        return () => {
          cancelAnimationFrame(DO)
        }
      },
      afterFrame: OO => {
        const DO = setTimeout(OO, 0);
        return () => {
          clearTimeout(DO)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class IO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO.d,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = OO, this.page = DO, this.onHiddenMount = MO, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (OO(), () => {}) : (DO ? this.waiting.unshift(OO) : this.waiting.push(OO), this.schedule(), () => {
          const DO = this.waiting.indexOf(OO);
          DO >= 0 && (this.waiting.splice(DO, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(OO) {
        this.finishing = !0, this.allMounted.length = 0;
        const DO = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? OO() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(DO))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? DO() : this.page.afterFrame(DO)
      }
      whenAllMounted(OO) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (OO(), () => {}) : (this.allMounted.push(OO), () => {
          const DO = this.allMounted.indexOf(OO);
          DO >= 0 && this.allMounted.splice(DO, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const DO = performance.now();
        for (; this.waiting.length > 0 && OO() && (this.mountNext(), !(performance.now() - DO >= 30)););
      }
      mountWhile(OO) {
        for (; this.waiting.length > 0 && OO();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((OO => {
          this.cancelIdle = null, this.mountForTask((() => OO.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const OO = this.waiting.shift(),
          DO = !this.shown,
          MO = performance.now();
        try {
          OO()
        } finally {
          DO && this.onHiddenMount(performance.now() - MO), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const OO of this.allMounted.splice(0)) OO()
        }
      }
      stop() {
        var OO, DO, MO;
        null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.cancelIdle = null, null === (DO = this.cancelFrame) || void 0 === DO || DO.call(this), this.cancelFrame = null, null === (MO = this.cancelAfterFrame) || void 0 === MO || MO.call(this), this.cancelAfterFrame = null
      }
    }
    let uO = null;

    function kO(OO) {
      return uO = OO, () => {
        uO === OO && (uO = null)
      }
    }

    function aO() {
      var OO;
      null === (OO = uO) || void 0 === OO || OO.hurry()
    }

    function QO(OO) {
      null !== uO ? uO.finish(OO) : OO()
    }
    const LO = (0, TO.createContext)(null);

    function gO(OO) {
      let {
        children: DO,
        first: MO = !1
      } = OO;
      const SO = (0, TO.useContext)(LO),
        [HO, IO] = (0, TO.useState)(null === SO);
      return (0, TO.useEffect)((() => {
        if (!HO && null !== SO) return SO.request((() => {
          IO(!0)
        }), MO)
      }), [MO, HO, SO]), HO ? (0, TO.createElement)(TO.Fragment, null, DO) : null
    }
  },
  41813: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => IO,
      i: () => kO,
      l: () => aO
    });
    let TO = 0;
    const SO = new Set;

    function HO() {
      for (const OO of [...SO]) OO()
    }

    function IO(OO) {
      let DO = !0;
      TO++, 1 === TO && HO();
      const MO = () => {
        DO && (DO = !1, null === OO || void 0 === OO || OO.removeEventListener("abort", MO), TO--, 0 === TO && HO())
      };
      return null !== OO && void 0 !== OO && OO.aborted ? MO() : null === OO || void 0 === OO || OO.addEventListener("abort", MO, {
        once: !0
      }), MO
    }

    function uO(OO, DO) {
      const MO = IO(DO);
      return OO.then(MO, MO), OO
    }

    function kO() {
      return TO > 0
    }

    function aO(OO) {
      return SO.add(OO), () => {
        SO.delete(OO)
      }
    }
  },
  42209: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => HO
    });
    var TO = MO(41394);
    let SO = null;

    function HO(OO) {
      SO = OO
    }

    function IO() {
      const OO = SO;
      if (void 0 === (null === OO || void 0 === OO ? void 0 : OO.LJ)) return null;
      if ((0, TO.g)(OO)) return !1;
      try {
        return OO.LJ()
      } catch (DO) {
        return (0, TO.k)(OO, DO), !1
      }
    }
  },
  41194: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => KO,
      E: () => sO,
      d: () => YO,
      f: () => wO,
      j: () => iO,
      k: () => AO,
      o: () => ZO,
      p: () => UO,
      r: () => CO,
      u: () => WO,
      x: () => RO,
      z: () => jO
    });
    var TO = MO(7162);
    const SO = 30,
      HO = 4,
      IO = 10,
      uO = 5,
      kO = 3;
    let aO = 0,
      QO = [],
      LO = !1,
      gO = !1,
      zO = null,
      EO = !1,
      PO = Number.NEGATIVE_INFINITY,
      xO = [],
      XO = [],
      pO = [];

    function wO() {
      0 === aO && (LO = !1, gO = !1, zO = null, EO = !1), aO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, aO--)
      }
    }

    function CO() {
      var OO;
      let DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO,
        MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      aO + QO.length === 0 && (LO = !1);
      const TO = {
        fps: DO,
        costAware: null !== (OO = MO.costAware) && void 0 !== OO && OO
      };
      return TO.costAware && !QO.some(eO) && (XO = []), QO.push(TO), () => {
        const OO = QO.indexOf(TO);
        OO >= 0 && QO.splice(OO, 1)
      }
    }

    function ZO(OO) {
      OO && !gO && (gO = !0, zO = performance.now())
    }

    function KO() {
      return zO
    }

    function UO(OO) {
      EO = OO
    }

    function sO() {
      return EO
    }

    function AO(OO) {
      LO = OO
    }

    function RO() {
      return aO > 0
    }

    function jO(OO) {
      if ((0, TO.b)(OO), aO + QO.length > 0) {
        const DO = yO() ? XO.length < kO ? 0 : Math.min(...XO) : 0;
        if (LO || OO - PO < function(OO, DO) {
            return Math.max(1e3 / OO, IO * DO)
          }(Math.min(aO > 0 ? SO : 1 / 0, ...QO.map((OO => OO.fps))), DO) - HO) return !1
      }
      return PO = OO, !0
    }

    function eO(OO) {
      return OO.costAware
    }

    function yO() {
      return 0 === aO && QO.length > 0 && QO.every(eO)
    }

    function iO() {
      const OO = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return pO.push(OO), () => (pO = pO.filter((DO => DO !== OO)), OO)
    }

    function YO(OO) {
      return xO.push(OO), () => {
        xO = xO.filter((DO => DO !== OO))
      }
    }

    function WO(OO) {
      yO() && (XO.push(OO), XO.length > uO && XO.shift());
      for (const TO of pO) TO.draws++, TO.costMs += OO, TO.maxMs = Math.max(TO.maxMs, OO);
      if (0 === xO.length) return;
      const DO = xO;
      xO = [];
      for (const TO of DO) try {
        TO()
      } catch (MO) {
        console.warn("[bloxd-previews] an after-draw callback threw", MO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);