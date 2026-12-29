export const id = 1;
export const ids = [1];
export const modules = {
  45219: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      drawBlockIcon: () => Rk,
      drawBlockIconUrl: () => lk,
      getDrawnBlockIcon: () => Uk,
      resetBlockIconDrawingForTests: () => ck
    });
    var Xk = Ck(45225);
    const Sk = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Tk = {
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
      },
      ik = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Gk = 1 / 32;
    const Vk = 1e-6;

    function Yk(kk, ek, Ck, Xk) {
      let {
        origin: Sk,
        across: Tk,
        down: wk,
        texture: ik,
        rect: [Gk, Yk, dk, uk],
        shade: Kk
      } = Xk;
      const Qk = Tk.x * wk.y - Tk.y * wk.x;
      if (Math.abs(Qk) < 1e-9) return;
      const Jk = [Sk.x, Sk.x + Tk.x, Sk.x + wk.x, Sk.x + Tk.x + wk.x],
        Pk = [Sk.y, Sk.y + Tk.y, Sk.y + wk.y, Sk.y + Tk.y + wk.y],
        xk = Math.max(0, Math.floor(Math.min(...Jk))),
        ck = Math.min(Ck - 1, Math.ceil(Math.max(...Jk))),
        Ak = Math.max(0, Math.floor(Math.min(...Pk))),
        yk = Math.min(Ck - 1, Math.ceil(Math.max(...Pk)));
      for (let Uk = Ak; Uk <= yk; Uk++)
        for (let Xk = xk; Xk <= ck; Xk++) {
          const Jk = Xk + .5 - Sk.x,
            Pk = Uk + .5 - Sk.y,
            xk = (Jk * wk.y - Pk * wk.x) / Qk,
            ck = (Tk.x * Pk - Tk.y * Jk) / Qk;
          if (xk < -Vk || xk > 1 + Vk || ck < -Vk || ck > 1 + Vk) continue;
          const Ak = Uk * Ck + Xk;
          ek[Ak] = 1;
          const yk = Gk + Math.min(Math.max(xk, 0), 1) * (dk - Gk),
            Rk = Yk + Math.min(Math.max(ck, 0), 1) * (uk - Yk),
            lk = Math.min(ik.width - 1, Math.floor(yk * ik.width)),
            pk = 4 * (Math.min(ik.height - 1, Math.floor(Rk * ik.height)) * ik.width + lk),
            nk = ik.pixels[pk + 3] / 255;
          if (0 === nk) continue;
          const fk = 4 * Ak,
            Zk = kk[fk + 3] / 255 * (1 - nk),
            ak = nk + Zk;
          for (let ek = 0; ek < 3; ek++) kk[fk + ek] = (ik.pixels[pk + ek] * Kk * nk + kk[fk + ek] * Zk) / ak;
          kk[fk + 3] = 255 * ak
        }
    }
    var dk = Ck(44964),
      uk = Ck(44950),
      Kk = Ck(44972);
    const Qk = new Map,
      Jk = new Map,
      Pk = new Map,
      xk = new Map;

    function ck() {
      Qk.clear(), Jk.clear(), Pk.clear(), xk.clear()
    }

    function Ak(kk, ek, Ck) {
      return `${ek}|${Ck}|${kk}`
    }

    function yk(kk, ek, Ck) {
      let Xk = kk.get(ek);
      return void 0 === Xk && (Xk = Ck().catch((Ck => {
        throw kk.delete(ek), Ck
      })), kk.set(ek, Xk)), Xk
    }

    function Uk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Jk.get(Ak(kk, ek, Ck))
    }

    function Rk(kk, ek, Ck, Xk) {
      const Sk = Ak(kk, ek, Ck);
      return yk(Qk, Sk, (async () => {
        const Tk = await pk(Xk(kk), ek, Ck);
        return Jk.set(Sk, Tk), Tk
      }))
    }

    function lk(kk, ek, Ck, Xk) {
      return yk(Pk, Ak(kk, ek, Ck), (async () => {
        const Sk = Xk(kk),
          Tk = await (0, uk.e)(Sk, ek, Ck);
        if (null !== Tk) return Tk;
        const wk = await pk(Sk, ek, Ck);
        return (0, Kk.r)("encodeMs", (() => wk.toDataURL()))
      }))
    }
    async function pk(kk, ek, Ck) {
      let {
        top: Vk,
        left: dk,
        right: uk,
        itemType: Qk
      } = kk;
      const [Jk, Pk, xk] = await Promise.all([nk(Vk), nk(dk), nk(uk)]);
      return (0, Kk.m)(!1), (0, Kk.r)("rasterMs", (() => {
        const kk = function(kk, ek, Ck, Sk) {
            const Tk = (0, Xk.h)(Ck, Sk),
              wk = Tk * Xk.c.across,
              ik = Tk * Xk.c.down,
              Vk = Tk * Xk.c.up,
              dk = Math.max(...ek.boxes.map((kk => kk[4]))),
              uk = Ck / 2,
              Kk = ik + (Ck - ik - ik - dk * Vk) / 2,
              Qk = (kk, ek, Ck) => ({
                x: uk + (kk - Ck) * wk,
                y: Kk - ik + (kk + Ck) * ik + (dk - ek) * Vk
              }),
              Jk = (kk, Ck, Xk, Sk, Tk, wk) => ({
                origin: kk,
                across: {
                  x: Ck.x - kk.x,
                  y: Ck.y - kk.y
                },
                down: {
                  x: Xk.x - kk.x,
                  y: Xk.y - kk.y
                },
                texture: Sk,
                rect: ek.cropFaces ? Tk : [0, 0, 1, 1],
                shade: wk
              }),
              Pk = new Uint8ClampedArray(Ck * Ck * 4),
              xk = new Uint8Array(Ck * Ck),
              ck = Xk.f;
            for (const [Xk, Ak, yk, Uk, Rk, lk] of ek.boxes) {
              const Sk = Jk(Qk(Uk, Rk, lk), Qk(Uk, Rk, yk), Qk(Uk, Ak, lk), kk.right, ek.frameEdges ? [0, 1 - Rk, Gk, 1 - Ak] : [1 - lk, 1 - Rk, 1 - yk, 1 - Ak], ck.right),
                Tk = Jk(Qk(Xk, Rk, lk), Qk(Uk, Rk, lk), Qk(Xk, Ak, lk), kk.left, [Xk, 1 - Rk, Uk, 1 - Ak], ck.left),
                wk = Jk(Qk(Xk, Rk, yk), Qk(Uk, Rk, yk), Qk(Xk, Rk, lk), kk.top, ek.frameEdges ? [Xk, 1 - Gk, Uk, 1] : [Xk, yk, Uk, lk], ck.top);
              for (const kk of [Sk, Tk, wk]) Yk(Pk, xk, Ck, kk)
            }
            return (0, Xk.k)(Pk, Ck, Sk, (kk => 1 === xk[kk])), Pk
          }({
            top: Jk,
            left: Pk,
            right: xk
          }, function(kk) {
            return "SlabBlock" === kk ? Tk : "PaneBlock" === kk ? ik : "StairsBlock" === kk ? wk : Sk
          }(Qk), ek, Ck),
          Vk = document.createElement("canvas");
        Vk.width = ek, Vk.height = ek;
        const dk = Vk.getContext("2d", {
          willReadFrequently: !0
        });
        if (!dk) throw new Error("Failed to get 2D context");
        return dk.putImageData(new ImageData(kk, ek, ek), 0, 0), Vk
      }))
    }

    function nk(kk) {
      return yk(xk, (0, dk.d)(kk), (async () => {
        if ("string" === typeof kk) return fk(kk);
        const {
          sheetUrl: ek,
          top: Ck,
          size: Xk,
          fileUrl: Sk
        } = kk;
        try {
          return Zk(await (0, uk.p)(ek), Ck, Xk, Xk)
        } catch {
          return fk(Sk)
        }
      }))
    }
    async function fk(kk) {
      const ek = await (0, uk.o)(kk);
      return Zk(ek, 0, ek.width, ek.height)
    }

    function Zk(kk, ek, Ck, Xk) {
      return (0, Kk.r)("textureMs", (() => {
        const Sk = document.createElement("canvas");
        Sk.width = Ck, Sk.height = Xk;
        const Tk = Sk.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Tk) throw new Error("Failed to get 2D context");
        return Tk.drawImage(kk, 0, ek, Ck, Xk, 0, 0, Ck, Xk), {
          width: Ck,
          height: Xk,
          pixels: Tk.getImageData(0, 0, Ck, Xk).data
        }
      }))
    }
  },
  45225: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      f: () => Gk,
      h: () => wk,
      k: () => uk,
      m: () => Vk
    });
    const Xk = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Sk = .6,
      Tk = {
        width: 2 * Xk.across,
        height: 2 * Xk.down + Xk.up
      };

    function wk(kk, ek) {
      const Ck = ek > 0 ? ek + 1 : 0,
        wk = kk * Sk - ek / Xk.across;
      return Math.max(0, Math.min(wk, (kk - 2 * Ck) / Tk.height))
    }
    const ik = [15, 15, 15],
      Gk = {
        top: 1,
        left: .85,
        right: .7
      };

    function Vk(kk, ek, Ck, Xk) {
      const {
        vertices: Sk,
        uvs: ik,
        indices: Gk,
        shades: Vk
      } = kk, Yk = function(kk, ek) {
        const Ck = wk(kk, ek),
          Xk = Tk.width * Ck,
          Sk = Tk.height * Ck;
        return {
          left: (kk - Xk) / 2,
          top: (kk - Sk) / 2,
          width: Xk,
          height: Sk
        }
      }(Ck, Xk), dk = new Float32Array(Sk.length);
      for (let Tk = 0; Tk < Sk.length; Tk += 3) dk[Tk] = Yk.left + Sk[Tk] * Yk.width, dk[Tk + 1] = Yk.top + Sk[Tk + 1] * Yk.height, dk[Tk + 2] = Sk[Tk + 2];
      const Kk = new Float32Array(Ck * Ck).fill(-1 / 0),
        Qk = new Uint8ClampedArray(Ck * Ck * 4),
        Jk = 255 * kk.alphaCutoff;
      for (let Tk = 0; Tk < Gk.length; Tk += 3) {
        const [kk, Xk, Sk] = [Gk[Tk], Gk[Tk + 1], Gk[Tk + 2]], [wk, Yk, uk] = [3 * kk, 3 * Xk, 3 * Sk], [Pk, xk, ck, Ak, yk, Uk] = [dk[wk], dk[wk + 1], dk[Yk], dk[Yk + 1], dk[uk], dk[uk + 1]], Rk = (ck - Pk) * (Uk - xk) - (yk - Pk) * (Ak - xk);
        if (Math.abs(Rk) < 1e-9) continue;
        const lk = Vk[Tk / 3],
          [pk, nk, fk, Zk, ak, qk] = [ik[2 * kk], ik[2 * kk + 1], ik[2 * Xk], ik[2 * Xk + 1], ik[2 * Sk], ik[2 * Sk + 1]],
          bk = Math.max(0, Math.floor(Math.min(Pk, ck, yk))),
          rk = Math.min(Ck - 1, Math.ceil(Math.max(Pk, ck, yk))),
          Mk = Math.max(0, Math.floor(Math.min(xk, Ak, Uk))),
          jk = Math.min(Ck - 1, Math.ceil(Math.max(xk, Ak, Uk)));
        for (let Tk = Mk; Tk <= jk; Tk++)
          for (let kk = bk; kk <= rk; kk++) {
            const [Xk, Sk] = [kk + .5, Tk + .5], ik = ((Xk - Pk) * (Uk - xk) - (yk - Pk) * (Sk - xk)) / Rk, Gk = ((ck - Pk) * (Sk - xk) - (Xk - Pk) * (Ak - xk)) / Rk, Vk = 1 - ik - Gk;
            if (Vk < 0 || ik < 0 || Gk < 0) continue;
            const bk = Vk * dk[wk + 2] + ik * dk[Yk + 2] + Gk * dk[uk + 2],
              rk = Tk * Ck + kk;
            if (bk <= Kk[rk]) continue;
            const Mk = Math.max(0, Math.min(ek.width - 1, Math.floor((Vk * pk + ik * fk + Gk * ak) * ek.width))),
              jk = 4 * (Math.max(0, Math.min(ek.height - 1, Math.floor((Vk * nk + ik * Zk + Gk * qk) * ek.height))) * ek.width + Mk);
            ek.pixels[jk + 3] < Jk || (Kk[rk] = bk, Qk[4 * rk] = ek.pixels[jk] * lk, Qk[4 * rk + 1] = ek.pixels[jk + 1] * lk, Qk[4 * rk + 2] = ek.pixels[jk + 2] * lk, Qk[4 * rk + 3] = 255)
          }
      }
      return uk(Qk, Ck, Xk), Qk
    }
    let Yk = NaN,
      dk = new Int32Array(0);

    function uk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ek => 0 !== kk[4 * ek + 3];
      const Sk = new Uint8Array(ek * ek);
      for (let ik = 0; ik < ek * ek; ik++) Sk[ik] = Xk(ik) ? 1 : 0;
      const Tk = (kk, Ck) => kk >= 0 && Ck >= 0 && kk < ek && Ck < ek && 0 === Sk[Ck * ek + kk],
        wk = new Float32Array(ek * ek).fill(1 / 0),
        Gk = function(kk) {
          if (kk !== Yk) {
            const ek = Math.ceil(kk + 1),
              Ck = [];
            for (let Xk = -ek; Xk <= ek; Xk++)
              for (let Sk = -ek; Sk <= ek; Sk++) {
                const ek = Sk * Sk + Xk * Xk;
                ek > 0 && ek < (kk + 1) ** 2 && Ck.push(Sk, Xk, ek)
              }
            Yk = kk, dk = Int32Array.from(Ck)
          }
          return dk
        }(Ck);
      for (let ik = 0; ik < ek; ik++)
        for (let kk = 0; kk < ek; kk++) {
          if (1 === Sk[ik * ek + kk] && (Tk(kk - 1, ik) || Tk(kk + 1, ik) || Tk(kk, ik - 1) || Tk(kk, ik + 1)))
            for (let Ck = 0; Ck < Gk.length; Ck += 3) {
              const Xk = kk + Gk[Ck],
                Sk = ik + Gk[Ck + 1];
              if (Xk >= 0 && Sk >= 0 && Xk < ek && Sk < ek) {
                const kk = Sk * ek + Xk;
                wk[kk] = Math.min(wk[kk], Gk[Ck + 2])
              }
            }
        }
      for (let Vk = 0; Vk < ek * ek; Vk++) 1 !== Sk[Vk] && wk[Vk] !== 1 / 0 && (kk.set(ik, 4 * Vk), kk[4 * Vk + 3] = Math.round(255 * Math.min(1, Ck + 1 - Math.sqrt(wk[Vk]))))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);