export const id = 20;
export const ids = [20];
export const modules = {
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  39061: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      g: () => Kx,
      k: () => hx
    });
    var rx = Ox(64);

    function Kx(xx) {
      return Jx(xx, tx)
    }

    function hx(xx) {
      return Jx(xx, Sx)
    }

    function cx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Jx(xx, Hx) {
      const [, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (0 === xx) return;
        const rx = window.setInterval((() => {
          const rx = Hx(xx);
          Ox((Hx => (null === Hx || void 0 === Hx ? void 0 : Hx.endsAt) === xx && Hx.value === rx ? Hx : {
            endsAt: xx,
            value: rx
          }))
        }), 250);
        return () => {
          window.clearInterval(rx)
        }
      }), [xx, Hx]), Hx(xx)
    }

    function tx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function Sx(xx) {
      return Math.max(0, Math.ceil(tx(xx)))
    }
  },
  39096: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    const rx = [{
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

    function Kx(xx, Hx, Ox) {
      const Kx = Math.abs(xx - Hx),
        hx = Date.now() - Ox;
      for (const cx of rx)
        if (xx < cx.maxDist) return Kx >= cx.hardUpdateDist || hx > cx.timeBetweenSoftChecks && Kx >= cx.softUpdateDist;
      return !1
    }
  },
  40827: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(35985),
      hx = Ox(4787);

    function cx(xx) {
      const Hx = (0, hx.e)(xx);
      return (0, rx.$b)(xx, void 0 === Hx ? void 0 : (0, Kx.displayNameOf)(Hx))
    }

    function Jx(xx, Hx) {
      return xx(cx(Hx))
    }
  },
  40834: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      e: () => Jx,
      g: () => cx
    });
    var rx = Ox(893);
    const Kx = "(max-height: 420px), (max-width: 650px)";

    function hx() {
      return (0, rx.b)(Kx)
    }

    function cx(xx) {
      return (0, rx.j)(Kx, xx)
    }

    function Jx() {
      return (0, rx.f)(Kx)
    }
  },
  40841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      let Hx = rx.get(xx);
      return Hx || (Hx = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, rx.set(xx, Hx)), Hx
    }

    function hx(xx, Hx) {
      const Ox = Kx(xx);
      Ox.hidden !== Hx && (Ox.hidden = Hx, xx.hidden = Hx)
    }

    function cx(xx, Hx, Ox) {
      const rx = Kx(xx);
      rx.x === Hx && rx.y === Ox || (rx.x = Hx, rx.y = Ox, xx.style.translate = `${Hx}vw ${Ox}vh`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);