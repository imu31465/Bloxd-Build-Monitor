export const id = 2;
export const ids = [2];
export const modules = {
  66021: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      drawBlockIcon: () => Ik,
      drawBlockIconUrl: () => dk,
      getDrawnBlockIcon: () => Bk,
      resetBlockIconDrawingForTests: () => Lk
    });
    var rk = jk(55709);
    const Yk = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Qk = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      wk = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Tk = 1e-6;

    function ck(kk, Rk, jk, rk) {
      let {
        origin: Yk,
        across: Qk,
        down: wk,
        texture: ck,
        rect: [yk, Uk, Ak, Ck],
        shade: Ek
      } = rk;
      const Gk = Qk.x * wk.y - Qk.y * wk.x;
      if (Math.abs(Gk) < 1e-9) return;
      const Lk = [Yk.x, Yk.x + Qk.x, Yk.x + wk.x, Yk.x + Qk.x + wk.x],
        Dk = [Yk.y, Yk.y + Qk.y, Yk.y + wk.y, Yk.y + Qk.y + wk.y],
        bk = Math.max(0, Math.floor(Math.min(...Lk))),
        Bk = Math.min(jk - 1, Math.ceil(Math.max(...Lk))),
        Ik = Math.max(0, Math.floor(Math.min(...Dk))),
        dk = Math.min(jk - 1, Math.ceil(Math.max(...Dk)));
      for (let lk = Ik; lk <= dk; lk++)
        for (let rk = bk; rk <= Bk; rk++) {
          const Lk = rk + .5 - Yk.x,
            Dk = lk + .5 - Yk.y,
            bk = (Lk * wk.y - Dk * wk.x) / Gk,
            Bk = (Qk.x * Dk - Qk.y * Lk) / Gk;
          if (bk < -Tk || bk > 1 + Tk || Bk < -Tk || Bk > 1 + Tk) continue;
          const Ik = lk * jk + rk;
          Rk[Ik] = 1;
          const dk = yk + Math.min(Math.max(bk, 0), 1) * (Ak - yk),
            Sk = Uk + Math.min(Math.max(Bk, 0), 1) * (Ck - Uk),
            qk = Math.min(ck.width - 1, Math.floor(dk * ck.width)),
            nk = 4 * (Math.min(ck.height - 1, Math.floor(Sk * ck.height)) * ck.width + qk),
            Kk = ck.pixels[nk + 3] / 255;
          if (0 === Kk) continue;
          const ak = 4 * Ik,
            pk = kk[ak + 3] / 255 * (1 - Kk),
            zk = Kk + pk;
          for (let Rk = 0; Rk < 3; Rk++) kk[ak + Rk] = (ck.pixels[nk + Rk] * Ek * Kk + kk[ak + Rk] * pk) / zk;
          kk[ak + 3] = 255 * zk
        }
    }
    var yk = jk(44270),
      Uk = jk(38844);
    const Ak = new Map,
      Ck = new Map,
      Ek = new Map,
      Gk = new Map;

    function Lk() {
      Ak.clear(), Ck.clear(), Ek.clear(), Gk.clear()
    }

    function Dk(kk, Rk, jk) {
      return `${Rk}|${jk}|${kk}`
    }

    function bk(kk, Rk, jk) {
      let rk = kk.get(Rk);
      return void 0 === rk && (rk = jk().catch((jk => {
        throw kk.delete(Rk), jk
      })), kk.set(Rk, rk)), rk
    }

    function Bk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Ck.get(Dk(kk, Rk, jk))
    }

    function Ik(kk, Rk, jk, rk) {
      const Yk = Dk(kk, Rk, jk);
      return bk(Ak, Yk, (async () => {
        const Qk = await lk(rk(kk), Rk, jk);
        return Ck.set(Yk, Qk), Qk
      }))
    }

    function dk(kk, Rk, jk, rk) {
      return bk(Ek, Dk(kk, Rk, jk), (async () => {
        const Yk = rk(kk),
          Qk = await (0, yk.e)(Yk, Rk, jk);
        if (null !== Qk) return Qk;
        const wk = await lk(Yk, Rk, jk);
        return (0, Uk.p)("encodeMs", (() => wk.toDataURL()))
      }))
    }
    async function lk(kk, Rk, jk) {
      let {
        top: Tk,
        left: yk,
        right: Ak,
        itemType: Ck
      } = kk;
      const [Ek, Gk, Lk] = await Promise.all([Sk(Tk), Sk(yk), Sk(Ak)]);
      return (0, Uk.m)(!1), (0, Uk.p)("rasterMs", (() => {
        const kk = function(kk, Rk, jk, Yk) {
            const Qk = (0, rk.e)(jk, Yk),
              wk = Qk * rk.b.across,
              Tk = Qk * rk.b.down,
              yk = Qk * rk.b.up,
              Uk = Math.max(...Rk.boxes.map((kk => kk[4]))),
              Ak = jk / 2,
              Ck = Tk + (jk - Tk - Tk - Uk * yk) / 2,
              Ek = (kk, Rk, jk) => ({
                x: Ak + (kk - jk) * wk,
                y: Ck - Tk + (kk + jk) * Tk + (Uk - Rk) * yk
              }),
              Gk = (kk, jk, rk, Yk, Qk, wk) => ({
                origin: kk,
                across: {
                  x: jk.x - kk.x,
                  y: jk.y - kk.y
                },
                down: {
                  x: rk.x - kk.x,
                  y: rk.y - kk.y
                },
                texture: Yk,
                rect: Rk.cropFaces ? Qk : [0, 0, 1, 1],
                shade: wk
              }),
              Lk = new Uint8ClampedArray(jk * jk * 4),
              Dk = new Uint8Array(jk * jk),
              bk = rk.d;
            for (const [rk, Bk, Ik, dk, lk, Sk] of Rk.boxes) {
              const Rk = Gk(Ek(dk, lk, Sk), Ek(dk, lk, Ik), Ek(dk, Bk, Sk), kk.right, [1 - Sk, 1 - lk, 1 - Ik, 1 - Bk], bk.right),
                Yk = Gk(Ek(rk, lk, Sk), Ek(dk, lk, Sk), Ek(rk, Bk, Sk), kk.left, [rk, 1 - lk, dk, 1 - Bk], bk.left),
                Qk = Gk(Ek(rk, lk, Ik), Ek(dk, lk, Ik), Ek(rk, lk, Sk), kk.top, [rk, Ik, dk, Sk], bk.top);
              for (const kk of [Rk, Yk, Qk]) ck(Lk, Dk, jk, kk)
            }
            return (0, rk.h)(Lk, jk, Yk, (kk => 1 === Dk[kk])), Lk
          }({
            top: Ek,
            left: Gk,
            right: Lk
          }, function(kk) {
            return "SlabBlock" === kk ? Qk : "StairsBlock" === kk ? wk : Yk
          }(Ck), Rk, jk),
          Tk = document.createElement("canvas");
        Tk.width = Rk, Tk.height = Rk;
        const yk = Tk.getContext("2d", {
          willReadFrequently: !0
        });
        if (!yk) throw new Error("Failed to get 2D context");
        return yk.putImageData(new ImageData(kk, Rk, Rk), 0, 0), Tk
      }))
    }

    function Sk(kk) {
      return bk(Gk, kk, (async () => {
        const Rk = await (0, yk.k)(kk);
        return (0, Uk.p)("textureMs", (() => {
          const kk = document.createElement("canvas");
          kk.width = Rk.width, kk.height = Rk.height;
          const jk = kk.getContext("2d", {
            willReadFrequently: !0
          });
          if (!jk) throw new Error("Failed to get 2D context");
          return jk.drawImage(Rk, 0, 0), {
            width: Rk.width,
            height: Rk.height,
            pixels: jk.getImageData(0, 0, Rk.width, Rk.height).data
          }
        }))
      }))
    }
  },
  55709: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => ck,
      e: () => wk,
      h: () => Ck,
      l: () => yk
    });
    const rk = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Yk = .6,
      Qk = {
        width: 2 * rk.across,
        height: 2 * rk.down + rk.up
      };

    function wk(kk, Rk) {
      const jk = Rk > 0 ? Rk + 1 : 0,
        wk = kk * Yk - Rk / rk.across;
      return Math.max(0, Math.min(wk, (kk - 2 * jk) / Qk.height))
    }
    const Tk = [15, 15, 15],
      ck = {
        top: 1,
        left: .85,
        right: .7
      };

    function yk(kk, Rk, jk, rk) {
      const {
        vertices: Yk,
        uvs: Tk,
        indices: ck,
        shades: yk
      } = kk, Uk = function(kk, Rk) {
        const jk = wk(kk, Rk),
          rk = Qk.width * jk,
          Yk = Qk.height * jk;
        return {
          left: (kk - rk) / 2,
          top: (kk - Yk) / 2,
          width: rk,
          height: Yk
        }
      }(jk, rk), Ak = new Float32Array(Yk.length);
      for (let Qk = 0; Qk < Yk.length; Qk += 3) Ak[Qk] = Uk.left + Yk[Qk] * Uk.width, Ak[Qk + 1] = Uk.top + Yk[Qk + 1] * Uk.height, Ak[Qk + 2] = Yk[Qk + 2];
      const Ek = new Float32Array(jk * jk).fill(-1 / 0),
        Gk = new Uint8ClampedArray(jk * jk * 4),
        Lk = 255 * kk.alphaCutoff;
      for (let Qk = 0; Qk < ck.length; Qk += 3) {
        const [kk, rk, Yk] = [ck[Qk], ck[Qk + 1], ck[Qk + 2]], [wk, Uk, Ck] = [3 * kk, 3 * rk, 3 * Yk], [Dk, bk, Bk, Ik, dk, lk] = [Ak[wk], Ak[wk + 1], Ak[Uk], Ak[Uk + 1], Ak[Ck], Ak[Ck + 1]], Sk = (Bk - Dk) * (lk - bk) - (dk - Dk) * (Ik - bk);
        if (Math.abs(Sk) < 1e-9) continue;
        const qk = yk[Qk / 3],
          [nk, Kk, ak, pk, zk, Fk] = [Tk[2 * kk], Tk[2 * kk + 1], Tk[2 * rk], Tk[2 * rk + 1], Tk[2 * Yk], Tk[2 * Yk + 1]],
          Hk = Math.max(0, Math.floor(Math.min(Dk, Bk, dk))),
          Zk = Math.min(jk - 1, Math.ceil(Math.max(Dk, Bk, dk))),
          tk = Math.max(0, Math.floor(Math.min(bk, Ik, lk))),
          Xk = Math.min(jk - 1, Math.ceil(Math.max(bk, Ik, lk)));
        for (let Qk = tk; Qk <= Xk; Qk++)
          for (let kk = Hk; kk <= Zk; kk++) {
            const [rk, Yk] = [kk + .5, Qk + .5], Tk = ((rk - Dk) * (lk - bk) - (dk - Dk) * (Yk - bk)) / Sk, ck = ((Bk - Dk) * (Yk - bk) - (rk - Dk) * (Ik - bk)) / Sk, yk = 1 - Tk - ck;
            if (yk < 0 || Tk < 0 || ck < 0) continue;
            const Hk = yk * Ak[wk + 2] + Tk * Ak[Uk + 2] + ck * Ak[Ck + 2],
              Zk = Qk * jk + kk;
            if (Hk <= Ek[Zk]) continue;
            const tk = Math.max(0, Math.min(Rk.width - 1, Math.floor((yk * nk + Tk * ak + ck * zk) * Rk.width))),
              Xk = 4 * (Math.max(0, Math.min(Rk.height - 1, Math.floor((yk * Kk + Tk * pk + ck * Fk) * Rk.height))) * Rk.width + tk);
            Rk.pixels[Xk + 3] < Lk || (Ek[Zk] = Hk, Gk[4 * Zk] = Rk.pixels[Xk] * qk, Gk[4 * Zk + 1] = Rk.pixels[Xk + 1] * qk, Gk[4 * Zk + 2] = Rk.pixels[Xk + 2] * qk, Gk[4 * Zk + 3] = 255)
          }
      }
      return Ck(Gk, jk, rk), Gk
    }
    let Uk = NaN,
      Ak = new Int32Array(0);

    function Ck(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk => 0 !== kk[4 * Rk + 3];
      const Yk = new Uint8Array(Rk * Rk);
      for (let Tk = 0; Tk < Rk * Rk; Tk++) Yk[Tk] = rk(Tk) ? 1 : 0;
      const Qk = (kk, jk) => kk >= 0 && jk >= 0 && kk < Rk && jk < Rk && 0 === Yk[jk * Rk + kk],
        wk = new Float32Array(Rk * Rk).fill(1 / 0),
        ck = function(kk) {
          if (kk !== Uk) {
            const Rk = Math.ceil(kk + 1),
              jk = [];
            for (let rk = -Rk; rk <= Rk; rk++)
              for (let Yk = -Rk; Yk <= Rk; Yk++) {
                const Rk = Yk * Yk + rk * rk;
                Rk > 0 && Rk < (kk + 1) ** 2 && jk.push(Yk, rk, Rk)
              }
            Uk = kk, Ak = Int32Array.from(jk)
          }
          return Ak
        }(jk);
      for (let Tk = 0; Tk < Rk; Tk++)
        for (let kk = 0; kk < Rk; kk++) {
          if (1 === Yk[Tk * Rk + kk] && (Qk(kk - 1, Tk) || Qk(kk + 1, Tk) || Qk(kk, Tk - 1) || Qk(kk, Tk + 1)))
            for (let jk = 0; jk < ck.length; jk += 3) {
              const rk = kk + ck[jk],
                Yk = Tk + ck[jk + 1];
              if (rk >= 0 && Yk >= 0 && rk < Rk && Yk < Rk) {
                const kk = Yk * Rk + rk;
                wk[kk] = Math.min(wk[kk], ck[jk + 2])
              }
            }
        }
      for (let yk = 0; yk < Rk * Rk; yk++) 1 !== Yk[yk] && wk[yk] !== 1 / 0 && (kk.set(Tk, 4 * yk), kk[4 * yk + 3] = Math.round(255 * Math.min(1, jk + 1 - Math.sqrt(wk[yk]))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);