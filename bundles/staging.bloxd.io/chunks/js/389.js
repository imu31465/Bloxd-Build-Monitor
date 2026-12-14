export const id = 389;
export const ids = [389];
export const modules = {
  55725: (YY, QY, bY) => {
    function lY(YY) {
      return Math.floor(YY / 8)
    }

    function HY(YY) {
      return 1 << YY % 8
    }
    bY.d(QY, {
      OptimizeIndices: () => qY
    });
    class vY {
      constructor(YY) {
        this.size = YY, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(YY) {
        if (YY >= this.size) throw new RangeError("Bit index out of range");
        const QY = lY(YY),
          bY = HY(YY);
        return 0 !== (this._byteArray[QY] & bY)
      }
      set(YY, QY) {
        if (YY >= this.size) throw new RangeError("Bit index out of range");
        const bY = lY(YY),
          vY = HY(YY);
        QY ? this._byteArray[bY] |= vY : this._byteArray[bY] &= ~vY
      }
    }

    function qY(YY) {
      const QY = [],
        bY = YY.length / 3;
      for (let vY = 0; vY < bY; vY++) QY.push([YY[3 * vY], YY[3 * vY + 1], YY[3 * vY + 2]]);
      const lY = new Map;
      for (let vY = 0; vY < QY.length; vY++) {
        const YY = QY[vY];
        for (const QY of YY) {
          let YY = lY.get(QY);
          YY || lY.set(QY, YY = []), YY.push(vY)
        }
      }
      const HY = new vY(bY),
        qY = [],
        BY = YY => {
          const bY = [YY];
          for (; bY.length > 0;) {
            const YY = bY.pop();
            if (!HY.get(YY)) {
              HY.set(YY, !0), qY.push(QY[YY]);
              for (const vY of QY[YY]) {
                const YY = lY.get(vY);
                if (!YY) return;
                for (const QY of YY) HY.get(QY) || bY.push(QY)
              }
            }
          }
        };
      for (let vY = 0; vY < bY; vY++) HY.get(vY) || BY(vY);
      let VY = 0;
      for (const vY of qY) YY[VY++] = vY[0], YY[VY++] = vY[1], YY[VY++] = vY[2]
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);