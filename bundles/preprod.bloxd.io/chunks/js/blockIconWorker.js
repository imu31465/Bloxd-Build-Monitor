(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        ek = __webpack_require__.e,
        Ck = {},
        Xk = {};
      __webpack_require__.u = function(ek) {
        return kk(ek) + (Ck.hasOwnProperty(ek) ? "?" + Ck[ek] : "")
      }, __webpack_require__.e = function(Sk) {
        return ek(Sk).catch((function(ek) {
          var Tk = Xk.hasOwnProperty(Sk) ? Xk[Sk] : 4;
          if (Tk < 1) {
            var wk = kk(Sk);
            if (ek.message = "Loading chunk " + Sk + " failed after 4 retries.\n(" + wk + ")", ek.request = wk, Ck[Sk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Xk[Sk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ek.code) {
              var ik = __webpack_require__.miniCssF(Sk);
              ek.message = ek.message.replace("Loading chunk", "Loading CSS chunk").replace(wk, ik), ek.request = ik, "function" === typeof reportError ? reportError(ek) : console.error(ek);
              var Gk = [];
              return __webpack_require__.f.j(Sk, Gk), Promise.all(Gk)
            }
            throw ek
          }
          return new Promise((function(kk) {
            var ek = 4 - Tk + 1;
            setTimeout((function() {
              var ek = "cache-bust=" + Date.now();
              Ck[Sk] = ek, Xk[Sk] = Tk - 1, kk(__webpack_require__.e(Sk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(ek))
          }))
        }))
      }
    }
  })();
  const kk = Math.SQRT1_2,
    ek = Math.SQRT1_2 / 2,
    Ck = Math.sqrt(3) / 2,
    Xk = 2 * kk,
    Sk = 2 * ek + Ck;

  function Tk(ek, Ck) {
    const Xk = Ck > 0 ? Ck + 1 : 0,
      Tk = .6 * ek - Ck / kk;
    return Math.max(0, Math.min(Tk, (ek - 2 * Xk) / Sk))
  }
  const wk = [15, 15, 15],
    ik = {
      top: 1,
      left: .85,
      right: .7
    };

  function Gk(kk, ek, Ck, wk) {
    const {
      vertices: ik,
      uvs: Gk,
      indices: Vk,
      shades: Yk
    } = kk, uk = function(kk, ek) {
      const Ck = Tk(kk, ek),
        wk = Xk * Ck,
        ik = Sk * Ck;
      return {
        left: (kk - wk) / 2,
        top: (kk - ik) / 2,
        width: wk,
        height: ik
      }
    }(Ck, wk), Kk = new Float32Array(ik.length);
    for (let Xk = 0; Xk < ik.length; Xk += 3) Kk[Xk] = uk.left + ik[Xk] * uk.width, Kk[Xk + 1] = uk.top + ik[Xk + 1] * uk.height, Kk[Xk + 2] = ik[Xk + 2];
    const Qk = new Float32Array(Ck * Ck).fill(-1 / 0),
      Jk = new Uint8ClampedArray(Ck * Ck * 4),
      Pk = 255 * kk.alphaCutoff;
    for (let Xk = 0; Xk < Vk.length; Xk += 3) {
      const [kk, Sk, Tk] = [Vk[Xk], Vk[Xk + 1], Vk[Xk + 2]], [wk, ik, dk] = [3 * kk, 3 * Sk, 3 * Tk], [uk, xk, ck, Ak, yk, Uk] = [Kk[wk], Kk[wk + 1], Kk[ik], Kk[ik + 1], Kk[dk], Kk[dk + 1]], Rk = (ck - uk) * (Uk - xk) - (yk - uk) * (Ak - xk);
      if (Math.abs(Rk) < 1e-9) continue;
      const lk = Yk[Xk / 3],
        [pk, nk, fk, Zk, ak, qk] = [Gk[2 * kk], Gk[2 * kk + 1], Gk[2 * Sk], Gk[2 * Sk + 1], Gk[2 * Tk], Gk[2 * Tk + 1]],
        bk = Math.max(0, Math.floor(Math.min(uk, ck, yk))),
        rk = Math.min(Ck - 1, Math.ceil(Math.max(uk, ck, yk))),
        Mk = Math.max(0, Math.floor(Math.min(xk, Ak, Uk))),
        jk = Math.min(Ck - 1, Math.ceil(Math.max(xk, Ak, Uk)));
      for (let Xk = Mk; Xk <= jk; Xk++)
        for (let kk = bk; kk <= rk; kk++) {
          const [Sk, Tk] = [kk + .5, Xk + .5], Gk = ((Sk - uk) * (Uk - xk) - (yk - uk) * (Tk - xk)) / Rk, Vk = ((ck - uk) * (Tk - xk) - (Sk - uk) * (Ak - xk)) / Rk, Yk = 1 - Gk - Vk;
          if (Yk < 0 || Gk < 0 || Vk < 0) continue;
          const bk = Yk * Kk[wk + 2] + Gk * Kk[ik + 2] + Vk * Kk[dk + 2],
            rk = Xk * Ck + kk;
          if (bk <= Qk[rk]) continue;
          const Mk = Math.max(0, Math.min(ek.width - 1, Math.floor((Yk * pk + Gk * fk + Vk * ak) * ek.width))),
            jk = 4 * (Math.max(0, Math.min(ek.height - 1, Math.floor((Yk * nk + Gk * Zk + Vk * qk) * ek.height))) * ek.width + Mk);
          ek.pixels[jk + 3] < Pk || (Qk[rk] = bk, Jk[4 * rk] = ek.pixels[jk] * lk, Jk[4 * rk + 1] = ek.pixels[jk + 1] * lk, Jk[4 * rk + 2] = ek.pixels[jk + 2] * lk, Jk[4 * rk + 3] = 255)
        }
    }
    return dk(Jk, Ck, wk), Jk
  }
  let Vk = NaN,
    Yk = new Int32Array(0);

  function dk(kk, ek, Ck) {
    let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ek => 0 !== kk[4 * ek + 3];
    const Sk = new Uint8Array(ek * ek);
    for (let wk = 0; wk < ek * ek; wk++) Sk[wk] = Xk(wk) ? 1 : 0;
    const Tk = (kk, Ck) => kk >= 0 && Ck >= 0 && kk < ek && Ck < ek && 0 === Sk[Ck * ek + kk],
      ik = new Float32Array(ek * ek).fill(1 / 0),
      Gk = function(kk) {
        if (kk !== Vk) {
          const ek = Math.ceil(kk + 1),
            Ck = [];
          for (let Xk = -ek; Xk <= ek; Xk++)
            for (let Sk = -ek; Sk <= ek; Sk++) {
              const ek = Sk * Sk + Xk * Xk;
              ek > 0 && ek < (kk + 1) ** 2 && Ck.push(Sk, Xk, ek)
            }
          Vk = kk, Yk = Int32Array.from(Ck)
        }
        return Yk
      }(Ck);
    for (let wk = 0; wk < ek; wk++)
      for (let kk = 0; kk < ek; kk++) {
        if (1 === Sk[wk * ek + kk] && (Tk(kk - 1, wk) || Tk(kk + 1, wk) || Tk(kk, wk - 1) || Tk(kk, wk + 1)))
          for (let Ck = 0; Ck < Gk.length; Ck += 3) {
            const Xk = kk + Gk[Ck],
              Sk = wk + Gk[Ck + 1];
            if (Xk >= 0 && Sk >= 0 && Xk < ek && Sk < ek) {
              const kk = Sk * ek + Xk;
              ik[kk] = Math.min(ik[kk], Gk[Ck + 2])
            }
          }
      }
    for (let Vk = 0; Vk < ek * ek; Vk++) 1 !== Sk[Vk] && ik[Vk] !== 1 / 0 && (kk.set(wk, 4 * Vk), kk[4 * Vk + 3] = Math.round(255 * Math.min(1, Ck + 1 - Math.sqrt(ik[Vk]))))
  }
  const uk = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Kk = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Qk = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Jk = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    Pk = 1 / 32;
  const xk = 1e-6;

  function ck(kk, ek, Ck, Xk) {
    let {
      origin: Sk,
      across: Tk,
      down: wk,
      texture: ik,
      rect: [Gk, Vk, Yk, dk],
      shade: uk
    } = Xk;
    const Kk = Tk.x * wk.y - Tk.y * wk.x;
    if (Math.abs(Kk) < 1e-9) return;
    const Qk = [Sk.x, Sk.x + Tk.x, Sk.x + wk.x, Sk.x + Tk.x + wk.x],
      Jk = [Sk.y, Sk.y + Tk.y, Sk.y + wk.y, Sk.y + Tk.y + wk.y],
      Pk = Math.max(0, Math.floor(Math.min(...Qk))),
      ck = Math.min(Ck - 1, Math.ceil(Math.max(...Qk))),
      Ak = Math.max(0, Math.floor(Math.min(...Jk))),
      yk = Math.min(Ck - 1, Math.ceil(Math.max(...Jk)));
    for (let Uk = Ak; Uk <= yk; Uk++)
      for (let Xk = Pk; Xk <= ck; Xk++) {
        const Qk = Xk + .5 - Sk.x,
          Jk = Uk + .5 - Sk.y,
          Pk = (Qk * wk.y - Jk * wk.x) / Kk,
          ck = (Tk.x * Jk - Tk.y * Qk) / Kk;
        if (Pk < -xk || Pk > 1 + xk || ck < -xk || ck > 1 + xk) continue;
        const Ak = Uk * Ck + Xk;
        ek[Ak] = 1;
        const yk = Gk + Math.min(Math.max(Pk, 0), 1) * (Yk - Gk),
          Rk = Vk + Math.min(Math.max(ck, 0), 1) * (dk - Vk),
          lk = Math.min(ik.width - 1, Math.floor(yk * ik.width)),
          pk = 4 * (Math.min(ik.height - 1, Math.floor(Rk * ik.height)) * ik.width + lk),
          nk = ik.pixels[pk + 3] / 255;
        if (0 === nk) continue;
        const fk = 4 * Ak,
          Zk = kk[fk + 3] / 255 * (1 - nk),
          ak = nk + Zk;
        for (let ek = 0; ek < 3; ek++) kk[fk + ek] = (ik.pixels[pk + ek] * uk * nk + kk[fk + ek] * Zk) / ak;
        kk[fk + 3] = 255 * ak
      }
  }
  const Ak = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function yk(kk) {
    const ek = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
    if (kk.length < 33 || 2303741511 !== ek.getUint32(0) || 218765834 !== ek.getUint32(4)) throw new Error("not a PNG");
    const Ck = ek.getUint32(16),
      Xk = ek.getUint32(20),
      [Sk, Tk, , , wk] = kk.subarray(24, 29),
      ik = Ak[Tk],
      Gk = 3 === Tk;
    if (void 0 === ik || 0 !== wk || !(8 === Sk || 1 === ik && [1, 2, 4].includes(Sk))) throw new Error(`a PNG of colour type ${Tk}, ${Sk} bits, interlace ${wk}`);
    if (Ck < 1 || Xk < 1 || Ck * Xk > 1048576) throw new Error(`a PNG of ${Ck}x${Xk}`);
    let Vk = new Uint8Array(0);
    const Yk = [];
    for (let Pk = 33; Pk + 12 <= kk.length;) {
      const Ck = ek.getUint32(Pk),
        Xk = String.fromCharCode(...kk.subarray(Pk + 4, Pk + 8)),
        Sk = kk.slice(Pk + 8, Pk + 8 + Ck);
      if ("PLTE" === Xk) {
        Vk = new Uint8Array(Ck / 3 * 4).fill(255);
        for (let kk = 0; kk < Ck; kk++) Vk[4 * Math.floor(kk / 3) + kk % 3] = Sk[kk]
      } else if ("tRNS" === Xk) {
        if (!Gk) throw new Error("a PNG with a transparent colour key");
        for (let kk = 0; kk < Ck; kk++) Vk[4 * kk + 3] = Sk[kk]
      } else "IDAT" === Xk && Yk.push(Sk);
      Pk += 12 + Ck
    }
    const dk = new Uint8Array(await new Response(new Blob(Yk).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      uk = Math.ceil(Ck * ik * Sk / 8);
    if (dk.length !== (uk + 1) * Xk) throw new Error(`a PNG's image data is ${dk.length} bytes, not ${(uk+1)*Xk}`);
    ! function(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < Ck; Sk++) {
        const Ck = Sk * (ek + 1) + 1,
          Tk = kk[Ck - 1];
        if (Tk > 4) throw new Error(`a PNG row filter ${Tk}`);
        for (let wk = 0; 0 !== Tk && wk < ek; wk++) {
          const ik = wk >= Xk ? kk[Ck + wk - Xk] : 0,
            Gk = Sk > 0 ? kk[Ck + wk - ek - 1] : 0;
          let Vk = ik;
          if (2 === Tk) Vk = Gk;
          else if (3 === Tk) Vk = ik + Gk >> 1;
          else if (4 === Tk) {
            const Tk = wk >= Xk && Sk > 0 ? kk[Ck + wk - ek - 1 - Xk] : 0,
              Yk = Math.abs(Gk - Tk),
              dk = Math.abs(ik - Tk),
              uk = Math.abs(ik + Gk - 2 * Tk);
            Vk = Yk <= dk && Yk <= uk ? ik : dk <= uk ? Gk : Tk
          }
          kk[Ck + wk] += Vk
        }
      }
    }(dk, uk, Xk, Math.ceil(ik * Sk / 8));
    const Kk = new Uint8Array(Ck * Xk * 4),
      Qk = (1 << Sk) - 1,
      Jk = 255 / Qk;
    for (let Pk = 0, xk = 0; Pk < Xk; Pk++) {
      const kk = Pk * (uk + 1) + 1;
      for (let ek = 0; ek < Ck; ek++, xk += 4) {
        if (1 === ik) {
          const Ck = ek * Sk,
            Xk = dk[kk + (Ck >> 3)] >> 8 - Sk - (7 & Ck) & Qk;
          if (Gk) {
            if (4 * Xk >= Vk.length) throw new Error("a PNG palette index past its palette");
            Kk.set(Vk.subarray(4 * Xk, 4 * Xk + 4), xk)
          } else Kk.fill(Xk * Jk, xk, xk + 3), Kk[xk + 3] = 255;
          continue
        }
        const Ck = kk + ek * ik,
          Xk = ik > 2;
        Kk[xk] = dk[Ck], Kk[xk + 1] = dk[Xk ? Ck + 1 : Ck], Kk[xk + 2] = dk[Xk ? Ck + 2 : Ck], Kk[xk + 3] = ik % 2 === 0 ? dk[Ck + ik - 1] : 255
      }
    }
    return {
      width: Ck,
      height: Xk,
      pixels: Kk
    }
  }

  function Uk(kk, ek, Ck, Xk, Sk) {
    let [Tk, wk] = ek, [ik, Gk] = Xk;
    const Vk = new Float64Array(7),
      Yk = (ek, Ck, Xk, Sk) => {
        Vk.fill(0);
        for (let wk = Ck; wk < Sk; wk++)
          for (let Ck = ek; Ck < Xk; Ck++) {
            const ek = 4 * (wk * Tk + Ck),
              Xk = kk[ek + 3];
            Vk[3] += Xk;
            for (let Ck = 0; Ck < 3; Ck++) Vk[Ck] += kk[ek + Ck] * Xk, Vk[4 + Ck] += kk[ek + Ck]
          }
      },
      dk = (kk, ek, Ck) => Math.floor(Math.max(kk, 0) * Ck / ek),
      uk = (kk, ek, Ck) => Math.min(Math.ceil((Math.min(kk, ek - 1) + 1) * Ck / ek), Ck);
    for (let Kk = 0, Qk = 0; Kk < Gk; Kk++) {
      const [kk, ek] = [dk(Kk, Gk, wk), uk(Kk, Gk, wk)];
      for (let Xk = 0; Xk < ik; Xk++, Qk += 4) {
        const [Jk, Pk] = [dk(Xk, ik, Tk), uk(Xk, ik, Tk)], xk = (Pk - Jk) * (ek - kk);
        Yk(Jk, kk, Pk, ek);
        let [ck, Ak] = [Vk[3], 0];
        if (Ck[Qk + 3] = Math.round(ck / xk), 0 === ck) {
          const [kk, ek, Ck] = Vk.subarray(4);
          Sk && (Yk(dk(Xk - 2, ik, Tk), dk(Kk - 2, Gk, wk), uk(Xk + 2, ik, Tk), uk(Kk + 2, Gk, wk)), ck = Vk[3]), 0 === ck && (Vk.set([kk, ek, Ck], 4), [ck, Ak] = [xk, 4])
        }
        for (let kk = 0; kk < 3; kk++) Ck[Qk + kk] = Math.round(Vk[Ak + kk] / ck)
      }
    }
  }
  async function Rk(kk, ek, Ck) {
    const Xk = await yk(kk);
    if (ek) {
      const kk = 4 * Xk.width,
        ek = new Uint8Array(Xk.pixels.length);
      for (let Ck = 0; Ck < Xk.height; Ck++) ek.set(Xk.pixels.subarray(Ck * kk, (Ck + 1) * kk), (Xk.height - 1 - Ck) * kk);
      Xk.pixels = ek
    }
    return function(kk, ek) {
      const {
        width: Ck,
        height: Xk
      } = kk, Sk = 32 - Math.clz32(Math.max(Ck, Xk)), Tk = Array.from({
        length: Sk
      }, ((kk, ek) => [Math.max(Ck >> ek, 1), Math.max(Xk >> ek, 1)])), wk = new Uint8Array(Tk.reduce(((kk, ek) => {
        let [Ck, Xk] = ek;
        return kk + Ck * Xk * 4
      }), 0));
      let ik = kk.pixels,
        Gk = Tk[0],
        Vk = 0;
      for (const [Yk, dk] of Tk.entries()) {
        const kk = wk.subarray(Vk, Vk + dk[0] * dk[1] * 4);
        0 !== Yk || ek ? Uk(ik, Gk, kk, dk, ek) : kk.set(ik), ik = kk, Gk = dk, Vk += kk.length
      }
      return {
        width: Ck,
        height: Xk,
        texels: wk
      }
    }(Xk, Ck)
  }

  function lk(kk, ek, Ck) {
    const Xk = kk.get(ek);
    if (void 0 === Xk) throw new Error(`no ${Ck} was sent for ${ek.slice(0,100)}`);
    return Xk
  }
  const pk = {
      pixelsOf(kk) {
        const ek = new OffscreenCanvas(kk.width, kk.height),
          Ck = ek.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Ck) throw new Error("no 2D context");
        return Ck.drawImage(kk, 0, 0), kk.close(), {
          width: ek.width,
          height: ek.height,
          pixels: Ck.getImageData(0, 0, ek.width, ek.height).data
        }
      },
      async encode(kk, ek) {
        const Ck = new OffscreenCanvas(ek, ek),
          Xk = Ck.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Xk) throw new Error("no 2D context");
        Xk.putImageData(new ImageData(kk, ek, ek), 0, 0);
        const Sk = await Ck.convertToBlob();
        return new Promise(((kk, ek) => {
          const Ck = new FileReader;
          Ck.onload = () => {
            kk(Ck.result)
          }, Ck.onerror = () => {
            var kk;
            ek(null !== (kk = Ck.error) && void 0 !== kk ? kk : new Error("the icon did not encode"))
          }, Ck.readAsDataURL(Sk)
        }))
      }
    },
    nk = globalThis.WorkerGlobalScope;
  void 0 !== nk && globalThis instanceof nk && function(Xk, Sk) {
    const wk = new Map,
      Vk = new Map,
      Yk = (kk, ek, Ck) => {
        (async () => {
          try {
            Xk.postMessage({
              type: "drawn",
              id: kk,
              url: await Sk.encode(Ck(), ek)
            })
          } catch (Tk) {
            Xk.postMessage({
              type: "failed",
              message: String(Tk)
            })
          }
        })()
      };
    Xk.onmessage = xk => {
      let {
        data: Ak
      } = xk;
      if ("texture" === Ak.type) wk.set(Ak.key, Sk.pixelsOf(Ak.bitmap));
      else if ("sheet" === Ak.type) {
        const {
          width: kk,
          pixels: ek
        } = Sk.pixelsOf(Ak.bitmap);
        for (const {
            key: Ck,
            top: Xk,
            size: Sk
          }
          of Ak.cells) wk.set(Ck, {
          width: Sk,
          height: Sk,
          pixels: ek.slice(Xk * kk * 4, (Xk + Sk) * kk * 4)
        })
      } else if ("model" === Ak.type) Vk.set(Ak.name, {
        geometry: Ak.geometry,
        texture: Sk.pixelsOf(Ak.bitmap)
      });
      else if ("draw" === Ak.type) {
        const {
          id: Xk,
          top: Sk,
          left: Gk,
          right: Vk,
          itemType: xk,
          size: yk,
          outlineWidth: Uk
        } = Ak;
        Yk(Xk, yk, (() => function(Xk, Sk, wk, Gk) {
          const Vk = Tk(wk, Gk),
            Yk = Vk * kk,
            uk = Vk * ek,
            Kk = Vk * Ck,
            Qk = Math.max(...Sk.boxes.map((kk => kk[4]))),
            Jk = wk / 2,
            xk = uk + (wk - uk - uk - Qk * Kk) / 2,
            Ak = (kk, ek, Ck) => ({
              x: Jk + (kk - Ck) * Yk,
              y: xk - uk + (kk + Ck) * uk + (Qk - ek) * Kk
            }),
            yk = (kk, ek, Ck, Xk, Tk, wk) => ({
              origin: kk,
              across: {
                x: ek.x - kk.x,
                y: ek.y - kk.y
              },
              down: {
                x: Ck.x - kk.x,
                y: Ck.y - kk.y
              },
              texture: Xk,
              rect: Sk.cropFaces ? Tk : [0, 0, 1, 1],
              shade: wk
            }),
            Uk = new Uint8ClampedArray(wk * wk * 4),
            Rk = new Uint8Array(wk * wk),
            lk = ik;
          for (const [kk, ek, Ck, Tk, ik, dk] of Sk.boxes) {
            const Gk = yk(Ak(Tk, ik, dk), Ak(Tk, ik, Ck), Ak(Tk, ek, dk), Xk.right, Sk.frameEdges ? [0, 1 - ik, Pk, 1 - ek] : [1 - dk, 1 - ik, 1 - Ck, 1 - ek], lk.right),
              Vk = yk(Ak(kk, ik, dk), Ak(Tk, ik, dk), Ak(kk, ek, dk), Xk.left, [kk, 1 - ik, Tk, 1 - ek], lk.left),
              Yk = yk(Ak(kk, ik, Ck), Ak(Tk, ik, Ck), Ak(kk, ik, dk), Xk.top, Sk.frameEdges ? [kk, .96875, Tk, 1] : [kk, Ck, Tk, dk], lk.top);
            for (const kk of [Gk, Vk, Yk]) ck(Uk, Rk, wk, kk)
          }
          return dk(Uk, wk, Gk, (kk => 1 === Rk[kk])), Uk
        }({
          top: lk(wk, Sk, "texture"),
          left: lk(wk, Gk, "texture"),
          right: lk(wk, Vk, "texture")
        }, function(kk) {
          return "SlabBlock" === kk ? Kk : "PaneBlock" === kk ? Jk : "StairsBlock" === kk ? Qk : uk
        }(xk), yk, Uk)))
      } else if ("levels" === Ak.type) {
        const {
          id: kk,
          png: ek,
          flipY: Ck,
          bleed: Sk
        } = Ak;
        Rk(ek, Ck, Sk).then((ek => {
          Xk.postMessage({
            type: "levels",
            id: kk,
            image: ek
          }, [ek.texels.buffer])
        }), (ek => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", ek), Xk.postMessage({
            type: "levels",
            id: kk,
            image: null
          })
        }))
      } else {
        const {
          id: kk,
          name: ek,
          size: Ck,
          outlineWidth: Xk
        } = Ak;
        Yk(kk, Ck, (() => {
          const {
            geometry: kk,
            texture: Sk
          } = lk(Vk, ek, "model");
          return Gk(kk, Sk, Ck, Xk)
        }))
      }
    }, Xk.postMessage({
      type: "started"
    })
  }(globalThis, pk)
})();