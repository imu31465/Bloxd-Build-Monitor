export const id = 87;
export const ids = [87];
export const modules = {
  40455: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      f: () => Bx,
      j: () => fx,
      l: () => cx
    });
    let Kx = 0;
    const rx = new Set;

    function vx() {
      for (const xx of [...rx]) xx()
    }

    function Bx(xx) {
      let Ex = !0;
      Kx++, 1 === Kx && vx();
      const Hx = () => {
        Ex && (Ex = !1, null === xx || void 0 === xx || xx.removeEventListener("abort", Hx), Kx--, 0 === Kx && vx())
      };
      return null !== xx && void 0 !== xx && xx.aborted ? Hx() : null === xx || void 0 === xx || xx.addEventListener("abort", Hx, {
        once: !0
      }), Hx
    }

    function ox(xx, Ex) {
      const Hx = Bx(Ex);
      return xx.then(Hx, Hx), xx
    }

    function fx() {
      return Kx > 0
    }

    function cx(xx) {
      return rx.add(xx), () => {
        rx.delete(xx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);