export const id = 340;
export const ids = [340];
export const modules = {
  53838: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ReadExrDataAsync: () => ut,
      _ExrTextureLoader: () => zt
    });
    var bf = If(41192),
      ef = If(41350),
      Lf = If(41423);
    const nf = 4,
      Ef = 4,
      af = 1,
      df = 2,
      sf = 8,
      Df = 65536,
      zf = Df >> 3,
      uf = 14,
      Xf = 65537,
      of = 1 << uf,
      Cf = of - 1,
      wf = 59,
      Uf = 63,
      Jf = 2 + Uf - wf;
    var rf, Tf;

    function Of(ff, tf) {
      const If = new Uint8Array(ff);
      let bf = 0;
      for (; 0 != If[tf.value + bf];) bf += 1;
      const ef = (new TextDecoder).decode(If.slice(tf.value, tf.value + bf));
      return tf.value = tf.value + bf + 1, ef
    }

    function kf(ff, tf) {
      const If = ff.getInt32(tf.value, !0);
      return tf.value += nf, If
    }

    function Kf(ff, tf) {
      const If = ff.getUint32(tf.value, !0);
      return tf.value += nf, If
    }

    function lf(ff, tf) {
      const If = ff.getUint8(tf.value);
      return tf.value += af, If
    }

    function Bf(ff, tf) {
      const If = ff.getUint16(tf.value, !0);
      return tf.value += df, If
    }

    function Qf(ff, tf) {
      const If = ff[tf.value];
      return tf.value += af, If
    }

    function Yf(ff, tf) {
      let If;
      return If = "getBigInt64" in DataView.prototype ? Number(ff.getBigInt64(tf.value, !0)) : ff.getUint32(tf.value + 4, !0) + Number(ff.getUint32(tf.value, !0) << 32), tf.value += sf, If
    }

    function Af(ff, tf) {
      const If = ff.getFloat32(tf.value, !0);
      return tf.value += Ef, If
    }

    function Sf(ff, tf) {
      return (0, Lf.d)(Bf(ff, tf))
    }

    function Vf(ff, tf) {
      return (0, Lf.h)((0, ef.b)(Af(ff, tf), -Lf.f, Lf.f))
    }

    function jf(ff, tf, If, bf) {
      switch (If) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ff, tf, If) {
            const bf = (new TextDecoder).decode(new Uint8Array(ff).slice(tf.value, tf.value + If));
            return tf.value = tf.value + If, bf
          }(ff.buffer, tf, bf);
        case "chlist":
          return function(ff, tf, If) {
            const bf = tf.value,
              ef = [];
            for (; tf.value < bf + If - 1;) {
              const If = Of(ff.buffer, tf),
                bf = kf(ff, tf),
                Lf = lf(ff, tf);
              tf.value += 3;
              const nf = kf(ff, tf),
                Ef = kf(ff, tf);
              ef.push({
                name: If,
                pixelType: bf,
                pLinear: Lf,
                xSampling: nf,
                ySampling: Ef
              })
            }
            return tf.value += 1, ef
          }(ff, tf, bf);
        case "chromaticities":
          return function(ff, tf) {
            return {
              redX: Af(ff, tf),
              redY: Af(ff, tf),
              greenX: Af(ff, tf),
              greenY: Af(ff, tf),
              blueX: Af(ff, tf),
              blueY: Af(ff, tf),
              whiteX: Af(ff, tf),
              whiteY: Af(ff, tf)
            }
          }(ff, tf);
        case "compression":
          return function(ff, tf) {
            return lf(ff, tf)
          }(ff, tf);
        case "box2i":
          return function(ff, tf) {
            return {
              xMin: kf(ff, tf),
              yMin: kf(ff, tf),
              xMax: kf(ff, tf),
              yMax: kf(ff, tf)
            }
          }(ff, tf);
        case "lineOrder":
          return function(ff, tf) {
            const If = lf(ff, tf);
            return Tf[If]
          }(ff, tf);
        case "float":
          return Af(ff, tf);
        case "v2f":
          return function(ff, tf) {
            return [Af(ff, tf), Af(ff, tf)]
          }(ff, tf);
        case "v3f":
          return function(ff, tf) {
            return [Af(ff, tf), Af(ff, tf), Af(ff, tf)]
          }(ff, tf);
        case "int":
          return kf(ff, tf);
        case "rational":
          return function(ff, tf) {
            return [kf(ff, tf), Kf(ff, tf)]
          }(ff, tf);
        case "timecode":
          return function(ff, tf) {
            return [Kf(ff, tf), Kf(ff, tf)]
          }(ff, tf);
        case "preview":
          return tf.value += bf, "skipped";
        default:
          return void(tf.value += bf)
      }
    }

    function Rf(ff) {
      for (let tf = 1; tf < ff.length; tf++) {
        const If = ff[tf - 1] + ff[tf] - 128;
        ff[tf] = If
      }
    }

    function Pf(ff, tf) {
      let If = 0,
        bf = Math.floor((ff.length + 1) / 2),
        ef = 0;
      const Lf = ff.length - 1;
      for (; !(ef > Lf) && (tf[ef++] = ff[If++], !(ef > Lf));) tf[ef++] = ff[bf++]
    }! function(ff) {
      ff[ff.NO_COMPRESSION = 0] = "NO_COMPRESSION", ff[ff.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ff[ff.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ff[ff.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ff[ff.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ff[ff.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(rf || (rf = {})),
    function(ff) {
      ff[ff.INCREASING_Y = 0] = "INCREASING_Y", ff[ff.DECREASING_Y = 1] = "DECREASING_Y"
    }(Tf || (Tf = {}));
    const yf = 20000630;

    function mf(ff, tf) {
      if (ff.getUint32(0, !0) != yf) throw new Error("Incorrect OpenEXR format");
      const If = ff.getUint8(4),
        ef = ff.getUint8(5),
        Lf = {
          singleTile: !!(2 & ef),
          longName: !!(4 & ef),
          deepFormat: !!(8 & ef),
          multiPart: !!(16 & ef)
        };
      tf.value = 8;
      const nf = {};
      let Ef = !0;
      for (; Ef;) {
        const If = Of(ff.buffer, tf);
        if (If) {
          const ef = Of(ff.buffer, tf),
            Lf = jf(ff, tf, ef, Kf(ff, tf));
          void 0 === Lf ? bf.c.Warn(`Unknown header attribute type ${ef}'.`) : nf[If] = Lf
        } else Ef = !1
      }
      if (0 != (-5 & ef)) throw new Error("Unsupported file format");
      return {
        version: If,
        spec: Lf,
        ...nf
      }
    }
    const hf = 32768,
      vf = 65535;

    function Nf(ff, tf, If, bf, ef) {
      for (; If < ff;) tf = tf << 8 | Qf(bf, ef), If += 8;
      return {
        l: tf >> (If -= ff) & (1 << ff) - 1,
        c: tf,
        lc: If
      }
    }

    function Gf(ff, tf, If, bf) {
      return {
        c: ff = ff << 8 | Qf(If, bf),
        lc: tf += 8
      }
    }

    function Zf(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      if (ff == tf) {
        if (bf < 8) {
          const ff = Gf(If, bf, ef, Lf);
          If = ff.c, bf = ff.lc
        }
        let ff = If >> (bf -= 8);
        if (ff = new Uint8Array([ff])[0], Ef.value + ff > af) return null;
        const tf = nf[Ef.value - 1];
        for (; ff-- > 0;) nf[Ef.value++] = tf
      } else {
        if (!(Ef.value < af)) return null;
        nf[Ef.value++] = ff
      }
      return {
        c: If,
        lc: bf
      }
    }
    const xf = new Array(59);

    function Mf(ff, tf, If, bf, ef, Lf) {
      const nf = tf;
      let Ef = 0,
        af = 0;
      for (; bf <= ef; bf++) {
        if (nf.value - tf.value > If) return;
        let df = Nf(6, Ef, af, ff, nf);
        const sf = df.l;
        if (Ef = df.c, af = df.lc, Lf[bf] = sf, sf == Uf) {
          if (nf.value - tf.value > If) throw new Error("Error in HufUnpackEncTable");
          df = Nf(8, Ef, af, ff, nf);
          let sf = df.l + Jf;
          if (Ef = df.c, af = df.lc, bf + sf > ef + 1) throw new Error("Error in HufUnpackEncTable");
          for (; sf--;) Lf[bf++] = 0;
          bf--
        } else if (sf >= wf) {
          let ff = sf - wf + 2;
          if (bf + ff > ef + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ff--;) Lf[bf++] = 0;
          bf--
        }
      }! function(ff) {
        for (let If = 0; If <= 58; ++If) xf[If] = 0;
        for (let If = 0; If < Xf; ++If) xf[ff[If]] += 1;
        let tf = 0;
        for (let If = 58; If > 0; --If) {
          const ff = tf + xf[If] >> 1;
          xf[If] = tf, tf = ff
        }
        for (let If = 0; If < Xf; ++If) {
          const tf = ff[If];
          tf > 0 && (ff[If] = tf | xf[tf]++ << 6)
        }
      }(Lf)
    }

    function Wf(ff) {
      return 63 & ff
    }

    function qf(ff) {
      return ff >> 6
    }

    function gf(ff, tf, If, bf, ef, Lf) {
      const nf = If.value,
        Ef = Kf(tf, If),
        af = Kf(tf, If);
      If.value += 4;
      const df = Kf(tf, If);
      if (If.value += 4, Ef < 0 || Ef >= Xf || af < 0 || af >= Xf) throw new Error("Wrong HUF_ENCSIZE");
      const sf = new Array(Xf),
        Df = new Array(of);
      ! function(ff) {
        for (let tf = 0; tf < of; tf++) ff[tf] = {}, ff[tf].len = 0, ff[tf].lit = 0, ff[tf].p = null
      }(Df);
      if (Mf(ff, If, bf - (If.value - nf), Ef, af, sf), df > 8 * (bf - (If.value - nf))) throw new Error("Wrong hufUncompress");
      ! function(ff, tf, If, bf) {
        for (; tf <= If; tf++) {
          const If = qf(ff[tf]),
            ef = Wf(ff[tf]);
          if (If >> ef) throw new Error("Invalid table entry");
          if (ef > uf) {
            const ff = bf[If >> ef - uf];
            if (ff.len) throw new Error("Invalid table entry");
            if (ff.lit++, ff.p) {
              const tf = ff.p;
              ff.p = new Array(ff.lit);
              for (let If = 0; If < ff.lit - 1; ++If) ff.p[If] = tf[If]
            } else ff.p = new Array(1);
            ff.p[ff.lit - 1] = tf
          } else if (ef) {
            let ff = 0;
            for (let Lf = 1 << uf - ef; Lf > 0; Lf--) {
              const Lf = bf[(If << uf - ef) + ff];
              if (Lf.len || Lf.p) throw new Error("Invalid table entry");
              Lf.len = ef, Lf.lit = tf, ff++
            }
          }
        }
      }(sf, Ef, af, Df),
      function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        let df = 0,
          sf = 0;
        const Df = nf,
          zf = Math.trunc(bf.value + (ef + 7) / 8);
        for (; bf.value < zf;) {
          let ef = Gf(df, sf, If, bf);
          for (df = ef.c, sf = ef.lc; sf >= uf;) {
            const nf = tf[df >> sf - uf & Cf];
            if (nf.len) {
              sf -= nf.len;
              const ff = Zf(nf.lit, Lf, df, sf, If, bf, Ef, af, Df);
              ff && (df = ff.c, sf = ff.lc)
            } else {
              if (!nf.p) throw new Error("hufDecode issues");
              let tf;
              for (tf = 0; tf < nf.lit; tf++) {
                const uf = Wf(ff[nf.p[tf]]);
                for (; sf < uf && bf.value < zf;) ef = Gf(df, sf, If, bf), df = ef.c, sf = ef.lc;
                if (sf >= uf && qf(ff[nf.p[tf]]) == (df >> sf - uf & (1 << uf) - 1)) {
                  sf -= uf;
                  const ff = Zf(nf.p[tf], Lf, df, sf, If, bf, Ef, af, Df);
                  ff && (df = ff.c, sf = ff.lc);
                  break
                }
              }
              if (tf == nf.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Xf = 8 - ef & 7;
        for (df >>= Xf, sf -= Xf; sf > 0;) {
          const ff = tf[df << uf - sf & Cf];
          if (!ff.len) throw new Error("HufDecode issues");
          {
            sf -= ff.len;
            const tf = Zf(ff.lit, Lf, df, sf, If, bf, Ef, af, Df);
            tf && (df = tf.c, sf = tf.lc)
          }
        }
      }(sf, Df, ff, If, df, af, Lf, ef, {
        value: 0
      })
    }

    function pf(ff) {
      return 65535 & ff
    }

    function Ff(ff) {
      const tf = pf(ff);
      return tf > 32767 ? tf - 65536 : tf
    }

    function Hf(ff, tf) {
      const If = Ff(ff),
        bf = Ff(tf),
        ef = If + (1 & bf) + (bf >> 1);
      return {
        a: ef,
        b: ef - bf
      }
    }

    function ft(ff, tf) {
      const If = pf(ff),
        bf = pf(tf),
        ef = If - (bf >> 1) & vf;
      return {
        a: bf + ef - hf & vf,
        b: ef
      }
    }

    function tt(ff, tf, If, bf, ef, Lf, nf) {
      const Ef = nf < 16384,
        af = If > ef ? ef : If;
      let df, sf, Df = 1;
      for (; Df <= af;) Df <<= 1;
      for (Df >>= 1, df = Df, Df >>= 1; Df >= 1;) {
        sf = 0;
        const nf = sf + Lf * (ef - df),
          af = Lf * Df,
          zf = Lf * df,
          uf = bf * Df,
          Xf = bf * df;
        let of, Cf, wf, Uf;
        for (; sf <= nf; sf += zf) {
          let ef = sf;
          const Lf = sf + bf * (If - df);
          for (; ef <= Lf; ef += Xf) {
            const If = ef + uf,
              bf = ef + af,
              Lf = bf + uf;
            if (Ef) {
              let nf = Hf(ff[ef + tf], ff[bf + tf]);
              of = nf.a, wf = nf.b, nf = Hf(ff[If + tf], ff[Lf + tf]), Cf = nf.a, Uf = nf.b, nf = Hf(of, Cf), ff[ef + tf] = nf.a, ff[If + tf] = nf.b, nf = Hf(wf, Uf), ff[bf + tf] = nf.a, ff[Lf + tf] = nf.b
            } else {
              let nf = ft(ff[ef + tf], ff[bf + tf]);
              of = nf.a, wf = nf.b, nf = ft(ff[If + tf], ff[Lf + tf]), Cf = nf.a, Uf = nf.b, nf = ft(of, Cf), ff[ef + tf] = nf.a, ff[If + tf] = nf.b, nf = ft(wf, Uf), ff[bf + tf] = nf.a, ff[Lf + tf] = nf.b
            }
          }
          if (If & Df) {
            const If = ef + af;
            let bf;
            bf = Ef ? Hf(ff[ef + tf], ff[If + tf]) : ft(ff[ef + tf], ff[If + tf]), of = bf.a, ff[If + tf] = bf.b, ff[ef + tf] = of
          }
        }
        if (ef & Df) {
          let ef = sf;
          const Lf = sf + bf * (If - df);
          for (; ef <= Lf; ef += Xf) {
            const If = ef + uf;
            let bf;
            bf = Ef ? Hf(ff[ef + tf], ff[If + tf]) : ft(ff[ef + tf], ff[If + tf]), of = bf.a, ff[If + tf] = bf.b, ff[ef + tf] = of
          }
        }
        df = Df, Df >>= 1
      }
      return sf
    }

    function It(ff) {
      return new DataView(ff.array.buffer, ff.offset.value, ff.size)
    }

    function bt(ff) {
      const tf = ff.viewer.buffer.slice(ff.offset.value, ff.offset.value + ff.size),
        If = new Uint8Array(function(ff) {
          let tf = ff.byteLength;
          const If = [];
          let bf = 0;
          const ef = new DataView(ff);
          for (; tf > 0;) {
            const ff = ef.getInt8(bf++);
            if (ff < 0) {
              const Lf = -ff;
              tf -= Lf + 1;
              for (let ff = 0; ff < Lf; ff++) If.push(ef.getUint8(bf++))
            } else {
              const Lf = ff;
              tf -= 2;
              const nf = ef.getUint8(bf++);
              for (let ff = 0; ff < Lf + 1; ff++) If.push(nf)
            }
          }
          return If
        }(tf)),
        bf = new Uint8Array(If.length);
      return Rf(If), Pf(If, bf), new DataView(bf.buffer)
    }

    function et(ff) {
      const tf = ff.array.slice(ff.offset.value, ff.offset.value + ff.size),
        If = fflate.unzlibSync(tf),
        bf = new Uint8Array(If.length);
      return Rf(If), Pf(If, bf), new DataView(bf.buffer)
    }

    function Lt(ff) {
      const tf = ff.array.slice(ff.offset.value, ff.offset.value + ff.size),
        If = fflate.unzlibSync(tf),
        bf = ff.lines * ff.channels * ff.width,
        ef = 1 == ff.type ? new Uint16Array(bf) : new Uint32Array(bf);
      let Lf = 0,
        nf = 0;
      const Ef = new Array(4);
      for (let af = 0; af < ff.lines; af++)
        for (let tf = 0; tf < ff.channels; tf++) {
          let tf = 0;
          switch (ff.type) {
            case 1:
              Ef[0] = Lf, Ef[1] = Ef[0] + ff.width, Lf = Ef[1] + ff.width;
              for (let bf = 0; bf < ff.width; ++bf) {
                tf += If[Ef[0]++] << 8 | If[Ef[1]++], ef[nf] = tf, nf++
              }
              break;
            case 2:
              Ef[0] = Lf, Ef[1] = Ef[0] + ff.width, Ef[2] = Ef[1] + ff.width, Lf = Ef[2] + ff.width;
              for (let bf = 0; bf < ff.width; ++bf) {
                tf += If[Ef[0]++] << 24 | If[Ef[1]++] << 16 | If[Ef[2]++] << 8, ef[nf] = tf, nf++
              }
          }
        }
      return new DataView(ef.buffer)
    }

    function nt(ff) {
      const tf = ff.viewer,
        If = {
          value: ff.offset.value
        },
        bf = new Uint16Array(ff.width * ff.scanlineBlockSize * (ff.channels * ff.type)),
        ef = new Uint8Array(zf);
      let Lf = 0;
      const nf = new Array(ff.channels);
      for (let df = 0; df < ff.channels; df++) nf[df] = {}, nf[df].start = Lf, nf[df].end = nf[df].start, nf[df].nx = ff.width, nf[df].ny = ff.lines, nf[df].size = ff.type, Lf += nf[df].nx * nf[df].ny * nf[df].size;
      const Ef = Bf(tf, If),
        af = Bf(tf, If);
      if (af >= zf) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Ef <= af)
        for (let df = 0; df < af - Ef + 1; df++) ef[df + Ef] = lf(tf, If);
      const sf = new Uint16Array(Df),
        uf = function(ff, tf) {
          let If = 0;
          for (let ef = 0; ef < Df; ++ef)(0 == ef || ff[ef >> 3] & 1 << (7 & ef)) && (tf[If++] = ef);
          const bf = If - 1;
          for (; If < Df;) tf[If++] = 0;
          return bf
        }(ef, sf),
        Xf = Kf(tf, If);
      gf(ff.array, tf, If, Xf, bf, Lf);
      for (let df = 0; df < ff.channels; ++df) {
        const ff = nf[df];
        for (let tf = 0; tf < nf[df].size; ++tf) tt(bf, ff.start + tf, ff.nx, ff.size, ff.ny, ff.nx * ff.size, uf)
      }! function(ff, tf, If) {
        for (let bf = 0; bf < If; ++bf) tf[bf] = ff[tf[bf]]
      }(sf, bf, Lf);
      let of = 0;
      const Cf = new Uint8Array(bf.buffer.byteLength);
      for (let Df = 0; Df < ff.lines; Df++)
        for (let tf = 0; tf < ff.channels; tf++) {
          const ff = nf[tf],
            If = ff.nx * ff.size,
            ef = new Uint8Array(bf.buffer, ff.end * df, If * df);
          Cf.set(ef, of), of += If * df, ff.end += If
        }
      return new DataView(Cf.buffer)
    }
    var Et, dt = If(41438);
    ! function(ff) {
      ff[ff.Float = 0] = "Float", ff[ff.HalfFloat = 1] = "HalfFloat"
    }(Et || (Et = {}));
    class ct {}
    async function st(ff, tf, If, bf) {
      const ef = {
        size: 0,
        viewer: tf,
        array: new Uint8Array(tf.buffer),
        offset: If,
        width: ff.dataWindow.xMax - ff.dataWindow.xMin + 1,
        height: ff.dataWindow.yMax - ff.dataWindow.yMin + 1,
        channels: ff.channels.length,
        channelLineOffsets: {},
        scanOrder: () => 0,
        bytesPerLine: 0,
        outLineWidth: 0,
        lines: 0,
        scanlineBlockSize: 0,
        inputSize: null,
        type: 0,
        uncompress: null,
        getter: () => 0,
        format: 5,
        outputChannels: 0,
        decodeChannels: {},
        blockCount: null,
        byteArray: null,
        linearSpace: !1,
        textureType: 0
      };
      switch (ff.compression) {
        case rf.NO_COMPRESSION:
          ef.lines = 1, ef.uncompress = It;
          break;
        case rf.RLE_COMPRESSION:
          ef.lines = 1, ef.uncompress = bt;
          break;
        case rf.ZIPS_COMPRESSION:
          ef.lines = 1, ef.uncompress = et, await dt.d.LoadScriptAsync(ct.FFLATEUrl);
          break;
        case rf.ZIP_COMPRESSION:
          ef.lines = 16, ef.uncompress = et, await dt.d.LoadScriptAsync(ct.FFLATEUrl);
          break;
        case rf.PIZ_COMPRESSION:
          ef.lines = 32, ef.uncompress = nt;
          break;
        case rf.PXR24_COMPRESSION:
          ef.lines = 16, ef.uncompress = Lt, await dt.d.LoadScriptAsync(ct.FFLATEUrl);
          break;
        default:
          throw new Error(rf[ff.compression] + " is unsupported")
      }
      ef.scanlineBlockSize = ef.lines;
      const Lf = {};
      for (const Ef of ff.channels) switch (Ef.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Lf[Ef.name] = !0, ef.type = Ef.pixelType
      }
      let nf = !1;
      if (Lf.R && Lf.G && Lf.B && Lf.A) ef.outputChannels = 4, ef.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Lf.R && Lf.G && Lf.B) nf = !0, ef.outputChannels = 4, ef.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Lf.R && Lf.G) ef.outputChannels = 2, ef.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Lf.R) ef.outputChannels = 1, ef.decodeChannels = {
        R: 0
      };
      else {
        if (!Lf.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        ef.outputChannels = 1, ef.decodeChannels = {
          Y: 0
        }
      }
      if (1 === ef.type) switch (bf) {
        case Et.Float:
          ef.getter = Sf, ef.inputSize = df;
          break;
        case Et.HalfFloat:
          ef.getter = Bf, ef.inputSize = df
      } else {
        if (2 !== ef.type) throw new Error("Unsupported pixelType " + ef.type + " for " + ff.compression);
        switch (bf) {
          case Et.Float:
            ef.getter = Af, ef.inputSize = Ef;
            break;
          case Et.HalfFloat:
            ef.getter = Vf, ef.inputSize = Ef
        }
      }
      ef.blockCount = ef.height / ef.scanlineBlockSize;
      for (let Ef = 0; Ef < ef.blockCount; Ef++) Yf(tf, If);
      const af = ef.width * ef.height * ef.outputChannels;
      switch (bf) {
        case Et.Float:
          ef.byteArray = new Float32Array(af), ef.textureType = 1, nf && ef.byteArray.fill(1, 0, af);
          break;
        case Et.HalfFloat:
          ef.byteArray = new Uint16Array(af), ef.textureType = 2, nf && ef.byteArray.fill(15360, 0, af);
          break;
        default:
          throw new Error("Unsupported type: " + bf)
      }
      let sf = 0;
      for (const Ef of ff.channels) void 0 !== ef.decodeChannels[Ef.name] && (ef.channelLineOffsets[Ef.name] = sf * ef.width), sf += 2 * Ef.pixelType;
      return ef.bytesPerLine = ef.width * sf, ef.outLineWidth = ef.width * ef.outputChannels, "INCREASING_Y" === ff.lineOrder ? ef.scanOrder = ff => ff : ef.scanOrder = ff => ef.height - 1 - ff, 4 == ef.outputChannels ? (ef.format = 5, ef.linearSpace = !0) : (ef.format = 6, ef.linearSpace = !1), ef
    }

    function Dt(ff, tf, If, bf) {
      const ef = {
        value: 0
      };
      for (let Lf = 0; Lf < ff.height / ff.scanlineBlockSize; Lf++) {
        const nf = kf(If, bf) - tf.dataWindow.yMin;
        ff.size = Kf(If, bf), ff.lines = nf + ff.scanlineBlockSize > ff.height ? ff.height - nf : ff.scanlineBlockSize;
        const Ef = ff.size < ff.lines * ff.bytesPerLine && ff.uncompress ? ff.uncompress(ff) : It(ff);
        bf.value += ff.size;
        for (let If = 0; If < ff.scanlineBlockSize; If++) {
          const bf = Lf * ff.scanlineBlockSize,
            nf = If + ff.scanOrder(bf);
          if (nf >= ff.height) continue;
          const af = If * ff.bytesPerLine,
            df = (ff.height - 1 - nf) * ff.outLineWidth;
          for (let If = 0; If < ff.channels; If++) {
            const bf = tf.channels[If].name,
              Lf = ff.channelLineOffsets[bf],
              nf = ff.decodeChannels[bf];
            if (void 0 !== nf) {
              ef.value = af + Lf;
              for (let tf = 0; tf < ff.width; tf++) {
                const If = df + tf * ff.outputChannels + nf;
                ff.byteArray && (ff.byteArray[If] = ff.getter(Ef, ef))
              }
            }
          }
        }
      }
    }
    ct.DefaultOutputType = Et.HalfFloat, ct.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class zt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ff, tf, If, bf, ef) {
        throw ".exr not supported in Cube."
      }
      loadData(ff, tf, If) {
        const ef = new DataView(ff.buffer),
          Lf = {
            value: 0
          },
          nf = mf(ef, Lf);
        st(nf, ef, Lf, ct.DefaultOutputType).then((ff => {
          Dt(ff, nf, ef, Lf);
          const bf = nf.dataWindow.xMax - nf.dataWindow.xMin + 1,
            Ef = nf.dataWindow.yMax - nf.dataWindow.yMin + 1;
          If(bf, Ef, tf.generateMipMaps, !1, (() => {
            const If = tf.mC();
            tf.format = nf.format, tf.type = ff.textureType, tf.invertY = !1, tf._gammaSpace = !nf.linearSpace, ff.byteArray && If._uploadDataToTextureDirectly(tf, ff.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ff => {
          bf.c.Error("Failed to load EXR texture: ", ff)
        }))
      }
    }
    async function ut(ff) {
      const tf = new DataView(ff),
        If = {
          value: 0
        },
        ef = mf(tf, If);
      try {
        const ff = await st(ef, tf, If, Et.Float);
        return Dt(ff, ef, tf, If), ff.byteArray ? {
          width: ef.dataWindow.xMax - ef.dataWindow.xMin + 1,
          height: ef.dataWindow.yMax - ef.dataWindow.yMin + 1,
          data: new Float32Array(ff.byteArray)
        } : (bf.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Lf) {
        bf.c.Error("Failed to load EXR data: ", Lf)
      }
      return {
        width: 0,
        height: 0,
        data: null
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);