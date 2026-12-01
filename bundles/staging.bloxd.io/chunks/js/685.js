export const id = 685;
export const ids = [685];
export const modules = {
  56263: (ee, Me, Pe) => {
    function Be(ee) {
      return Math.floor(ee / 8)
    }

    function fe(ee) {
      return 1 << ee % 8
    }
    Pe.d(Me, {
      OptimizeIndices: () => Ne
    });
    class Ee {
      constructor(ee) {
        this.size = ee, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ee) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const Me = Be(ee),
          Pe = fe(ee);
        return 0 !== (this._byteArray[Me] & Pe)
      }
      set(ee, Me) {
        if (ee >= this.size) throw new RangeError("Bit index out of range");
        const Pe = Be(ee),
          Ee = fe(ee);
        Me ? this._byteArray[Pe] |= Ee : this._byteArray[Pe] &= ~Ee
      }
    }

    function Ne(ee) {
      const Me = [],
        Pe = ee.length / 3;
      for (let Ee = 0; Ee < Pe; Ee++) Me.push([ee[3 * Ee], ee[3 * Ee + 1], ee[3 * Ee + 2]]);
      const Be = new Map;
      for (let Ee = 0; Ee < Me.length; Ee++) {
        const ee = Me[Ee];
        for (const Me of ee) {
          let ee = Be.get(Me);
          ee || Be.set(Me, ee = []), ee.push(Ee)
        }
      }
      const fe = new Ee(Pe),
        Ne = [],
        Qe = ee => {
          const Pe = [ee];
          for (; Pe.length > 0;) {
            const ee = Pe.pop();
            if (!fe.get(ee)) {
              fe.set(ee, !0), Ne.push(Me[ee]);
              for (const Ee of Me[ee]) {
                const ee = Be.get(Ee);
                if (!ee) return;
                for (const Me of ee) fe.get(Me) || Pe.push(Me)
              }
            }
          }
        };
      for (let Ee = 0; Ee < Pe; Ee++) fe.get(Ee) || Qe(Ee);
      let Fe = 0;
      for (const Ee of Ne) ee[Fe++] = Ee[0], ee[Fe++] = Ee[1], ee[Fe++] = Ee[2]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);