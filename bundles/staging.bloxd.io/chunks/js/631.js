export const id = 631;
export const ids = [631];
export const modules = {
  54233: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _HDRTextureLoader: () => Jt
    });
    var dt = bt(38548);
    class qt {
      static ConvertPanoramaToCubemap(tt, jt, bt, dt) {
        let qt, Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!tt) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (tt.length != jt * bt * 3) {
          if (tt.length != jt * bt * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          qt = 4
        } else qt = 3;
        return {
          front: this.CreateCubemapTexture(dt, this.FACE_FRONT, tt, jt, bt, Kt, Wt, qt),
          back: this.CreateCubemapTexture(dt, this.FACE_BACK, tt, jt, bt, Kt, Wt, qt),
          left: this.CreateCubemapTexture(dt, this.FACE_LEFT, tt, jt, bt, Kt, Wt, qt),
          right: this.CreateCubemapTexture(dt, this.FACE_RIGHT, tt, jt, bt, Kt, Wt, qt),
          up: this.CreateCubemapTexture(dt, this.FACE_UP, tt, jt, bt, Kt, Wt, qt),
          down: this.CreateCubemapTexture(dt, this.FACE_DOWN, tt, jt, bt, Kt, Wt, qt),
          size: dt,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = new ArrayBuffer(tt * tt * 4 * 3),
          Ct = new Float32Array(Qt),
          Jt = Kt ? Math.max(1, Math.round(dt / 4 / tt)) : 1,
          Vt = 1 / Jt,
          pt = Vt * Vt,
          It = jt[1].subtract(jt[0]).scale(Vt / tt),
          Tt = jt[3].subtract(jt[2]).scale(Vt / tt),
          nt = 1 / tt;
        let ot = 0;
        for (let rt = 0; rt < tt; rt++)
          for (let Kt = 0; Kt < Jt; Kt++) {
            let Kt = jt[0],
              Qt = jt[2];
            for (let jt = 0; jt < tt; jt++)
              for (let Vt = 0; Vt < Jt; Vt++) {
                const Jt = Qt.subtract(Kt).scale(ot).add(Kt);
                Jt.normalize();
                const Vt = this.CalcProjectionSpherical(Jt, bt, dt, qt, Dt, Wt);
                Ct[rt * tt * 3 + 3 * jt + 0] += Vt.r * pt, Ct[rt * tt * 3 + 3 * jt + 1] += Vt.g * pt, Ct[rt * tt * 3 + 3 * jt + 2] += Vt.b * pt, Kt = Kt.add(It), Qt = Qt.add(Tt)
              }
            ot += nt * Vt
          }
        return Ct
      }
      static CalcProjectionSpherical(tt, jt, bt, dt, qt, Kt) {
        let Wt = Math.atan2(tt.z, tt.x);
        const Dt = Math.acos(tt.y);
        for (; Wt < -Math.PI;) Wt += 2 * Math.PI;
        for (; Wt > Math.PI;) Wt -= 2 * Math.PI;
        let Qt = Wt / Math.PI;
        const Ct = Dt / Math.PI;
        Qt = .5 * Qt + .5;
        let Jt = Math.round(Qt * bt);
        Jt < 0 ? Jt = 0 : Jt >= bt && (Jt = bt - 1);
        let Vt = Math.round(Ct * dt);
        Vt < 0 ? Vt = 0 : Vt >= dt && (Vt = dt - 1);
        const pt = Kt ? dt - Vt - 1 : Vt;
        return {
          r: jt[pt * bt * qt + Jt * qt + 0],
          g: jt[pt * bt * qt + Jt * qt + 1],
          b: jt[pt * bt * qt + Jt * qt + 2]
        }
      }
    }

    function Kt(tt, jt, bt, dt, qt, Kt) {
      qt > 0 ? (qt = function(tt, jt) {
        return jt > 1023 ? tt * Math.pow(2, 1023) * Math.pow(2, jt - 1023) : jt < -1074 ? tt * Math.pow(2, -1074) * Math.pow(2, jt + 1074) : tt * Math.pow(2, jt)
      }(1, qt - 136), tt[Kt + 0] = jt * qt, tt[Kt + 1] = bt * qt, tt[Kt + 2] = dt * qt) : (tt[Kt + 0] = 0, tt[Kt + 1] = 0, tt[Kt + 2] = 0)
    }

    function Wt(tt, jt) {
      let bt, dt = "";
      for (let qt = jt; qt < tt.length - jt && (bt = String.fromCharCode(tt[qt]), "\n" != bt); qt++) dt += bt;
      return dt
    }

    function Dt(tt) {
      let jt = Wt(tt, 0);
      if ("#" != jt[0] || "?" != jt[1]) throw "Bad HDR Format.";
      let bt = !1,
        dt = !1,
        qt = 0;
      do {
        qt += jt.length + 1, jt = Wt(tt, qt), "FORMAT=32-bit_rle_rgbe" == jt ? dt = !0 : 0 == jt.length && (bt = !0)
      } while (!bt);
      if (!dt) throw "HDR Bad header format, unsupported FORMAT";
      qt += jt.length + 1, jt = Wt(tt, qt);
      const Kt = /^-Y (.*) \+X (.*)$/g.exec(jt);
      if (!Kt || Kt.length < 3) throw "HDR Bad header format, no size";
      const Dt = parseInt(Kt[2]),
        Qt = parseInt(Kt[1]);
      if (Dt < 8 || Dt > 32767) throw "HDR Bad header format, unsupported size";
      return qt += jt.length + 1, {
        height: Qt,
        width: Dt,
        dataPosition: qt
      }
    }

    function Qt(tt, jt) {
      return function(tt, jt) {
        let bt = jt.height;
        const dt = jt.width;
        let qt, Wt, Dt, Qt, Jt, Vt, pt, It, Tt = jt.dataPosition;
        const nt = new ArrayBuffer(4 * dt),
          ot = new Uint8Array(nt),
          rt = new ArrayBuffer(jt.width * jt.height * 4 * 3),
          it = new Float32Array(rt);
        for (; bt > 0;) {
          if (qt = tt[Tt++], Wt = tt[Tt++], Dt = tt[Tt++], Qt = tt[Tt++], 2 != qt || 2 != Wt || 128 & Dt || jt.width < 8 || jt.width > 32767) return Ct(tt, jt);
          if ((Dt << 8 | Qt) != dt) throw "HDR Bad header format, wrong scan line width";
          for (Vt = 0, It = 0; It < 4; It++)
            for (pt = (It + 1) * dt; Vt < pt;)
              if (qt = tt[Tt++], Wt = tt[Tt++], qt > 128) {
                if (Jt = qt - 128, 0 == Jt || Jt > pt - Vt) throw "HDR Bad Format, bad scanline data (run)";
                for (; Jt-- > 0;) ot[Vt++] = Wt
              } else {
                if (Jt = qt, 0 == Jt || Jt > pt - Vt) throw "HDR Bad Format, bad scanline data (non-run)";
                if (ot[Vt++] = Wt, --Jt > 0)
                  for (let jt = 0; jt < Jt; jt++) ot[Vt++] = tt[Tt++]
              } for (It = 0; It < dt; It++) qt = ot[It], Wt = ot[It + dt], Dt = ot[It + 2 * dt], Qt = ot[It + 3 * dt], Kt(it, qt, Wt, Dt, Qt, (jt.height - bt) * dt * 3 + 3 * It);
          bt--
        }
        return it
      }(tt, jt)
    }

    function Ct(tt, jt) {
      let bt = jt.height;
      const dt = jt.width;
      let qt, Wt, Dt, Qt, Ct, Jt = jt.dataPosition;
      const Vt = new ArrayBuffer(jt.width * jt.height * 4 * 3),
        pt = new Float32Array(Vt);
      for (; bt > 0;) {
        for (Ct = 0; Ct < jt.width; Ct++) qt = tt[Jt++], Wt = tt[Jt++], Dt = tt[Jt++], Qt = tt[Jt++], Kt(pt, qt, Wt, Dt, Qt, (jt.height - bt) * dt * 3 + 3 * Ct);
        bt--
      }
      return pt
    }
    qt.FACE_LEFT = [new dt.o(-1, -1, -1), new dt.o(1, -1, -1), new dt.o(-1, 1, -1), new dt.o(1, 1, -1)], qt.FACE_RIGHT = [new dt.o(1, -1, 1), new dt.o(-1, -1, 1), new dt.o(1, 1, 1), new dt.o(-1, 1, 1)], qt.FACE_FRONT = [new dt.o(1, -1, -1), new dt.o(1, -1, 1), new dt.o(1, 1, -1), new dt.o(1, 1, 1)], qt.FACE_BACK = [new dt.o(-1, -1, 1), new dt.o(-1, -1, -1), new dt.o(-1, 1, 1), new dt.o(-1, 1, -1)], qt.FACE_DOWN = [new dt.o(1, 1, -1), new dt.o(1, 1, 1), new dt.o(-1, 1, -1), new dt.o(-1, 1, 1)], qt.FACE_UP = [new dt.o(-1, -1, -1), new dt.o(-1, -1, 1), new dt.o(1, -1, -1), new dt.o(1, -1, 1)];
    class Jt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(tt, jt, bt) {
        const dt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          qt = Dt(dt),
          Kt = Qt(dt, qt),
          Wt = qt.width * qt.height,
          Ct = new Float32Array(4 * Wt);
        for (let Dt = 0; Dt < Wt; Dt += 1) Ct[4 * Dt] = Kt[3 * Dt], Ct[4 * Dt + 1] = Kt[3 * Dt + 1], Ct[4 * Dt + 2] = Kt[3 * Dt + 2], Ct[4 * Dt + 3] = 1;
        bt(qt.width, qt.height, jt.generateMipMaps, !1, (() => {
          const tt = jt.HI();
          jt.type = 1, jt.format = 5, jt._gammaSpace = !1, tt._uploadDataToTextureDirectly(jt, Ct)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);