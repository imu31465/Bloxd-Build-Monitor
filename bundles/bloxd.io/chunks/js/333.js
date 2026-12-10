export const id = 333;
export const ids = [332, 333];
export const modules = {
  53787: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      _DDSTextureLoader: () => Lf
    });
    var bf = If(41327),
      ef = If(53768);
    class Lf {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ff, tf, If, Lf) {
        const nf = tf.mC();
        let Ef, af = !1,
          df = 1e3;
        if (Array.isArray(ff))
          for (let bf = 0; bf < ff.length; bf++) {
            const If = ff[bf];
            Ef = ef.DDSTools.GetDDSInfo(If), tf.width = Ef.width, tf.height = Ef.height, af = (Ef.isRGB || Ef.isLuminance || Ef.mipmapCount > 1) && tf.generateMipMaps, nf._unpackFlipY(Ef.isCompressed), ef.DDSTools.UploadDDSLevels(nf, tf, If, Ef, af, 6, -1, bf), Ef.isFourCC || 1 !== Ef.mipmapCount ? df = Ef.mipmapCount - 1 : nf.generateMipMapsForCubemap(tf)
          } else {
            const Lf = ff;
            Ef = ef.DDSTools.GetDDSInfo(Lf), tf.width = Ef.width, tf.height = Ef.height, If && (Ef.sphericalPolynomial = new bf.e), af = (Ef.isRGB || Ef.isLuminance || Ef.mipmapCount > 1) && tf.generateMipMaps, nf._unpackFlipY(Ef.isCompressed), ef.DDSTools.UploadDDSLevels(nf, tf, Lf, Ef, af, 6), Ef.isFourCC || 1 !== Ef.mipmapCount ? df = Ef.mipmapCount - 1 : nf.generateMipMapsForCubemap(tf, !1)
          }
        nf._setCubeMapTextureParams(tf, af, df), tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), Lf && Lf({
          isDDS: !0,
          width: tf.width,
          info: Ef,
          data: ff,
          texture: tf
        })
      }
      loadData(ff, tf, If) {
        const bf = ef.DDSTools.GetDDSInfo(ff),
          Lf = (bf.isRGB || bf.isLuminance || bf.mipmapCount > 1) && tf.generateMipMaps && Math.max(bf.width, bf.height) >> bf.mipmapCount - 1 === 1;
        If(bf.width, bf.height, Lf, bf.isFourCC, (() => {
          ef.DDSTools.UploadDDSLevels(tf.mC(), tf, ff, bf, Lf, 1)
        }))
      }
    }
  },
  53772: (ff, tf, If) => {
    If.d(tf, {
      c: () => df
    });
    var bf = If(41332),
      ef = If(41350),
      Lf = If(41327),
      nf = If(41339),
      Ef = If(41393);
    class af {
      constructor(ff, tf, If, bf) {
        this.name = ff, this.worldAxisForNormal = tf, this.worldAxisForFileX = If, this.worldAxisForFileY = bf
      }
    }
    class df {
      static _NearestPow2Floor(ff) {
        return ff <= 1 ? 1 : 1 << Math.floor(Math.log2(ff))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ff) {
        if (!ff.isCube) return null;
        ff.pW()?.mC().flushFramebuffer();
        const tf = ff.getSize().width,
          If = ff._sphericalPolynomialTargetSize,
          bf = If > 0 ? this._NearestPow2Floor(If) : 0,
          ef = !ff.noMipmap && !0 === ff._texture?.generateMipMaps,
          Lf = bf > 0 && bf < tf && ef,
          nf = Lf ? Math.max(0, Math.round(Math.log2(tf / bf))) : 0,
          Ef = Lf ? Math.max(1, Math.floor(tf / Math.pow(2, nf))) : tf,
          af = ff.readPixels(0, nf, void 0, !1),
          df = ff.readPixels(1, nf, void 0, !1);
        let sf, Df;
        ff.isRenderTarget ? (sf = ff.readPixels(3, nf, void 0, !1), Df = ff.readPixels(2, nf, void 0, !1)) : (sf = ff.readPixels(2, nf, void 0, !1), Df = ff.readPixels(3, nf, void 0, !1));
        const zf = ff.readPixels(4, nf, void 0, !1),
          uf = ff.readPixels(5, nf, void 0, !1),
          Xf = ff.gammaSpace,
          of = bf > 0 && bf < tf && !Lf;
        return new Promise((ff => {
          Promise.all([df, af, sf, Df, zf, uf]).then((If => {
            let [ef, Lf, nf, af, df, sf] = If, Df = Ef;
            if (of) {
              const ff = 4;
              ef = this._DownsampleFace(ef, tf, bf, ff), Lf = this._DownsampleFace(Lf, tf, bf, ff), nf = this._DownsampleFace(nf, tf, bf, ff), af = this._DownsampleFace(af, tf, bf, ff), df = this._DownsampleFace(df, tf, bf, ff), sf = this._DownsampleFace(sf, tf, bf, ff), Df = bf
            }
            const zf = {
              size: Df,
              right: Lf,
              left: ef,
              up: nf,
              down: af,
              front: df,
              back: sf,
              format: 5,
              type: ef instanceof Float32Array ? 1 : 0,
              gammaSpace: Xf
            };
            ff(this.ConvertCubeMapToSphericalPolynomial(zf))
          }))
        }))
      }
      static _AreaElement(ff, tf) {
        return Math.atan2(ff * tf, Math.sqrt(ff * ff + tf * tf + 1))
      }
      static _DownsampleFace(ff, tf, If, bf) {
        const ef = ff instanceof Float32Array ? ff : Float32Array.from(ff),
          Lf = If * If * bf,
          nf = new Float32Array(Lf),
          Ef = tf / If,
          af = 1 / (Ef * Ef);
        for (let sf = 0; sf < If; sf++) {
          const ff = Math.floor(sf * Ef),
            Lf = Math.floor((sf + 1) * Ef);
          for (let df = 0; df < If; df++) {
            const Df = Math.floor(df * Ef),
              zf = Math.floor((df + 1) * Ef),
              uf = (sf * If + df) * bf;
            for (let If = 0; If < bf; If++) {
              let Ef = 0;
              for (let nf = ff; nf < Lf; nf++)
                for (let ff = Df; ff < zf; ff++) Ef += ef[(nf * tf + ff) * bf + If];
              nf[uf + If] = Ef * af
            }
          }
        }
        if (ff instanceof Float32Array) return nf;
        const df = new(0, ff.constructor)(Lf);
        for (let sf = 0; sf < Lf; sf++) df[sf] = nf[sf] + .5 | 0;
        return df
      }
      static ConvertCubeMapToSphericalPolynomial(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = tf > 0 ? this._NearestPow2Floor(tf) : 0;
        if (If > 0 && ff.size > If) {
          const tf = 5 === ff.format ? 4 : 3,
            bf = ["right", "left", "up", "down", "front", "back"],
            ef = {};
          for (const Lf of bf) ef[Lf] = this._DownsampleFace(ff[Lf], ff.size, If, tf);
          ff = {
            ...ff,
            ...ef,
            size: If
          }
        }
        const bf = new Lf.c;
        let af = 0;
        const df = 2 / ff.size,
          sf = df,
          Df = .5 * df,
          zf = Df - 1;
        for (let Lf = 0; Lf < 6; Lf++) {
          const tf = this._FileFaces[Lf],
            If = ff[tf.name];
          let uf = zf;
          const Xf = 5 === ff.format ? 4 : 3;
          for (let Lf = 0; Lf < ff.size; Lf++) {
            let of = zf;
            for (let sf = 0; sf < ff.size; sf++) {
              const zf = tf.worldAxisForFileX.scale(of).add(tf.worldAxisForFileY.scale(uf)).add(tf.worldAxisForNormal);
              zf.normalize();
              const Cf = this._AreaElement(of - Df, uf - Df) - this._AreaElement(of - Df, uf + Df) - this._AreaElement(of + Df, uf - Df) + this._AreaElement(of + Df, uf + Df);
              let wf = If[Lf * ff.size * Xf + sf * Xf + 0],
                Uf = If[Lf * ff.size * Xf + sf * Xf + 1],
                Jf = If[Lf * ff.size * Xf + sf * Xf + 2];
              isNaN(wf) && (wf = 0), isNaN(Uf) && (Uf = 0), isNaN(Jf) && (Jf = 0), 0 === ff.type && (wf /= 255, Uf /= 255, Jf /= 255), ff.gammaSpace && (wf = Math.pow((0, ef.b)(wf), nf.j), Uf = Math.pow((0, ef.b)(Uf), nf.j), Jf = Math.pow((0, ef.b)(Jf), nf.j));
              const rf = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ff = Math.max(wf, Uf, Jf);
                if (ff > rf) {
                  const tf = rf / ff;
                  wf *= tf, Uf *= tf, Jf *= tf
                }
              } else wf = (0, ef.b)(wf, 0, rf), Uf = (0, ef.b)(Uf, 0, rf), Jf = (0, ef.b)(Jf, 0, rf);
              const Tf = new Ef.e(wf, Uf, Jf);
              bf.addLight(zf, Tf, Cf), af += Cf, of += df
            }
            uf += sf
          }
        }
        const uf = 6 * (4 * Math.PI) / 6 / af;
        return bf.scaleInPlace(uf), bf.convertIncidentRadianceToIrradiance(), bf.convertIrradianceToLambertianRadiance(), Lf.e.FromHarmonics(bf)
      }
    }
    df._FileFaces = [new af("right", new bf.o(1, 0, 0), new bf.o(0, 0, -1), new bf.o(0, -1, 0)), new af("left", new bf.o(-1, 0, 0), new bf.o(0, 0, 1), new bf.o(0, -1, 0)), new af("up", new bf.o(0, 1, 0), new bf.o(1, 0, 0), new bf.o(0, 0, 1)), new af("down", new bf.o(0, -1, 0), new bf.o(1, 0, 0), new bf.o(0, 0, -1)), new af("front", new bf.o(0, 0, 1), new bf.o(1, 0, 0), new bf.o(0, -1, 0)), new af("back", new bf.o(0, 0, -1), new bf.o(-1, 0, 0), new bf.o(0, -1, 0))], df.MAX_HDRI_VALUE = 4096, df.PRESERVE_CLAMPED_COLORS = !1
  },
  53768: (ff, tf, If) => {
    If.d(tf, {
      DDSTools: () => Xf
    });
    var bf = If(41350),
      ef = If(41192),
      Lf = If(53772),
      nf = If(41423);
    const Ef = 131072,
      af = 131072;

    function df(ff) {
      return ff.charCodeAt(0) + (ff.charCodeAt(1) << 8) + (ff.charCodeAt(2) << 16) + (ff.charCodeAt(3) << 24)
    }
    const sf = df("DXT1"),
      Df = df("DXT3"),
      zf = df("DXT5"),
      uf = df("DX10");
    class Xf {
      static GetDDSInfo(ff) {
        const tf = new Int32Array(ff.buffer, ff.byteOffset, 31),
          If = new Int32Array(ff.buffer, ff.byteOffset, 35);
        let bf = 1;
        tf[2] & Ef && (bf = Math.max(1, tf[7]));
        const ef = tf[21],
          Lf = ef === uf ? If[32] : 0;
        let nf = 0;
        switch (ef) {
          case 113:
            nf = 2;
            break;
          case 116:
            nf = 1;
            break;
          case uf:
            if (10 === Lf) {
              nf = 2;
              break
            }
            if (2 === Lf) {
              nf = 1;
              break
            }
        }
        return {
          width: tf[4],
          height: tf[3],
          mipmapCount: bf,
          isFourCC: 4 === (4 & tf[20]),
          isRGB: 64 === (64 & tf[20]),
          isLuminance: (tf[20] & af) === af,
          isCube: 512 === (512 & tf[28]),
          isCompressed: ef === sf || ef === Df || ef === zf,
          dxgiFormat: Lf,
          textureType: nf
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
        const Ef = new Float32Array(bf),
          af = new Uint16Array(ef, If);
        let df = 0;
        for (let sf = 0; sf < tf; sf++)
          for (let tf = 0; tf < ff; tf++) {
            const If = 4 * (tf + sf * ff);
            Ef[df] = (0, nf.d)(af[If]), Ef[df + 1] = (0, nf.d)(af[If + 1]), Ef[df + 2] = (0, nf.d)(af[If + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = Lf : Ef[df + 3] = (0, nf.d)(af[If + 3]), df += 4
          }
        return Ef
      }
      static _GetHalfFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
        if (Xf.StoreLODInAlphaChannel) {
          const Ef = new Uint16Array(bf),
            af = new Uint16Array(ef, If);
          let df = 0;
          for (let If = 0; If < tf; If++)
            for (let tf = 0; tf < ff; tf++) {
              const bf = 4 * (tf + If * ff);
              Ef[df] = af[bf], Ef[df + 1] = af[bf + 1], Ef[df + 2] = af[bf + 2], Ef[df + 3] = (0, nf.h)(Lf), df += 4
            }
          return Ef
        }
        return new Uint16Array(ef, If, bf)
      }
      static _GetFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
        if (Xf.StoreLODInAlphaChannel) {
          const nf = new Float32Array(bf),
            Ef = new Float32Array(ef, If);
          let af = 0;
          for (let If = 0; If < tf; If++)
            for (let tf = 0; tf < ff; tf++) {
              const bf = 4 * (tf + If * ff);
              nf[af] = Ef[bf], nf[af + 1] = Ef[bf + 1], nf[af + 2] = Ef[bf + 2], nf[af + 3] = Lf, af += 4
            }
          return nf
        }
        return new Float32Array(ef, If, bf)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
        const Ef = new Uint16Array(bf),
          af = new Float32Array(ef, If);
        let df = 0;
        for (let sf = 0; sf < tf; sf++)
          for (let tf = 0; tf < ff; tf++) Ef[df] = (0, nf.h)(af[df]), Ef[df + 1] = (0, nf.h)(af[df + 1]), Ef[df + 2] = (0, nf.h)(af[df + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = (0, nf.h)(Lf) : Ef[df + 3] = (0, nf.h)(af[df + 3]), df += 4;
        return Ef
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ff, tf, If, ef, Lf, nf) {
        const Ef = new Uint8Array(ef),
          af = new Float32Array(Lf, If);
        let df = 0;
        for (let sf = 0; sf < tf; sf++)
          for (let tf = 0; tf < ff; tf++) {
            const If = 4 * (tf + sf * ff);
            Ef[df] = 255 * (0, bf.b)(af[If]), Ef[df + 1] = 255 * (0, bf.b)(af[If + 1]), Ef[df + 2] = 255 * (0, bf.b)(af[If + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = nf : Ef[df + 3] = 255 * (0, bf.b)(af[If + 3]), df += 4
          }
        return Ef
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ff, tf, If, ef, Lf, Ef) {
        const af = new Uint8Array(ef),
          df = new Uint16Array(Lf, If);
        let sf = 0;
        for (let Df = 0; Df < tf; Df++)
          for (let tf = 0; tf < ff; tf++) {
            const If = 4 * (tf + Df * ff);
            af[sf] = 255 * (0, bf.b)((0, nf.d)(df[If])), af[sf + 1] = 255 * (0, bf.b)((0, nf.d)(df[If + 1])), af[sf + 2] = 255 * (0, bf.b)((0, nf.d)(df[If + 2])), Xf.StoreLODInAlphaChannel ? af[sf + 3] = Ef : af[sf + 3] = 255 * (0, bf.b)((0, nf.d)(df[If + 3])), sf += 4
          }
        return af
      }
      static _GetRGBAArrayBuffer(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        const df = new Uint8Array(bf),
          sf = new Uint8Array(ef, If);
        let Df = 0;
        for (let zf = 0; zf < tf; zf++)
          for (let tf = 0; tf < ff; tf++) {
            const If = 4 * (tf + zf * ff);
            df[Df] = sf[If + Lf], df[Df + 1] = sf[If + nf], df[Df + 2] = sf[If + Ef], df[Df + 3] = sf[If + af], Df += 4
          }
        return df
      }
      static _ExtractLongWordOrder(ff) {
        return 0 === ff || 255 === ff || -16777216 === ff ? 0 : 1 + Xf._ExtractLongWordOrder(ff >> 8)
      }
      static _GetRGBArrayBuffer(ff, tf, If, bf, ef, Lf, nf, Ef) {
        const af = new Uint8Array(bf),
          df = new Uint8Array(ef, If);
        let sf = 0;
        for (let Df = 0; Df < tf; Df++)
          for (let tf = 0; tf < ff; tf++) {
            const If = 3 * (tf + Df * ff);
            af[sf] = df[If + Lf], af[sf + 1] = df[If + nf], af[sf + 2] = df[If + Ef], sf += 3
          }
        return af
      }
      static _GetLuminanceArrayBuffer(ff, tf, If, bf, ef) {
        const Lf = new Uint8Array(bf),
          nf = new Uint8Array(ef, If);
        let Ef = 0;
        for (let af = 0; af < tf; af++)
          for (let tf = 0; tf < ff; tf++) {
            const If = tf + af * ff;
            Lf[Ef] = nf[If], Ef++
          }
        return Lf
      }
      static UploadDDSLevels(ff, tf, If, bf, nf, af) {
        let df = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          of = arguments.length > 7 ? arguments[7] : void 0,
          Cf = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          wf = null;
        bf.sphericalPolynomial && (wf = []);
        const Uf = !!ff.getCaps().s3tc;
        tf.generateMipMaps = nf;
        const Jf = new Int32Array(If.buffer, If.byteOffset, 31);
        let rf, Tf, Of, kf, Kf, lf, Bf, Qf = 0,
          Yf = 0,
          Af = 1;
        if (542327876 !== Jf[0]) return void ef.c.Error("Invalid magic number in DDS header");
        if (!bf.isFourCC && !bf.isRGB && !bf.isLuminance) return void ef.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (bf.isCompressed && !Uf) return void ef.c.Error("Compressed textures are not supported on this platform.");
        let Sf = Jf[22];
        kf = Jf[1] + 4;
        let Vf = !1;
        if (bf.isFourCC) switch (rf = Jf[21], rf) {
          case sf:
            Af = 8, Yf = 33777;
            break;
          case Df:
            Af = 16, Yf = 33778;
            break;
          case zf:
            Af = 16, Yf = 33779;
            break;
          case 113:
            Vf = !0, Sf = 64;
            break;
          case 116:
            Vf = !0, Sf = 128;
            break;
          case uf: {
            kf += 20;
            let ff = !1;
            switch (bf.dxgiFormat) {
              case 10:
                Vf = !0, Sf = 64, ff = !0;
                break;
              case 2:
                Vf = !0, Sf = 128, ff = !0;
                break;
              case 88:
                bf.isRGB = !0, bf.isFourCC = !1, Sf = 32, ff = !0
            }
            if (ff) break
          }
          default:
            return void ef.c.Error(["Unsupported FourCC code:", (jf = rf, String.fromCharCode(255 & jf, jf >> 8 & 255, jf >> 16 & 255, jf >> 24 & 255))])
        }
        var jf;
        const Rf = Xf._ExtractLongWordOrder(Jf[23]),
          Pf = Xf._ExtractLongWordOrder(Jf[24]),
          yf = Xf._ExtractLongWordOrder(Jf[25]),
          mf = Xf._ExtractLongWordOrder(Jf[26]);
        Vf && (Yf = ff._getRGBABufferInternalSizedFormat(bf.textureType)), lf = 1, Jf[2] & Ef && !1 !== nf && (lf = Math.max(1, Jf[7]));
        const hf = of || 0,
          vf = ff.getCaps();
        for (let ef = hf; ef < af; ef++) {
          for (Tf = Jf[4], Of = Jf[3], Bf = 0; Bf < lf; ++Bf) {
            if (-1 === df || df === Bf) {
              const Lf = -1 === df ? Bf : 0;
              if (!bf.isCompressed && bf.isFourCC) {
                tf.format = 5, Qf = Tf * Of * 4;
                let bf = null;
                if (ff._badOS || ff._badDesktopOS || !vf.textureHalfFloat && !vf.textureFloat) 128 === Sf ? (bf = Xf._GetFloatAsUIntRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf), wf && 0 == Lf && wf.push(Xf._GetFloatRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf))) : 64 === Sf && (bf = Xf._GetHalfFloatAsUIntRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf), wf && 0 == Lf && wf.push(Xf._GetHalfFloatAsFloatRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf))), tf.type = 0;
                else {
                  const ff = vf.textureFloat && (Cf && vf.textureFloatLinearFiltering || !Cf),
                    ef = vf.textureHalfFloat && (Cf && vf.textureHalfFloatLinearFiltering || !Cf),
                    nf = (128 === Sf || 64 === Sf && !ef) && ff ? 1 : (64 === Sf || 128 === Sf && !ff) && ef ? 2 : 0;
                  let Ef, af = null;
                  if (128 === Sf) switch (nf) {
                    case 1:
                      Ef = Xf._GetFloatRGBAArrayBuffer, af = null;
                      break;
                    case 2:
                      Ef = Xf._GetFloatAsHalfFloatRGBAArrayBuffer, af = Xf._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ef = Xf._GetFloatAsUIntRGBAArrayBuffer, af = Xf._GetFloatRGBAArrayBuffer
                  } else switch (nf) {
                    case 1:
                      Ef = Xf._GetHalfFloatAsFloatRGBAArrayBuffer, af = null;
                      break;
                    case 2:
                      Ef = Xf._GetHalfFloatRGBAArrayBuffer, af = Xf._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ef = Xf._GetHalfFloatAsUIntRGBAArrayBuffer, af = Xf._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  tf.type = nf, bf = Ef(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf), wf && 0 == Lf && wf.push(af ? af(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf) : bf)
                }
                bf && ff._uploadDataToTextureDirectly(tf, bf, ef, Lf)
              } else if (bf.isRGB) tf.type = 0, 24 === Sf ? (tf.format = 4, Qf = Tf * Of * 3, Kf = Xf._GetRGBArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Rf, Pf, yf), ff._uploadDataToTextureDirectly(tf, Kf, ef, Lf)) : (tf.format = 5, Qf = Tf * Of * 4, Kf = Xf._GetRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Rf, Pf, yf, mf), ff._uploadDataToTextureDirectly(tf, Kf, ef, Lf));
              else if (bf.isLuminance) {
                const bf = ff._getUnpackAlignement(),
                  nf = Tf;
                Qf = Math.floor((Tf + bf - 1) / bf) * bf * (Of - 1) + nf, Kf = Xf._GetLuminanceArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer), tf.format = 1, tf.type = 0, ff._uploadDataToTextureDirectly(tf, Kf, ef, Lf)
              } else Qf = Math.max(4, Tf) / 4 * Math.max(4, Of) / 4 * Af, Kf = new Uint8Array(If.buffer, If.byteOffset + kf, Qf), tf.type = 0, ff._uploadCompressedDataToTextureDirectly(tf, Yf, Tf, Of, Kf, ef, Lf)
            }
            kf += Sf ? Tf * Of * (Sf / 8) : Qf, Tf *= .5, Of *= .5, Tf = Math.max(1, Tf), Of = Math.max(1, Of)
          }
          if (void 0 !== of) break
        }
        wf && wf.length > 0 ? bf.sphericalPolynomial = Lf.c.ConvertCubeMapToSphericalPolynomial({
          size: Jf[4],
          right: wf[0],
          left: wf[1],
          up: wf[2],
          down: wf[3],
          front: wf[4],
          back: wf[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : bf.sphericalPolynomial = void 0
      }
    }
    Xf.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);