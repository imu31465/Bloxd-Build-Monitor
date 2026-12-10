export const id = 2;
export const ids = [2];
export const modules = {
  63758: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      drawBlockIcon: () => pr,
      drawBlockIconUrl: () => Kr,
      getDrawnBlockIcon: () => Dr,
      resetBlockIconDrawingForTests: () => Nr
    });
    var mr = or(53628);
    const xr = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Vr = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Zr = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const dr = 1e-6;

    function Rr(rr, Wr, or, mr) {
      let {
        origin: xr,
        across: Vr,
        down: Zr,
        texture: Rr,
        rect: [gr, Xr, nr, Sr],
        shade: Er
      } = mr;
      const Br = Vr.x * Zr.y - Vr.y * Zr.x;
      if (Math.abs(Br) < 1e-9) return;
      const Nr = [xr.x, xr.x + Vr.x, xr.x + Zr.x, xr.x + Vr.x + Zr.x],
        Ur = [xr.y, xr.y + Vr.y, xr.y + Zr.y, xr.y + Vr.y + Zr.y],
        zr = Math.max(0, Math.floor(Math.min(...Nr))),
        Dr = Math.min(or - 1, Math.ceil(Math.max(...Nr))),
        pr = Math.max(0, Math.floor(Math.min(...Ur))),
        Kr = Math.min(or - 1, Math.ceil(Math.max(...Ur)));
      for (let Lr = pr; Lr <= Kr; Lr++)
        for (let mr = zr; mr <= Dr; mr++) {
          const Nr = mr + .5 - xr.x,
            Ur = Lr + .5 - xr.y,
            zr = (Nr * Zr.y - Ur * Zr.x) / Br,
            Dr = (Vr.x * Ur - Vr.y * Nr) / Br;
          if (zr < -dr || zr > 1 + dr || Dr < -dr || Dr > 1 + dr) continue;
          const pr = Lr * or + mr;
          Wr[pr] = 1;
          const Kr = gr + Math.min(Math.max(zr, 0), 1) * (nr - gr),
            lr = Xr + Math.min(Math.max(Dr, 0), 1) * (Sr - Xr),
            Qr = Math.min(Rr.width - 1, Math.floor(Kr * Rr.width)),
            Fr = 4 * (Math.min(Rr.height - 1, Math.floor(lr * Rr.height)) * Rr.width + Qr),
            ar = Rr.pixels[Fr + 3] / 255;
          if (0 === ar) continue;
          const Cr = 4 * pr,
            Ar = rr[Cr + 3] / 255 * (1 - ar),
            fr = ar + Ar;
          for (let Wr = 0; Wr < 3; Wr++) rr[Cr + Wr] = (Rr.pixels[Fr + Wr] * Er * ar + rr[Cr + Wr] * Ar) / fr;
          rr[Cr + 3] = 255 * fr
        }
    }
    var gr = or(42266),
      Xr = or(37190);
    const nr = new Map,
      Sr = new Map,
      Er = new Map,
      Br = new Map;

    function Nr() {
      nr.clear(), Sr.clear(), Er.clear(), Br.clear()
    }

    function Ur(rr, Wr, or) {
      return `${Wr}|${or}|${rr}`
    }

    function zr(rr, Wr, or) {
      let mr = rr.get(Wr);
      return void 0 === mr && (mr = or().catch((or => {
        throw rr.delete(Wr), or
      })), rr.set(Wr, mr)), mr
    }

    function Dr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Sr.get(Ur(rr, Wr, or))
    }

    function pr(rr, Wr, or, mr) {
      const xr = Ur(rr, Wr, or);
      return zr(nr, xr, (async () => {
        const Vr = await Lr(mr(rr), Wr, or);
        return Sr.set(xr, Vr), Vr
      }))
    }

    function Kr(rr, Wr, or, mr) {
      return zr(Er, Ur(rr, Wr, or), (async () => {
        const xr = mr(rr),
          Vr = await (0, gr.d)(xr, Wr, or);
        if (null !== Vr) return Vr;
        const Zr = await Lr(xr, Wr, or);
        return (0, Xr.x)("encodeMs", (() => Zr.toDataURL()))
      }))
    }
    async function Lr(rr, Wr, or) {
      let {
        top: dr,
        left: gr,
        right: nr,
        itemType: Sr
      } = rr;
      const [Er, Br, Nr] = await Promise.all([lr(dr), lr(gr), lr(nr)]);
      return (0, Xr.q)(!1), (0, Xr.x)("rasterMs", (() => {
        const rr = function(rr, Wr, or, xr) {
            const Vr = (0, mr.i)(or, xr),
              Zr = Vr * mr.c.across,
              dr = Vr * mr.c.down,
              gr = Vr * mr.c.up,
              Xr = Math.max(...Wr.boxes.map((rr => rr[4]))),
              nr = or / 2,
              Sr = dr + (or - dr - dr - Xr * gr) / 2,
              Er = (rr, Wr, or) => ({
                x: nr + (rr - or) * Zr,
                y: Sr - dr + (rr + or) * dr + (Xr - Wr) * gr
              }),
              Br = (rr, or, mr, xr, Vr, Zr) => ({
                origin: rr,
                across: {
                  x: or.x - rr.x,
                  y: or.y - rr.y
                },
                down: {
                  x: mr.x - rr.x,
                  y: mr.y - rr.y
                },
                texture: xr,
                rect: Wr.cropFaces ? Vr : [0, 0, 1, 1],
                shade: Zr
              }),
              Nr = new Uint8ClampedArray(or * or * 4),
              Ur = new Uint8Array(or * or),
              zr = mr.e;
            for (const [mr, Dr, pr, Kr, Lr, lr] of Wr.boxes) {
              const Wr = Br(Er(Kr, Lr, lr), Er(Kr, Lr, pr), Er(Kr, Dr, lr), rr.right, [1 - lr, 1 - Lr, 1 - pr, 1 - Dr], zr.right),
                xr = Br(Er(mr, Lr, lr), Er(Kr, Lr, lr), Er(mr, Dr, lr), rr.left, [mr, 1 - Lr, Kr, 1 - Dr], zr.left),
                Vr = Br(Er(mr, Lr, pr), Er(Kr, Lr, pr), Er(mr, Lr, lr), rr.top, [mr, pr, Kr, lr], zr.top);
              for (const rr of [Wr, xr, Vr]) Rr(Nr, Ur, or, rr)
            }
            return (0, mr.k)(Nr, or, xr, (rr => 1 === Ur[rr])), Nr
          }({
            top: Er,
            left: Br,
            right: Nr
          }, function(rr) {
            return "SlabBlock" === rr ? Vr : "StairsBlock" === rr ? Zr : xr
          }(Sr), Wr, or),
          dr = document.createElement("canvas");
        dr.width = Wr, dr.height = Wr;
        const gr = dr.getContext("2d", {
          willReadFrequently: !0
        });
        if (!gr) throw new Error("Failed to get 2D context");
        return gr.putImageData(new ImageData(rr, Wr, Wr), 0, 0), dr
      }))
    }

    function lr(rr) {
      return zr(Br, rr, (async () => {
        const Wr = await (0, gr.n)(rr);
        return (0, Xr.x)("textureMs", (() => {
          const rr = document.createElement("canvas");
          rr.width = Wr.width, rr.height = Wr.height;
          const or = rr.getContext("2d", {
            willReadFrequently: !0
          });
          if (!or) throw new Error("Failed to get 2D context");
          return or.drawImage(Wr, 0, 0), {
            width: Wr.width,
            height: Wr.height,
            pixels: or.getImageData(0, 0, Wr.width, Wr.height).data
          }
        }))
      }))
    }
  },
  53628: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      e: () => Rr,
      i: () => Zr,
      k: () => Sr,
      n: () => gr
    });
    const mr = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      xr = .6,
      Vr = {
        width: 2 * mr.across,
        height: 2 * mr.down + mr.up
      };

    function Zr(rr, Wr) {
      const or = Wr > 0 ? Wr + 1 : 0,
        Zr = rr * xr - Wr / mr.across;
      return Math.max(0, Math.min(Zr, (rr - 2 * or) / Vr.height))
    }
    const dr = [15, 15, 15],
      Rr = {
        top: 1,
        left: .85,
        right: .7
      };

    function gr(rr, Wr, or, mr) {
      const {
        vertices: xr,
        uvs: dr,
        indices: Rr,
        shades: gr
      } = rr, Xr = function(rr, Wr) {
        const or = Zr(rr, Wr),
          mr = Vr.width * or,
          xr = Vr.height * or;
        return {
          left: (rr - mr) / 2,
          top: (rr - xr) / 2,
          width: mr,
          height: xr
        }
      }(or, mr), nr = new Float32Array(xr.length);
      for (let Vr = 0; Vr < xr.length; Vr += 3) nr[Vr] = Xr.left + xr[Vr] * Xr.width, nr[Vr + 1] = Xr.top + xr[Vr + 1] * Xr.height, nr[Vr + 2] = xr[Vr + 2];
      const Er = new Float32Array(or * or).fill(-1 / 0),
        Br = new Uint8ClampedArray(or * or * 4),
        Nr = 255 * rr.alphaCutoff;
      for (let Vr = 0; Vr < Rr.length; Vr += 3) {
        const [rr, mr, xr] = [Rr[Vr], Rr[Vr + 1], Rr[Vr + 2]], [Zr, Xr, Sr] = [3 * rr, 3 * mr, 3 * xr], [Ur, zr, Dr, pr, Kr, Lr] = [nr[Zr], nr[Zr + 1], nr[Xr], nr[Xr + 1], nr[Sr], nr[Sr + 1]], lr = (Dr - Ur) * (Lr - zr) - (Kr - Ur) * (pr - zr);
        if (Math.abs(lr) < 1e-9) continue;
        const Qr = gr[Vr / 3],
          [Fr, ar, Cr, Ar, fr, wr] = [dr[2 * rr], dr[2 * rr + 1], dr[2 * mr], dr[2 * mr + 1], dr[2 * xr], dr[2 * xr + 1]],
          Or = Math.max(0, Math.floor(Math.min(Ur, Dr, Kr))),
          kr = Math.min(or - 1, Math.ceil(Math.max(Ur, Dr, Kr))),
          hr = Math.max(0, Math.floor(Math.min(zr, pr, Lr))),
          cr = Math.min(or - 1, Math.ceil(Math.max(zr, pr, Lr)));
        for (let Vr = hr; Vr <= cr; Vr++)
          for (let rr = Or; rr <= kr; rr++) {
            const [mr, xr] = [rr + .5, Vr + .5], dr = ((mr - Ur) * (Lr - zr) - (Kr - Ur) * (xr - zr)) / lr, Rr = ((Dr - Ur) * (xr - zr) - (mr - Ur) * (pr - zr)) / lr, gr = 1 - dr - Rr;
            if (gr < 0 || dr < 0 || Rr < 0) continue;
            const Or = gr * nr[Zr + 2] + dr * nr[Xr + 2] + Rr * nr[Sr + 2],
              kr = Vr * or + rr;
            if (Or <= Er[kr]) continue;
            const hr = Math.max(0, Math.min(Wr.width - 1, Math.floor((gr * Fr + dr * Cr + Rr * fr) * Wr.width))),
              cr = 4 * (Math.max(0, Math.min(Wr.height - 1, Math.floor((gr * ar + dr * Ar + Rr * wr) * Wr.height))) * Wr.width + hr);
            Wr.pixels[cr + 3] < Nr || (Er[kr] = Or, Br[4 * kr] = Wr.pixels[cr] * Qr, Br[4 * kr + 1] = Wr.pixels[cr + 1] * Qr, Br[4 * kr + 2] = Wr.pixels[cr + 2] * Qr, Br[4 * kr + 3] = 255)
          }
      }
      return Sr(Br, or, mr), Br
    }
    let Xr = NaN,
      nr = new Int32Array(0);

    function Sr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wr => 0 !== rr[4 * Wr + 3];
      const xr = new Uint8Array(Wr * Wr);
      for (let dr = 0; dr < Wr * Wr; dr++) xr[dr] = mr(dr) ? 1 : 0;
      const Vr = (rr, or) => rr >= 0 && or >= 0 && rr < Wr && or < Wr && 0 === xr[or * Wr + rr],
        Zr = new Float32Array(Wr * Wr).fill(1 / 0),
        Rr = function(rr) {
          if (rr !== Xr) {
            const Wr = Math.ceil(rr + 1),
              or = [];
            for (let mr = -Wr; mr <= Wr; mr++)
              for (let xr = -Wr; xr <= Wr; xr++) {
                const Wr = xr * xr + mr * mr;
                Wr > 0 && Wr < (rr + 1) ** 2 && or.push(xr, mr, Wr)
              }
            Xr = rr, nr = Int32Array.from(or)
          }
          return nr
        }(or);
      for (let dr = 0; dr < Wr; dr++)
        for (let rr = 0; rr < Wr; rr++) {
          if (1 === xr[dr * Wr + rr] && (Vr(rr - 1, dr) || Vr(rr + 1, dr) || Vr(rr, dr - 1) || Vr(rr, dr + 1)))
            for (let or = 0; or < Rr.length; or += 3) {
              const mr = rr + Rr[or],
                xr = dr + Rr[or + 1];
              if (mr >= 0 && xr >= 0 && mr < Wr && xr < Wr) {
                const rr = xr * Wr + mr;
                Zr[rr] = Math.min(Zr[rr], Rr[or + 2])
              }
            }
        }
      for (let gr = 0; gr < Wr * Wr; gr++) 1 !== xr[gr] && Zr[gr] !== 1 / 0 && (rr.set(dr, 4 * gr), rr[4 * gr + 3] = Math.round(255 * Math.min(1, or + 1 - Math.sqrt(Zr[gr]))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);