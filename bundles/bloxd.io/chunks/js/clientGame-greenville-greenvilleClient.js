export const id = 20;
export const ids = [20];
export const modules = {
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  38694: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ws,
      i: () => Ds
    });
    var Ts = fs(53);

    function ws(ss) {
      return ls(ss, Fs)
    }

    function Ds(ss) {
      return ls(ss, vs)
    }

    function Ks(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function ls(ss, Qs) {
      const [, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        if (0 === ss) return;
        const Ts = window.setInterval((() => {
          const Ts = Qs(ss);
          fs((Qs => (null === Qs || void 0 === Qs ? void 0 : Qs.endsAt) === ss && Qs.value === Ts ? Qs : {
            endsAt: ss,
            value: Ts
          }))
        }), 250);
        return () => {
          window.clearInterval(Ts)
        }
      }), [ss, Qs]), Qs(ss)
    }

    function Fs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function vs(ss) {
      return Math.max(0, Math.ceil(Fs(ss)))
    }
  },
  38734: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    const Ts = [{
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

    function ws(ss, Qs, fs) {
      const ws = Math.abs(ss - Qs),
        Ds = Date.now() - fs;
      for (const Ks of Ts)
        if (ss < Ks.maxDist) return ws >= Ks.hardUpdateDist || Ds > Ks.timeBetweenSoftChecks && ws >= Ks.softUpdateDist;
      return !1
    }
  },
  40500: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ls
    });
    var Ts = fs(351),
      ws = fs(35737),
      Ds = fs(4740);

    function Ks(ss) {
      const Qs = (0, Ds.e)(ss);
      return (0, Ts.lc)(ss, void 0 === Qs ? void 0 : (0, ws.displayNameOf)(Qs))
    }

    function ls(ss, Qs) {
      return ss(Ks(Qs))
    }
  },
  40509: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      f: () => ls,
      h: () => Ks
    });
    var Ts = fs(807);
    const ws = "(max-height: 420px), (max-width: 650px)";

    function Ds() {
      return (0, Ts.b)(ws)
    }

    function Ks(ss) {
      return (0, Ts.h)(ws, ss)
    }

    function ls() {
      return (0, Ts.f)(ws)
    }
  },
  40512: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss) {
      let Qs = Ts.get(ss);
      return Qs || (Qs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ts.set(ss, Qs)), Qs
    }

    function Ds(ss, Qs) {
      const fs = ws(ss);
      fs.hidden !== Qs && (fs.hidden = Qs, ss.hidden = Qs)
    }

    function Ks(ss, Qs, fs) {
      const Ts = ws(ss);
      Ts.x === Qs && Ts.y === fs || (Ts.x = Qs, Ts.y = fs, ss.style.translate = `${Qs}vw ${fs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);