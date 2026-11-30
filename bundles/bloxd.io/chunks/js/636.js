export const id = 636;
export const ids = [636];
export const modules = {
  54698: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _HDRTextureLoader: () => Us
    });
    var Ts = fs(39049);
    class ws {
      static ConvertPanoramaToCubemap(ss, Qs, fs, Ts) {
        let ws, Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ss.length != Qs * fs * 3) {
          if (ss.length != Qs * fs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          ws = 4
        } else ws = 3;
        return {
          front: this.CreateCubemapTexture(Ts, this.FACE_FRONT, ss, Qs, fs, Ds, Ks, ws),
          back: this.CreateCubemapTexture(Ts, this.FACE_BACK, ss, Qs, fs, Ds, Ks, ws),
          left: this.CreateCubemapTexture(Ts, this.FACE_LEFT, ss, Qs, fs, Ds, Ks, ws),
          right: this.CreateCubemapTexture(Ts, this.FACE_RIGHT, ss, Qs, fs, Ds, Ks, ws),
          up: this.CreateCubemapTexture(Ts, this.FACE_UP, ss, Qs, fs, Ds, Ks, ws),
          down: this.CreateCubemapTexture(Ts, this.FACE_DOWN, ss, Qs, fs, Ds, Ks, ws),
          size: Ts,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = new ArrayBuffer(ss * ss * 4 * 3),
          vs = new Float32Array(Fs),
          Us = Ds ? Math.max(1, Math.round(Ts / 4 / ss)) : 1,
          Hs = 1 / Us,
          as = Hs * Hs,
          Bs = Qs[1].subtract(Qs[0]).scale(Hs / ss),
          Os = Qs[3].subtract(Qs[2]).scale(Hs / ss),
          As = 1 / ss;
        let Ms = 0;
        for (let ys = 0; ys < ss; ys++)
          for (let Ds = 0; Ds < Us; Ds++) {
            let Ds = Qs[0],
              Fs = Qs[2];
            for (let Qs = 0; Qs < ss; Qs++)
              for (let Hs = 0; Hs < Us; Hs++) {
                const Us = Fs.subtract(Ds).scale(Ms).add(Ds);
                Us.normalize();
                const Hs = this.CalcProjectionSpherical(Us, fs, Ts, ws, ls, Ks);
                vs[ys * ss * 3 + 3 * Qs + 0] += Hs.r * as, vs[ys * ss * 3 + 3 * Qs + 1] += Hs.g * as, vs[ys * ss * 3 + 3 * Qs + 2] += Hs.b * as, Ds = Ds.add(Bs), Fs = Fs.add(Os)
              }
            Ms += As * Hs
          }
        return vs
      }
      static CalcProjectionSpherical(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = Math.atan2(ss.z, ss.x);
        const ls = Math.acos(ss.y);
        for (; Ks < -Math.PI;) Ks += 2 * Math.PI;
        for (; Ks > Math.PI;) Ks -= 2 * Math.PI;
        let Fs = Ks / Math.PI;
        const vs = ls / Math.PI;
        Fs = .5 * Fs + .5;
        let Us = Math.round(Fs * fs);
        Us < 0 ? Us = 0 : Us >= fs && (Us = fs - 1);
        let Hs = Math.round(vs * Ts);
        Hs < 0 ? Hs = 0 : Hs >= Ts && (Hs = Ts - 1);
        const as = Ds ? Ts - Hs - 1 : Hs;
        return {
          r: Qs[as * fs * ws + Us * ws + 0],
          g: Qs[as * fs * ws + Us * ws + 1],
          b: Qs[as * fs * ws + Us * ws + 2]
        }
      }
    }

    function Ds(ss, Qs, fs, Ts, ws, Ds) {
      ws > 0 ? (ws = function(ss, Qs) {
        return Qs > 1023 ? ss * Math.pow(2, 1023) * Math.pow(2, Qs - 1023) : Qs < -1074 ? ss * Math.pow(2, -1074) * Math.pow(2, Qs + 1074) : ss * Math.pow(2, Qs)
      }(1, ws - 136), ss[Ds + 0] = Qs * ws, ss[Ds + 1] = fs * ws, ss[Ds + 2] = Ts * ws) : (ss[Ds + 0] = 0, ss[Ds + 1] = 0, ss[Ds + 2] = 0)
    }

    function Ks(ss, Qs) {
      let fs, Ts = "";
      for (let ws = Qs; ws < ss.length - Qs && (fs = String.fromCharCode(ss[ws]), "\n" != fs); ws++) Ts += fs;
      return Ts
    }

    function ls(ss) {
      let Qs = Ks(ss, 0);
      if ("#" != Qs[0] || "?" != Qs[1]) throw "Bad HDR Format.";
      let fs = !1,
        Ts = !1,
        ws = 0;
      do {
        ws += Qs.length + 1, Qs = Ks(ss, ws), "FORMAT=32-bit_rle_rgbe" == Qs ? Ts = !0 : 0 == Qs.length && (fs = !0)
      } while (!fs);
      if (!Ts) throw "HDR Bad header format, unsupported FORMAT";
      ws += Qs.length + 1, Qs = Ks(ss, ws);
      const Ds = /^-Y (.*) \+X (.*)$/g.exec(Qs);
      if (!Ds || Ds.length < 3) throw "HDR Bad header format, no size";
      const ls = parseInt(Ds[2]),
        Fs = parseInt(Ds[1]);
      if (ls < 8 || ls > 32767) throw "HDR Bad header format, unsupported size";
      return ws += Qs.length + 1, {
        height: Fs,
        width: ls,
        dataPosition: ws
      }
    }

    function Fs(ss, Qs) {
      return function(ss, Qs) {
        let fs = Qs.height;
        const Ts = Qs.width;
        let ws, Ks, ls, Fs, Us, Hs, as, Bs, Os = Qs.dataPosition;
        const As = new ArrayBuffer(4 * Ts),
          Ms = new Uint8Array(As),
          ys = new ArrayBuffer(Qs.width * Qs.height * 4 * 3),
          es = new Float32Array(ys);
        for (; fs > 0;) {
          if (ws = ss[Os++], Ks = ss[Os++], ls = ss[Os++], Fs = ss[Os++], 2 != ws || 2 != Ks || 128 & ls || Qs.width < 8 || Qs.width > 32767) return vs(ss, Qs);
          if ((ls << 8 | Fs) != Ts) throw "HDR Bad header format, wrong scan line width";
          for (Hs = 0, Bs = 0; Bs < 4; Bs++)
            for (as = (Bs + 1) * Ts; Hs < as;)
              if (ws = ss[Os++], Ks = ss[Os++], ws > 128) {
                if (Us = ws - 128, 0 == Us || Us > as - Hs) throw "HDR Bad Format, bad scanline data (run)";
                for (; Us-- > 0;) Ms[Hs++] = Ks
              } else {
                if (Us = ws, 0 == Us || Us > as - Hs) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Ms[Hs++] = Ks, --Us > 0)
                  for (let Qs = 0; Qs < Us; Qs++) Ms[Hs++] = ss[Os++]
              } for (Bs = 0; Bs < Ts; Bs++) ws = Ms[Bs], Ks = Ms[Bs + Ts], ls = Ms[Bs + 2 * Ts], Fs = Ms[Bs + 3 * Ts], Ds(es, ws, Ks, ls, Fs, (Qs.height - fs) * Ts * 3 + 3 * Bs);
          fs--
        }
        return es
      }(ss, Qs)
    }

    function vs(ss, Qs) {
      let fs = Qs.height;
      const Ts = Qs.width;
      let ws, Ks, ls, Fs, vs, Us = Qs.dataPosition;
      const Hs = new ArrayBuffer(Qs.width * Qs.height * 4 * 3),
        as = new Float32Array(Hs);
      for (; fs > 0;) {
        for (vs = 0; vs < Qs.width; vs++) ws = ss[Us++], Ks = ss[Us++], ls = ss[Us++], Fs = ss[Us++], Ds(as, ws, Ks, ls, Fs, (Qs.height - fs) * Ts * 3 + 3 * vs);
        fs--
      }
      return as
    }
    ws.FACE_LEFT = [new Ts.m(-1, -1, -1), new Ts.m(1, -1, -1), new Ts.m(-1, 1, -1), new Ts.m(1, 1, -1)], ws.FACE_RIGHT = [new Ts.m(1, -1, 1), new Ts.m(-1, -1, 1), new Ts.m(1, 1, 1), new Ts.m(-1, 1, 1)], ws.FACE_FRONT = [new Ts.m(1, -1, -1), new Ts.m(1, -1, 1), new Ts.m(1, 1, -1), new Ts.m(1, 1, 1)], ws.FACE_BACK = [new Ts.m(-1, -1, 1), new Ts.m(-1, -1, -1), new Ts.m(-1, 1, 1), new Ts.m(-1, 1, -1)], ws.FACE_DOWN = [new Ts.m(1, 1, -1), new Ts.m(1, 1, 1), new Ts.m(-1, 1, -1), new Ts.m(-1, 1, 1)], ws.FACE_UP = [new Ts.m(-1, -1, -1), new Ts.m(-1, -1, 1), new Ts.m(1, -1, -1), new Ts.m(1, -1, 1)];
    class Us {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ss, Qs, fs) {
        const Ts = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          ws = ls(Ts),
          Ds = Fs(Ts, ws),
          Ks = ws.width * ws.height,
          vs = new Float32Array(4 * Ks);
        for (let ls = 0; ls < Ks; ls += 1) vs[4 * ls] = Ds[3 * ls], vs[4 * ls + 1] = Ds[3 * ls + 1], vs[4 * ls + 2] = Ds[3 * ls + 2], vs[4 * ls + 3] = 1;
        fs(ws.width, ws.height, Qs.generateMipMaps, !1, (() => {
          const ss = Qs.tO();
          Qs.type = 1, Qs.format = 5, Qs._gammaSpace = !1, ss._uploadDataToTextureDirectly(Qs, vs)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);