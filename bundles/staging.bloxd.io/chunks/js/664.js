export const id = 664;
export const ids = [664];
export const modules = {
  56760: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _HDRTextureLoader: () => zs
    });
    var Ps = qs(40067);
    class as {
      static ConvertPanoramaToCubemap(ss, Ms, qs, Ps) {
        let as, Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ss.length != Ms * qs * 3) {
          if (ss.length != Ms * qs * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          as = 4
        } else as = 3;
        return {
          front: this.CreateCubemapTexture(Ps, this.FACE_FRONT, ss, Ms, qs, Ys, bs, as),
          back: this.CreateCubemapTexture(Ps, this.FACE_BACK, ss, Ms, qs, Ys, bs, as),
          left: this.CreateCubemapTexture(Ps, this.FACE_LEFT, ss, Ms, qs, Ys, bs, as),
          right: this.CreateCubemapTexture(Ps, this.FACE_RIGHT, ss, Ms, qs, Ys, bs, as),
          up: this.CreateCubemapTexture(Ps, this.FACE_UP, ss, Ms, qs, Ys, bs, as),
          down: this.CreateCubemapTexture(Ps, this.FACE_DOWN, ss, Ms, qs, Ys, bs, as),
          size: Ps,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = new ArrayBuffer(ss * ss * 4 * 3),
          Fs = new Float32Array(vs),
          zs = Ys ? Math.max(1, Math.round(Ps / 4 / ss)) : 1,
          Xs = 1 / zs,
          ds = Xs * Xs,
          os = Ms[1].subtract(Ms[0]).scale(Xs / ss),
          Bs = Ms[3].subtract(Ms[2]).scale(Xs / ss),
          Os = 1 / ss;
        let is = 0;
        for (let Ds = 0; Ds < ss; Ds++)
          for (let Ys = 0; Ys < zs; Ys++) {
            let Ys = Ms[0],
              vs = Ms[2];
            for (let Ms = 0; Ms < ss; Ms++)
              for (let Xs = 0; Xs < zs; Xs++) {
                const zs = vs.subtract(Ys).scale(is).add(Ys);
                zs.normalize();
                const Xs = this.CalcProjectionSpherical(zs, qs, Ps, as, gs, bs);
                Fs[Ds * ss * 3 + 3 * Ms + 0] += Xs.r * ds, Fs[Ds * ss * 3 + 3 * Ms + 1] += Xs.g * ds, Fs[Ds * ss * 3 + 3 * Ms + 2] += Xs.b * ds, Ys = Ys.add(os), vs = vs.add(Bs)
              }
            is += Os * Xs
          }
        return Fs
      }
      static CalcProjectionSpherical(ss, Ms, qs, Ps, as, Ys) {
        let bs = Math.atan2(ss.z, ss.x);
        const gs = Math.acos(ss.y);
        for (; bs < -Math.PI;) bs += 2 * Math.PI;
        for (; bs > Math.PI;) bs -= 2 * Math.PI;
        let vs = bs / Math.PI;
        const Fs = gs / Math.PI;
        vs = .5 * vs + .5;
        let zs = Math.round(vs * qs);
        zs < 0 ? zs = 0 : zs >= qs && (zs = qs - 1);
        let Xs = Math.round(Fs * Ps);
        Xs < 0 ? Xs = 0 : Xs >= Ps && (Xs = Ps - 1);
        const ds = Ys ? Ps - Xs - 1 : Xs;
        return {
          r: Ms[ds * qs * as + zs * as + 0],
          g: Ms[ds * qs * as + zs * as + 1],
          b: Ms[ds * qs * as + zs * as + 2]
        }
      }
    }

    function Ys(ss, Ms, qs, Ps, as, Ys) {
      as > 0 ? (as = function(ss, Ms) {
        return Ms > 1023 ? ss * Math.pow(2, 1023) * Math.pow(2, Ms - 1023) : Ms < -1074 ? ss * Math.pow(2, -1074) * Math.pow(2, Ms + 1074) : ss * Math.pow(2, Ms)
      }(1, as - 136), ss[Ys + 0] = Ms * as, ss[Ys + 1] = qs * as, ss[Ys + 2] = Ps * as) : (ss[Ys + 0] = 0, ss[Ys + 1] = 0, ss[Ys + 2] = 0)
    }

    function bs(ss, Ms) {
      let qs, Ps = "";
      for (let as = Ms; as < ss.length - Ms && (qs = String.fromCharCode(ss[as]), "\n" != qs); as++) Ps += qs;
      return Ps
    }

    function gs(ss) {
      let Ms = bs(ss, 0);
      if ("#" != Ms[0] || "?" != Ms[1]) throw "Bad HDR Format.";
      let qs = !1,
        Ps = !1,
        as = 0;
      do {
        as += Ms.length + 1, Ms = bs(ss, as), "FORMAT=32-bit_rle_rgbe" == Ms ? Ps = !0 : 0 == Ms.length && (qs = !0)
      } while (!qs);
      if (!Ps) throw "HDR Bad header format, unsupported FORMAT";
      as += Ms.length + 1, Ms = bs(ss, as);
      const Ys = /^-Y (.*) \+X (.*)$/g.exec(Ms);
      if (!Ys || Ys.length < 3) throw "HDR Bad header format, no size";
      const gs = parseInt(Ys[2]),
        vs = parseInt(Ys[1]);
      if (gs < 8 || gs > 32767) throw "HDR Bad header format, unsupported size";
      return as += Ms.length + 1, {
        height: vs,
        width: gs,
        dataPosition: as
      }
    }

    function vs(ss, Ms) {
      return function(ss, Ms) {
        let qs = Ms.height;
        const Ps = Ms.width;
        let as, bs, gs, vs, zs, Xs, ds, os, Bs = Ms.dataPosition;
        const Os = new ArrayBuffer(4 * Ps),
          is = new Uint8Array(Os),
          Ds = new ArrayBuffer(Ms.width * Ms.height * 4 * 3),
          ts = new Float32Array(Ds);
        for (; qs > 0;) {
          if (as = ss[Bs++], bs = ss[Bs++], gs = ss[Bs++], vs = ss[Bs++], 2 != as || 2 != bs || 128 & gs || Ms.width < 8 || Ms.width > 32767) return Fs(ss, Ms);
          if ((gs << 8 | vs) != Ps) throw "HDR Bad header format, wrong scan line width";
          for (Xs = 0, os = 0; os < 4; os++)
            for (ds = (os + 1) * Ps; Xs < ds;)
              if (as = ss[Bs++], bs = ss[Bs++], as > 128) {
                if (zs = as - 128, 0 == zs || zs > ds - Xs) throw "HDR Bad Format, bad scanline data (run)";
                for (; zs-- > 0;) is[Xs++] = bs
              } else {
                if (zs = as, 0 == zs || zs > ds - Xs) throw "HDR Bad Format, bad scanline data (non-run)";
                if (is[Xs++] = bs, --zs > 0)
                  for (let Ms = 0; Ms < zs; Ms++) is[Xs++] = ss[Bs++]
              } for (os = 0; os < Ps; os++) as = is[os], bs = is[os + Ps], gs = is[os + 2 * Ps], vs = is[os + 3 * Ps], Ys(ts, as, bs, gs, vs, (Ms.height - qs) * Ps * 3 + 3 * os);
          qs--
        }
        return ts
      }(ss, Ms)
    }

    function Fs(ss, Ms) {
      let qs = Ms.height;
      const Ps = Ms.width;
      let as, bs, gs, vs, Fs, zs = Ms.dataPosition;
      const Xs = new ArrayBuffer(Ms.width * Ms.height * 4 * 3),
        ds = new Float32Array(Xs);
      for (; qs > 0;) {
        for (Fs = 0; Fs < Ms.width; Fs++) as = ss[zs++], bs = ss[zs++], gs = ss[zs++], vs = ss[zs++], Ys(ds, as, bs, gs, vs, (Ms.height - qs) * Ps * 3 + 3 * Fs);
        qs--
      }
      return ds
    }
    as.FACE_LEFT = [new Ps.l(-1, -1, -1), new Ps.l(1, -1, -1), new Ps.l(-1, 1, -1), new Ps.l(1, 1, -1)], as.FACE_RIGHT = [new Ps.l(1, -1, 1), new Ps.l(-1, -1, 1), new Ps.l(1, 1, 1), new Ps.l(-1, 1, 1)], as.FACE_FRONT = [new Ps.l(1, -1, -1), new Ps.l(1, -1, 1), new Ps.l(1, 1, -1), new Ps.l(1, 1, 1)], as.FACE_BACK = [new Ps.l(-1, -1, 1), new Ps.l(-1, -1, -1), new Ps.l(-1, 1, 1), new Ps.l(-1, 1, -1)], as.FACE_DOWN = [new Ps.l(1, 1, -1), new Ps.l(1, 1, 1), new Ps.l(-1, 1, -1), new Ps.l(-1, 1, 1)], as.FACE_UP = [new Ps.l(-1, -1, -1), new Ps.l(-1, -1, 1), new Ps.l(1, -1, -1), new Ps.l(1, -1, 1)];
    class zs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ss, Ms, qs) {
        const Ps = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          as = gs(Ps),
          Ys = vs(Ps, as),
          bs = as.width * as.height,
          Fs = new Float32Array(4 * bs);
        for (let gs = 0; gs < bs; gs += 1) Fs[4 * gs] = Ys[3 * gs], Fs[4 * gs + 1] = Ys[3 * gs + 1], Fs[4 * gs + 2] = Ys[3 * gs + 2], Fs[4 * gs + 3] = 1;
        qs(as.width, as.height, Ms.generateMipMaps, !1, (() => {
          const ss = Ms.hB();
          Ms.type = 1, Ms.format = 5, Ms._gammaSpace = !1, ss._uploadDataToTextureDirectly(Ms, Fs)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);