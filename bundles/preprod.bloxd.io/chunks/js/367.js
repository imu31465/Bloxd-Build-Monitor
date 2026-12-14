export const id = 367;
export const ids = [367];
export const modules = {
  55200: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _TGATextureLoader: () => Dp
    });
    var Zp = gp(42162);

    function Tp(pp) {
      let op = 0;
      return {
        id_length: pp[op++],
        colormap_type: pp[op++],
        image_type: pp[op++],
        colormap_index: pp[op++] | pp[op++] << 8,
        colormap_length: pp[op++] | pp[op++] << 8,
        colormap_size: pp[op++],
        origin: [pp[op++] | pp[op++] << 8, pp[op++] | pp[op++] << 8],
        width: pp[op++] | pp[op++] << 8,
        height: pp[op++] | pp[op++] << 8,
        pixel_size: pp[op++],
        flags: pp[17]
      }
    }

    function zp(pp, op) {
      if (op.length < 19) return void Zp.c.Error("Unable to load TGA file - Not enough data to contain header");
      let gp = 18;
      const zp = Tp(op);
      if (zp.id_length + gp > op.length) return void Zp.c.Error("Unable to load TGA file - Not enough data");
      gp += zp.id_length;
      let Dp, ap = !1,
        Bp = !1,
        Ip = !1;
      switch (zp.image_type) {
        case 9:
          ap = !0;
        case 1:
          Bp = !0;
          break;
        case 10:
          ap = !0;
        case 2:
          break;
        case 11:
          ap = !0;
        case 3:
          Ip = !0
      }
      const lp = zp.pixel_size >> 3,
        bp = zp.width * zp.height * lp;
      let jp, qp, Cp, ip, Up, rp, dp;
      if (Bp && (jp = op.subarray(gp, gp += zp.colormap_length * (zp.colormap_size >> 3))), ap) {
        let pp, Zp, Tp;
        Dp = new Uint8Array(bp);
        let zp = 0;
        const Op = new Uint8Array(lp);
        for (; gp < bp && zp < bp;)
          if (pp = op[gp++], Zp = 1 + (127 & pp), 128 & pp) {
            for (Tp = 0; Tp < lp; ++Tp) Op[Tp] = op[gp++];
            for (Tp = 0; Tp < Zp; ++Tp) Dp.set(Op, zp + Tp * lp);
            zp += lp * Zp
          } else {
            for (Zp *= lp, Tp = 0; Tp < Zp; ++Tp) Dp[zp + Tp] = op[gp++];
            zp += Zp
          }
      } else Dp = op.subarray(gp, gp + (Bp ? zp.width * zp.height : bp));
      switch ((48 & zp.flags) >> 4) {
        default:
        case 2:
          qp = 0, ip = 1, dp = zp.width, Cp = 0, Up = 1, rp = zp.height;
          break;
        case 0:
          qp = 0, ip = 1, dp = zp.width, Cp = zp.height - 1, Up = -1, rp = -1;
          break;
        case 3:
          qp = zp.width - 1, ip = -1, dp = -1, Cp = 0, Up = 1, rp = zp.height;
          break;
        case 1:
          qp = zp.width - 1, ip = -1, dp = -1, Cp = zp.height - 1, Up = -1, rp = -1
      }
      const Vp = "_getImageData" + (Ip ? "Grey" : "") + zp.pixel_size + "bits",
        vp = Op[Vp](zp, jp, Dp, Cp, Up, rp, qp, ip, dp);
      pp.kU()._uploadDataToTextureDirectly(pp, vp)
    }
    const Op = {
      GetTGAHeader: Tp,
      UploadContent: zp,
      _getImageData8bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = op,
          lp = pp.width,
          bp = pp.height;
        let jp, qp, Cp, ip = 0;
        const Up = new Uint8Array(lp * bp * 4);
        for (Cp = Zp; Cp !== zp; Cp += Tp)
          for (qp = Op; qp !== ap; qp += Dp, ip++) jp = Bp[ip], Up[4 * (qp + lp * Cp) + 3] = 255, Up[4 * (qp + lp * Cp) + 2] = Ip[3 * jp + 0], Up[4 * (qp + lp * Cp) + 1] = Ip[3 * jp + 1], Up[4 * (qp + lp * Cp) + 0] = Ip[3 * jp + 2];
        return Up
      },
      _getImageData16bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = pp.width,
          lp = pp.height;
        let bp, jp, qp, Cp = 0;
        const ip = new Uint8Array(Ip * lp * 4);
        for (qp = Zp; qp !== zp; qp += Tp)
          for (jp = Op; jp !== ap; jp += Dp, Cp += 2) {
            bp = Bp[Cp + 0] + (Bp[Cp + 1] << 8);
            const pp = 255 * ((31744 & bp) >> 10) / 31 | 0,
              op = 255 * ((992 & bp) >> 5) / 31 | 0,
              gp = 255 * (31 & bp) / 31 | 0;
            ip[4 * (jp + Ip * qp) + 0] = pp, ip[4 * (jp + Ip * qp) + 1] = op, ip[4 * (jp + Ip * qp) + 2] = gp, ip[4 * (jp + Ip * qp) + 3] = 32768 & bp ? 0 : 255
          }
        return ip
      },
      _getImageData24bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = pp.width,
          lp = pp.height;
        let bp, jp, qp = 0;
        const Cp = new Uint8Array(Ip * lp * 4);
        for (jp = Zp; jp !== zp; jp += Tp)
          for (bp = Op; bp !== ap; bp += Dp, qp += 3) Cp[4 * (bp + Ip * jp) + 3] = 255, Cp[4 * (bp + Ip * jp) + 2] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 1] = Bp[qp + 1], Cp[4 * (bp + Ip * jp) + 0] = Bp[qp + 2];
        return Cp
      },
      _getImageData32bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = pp.width,
          lp = pp.height;
        let bp, jp, qp = 0;
        const Cp = new Uint8Array(Ip * lp * 4);
        for (jp = Zp; jp !== zp; jp += Tp)
          for (bp = Op; bp !== ap; bp += Dp, qp += 4) Cp[4 * (bp + Ip * jp) + 2] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 1] = Bp[qp + 1], Cp[4 * (bp + Ip * jp) + 0] = Bp[qp + 2], Cp[4 * (bp + Ip * jp) + 3] = Bp[qp + 3];
        return Cp
      },
      _getImageDataGrey8bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = pp.width,
          lp = pp.height;
        let bp, jp, qp, Cp = 0;
        const ip = new Uint8Array(Ip * lp * 4);
        for (qp = Zp; qp !== zp; qp += Tp)
          for (jp = Op; jp !== ap; jp += Dp, Cp++) bp = Bp[Cp], ip[4 * (jp + Ip * qp) + 0] = bp, ip[4 * (jp + Ip * qp) + 1] = bp, ip[4 * (jp + Ip * qp) + 2] = bp, ip[4 * (jp + Ip * qp) + 3] = 255;
        return ip
      },
      _getImageDataGrey16bits: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = gp,
          Ip = pp.width,
          lp = pp.height;
        let bp, jp, qp = 0;
        const Cp = new Uint8Array(Ip * lp * 4);
        for (jp = Zp; jp !== zp; jp += Tp)
          for (bp = Op; bp !== ap; bp += Dp, qp += 2) Cp[4 * (bp + Ip * jp) + 0] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 1] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 2] = Bp[qp + 0], Cp[4 * (bp + Ip * jp) + 3] = Bp[qp + 1];
        return Cp
      }
    };
    class Dp {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(pp, op, gp) {
        const Zp = new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength),
          Op = Tp(Zp);
        gp(Op.width, Op.height, op.generateMipMaps, !1, (() => {
          zp(op, Zp)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);