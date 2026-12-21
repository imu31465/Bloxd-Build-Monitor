(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        Rk = __webpack_require__.e,
        jk = {},
        rk = {};
      __webpack_require__.u = function(Rk) {
        return kk(Rk) + (jk.hasOwnProperty(Rk) ? "?" + jk[Rk] : "")
      }, __webpack_require__.e = function(Yk) {
        return Rk(Yk).catch((function(Rk) {
          var Qk = rk.hasOwnProperty(Yk) ? rk[Yk] : 4;
          if (Qk < 1) {
            var wk = kk(Yk);
            if (Rk.message = "Loading chunk " + Yk + " failed after 4 retries.\n(" + wk + ")", Rk.request = wk, jk[Yk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete rk[Yk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Rk.code) {
              var Tk = __webpack_require__.miniCssF(Yk);
              Rk.message = Rk.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, Tk), Rk.request = Tk, "function" === typeof reportError ? reportError(Rk) : console.error(Rk);
              var ck = [];
              return __webpack_require__.f.j(Yk, ck), Promise.all(ck)
            }
            throw Rk
          }
          return new Promise((function(kk) {
            var Rk = 4 - Qk + 1;
            setTimeout((function() {
              var Rk = "cache-bust=" + Date.now();
              jk[Yk] = Rk, rk[Yk] = Qk - 1, kk(__webpack_require__.e(Yk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(Rk))
          }))
        }))
      }
    }
  })();
  const kk = Math.SQRT1_2,
    Rk = Math.SQRT1_2 / 2,
    jk = Math.sqrt(3) / 2,
    rk = 2 * kk,
    Yk = 2 * Rk + jk;

  function Qk(Rk, jk) {
    const rk = jk > 0 ? jk + 1 : 0,
      Qk = .6 * Rk - jk / kk;
    return Math.max(0, Math.min(Qk, (Rk - 2 * rk) / Yk))
  }
  const wk = [15, 15, 15],
    Tk = {
      top: 1,
      left: .85,
      right: .7
    };

  function ck(kk, Rk, jk, wk) {
    const {
      vertices: Tk,
      uvs: ck,
      indices: yk,
      shades: Uk
    } = kk, Ck = function(kk, Rk) {
      const jk = Qk(kk, Rk),
        wk = rk * jk,
        Tk = Yk * jk;
      return {
        left: (kk - wk) / 2,
        top: (kk - Tk) / 2,
        width: wk,
        height: Tk
      }
    }(jk, wk), Ek = new Float32Array(Tk.length);
    for (let rk = 0; rk < Tk.length; rk += 3) Ek[rk] = Ck.left + Tk[rk] * Ck.width, Ek[rk + 1] = Ck.top + Tk[rk + 1] * Ck.height, Ek[rk + 2] = Tk[rk + 2];
    const Gk = new Float32Array(jk * jk).fill(-1 / 0),
      Lk = new Uint8ClampedArray(jk * jk * 4),
      Dk = 255 * kk.alphaCutoff;
    for (let rk = 0; rk < yk.length; rk += 3) {
      const [kk, Yk, Qk] = [yk[rk], yk[rk + 1], yk[rk + 2]], [wk, Tk, Ak] = [3 * kk, 3 * Yk, 3 * Qk], [Ck, bk, Bk, Ik, dk, lk] = [Ek[wk], Ek[wk + 1], Ek[Tk], Ek[Tk + 1], Ek[Ak], Ek[Ak + 1]], Sk = (Bk - Ck) * (lk - bk) - (dk - Ck) * (Ik - bk);
      if (Math.abs(Sk) < 1e-9) continue;
      const qk = Uk[rk / 3],
        [nk, Kk, ak, pk, zk, Fk] = [ck[2 * kk], ck[2 * kk + 1], ck[2 * Yk], ck[2 * Yk + 1], ck[2 * Qk], ck[2 * Qk + 1]],
        Hk = Math.max(0, Math.floor(Math.min(Ck, Bk, dk))),
        Zk = Math.min(jk - 1, Math.ceil(Math.max(Ck, Bk, dk))),
        tk = Math.max(0, Math.floor(Math.min(bk, Ik, lk))),
        Xk = Math.min(jk - 1, Math.ceil(Math.max(bk, Ik, lk)));
      for (let rk = tk; rk <= Xk; rk++)
        for (let kk = Hk; kk <= Zk; kk++) {
          const [Yk, Qk] = [kk + .5, rk + .5], ck = ((Yk - Ck) * (lk - bk) - (dk - Ck) * (Qk - bk)) / Sk, yk = ((Bk - Ck) * (Qk - bk) - (Yk - Ck) * (Ik - bk)) / Sk, Uk = 1 - ck - yk;
          if (Uk < 0 || ck < 0 || yk < 0) continue;
          const Hk = Uk * Ek[wk + 2] + ck * Ek[Tk + 2] + yk * Ek[Ak + 2],
            Zk = rk * jk + kk;
          if (Hk <= Gk[Zk]) continue;
          const tk = Math.max(0, Math.min(Rk.width - 1, Math.floor((Uk * nk + ck * ak + yk * zk) * Rk.width))),
            Xk = 4 * (Math.max(0, Math.min(Rk.height - 1, Math.floor((Uk * Kk + ck * pk + yk * Fk) * Rk.height))) * Rk.width + tk);
          Rk.pixels[Xk + 3] < Dk || (Gk[Zk] = Hk, Lk[4 * Zk] = Rk.pixels[Xk] * qk, Lk[4 * Zk + 1] = Rk.pixels[Xk + 1] * qk, Lk[4 * Zk + 2] = Rk.pixels[Xk + 2] * qk, Lk[4 * Zk + 3] = 255)
        }
    }
    return Ak(Lk, jk, wk), Lk
  }
  let yk = NaN,
    Uk = new Int32Array(0);

  function Ak(kk, Rk, jk) {
    let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk => 0 !== kk[4 * Rk + 3];
    const Yk = new Uint8Array(Rk * Rk);
    for (let wk = 0; wk < Rk * Rk; wk++) Yk[wk] = rk(wk) ? 1 : 0;
    const Qk = (kk, jk) => kk >= 0 && jk >= 0 && kk < Rk && jk < Rk && 0 === Yk[jk * Rk + kk],
      Tk = new Float32Array(Rk * Rk).fill(1 / 0),
      ck = function(kk) {
        if (kk !== yk) {
          const Rk = Math.ceil(kk + 1),
            jk = [];
          for (let rk = -Rk; rk <= Rk; rk++)
            for (let Yk = -Rk; Yk <= Rk; Yk++) {
              const Rk = Yk * Yk + rk * rk;
              Rk > 0 && Rk < (kk + 1) ** 2 && jk.push(Yk, rk, Rk)
            }
          yk = kk, Uk = Int32Array.from(jk)
        }
        return Uk
      }(jk);
    for (let wk = 0; wk < Rk; wk++)
      for (let kk = 0; kk < Rk; kk++) {
        if (1 === Yk[wk * Rk + kk] && (Qk(kk - 1, wk) || Qk(kk + 1, wk) || Qk(kk, wk - 1) || Qk(kk, wk + 1)))
          for (let jk = 0; jk < ck.length; jk += 3) {
            const rk = kk + ck[jk],
              Yk = wk + ck[jk + 1];
            if (rk >= 0 && Yk >= 0 && rk < Rk && Yk < Rk) {
              const kk = Yk * Rk + rk;
              Tk[kk] = Math.min(Tk[kk], ck[jk + 2])
            }
          }
      }
    for (let yk = 0; yk < Rk * Rk; yk++) 1 !== Yk[yk] && Tk[yk] !== 1 / 0 && (kk.set(wk, 4 * yk), kk[4 * yk + 3] = Math.round(255 * Math.min(1, jk + 1 - Math.sqrt(Tk[yk]))))
  }
  const Ck = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Ek = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Gk = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const Lk = 1e-6;

  function Dk(kk, Rk, jk, rk) {
    let {
      origin: Yk,
      across: Qk,
      down: wk,
      texture: Tk,
      rect: [ck, yk, Uk, Ak],
      shade: Ck
    } = rk;
    const Ek = Qk.x * wk.y - Qk.y * wk.x;
    if (Math.abs(Ek) < 1e-9) return;
    const Gk = [Yk.x, Yk.x + Qk.x, Yk.x + wk.x, Yk.x + Qk.x + wk.x],
      Dk = [Yk.y, Yk.y + Qk.y, Yk.y + wk.y, Yk.y + Qk.y + wk.y],
      bk = Math.max(0, Math.floor(Math.min(...Gk))),
      Bk = Math.min(jk - 1, Math.ceil(Math.max(...Gk))),
      Ik = Math.max(0, Math.floor(Math.min(...Dk))),
      dk = Math.min(jk - 1, Math.ceil(Math.max(...Dk)));
    for (let lk = Ik; lk <= dk; lk++)
      for (let rk = bk; rk <= Bk; rk++) {
        const Gk = rk + .5 - Yk.x,
          Dk = lk + .5 - Yk.y,
          bk = (Gk * wk.y - Dk * wk.x) / Ek,
          Bk = (Qk.x * Dk - Qk.y * Gk) / Ek;
        if (bk < -Lk || bk > 1 + Lk || Bk < -Lk || Bk > 1 + Lk) continue;
        const Ik = lk * jk + rk;
        Rk[Ik] = 1;
        const dk = ck + Math.min(Math.max(bk, 0), 1) * (Uk - ck),
          Sk = yk + Math.min(Math.max(Bk, 0), 1) * (Ak - yk),
          qk = Math.min(Tk.width - 1, Math.floor(dk * Tk.width)),
          nk = 4 * (Math.min(Tk.height - 1, Math.floor(Sk * Tk.height)) * Tk.width + qk),
          Kk = Tk.pixels[nk + 3] / 255;
        if (0 === Kk) continue;
        const ak = 4 * Ik,
          pk = kk[ak + 3] / 255 * (1 - Kk),
          zk = Kk + pk;
        for (let Rk = 0; Rk < 3; Rk++) kk[ak + Rk] = (Tk.pixels[nk + Rk] * Ck * Kk + kk[ak + Rk] * pk) / zk;
        kk[ak + 3] = 255 * zk
      }
  }

  function bk(kk, Rk, jk) {
    const rk = kk.get(Rk);
    if (void 0 === rk) throw new Error(`no ${jk} was sent for ${Rk.slice(0,100)}`);
    return rk
  }
  const Bk = {
      pixelsOf(kk) {
        const Rk = new OffscreenCanvas(kk.width, kk.height),
          jk = Rk.getContext("2d");
        if (!jk) throw new Error("no 2D context");
        return jk.drawImage(kk, 0, 0), kk.close(), {
          width: Rk.width,
          height: Rk.height,
          pixels: jk.getImageData(0, 0, Rk.width, Rk.height).data
        }
      },
      async encode(kk, Rk) {
        const jk = new OffscreenCanvas(Rk, Rk),
          rk = jk.getContext("2d");
        if (!rk) throw new Error("no 2D context");
        rk.putImageData(new ImageData(kk, Rk, Rk), 0, 0);
        const Yk = await jk.convertToBlob();
        return new Promise(((kk, Rk) => {
          const jk = new FileReader;
          jk.onload = () => {
            kk(jk.result)
          }, jk.onerror = () => {
            var kk;
            Rk(null !== (kk = jk.error) && void 0 !== kk ? kk : new Error("the icon did not encode"))
          }, jk.readAsDataURL(Yk)
        }))
      }
    },
    Ik = globalThis.WorkerGlobalScope;
  void 0 !== Ik && globalThis instanceof Ik && function(rk, Yk) {
    const wk = new Map,
      yk = new Map,
      Uk = (kk, Rk, jk) => {
        (async () => {
          try {
            rk.postMessage({
              type: "drawn",
              id: kk,
              url: await Yk.encode(jk(), Rk)
            })
          } catch (Qk) {
            rk.postMessage({
              type: "failed",
              message: String(Qk)
            })
          }
        })()
      };
    rk.onmessage = rk => {
      let {
        data: Lk
      } = rk;
      if ("texture" === Lk.type) wk.set(Lk.url, Yk.pixelsOf(Lk.bitmap));
      else if ("model" === Lk.type) yk.set(Lk.name, {
        geometry: Lk.geometry,
        texture: Yk.pixelsOf(Lk.bitmap)
      });
      else if ("draw" === Lk.type) {
        const {
          id: rk,
          top: Yk,
          left: ck,
          right: yk,
          itemType: Bk,
          size: Ik,
          outlineWidth: dk
        } = Lk;
        Uk(rk, Ik, (() => function(rk, Yk, wk, ck) {
          const yk = Qk(wk, ck),
            Uk = yk * kk,
            Ck = yk * Rk,
            Ek = yk * jk,
            Gk = Math.max(...Yk.boxes.map((kk => kk[4]))),
            Lk = wk / 2,
            bk = Ck + (wk - Ck - Ck - Gk * Ek) / 2,
            Bk = (kk, Rk, jk) => ({
              x: Lk + (kk - jk) * Uk,
              y: bk - Ck + (kk + jk) * Ck + (Gk - Rk) * Ek
            }),
            Ik = (kk, Rk, jk, rk, Qk, wk) => ({
              origin: kk,
              across: {
                x: Rk.x - kk.x,
                y: Rk.y - kk.y
              },
              down: {
                x: jk.x - kk.x,
                y: jk.y - kk.y
              },
              texture: rk,
              rect: Yk.cropFaces ? Qk : [0, 0, 1, 1],
              shade: wk
            }),
            dk = new Uint8ClampedArray(wk * wk * 4),
            lk = new Uint8Array(wk * wk),
            Sk = Tk;
          for (const [kk, Rk, jk, Qk, Tk, Ak] of Yk.boxes) {
            const Yk = Ik(Bk(Qk, Tk, Ak), Bk(Qk, Tk, jk), Bk(Qk, Rk, Ak), rk.right, [1 - Ak, 1 - Tk, 1 - jk, 1 - Rk], Sk.right),
              ck = Ik(Bk(kk, Tk, Ak), Bk(Qk, Tk, Ak), Bk(kk, Rk, Ak), rk.left, [kk, 1 - Tk, Qk, 1 - Rk], Sk.left),
              yk = Ik(Bk(kk, Tk, jk), Bk(Qk, Tk, jk), Bk(kk, Tk, Ak), rk.top, [kk, jk, Qk, Ak], Sk.top);
            for (const kk of [Yk, ck, yk]) Dk(dk, lk, wk, kk)
          }
          return Ak(dk, wk, ck, (kk => 1 === lk[kk])), dk
        }({
          top: bk(wk, Yk, "texture"),
          left: bk(wk, ck, "texture"),
          right: bk(wk, yk, "texture")
        }, function(kk) {
          return "SlabBlock" === kk ? Ek : "StairsBlock" === kk ? Gk : Ck
        }(Bk), Ik, dk)))
      } else {
        const {
          id: kk,
          name: Rk,
          size: jk,
          outlineWidth: rk
        } = Lk;
        Uk(kk, jk, (() => {
          const {
            geometry: kk,
            texture: Yk
          } = bk(yk, Rk, "model");
          return ck(kk, Yk, jk, rk)
        }))
      }
    }, rk.postMessage({
      type: "started"
    })
  }(globalThis, Bk)
})();