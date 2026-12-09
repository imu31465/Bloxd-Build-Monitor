export const id = 713;
export const ids = [713];
export const modules = {
  58321: (ee, Qe, je) => {
    function le(ee) {
      return Math.floor(ee / 8)
    }

    function Me(ee) {
      return 1 << ee % 8
    }
    je.d(Qe, {
      OptimizeIndices: () => Re
    });
    class ae {
      constructor(ee) {
        this.size = ee, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ee) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const Qe = le(ee),
          je = Me(ee);
        return 0 !== (this._byteArray[Qe] & je)
      }
      set(ee, Qe) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const je = le(ee),
          ae = Me(ee);
        Qe ? this._byteArray[je] |= ae : this._byteArray[je] &= ~ae
      }
    }

    function Re(ee) {
      const Qe = [],
        je = ee.length / 3;
      for (let ae = 0; ae < je; ae++) Qe.push([ee[3 * ae], ee[3 * ae + 1], ee[3 * ae + 2]]);
      const le = new Map;
      for (let ae = 0; ae < Qe.length; ae++) {
        const ee = Qe[ae];
        for (const Qe of ee) {
          let ee = le.get(Qe);
          ee || le.set(Qe, ee = []), ee.push(ae)
        }
      }
      const Me = new ae(je),
        Re = [],
        ne = ee => {
          const je = [ee];
          for (; je.length > 0;) {
            const ee = je.pop();
            if (!Me.get(ee)) {
              Me.set(ee, !0), Re.push(Qe[ee]);
              for (const ae of Qe[ee]) {
                const ee = le.get(ae);
                if (!ee) return;
                for (const Qe of ee) Me.get(Qe) || je.push(Qe)
              }
            }
          }
        };
      for (let ae = 0; ae < je; ae++) Me.get(ae) || ne(ae);
      let Ye = 0;
      for (const ae of Re) ee[Ye++] = ae[0], ee[Ye++] = ae[1], ee[Ye++] = ae[2]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);