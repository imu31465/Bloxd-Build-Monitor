(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var pp = __webpack_require__.u,
        op = __webpack_require__.e,
        gp = {},
        Zp = {};
      __webpack_require__.u = function(op) {
        return pp(op) + (gp.hasOwnProperty(op) ? "?" + gp[op] : "")
      }, __webpack_require__.e = function(Tp) {
        return op(Tp).catch((function(op) {
          var zp = Zp.hasOwnProperty(Tp) ? Zp[Tp] : 4;
          if (zp < 1) {
            var Op = pp(Tp);
            if (op.message = "Loading chunk " + Tp + " failed after 4 retries.\n(" + Op + ")", op.request = Op, gp[Tp] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Zp[Tp]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === op.code) {
              var Dp = __webpack_require__.miniCssF(Tp);
              op.message = op.message.replace("Loading chunk", "Loading CSS chunk").replace(Op, Dp), op.request = Dp, "function" === typeof reportError ? reportError(op) : console.error(op);
              var ap = [];
              return __webpack_require__.f.j(Tp, ap), Promise.all(ap)
            }
            throw op
          }
          return new Promise((function(pp) {
            var op = 4 - zp + 1;
            setTimeout((function() {
              var op = "cache-bust=" + Date.now();
              gp[Tp] = op, Zp[Tp] = zp - 1, pp(__webpack_require__.e(Tp))
            }), function(pp) {
              return 500 * Math.pow(2, pp)
            }(op))
          }))
        }))
      }
    }
  })();
  const pp = Math.SQRT1_2,
    op = Math.SQRT1_2 / 2,
    gp = Math.sqrt(3) / 2,
    Zp = 2 * pp,
    Tp = 2 * op + gp;

  function zp(op, gp) {
    const Zp = gp > 0 ? gp + 1 : 0,
      zp = .6 * op - gp / pp;
    return Math.max(0, Math.min(zp, (op - 2 * Zp) / Tp))
  }
  const Op = [15, 15, 15],
    Dp = {
      top: 1,
      left: .85,
      right: .7
    };

  function ap(pp, op, gp, Op) {
    const {
      vertices: Dp,
      uvs: ap,
      indices: Bp,
      shades: Ip
    } = pp, bp = function(pp, op) {
      const gp = zp(pp, op),
        Op = Zp * gp,
        Dp = Tp * gp;
      return {
        left: (pp - Op) / 2,
        top: (pp - Dp) / 2,
        width: Op,
        height: Dp
      }
    }(gp, Op), jp = new Float32Array(Dp.length);
    for (let Zp = 0; Zp < Dp.length; Zp += 3) jp[Zp] = bp.left + Dp[Zp] * bp.width, jp[Zp + 1] = bp.top + Dp[Zp + 1] * bp.height, jp[Zp + 2] = Dp[Zp + 2];
    const qp = new Float32Array(gp * gp).fill(-1 / 0),
      Cp = new Uint8ClampedArray(gp * gp * 4),
      ip = 255 * pp.alphaCutoff;
    for (let Zp = 0; Zp < Bp.length; Zp += 3) {
      const [pp, Tp, zp] = [Bp[Zp], Bp[Zp + 1], Bp[Zp + 2]], [Op, Dp, lp] = [3 * pp, 3 * Tp, 3 * zp], [bp, Up, rp, dp, Vp, vp] = [jp[Op], jp[Op + 1], jp[Dp], jp[Dp + 1], jp[lp], jp[lp + 1]], Sp = (rp - bp) * (vp - Up) - (Vp - bp) * (dp - Up);
      if (Math.abs(Sp) < 1e-9) continue;
      const Rp = Ip[Zp / 3],
        [Fp, Ap, yp, sp, Jp, Lp] = [ap[2 * pp], ap[2 * pp + 1], ap[2 * Tp], ap[2 * Tp + 1], ap[2 * zp], ap[2 * zp + 1]],
        kp = Math.max(0, Math.floor(Math.min(bp, rp, Vp))),
        Mp = Math.min(gp - 1, Math.ceil(Math.max(bp, rp, Vp))),
        np = Math.max(0, Math.floor(Math.min(Up, dp, vp))),
        Xp = Math.min(gp - 1, Math.ceil(Math.max(Up, dp, vp)));
      for (let Zp = np; Zp <= Xp; Zp++)
        for (let pp = kp; pp <= Mp; pp++) {
          const [Tp, zp] = [pp + .5, Zp + .5], ap = ((Tp - bp) * (vp - Up) - (Vp - bp) * (zp - Up)) / Sp, Bp = ((rp - bp) * (zp - Up) - (Tp - bp) * (dp - Up)) / Sp, Ip = 1 - ap - Bp;
          if (Ip < 0 || ap < 0 || Bp < 0) continue;
          const kp = Ip * jp[Op + 2] + ap * jp[Dp + 2] + Bp * jp[lp + 2],
            Mp = Zp * gp + pp;
          if (kp <= qp[Mp]) continue;
          const np = Math.max(0, Math.min(op.width - 1, Math.floor((Ip * Fp + ap * yp + Bp * Jp) * op.width))),
            Xp = 4 * (Math.max(0, Math.min(op.height - 1, Math.floor((Ip * Ap + ap * sp + Bp * Lp) * op.height))) * op.width + np);
          op.pixels[Xp + 3] < ip || (qp[Mp] = kp, Cp[4 * Mp] = op.pixels[Xp] * Rp, Cp[4 * Mp + 1] = op.pixels[Xp + 1] * Rp, Cp[4 * Mp + 2] = op.pixels[Xp + 2] * Rp, Cp[4 * Mp + 3] = 255)
        }
    }
    return lp(Cp, gp, Op), Cp
  }
  let Bp = NaN,
    Ip = new Int32Array(0);

  function lp(pp, op, gp) {
    let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op => 0 !== pp[4 * op + 3];
    const Tp = new Uint8Array(op * op);
    for (let Op = 0; Op < op * op; Op++) Tp[Op] = Zp(Op) ? 1 : 0;
    const zp = (pp, gp) => pp >= 0 && gp >= 0 && pp < op && gp < op && 0 === Tp[gp * op + pp],
      Dp = new Float32Array(op * op).fill(1 / 0),
      ap = function(pp) {
        if (pp !== Bp) {
          const op = Math.ceil(pp + 1),
            gp = [];
          for (let Zp = -op; Zp <= op; Zp++)
            for (let Tp = -op; Tp <= op; Tp++) {
              const op = Tp * Tp + Zp * Zp;
              op > 0 && op < (pp + 1) ** 2 && gp.push(Tp, Zp, op)
            }
          Bp = pp, Ip = Int32Array.from(gp)
        }
        return Ip
      }(gp);
    for (let Op = 0; Op < op; Op++)
      for (let pp = 0; pp < op; pp++) {
        if (1 === Tp[Op * op + pp] && (zp(pp - 1, Op) || zp(pp + 1, Op) || zp(pp, Op - 1) || zp(pp, Op + 1)))
          for (let gp = 0; gp < ap.length; gp += 3) {
            const Zp = pp + ap[gp],
              Tp = Op + ap[gp + 1];
            if (Zp >= 0 && Tp >= 0 && Zp < op && Tp < op) {
              const pp = Tp * op + Zp;
              Dp[pp] = Math.min(Dp[pp], ap[gp + 2])
            }
          }
      }
    for (let Bp = 0; Bp < op * op; Bp++) 1 !== Tp[Bp] && Dp[Bp] !== 1 / 0 && (pp.set(Op, 4 * Bp), pp[4 * Bp + 3] = Math.round(255 * Math.min(1, gp + 1 - Math.sqrt(Dp[Bp]))))
  }
  const bp = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    jp = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    qp = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Cp = 1e-6;

  function ip(pp, op, gp, Zp) {
    let {
      origin: Tp,
      across: zp,
      down: Op,
      texture: Dp,
      rect: [ap, Bp, Ip, lp],
      shade: bp
    } = Zp;
    const jp = zp.x * Op.y - zp.y * Op.x;
    if (Math.abs(jp) < 1e-9) return;
    const qp = [Tp.x, Tp.x + zp.x, Tp.x + Op.x, Tp.x + zp.x + Op.x],
      ip = [Tp.y, Tp.y + zp.y, Tp.y + Op.y, Tp.y + zp.y + Op.y],
      Up = Math.max(0, Math.floor(Math.min(...qp))),
      rp = Math.min(gp - 1, Math.ceil(Math.max(...qp))),
      dp = Math.max(0, Math.floor(Math.min(...ip))),
      Vp = Math.min(gp - 1, Math.ceil(Math.max(...ip)));
    for (let vp = dp; vp <= Vp; vp++)
      for (let Zp = Up; Zp <= rp; Zp++) {
        const qp = Zp + .5 - Tp.x,
          ip = vp + .5 - Tp.y,
          Up = (qp * Op.y - ip * Op.x) / jp,
          rp = (zp.x * ip - zp.y * qp) / jp;
        if (Up < -Cp || Up > 1 + Cp || rp < -Cp || rp > 1 + Cp) continue;
        const dp = vp * gp + Zp;
        op[dp] = 1;
        const Vp = ap + Math.min(Math.max(Up, 0), 1) * (Ip - ap),
          Sp = Bp + Math.min(Math.max(rp, 0), 1) * (lp - Bp),
          Rp = Math.min(Dp.width - 1, Math.floor(Vp * Dp.width)),
          Fp = 4 * (Math.min(Dp.height - 1, Math.floor(Sp * Dp.height)) * Dp.width + Rp),
          Ap = Dp.pixels[Fp + 3] / 255;
        if (0 === Ap) continue;
        const yp = 4 * dp,
          sp = pp[yp + 3] / 255 * (1 - Ap),
          Jp = Ap + sp;
        for (let op = 0; op < 3; op++) pp[yp + op] = (Dp.pixels[Fp + op] * bp * Ap + pp[yp + op] * sp) / Jp;
        pp[yp + 3] = 255 * Jp
      }
  }

  function Up(pp, op, gp) {
    const Zp = pp.get(op);
    if (void 0 === Zp) throw new Error(`no ${gp} was sent for ${op.slice(0,100)}`);
    return Zp
  }
  const rp = {
      pixelsOf(pp) {
        const op = new OffscreenCanvas(pp.width, pp.height),
          gp = op.getContext("2d");
        if (!gp) throw new Error("no 2D context");
        return gp.drawImage(pp, 0, 0), pp.close(), {
          width: op.width,
          height: op.height,
          pixels: gp.getImageData(0, 0, op.width, op.height).data
        }
      },
      async encode(pp, op) {
        const gp = new OffscreenCanvas(op, op),
          Zp = gp.getContext("2d");
        if (!Zp) throw new Error("no 2D context");
        Zp.putImageData(new ImageData(pp, op, op), 0, 0);
        const Tp = await gp.convertToBlob();
        return new Promise(((pp, op) => {
          const gp = new FileReader;
          gp.onload = () => {
            pp(gp.result)
          }, gp.onerror = () => {
            var pp;
            op(null !== (pp = gp.error) && void 0 !== pp ? pp : new Error("the icon did not encode"))
          }, gp.readAsDataURL(Tp)
        }))
      }
    },
    dp = globalThis.WorkerGlobalScope;
  void 0 !== dp && globalThis instanceof dp && function(Zp, Tp) {
    const Op = new Map,
      Bp = new Map,
      Ip = (pp, op, gp) => {
        (async () => {
          try {
            Zp.postMessage({
              type: "drawn",
              id: pp,
              url: await Tp.encode(gp(), op)
            })
          } catch (zp) {
            Zp.postMessage({
              type: "failed",
              message: String(zp)
            })
          }
        })()
      };
    Zp.onmessage = Zp => {
      let {
        data: Cp
      } = Zp;
      if ("texture" === Cp.type) Op.set(Cp.url, Tp.pixelsOf(Cp.bitmap));
      else if ("model" === Cp.type) Bp.set(Cp.name, {
        geometry: Cp.geometry,
        texture: Tp.pixelsOf(Cp.bitmap)
      });
      else if ("draw" === Cp.type) {
        const {
          id: Zp,
          top: Tp,
          left: ap,
          right: Bp,
          itemType: rp,
          size: dp,
          outlineWidth: Vp
        } = Cp;
        Ip(Zp, dp, (() => function(Zp, Tp, Op, ap) {
          const Bp = zp(Op, ap),
            Ip = Bp * pp,
            bp = Bp * op,
            jp = Bp * gp,
            qp = Math.max(...Tp.boxes.map((pp => pp[4]))),
            Cp = Op / 2,
            Up = bp + (Op - bp - bp - qp * jp) / 2,
            rp = (pp, op, gp) => ({
              x: Cp + (pp - gp) * Ip,
              y: Up - bp + (pp + gp) * bp + (qp - op) * jp
            }),
            dp = (pp, op, gp, Zp, zp, Op) => ({
              origin: pp,
              across: {
                x: op.x - pp.x,
                y: op.y - pp.y
              },
              down: {
                x: gp.x - pp.x,
                y: gp.y - pp.y
              },
              texture: Zp,
              rect: Tp.cropFaces ? zp : [0, 0, 1, 1],
              shade: Op
            }),
            Vp = new Uint8ClampedArray(Op * Op * 4),
            vp = new Uint8Array(Op * Op),
            Sp = Dp;
          for (const [pp, op, gp, zp, Dp, lp] of Tp.boxes) {
            const Tp = dp(rp(zp, Dp, lp), rp(zp, Dp, gp), rp(zp, op, lp), Zp.right, [1 - lp, 1 - Dp, 1 - gp, 1 - op], Sp.right),
              ap = dp(rp(pp, Dp, lp), rp(zp, Dp, lp), rp(pp, op, lp), Zp.left, [pp, 1 - Dp, zp, 1 - op], Sp.left),
              Bp = dp(rp(pp, Dp, gp), rp(zp, Dp, gp), rp(pp, Dp, lp), Zp.top, [pp, gp, zp, lp], Sp.top);
            for (const pp of [Tp, ap, Bp]) ip(Vp, vp, Op, pp)
          }
          return lp(Vp, Op, ap, (pp => 1 === vp[pp])), Vp
        }({
          top: Up(Op, Tp, "texture"),
          left: Up(Op, ap, "texture"),
          right: Up(Op, Bp, "texture")
        }, function(pp) {
          return "SlabBlock" === pp ? jp : "StairsBlock" === pp ? qp : bp
        }(rp), dp, Vp)))
      } else {
        const {
          id: pp,
          name: op,
          size: gp,
          outlineWidth: Zp
        } = Cp;
        Ip(pp, gp, (() => {
          const {
            geometry: pp,
            texture: Tp
          } = Up(Bp, op, "model");
          return ap(pp, Tp, gp, Zp)
        }))
      }
    }, Zp.postMessage({
      type: "started"
    })
  }(globalThis, rp)
})();