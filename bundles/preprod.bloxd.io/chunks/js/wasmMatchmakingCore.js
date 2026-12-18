export const id = 92;
export const ids = [92];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);