export const id = 678;
export const ids = [678];
export const modules = {
  58007: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _HDRTextureLoader: () => kt
    });
    var Lt = ht(41225);
    class Rt {
      static ConvertPanoramaToCubemap(tt, pt, ht, Lt) {
        let Rt, At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!tt) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (tt.length != pt * ht * 3) {
          if (tt.length != pt * ht * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Rt = 4
        } else Rt = 3;
        return {
          front: this.CreateCubemapTexture(Lt, this.FACE_FRONT, tt, pt, ht, At, bt, Rt),
          back: this.CreateCubemapTexture(Lt, this.FACE_BACK, tt, pt, ht, At, bt, Rt),
          left: this.CreateCubemapTexture(Lt, this.FACE_LEFT, tt, pt, ht, At, bt, Rt),
          right: this.CreateCubemapTexture(Lt, this.FACE_RIGHT, tt, pt, ht, At, bt, Rt),
          up: this.CreateCubemapTexture(Lt, this.FACE_UP, tt, pt, ht, At, bt, Rt),
          down: this.CreateCubemapTexture(Lt, this.FACE_DOWN, tt, pt, ht, At, bt, Rt),
          size: Lt,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = new ArrayBuffer(tt * tt * 4 * 3),
          et = new Float32Array(Gt),
          kt = At ? Math.max(1, Math.round(Lt / 4 / tt)) : 1,
          mt = 1 / kt,
          Tt = mt * mt,
          Ot = pt[1].subtract(pt[0]).scale(mt / tt),
          rt = pt[3].subtract(pt[2]).scale(mt / tt),
          ft = 1 / tt;
        let Kt = 0;
        for (let it = 0; it < tt; it++)
          for (let At = 0; At < kt; At++) {
            let At = pt[0],
              Gt = pt[2];
            for (let pt = 0; pt < tt; pt++)
              for (let mt = 0; mt < kt; mt++) {
                const kt = Gt.subtract(At).scale(Kt).add(At);
                kt.normalize();
                const mt = this.CalcProjectionSpherical(kt, ht, Lt, Rt, Ut, bt);
                et[it * tt * 3 + 3 * pt + 0] += mt.r * Tt, et[it * tt * 3 + 3 * pt + 1] += mt.g * Tt, et[it * tt * 3 + 3 * pt + 2] += mt.b * Tt, At = At.add(Ot), Gt = Gt.add(rt)
              }
            Kt += ft * mt
          }
        return et
      }
      static CalcProjectionSpherical(tt, pt, ht, Lt, Rt, At) {
        let bt = Math.atan2(tt.z, tt.x);
        const Ut = Math.acos(tt.y);
        for (; bt < -Math.PI;) bt += 2 * Math.PI;
        for (; bt > Math.PI;) bt -= 2 * Math.PI;
        let Gt = bt / Math.PI;
        const et = Ut / Math.PI;
        Gt = .5 * Gt + .5;
        let kt = Math.round(Gt * ht);
        kt < 0 ? kt = 0 : kt >= ht && (kt = ht - 1);
        let mt = Math.round(et * Lt);
        mt < 0 ? mt = 0 : mt >= Lt && (mt = Lt - 1);
        const Tt = At ? Lt - mt - 1 : mt;
        return {
          r: pt[Tt * ht * Rt + kt * Rt + 0],
          g: pt[Tt * ht * Rt + kt * Rt + 1],
          b: pt[Tt * ht * Rt + kt * Rt + 2]
        }
      }
    }

    function At(tt, pt, ht, Lt, Rt, At) {
      Rt > 0 ? (Rt = function(tt, pt) {
        return pt > 1023 ? tt * Math.pow(2, 1023) * Math.pow(2, pt - 1023) : pt < -1074 ? tt * Math.pow(2, -1074) * Math.pow(2, pt + 1074) : tt * Math.pow(2, pt)
      }(1, Rt - 136), tt[At + 0] = pt * Rt, tt[At + 1] = ht * Rt, tt[At + 2] = Lt * Rt) : (tt[At + 0] = 0, tt[At + 1] = 0, tt[At + 2] = 0)
    }

    function bt(tt, pt) {
      let ht, Lt = "";
      for (let Rt = pt; Rt < tt.length - pt && (ht = String.fromCharCode(tt[Rt]), "\n" != ht); Rt++) Lt += ht;
      return Lt
    }

    function Ut(tt) {
      let pt = bt(tt, 0);
      if ("#" != pt[0] || "?" != pt[1]) throw "Bad HDR Format.";
      let ht = !1,
        Lt = !1,
        Rt = 0;
      do {
        Rt += pt.length + 1, pt = bt(tt, Rt), "FORMAT=32-bit_rle_rgbe" == pt ? Lt = !0 : 0 == pt.length && (ht = !0)
      } while (!ht);
      if (!Lt) throw "HDR Bad header format, unsupported FORMAT";
      Rt += pt.length + 1, pt = bt(tt, Rt);
      const At = /^-Y (.*) \+X (.*)$/g.exec(pt);
      if (!At || At.length < 3) throw "HDR Bad header format, no size";
      const Ut = parseInt(At[2]),
        Gt = parseInt(At[1]);
      if (Ut < 8 || Ut > 32767) throw "HDR Bad header format, unsupported size";
      return Rt += pt.length + 1, {
        height: Gt,
        width: Ut,
        dataPosition: Rt
      }
    }

    function Gt(tt, pt) {
      return function(tt, pt) {
        let ht = pt.height;
        const Lt = pt.width;
        let Rt, bt, Ut, Gt, kt, mt, Tt, Ot, rt = pt.dataPosition;
        const ft = new ArrayBuffer(4 * Lt),
          Kt = new Uint8Array(ft),
          it = new ArrayBuffer(pt.width * pt.height * 4 * 3),
          qt = new Float32Array(it);
        for (; ht > 0;) {
          if (Rt = tt[rt++], bt = tt[rt++], Ut = tt[rt++], Gt = tt[rt++], 2 != Rt || 2 != bt || 128 & Ut || pt.width < 8 || pt.width > 32767) return et(tt, pt);
          if ((Ut << 8 | Gt) != Lt) throw "HDR Bad header format, wrong scan line width";
          for (mt = 0, Ot = 0; Ot < 4; Ot++)
            for (Tt = (Ot + 1) * Lt; mt < Tt;)
              if (Rt = tt[rt++], bt = tt[rt++], Rt > 128) {
                if (kt = Rt - 128, 0 == kt || kt > Tt - mt) throw "HDR Bad Format, bad scanline data (run)";
                for (; kt-- > 0;) Kt[mt++] = bt
              } else {
                if (kt = Rt, 0 == kt || kt > Tt - mt) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Kt[mt++] = bt, --kt > 0)
                  for (let pt = 0; pt < kt; pt++) Kt[mt++] = tt[rt++]
              } for (Ot = 0; Ot < Lt; Ot++) Rt = Kt[Ot], bt = Kt[Ot + Lt], Ut = Kt[Ot + 2 * Lt], Gt = Kt[Ot + 3 * Lt], At(qt, Rt, bt, Ut, Gt, (pt.height - ht) * Lt * 3 + 3 * Ot);
          ht--
        }
        return qt
      }(tt, pt)
    }

    function et(tt, pt) {
      let ht = pt.height;
      const Lt = pt.width;
      let Rt, bt, Ut, Gt, et, kt = pt.dataPosition;
      const mt = new ArrayBuffer(pt.width * pt.height * 4 * 3),
        Tt = new Float32Array(mt);
      for (; ht > 0;) {
        for (et = 0; et < pt.width; et++) Rt = tt[kt++], bt = tt[kt++], Ut = tt[kt++], Gt = tt[kt++], At(Tt, Rt, bt, Ut, Gt, (pt.height - ht) * Lt * 3 + 3 * et);
        ht--
      }
      return Tt
    }
    Rt.FACE_LEFT = [new Lt.s(-1, -1, -1), new Lt.s(1, -1, -1), new Lt.s(-1, 1, -1), new Lt.s(1, 1, -1)], Rt.FACE_RIGHT = [new Lt.s(1, -1, 1), new Lt.s(-1, -1, 1), new Lt.s(1, 1, 1), new Lt.s(-1, 1, 1)], Rt.FACE_FRONT = [new Lt.s(1, -1, -1), new Lt.s(1, -1, 1), new Lt.s(1, 1, -1), new Lt.s(1, 1, 1)], Rt.FACE_BACK = [new Lt.s(-1, -1, 1), new Lt.s(-1, -1, -1), new Lt.s(-1, 1, 1), new Lt.s(-1, 1, -1)], Rt.FACE_DOWN = [new Lt.s(1, 1, -1), new Lt.s(1, 1, 1), new Lt.s(-1, 1, -1), new Lt.s(-1, 1, 1)], Rt.FACE_UP = [new Lt.s(-1, -1, -1), new Lt.s(-1, -1, 1), new Lt.s(1, -1, -1), new Lt.s(1, -1, 1)];
    class kt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(tt, pt, ht) {
        const Lt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          Rt = Ut(Lt),
          At = Gt(Lt, Rt),
          bt = Rt.width * Rt.height,
          et = new Float32Array(4 * bt);
        for (let Ut = 0; Ut < bt; Ut += 1) et[4 * Ut] = At[3 * Ut], et[4 * Ut + 1] = At[3 * Ut + 1], et[4 * Ut + 2] = At[3 * Ut + 2], et[4 * Ut + 3] = 1;
        ht(Rt.width, Rt.height, pt.generateMipMaps, !1, (() => {
          const tt = pt.Vr();
          pt.type = 1, pt.format = 5, pt._gammaSpace = !1, tt._uploadDataToTextureDirectly(pt, et)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);