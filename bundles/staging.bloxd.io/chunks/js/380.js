export const id = 380;
export const ids = [379, 380];
export const modules = {
  55870: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      _DDSTextureLoader: () => Qk
    });
    var rk = jk(43307),
      Yk = jk(55851);
    class Qk {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(kk, Rk, jk, Qk) {
        const wk = Rk.YB();
        let Tk, ck = !1,
          yk = 1e3;
        if (Array.isArray(kk))
          for (let rk = 0; rk < kk.length; rk++) {
            const jk = kk[rk];
            Tk = Yk.DDSTools.GetDDSInfo(jk), Rk.width = Tk.width, Rk.height = Tk.height, ck = (Tk.isRGB || Tk.isLuminance || Tk.mipmapCount > 1) && Rk.generateMipMaps, wk._unpackFlipY(Tk.isCompressed), Yk.DDSTools.UploadDDSLevels(wk, Rk, jk, Tk, ck, 6, -1, rk), Tk.isFourCC || 1 !== Tk.mipmapCount ? yk = Tk.mipmapCount - 1 : wk.generateMipMapsForCubemap(Rk)
          } else {
            const Qk = kk;
            Tk = Yk.DDSTools.GetDDSInfo(Qk), Rk.width = Tk.width, Rk.height = Tk.height, jk && (Tk.sphericalPolynomial = new rk.h), ck = (Tk.isRGB || Tk.isLuminance || Tk.mipmapCount > 1) && Rk.generateMipMaps, wk._unpackFlipY(Tk.isCompressed), Yk.DDSTools.UploadDDSLevels(wk, Rk, Qk, Tk, ck, 6), Tk.isFourCC || 1 !== Tk.mipmapCount ? yk = Tk.mipmapCount - 1 : wk.generateMipMapsForCubemap(Rk, !1)
          }
        wk._setCubeMapTextureParams(Rk, ck, yk), Rk.isReady = !0, Rk.onLoadedObservable.notifyObservers(Rk), Rk.onLoadedObservable.clear(), Qk && Qk({
          isDDS: !0,
          width: Rk.width,
          info: Tk,
          data: kk,
          texture: Rk
        })
      }
      loadData(kk, Rk, jk) {
        const rk = Yk.DDSTools.GetDDSInfo(kk),
          Qk = (rk.isRGB || rk.isLuminance || rk.mipmapCount > 1) && Rk.generateMipMaps && Math.max(rk.width, rk.height) >> rk.mipmapCount - 1 === 1;
        jk(rk.width, rk.height, Qk, rk.isFourCC, (() => {
          Yk.DDSTools.UploadDDSLevels(Rk.YB(), Rk, kk, rk, Qk, 1)
        }))
      }
    }
  },
  55860: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(43312),
      Yk = jk(43326),
      Qk = jk(43307),
      wk = jk(43317),
      Tk = jk(43378);
    class ck {
      constructor(kk, Rk, jk, rk) {
        this.name = kk, this.worldAxisForNormal = Rk, this.worldAxisForFileX = jk, this.worldAxisForFileY = rk
      }
    }
    class yk {
      static _NearestPow2Floor(kk) {
        return kk <= 1 ? 1 : 1 << Math.floor(Math.log2(kk))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(kk) {
        if (!kk.isCube) return null;
        kk.e_()?.YB().flushFramebuffer();
        const Rk = kk.getSize().width,
          jk = kk._sphericalPolynomialTargetSize,
          rk = jk > 0 ? this._NearestPow2Floor(jk) : 0,
          Yk = !kk.noMipmap && !0 === kk._texture?.generateMipMaps,
          Qk = rk > 0 && rk < Rk && Yk,
          wk = Qk ? Math.max(0, Math.round(Math.log2(Rk / rk))) : 0,
          Tk = Qk ? Math.max(1, Math.floor(Rk / Math.pow(2, wk))) : Rk,
          ck = kk.readPixels(0, wk, void 0, !1),
          yk = kk.readPixels(1, wk, void 0, !1);
        let Uk, Ak;
        kk.isRenderTarget ? (Uk = kk.readPixels(3, wk, void 0, !1), Ak = kk.readPixels(2, wk, void 0, !1)) : (Uk = kk.readPixels(2, wk, void 0, !1), Ak = kk.readPixels(3, wk, void 0, !1));
        const Ck = kk.readPixels(4, wk, void 0, !1),
          Ek = kk.readPixels(5, wk, void 0, !1),
          Gk = kk.gammaSpace,
          Lk = rk > 0 && rk < Rk && !Qk;
        return new Promise((kk => {
          Promise.all([yk, ck, Uk, Ak, Ck, Ek]).then((jk => {
            let [Yk, Qk, wk, ck, yk, Uk] = jk, Ak = Tk;
            if (Lk) {
              const kk = 4;
              Yk = this._DownsampleFace(Yk, Rk, rk, kk), Qk = this._DownsampleFace(Qk, Rk, rk, kk), wk = this._DownsampleFace(wk, Rk, rk, kk), ck = this._DownsampleFace(ck, Rk, rk, kk), yk = this._DownsampleFace(yk, Rk, rk, kk), Uk = this._DownsampleFace(Uk, Rk, rk, kk), Ak = rk
            }
            const Ck = {
              size: Ak,
              right: Qk,
              left: Yk,
              up: wk,
              down: ck,
              front: yk,
              back: Uk,
              format: 5,
              type: Yk instanceof Float32Array ? 1 : 0,
              gammaSpace: Gk
            };
            kk(this.ConvertCubeMapToSphericalPolynomial(Ck))
          }))
        }))
      }
      static _AreaElement(kk, Rk) {
        return Math.atan2(kk * Rk, Math.sqrt(kk * kk + Rk * Rk + 1))
      }
      static _DownsampleFace(kk, Rk, jk, rk) {
        const Yk = kk instanceof Float32Array ? kk : Float32Array.from(kk),
          Qk = jk * jk * rk,
          wk = new Float32Array(Qk),
          Tk = Rk / jk,
          ck = 1 / (Tk * Tk);
        for (let Uk = 0; Uk < jk; Uk++) {
          const kk = Math.floor(Uk * Tk),
            Qk = Math.floor((Uk + 1) * Tk);
          for (let yk = 0; yk < jk; yk++) {
            const Ak = Math.floor(yk * Tk),
              Ck = Math.floor((yk + 1) * Tk),
              Ek = (Uk * jk + yk) * rk;
            for (let jk = 0; jk < rk; jk++) {
              let Tk = 0;
              for (let wk = kk; wk < Qk; wk++)
                for (let kk = Ak; kk < Ck; kk++) Tk += Yk[(wk * Rk + kk) * rk + jk];
              wk[Ek + jk] = Tk * ck
            }
          }
        }
        if (kk instanceof Float32Array) return wk;
        const yk = new(0, kk.constructor)(Qk);
        for (let Uk = 0; Uk < Qk; Uk++) yk[Uk] = wk[Uk] + .5 | 0;
        return yk
      }
      static ConvertCubeMapToSphericalPolynomial(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = Rk > 0 ? this._NearestPow2Floor(Rk) : 0;
        if (jk > 0 && kk.size > jk) {
          const Rk = 5 === kk.format ? 4 : 3,
            rk = ["right", "left", "up", "down", "front", "back"],
            Yk = {};
          for (const Qk of rk) Yk[Qk] = this._DownsampleFace(kk[Qk], kk.size, jk, Rk);
          kk = {
            ...kk,
            ...Yk,
            size: jk
          }
        }
        const rk = new Qk.d;
        let ck = 0;
        const yk = 2 / kk.size,
          Uk = yk,
          Ak = .5 * yk,
          Ck = Ak - 1;
        for (let Qk = 0; Qk < 6; Qk++) {
          const Rk = this._FileFaces[Qk],
            jk = kk[Rk.name];
          let Ek = Ck;
          const Gk = 5 === kk.format ? 4 : 3;
          for (let Qk = 0; Qk < kk.size; Qk++) {
            let Lk = Ck;
            for (let Uk = 0; Uk < kk.size; Uk++) {
              const Ck = Rk.worldAxisForFileX.scale(Lk).add(Rk.worldAxisForFileY.scale(Ek)).add(Rk.worldAxisForNormal);
              Ck.normalize();
              const Dk = this._AreaElement(Lk - Ak, Ek - Ak) - this._AreaElement(Lk - Ak, Ek + Ak) - this._AreaElement(Lk + Ak, Ek - Ak) + this._AreaElement(Lk + Ak, Ek + Ak);
              let bk = jk[Qk * kk.size * Gk + Uk * Gk + 0],
                Bk = jk[Qk * kk.size * Gk + Uk * Gk + 1],
                Ik = jk[Qk * kk.size * Gk + Uk * Gk + 2];
              isNaN(bk) && (bk = 0), isNaN(Bk) && (Bk = 0), isNaN(Ik) && (Ik = 0), 0 === kk.type && (bk /= 255, Bk /= 255, Ik /= 255), kk.gammaSpace && (bk = Math.pow((0, Yk.d)(bk), wk.k), Bk = Math.pow((0, Yk.d)(Bk), wk.k), Ik = Math.pow((0, Yk.d)(Ik), wk.k));
              const dk = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const kk = Math.max(bk, Bk, Ik);
                if (kk > dk) {
                  const Rk = dk / kk;
                  bk *= Rk, Bk *= Rk, Ik *= Rk
                }
              } else bk = (0, Yk.d)(bk, 0, dk), Bk = (0, Yk.d)(Bk, 0, dk), Ik = (0, Yk.d)(Ik, 0, dk);
              const lk = new Tk.d(bk, Bk, Ik);
              rk.addLight(Ck, lk, Dk), ck += Dk, Lk += yk
            }
            Ek += Uk
          }
        }
        const Ek = 6 * (4 * Math.PI) / 6 / ck;
        return rk.scaleInPlace(Ek), rk.convertIncidentRadianceToIrradiance(), rk.convertIrradianceToLambertianRadiance(), Qk.h.FromHarmonics(rk)
      }
    }
    yk._FileFaces = [new ck("right", new rk.q(1, 0, 0), new rk.q(0, 0, -1), new rk.q(0, -1, 0)), new ck("left", new rk.q(-1, 0, 0), new rk.q(0, 0, 1), new rk.q(0, -1, 0)), new ck("up", new rk.q(0, 1, 0), new rk.q(1, 0, 0), new rk.q(0, 0, 1)), new ck("down", new rk.q(0, -1, 0), new rk.q(1, 0, 0), new rk.q(0, 0, -1)), new ck("front", new rk.q(0, 0, 1), new rk.q(1, 0, 0), new rk.q(0, -1, 0)), new ck("back", new rk.q(0, 0, -1), new rk.q(-1, 0, 0), new rk.q(0, -1, 0))], yk.MAX_HDRI_VALUE = 4096, yk.PRESERVE_CLAMPED_COLORS = !1
  },
  55851: (kk, Rk, jk) => {
    jk.d(Rk, {
      DDSTools: () => Gk
    });
    var rk = jk(43326),
      Yk = jk(43185),
      Qk = jk(55860),
      wk = jk(43400);
    const Tk = 131072,
      ck = 131072;

    function yk(kk) {
      return kk.charCodeAt(0) + (kk.charCodeAt(1) << 8) + (kk.charCodeAt(2) << 16) + (kk.charCodeAt(3) << 24)
    }
    const Uk = yk("DXT1"),
      Ak = yk("DXT3"),
      Ck = yk("DXT5"),
      Ek = yk("DX10");
    class Gk {
      static GetDDSInfo(kk) {
        const Rk = new Int32Array(kk.buffer, kk.byteOffset, 31),
          jk = new Int32Array(kk.buffer, kk.byteOffset, 35);
        let rk = 1;
        Rk[2] & Tk && (rk = Math.max(1, Rk[7]));
        const Yk = Rk[21],
          Qk = Yk === Ek ? jk[32] : 0;
        let wk = 0;
        switch (Yk) {
          case 113:
            wk = 2;
            break;
          case 116:
            wk = 1;
            break;
          case Ek:
            if (10 === Qk) {
              wk = 2;
              break
            }
            if (2 === Qk) {
              wk = 1;
              break
            }
        }
        return {
          width: Rk[4],
          height: Rk[3],
          mipmapCount: rk,
          isFourCC: 4 === (4 & Rk[20]),
          isRGB: 64 === (64 & Rk[20]),
          isLuminance: (Rk[20] & ck) === ck,
          isCube: 512 === (512 & Rk[28]),
          isCompressed: Yk === Uk || Yk === Ak || Yk === Ck,
          dxgiFormat: Qk,
          textureType: wk
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(kk, Rk, jk, rk, Yk, Qk) {
        const Tk = new Float32Array(rk),
          ck = new Uint16Array(Yk, jk);
        let yk = 0;
        for (let Uk = 0; Uk < Rk; Uk++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = 4 * (Rk + Uk * kk);
            Tk[yk] = (0, wk.e)(ck[jk]), Tk[yk + 1] = (0, wk.e)(ck[jk + 1]), Tk[yk + 2] = (0, wk.e)(ck[jk + 2]), Gk.StoreLODInAlphaChannel ? Tk[yk + 3] = Qk : Tk[yk + 3] = (0, wk.e)(ck[jk + 3]), yk += 4
          }
        return Tk
      }
      static _GetHalfFloatRGBAArrayBuffer(kk, Rk, jk, rk, Yk, Qk) {
        if (Gk.StoreLODInAlphaChannel) {
          const Tk = new Uint16Array(rk),
            ck = new Uint16Array(Yk, jk);
          let yk = 0;
          for (let jk = 0; jk < Rk; jk++)
            for (let Rk = 0; Rk < kk; Rk++) {
              const rk = 4 * (Rk + jk * kk);
              Tk[yk] = ck[rk], Tk[yk + 1] = ck[rk + 1], Tk[yk + 2] = ck[rk + 2], Tk[yk + 3] = (0, wk.k)(Qk), yk += 4
            }
          return Tk
        }
        return new Uint16Array(Yk, jk, rk)
      }
      static _GetFloatRGBAArrayBuffer(kk, Rk, jk, rk, Yk, Qk) {
        if (Gk.StoreLODInAlphaChannel) {
          const wk = new Float32Array(rk),
            Tk = new Float32Array(Yk, jk);
          let ck = 0;
          for (let jk = 0; jk < Rk; jk++)
            for (let Rk = 0; Rk < kk; Rk++) {
              const rk = 4 * (Rk + jk * kk);
              wk[ck] = Tk[rk], wk[ck + 1] = Tk[rk + 1], wk[ck + 2] = Tk[rk + 2], wk[ck + 3] = Qk, ck += 4
            }
          return wk
        }
        return new Float32Array(Yk, jk, rk)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(kk, Rk, jk, rk, Yk, Qk) {
        const Tk = new Uint16Array(rk),
          ck = new Float32Array(Yk, jk);
        let yk = 0;
        for (let Uk = 0; Uk < Rk; Uk++)
          for (let Rk = 0; Rk < kk; Rk++) Tk[yk] = (0, wk.k)(ck[yk]), Tk[yk + 1] = (0, wk.k)(ck[yk + 1]), Tk[yk + 2] = (0, wk.k)(ck[yk + 2]), Gk.StoreLODInAlphaChannel ? Tk[yk + 3] = (0, wk.k)(Qk) : Tk[yk + 3] = (0, wk.k)(ck[yk + 3]), yk += 4;
        return Tk
      }
      static _GetFloatAsUIntRGBAArrayBuffer(kk, Rk, jk, Yk, Qk, wk) {
        const Tk = new Uint8Array(Yk),
          ck = new Float32Array(Qk, jk);
        let yk = 0;
        for (let Uk = 0; Uk < Rk; Uk++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = 4 * (Rk + Uk * kk);
            Tk[yk] = 255 * (0, rk.d)(ck[jk]), Tk[yk + 1] = 255 * (0, rk.d)(ck[jk + 1]), Tk[yk + 2] = 255 * (0, rk.d)(ck[jk + 2]), Gk.StoreLODInAlphaChannel ? Tk[yk + 3] = wk : Tk[yk + 3] = 255 * (0, rk.d)(ck[jk + 3]), yk += 4
          }
        return Tk
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(kk, Rk, jk, Yk, Qk, Tk) {
        const ck = new Uint8Array(Yk),
          yk = new Uint16Array(Qk, jk);
        let Uk = 0;
        for (let Ak = 0; Ak < Rk; Ak++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = 4 * (Rk + Ak * kk);
            ck[Uk] = 255 * (0, rk.d)((0, wk.e)(yk[jk])), ck[Uk + 1] = 255 * (0, rk.d)((0, wk.e)(yk[jk + 1])), ck[Uk + 2] = 255 * (0, rk.d)((0, wk.e)(yk[jk + 2])), Gk.StoreLODInAlphaChannel ? ck[Uk + 3] = Tk : ck[Uk + 3] = 255 * (0, rk.d)((0, wk.e)(yk[jk + 3])), Uk += 4
          }
        return ck
      }
      static _GetRGBAArrayBuffer(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        const yk = new Uint8Array(rk),
          Uk = new Uint8Array(Yk, jk);
        let Ak = 0;
        for (let Ck = 0; Ck < Rk; Ck++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = 4 * (Rk + Ck * kk);
            yk[Ak] = Uk[jk + Qk], yk[Ak + 1] = Uk[jk + wk], yk[Ak + 2] = Uk[jk + Tk], yk[Ak + 3] = Uk[jk + ck], Ak += 4
          }
        return yk
      }
      static _ExtractLongWordOrder(kk) {
        return 0 === kk || 255 === kk || -16777216 === kk ? 0 : 1 + Gk._ExtractLongWordOrder(kk >> 8)
      }
      static _GetRGBArrayBuffer(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        const ck = new Uint8Array(rk),
          yk = new Uint8Array(Yk, jk);
        let Uk = 0;
        for (let Ak = 0; Ak < Rk; Ak++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = 3 * (Rk + Ak * kk);
            ck[Uk] = yk[jk + Qk], ck[Uk + 1] = yk[jk + wk], ck[Uk + 2] = yk[jk + Tk], Uk += 3
          }
        return ck
      }
      static _GetLuminanceArrayBuffer(kk, Rk, jk, rk, Yk) {
        const Qk = new Uint8Array(rk),
          wk = new Uint8Array(Yk, jk);
        let Tk = 0;
        for (let ck = 0; ck < Rk; ck++)
          for (let Rk = 0; Rk < kk; Rk++) {
            const jk = Rk + ck * kk;
            Qk[Tk] = wk[jk], Tk++
          }
        return Qk
      }
      static UploadDDSLevels(kk, Rk, jk, rk, wk, ck) {
        let yk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Lk = arguments.length > 7 ? arguments[7] : void 0,
          Dk = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          bk = null;
        rk.sphericalPolynomial && (bk = []);
        const Bk = !!kk.getCaps().s3tc;
        Rk.generateMipMaps = wk;
        const Ik = new Int32Array(jk.buffer, jk.byteOffset, 31);
        let dk, lk, Sk, qk, nk, Kk, ak, pk = 0,
          zk = 0,
          Fk = 1;
        if (542327876 !== Ik[0]) return void Yk.b.Error("Invalid magic number in DDS header");
        if (!rk.isFourCC && !rk.isRGB && !rk.isLuminance) return void Yk.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (rk.isCompressed && !Bk) return void Yk.b.Error("Compressed textures are not supported on this platform.");
        let Hk = Ik[22];
        qk = Ik[1] + 4;
        let Zk = !1;
        if (rk.isFourCC) switch (dk = Ik[21], dk) {
          case Uk:
            Fk = 8, zk = 33777;
            break;
          case Ak:
            Fk = 16, zk = 33778;
            break;
          case Ck:
            Fk = 16, zk = 33779;
            break;
          case 113:
            Zk = !0, Hk = 64;
            break;
          case 116:
            Zk = !0, Hk = 128;
            break;
          case Ek: {
            qk += 20;
            let kk = !1;
            switch (rk.dxgiFormat) {
              case 10:
                Zk = !0, Hk = 64, kk = !0;
                break;
              case 2:
                Zk = !0, Hk = 128, kk = !0;
                break;
              case 88:
                rk.isRGB = !0, rk.isFourCC = !1, Hk = 32, kk = !0
            }
            if (kk) break
          }
          default:
            return void Yk.b.Error(["Unsupported FourCC code:", (tk = dk, String.fromCharCode(255 & tk, tk >> 8 & 255, tk >> 16 & 255, tk >> 24 & 255))])
        }
        var tk;
        const Xk = Gk._ExtractLongWordOrder(Ik[23]),
          xk = Gk._ExtractLongWordOrder(Ik[24]),
          Jk = Gk._ExtractLongWordOrder(Ik[25]),
          Nk = Gk._ExtractLongWordOrder(Ik[26]);
        Zk && (zk = kk._getRGBABufferInternalSizedFormat(rk.textureType)), Kk = 1, Ik[2] & Tk && !1 !== wk && (Kk = Math.max(1, Ik[7]));
        const vk = Lk || 0,
          fk = kk.getCaps();
        for (let Yk = vk; Yk < ck; Yk++) {
          for (lk = Ik[4], Sk = Ik[3], ak = 0; ak < Kk; ++ak) {
            if (-1 === yk || yk === ak) {
              const Qk = -1 === yk ? ak : 0;
              if (!rk.isCompressed && rk.isFourCC) {
                Rk.format = 5, pk = lk * Sk * 4;
                let rk = null;
                if (kk._badOS || kk._badDesktopOS || !fk.textureHalfFloat && !fk.textureFloat) 128 === Hk ? (rk = Gk._GetFloatAsUIntRGBAArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk), bk && 0 == Qk && bk.push(Gk._GetFloatRGBAArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk))) : 64 === Hk && (rk = Gk._GetHalfFloatAsUIntRGBAArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk), bk && 0 == Qk && bk.push(Gk._GetHalfFloatAsFloatRGBAArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk))), Rk.type = 0;
                else {
                  const kk = fk.textureFloat && (Dk && fk.textureFloatLinearFiltering || !Dk),
                    Yk = fk.textureHalfFloat && (Dk && fk.textureHalfFloatLinearFiltering || !Dk),
                    wk = (128 === Hk || 64 === Hk && !Yk) && kk ? 1 : (64 === Hk || 128 === Hk && !kk) && Yk ? 2 : 0;
                  let Tk, ck = null;
                  if (128 === Hk) switch (wk) {
                    case 1:
                      Tk = Gk._GetFloatRGBAArrayBuffer, ck = null;
                      break;
                    case 2:
                      Tk = Gk._GetFloatAsHalfFloatRGBAArrayBuffer, ck = Gk._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Tk = Gk._GetFloatAsUIntRGBAArrayBuffer, ck = Gk._GetFloatRGBAArrayBuffer
                  } else switch (wk) {
                    case 1:
                      Tk = Gk._GetHalfFloatAsFloatRGBAArrayBuffer, ck = null;
                      break;
                    case 2:
                      Tk = Gk._GetHalfFloatRGBAArrayBuffer, ck = Gk._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Tk = Gk._GetHalfFloatAsUIntRGBAArrayBuffer, ck = Gk._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Rk.type = wk, rk = Tk(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk), bk && 0 == Qk && bk.push(ck ? ck(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Qk) : rk)
                }
                rk && kk._uploadDataToTextureDirectly(Rk, rk, Yk, Qk)
              } else if (rk.isRGB) Rk.type = 0, 24 === Hk ? (Rk.format = 4, pk = lk * Sk * 3, nk = Gk._GetRGBArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Xk, xk, Jk), kk._uploadDataToTextureDirectly(Rk, nk, Yk, Qk)) : (Rk.format = 5, pk = lk * Sk * 4, nk = Gk._GetRGBAArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer, Xk, xk, Jk, Nk), kk._uploadDataToTextureDirectly(Rk, nk, Yk, Qk));
              else if (rk.isLuminance) {
                const rk = kk._getUnpackAlignement(),
                  wk = lk;
                pk = Math.floor((lk + rk - 1) / rk) * rk * (Sk - 1) + wk, nk = Gk._GetLuminanceArrayBuffer(lk, Sk, jk.byteOffset + qk, pk, jk.buffer), Rk.format = 1, Rk.type = 0, kk._uploadDataToTextureDirectly(Rk, nk, Yk, Qk)
              } else pk = Math.max(4, lk) / 4 * Math.max(4, Sk) / 4 * Fk, nk = new Uint8Array(jk.buffer, jk.byteOffset + qk, pk), Rk.type = 0, kk._uploadCompressedDataToTextureDirectly(Rk, zk, lk, Sk, nk, Yk, Qk)
            }
            qk += Hk ? lk * Sk * (Hk / 8) : pk, lk *= .5, Sk *= .5, lk = Math.max(1, lk), Sk = Math.max(1, Sk)
          }
          if (void 0 !== Lk) break
        }
        bk && bk.length > 0 ? rk.sphericalPolynomial = Qk.c.ConvertCubeMapToSphericalPolynomial({
          size: Ik[4],
          right: bk[0],
          left: bk[1],
          up: bk[2],
          down: bk[3],
          front: bk[4],
          back: bk[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : rk.sphericalPolynomial = void 0
      }
    }
    Gk.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);