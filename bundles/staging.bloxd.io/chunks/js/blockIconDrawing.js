export const id = 2;
export const ids = [2];
export const modules = {
  63953: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      drawBlockIcon: () => Jf,
      drawBlockIconUrl: () => rf,
      getDrawnBlockIcon: () => Uf,
      resetBlockIconDrawingForTests: () => of
    });
    var bf = If(53633);
    const ef = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Lf = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      nf = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      };
    const Ef = 1e-6;

    function af(ff, tf, If, bf) {
      let {
        origin: ef,
        across: Lf,
        down: nf,
        texture: af,
        rect: [df, sf, Df, zf],
        shade: uf
      } = bf;
      const Xf = Lf.x * nf.y - Lf.y * nf.x;
      if (Math.abs(Xf) < 1e-9) return;
      const of = [ef.x, ef.x + Lf.x, ef.x + nf.x, ef.x + Lf.x + nf.x], Cf = [ef.y, ef.y + Lf.y, ef.y + nf.y, ef.y + Lf.y + nf.y], wf = Math.max(0, Math.floor(Math.min(...of))), Uf = Math.min(If - 1, Math.ceil(Math.max(...of))), Jf = Math.max(0, Math.floor(Math.min(...Cf))), rf = Math.min(If - 1, Math.ceil(Math.max(...Cf)));
      for (let Tf = Jf; Tf <= rf; Tf++)
        for (let bf = wf; bf <= Uf; bf++) {
          const of = bf + .5 - ef.x, Cf = Tf + .5 - ef.y, wf = (of * nf.y - Cf * nf.x) / Xf, Uf = (Lf.x * Cf - Lf.y * of) / Xf;
          if (wf < -Ef || wf > 1 + Ef || Uf < -Ef || Uf > 1 + Ef) continue;
          const Jf = Tf * If + bf;
          tf[Jf] = 1;
          const rf = df + Math.min(Math.max(wf, 0), 1) * (Df - df),
            Of = sf + Math.min(Math.max(Uf, 0), 1) * (zf - sf),
            kf = Math.min(af.width - 1, Math.floor(rf * af.width)),
            Kf = 4 * (Math.min(af.height - 1, Math.floor(Of * af.height)) * af.width + kf),
            lf = af.pixels[Kf + 3] / 255;
          if (0 === lf) continue;
          const Bf = 4 * Jf,
            Qf = ff[Bf + 3] / 255 * (1 - lf),
            Yf = lf + Qf;
          for (let tf = 0; tf < 3; tf++) ff[Bf + tf] = (af.pixels[Kf + tf] * uf * lf + ff[Bf + tf] * Qf) / Yf;
          ff[Bf + 3] = 255 * Yf
        }
    }
    var df = If(42249),
      sf = If(37194);
    const Df = new Map,
      zf = new Map,
      uf = new Map,
      Xf = new Map;

    function of() {
      Df.clear(), zf.clear(), uf.clear(), Xf.clear()
    }

    function Cf(ff, tf, If) {
      return `${tf}|${If}|${ff}`
    }

    function wf(ff, tf, If) {
      let bf = ff.get(tf);
      return void 0 === bf && (bf = If().catch((If => {
        throw ff.delete(tf), If
      })), ff.set(tf, bf)), bf
    }

    function Uf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return zf.get(Cf(ff, tf, If))
    }

    function Jf(ff, tf, If, bf) {
      const ef = Cf(ff, tf, If);
      return wf(Df, ef, (async () => {
        const Lf = await Tf(bf(ff), tf, If);
        return zf.set(ef, Lf), Lf
      }))
    }

    function rf(ff, tf, If, bf) {
      return wf(uf, Cf(ff, tf, If), (async () => {
        const ef = bf(ff),
          Lf = await (0, df.b)(ef, tf, If);
        if (null !== Lf) return Lf;
        const nf = await Tf(ef, tf, If);
        return (0, sf.x)("encodeMs", (() => nf.toDataURL()))
      }))
    }
    async function Tf(ff, tf, If) {
      let {
        top: Ef,
        left: df,
        right: Df,
        itemType: zf
      } = ff;
      const [uf, Xf, of] = await Promise.all([Of(Ef), Of(df), Of(Df)]);
      return (0, sf.q)(!1), (0, sf.x)("rasterMs", (() => {
        const ff = function(ff, tf, If, ef) {
            const Lf = (0, bf.e)(If, ef),
              nf = Lf * bf.c.across,
              Ef = Lf * bf.c.down,
              df = Lf * bf.c.up,
              sf = Math.max(...tf.boxes.map((ff => ff[4]))),
              Df = If / 2,
              zf = Ef + (If - Ef - Ef - sf * df) / 2,
              uf = (ff, tf, If) => ({
                x: Df + (ff - If) * nf,
                y: zf - Ef + (ff + If) * Ef + (sf - tf) * df
              }),
              Xf = (ff, If, bf, ef, Lf, nf) => ({
                origin: ff,
                across: {
                  x: If.x - ff.x,
                  y: If.y - ff.y
                },
                down: {
                  x: bf.x - ff.x,
                  y: bf.y - ff.y
                },
                texture: ef,
                rect: tf.cropFaces ? Lf : [0, 0, 1, 1],
                shade: nf
              }),
              of = new Uint8ClampedArray(If * If * 4),
              Cf = new Uint8Array(If * If),
              wf = bf.d;
            for (const [bf, Uf, Jf, rf, Tf, Of] of tf.boxes) {
              const tf = Xf(uf(rf, Tf, Of), uf(rf, Tf, Jf), uf(rf, Uf, Of), ff.right, [1 - Of, 1 - Tf, 1 - Jf, 1 - Uf], wf.right),
                ef = Xf(uf(bf, Tf, Of), uf(rf, Tf, Of), uf(bf, Uf, Of), ff.left, [bf, 1 - Tf, rf, 1 - Uf], wf.left),
                Lf = Xf(uf(bf, Tf, Jf), uf(rf, Tf, Jf), uf(bf, Tf, Of), ff.top, [bf, Jf, rf, Of], wf.top);
              for (const ff of [tf, ef, Lf]) af(of, Cf, If, ff)
            }
            return (0, bf.i)(of, If, ef, (ff => 1 === Cf[ff])), of
          }({
            top: uf,
            left: Xf,
            right: of
          }, function(ff) {
            return "SlabBlock" === ff ? Lf : "StairsBlock" === ff ? nf : ef
          }(zf), tf, If),
          Ef = document.createElement("canvas");
        Ef.width = tf, Ef.height = tf;
        const df = Ef.getContext("2d", {
          willReadFrequently: !0
        });
        if (!df) throw new Error("Failed to get 2D context");
        return df.putImageData(new ImageData(ff, tf, tf), 0, 0), Ef
      }))
    }

    function Of(ff) {
      return wf(Xf, ff, (async () => {
        const tf = await (0, df.e)(ff);
        return (0, sf.x)("textureMs", (() => {
          const ff = document.createElement("canvas");
          ff.width = tf.width, ff.height = tf.height;
          const If = ff.getContext("2d", {
            willReadFrequently: !0
          });
          if (!If) throw new Error("Failed to get 2D context");
          return If.drawImage(tf, 0, 0), {
            width: tf.width,
            height: tf.height,
            pixels: If.getImageData(0, 0, tf.width, tf.height).data
          }
        }))
      }))
    }
  },
  53633: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      d: () => af,
      e: () => nf,
      i: () => zf,
      m: () => df
    });
    const bf = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      ef = .6,
      Lf = {
        width: 2 * bf.across,
        height: 2 * bf.down + bf.up
      };

    function nf(ff, tf) {
      const If = tf > 0 ? tf + 1 : 0,
        nf = ff * ef - tf / bf.across;
      return Math.max(0, Math.min(nf, (ff - 2 * If) / Lf.height))
    }
    const Ef = [15, 15, 15],
      af = {
        top: 1,
        left: .85,
        right: .7
      };

    function df(ff, tf, If, bf) {
      const {
        vertices: ef,
        uvs: Ef,
        indices: af,
        shades: df
      } = ff, sf = function(ff, tf) {
        const If = nf(ff, tf),
          bf = Lf.width * If,
          ef = Lf.height * If;
        return {
          left: (ff - bf) / 2,
          top: (ff - ef) / 2,
          width: bf,
          height: ef
        }
      }(If, bf), Df = new Float32Array(ef.length);
      for (let Lf = 0; Lf < ef.length; Lf += 3) Df[Lf] = sf.left + ef[Lf] * sf.width, Df[Lf + 1] = sf.top + ef[Lf + 1] * sf.height, Df[Lf + 2] = ef[Lf + 2];
      const uf = new Float32Array(If * If).fill(-1 / 0),
        Xf = new Uint8ClampedArray(If * If * 4),
        of = 255 * ff.alphaCutoff;
      for (let Lf = 0; Lf < af.length; Lf += 3) {
        const [ff, bf, ef] = [af[Lf], af[Lf + 1], af[Lf + 2]], [nf, sf, zf] = [3 * ff, 3 * bf, 3 * ef], [Cf, wf, Uf, Jf, rf, Tf] = [Df[nf], Df[nf + 1], Df[sf], Df[sf + 1], Df[zf], Df[zf + 1]], Of = (Uf - Cf) * (Tf - wf) - (rf - Cf) * (Jf - wf);
        if (Math.abs(Of) < 1e-9) continue;
        const kf = df[Lf / 3],
          [Kf, lf, Bf, Qf, Yf, Af] = [Ef[2 * ff], Ef[2 * ff + 1], Ef[2 * bf], Ef[2 * bf + 1], Ef[2 * ef], Ef[2 * ef + 1]],
          Sf = Math.max(0, Math.floor(Math.min(Cf, Uf, rf))),
          Vf = Math.min(If - 1, Math.ceil(Math.max(Cf, Uf, rf))),
          jf = Math.max(0, Math.floor(Math.min(wf, Jf, Tf))),
          Rf = Math.min(If - 1, Math.ceil(Math.max(wf, Jf, Tf)));
        for (let Lf = jf; Lf <= Rf; Lf++)
          for (let ff = Sf; ff <= Vf; ff++) {
            const [bf, ef] = [ff + .5, Lf + .5], Ef = ((bf - Cf) * (Tf - wf) - (rf - Cf) * (ef - wf)) / Of, af = ((Uf - Cf) * (ef - wf) - (bf - Cf) * (Jf - wf)) / Of, df = 1 - Ef - af;
            if (df < 0 || Ef < 0 || af < 0) continue;
            const Sf = df * Df[nf + 2] + Ef * Df[sf + 2] + af * Df[zf + 2],
              Vf = Lf * If + ff;
            if (Sf <= uf[Vf]) continue;
            const jf = Math.max(0, Math.min(tf.width - 1, Math.floor((df * Kf + Ef * Bf + af * Yf) * tf.width))),
              Rf = 4 * (Math.max(0, Math.min(tf.height - 1, Math.floor((df * lf + Ef * Qf + af * Af) * tf.height))) * tf.width + jf);
            tf.pixels[Rf + 3] < of || (uf[Vf] = Sf, Xf[4 * Vf] = tf.pixels[Rf] * kf, Xf[4 * Vf + 1] = tf.pixels[Rf + 1] * kf, Xf[4 * Vf + 2] = tf.pixels[Rf + 2] * kf, Xf[4 * Vf + 3] = 255)
          }
      }
      return zf(Xf, If, bf), Xf
    }
    let sf = NaN,
      Df = new Int32Array(0);

    function zf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tf => 0 !== ff[4 * tf + 3];
      const ef = new Uint8Array(tf * tf);
      for (let Ef = 0; Ef < tf * tf; Ef++) ef[Ef] = bf(Ef) ? 1 : 0;
      const Lf = (ff, If) => ff >= 0 && If >= 0 && ff < tf && If < tf && 0 === ef[If * tf + ff],
        nf = new Float32Array(tf * tf).fill(1 / 0),
        af = function(ff) {
          if (ff !== sf) {
            const tf = Math.ceil(ff + 1),
              If = [];
            for (let bf = -tf; bf <= tf; bf++)
              for (let ef = -tf; ef <= tf; ef++) {
                const tf = ef * ef + bf * bf;
                tf > 0 && tf < (ff + 1) ** 2 && If.push(ef, bf, tf)
              }
            sf = ff, Df = Int32Array.from(If)
          }
          return Df
        }(If);
      for (let Ef = 0; Ef < tf; Ef++)
        for (let ff = 0; ff < tf; ff++) {
          if (1 === ef[Ef * tf + ff] && (Lf(ff - 1, Ef) || Lf(ff + 1, Ef) || Lf(ff, Ef - 1) || Lf(ff, Ef + 1)))
            for (let If = 0; If < af.length; If += 3) {
              const bf = ff + af[If],
                ef = Ef + af[If + 1];
              if (bf >= 0 && ef >= 0 && bf < tf && ef < tf) {
                const ff = ef * tf + bf;
                nf[ff] = Math.min(nf[ff], af[If + 2])
              }
            }
        }
      for (let df = 0; df < tf * tf; df++) 1 !== ef[df] && nf[df] !== 1 / 0 && (ff.set(Ef, 4 * df), ff[4 * df + 3] = Math.round(255 * Math.min(1, If + 1 - Math.sqrt(nf[df]))))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);