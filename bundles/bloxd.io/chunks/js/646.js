export const id = 646;
export const ids = [646];
export const modules = {
  55103: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      _HDRTextureLoader: () => Rr
    });
    var pr = tr(39282);
    class sr {
      static ConvertPanoramaToCubemap(rr, Lr, tr, pr) {
        let sr, Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (rr.length != Lr * tr * 3) {
          if (rr.length != Lr * tr * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          sr = 4
        } else sr = 3;
        return {
          front: this.CreateCubemapTexture(pr, this.FACE_FRONT, rr, Lr, tr, Kr, Cr, sr),
          back: this.CreateCubemapTexture(pr, this.FACE_BACK, rr, Lr, tr, Kr, Cr, sr),
          left: this.CreateCubemapTexture(pr, this.FACE_LEFT, rr, Lr, tr, Kr, Cr, sr),
          right: this.CreateCubemapTexture(pr, this.FACE_RIGHT, rr, Lr, tr, Kr, Cr, sr),
          up: this.CreateCubemapTexture(pr, this.FACE_UP, rr, Lr, tr, Kr, Cr, sr),
          down: this.CreateCubemapTexture(pr, this.FACE_DOWN, rr, Lr, tr, Kr, Cr, sr),
          size: pr,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = new ArrayBuffer(rr * rr * 4 * 3),
          Sr = new Float32Array(kr),
          Rr = Kr ? Math.max(1, Math.round(pr / 4 / rr)) : 1,
          Nr = 1 / Rr,
          yr = Nr * Nr,
          qr = Lr[1].subtract(Lr[0]).scale(Nr / rr),
          Br = Lr[3].subtract(Lr[2]).scale(Nr / rr),
          ar = 1 / rr;
        let er = 0;
        for (let Zr = 0; Zr < rr; Zr++)
          for (let Kr = 0; Kr < Rr; Kr++) {
            let Kr = Lr[0],
              kr = Lr[2];
            for (let Lr = 0; Lr < rr; Lr++)
              for (let Nr = 0; Nr < Rr; Nr++) {
                const Rr = kr.subtract(Kr).scale(er).add(Kr);
                Rr.normalize();
                const Nr = this.CalcProjectionSpherical(Rr, tr, pr, sr, br, Cr);
                Sr[Zr * rr * 3 + 3 * Lr + 0] += Nr.r * yr, Sr[Zr * rr * 3 + 3 * Lr + 1] += Nr.g * yr, Sr[Zr * rr * 3 + 3 * Lr + 2] += Nr.b * yr, Kr = Kr.add(qr), kr = kr.add(Br)
              }
            er += ar * Nr
          }
        return Sr
      }
      static CalcProjectionSpherical(rr, Lr, tr, pr, sr, Kr) {
        let Cr = Math.atan2(rr.z, rr.x);
        const br = Math.acos(rr.y);
        for (; Cr < -Math.PI;) Cr += 2 * Math.PI;
        for (; Cr > Math.PI;) Cr -= 2 * Math.PI;
        let kr = Cr / Math.PI;
        const Sr = br / Math.PI;
        kr = .5 * kr + .5;
        let Rr = Math.round(kr * tr);
        Rr < 0 ? Rr = 0 : Rr >= tr && (Rr = tr - 1);
        let Nr = Math.round(Sr * pr);
        Nr < 0 ? Nr = 0 : Nr >= pr && (Nr = pr - 1);
        const yr = Kr ? pr - Nr - 1 : Nr;
        return {
          r: Lr[yr * tr * sr + Rr * sr + 0],
          g: Lr[yr * tr * sr + Rr * sr + 1],
          b: Lr[yr * tr * sr + Rr * sr + 2]
        }
      }
    }

    function Kr(rr, Lr, tr, pr, sr, Kr) {
      sr > 0 ? (sr = function(rr, Lr) {
        return Lr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Lr - 1023) : Lr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Lr + 1074) : rr * Math.pow(2, Lr)
      }(1, sr - 136), rr[Kr + 0] = Lr * sr, rr[Kr + 1] = tr * sr, rr[Kr + 2] = pr * sr) : (rr[Kr + 0] = 0, rr[Kr + 1] = 0, rr[Kr + 2] = 0)
    }

    function Cr(rr, Lr) {
      let tr, pr = "";
      for (let sr = Lr; sr < rr.length - Lr && (tr = String.fromCharCode(rr[sr]), "\n" != tr); sr++) pr += tr;
      return pr
    }

    function br(rr) {
      let Lr = Cr(rr, 0);
      if ("#" != Lr[0] || "?" != Lr[1]) throw "Bad HDR Format.";
      let tr = !1,
        pr = !1,
        sr = 0;
      do {
        sr += Lr.length + 1, Lr = Cr(rr, sr), "FORMAT=32-bit_rle_rgbe" == Lr ? pr = !0 : 0 == Lr.length && (tr = !0)
      } while (!tr);
      if (!pr) throw "HDR Bad header format, unsupported FORMAT";
      sr += Lr.length + 1, Lr = Cr(rr, sr);
      const Kr = /^-Y (.*) \+X (.*)$/g.exec(Lr);
      if (!Kr || Kr.length < 3) throw "HDR Bad header format, no size";
      const br = parseInt(Kr[2]),
        kr = parseInt(Kr[1]);
      if (br < 8 || br > 32767) throw "HDR Bad header format, unsupported size";
      return sr += Lr.length + 1, {
        height: kr,
        width: br,
        dataPosition: sr
      }
    }

    function kr(rr, Lr) {
      return function(rr, Lr) {
        let tr = Lr.height;
        const pr = Lr.width;
        let sr, Cr, br, kr, Rr, Nr, yr, qr, Br = Lr.dataPosition;
        const ar = new ArrayBuffer(4 * pr),
          er = new Uint8Array(ar),
          Zr = new ArrayBuffer(Lr.width * Lr.height * 4 * 3),
          vr = new Float32Array(Zr);
        for (; tr > 0;) {
          if (sr = rr[Br++], Cr = rr[Br++], br = rr[Br++], kr = rr[Br++], 2 != sr || 2 != Cr || 128 & br || Lr.width < 8 || Lr.width > 32767) return Sr(rr, Lr);
          if ((br << 8 | kr) != pr) throw "HDR Bad header format, wrong scan line width";
          for (Nr = 0, qr = 0; qr < 4; qr++)
            for (yr = (qr + 1) * pr; Nr < yr;)
              if (sr = rr[Br++], Cr = rr[Br++], sr > 128) {
                if (Rr = sr - 128, 0 == Rr || Rr > yr - Nr) throw "HDR Bad Format, bad scanline data (run)";
                for (; Rr-- > 0;) er[Nr++] = Cr
              } else {
                if (Rr = sr, 0 == Rr || Rr > yr - Nr) throw "HDR Bad Format, bad scanline data (non-run)";
                if (er[Nr++] = Cr, --Rr > 0)
                  for (let Lr = 0; Lr < Rr; Lr++) er[Nr++] = rr[Br++]
              } for (qr = 0; qr < pr; qr++) sr = er[qr], Cr = er[qr + pr], br = er[qr + 2 * pr], kr = er[qr + 3 * pr], Kr(vr, sr, Cr, br, kr, (Lr.height - tr) * pr * 3 + 3 * qr);
          tr--
        }
        return vr
      }(rr, Lr)
    }

    function Sr(rr, Lr) {
      let tr = Lr.height;
      const pr = Lr.width;
      let sr, Cr, br, kr, Sr, Rr = Lr.dataPosition;
      const Nr = new ArrayBuffer(Lr.width * Lr.height * 4 * 3),
        yr = new Float32Array(Nr);
      for (; tr > 0;) {
        for (Sr = 0; Sr < Lr.width; Sr++) sr = rr[Rr++], Cr = rr[Rr++], br = rr[Rr++], kr = rr[Rr++], Kr(yr, sr, Cr, br, kr, (Lr.height - tr) * pr * 3 + 3 * Sr);
        tr--
      }
      return yr
    }
    sr.FACE_LEFT = [new pr.r(-1, -1, -1), new pr.r(1, -1, -1), new pr.r(-1, 1, -1), new pr.r(1, 1, -1)], sr.FACE_RIGHT = [new pr.r(1, -1, 1), new pr.r(-1, -1, 1), new pr.r(1, 1, 1), new pr.r(-1, 1, 1)], sr.FACE_FRONT = [new pr.r(1, -1, -1), new pr.r(1, -1, 1), new pr.r(1, 1, -1), new pr.r(1, 1, 1)], sr.FACE_BACK = [new pr.r(-1, -1, 1), new pr.r(-1, -1, -1), new pr.r(-1, 1, 1), new pr.r(-1, 1, -1)], sr.FACE_DOWN = [new pr.r(1, 1, -1), new pr.r(1, 1, 1), new pr.r(-1, 1, -1), new pr.r(-1, 1, 1)], sr.FACE_UP = [new pr.r(-1, -1, -1), new pr.r(-1, -1, 1), new pr.r(1, -1, -1), new pr.r(1, -1, 1)];
    class Rr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(rr, Lr, tr) {
        const pr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
          sr = br(pr),
          Kr = kr(pr, sr),
          Cr = sr.width * sr.height,
          Sr = new Float32Array(4 * Cr);
        for (let br = 0; br < Cr; br += 1) Sr[4 * br] = Kr[3 * br], Sr[4 * br + 1] = Kr[3 * br + 1], Sr[4 * br + 2] = Kr[3 * br + 2], Sr[4 * br + 3] = 1;
        tr(sr.width, sr.height, Lr.generateMipMaps, !1, (() => {
          const rr = Lr.zB();
          Lr.type = 1, Lr.format = 5, Lr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Lr, Sr)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);