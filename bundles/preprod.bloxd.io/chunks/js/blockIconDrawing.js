export const id = 2;
export const ids = [2];
export const modules = {
  65160: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      drawBlockIcon: () => dp,
      drawBlockIconUrl: () => Vp,
      getDrawnBlockIcon: () => rp,
      resetBlockIconDrawingForTests: () => Cp
    });
    var Zp = gp(54998);
    const Tp = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      zp = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Op = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Dp = 1e-6;

    function ap(pp, op, gp, Zp) {
      let {
        origin: Tp,
        across: zp,
        down: Op,
        texture: ap,
        rect: [Bp, Ip, lp, bp],
        shade: jp
      } = Zp;
      const qp = zp.x * Op.y - zp.y * Op.x;
      if (Math.abs(qp) < 1e-9) return;
      const Cp = [Tp.x, Tp.x + zp.x, Tp.x + Op.x, Tp.x + zp.x + Op.x],
        ip = [Tp.y, Tp.y + zp.y, Tp.y + Op.y, Tp.y + zp.y + Op.y],
        Up = Math.max(0, Math.floor(Math.min(...Cp))),
        rp = Math.min(gp - 1, Math.ceil(Math.max(...Cp))),
        dp = Math.max(0, Math.floor(Math.min(...ip))),
        Vp = Math.min(gp - 1, Math.ceil(Math.max(...ip)));
      for (let vp = dp; vp <= Vp; vp++)
        for (let Zp = Up; Zp <= rp; Zp++) {
          const Cp = Zp + .5 - Tp.x,
            ip = vp + .5 - Tp.y,
            Up = (Cp * Op.y - ip * Op.x) / qp,
            rp = (zp.x * ip - zp.y * Cp) / qp;
          if (Up < -Dp || Up > 1 + Dp || rp < -Dp || rp > 1 + Dp) continue;
          const dp = vp * gp + Zp;
          op[dp] = 1;
          const Vp = Bp + Math.min(Math.max(Up, 0), 1) * (lp - Bp),
            Sp = Ip + Math.min(Math.max(rp, 0), 1) * (bp - Ip),
            Rp = Math.min(ap.width - 1, Math.floor(Vp * ap.width)),
            Fp = 4 * (Math.min(ap.height - 1, Math.floor(Sp * ap.height)) * ap.width + Rp),
            Ap = ap.pixels[Fp + 3] / 255;
          if (0 === Ap) continue;
          const yp = 4 * dp,
            sp = pp[yp + 3] / 255 * (1 - Ap),
            Jp = Ap + sp;
          for (let op = 0; op < 3; op++) pp[yp + op] = (ap.pixels[Fp + op] * jp * Ap + pp[yp + op] * sp) / Jp;
          pp[yp + 3] = 255 * Jp
        }
    }
    var Bp = gp(43249),
      Ip = gp(37772);
    const lp = new Map,
      bp = new Map,
      jp = new Map,
      qp = new Map;

    function Cp() {
      lp.clear(), bp.clear(), jp.clear(), qp.clear()
    }

    function ip(pp, op, gp) {
      return `${op}|${gp}|${pp}`
    }

    function Up(pp, op, gp) {
      let Zp = pp.get(op);
      return void 0 === Zp && (Zp = gp().catch((gp => {
        throw pp.delete(op), gp
      })), pp.set(op, Zp)), Zp
    }

    function rp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return bp.get(ip(pp, op, gp))
    }

    function dp(pp, op, gp, Zp) {
      const Tp = ip(pp, op, gp);
      return Up(lp, Tp, (async () => {
        const zp = await vp(Zp(pp), op, gp);
        return bp.set(Tp, zp), zp
      }))
    }

    function Vp(pp, op, gp, Zp) {
      return Up(jp, ip(pp, op, gp), (async () => {
        const Tp = Zp(pp),
          zp = await (0, Bp.d)(Tp, op, gp);
        if (null !== zp) return zp;
        const Op = await vp(Tp, op, gp);
        return (0, Ip.n)("encodeMs", (() => Op.toDataURL()))
      }))
    }
    async function vp(pp, op, gp) {
      let {
        top: Dp,
        left: Bp,
        right: lp,
        itemType: bp
      } = pp;
      const [jp, qp, Cp] = await Promise.all([Sp(Dp), Sp(Bp), Sp(lp)]);
      return (0, Ip.l)(!1), (0, Ip.n)("rasterMs", (() => {
        const pp = function(pp, op, gp, Tp) {
            const zp = (0, Zp.j)(gp, Tp),
              Op = zp * Zp.d.across,
              Dp = zp * Zp.d.down,
              Bp = zp * Zp.d.up,
              Ip = Math.max(...op.boxes.map((pp => pp[4]))),
              lp = gp / 2,
              bp = Dp + (gp - Dp - Dp - Ip * Bp) / 2,
              jp = (pp, op, gp) => ({
                x: lp + (pp - gp) * Op,
                y: bp - Dp + (pp + gp) * Dp + (Ip - op) * Bp
              }),
              qp = (pp, gp, Zp, Tp, zp, Op) => ({
                origin: pp,
                across: {
                  x: gp.x - pp.x,
                  y: gp.y - pp.y
                },
                down: {
                  x: Zp.x - pp.x,
                  y: Zp.y - pp.y
                },
                texture: Tp,
                rect: op.cropFaces ? zp : [0, 0, 1, 1],
                shade: Op
              }),
              Cp = new Uint8ClampedArray(gp * gp * 4),
              ip = new Uint8Array(gp * gp),
              Up = Zp.g;
            for (const [Zp, rp, dp, Vp, vp, Sp] of op.boxes) {
              const op = qp(jp(Vp, vp, Sp), jp(Vp, vp, dp), jp(Vp, rp, Sp), pp.right, [1 - Sp, 1 - vp, 1 - dp, 1 - rp], Up.right),
                Tp = qp(jp(Zp, vp, Sp), jp(Vp, vp, Sp), jp(Zp, rp, Sp), pp.left, [Zp, 1 - vp, Vp, 1 - rp], Up.left),
                zp = qp(jp(Zp, vp, dp), jp(Vp, vp, dp), jp(Zp, vp, Sp), pp.top, [Zp, dp, Vp, Sp], Up.top);
              for (const pp of [op, Tp, zp]) ap(Cp, ip, gp, pp)
            }
            return (0, Zp.l)(Cp, gp, Tp, (pp => 1 === ip[pp])), Cp
          }({
            top: jp,
            left: qp,
            right: Cp
          }, function(pp) {
            return "SlabBlock" === pp ? zp : "StairsBlock" === pp ? Op : Tp
          }(bp), op, gp),
          Dp = document.createElement("canvas");
        Dp.width = op, Dp.height = op;
        const Bp = Dp.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Bp) throw new Error("Failed to get 2D context");
        return Bp.putImageData(new ImageData(pp, op, op), 0, 0), Dp
      }))
    }

    function Sp(pp) {
      return Up(qp, pp, (async () => {
        const op = await (0, Bp.k)(pp);
        return (0, Ip.n)("textureMs", (() => {
          const pp = document.createElement("canvas");
          pp.width = op.width, pp.height = op.height;
          const gp = pp.getContext("2d", {
            willReadFrequently: !0
          });
          if (!gp) throw new Error("Failed to get 2D context");
          return gp.drawImage(op, 0, 0), {
            width: op.width,
            height: op.height,
            pixels: gp.getImageData(0, 0, op.width, op.height).data
          }
        }))
      }))
    }
  },
  54998: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => ap,
      j: () => Op,
      l: () => bp,
      p: () => Bp
    });
    const Zp = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Tp = .6,
      zp = {
        width: 2 * Zp.across,
        height: 2 * Zp.down + Zp.up
      };

    function Op(pp, op) {
      const gp = op > 0 ? op + 1 : 0,
        Op = pp * Tp - op / Zp.across;
      return Math.max(0, Math.min(Op, (pp - 2 * gp) / zp.height))
    }
    const Dp = [15, 15, 15],
      ap = {
        top: 1,
        left: .85,
        right: .7
      };

    function Bp(pp, op, gp, Zp) {
      const {
        vertices: Tp,
        uvs: Dp,
        indices: ap,
        shades: Bp
      } = pp, Ip = function(pp, op) {
        const gp = Op(pp, op),
          Zp = zp.width * gp,
          Tp = zp.height * gp;
        return {
          left: (pp - Zp) / 2,
          top: (pp - Tp) / 2,
          width: Zp,
          height: Tp
        }
      }(gp, Zp), lp = new Float32Array(Tp.length);
      for (let zp = 0; zp < Tp.length; zp += 3) lp[zp] = Ip.left + Tp[zp] * Ip.width, lp[zp + 1] = Ip.top + Tp[zp + 1] * Ip.height, lp[zp + 2] = Tp[zp + 2];
      const jp = new Float32Array(gp * gp).fill(-1 / 0),
        qp = new Uint8ClampedArray(gp * gp * 4),
        Cp = 255 * pp.alphaCutoff;
      for (let zp = 0; zp < ap.length; zp += 3) {
        const [pp, Zp, Tp] = [ap[zp], ap[zp + 1], ap[zp + 2]], [Op, Ip, bp] = [3 * pp, 3 * Zp, 3 * Tp], [ip, Up, rp, dp, Vp, vp] = [lp[Op], lp[Op + 1], lp[Ip], lp[Ip + 1], lp[bp], lp[bp + 1]], Sp = (rp - ip) * (vp - Up) - (Vp - ip) * (dp - Up);
        if (Math.abs(Sp) < 1e-9) continue;
        const Rp = Bp[zp / 3],
          [Fp, Ap, yp, sp, Jp, Lp] = [Dp[2 * pp], Dp[2 * pp + 1], Dp[2 * Zp], Dp[2 * Zp + 1], Dp[2 * Tp], Dp[2 * Tp + 1]],
          kp = Math.max(0, Math.floor(Math.min(ip, rp, Vp))),
          Mp = Math.min(gp - 1, Math.ceil(Math.max(ip, rp, Vp))),
          np = Math.max(0, Math.floor(Math.min(Up, dp, vp))),
          Xp = Math.min(gp - 1, Math.ceil(Math.max(Up, dp, vp)));
        for (let zp = np; zp <= Xp; zp++)
          for (let pp = kp; pp <= Mp; pp++) {
            const [Zp, Tp] = [pp + .5, zp + .5], Dp = ((Zp - ip) * (vp - Up) - (Vp - ip) * (Tp - Up)) / Sp, ap = ((rp - ip) * (Tp - Up) - (Zp - ip) * (dp - Up)) / Sp, Bp = 1 - Dp - ap;
            if (Bp < 0 || Dp < 0 || ap < 0) continue;
            const kp = Bp * lp[Op + 2] + Dp * lp[Ip + 2] + ap * lp[bp + 2],
              Mp = zp * gp + pp;
            if (kp <= jp[Mp]) continue;
            const np = Math.max(0, Math.min(op.width - 1, Math.floor((Bp * Fp + Dp * yp + ap * Jp) * op.width))),
              Xp = 4 * (Math.max(0, Math.min(op.height - 1, Math.floor((Bp * Ap + Dp * sp + ap * Lp) * op.height))) * op.width + np);
            op.pixels[Xp + 3] < Cp || (jp[Mp] = kp, qp[4 * Mp] = op.pixels[Xp] * Rp, qp[4 * Mp + 1] = op.pixels[Xp + 1] * Rp, qp[4 * Mp + 2] = op.pixels[Xp + 2] * Rp, qp[4 * Mp + 3] = 255)
          }
      }
      return bp(qp, gp, Zp), qp
    }
    let Ip = NaN,
      lp = new Int32Array(0);

    function bp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op => 0 !== pp[4 * op + 3];
      const Tp = new Uint8Array(op * op);
      for (let Dp = 0; Dp < op * op; Dp++) Tp[Dp] = Zp(Dp) ? 1 : 0;
      const zp = (pp, gp) => pp >= 0 && gp >= 0 && pp < op && gp < op && 0 === Tp[gp * op + pp],
        Op = new Float32Array(op * op).fill(1 / 0),
        ap = function(pp) {
          if (pp !== Ip) {
            const op = Math.ceil(pp + 1),
              gp = [];
            for (let Zp = -op; Zp <= op; Zp++)
              for (let Tp = -op; Tp <= op; Tp++) {
                const op = Tp * Tp + Zp * Zp;
                op > 0 && op < (pp + 1) ** 2 && gp.push(Tp, Zp, op)
              }
            Ip = pp, lp = Int32Array.from(gp)
          }
          return lp
        }(gp);
      for (let Dp = 0; Dp < op; Dp++)
        for (let pp = 0; pp < op; pp++) {
          if (1 === Tp[Dp * op + pp] && (zp(pp - 1, Dp) || zp(pp + 1, Dp) || zp(pp, Dp - 1) || zp(pp, Dp + 1)))
            for (let gp = 0; gp < ap.length; gp += 3) {
              const Zp = pp + ap[gp],
                Tp = Dp + ap[gp + 1];
              if (Zp >= 0 && Tp >= 0 && Zp < op && Tp < op) {
                const pp = Tp * op + Zp;
                Op[pp] = Math.min(Op[pp], ap[gp + 2])
              }
            }
        }
      for (let Bp = 0; Bp < op * op; Bp++) 1 !== Tp[Bp] && Op[Bp] !== 1 / 0 && (pp.set(Dp, 4 * Bp), pp[4 * Bp + 3] = Math.round(255 * Math.min(1, gp + 1 - Math.sqrt(Op[Bp]))))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);