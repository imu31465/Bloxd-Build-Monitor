export const id = 21;
export const ids = [21];
export const modules = {
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  38865: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => sr,
      h: () => Kr
    });
    var pr = tr(72);

    function sr(rr) {
      return br(rr, kr)
    }

    function Kr(rr) {
      return br(rr, Sr)
    }

    function Cr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function br(rr, Lr) {
      const [, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        if (0 === rr) return;
        const pr = window.setInterval((() => {
          const pr = Lr(rr);
          tr((Lr => (null === Lr || void 0 === Lr ? void 0 : Lr.endsAt) === rr && Lr.value === pr ? Lr : {
            endsAt: rr,
            value: pr
          }))
        }), 250);
        return () => {
          window.clearInterval(pr)
        }
      }), [rr, Lr]), Lr(rr)
    }

    function kr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function Sr(rr) {
      return Math.max(0, Math.ceil(kr(rr)))
    }
  },
  38899: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    const pr = [{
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

    function sr(rr, Lr, tr) {
      const sr = Math.abs(rr - Lr),
        Kr = Date.now() - tr;
      for (const Cr of pr)
        if (rr < Cr.maxDist) return sr >= Cr.hardUpdateDist || Kr > Cr.timeBetweenSoftChecks && sr >= Cr.softUpdateDist;
      return !1
    }
  },
  40755: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => br
    });
    var pr = tr(388),
      sr = tr(35955),
      Kr = tr(4846);

    function Cr(rr) {
      const Lr = (0, Kr.c)(rr);
      return (0, pr.mc)(rr, void 0 === Lr ? void 0 : (0, sr.displayNameOf)(Lr))
    }

    function br(rr, Lr) {
      return rr(Cr(Lr))
    }
  },
  40764: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => br,
      k: () => Cr
    });
    var pr = tr(855);
    const sr = "(max-height: 420px), (max-width: 650px)";

    function Kr() {
      return (0, pr.c)(sr)
    }

    function Cr(rr) {
      return (0, pr.j)(sr, rr)
    }

    function br() {
      return (0, pr.f)(sr)
    }
  },
  40768: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr) {
      let Lr = pr.get(rr);
      return Lr || (Lr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, pr.set(rr, Lr)), Lr
    }

    function Kr(rr, Lr) {
      const tr = sr(rr);
      tr.hidden !== Lr && (tr.hidden = Lr, rr.hidden = Lr)
    }

    function Cr(rr, Lr, tr) {
      const pr = sr(rr);
      pr.x === Lr && pr.y === tr || (pr.x = Lr, pr.y = tr, rr.style.translate = `${Lr}vw ${tr}vh`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);