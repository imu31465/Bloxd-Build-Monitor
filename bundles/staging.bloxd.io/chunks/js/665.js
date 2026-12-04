export const id = 665;
export const ids = [665];
export const modules = {
  56729: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _HDRTextureLoader: () => qs
    });
    var fs = xs(40273);
    class Bs {
      static ConvertPanoramaToCubemap(ss, ds, xs, fs) {
        let Bs, Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ss.length != ds * xs * 3) {
          if (ss.length != ds * xs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Bs = 4
        } else Bs = 3;
        return {
          front: this.CreateCubemapTexture(fs, this.FACE_FRONT, ss, ds, xs, Gs, Ys, Bs),
          back: this.CreateCubemapTexture(fs, this.FACE_BACK, ss, ds, xs, Gs, Ys, Bs),
          left: this.CreateCubemapTexture(fs, this.FACE_LEFT, ss, ds, xs, Gs, Ys, Bs),
          right: this.CreateCubemapTexture(fs, this.FACE_RIGHT, ss, ds, xs, Gs, Ys, Bs),
          up: this.CreateCubemapTexture(fs, this.FACE_UP, ss, ds, xs, Gs, Ys, Bs),
          down: this.CreateCubemapTexture(fs, this.FACE_DOWN, ss, ds, xs, Gs, Ys, Bs),
          size: fs,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = new ArrayBuffer(ss * ss * 4 * 3),
          Es = new Float32Array(rs),
          qs = Gs ? Math.max(1, Math.round(fs / 4 / ss)) : 1,
          Ns = 1 / qs,
          Ks = Ns * Ns,
          ws = ds[1].subtract(ds[0]).scale(Ns / ss),
          Ls = ds[3].subtract(ds[2]).scale(Ns / ss),
          Vs = 1 / ss;
        let Fs = 0;
        for (let is = 0; is < ss; is++)
          for (let Gs = 0; Gs < qs; Gs++) {
            let Gs = ds[0],
              rs = ds[2];
            for (let ds = 0; ds < ss; ds++)
              for (let Ns = 0; Ns < qs; Ns++) {
                const qs = rs.subtract(Gs).scale(Fs).add(Gs);
                qs.normalize();
                const Ns = this.CalcProjectionSpherical(qs, xs, fs, Bs, Xs, Ys);
                Es[is * ss * 3 + 3 * ds + 0] += Ns.r * Ks, Es[is * ss * 3 + 3 * ds + 1] += Ns.g * Ks, Es[is * ss * 3 + 3 * ds + 2] += Ns.b * Ks, Gs = Gs.add(ws), rs = rs.add(Ls)
              }
            Fs += Vs * Ns
          }
        return Es
      }
      static CalcProjectionSpherical(ss, ds, xs, fs, Bs, Gs) {
        let Ys = Math.atan2(ss.z, ss.x);
        const Xs = Math.acos(ss.y);
        for (; Ys < -Math.PI;) Ys += 2 * Math.PI;
        for (; Ys > Math.PI;) Ys -= 2 * Math.PI;
        let rs = Ys / Math.PI;
        const Es = Xs / Math.PI;
        rs = .5 * rs + .5;
        let qs = Math.round(rs * xs);
        qs < 0 ? qs = 0 : qs >= xs && (qs = xs - 1);
        let Ns = Math.round(Es * fs);
        Ns < 0 ? Ns = 0 : Ns >= fs && (Ns = fs - 1);
        const Ks = Gs ? fs - Ns - 1 : Ns;
        return {
          r: ds[Ks * xs * Bs + qs * Bs + 0],
          g: ds[Ks * xs * Bs + qs * Bs + 1],
          b: ds[Ks * xs * Bs + qs * Bs + 2]
        }
      }
    }

    function Gs(ss, ds, xs, fs, Bs, Gs) {
      Bs > 0 ? (Bs = function(ss, ds) {
        return ds > 1023 ? ss * Math.pow(2, 1023) * Math.pow(2, ds - 1023) : ds < -1074 ? ss * Math.pow(2, -1074) * Math.pow(2, ds + 1074) : ss * Math.pow(2, ds)
      }(1, Bs - 136), ss[Gs + 0] = ds * Bs, ss[Gs + 1] = xs * Bs, ss[Gs + 2] = fs * Bs) : (ss[Gs + 0] = 0, ss[Gs + 1] = 0, ss[Gs + 2] = 0)
    }

    function Ys(ss, ds) {
      let xs, fs = "";
      for (let Bs = ds; Bs < ss.length - ds && (xs = String.fromCharCode(ss[Bs]), "\n" != xs); Bs++) fs += xs;
      return fs
    }

    function Xs(ss) {
      let ds = Ys(ss, 0);
      if ("#" != ds[0] || "?" != ds[1]) throw "Bad HDR Format.";
      let xs = !1,
        fs = !1,
        Bs = 0;
      do {
        Bs += ds.length + 1, ds = Ys(ss, Bs), "FORMAT=32-bit_rle_rgbe" == ds ? fs = !0 : 0 == ds.length && (xs = !0)
      } while (!xs);
      if (!fs) throw "HDR Bad header format, unsupported FORMAT";
      Bs += ds.length + 1, ds = Ys(ss, Bs);
      const Gs = /^-Y (.*) \+X (.*)$/g.exec(ds);
      if (!Gs || Gs.length < 3) throw "HDR Bad header format, no size";
      const Xs = parseInt(Gs[2]),
        rs = parseInt(Gs[1]);
      if (Xs < 8 || Xs > 32767) throw "HDR Bad header format, unsupported size";
      return Bs += ds.length + 1, {
        height: rs,
        width: Xs,
        dataPosition: Bs
      }
    }

    function rs(ss, ds) {
      return function(ss, ds) {
        let xs = ds.height;
        const fs = ds.width;
        let Bs, Ys, Xs, rs, qs, Ns, Ks, ws, Ls = ds.dataPosition;
        const Vs = new ArrayBuffer(4 * fs),
          Fs = new Uint8Array(Vs),
          is = new ArrayBuffer(ds.width * ds.height * 4 * 3),
          Os = new Float32Array(is);
        for (; xs > 0;) {
          if (Bs = ss[Ls++], Ys = ss[Ls++], Xs = ss[Ls++], rs = ss[Ls++], 2 != Bs || 2 != Ys || 128 & Xs || ds.width < 8 || ds.width > 32767) return Es(ss, ds);
          if ((Xs << 8 | rs) != fs) throw "HDR Bad header format, wrong scan line width";
          for (Ns = 0, ws = 0; ws < 4; ws++)
            for (Ks = (ws + 1) * fs; Ns < Ks;)
              if (Bs = ss[Ls++], Ys = ss[Ls++], Bs > 128) {
                if (qs = Bs - 128, 0 == qs || qs > Ks - Ns) throw "HDR Bad Format, bad scanline data (run)";
                for (; qs-- > 0;) Fs[Ns++] = Ys
              } else {
                if (qs = Bs, 0 == qs || qs > Ks - Ns) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Fs[Ns++] = Ys, --qs > 0)
                  for (let ds = 0; ds < qs; ds++) Fs[Ns++] = ss[Ls++]
              } for (ws = 0; ws < fs; ws++) Bs = Fs[ws], Ys = Fs[ws + fs], Xs = Fs[ws + 2 * fs], rs = Fs[ws + 3 * fs], Gs(Os, Bs, Ys, Xs, rs, (ds.height - xs) * fs * 3 + 3 * ws);
          xs--
        }
        return Os
      }(ss, ds)
    }

    function Es(ss, ds) {
      let xs = ds.height;
      const fs = ds.width;
      let Bs, Ys, Xs, rs, Es, qs = ds.dataPosition;
      const Ns = new ArrayBuffer(ds.width * ds.height * 4 * 3),
        Ks = new Float32Array(Ns);
      for (; xs > 0;) {
        for (Es = 0; Es < ds.width; Es++) Bs = ss[qs++], Ys = ss[qs++], Xs = ss[qs++], rs = ss[qs++], Gs(Ks, Bs, Ys, Xs, rs, (ds.height - xs) * fs * 3 + 3 * Es);
        xs--
      }
      return Ks
    }
    Bs.FACE_LEFT = [new fs.o(-1, -1, -1), new fs.o(1, -1, -1), new fs.o(-1, 1, -1), new fs.o(1, 1, -1)], Bs.FACE_RIGHT = [new fs.o(1, -1, 1), new fs.o(-1, -1, 1), new fs.o(1, 1, 1), new fs.o(-1, 1, 1)], Bs.FACE_FRONT = [new fs.o(1, -1, -1), new fs.o(1, -1, 1), new fs.o(1, 1, -1), new fs.o(1, 1, 1)], Bs.FACE_BACK = [new fs.o(-1, -1, 1), new fs.o(-1, -1, -1), new fs.o(-1, 1, 1), new fs.o(-1, 1, -1)], Bs.FACE_DOWN = [new fs.o(1, 1, -1), new fs.o(1, 1, 1), new fs.o(-1, 1, -1), new fs.o(-1, 1, 1)], Bs.FACE_UP = [new fs.o(-1, -1, -1), new fs.o(-1, -1, 1), new fs.o(1, -1, -1), new fs.o(1, -1, 1)];
    class qs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ss, ds, xs) {
        const fs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          Bs = Xs(fs),
          Gs = rs(fs, Bs),
          Ys = Bs.width * Bs.height,
          Es = new Float32Array(4 * Ys);
        for (let Xs = 0; Xs < Ys; Xs += 1) Es[4 * Xs] = Gs[3 * Xs], Es[4 * Xs + 1] = Gs[3 * Xs + 1], Es[4 * Xs + 2] = Gs[3 * Xs + 2], Es[4 * Xs + 3] = 1;
        xs(Bs.width, Bs.height, ds.generateMipMaps, !1, (() => {
          const ss = ds.IK();
          ds.type = 1, ds.format = 5, ds._gammaSpace = !1, ss._uploadDataToTextureDirectly(ds, Es)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);