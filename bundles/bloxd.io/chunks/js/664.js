export const id = 664;
export const ids = [664];
export const modules = {
  56728: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _HDRTextureLoader: () => ps
    });
    var ks = ts(40170);
    class os {
      static ConvertPanoramaToCubemap(ss, Cs, ts, ks) {
        let os, Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ss) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ss.length != Cs * ts * 3) {
          if (ss.length != Cs * ts * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          os = 4
        } else os = 3;
        return {
          front: this.CreateCubemapTexture(ks, this.FACE_FRONT, ss, Cs, ts, Es, Ps, os),
          back: this.CreateCubemapTexture(ks, this.FACE_BACK, ss, Cs, ts, Es, Ps, os),
          left: this.CreateCubemapTexture(ks, this.FACE_LEFT, ss, Cs, ts, Es, Ps, os),
          right: this.CreateCubemapTexture(ks, this.FACE_RIGHT, ss, Cs, ts, Es, Ps, os),
          up: this.CreateCubemapTexture(ks, this.FACE_UP, ss, Cs, ts, Es, Ps, os),
          down: this.CreateCubemapTexture(ks, this.FACE_DOWN, ss, Cs, ts, Es, Ps, os),
          size: ks,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = new ArrayBuffer(ss * ss * 4 * 3),
          hs = new Float32Array(zs),
          ps = Es ? Math.max(1, Math.round(ks / 4 / ss)) : 1,
          xs = 1 / ps,
          Ds = xs * xs,
          qs = Cs[1].subtract(Cs[0]).scale(xs / ss),
          fs = Cs[3].subtract(Cs[2]).scale(xs / ss),
          Hs = 1 / ss;
        let Ts = 0;
        for (let Ms = 0; Ms < ss; Ms++)
          for (let Es = 0; Es < ps; Es++) {
            let Es = Cs[0],
              zs = Cs[2];
            for (let Cs = 0; Cs < ss; Cs++)
              for (let xs = 0; xs < ps; xs++) {
                const ps = zs.subtract(Es).scale(Ts).add(Es);
                ps.normalize();
                const xs = this.CalcProjectionSpherical(ps, ts, ks, os, Os, Ps);
                hs[Ms * ss * 3 + 3 * Cs + 0] += xs.r * Ds, hs[Ms * ss * 3 + 3 * Cs + 1] += xs.g * Ds, hs[Ms * ss * 3 + 3 * Cs + 2] += xs.b * Ds, Es = Es.add(qs), zs = zs.add(fs)
              }
            Ts += Hs * xs
          }
        return hs
      }
      static CalcProjectionSpherical(ss, Cs, ts, ks, os, Es) {
        let Ps = Math.atan2(ss.z, ss.x);
        const Os = Math.acos(ss.y);
        for (; Ps < -Math.PI;) Ps += 2 * Math.PI;
        for (; Ps > Math.PI;) Ps -= 2 * Math.PI;
        let zs = Ps / Math.PI;
        const hs = Os / Math.PI;
        zs = .5 * zs + .5;
        let ps = Math.round(zs * ts);
        ps < 0 ? ps = 0 : ps >= ts && (ps = ts - 1);
        let xs = Math.round(hs * ks);
        xs < 0 ? xs = 0 : xs >= ks && (xs = ks - 1);
        const Ds = Es ? ks - xs - 1 : xs;
        return {
          r: Cs[Ds * ts * os + ps * os + 0],
          g: Cs[Ds * ts * os + ps * os + 1],
          b: Cs[Ds * ts * os + ps * os + 2]
        }
      }
    }

    function Es(ss, Cs, ts, ks, os, Es) {
      os > 0 ? (os = function(ss, Cs) {
        return Cs > 1023 ? ss * Math.pow(2, 1023) * Math.pow(2, Cs - 1023) : Cs < -1074 ? ss * Math.pow(2, -1074) * Math.pow(2, Cs + 1074) : ss * Math.pow(2, Cs)
      }(1, os - 136), ss[Es + 0] = Cs * os, ss[Es + 1] = ts * os, ss[Es + 2] = ks * os) : (ss[Es + 0] = 0, ss[Es + 1] = 0, ss[Es + 2] = 0)
    }

    function Ps(ss, Cs) {
      let ts, ks = "";
      for (let os = Cs; os < ss.length - Cs && (ts = String.fromCharCode(ss[os]), "\n" != ts); os++) ks += ts;
      return ks
    }

    function Os(ss) {
      let Cs = Ps(ss, 0);
      if ("#" != Cs[0] || "?" != Cs[1]) throw "Bad HDR Format.";
      let ts = !1,
        ks = !1,
        os = 0;
      do {
        os += Cs.length + 1, Cs = Ps(ss, os), "FORMAT=32-bit_rle_rgbe" == Cs ? ks = !0 : 0 == Cs.length && (ts = !0)
      } while (!ts);
      if (!ks) throw "HDR Bad header format, unsupported FORMAT";
      os += Cs.length + 1, Cs = Ps(ss, os);
      const Es = /^-Y (.*) \+X (.*)$/g.exec(Cs);
      if (!Es || Es.length < 3) throw "HDR Bad header format, no size";
      const Os = parseInt(Es[2]),
        zs = parseInt(Es[1]);
      if (Os < 8 || Os > 32767) throw "HDR Bad header format, unsupported size";
      return os += Cs.length + 1, {
        height: zs,
        width: Os,
        dataPosition: os
      }
    }

    function zs(ss, Cs) {
      return function(ss, Cs) {
        let ts = Cs.height;
        const ks = Cs.width;
        let os, Ps, Os, zs, ps, xs, Ds, qs, fs = Cs.dataPosition;
        const Hs = new ArrayBuffer(4 * ks),
          Ts = new Uint8Array(Hs),
          Ms = new ArrayBuffer(Cs.width * Cs.height * 4 * 3),
          ws = new Float32Array(Ms);
        for (; ts > 0;) {
          if (os = ss[fs++], Ps = ss[fs++], Os = ss[fs++], zs = ss[fs++], 2 != os || 2 != Ps || 128 & Os || Cs.width < 8 || Cs.width > 32767) return hs(ss, Cs);
          if ((Os << 8 | zs) != ks) throw "HDR Bad header format, wrong scan line width";
          for (xs = 0, qs = 0; qs < 4; qs++)
            for (Ds = (qs + 1) * ks; xs < Ds;)
              if (os = ss[fs++], Ps = ss[fs++], os > 128) {
                if (ps = os - 128, 0 == ps || ps > Ds - xs) throw "HDR Bad Format, bad scanline data (run)";
                for (; ps-- > 0;) Ts[xs++] = Ps
              } else {
                if (ps = os, 0 == ps || ps > Ds - xs) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Ts[xs++] = Ps, --ps > 0)
                  for (let Cs = 0; Cs < ps; Cs++) Ts[xs++] = ss[fs++]
              } for (qs = 0; qs < ks; qs++) os = Ts[qs], Ps = Ts[qs + ks], Os = Ts[qs + 2 * ks], zs = Ts[qs + 3 * ks], Es(ws, os, Ps, Os, zs, (Cs.height - ts) * ks * 3 + 3 * qs);
          ts--
        }
        return ws
      }(ss, Cs)
    }

    function hs(ss, Cs) {
      let ts = Cs.height;
      const ks = Cs.width;
      let os, Ps, Os, zs, hs, ps = Cs.dataPosition;
      const xs = new ArrayBuffer(Cs.width * Cs.height * 4 * 3),
        Ds = new Float32Array(xs);
      for (; ts > 0;) {
        for (hs = 0; hs < Cs.width; hs++) os = ss[ps++], Ps = ss[ps++], Os = ss[ps++], zs = ss[ps++], Es(Ds, os, Ps, Os, zs, (Cs.height - ts) * ks * 3 + 3 * hs);
        ts--
      }
      return Ds
    }
    os.FACE_LEFT = [new ks.r(-1, -1, -1), new ks.r(1, -1, -1), new ks.r(-1, 1, -1), new ks.r(1, 1, -1)], os.FACE_RIGHT = [new ks.r(1, -1, 1), new ks.r(-1, -1, 1), new ks.r(1, 1, 1), new ks.r(-1, 1, 1)], os.FACE_FRONT = [new ks.r(1, -1, -1), new ks.r(1, -1, 1), new ks.r(1, 1, -1), new ks.r(1, 1, 1)], os.FACE_BACK = [new ks.r(-1, -1, 1), new ks.r(-1, -1, -1), new ks.r(-1, 1, 1), new ks.r(-1, 1, -1)], os.FACE_DOWN = [new ks.r(1, 1, -1), new ks.r(1, 1, 1), new ks.r(-1, 1, -1), new ks.r(-1, 1, 1)], os.FACE_UP = [new ks.r(-1, -1, -1), new ks.r(-1, -1, 1), new ks.r(1, -1, -1), new ks.r(1, -1, 1)];
    class ps {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ss, Cs, ts) {
        const ks = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength),
          os = Os(ks),
          Es = zs(ks, os),
          Ps = os.width * os.height,
          hs = new Float32Array(4 * Ps);
        for (let Os = 0; Os < Ps; Os += 1) hs[4 * Os] = Es[3 * Os], hs[4 * Os + 1] = Es[3 * Os + 1], hs[4 * Os + 2] = Es[3 * Os + 2], hs[4 * Os + 3] = 1;
        ts(os.width, os.height, Cs.generateMipMaps, !1, (() => {
          const ss = Cs.zH();
          Cs.type = 1, Cs.format = 5, Cs._gammaSpace = !1, ss._uploadDataToTextureDirectly(Cs, hs)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);