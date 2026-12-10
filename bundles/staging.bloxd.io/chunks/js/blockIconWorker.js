(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ff = __webpack_require__.u,
        tf = __webpack_require__.e,
        If = {},
        bf = {};
      __webpack_require__.u = function(tf) {
        return ff(tf) + (If.hasOwnProperty(tf) ? "?" + If[tf] : "")
      }, __webpack_require__.e = function(ef) {
        return tf(ef).catch((function(tf) {
          var Lf = bf.hasOwnProperty(ef) ? bf[ef] : 4;
          if (Lf < 1) {
            var nf = ff(ef);
            if (tf.message = "Loading chunk " + ef + " failed after 4 retries.\n(" + nf + ")", tf.request = nf, If[ef] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete bf[ef]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === tf.code) {
              var Ef = __webpack_require__.miniCssF(ef);
              tf.message = tf.message.replace("Loading chunk", "Loading CSS chunk").replace(nf, Ef), tf.request = Ef, "function" === typeof reportError ? reportError(tf) : console.error(tf);
              var af = [];
              return __webpack_require__.f.j(ef, af), Promise.all(af)
            }
            throw tf
          }
          return new Promise((function(ff) {
            var tf = 4 - Lf + 1;
            setTimeout((function() {
              var tf = "cache-bust=" + Date.now();
              If[ef] = tf, bf[ef] = Lf - 1, ff(__webpack_require__.e(ef))
            }), function(ff) {
              return 500 * Math.pow(2, ff)
            }(tf))
          }))
        }))
      }
    }
  })();
  const ff = Math.SQRT1_2,
    tf = Math.SQRT1_2 / 2,
    If = Math.sqrt(3) / 2,
    bf = 2 * ff,
    ef = 2 * tf + If;

  function Lf(tf, If) {
    const bf = If > 0 ? If + 1 : 0,
      Lf = .6 * tf - If / ff;
    return Math.max(0, Math.min(Lf, (tf - 2 * bf) / ef))
  }
  const nf = [15, 15, 15],
    Ef = {
      top: 1,
      left: .85,
      right: .7
    };

  function af(ff, tf, If, nf) {
    const {
      vertices: Ef,
      uvs: af,
      indices: df,
      shades: sf
    } = ff, zf = function(ff, tf) {
      const If = Lf(ff, tf),
        nf = bf * If,
        Ef = ef * If;
      return {
        left: (ff - nf) / 2,
        top: (ff - Ef) / 2,
        width: nf,
        height: Ef
      }
    }(If, nf), uf = new Float32Array(Ef.length);
    for (let bf = 0; bf < Ef.length; bf += 3) uf[bf] = zf.left + Ef[bf] * zf.width, uf[bf + 1] = zf.top + Ef[bf + 1] * zf.height, uf[bf + 2] = Ef[bf + 2];
    const Xf = new Float32Array(If * If).fill(-1 / 0),
      of = new Uint8ClampedArray(If * If * 4),
      Cf = 255 * ff.alphaCutoff;
    for (let bf = 0; bf < df.length; bf += 3) {
      const [ff, ef, Lf] = [df[bf], df[bf + 1], df[bf + 2]], [nf, Ef, Df] = [3 * ff, 3 * ef, 3 * Lf], [zf, wf, Uf, Jf, rf, Tf] = [uf[nf], uf[nf + 1], uf[Ef], uf[Ef + 1], uf[Df], uf[Df + 1]], Of = (Uf - zf) * (Tf - wf) - (rf - zf) * (Jf - wf);
      if (Math.abs(Of) < 1e-9) continue;
      const kf = sf[bf / 3],
        [Kf, lf, Bf, Qf, Yf, Af] = [af[2 * ff], af[2 * ff + 1], af[2 * ef], af[2 * ef + 1], af[2 * Lf], af[2 * Lf + 1]],
        Sf = Math.max(0, Math.floor(Math.min(zf, Uf, rf))),
        Vf = Math.min(If - 1, Math.ceil(Math.max(zf, Uf, rf))),
        jf = Math.max(0, Math.floor(Math.min(wf, Jf, Tf))),
        Rf = Math.min(If - 1, Math.ceil(Math.max(wf, Jf, Tf)));
      for (let bf = jf; bf <= Rf; bf++)
        for (let ff = Sf; ff <= Vf; ff++) {
          const [ef, Lf] = [ff + .5, bf + .5], af = ((ef - zf) * (Tf - wf) - (rf - zf) * (Lf - wf)) / Of, df = ((Uf - zf) * (Lf - wf) - (ef - zf) * (Jf - wf)) / Of, sf = 1 - af - df;
          if (sf < 0 || af < 0 || df < 0) continue;
          const Sf = sf * uf[nf + 2] + af * uf[Ef + 2] + df * uf[Df + 2],
            Vf = bf * If + ff;
          if (Sf <= Xf[Vf]) continue;
          const jf = Math.max(0, Math.min(tf.width - 1, Math.floor((sf * Kf + af * Bf + df * Yf) * tf.width))),
            Rf = 4 * (Math.max(0, Math.min(tf.height - 1, Math.floor((sf * lf + af * Qf + df * Af) * tf.height))) * tf.width + jf);
          tf.pixels[Rf + 3] < Cf || (Xf[Vf] = Sf, of [4 * Vf] = tf.pixels[Rf] * kf, of [4 * Vf + 1] = tf.pixels[Rf + 1] * kf, of [4 * Vf + 2] = tf.pixels[Rf + 2] * kf, of [4 * Vf + 3] = 255)
        }
    }
    return Df(of, If, nf), of
  }
  let df = NaN,
    sf = new Int32Array(0);

  function Df(ff, tf, If) {
    let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tf => 0 !== ff[4 * tf + 3];
    const ef = new Uint8Array(tf * tf);
    for (let nf = 0; nf < tf * tf; nf++) ef[nf] = bf(nf) ? 1 : 0;
    const Lf = (ff, If) => ff >= 0 && If >= 0 && ff < tf && If < tf && 0 === ef[If * tf + ff],
      Ef = new Float32Array(tf * tf).fill(1 / 0),
      af = function(ff) {
        if (ff !== df) {
          const tf = Math.ceil(ff + 1),
            If = [];
          for (let bf = -tf; bf <= tf; bf++)
            for (let ef = -tf; ef <= tf; ef++) {
              const tf = ef * ef + bf * bf;
              tf > 0 && tf < (ff + 1) ** 2 && If.push(ef, bf, tf)
            }
          df = ff, sf = Int32Array.from(If)
        }
        return sf
      }(If);
    for (let nf = 0; nf < tf; nf++)
      for (let ff = 0; ff < tf; ff++) {
        if (1 === ef[nf * tf + ff] && (Lf(ff - 1, nf) || Lf(ff + 1, nf) || Lf(ff, nf - 1) || Lf(ff, nf + 1)))
          for (let If = 0; If < af.length; If += 3) {
            const bf = ff + af[If],
              ef = nf + af[If + 1];
            if (bf >= 0 && ef >= 0 && bf < tf && ef < tf) {
              const ff = ef * tf + bf;
              Ef[ff] = Math.min(Ef[ff], af[If + 2])
            }
          }
      }
    for (let df = 0; df < tf * tf; df++) 1 !== ef[df] && Ef[df] !== 1 / 0 && (ff.set(nf, 4 * df), ff[4 * df + 3] = Math.round(255 * Math.min(1, If + 1 - Math.sqrt(Ef[df]))))
  }
  const zf = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    uf = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Xf = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    };
  const of = 1e-6;

  function Cf(ff, tf, If, bf) {
    let {
      origin: ef,
      across: Lf,
      down: nf,
      texture: Ef,
      rect: [af, df, sf, Df],
      shade: zf
    } = bf;
    const uf = Lf.x * nf.y - Lf.y * nf.x;
    if (Math.abs(uf) < 1e-9) return;
    const Xf = [ef.x, ef.x + Lf.x, ef.x + nf.x, ef.x + Lf.x + nf.x],
      Cf = [ef.y, ef.y + Lf.y, ef.y + nf.y, ef.y + Lf.y + nf.y],
      wf = Math.max(0, Math.floor(Math.min(...Xf))),
      Uf = Math.min(If - 1, Math.ceil(Math.max(...Xf))),
      Jf = Math.max(0, Math.floor(Math.min(...Cf))),
      rf = Math.min(If - 1, Math.ceil(Math.max(...Cf)));
    for (let Tf = Jf; Tf <= rf; Tf++)
      for (let bf = wf; bf <= Uf; bf++) {
        const Xf = bf + .5 - ef.x,
          Cf = Tf + .5 - ef.y,
          wf = (Xf * nf.y - Cf * nf.x) / uf,
          Uf = (Lf.x * Cf - Lf.y * Xf) / uf;
        if (wf < -of || wf > 1 + of || Uf < -of || Uf > 1 + of) continue;
        const Jf = Tf * If + bf;
        tf[Jf] = 1;
        const rf = af + Math.min(Math.max(wf, 0), 1) * (sf - af),
          Of = df + Math.min(Math.max(Uf, 0), 1) * (Df - df),
          kf = Math.min(Ef.width - 1, Math.floor(rf * Ef.width)),
          Kf = 4 * (Math.min(Ef.height - 1, Math.floor(Of * Ef.height)) * Ef.width + kf),
          lf = Ef.pixels[Kf + 3] / 255;
        if (0 === lf) continue;
        const Bf = 4 * Jf,
          Qf = ff[Bf + 3] / 255 * (1 - lf),
          Yf = lf + Qf;
        for (let tf = 0; tf < 3; tf++) ff[Bf + tf] = (Ef.pixels[Kf + tf] * zf * lf + ff[Bf + tf] * Qf) / Yf;
        ff[Bf + 3] = 255 * Yf
      }
  }

  function wf(ff, tf, If) {
    const bf = ff.get(tf);
    if (void 0 === bf) throw new Error(`no ${If} was sent for ${tf.slice(0,100)}`);
    return bf
  }
  const Uf = {
      pixelsOf(ff) {
        const tf = new OffscreenCanvas(ff.width, ff.height),
          If = tf.getContext("2d");
        if (!If) throw new Error("no 2D context");
        return If.drawImage(ff, 0, 0), ff.close(), {
          width: tf.width,
          height: tf.height,
          pixels: If.getImageData(0, 0, tf.width, tf.height).data
        }
      },
      async encode(ff, tf) {
        const If = new OffscreenCanvas(tf, tf),
          bf = If.getContext("2d");
        if (!bf) throw new Error("no 2D context");
        bf.putImageData(new ImageData(ff, tf, tf), 0, 0);
        const ef = await If.convertToBlob();
        return new Promise(((ff, tf) => {
          const If = new FileReader;
          If.onload = () => {
            ff(If.result)
          }, If.onerror = () => {
            var ff;
            tf(null !== (ff = If.error) && void 0 !== ff ? ff : new Error("the icon did not encode"))
          }, If.readAsDataURL(ef)
        }))
      }
    },
    Jf = globalThis.WorkerGlobalScope;
  void 0 !== Jf && globalThis instanceof Jf && function(bf, ef) {
    const nf = new Map,
      df = new Map,
      sf = (ff, tf, If) => {
        (async () => {
          try {
            bf.postMessage({
              type: "drawn",
              id: ff,
              url: await ef.encode(If(), tf)
            })
          } catch (Lf) {
            bf.postMessage({
              type: "failed",
              message: String(Lf)
            })
          }
        })()
      };
    bf.onmessage = bf => {
      let {
        data: of
      } = bf;
      if ("texture" === of.type) nf.set(of.url, ef.pixelsOf(of.bitmap));
      else if ("model" === of.type) df.set(of.name, {
        geometry: of.geometry,
        texture: ef.pixelsOf(of.bitmap)
      });
      else if ("draw" === of.type) {
        const {
          id: bf,
          top: ef,
          left: af,
          right: df,
          itemType: Uf,
          size: Jf,
          outlineWidth: rf
        } = of;
        sf(bf, Jf, (() => function(bf, ef, nf, af) {
          const df = Lf(nf, af),
            sf = df * ff,
            zf = df * tf,
            uf = df * If,
            Xf = Math.max(...ef.boxes.map((ff => ff[4]))),
            of = nf / 2,
            wf = zf + (nf - zf - zf - Xf * uf) / 2,
            Uf = (ff, tf, If) => ({
              x: of + (ff - If) * sf,
              y: wf - zf + (ff + If) * zf + (Xf - tf) * uf
            }),
            Jf = (ff, tf, If, bf, Lf, nf) => ({
              origin: ff,
              across: {
                x: tf.x - ff.x,
                y: tf.y - ff.y
              },
              down: {
                x: If.x - ff.x,
                y: If.y - ff.y
              },
              texture: bf,
              rect: ef.cropFaces ? Lf : [0, 0, 1, 1],
              shade: nf
            }),
            rf = new Uint8ClampedArray(nf * nf * 4),
            Tf = new Uint8Array(nf * nf),
            Of = Ef;
          for (const [ff, tf, If, Lf, Ef, Df] of ef.boxes) {
            const ef = Jf(Uf(Lf, Ef, Df), Uf(Lf, Ef, If), Uf(Lf, tf, Df), bf.right, [1 - Df, 1 - Ef, 1 - If, 1 - tf], Of.right),
              af = Jf(Uf(ff, Ef, Df), Uf(Lf, Ef, Df), Uf(ff, tf, Df), bf.left, [ff, 1 - Ef, Lf, 1 - tf], Of.left),
              df = Jf(Uf(ff, Ef, If), Uf(Lf, Ef, If), Uf(ff, Ef, Df), bf.top, [ff, If, Lf, Df], Of.top);
            for (const ff of [ef, af, df]) Cf(rf, Tf, nf, ff)
          }
          return Df(rf, nf, af, (ff => 1 === Tf[ff])), rf
        }({
          top: wf(nf, ef, "texture"),
          left: wf(nf, af, "texture"),
          right: wf(nf, df, "texture")
        }, function(ff) {
          return "SlabBlock" === ff ? uf : "StairsBlock" === ff ? Xf : zf
        }(Uf), Jf, rf)))
      } else {
        const {
          id: ff,
          name: tf,
          size: If,
          outlineWidth: bf
        } = of;
        sf(ff, If, (() => {
          const {
            geometry: ff,
            texture: ef
          } = wf(df, tf, "model");
          return af(ff, ef, If, bf)
        }))
      }
    }, bf.postMessage({
      type: "started"
    })
  }(globalThis, Uf)
})();