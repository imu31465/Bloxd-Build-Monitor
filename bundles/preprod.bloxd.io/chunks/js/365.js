export const id = 365;
export const ids = [365];
export const modules = {
  55189: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _HDRTextureLoader: () => Ip
    });
    var Zp = gp(42311);
    class Tp {
      static ConvertPanoramaToCubemap(pp, op, gp, Zp) {
        let Tp, zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!pp) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (pp.length != op * gp * 3) {
          if (pp.length != op * gp * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Tp = 4
        } else Tp = 3;
        return {
          front: this.CreateCubemapTexture(Zp, this.FACE_FRONT, pp, op, gp, zp, Op, Tp),
          back: this.CreateCubemapTexture(Zp, this.FACE_BACK, pp, op, gp, zp, Op, Tp),
          left: this.CreateCubemapTexture(Zp, this.FACE_LEFT, pp, op, gp, zp, Op, Tp),
          right: this.CreateCubemapTexture(Zp, this.FACE_RIGHT, pp, op, gp, zp, Op, Tp),
          up: this.CreateCubemapTexture(Zp, this.FACE_UP, pp, op, gp, zp, Op, Tp),
          down: this.CreateCubemapTexture(Zp, this.FACE_DOWN, pp, op, gp, zp, Op, Tp),
          size: Zp,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        const ap = new ArrayBuffer(pp * pp * 4 * 3),
          Bp = new Float32Array(ap),
          Ip = zp ? Math.max(1, Math.round(Zp / 4 / pp)) : 1,
          lp = 1 / Ip,
          bp = lp * lp,
          jp = op[1].subtract(op[0]).scale(lp / pp),
          qp = op[3].subtract(op[2]).scale(lp / pp),
          Cp = 1 / pp;
        let ip = 0;
        for (let Up = 0; Up < pp; Up++)
          for (let zp = 0; zp < Ip; zp++) {
            let zp = op[0],
              ap = op[2];
            for (let op = 0; op < pp; op++)
              for (let lp = 0; lp < Ip; lp++) {
                const Ip = ap.subtract(zp).scale(ip).add(zp);
                Ip.normalize();
                const lp = this.CalcProjectionSpherical(Ip, gp, Zp, Tp, Dp, Op);
                Bp[Up * pp * 3 + 3 * op + 0] += lp.r * bp, Bp[Up * pp * 3 + 3 * op + 1] += lp.g * bp, Bp[Up * pp * 3 + 3 * op + 2] += lp.b * bp, zp = zp.add(jp), ap = ap.add(qp)
              }
            ip += Cp * lp
          }
        return Bp
      }
      static CalcProjectionSpherical(pp, op, gp, Zp, Tp, zp) {
        let Op = Math.atan2(pp.z, pp.x);
        const Dp = Math.acos(pp.y);
        for (; Op < -Math.PI;) Op += 2 * Math.PI;
        for (; Op > Math.PI;) Op -= 2 * Math.PI;
        let ap = Op / Math.PI;
        const Bp = Dp / Math.PI;
        ap = .5 * ap + .5;
        let Ip = Math.round(ap * gp);
        Ip < 0 ? Ip = 0 : Ip >= gp && (Ip = gp - 1);
        let lp = Math.round(Bp * Zp);
        lp < 0 ? lp = 0 : lp >= Zp && (lp = Zp - 1);
        const bp = zp ? Zp - lp - 1 : lp;
        return {
          r: op[bp * gp * Tp + Ip * Tp + 0],
          g: op[bp * gp * Tp + Ip * Tp + 1],
          b: op[bp * gp * Tp + Ip * Tp + 2]
        }
      }
    }

    function zp(pp, op, gp, Zp, Tp, zp) {
      Tp > 0 ? (Tp = function(pp, op) {
        return op > 1023 ? pp * Math.pow(2, 1023) * Math.pow(2, op - 1023) : op < -1074 ? pp * Math.pow(2, -1074) * Math.pow(2, op + 1074) : pp * Math.pow(2, op)
      }(1, Tp - 136), pp[zp + 0] = op * Tp, pp[zp + 1] = gp * Tp, pp[zp + 2] = Zp * Tp) : (pp[zp + 0] = 0, pp[zp + 1] = 0, pp[zp + 2] = 0)
    }

    function Op(pp, op) {
      let gp, Zp = "";
      for (let Tp = op; Tp < pp.length - op && (gp = String.fromCharCode(pp[Tp]), "\n" != gp); Tp++) Zp += gp;
      return Zp
    }

    function Dp(pp) {
      let op = Op(pp, 0);
      if ("#" != op[0] || "?" != op[1]) throw "Bad HDR Format.";
      let gp = !1,
        Zp = !1,
        Tp = 0;
      do {
        Tp += op.length + 1, op = Op(pp, Tp), "FORMAT=32-bit_rle_rgbe" == op ? Zp = !0 : 0 == op.length && (gp = !0)
      } while (!gp);
      if (!Zp) throw "HDR Bad header format, unsupported FORMAT";
      Tp += op.length + 1, op = Op(pp, Tp);
      const zp = /^-Y (.*) \+X (.*)$/g.exec(op);
      if (!zp || zp.length < 3) throw "HDR Bad header format, no size";
      const Dp = parseInt(zp[2]),
        ap = parseInt(zp[1]);
      if (Dp < 8 || Dp > 32767) throw "HDR Bad header format, unsupported size";
      return Tp += op.length + 1, {
        height: ap,
        width: Dp,
        dataPosition: Tp
      }
    }

    function ap(pp, op) {
      return function(pp, op) {
        let gp = op.height;
        const Zp = op.width;
        let Tp, Op, Dp, ap, Ip, lp, bp, jp, qp = op.dataPosition;
        const Cp = new ArrayBuffer(4 * Zp),
          ip = new Uint8Array(Cp),
          Up = new ArrayBuffer(op.width * op.height * 4 * 3),
          rp = new Float32Array(Up);
        for (; gp > 0;) {
          if (Tp = pp[qp++], Op = pp[qp++], Dp = pp[qp++], ap = pp[qp++], 2 != Tp || 2 != Op || 128 & Dp || op.width < 8 || op.width > 32767) return Bp(pp, op);
          if ((Dp << 8 | ap) != Zp) throw "HDR Bad header format, wrong scan line width";
          for (lp = 0, jp = 0; jp < 4; jp++)
            for (bp = (jp + 1) * Zp; lp < bp;)
              if (Tp = pp[qp++], Op = pp[qp++], Tp > 128) {
                if (Ip = Tp - 128, 0 == Ip || Ip > bp - lp) throw "HDR Bad Format, bad scanline data (run)";
                for (; Ip-- > 0;) ip[lp++] = Op
              } else {
                if (Ip = Tp, 0 == Ip || Ip > bp - lp) throw "HDR Bad Format, bad scanline data (non-run)";
                if (ip[lp++] = Op, --Ip > 0)
                  for (let op = 0; op < Ip; op++) ip[lp++] = pp[qp++]
              } for (jp = 0; jp < Zp; jp++) Tp = ip[jp], Op = ip[jp + Zp], Dp = ip[jp + 2 * Zp], ap = ip[jp + 3 * Zp], zp(rp, Tp, Op, Dp, ap, (op.height - gp) * Zp * 3 + 3 * jp);
          gp--
        }
        return rp
      }(pp, op)
    }

    function Bp(pp, op) {
      let gp = op.height;
      const Zp = op.width;
      let Tp, Op, Dp, ap, Bp, Ip = op.dataPosition;
      const lp = new ArrayBuffer(op.width * op.height * 4 * 3),
        bp = new Float32Array(lp);
      for (; gp > 0;) {
        for (Bp = 0; Bp < op.width; Bp++) Tp = pp[Ip++], Op = pp[Ip++], Dp = pp[Ip++], ap = pp[Ip++], zp(bp, Tp, Op, Dp, ap, (op.height - gp) * Zp * 3 + 3 * Bp);
        gp--
      }
      return bp
    }
    Tp.FACE_LEFT = [new Zp.r(-1, -1, -1), new Zp.r(1, -1, -1), new Zp.r(-1, 1, -1), new Zp.r(1, 1, -1)], Tp.FACE_RIGHT = [new Zp.r(1, -1, 1), new Zp.r(-1, -1, 1), new Zp.r(1, 1, 1), new Zp.r(-1, 1, 1)], Tp.FACE_FRONT = [new Zp.r(1, -1, -1), new Zp.r(1, -1, 1), new Zp.r(1, 1, -1), new Zp.r(1, 1, 1)], Tp.FACE_BACK = [new Zp.r(-1, -1, 1), new Zp.r(-1, -1, -1), new Zp.r(-1, 1, 1), new Zp.r(-1, 1, -1)], Tp.FACE_DOWN = [new Zp.r(1, 1, -1), new Zp.r(1, 1, 1), new Zp.r(-1, 1, -1), new Zp.r(-1, 1, 1)], Tp.FACE_UP = [new Zp.r(-1, -1, -1), new Zp.r(-1, -1, 1), new Zp.r(1, -1, -1), new Zp.r(1, -1, 1)];
    class Ip {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(pp, op, gp) {
        const Zp = new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength),
          Tp = Dp(Zp),
          zp = ap(Zp, Tp),
          Op = Tp.width * Tp.height,
          Bp = new Float32Array(4 * Op);
        for (let Dp = 0; Dp < Op; Dp += 1) Bp[4 * Dp] = zp[3 * Dp], Bp[4 * Dp + 1] = zp[3 * Dp + 1], Bp[4 * Dp + 2] = zp[3 * Dp + 2], Bp[4 * Dp + 3] = 1;
        gp(Tp.width, Tp.height, op.generateMipMaps, !1, (() => {
          const pp = op.kU();
          op.type = 1, op.format = 5, op._gammaSpace = !1, pp._uploadDataToTextureDirectly(op, Bp)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);