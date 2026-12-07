export const id = 672;
export const ids = [672];
export const modules = {
  57455: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _HDRTextureLoader: () => Ab
    });
    var Yb = Qb(40628);
    class Vb {
      static ConvertPanoramaToCubemap(bb, Lb, Qb, Yb) {
        let Vb, Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!bb) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (bb.length != Lb * Qb * 3) {
          if (bb.length != Lb * Qb * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Vb = 4
        } else Vb = 3;
        return {
          front: this.CreateCubemapTexture(Yb, this.FACE_FRONT, bb, Lb, Qb, Hb, Sb, Vb),
          back: this.CreateCubemapTexture(Yb, this.FACE_BACK, bb, Lb, Qb, Hb, Sb, Vb),
          left: this.CreateCubemapTexture(Yb, this.FACE_LEFT, bb, Lb, Qb, Hb, Sb, Vb),
          right: this.CreateCubemapTexture(Yb, this.FACE_RIGHT, bb, Lb, Qb, Hb, Sb, Vb),
          up: this.CreateCubemapTexture(Yb, this.FACE_UP, bb, Lb, Qb, Hb, Sb, Vb),
          down: this.CreateCubemapTexture(Yb, this.FACE_DOWN, bb, Lb, Qb, Hb, Sb, Vb),
          size: Yb,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = new ArrayBuffer(bb * bb * 4 * 3),
          mb = new Float32Array(fb),
          Ab = Hb ? Math.max(1, Math.round(Yb / 4 / bb)) : 1,
          Fb = 1 / Ab,
          wb = Fb * Fb,
          Xb = Lb[1].subtract(Lb[0]).scale(Fb / bb),
          Gb = Lb[3].subtract(Lb[2]).scale(Fb / bb),
          Tb = 1 / bb;
        let kb = 0;
        for (let ib = 0; ib < bb; ib++)
          for (let Hb = 0; Hb < Ab; Hb++) {
            let Hb = Lb[0],
              fb = Lb[2];
            for (let Lb = 0; Lb < bb; Lb++)
              for (let Fb = 0; Fb < Ab; Fb++) {
                const Ab = fb.subtract(Hb).scale(kb).add(Hb);
                Ab.normalize();
                const Fb = this.CalcProjectionSpherical(Ab, Qb, Yb, Vb, rb, Sb);
                mb[ib * bb * 3 + 3 * Lb + 0] += Fb.r * wb, mb[ib * bb * 3 + 3 * Lb + 1] += Fb.g * wb, mb[ib * bb * 3 + 3 * Lb + 2] += Fb.b * wb, Hb = Hb.add(Xb), fb = fb.add(Gb)
              }
            kb += Tb * Fb
          }
        return mb
      }
      static CalcProjectionSpherical(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = Math.atan2(bb.z, bb.x);
        const rb = Math.acos(bb.y);
        for (; Sb < -Math.PI;) Sb += 2 * Math.PI;
        for (; Sb > Math.PI;) Sb -= 2 * Math.PI;
        let fb = Sb / Math.PI;
        const mb = rb / Math.PI;
        fb = .5 * fb + .5;
        let Ab = Math.round(fb * Qb);
        Ab < 0 ? Ab = 0 : Ab >= Qb && (Ab = Qb - 1);
        let Fb = Math.round(mb * Yb);
        Fb < 0 ? Fb = 0 : Fb >= Yb && (Fb = Yb - 1);
        const wb = Hb ? Yb - Fb - 1 : Fb;
        return {
          r: Lb[wb * Qb * Vb + Ab * Vb + 0],
          g: Lb[wb * Qb * Vb + Ab * Vb + 1],
          b: Lb[wb * Qb * Vb + Ab * Vb + 2]
        }
      }
    }

    function Hb(bb, Lb, Qb, Yb, Vb, Hb) {
      Vb > 0 ? (Vb = function(bb, Lb) {
        return Lb > 1023 ? bb * Math.pow(2, 1023) * Math.pow(2, Lb - 1023) : Lb < -1074 ? bb * Math.pow(2, -1074) * Math.pow(2, Lb + 1074) : bb * Math.pow(2, Lb)
      }(1, Vb - 136), bb[Hb + 0] = Lb * Vb, bb[Hb + 1] = Qb * Vb, bb[Hb + 2] = Yb * Vb) : (bb[Hb + 0] = 0, bb[Hb + 1] = 0, bb[Hb + 2] = 0)
    }

    function Sb(bb, Lb) {
      let Qb, Yb = "";
      for (let Vb = Lb; Vb < bb.length - Lb && (Qb = String.fromCharCode(bb[Vb]), "\n" != Qb); Vb++) Yb += Qb;
      return Yb
    }

    function rb(bb) {
      let Lb = Sb(bb, 0);
      if ("#" != Lb[0] || "?" != Lb[1]) throw "Bad HDR Format.";
      let Qb = !1,
        Yb = !1,
        Vb = 0;
      do {
        Vb += Lb.length + 1, Lb = Sb(bb, Vb), "FORMAT=32-bit_rle_rgbe" == Lb ? Yb = !0 : 0 == Lb.length && (Qb = !0)
      } while (!Qb);
      if (!Yb) throw "HDR Bad header format, unsupported FORMAT";
      Vb += Lb.length + 1, Lb = Sb(bb, Vb);
      const Hb = /^-Y (.*) \+X (.*)$/g.exec(Lb);
      if (!Hb || Hb.length < 3) throw "HDR Bad header format, no size";
      const rb = parseInt(Hb[2]),
        fb = parseInt(Hb[1]);
      if (rb < 8 || rb > 32767) throw "HDR Bad header format, unsupported size";
      return Vb += Lb.length + 1, {
        height: fb,
        width: rb,
        dataPosition: Vb
      }
    }

    function fb(bb, Lb) {
      return function(bb, Lb) {
        let Qb = Lb.height;
        const Yb = Lb.width;
        let Vb, Sb, rb, fb, Ab, Fb, wb, Xb, Gb = Lb.dataPosition;
        const Tb = new ArrayBuffer(4 * Yb),
          kb = new Uint8Array(Tb),
          ib = new ArrayBuffer(Lb.width * Lb.height * 4 * 3),
          ab = new Float32Array(ib);
        for (; Qb > 0;) {
          if (Vb = bb[Gb++], Sb = bb[Gb++], rb = bb[Gb++], fb = bb[Gb++], 2 != Vb || 2 != Sb || 128 & rb || Lb.width < 8 || Lb.width > 32767) return mb(bb, Lb);
          if ((rb << 8 | fb) != Yb) throw "HDR Bad header format, wrong scan line width";
          for (Fb = 0, Xb = 0; Xb < 4; Xb++)
            for (wb = (Xb + 1) * Yb; Fb < wb;)
              if (Vb = bb[Gb++], Sb = bb[Gb++], Vb > 128) {
                if (Ab = Vb - 128, 0 == Ab || Ab > wb - Fb) throw "HDR Bad Format, bad scanline data (run)";
                for (; Ab-- > 0;) kb[Fb++] = Sb
              } else {
                if (Ab = Vb, 0 == Ab || Ab > wb - Fb) throw "HDR Bad Format, bad scanline data (non-run)";
                if (kb[Fb++] = Sb, --Ab > 0)
                  for (let Lb = 0; Lb < Ab; Lb++) kb[Fb++] = bb[Gb++]
              } for (Xb = 0; Xb < Yb; Xb++) Vb = kb[Xb], Sb = kb[Xb + Yb], rb = kb[Xb + 2 * Yb], fb = kb[Xb + 3 * Yb], Hb(ab, Vb, Sb, rb, fb, (Lb.height - Qb) * Yb * 3 + 3 * Xb);
          Qb--
        }
        return ab
      }(bb, Lb)
    }

    function mb(bb, Lb) {
      let Qb = Lb.height;
      const Yb = Lb.width;
      let Vb, Sb, rb, fb, mb, Ab = Lb.dataPosition;
      const Fb = new ArrayBuffer(Lb.width * Lb.height * 4 * 3),
        wb = new Float32Array(Fb);
      for (; Qb > 0;) {
        for (mb = 0; mb < Lb.width; mb++) Vb = bb[Ab++], Sb = bb[Ab++], rb = bb[Ab++], fb = bb[Ab++], Hb(wb, Vb, Sb, rb, fb, (Lb.height - Qb) * Yb * 3 + 3 * mb);
        Qb--
      }
      return wb
    }
    Vb.FACE_LEFT = [new Yb.l(-1, -1, -1), new Yb.l(1, -1, -1), new Yb.l(-1, 1, -1), new Yb.l(1, 1, -1)], Vb.FACE_RIGHT = [new Yb.l(1, -1, 1), new Yb.l(-1, -1, 1), new Yb.l(1, 1, 1), new Yb.l(-1, 1, 1)], Vb.FACE_FRONT = [new Yb.l(1, -1, -1), new Yb.l(1, -1, 1), new Yb.l(1, 1, -1), new Yb.l(1, 1, 1)], Vb.FACE_BACK = [new Yb.l(-1, -1, 1), new Yb.l(-1, -1, -1), new Yb.l(-1, 1, 1), new Yb.l(-1, 1, -1)], Vb.FACE_DOWN = [new Yb.l(1, 1, -1), new Yb.l(1, 1, 1), new Yb.l(-1, 1, -1), new Yb.l(-1, 1, 1)], Vb.FACE_UP = [new Yb.l(-1, -1, -1), new Yb.l(-1, -1, 1), new Yb.l(1, -1, -1), new Yb.l(1, -1, 1)];
    class Ab {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(bb, Lb, Qb) {
        const Yb = new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength),
          Vb = rb(Yb),
          Hb = fb(Yb, Vb),
          Sb = Vb.width * Vb.height,
          mb = new Float32Array(4 * Sb);
        for (let rb = 0; rb < Sb; rb += 1) mb[4 * rb] = Hb[3 * rb], mb[4 * rb + 1] = Hb[3 * rb + 1], mb[4 * rb + 2] = Hb[3 * rb + 2], mb[4 * rb + 3] = 1;
        Qb(Vb.width, Vb.height, Lb.generateMipMaps, !1, (() => {
          const bb = Lb.MG();
          Lb.type = 1, Lb.format = 5, Lb._gammaSpace = !1, bb._uploadDataToTextureDirectly(Lb, mb)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);