export const id = 408;
export const ids = [408];
export const modules = {
  55974: (ee, Pe, Ne) => {
    function Me(ee) {
      return Math.floor(ee / 8)
    }

    function qe(ee) {
      return 1 << ee % 8
    }
    Ne.d(Pe, {
      OptimizeIndices: () => Ye
    });
    class ye {
      constructor(ee) {
        this.size = ee, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ee) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const Pe = Me(ee),
          Ne = qe(ee);
        return 0 !== (this._byteArray[Pe] & Ne)
      }
      set(ee, Pe) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const Ne = Me(ee),
          ye = qe(ee);
        Pe ? this._byteArray[Ne] |= ye : this._byteArray[Ne] &= ~ye
      }
    }

    function Ye(ee) {
      const Pe = [],
        Ne = ee.length / 3;
      for (let ye = 0; ye < Ne; ye++) Pe.push([ee[3 * ye], ee[3 * ye + 1], ee[3 * ye + 2]]);
      const Me = new Map;
      for (let ye = 0; ye < Pe.length; ye++) {
        const ee = Pe[ye];
        for (const Pe of ee) {
          let ee = Me.get(Pe);
          ee || Me.set(Pe, ee = []), ee.push(ye)
        }
      }
      const qe = new ye(Ne),
        Ye = [],
        te = ee => {
          const Ne = [ee];
          for (; Ne.length > 0;) {
            const ee = Ne.pop();
            if (!qe.get(ee)) {
              qe.set(ee, !0), Ye.push(Pe[ee]);
              for (const ye of Pe[ee]) {
                const ee = Me.get(ye);
                if (!ee) return;
                for (const Pe of ee) qe.get(Pe) || Ne.push(Pe)
              }
            }
          }
        };
      for (let ye = 0; ye < Ne; ye++) qe.get(ye) || te(ye);
      let le = 0;
      for (const ye of Ye) ee[le++] = ye[0], ee[le++] = ye[1], ee[le++] = ye[2]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);