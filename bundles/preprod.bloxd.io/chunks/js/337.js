export const id = 337;
export const ids = [337];
export const modules = {
  53834: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      _HDRTextureLoader: () => Xr
    });
    var mr = or(41374);
    class xr {
      static ConvertPanoramaToCubemap(rr, Wr, or, mr) {
        let xr, Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (rr.length != Wr * or * 3) {
          if (rr.length != Wr * or * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          xr = 4
        } else xr = 3;
        return {
          front: this.CreateCubemapTexture(mr, this.FACE_FRONT, rr, Wr, or, Vr, Zr, xr),
          back: this.CreateCubemapTexture(mr, this.FACE_BACK, rr, Wr, or, Vr, Zr, xr),
          left: this.CreateCubemapTexture(mr, this.FACE_LEFT, rr, Wr, or, Vr, Zr, xr),
          right: this.CreateCubemapTexture(mr, this.FACE_RIGHT, rr, Wr, or, Vr, Zr, xr),
          up: this.CreateCubemapTexture(mr, this.FACE_UP, rr, Wr, or, Vr, Zr, xr),
          down: this.CreateCubemapTexture(mr, this.FACE_DOWN, rr, Wr, or, Vr, Zr, xr),
          size: mr,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(rr, Wr, or, mr, xr, Vr, Zr, dr) {
        const Rr = new ArrayBuffer(rr * rr * 4 * 3),
          gr = new Float32Array(Rr),
          Xr = Vr ? Math.max(1, Math.round(mr / 4 / rr)) : 1,
          nr = 1 / Xr,
          Sr = nr * nr,
          Er = Wr[1].subtract(Wr[0]).scale(nr / rr),
          Br = Wr[3].subtract(Wr[2]).scale(nr / rr),
          Nr = 1 / rr;
        let Ur = 0;
        for (let zr = 0; zr < rr; zr++)
          for (let Vr = 0; Vr < Xr; Vr++) {
            let Vr = Wr[0],
              Rr = Wr[2];
            for (let Wr = 0; Wr < rr; Wr++)
              for (let nr = 0; nr < Xr; nr++) {
                const Xr = Rr.subtract(Vr).scale(Ur).add(Vr);
                Xr.normalize();
                const nr = this.CalcProjectionSpherical(Xr, or, mr, xr, dr, Zr);
                gr[zr * rr * 3 + 3 * Wr + 0] += nr.r * Sr, gr[zr * rr * 3 + 3 * Wr + 1] += nr.g * Sr, gr[zr * rr * 3 + 3 * Wr + 2] += nr.b * Sr, Vr = Vr.add(Er), Rr = Rr.add(Br)
              }
            Ur += Nr * nr
          }
        return gr
      }
      static CalcProjectionSpherical(rr, Wr, or, mr, xr, Vr) {
        let Zr = Math.atan2(rr.z, rr.x);
        const dr = Math.acos(rr.y);
        for (; Zr < -Math.PI;) Zr += 2 * Math.PI;
        for (; Zr > Math.PI;) Zr -= 2 * Math.PI;
        let Rr = Zr / Math.PI;
        const gr = dr / Math.PI;
        Rr = .5 * Rr + .5;
        let Xr = Math.round(Rr * or);
        Xr < 0 ? Xr = 0 : Xr >= or && (Xr = or - 1);
        let nr = Math.round(gr * mr);
        nr < 0 ? nr = 0 : nr >= mr && (nr = mr - 1);
        const Sr = Vr ? mr - nr - 1 : nr;
        return {
          r: Wr[Sr * or * xr + Xr * xr + 0],
          g: Wr[Sr * or * xr + Xr * xr + 1],
          b: Wr[Sr * or * xr + Xr * xr + 2]
        }
      }
    }

    function Vr(rr, Wr, or, mr, xr, Vr) {
      xr > 0 ? (xr = function(rr, Wr) {
        return Wr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Wr - 1023) : Wr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Wr + 1074) : rr * Math.pow(2, Wr)
      }(1, xr - 136), rr[Vr + 0] = Wr * xr, rr[Vr + 1] = or * xr, rr[Vr + 2] = mr * xr) : (rr[Vr + 0] = 0, rr[Vr + 1] = 0, rr[Vr + 2] = 0)
    }

    function Zr(rr, Wr) {
      let or, mr = "";
      for (let xr = Wr; xr < rr.length - Wr && (or = String.fromCharCode(rr[xr]), "\n" != or); xr++) mr += or;
      return mr
    }

    function dr(rr) {
      let Wr = Zr(rr, 0);
      if ("#" != Wr[0] || "?" != Wr[1]) throw "Bad HDR Format.";
      let or = !1,
        mr = !1,
        xr = 0;
      do {
        xr += Wr.length + 1, Wr = Zr(rr, xr), "FORMAT=32-bit_rle_rgbe" == Wr ? mr = !0 : 0 == Wr.length && (or = !0)
      } while (!or);
      if (!mr) throw "HDR Bad header format, unsupported FORMAT";
      xr += Wr.length + 1, Wr = Zr(rr, xr);
      const Vr = /^-Y (.*) \+X (.*)$/g.exec(Wr);
      if (!Vr || Vr.length < 3) throw "HDR Bad header format, no size";
      const dr = parseInt(Vr[2]),
        Rr = parseInt(Vr[1]);
      if (dr < 8 || dr > 32767) throw "HDR Bad header format, unsupported size";
      return xr += Wr.length + 1, {
        height: Rr,
        width: dr,
        dataPosition: xr
      }
    }

    function Rr(rr, Wr) {
      return function(rr, Wr) {
        let or = Wr.height;
        const mr = Wr.width;
        let xr, Zr, dr, Rr, Xr, nr, Sr, Er, Br = Wr.dataPosition;
        const Nr = new ArrayBuffer(4 * mr),
          Ur = new Uint8Array(Nr),
          zr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
          Dr = new Float32Array(zr);
        for (; or > 0;) {
          if (xr = rr[Br++], Zr = rr[Br++], dr = rr[Br++], Rr = rr[Br++], 2 != xr || 2 != Zr || 128 & dr || Wr.width < 8 || Wr.width > 32767) return gr(rr, Wr);
          if ((dr << 8 | Rr) != mr) throw "HDR Bad header format, wrong scan line width";
          for (nr = 0, Er = 0; Er < 4; Er++)
            for (Sr = (Er + 1) * mr; nr < Sr;)
              if (xr = rr[Br++], Zr = rr[Br++], xr > 128) {
                if (Xr = xr - 128, 0 == Xr || Xr > Sr - nr) throw "HDR Bad Format, bad scanline data (run)";
                for (; Xr-- > 0;) Ur[nr++] = Zr
              } else {
                if (Xr = xr, 0 == Xr || Xr > Sr - nr) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Ur[nr++] = Zr, --Xr > 0)
                  for (let Wr = 0; Wr < Xr; Wr++) Ur[nr++] = rr[Br++]
              } for (Er = 0; Er < mr; Er++) xr = Ur[Er], Zr = Ur[Er + mr], dr = Ur[Er + 2 * mr], Rr = Ur[Er + 3 * mr], Vr(Dr, xr, Zr, dr, Rr, (Wr.height - or) * mr * 3 + 3 * Er);
          or--
        }
        return Dr
      }(rr, Wr)
    }

    function gr(rr, Wr) {
      let or = Wr.height;
      const mr = Wr.width;
      let xr, Zr, dr, Rr, gr, Xr = Wr.dataPosition;
      const nr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
        Sr = new Float32Array(nr);
      for (; or > 0;) {
        for (gr = 0; gr < Wr.width; gr++) xr = rr[Xr++], Zr = rr[Xr++], dr = rr[Xr++], Rr = rr[Xr++], Vr(Sr, xr, Zr, dr, Rr, (Wr.height - or) * mr * 3 + 3 * gr);
        or--
      }
      return Sr
    }
    xr.FACE_LEFT = [new mr.j(-1, -1, -1), new mr.j(1, -1, -1), new mr.j(-1, 1, -1), new mr.j(1, 1, -1)], xr.FACE_RIGHT = [new mr.j(1, -1, 1), new mr.j(-1, -1, 1), new mr.j(1, 1, 1), new mr.j(-1, 1, 1)], xr.FACE_FRONT = [new mr.j(1, -1, -1), new mr.j(1, -1, 1), new mr.j(1, 1, -1), new mr.j(1, 1, 1)], xr.FACE_BACK = [new mr.j(-1, -1, 1), new mr.j(-1, -1, -1), new mr.j(-1, 1, 1), new mr.j(-1, 1, -1)], xr.FACE_DOWN = [new mr.j(1, 1, -1), new mr.j(1, 1, 1), new mr.j(-1, 1, -1), new mr.j(-1, 1, 1)], xr.FACE_UP = [new mr.j(-1, -1, -1), new mr.j(-1, -1, 1), new mr.j(1, -1, -1), new mr.j(1, -1, 1)];
    class Xr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(rr, Wr, or) {
        const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
          xr = dr(mr),
          Vr = Rr(mr, xr),
          Zr = xr.width * xr.height,
          gr = new Float32Array(4 * Zr);
        for (let dr = 0; dr < Zr; dr += 1) gr[4 * dr] = Vr[3 * dr], gr[4 * dr + 1] = Vr[3 * dr + 1], gr[4 * dr + 2] = Vr[3 * dr + 2], gr[4 * dr + 3] = 1;
        or(xr.width, xr.height, Wr.generateMipMaps, !1, (() => {
          const rr = Wr.pD();
          Wr.type = 1, Wr.format = 5, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, gr)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);