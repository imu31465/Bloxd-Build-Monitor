export const id = 374;
export const ids = [373, 374];
export const modules = {
  55795: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      _DDSTextureLoader: () => Tk
    });
    var Xk = Ck(44144),
      Sk = Ck(55782);
    class Tk {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(kk, ek, Ck, Tk) {
        const wk = ek.xJ();
        let ik, Gk = !1,
          Vk = 1e3;
        if (Array.isArray(kk))
          for (let Xk = 0; Xk < kk.length; Xk++) {
            const Ck = kk[Xk];
            ik = Sk.DDSTools.GetDDSInfo(Ck), ek.width = ik.width, ek.height = ik.height, Gk = (ik.isRGB || ik.isLuminance || ik.mipmapCount > 1) && ek.generateMipMaps, wk._unpackFlipY(ik.isCompressed), Sk.DDSTools.UploadDDSLevels(wk, ek, Ck, ik, Gk, 6, -1, Xk), ik.isFourCC || 1 !== ik.mipmapCount ? Vk = ik.mipmapCount - 1 : wk.generateMipMapsForCubemap(ek)
          } else {
            const Tk = kk;
            ik = Sk.DDSTools.GetDDSInfo(Tk), ek.width = ik.width, ek.height = ik.height, Ck && (ik.sphericalPolynomial = new Xk.g), Gk = (ik.isRGB || ik.isLuminance || ik.mipmapCount > 1) && ek.generateMipMaps, wk._unpackFlipY(ik.isCompressed), Sk.DDSTools.UploadDDSLevels(wk, ek, Tk, ik, Gk, 6), ik.isFourCC || 1 !== ik.mipmapCount ? Vk = ik.mipmapCount - 1 : wk.generateMipMapsForCubemap(ek, !1)
          }
        wk._setCubeMapTextureParams(ek, Gk, Vk), ek.isReady = !0, ek.onLoadedObservable.notifyObservers(ek), ek.onLoadedObservable.clear(), Tk && Tk({
          isDDS: !0,
          width: ek.width,
          info: ik,
          data: kk,
          texture: ek
        })
      }
      loadData(kk, ek, Ck) {
        const Xk = Sk.DDSTools.GetDDSInfo(kk),
          Tk = (Xk.isRGB || Xk.isLuminance || Xk.mipmapCount > 1) && ek.generateMipMaps && Math.max(Xk.width, Xk.height) >> Xk.mipmapCount - 1 === 1;
        Ck(Xk.width, Xk.height, Tk, Xk.isFourCC, (() => {
          Sk.DDSTools.UploadDDSLevels(ek.xJ(), ek, kk, Xk, Tk, 1)
        }))
      }
    }
  },
  55791: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk
    });
    var Xk = Ck(44148),
      Sk = Ck(44162),
      Tk = Ck(44144),
      wk = Ck(44154),
      ik = Ck(44218);
    class Gk {
      constructor(kk, ek, Ck, Xk) {
        this.name = kk, this.worldAxisForNormal = ek, this.worldAxisForFileX = Ck, this.worldAxisForFileY = Xk
      }
    }
    class Vk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.aCk()?.xJ().flushFramebuffer();
        const ek = kk.getSize().width,
          Ck = kk._sphericalPolynomialTargetSize,
          Xk = Ck > 0 ? this._NearestPow2Floor(Ck) : 0,
          Sk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          Tk = Xk > 0 && Xk < ek && Sk,
          wk = Tk ? Math.max(0, Math.round(Math.log2(ek / Xk))) : 0,
          ik = Tk ? Math.max(1, Math.floor(ek / Math.pow(2, wk))) : ek,
          Gk = kk.readPixels(0, wk, void 0, !1),
          Vk = kk.readPixels(1, wk, void 0, !1);
        let Yk, dk;
        kk.isRenderTarget ? (Yk = kk.readPixels(3, wk, void 0, !1), dk = kk.readPixels(2, wk, void 0, !1)) : (Yk = kk.readPixels(2, wk, void 0, !1), dk = kk.readPixels(3, wk, void 0, !1));
        const uk = kk.readPixels(4, wk, void 0, !1),
          Kk = kk.readPixels(5, wk, void 0, !1),
          Qk = kk.gammaSpace,
          Jk = Xk > 0 && Xk < ek && !Tk;
        return new Promise((kk => {
          Promise.all([Vk, Gk, Yk, dk, uk, Kk]).then((Ck => {
            let [Sk, Tk, wk, Gk, Vk, Yk] = Ck, dk = ik;
            if (Jk) {
              const kk = 4;
              Sk = this._DownsampleFace(Sk, ek, Xk, kk), Tk = this._DownsampleFace(Tk, ek, Xk, kk), wk = this._DownsampleFace(wk, ek, Xk, kk), Gk = this._DownsampleFace(Gk, ek, Xk, kk), Vk = this._DownsampleFace(Vk, ek, Xk, kk), Yk = this._DownsampleFace(Yk, ek, Xk, kk), dk = Xk
            }
            const uk = {
              size: dk,
              right: Tk,
              left: Sk,
              up: wk,
              down: Gk,
              front: Vk,
              back: Yk,
              format: 5,
              type: Sk instanceof Float32Array ? 1 : 0,
              gammaSpace: Qk
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(uk))
          }))
        }))
      }
      static _AreaElement(kk, ek) {
        return Math.atan2(kk * ek, Math.sqrt(kk * kk + ek * ek + 1))
      }
      static _DownsampleFace(kk, ek, Ck, Xk) {
        const Sk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          Tk = Ck * Ck * Xk,
          wk = new Float32Array(Tk),
          ik = ek / Ck,
          Gk = 1 / (ik * ik);
        for (let Yk = 0; Yk < Ck; Yk++) {
          const kk = Math.floor(Yk * ik),
            Tk = Math.floor((Yk + 1) * ik);
          for (let Vk = 0; Vk < Ck; Vk++) {
            const dk = Math.floor(Vk * ik),
              uk = Math.floor((Vk + 1) * ik),
              Kk = (Yk * Ck + Vk) * Xk;
            for (let Ck = 0; Ck < Xk; Ck++) {
              let ik = 0;
              for (let wk = kk; wk < Tk; wk++)
                for (let kk = dk; kk < uk; kk++) ik += Sk[(wk * ek + kk) * Xk + Ck];
              wk[Kk + Ck] = ik * Gk
            }
          }
        }
        if (kk instanceof Float32Array) return wk;
        const Vk = new(0, kk.constructor)(Tk);
        for (let Yk = 0; Yk < Tk; Yk++) Vk[Yk] = wk[Yk] + .5 | 0;
        return Vk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ck = ek > 0 ? this._NearestPow2Floor(ek) : 0;
        if (Ck > 0 && kk.size > Ck) {
          const ek = 5 === kk.format ? 4 : 3,
            Xk = ["right", "left", "up", "down", "front", "back"],
            Sk = {};
          for (const Tk of Xk) Sk[Tk] = this._DownsampleFace(kk[Tk], kk.size, Ck, ek);
          kk = {
            ...kk,
            ...Sk,
            size: Ck
          }
        }
        const Xk = new Tk.d;
        let Gk = 0;
        const Vk = 2 / kk.size,
          Yk = Vk,
          dk = .5 * Vk,
          uk = dk - 1;
        for (let Tk = 0; Tk < 6; Tk++) {
          const ek = this._FileFaces[Tk],
            Ck = kk[ek.name];
          let Kk = uk;
          const Qk = 5 === kk.format ? 4 : 3;
          for (let Tk = 0; Tk < kk.size; Tk++) {
            let Jk = uk;
            for (let Yk = 0; Yk < kk.size; Yk++) {
              const uk = ek.worldAxisForFileX.scale(Jk).add(ek.worldAxisForFileY.scale(Kk)).add(ek.worldAxisForNormal);
              uk.normalize();
              const Pk = this._AreaElement(Jk - dk, Kk - dk) - this._AreaElement(Jk - dk, Kk + dk) - this._AreaElement(Jk + dk, Kk - dk) + this._AreaElement(Jk + dk, Kk + dk);
              let xk = Ck[Tk * kk.size * Qk + Yk * Qk + 0],
                ck = Ck[Tk * kk.size * Qk + Yk * Qk + 1],
                Ak = Ck[Tk * kk.size * Qk + Yk * Qk + 2];
              isNaN(xk) && (xk = 0), isNaN(ck) && (ck = 0), isNaN(Ak) && (Ak = 0), 0 === kk.type && (xk /= 255, ck /= 255, Ak /= 255), kk.gammaSpace && (xk = Math.pow((0, Sk.b)(xk), wk.h), ck = Math.pow((0, Sk.b)(ck), wk.h), Ak = Math.pow((0, Sk.b)(Ak), wk.h));
              const yk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(xk, ck, Ak);
                if (kk > yk) {
                  const ek = yk / kk;
                  xk *= ek, ck *= ek, Ak *= ek
                }
              } else xk = (0, Sk.b)(xk, 0, yk), ck = (0, Sk.b)(ck, 0, yk), Ak = (0, Sk.b)(Ak, 0, yk);
              const Uk = new ik.b(xk, ck, Ak);
              Xk.addLight(uk, Uk, Pk), Gk += Pk, Jk += Vk
            }
            Kk += Yk
          }
        }
        const Kk = 6 * (4 * Math.PI) / 6 / Gk;
        return Xk.scaleInPlace(Kk), Xk.convertIncidentRadianceToIrradiance(), Xk.convertIrradianceToLambertianRadiance(), Tk.g.FromHarmonics(Xk)
      }
    }
    Vk._FileFaces = [new Gk("right", new Xk.r(1, 0, 0), new Xk.r(0, 0, -1), new Xk.r(0, -1, 0)), new Gk("left", new Xk.r(-1, 0, 0), new Xk.r(0, 0, 1), new Xk.r(0, -1, 0)), new Gk("up", new Xk.r(0, 1, 0), new Xk.r(1, 0, 0), new Xk.r(0, 0, 1)), new Gk("down", new Xk.r(0, -1, 0), new Xk.r(1, 0, 0), new Xk.r(0, 0, -1)), new Gk("front", new Xk.r(0, 0, 1), new Xk.r(1, 0, 0), new Xk.r(0, -1, 0)), new Gk("back", new Xk.r(0, 0, -1), new Xk.r(-1, 0, 0), new Xk.r(0, -1, 0))], Vk.MAX_HDRI_VALUE = 4096, Vk.PRESERVE_CLAMPED_COLORS = !1
  },
  55782: (kk, ek, Ck) => {
    Ck.d(ek, {
      DDSTools: () => Qk
    });
    var Xk = Ck(44162),
      Sk = Ck(44041),
      Tk = Ck(55791),
      wk = Ck(44249);
    const ik = 131072,
      Gk = 131072;

    function Vk(kk) {
      return kk.charCodeAt(0) + (kk.charCodeAt(1) << 8) + (kk.charCodeAt(2) << 16) + (kk.charCodeAt(3) << 24)
    }
    const Yk = Vk("DXT1"),
      dk = Vk("DXT3"),
      uk = Vk("DXT5"),
      Kk = Vk("DX10");
    class Qk {
      static GetDDSInfo(kk) {
        const ek = new Int32Array(kk.buffer, kk.byteOffset, 31),
          Ck = new Int32Array(kk.buffer, kk.byteOffset, 35);
        let Xk = 1;
        ek[2] & ik && (Xk = Math.max(1, ek[7]));
        const Sk = ek[21],
          Tk = Sk === Kk ? Ck[32] : 0;
        let wk = 0;
        switch (Sk) {
          case 113:
            wk = 2;
            break;
          case 116:
            wk = 1;
            break;
          case Kk:
            if (10 === Tk) {
              wk = 2;
              break
            }
            if (2 === Tk) {
              wk = 1;
              break
            }
        }
        return {
          width: ek[4],
          height: ek[3],
          mipmapCount: Xk,
          isFourCC: 4 === (4 & ek[20]),
          isRGB: 64 === (64 & ek[20]),
          isLuminance: (ek[20] & Gk) === Gk,
          isCube: 512 === (512 & ek[28]),
          isCompressed: Sk === Yk || Sk === dk || Sk === uk,
          dxgiFormat: Tk,
          textureType: wk
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(kk, ek, Ck, Xk, Sk, Tk) {
        const ik = new Float32Array(Xk),
          Gk = new Uint16Array(Sk, Ck);
        let Vk = 0;
        for (let Yk = 0; Yk < ek; Yk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = 4 * (ek + Yk * kk);
            ik[Vk] = (0, wk.b)(Gk[Ck]), ik[Vk + 1] = (0, wk.b)(Gk[Ck + 1]), ik[Vk + 2] = (0, wk.b)(Gk[Ck + 2]), Qk.StoreLODInAlphaChannel ? ik[Vk + 3] = Tk : ik[Vk + 3] = (0, wk.b)(Gk[Ck + 3]), Vk += 4
          }
        return ik
      }
      static _GetHalfFloatRGBAArrayBuffer(kk, ek, Ck, Xk, Sk, Tk) {
        if (Qk.StoreLODInAlphaChannel) {
          const ik = new Uint16Array(Xk),
            Gk = new Uint16Array(Sk, Ck);
          let Vk = 0;
          for (let Ck = 0; Ck < ek; Ck++)
            for (let ek = 0; ek < kk; ek++) {
              const Xk = 4 * (ek + Ck * kk);
              ik[Vk] = Gk[Xk], ik[Vk + 1] = Gk[Xk + 1], ik[Vk + 2] = Gk[Xk + 2], ik[Vk + 3] = (0, wk.f)(Tk), Vk += 4
            }
          return ik
        }
        return new Uint16Array(Sk, Ck, Xk)
      }
      static _GetFloatRGBAArrayBuffer(kk, ek, Ck, Xk, Sk, Tk) {
        if (Qk.StoreLODInAlphaChannel) {
          const wk = new Float32Array(Xk),
            ik = new Float32Array(Sk, Ck);
          let Gk = 0;
          for (let Ck = 0; Ck < ek; Ck++)
            for (let ek = 0; ek < kk; ek++) {
              const Xk = 4 * (ek + Ck * kk);
              wk[Gk] = ik[Xk], wk[Gk + 1] = ik[Xk + 1], wk[Gk + 2] = ik[Xk + 2], wk[Gk + 3] = Tk, Gk += 4
            }
          return wk
        }
        return new Float32Array(Sk, Ck, Xk)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(kk, ek, Ck, Xk, Sk, Tk) {
        const ik = new Uint16Array(Xk),
          Gk = new Float32Array(Sk, Ck);
        let Vk = 0;
        for (let Yk = 0; Yk < ek; Yk++)
          for (let ek = 0; ek < kk; ek++) ik[Vk] = (0, wk.f)(Gk[Vk]), ik[Vk + 1] = (0, wk.f)(Gk[Vk + 1]), ik[Vk + 2] = (0, wk.f)(Gk[Vk + 2]), Qk.StoreLODInAlphaChannel ? ik[Vk + 3] = (0, wk.f)(Tk) : ik[Vk + 3] = (0, wk.f)(Gk[Vk + 3]), Vk += 4;
        return ik
      }
      static _GetFloatAsUIntRGBAArrayBuffer(kk, ek, Ck, Sk, Tk, wk) {
        const ik = new Uint8Array(Sk),
          Gk = new Float32Array(Tk, Ck);
        let Vk = 0;
        for (let Yk = 0; Yk < ek; Yk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = 4 * (ek + Yk * kk);
            ik[Vk] = 255 * (0, Xk.b)(Gk[Ck]), ik[Vk + 1] = 255 * (0, Xk.b)(Gk[Ck + 1]), ik[Vk + 2] = 255 * (0, Xk.b)(Gk[Ck + 2]), Qk.StoreLODInAlphaChannel ? ik[Vk + 3] = wk : ik[Vk + 3] = 255 * (0, Xk.b)(Gk[Ck + 3]), Vk += 4
          }
        return ik
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(kk, ek, Ck, Sk, Tk, ik) {
        const Gk = new Uint8Array(Sk),
          Vk = new Uint16Array(Tk, Ck);
        let Yk = 0;
        for (let dk = 0; dk < ek; dk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = 4 * (ek + dk * kk);
            Gk[Yk] = 255 * (0, Xk.b)((0, wk.b)(Vk[Ck])), Gk[Yk + 1] = 255 * (0, Xk.b)((0, wk.b)(Vk[Ck + 1])), Gk[Yk + 2] = 255 * (0, Xk.b)((0, wk.b)(Vk[Ck + 2])), Qk.StoreLODInAlphaChannel ? Gk[Yk + 3] = ik : Gk[Yk + 3] = 255 * (0, Xk.b)((0, wk.b)(Vk[Ck + 3])), Yk += 4
          }
        return Gk
      }
      static _GetRGBAArrayBuffer(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk) {
        const Vk = new Uint8Array(Xk),
          Yk = new Uint8Array(Sk, Ck);
        let dk = 0;
        for (let uk = 0; uk < ek; uk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = 4 * (ek + uk * kk);
            Vk[dk] = Yk[Ck + Tk], Vk[dk + 1] = Yk[Ck + wk], Vk[dk + 2] = Yk[Ck + ik], Vk[dk + 3] = Yk[Ck + Gk], dk += 4
          }
        return Vk
      }
      static _ExtractLongWordOrder(kk) {
        return 0 === kk || 255 === kk || -16777216 === kk ? 0 : 1 + Qk._ExtractLongWordOrder(kk >> 8)
      }
      static _GetRGBArrayBuffer(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        const Gk = new Uint8Array(Xk),
          Vk = new Uint8Array(Sk, Ck);
        let Yk = 0;
        for (let dk = 0; dk < ek; dk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = 3 * (ek + dk * kk);
            Gk[Yk] = Vk[Ck + Tk], Gk[Yk + 1] = Vk[Ck + wk], Gk[Yk + 2] = Vk[Ck + ik], Yk += 3
          }
        return Gk
      }
      static _GetLuminanceArrayBuffer(kk, ek, Ck, Xk, Sk) {
        const Tk = new Uint8Array(Xk),
          wk = new Uint8Array(Sk, Ck);
        let ik = 0;
        for (let Gk = 0; Gk < ek; Gk++)
          for (let ek = 0; ek < kk; ek++) {
            const Ck = ek + Gk * kk;
            Tk[ik] = wk[Ck], ik++
          }
        return Tk
      }
      static UploadDDSLevels(kk, ek, Ck, Xk, wk, Gk) {
        let Vk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Jk = arguments.length > 7 ? arguments[7] : void 0,
          Pk = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          xk = null;
        Xk.sphericalPolynomial && (xk = []);
        const ck = !!kk.getCaps().s3tc;
        ek.generateMipMaps = wk;
        const Ak = new Int32Array(Ck.buffer, Ck.byteOffset, 31);
        let yk, Uk, Rk, lk, pk, nk, fk, Zk = 0,
          ak = 0,
          qk = 1;
        if (542327876 !== Ak[0]) return void Sk.c.Error("Invalid magic number in DDS header");
        if (!Xk.isFourCC && !Xk.isRGB && !Xk.isLuminance) return void Sk.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Xk.isCompressed && !ck) return void Sk.c.Error("Compressed textures are not supported on this platform.");
        let bk = Ak[22];
        lk = Ak[1] + 4;
        let rk = !1;
        if (Xk.isFourCC) switch (yk = Ak[21], yk) {
          case Yk:
            qk = 8, ak = 33777;
            break;
          case dk:
            qk = 16, ak = 33778;
            break;
          case uk:
            qk = 16, ak = 33779;
            break;
          case 113:
            rk = !0, bk = 64;
            break;
          case 116:
            rk = !0, bk = 128;
            break;
          case Kk: {
            lk += 20;
            let kk = !1;
            switch (Xk.dxgiFormat) {
              case 10:
                rk = !0, bk = 64, kk = !0;
                break;
              case 2:
                rk = !0, bk = 128, kk = !0;
                break;
              case 88:
                Xk.isRGB = !0, Xk.isFourCC = !1, bk = 32, kk = !0
            }
            if (kk) break
          }
          default:
            return void Sk.c.Error(["Unsupported FourCC code:", (Mk = yk, String.fromCharCode(255 & Mk, Mk >> 8 & 255, Mk >> 16 & 255, Mk >> 24 & 255))])
        }
        var Mk;
        const jk = Qk._ExtractLongWordOrder(Ak[23]),
          Lk = Qk._ExtractLongWordOrder(Ak[24]),
          zk = Qk._ExtractLongWordOrder(Ak[25]),
          hk = Qk._ExtractLongWordOrder(Ak[26]);
        rk && (ak = kk._getRGBABufferInternalSizedFormat(Xk.textureType)), nk = 1, Ak[2] & ik && !1 !== wk && (nk = Math.max(1, Ak[7]));
        const Dk = Jk || 0,
          Ek = kk.getCaps();
        for (let Sk = Dk; Sk < Gk; Sk++) {
          for (Uk = Ak[4], Rk = Ak[3], fk = 0; fk < nk; ++fk) {
            if (-1 === Vk || Vk === fk) {
              const Tk = -1 === Vk ? fk : 0;
              if (!Xk.isCompressed && Xk.isFourCC) {
                ek.format = 5, Zk = Uk * Rk * 4;
                let Xk = null;
                if (kk._badOS || kk._badDesktopOS || !Ek.textureHalfFloat && !Ek.textureFloat) 128 === bk ? (Xk = Qk._GetFloatAsUIntRGBAArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk), xk && 0 == Tk && xk.push(Qk._GetFloatRGBAArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk))) : 64 === bk && (Xk = Qk._GetHalfFloatAsUIntRGBAArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk), xk && 0 == Tk && xk.push(Qk._GetHalfFloatAsFloatRGBAArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk))), ek.type = 0;
                else {
                  const kk = Ek.textureFloat && (Pk && Ek.textureFloatLinearFiltering || !Pk),
                    Sk = Ek.textureHalfFloat && (Pk && Ek.textureHalfFloatLinearFiltering || !Pk),
                    wk = (128 === bk || 64 === bk && !Sk) && kk ? 1 : (64 === bk || 128 === bk && !kk) && Sk ? 2 : 0;
                  let ik, Gk = null;
                  if (128 === bk) switch (wk) {
                    case 1:
                      ik = Qk._GetFloatRGBAArrayBuffer, Gk = null;
                      break;
                    case 2:
                      ik = Qk._GetFloatAsHalfFloatRGBAArrayBuffer, Gk = Qk._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ik = Qk._GetFloatAsUIntRGBAArrayBuffer, Gk = Qk._GetFloatRGBAArrayBuffer
                  } else switch (wk) {
                    case 1:
                      ik = Qk._GetHalfFloatAsFloatRGBAArrayBuffer, Gk = null;
                      break;
                    case 2:
                      ik = Qk._GetHalfFloatRGBAArrayBuffer, Gk = Qk._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ik = Qk._GetHalfFloatAsUIntRGBAArrayBuffer, Gk = Qk._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ek.type = wk, Xk = ik(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk), xk && 0 == Tk && xk.push(Gk ? Gk(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, Tk) : Xk)
                }
                Xk && kk._uploadDataToTextureDirectly(ek, Xk, Sk, Tk)
              } else if (Xk.isRGB) ek.type = 0, 24 === bk ? (ek.format = 4, Zk = Uk * Rk * 3, pk = Qk._GetRGBArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, jk, Lk, zk), kk._uploadDataToTextureDirectly(ek, pk, Sk, Tk)) : (ek.format = 5, Zk = Uk * Rk * 4, pk = Qk._GetRGBAArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer, jk, Lk, zk, hk), kk._uploadDataToTextureDirectly(ek, pk, Sk, Tk));
              else if (Xk.isLuminance) {
                const Xk = kk._getUnpackAlignement(),
                  wk = Uk;
                Zk = Math.floor((Uk + Xk - 1) / Xk) * Xk * (Rk - 1) + wk, pk = Qk._GetLuminanceArrayBuffer(Uk, Rk, Ck.byteOffset + lk, Zk, Ck.buffer), ek.format = 1, ek.type = 0, kk._uploadDataToTextureDirectly(ek, pk, Sk, Tk)
              } else Zk = Math.max(4, Uk) / 4 * Math.max(4, Rk) / 4 * qk, pk = new Uint8Array(Ck.buffer, Ck.byteOffset + lk, Zk), ek.type = 0, kk._uploadCompressedDataToTextureDirectly(ek, ak, Uk, Rk, pk, Sk, Tk)
            }
            lk += bk ? Uk * Rk * (bk / 8) : Zk, Uk *= .5, Rk *= .5, Uk = Math.max(1, Uk), Rk = Math.max(1, Rk)
          }
          if (void 0 !== Jk) break
        }
        xk && xk.length > 0 ? Xk.sphericalPolynomial = Tk.c.ConvertCubeMapToSphericalPolynomial({
          size: Ak[4],
          right: xk[0],
          left: xk[1],
          up: xk[2],
          down: xk[3],
          front: xk[4],
          back: xk[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Xk.sphericalPolynomial = void 0
      }
    }
    Qk.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);