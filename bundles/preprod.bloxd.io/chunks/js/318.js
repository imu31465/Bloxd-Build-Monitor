export const id = 318;
export const ids = [92, 318];
export const modules = {
  42351: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      e: () => Ye,
      f: () => Re,
      i: () => Qe,
      j: () => se,
      m: () => le
    });
    var Me = Ne(64),
      qe = Ne(948);
    const ye = {
      frame: ee => {
        const Pe = requestAnimationFrame((() => {
          ee()
        }));
        return () => {
          cancelAnimationFrame(Pe)
        }
      },
      afterFrame: ee => {
        const Pe = setTimeout(ee, 0);
        return () => {
          clearTimeout(Pe)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Ye {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe.d,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = ee, this.page = Pe, this.onHiddenMount = Ne, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (ee(), () => {}) : (Pe ? this.waiting.unshift(ee) : this.waiting.push(ee), this.schedule(), () => {
          const Pe = this.waiting.indexOf(ee);
          Pe >= 0 && (this.waiting.splice(Pe, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(ee) {
        this.finishing = !0, this.allMounted.length = 0;
        const Pe = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? ee() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Pe))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? Pe() : this.page.afterFrame(Pe)
      }
      whenAllMounted(ee) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (ee(), () => {}) : (this.allMounted.push(ee), () => {
          const Pe = this.allMounted.indexOf(ee);
          Pe >= 0 && this.allMounted.splice(Pe, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const Pe = performance.now();
        for (; this.waiting.length > 0 && ee() && (this.mountNext(), !(performance.now() - Pe >= 30)););
      }
      mountWhile(ee) {
        for (; this.waiting.length > 0 && ee();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((ee => {
          this.cancelIdle = null, this.mountForTask((() => ee.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const ee = this.waiting.shift(),
          Pe = !this.shown,
          Ne = performance.now();
        try {
          ee()
        } finally {
          Pe && this.onHiddenMount(performance.now() - Ne), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const ee of this.allMounted.splice(0)) ee()
        }
      }
      stop() {
        var ee, Pe, Ne;
        null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.cancelIdle = null, null === (Pe = this.cancelFrame) || void 0 === Pe || Pe.call(this), this.cancelFrame = null, null === (Ne = this.cancelAfterFrame) || void 0 === Ne || Ne.call(this), this.cancelAfterFrame = null
      }
    }
    let te = null;

    function le(ee) {
      return te = ee, () => {
        te === ee && (te = null)
      }
    }

    function se() {
      var ee;
      null === (ee = te) || void 0 === ee || ee.hurry()
    }

    function Qe(ee) {
      null !== te ? te.finish(ee) : ee()
    }
    const xe = (0, Me.createContext)(null);

    function Re(ee) {
      let {
        children: Pe,
        first: Ne = !1
      } = ee;
      const qe = (0, Me.useContext)(xe),
        [ye, Ye] = (0, Me.useState)(null === qe);
      return (0, Me.useEffect)((() => {
        if (!ye && null !== qe) return qe.request((() => {
          Ye(!0)
        }), Ne)
      }), [Ne, ye, qe]), ye ? (0, Me.createElement)(Me.Fragment, null, Pe) : null
    }
  },
  41770: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => Ye,
      g: () => le,
      i: () => se
    });
    let Me = 0;
    const qe = new Set;

    function ye() {
      for (const ee of [...qe]) ee()
    }

    function Ye(ee) {
      let Pe = !0;
      Me++, 1 === Me && ye();
      const Ne = () => {
        Pe && (Pe = !1, null === ee || void 0 === ee || ee.removeEventListener("abort", Ne), Me--, 0 === Me && ye())
      };
      return null !== ee && void 0 !== ee && ee.aborted ? Ne() : null === ee || void 0 === ee || ee.addEventListener("abort", Ne, {
        once: !0
      }), Ne
    }

    function te(ee, Pe) {
      const Ne = Ye(Pe);
      return ee.then(Ne, Ne), ee
    }

    function le() {
      return Me > 0
    }

    function se(ee) {
      return qe.add(ee), () => {
        qe.delete(ee)
      }
    }
  },
  42146: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    var Me = Ne(41330);
    let qe = null;

    function ye(ee) {
      qe = ee
    }

    function Ye() {
      const ee = qe;
      if (void 0 === (null === ee || void 0 === ee ? void 0 : ee.YG)) return null;
      if ((0, Me.h)(ee)) return !1;
      try {
        return ee.YG()
      } catch (Pe) {
        return (0, Me.k)(ee, Pe), !1
      }
    }
  },
  41129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => We,
      C: () => Se,
      G: () => je,
      c: () => ve,
      d: () => de,
      g: () => Je,
      j: () => Ke,
      n: () => Fe,
      q: () => Ze,
      s: () => Ve,
      v: () => pe,
      z: () => ze
    });
    var Me = Ne(7228);
    const qe = 30,
      ye = 4,
      Ye = 10,
      te = 5,
      le = 3;
    let se = 0,
      Qe = [],
      xe = !1,
      Re = !1,
      Le = null,
      me = !1,
      he = Number.NEGATIVE_INFINITY,
      ue = [],
      He = [],
      Xe = [];

    function de() {
      0 === se && (xe = !1, Re = !1, Le = null, me = !1), se++;
      let ee = !1;
      return () => {
        ee || (ee = !0, se--)
      }
    }

    function Ve() {
      var ee;
      let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qe,
        Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      se + Qe.length === 0 && (xe = !1);
      const Me = {
        fps: Pe,
        costAware: null !== (ee = Ne.costAware) && void 0 !== ee && ee
      };
      return Me.costAware && !Qe.some(ke) && (He = []), Qe.push(Me), () => {
        const ee = Qe.indexOf(Me);
        ee >= 0 && Qe.splice(ee, 1)
      }
    }

    function Fe(ee) {
      ee && !Re && (Re = !0, Le = performance.now())
    }

    function Se() {
      return Le
    }

    function Ze(ee) {
      me = ee
    }

    function je() {
      return me
    }

    function Ke(ee) {
      xe = ee
    }

    function ze() {
      return se > 0
    }

    function We(ee) {
      if ((0, Me.c)(ee), se + Qe.length > 0) {
        const Pe = De() ? He.length < le ? 0 : Math.min(...He) : 0;
        if (xe || ee - he < function(ee, Pe) {
            return Math.max(1e3 / ee, Ye * Pe)
          }(Math.min(se > 0 ? qe : 1 / 0, ...Qe.map((ee => ee.fps))), Pe) - ye) return !1
      }
      return he = ee, !0
    }

    function ke(ee) {
      return ee.costAware
    }

    function De() {
      return 0 === se && Qe.length > 0 && Qe.every(ke)
    }

    function Je() {
      const ee = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Xe.push(ee), () => (Xe = Xe.filter((Pe => Pe !== ee)), ee)
    }

    function ve(ee) {
      return ue.push(ee), () => {
        ue = ue.filter((Pe => Pe !== ee))
      }
    }

    function pe(ee) {
      De() && (He.push(ee), He.length > te && He.shift());
      for (const Me of Xe) Me.draws++, Me.costMs += ee, Me.maxMs = Math.max(Me.maxMs, ee);
      if (0 === ue.length) return;
      const Pe = ue;
      ue = [];
      for (const Me of Pe) try {
        Me()
      } catch (Ne) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ne)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);