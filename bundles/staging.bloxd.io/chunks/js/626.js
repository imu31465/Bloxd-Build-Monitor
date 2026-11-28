export const id = 626;
export const ids = [625, 626];
export const modules = {
  54163: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _DDSTextureLoader: () => Kt
    });
    var dt = bt(41792),
      qt = bt(54147);
    class Kt {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(tt, jt, bt, Kt) {
        const Wt = jt.HI();
        let Dt, Qt = !1,
          Ct = 1e3;
        if (Array.isArray(tt))
          for (let dt = 0; dt < tt.length; dt++) {
            const bt = tt[dt];
            Dt = qt.DDSTools.GetDDSInfo(bt), jt.width = Dt.width, jt.height = Dt.height, Qt = (Dt.isRGB || Dt.isLuminance || Dt.mipmapCount > 1) && jt.generateMipMaps, Wt._unpackFlipY(Dt.isCompressed), qt.DDSTools.UploadDDSLevels(Wt, jt, bt, Dt, Qt, 6, -1, dt), Dt.isFourCC || 1 !== Dt.mipmapCount ? Ct = Dt.mipmapCount - 1 : Wt.generateMipMapsForCubemap(jt)
          } else {
            const Kt = tt;
            Dt = qt.DDSTools.GetDDSInfo(Kt), jt.width = Dt.width, jt.height = Dt.height, bt && (Dt.sphericalPolynomial = new dt.i), Qt = (Dt.isRGB || Dt.isLuminance || Dt.mipmapCount > 1) && jt.generateMipMaps, Wt._unpackFlipY(Dt.isCompressed), qt.DDSTools.UploadDDSLevels(Wt, jt, Kt, Dt, Qt, 6), Dt.isFourCC || 1 !== Dt.mipmapCount ? Ct = Dt.mipmapCount - 1 : Wt.generateMipMapsForCubemap(jt, !1)
          }
        Wt._setCubeMapTextureParams(jt, Qt, Ct), jt.isReady = !0, jt.onLoadedObservable.notifyObservers(jt), jt.onLoadedObservable.clear(), Kt && Kt({
          isDDS: !0,
          width: jt.width,
          info: Dt,
          data: tt,
          texture: jt
        })
      }
      loadData(tt, jt, bt) {
        const dt = qt.DDSTools.GetDDSInfo(tt),
          Kt = (dt.isRGB || dt.isLuminance || dt.mipmapCount > 1) && jt.generateMipMaps && Math.max(dt.width, dt.height) >> dt.mipmapCount - 1 === 1;
        bt(dt.width, dt.height, Kt, dt.isFourCC, (() => {
          qt.DDSTools.UploadDDSLevels(jt.HI(), jt, tt, dt, Kt, 1)
        }))
      }
    }
  },
  54152: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(41792),
      Wt = bt(38553),
      Dt = bt(38663);
    class Qt {
      constructor(tt, jt, bt, dt) {
        this.name = tt, this.worldAxisForNormal = jt, this.worldAxisForFileX = bt, this.worldAxisForFileY = dt
      }
    }
    class Ct {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.Hx()?.HI().flushFramebuffer();
        const jt = tt.getSize().width,
          bt = tt._sphericalPolynomialTargetSize,
          dt = bt > 0 ? this._NearestPow2Floor(bt) : 0,
          qt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          Kt = dt > 0 && dt < jt && qt,
          Wt = Kt ? Math.max(0, Math.round(Math.log2(jt / dt))) : 0,
          Dt = Kt ? Math.max(1, Math.floor(jt / Math.pow(2, Wt))) : jt,
          Qt = tt.readPixels(0, Wt, void 0, !1),
          Ct = tt.readPixels(1, Wt, void 0, !1);
        let Jt, Vt;
        tt.isRenderTarget ? (Jt = tt.readPixels(3, Wt, void 0, !1), Vt = tt.readPixels(2, Wt, void 0, !1)) : (Jt = tt.readPixels(2, Wt, void 0, !1), Vt = tt.readPixels(3, Wt, void 0, !1));
        const pt = tt.readPixels(4, Wt, void 0, !1),
          It = tt.readPixels(5, Wt, void 0, !1),
          Tt = tt.gammaSpace,
          nt = dt > 0 && dt < jt && !Kt;
        return new Promise((tt => {
          Promise.all([Ct, Qt, Jt, Vt, pt, It]).then((bt => {
            let [qt, Kt, Wt, Qt, Ct, Jt] = bt, Vt = Dt;
            if (nt) {
              const tt = 4;
              qt = this._DownsampleFace(qt, jt, dt, tt), Kt = this._DownsampleFace(Kt, jt, dt, tt), Wt = this._DownsampleFace(Wt, jt, dt, tt), Qt = this._DownsampleFace(Qt, jt, dt, tt), Ct = this._DownsampleFace(Ct, jt, dt, tt), Jt = this._DownsampleFace(Jt, jt, dt, tt), Vt = dt
            }
            const pt = {
              size: Vt,
              right: Kt,
              left: qt,
              up: Wt,
              down: Qt,
              front: Ct,
              back: Jt,
              format: 5,
              type: qt instanceof Float32Array ? 1 : 0,
              gammaSpace: Tt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(pt))
          }))
        }))
      }
      static _AreaElement(tt, jt) {
        return Math.atan2(tt * jt, Math.sqrt(tt * tt + jt * jt + 1))
      }
      static _DownsampleFace(tt, jt, bt, dt) {
        const qt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          Kt = bt * bt * dt,
          Wt = new Float32Array(Kt),
          Dt = jt / bt,
          Qt = 1 / (Dt * Dt);
        for (let Jt = 0; Jt < bt; Jt++) {
          const tt = Math.floor(Jt * Dt),
            Kt = Math.floor((Jt + 1) * Dt);
          for (let Ct = 0; Ct < bt; Ct++) {
            const Vt = Math.floor(Ct * Dt),
              pt = Math.floor((Ct + 1) * Dt),
              It = (Jt * bt + Ct) * dt;
            for (let bt = 0; bt < dt; bt++) {
              let Dt = 0;
              for (let Wt = tt; Wt < Kt; Wt++)
                for (let tt = Vt; tt < pt; tt++) Dt += qt[(Wt * jt + tt) * dt + bt];
              Wt[It + bt] = Dt * Qt
            }
          }
        }
        if (tt instanceof Float32Array) return Wt;
        const Ct = new(0, tt.constructor)(Kt);
        for (let Jt = 0; Jt < Kt; Jt++) Ct[Jt] = Wt[Jt] + .5 | 0;
        return Ct
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = jt > 0 ? this._NearestPow2Floor(jt) : 0;
        if (bt > 0 && tt.size > bt) {
          const jt = 5 === tt.format ? 4 : 3,
            dt = ["right", "left", "up", "down", "front", "back"],
            qt = {};
          for (const Kt of dt) qt[Kt] = this._DownsampleFace(tt[Kt], tt.size, bt, jt);
          tt = {
            ...tt,
            ...qt,
            size: bt
          }
        }
        const dt = new Kt.e;
        let Qt = 0;
        const Ct = 2 / tt.size,
          Jt = Ct,
          Vt = .5 * Ct,
          pt = Vt - 1;
        for (let Kt = 0; Kt < 6; Kt++) {
          const jt = this._FileFaces[Kt],
            bt = tt[jt.name];
          let It = pt;
          const Tt = 5 === tt.format ? 4 : 3;
          for (let Kt = 0; Kt < tt.size; Kt++) {
            let nt = pt;
            for (let Jt = 0; Jt < tt.size; Jt++) {
              const pt = jt.worldAxisForFileX.scale(nt).add(jt.worldAxisForFileY.scale(It)).add(jt.worldAxisForNormal);
              pt.normalize();
              const ot = this._AreaElement(nt - Vt, It - Vt) - this._AreaElement(nt - Vt, It + Vt) - this._AreaElement(nt + Vt, It - Vt) + this._AreaElement(nt + Vt, It + Vt);
              let rt = bt[Kt * tt.size * Tt + Jt * Tt + 0],
                it = bt[Kt * tt.size * Tt + Jt * Tt + 1],
                Rt = bt[Kt * tt.size * Tt + Jt * Tt + 2];
              isNaN(rt) && (rt = 0), isNaN(it) && (it = 0), isNaN(Rt) && (Rt = 0), 0 === tt.type && (rt /= 255, it /= 255, Rt /= 255), tt.gammaSpace && (rt = Math.pow((0, qt.Clamp)(rt), Wt.i), it = Math.pow((0, qt.Clamp)(it), Wt.i), Rt = Math.pow((0, qt.Clamp)(Rt), Wt.i));
              const zt = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(rt, it, Rt);
                if (tt > zt) {
                  const jt = zt / tt;
                  rt *= jt, it *= jt, Rt *= jt
                }
              } else rt = (0, qt.Clamp)(rt, 0, zt), it = (0, qt.Clamp)(it, 0, zt), Rt = (0, qt.Clamp)(Rt, 0, zt);
              const lt = new Dt.b(rt, it, Rt);
              dt.addLight(pt, lt, ot), Qt += ot, nt += Ct
            }
            It += Jt
          }
        }
        const It = 6 * (4 * Math.PI) / 6 / Qt;
        return dt.scaleInPlace(It), dt.convertIncidentRadianceToIrradiance(), dt.convertIrradianceToLambertianRadiance(), Kt.i.FromHarmonics(dt)
      }
    }
    Ct._FileFaces = [new Qt("right", new dt.o(1, 0, 0), new dt.o(0, 0, -1), new dt.o(0, -1, 0)), new Qt("left", new dt.o(-1, 0, 0), new dt.o(0, 0, 1), new dt.o(0, -1, 0)), new Qt("up", new dt.o(0, 1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, 1)), new Qt("down", new dt.o(0, -1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, -1)), new Qt("front", new dt.o(0, 0, 1), new dt.o(1, 0, 0), new dt.o(0, -1, 0)), new Qt("back", new dt.o(0, 0, -1), new dt.o(-1, 0, 0), new dt.o(0, -1, 0))], Ct.MAX_HDRI_VALUE = 4096, Ct.PRESERVE_CLAMPED_COLORS = !1
  },
  54147: (tt, jt, bt) => {
    bt.d(jt, {
      DDSTools: () => Tt
    });
    var dt = bt(38584),
      qt = bt(40187),
      Kt = bt(54152),
      Wt = bt(41882);
    const Dt = 131072,
      Qt = 131072;

    function Ct(tt) {
      return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
    }
    const Jt = Ct("DXT1"),
      Vt = Ct("DXT3"),
      pt = Ct("DXT5"),
      It = Ct("DX10");
    class Tt {
      static GetDDSInfo(tt) {
        const jt = new Int32Array(tt.buffer, tt.byteOffset, 31),
          bt = new Int32Array(tt.buffer, tt.byteOffset, 35);
        let dt = 1;
        jt[2] & Dt && (dt = Math.max(1, jt[7]));
        const qt = jt[21],
          Kt = qt === It ? bt[32] : 0;
        let Wt = 0;
        switch (qt) {
          case 113:
            Wt = 2;
            break;
          case 116:
            Wt = 1;
            break;
          case It:
            if (10 === Kt) {
              Wt = 2;
              break
            }
            if (2 === Kt) {
              Wt = 1;
              break
            }
        }
        return {
          width: jt[4],
          height: jt[3],
          mipmapCount: dt,
          isFourCC: 4 === (4 & jt[20]),
          isRGB: 64 === (64 & jt[20]),
          isLuminance: (jt[20] & Qt) === Qt,
          isCube: 512 === (512 & jt[28]),
          isCompressed: qt === Jt || qt === Vt || qt === pt,
          dxgiFormat: Kt,
          textureType: Wt
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(tt, jt, bt, dt, qt, Kt) {
        const Dt = new Float32Array(dt),
          Qt = new Uint16Array(qt, bt);
        let Ct = 0;
        for (let Jt = 0; Jt < jt; Jt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = 4 * (jt + Jt * tt);
            Dt[Ct] = (0, Wt.c)(Qt[bt]), Dt[Ct + 1] = (0, Wt.c)(Qt[bt + 1]), Dt[Ct + 2] = (0, Wt.c)(Qt[bt + 2]), Tt.StoreLODInAlphaChannel ? Dt[Ct + 3] = Kt : Dt[Ct + 3] = (0, Wt.c)(Qt[bt + 3]), Ct += 4
          }
        return Dt
      }
      static _GetHalfFloatRGBAArrayBuffer(tt, jt, bt, dt, qt, Kt) {
        if (Tt.StoreLODInAlphaChannel) {
          const Dt = new Uint16Array(dt),
            Qt = new Uint16Array(qt, bt);
          let Ct = 0;
          for (let bt = 0; bt < jt; bt++)
            for (let jt = 0; jt < tt; jt++) {
              const dt = 4 * (jt + bt * tt);
              Dt[Ct] = Qt[dt], Dt[Ct + 1] = Qt[dt + 1], Dt[Ct + 2] = Qt[dt + 2], Dt[Ct + 3] = (0, Wt.g)(Kt), Ct += 4
            }
          return Dt
        }
        return new Uint16Array(qt, bt, dt)
      }
      static _GetFloatRGBAArrayBuffer(tt, jt, bt, dt, qt, Kt) {
        if (Tt.StoreLODInAlphaChannel) {
          const Wt = new Float32Array(dt),
            Dt = new Float32Array(qt, bt);
          let Qt = 0;
          for (let bt = 0; bt < jt; bt++)
            for (let jt = 0; jt < tt; jt++) {
              const dt = 4 * (jt + bt * tt);
              Wt[Qt] = Dt[dt], Wt[Qt + 1] = Dt[dt + 1], Wt[Qt + 2] = Dt[dt + 2], Wt[Qt + 3] = Kt, Qt += 4
            }
          return Wt
        }
        return new Float32Array(qt, bt, dt)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(tt, jt, bt, dt, qt, Kt) {
        const Dt = new Uint16Array(dt),
          Qt = new Float32Array(qt, bt);
        let Ct = 0;
        for (let Jt = 0; Jt < jt; Jt++)
          for (let jt = 0; jt < tt; jt++) Dt[Ct] = (0, Wt.g)(Qt[Ct]), Dt[Ct + 1] = (0, Wt.g)(Qt[Ct + 1]), Dt[Ct + 2] = (0, Wt.g)(Qt[Ct + 2]), Tt.StoreLODInAlphaChannel ? Dt[Ct + 3] = (0, Wt.g)(Kt) : Dt[Ct + 3] = (0, Wt.g)(Qt[Ct + 3]), Ct += 4;
        return Dt
      }
      static _GetFloatAsUIntRGBAArrayBuffer(tt, jt, bt, qt, Kt, Wt) {
        const Dt = new Uint8Array(qt),
          Qt = new Float32Array(Kt, bt);
        let Ct = 0;
        for (let Jt = 0; Jt < jt; Jt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = 4 * (jt + Jt * tt);
            Dt[Ct] = 255 * (0, dt.Clamp)(Qt[bt]), Dt[Ct + 1] = 255 * (0, dt.Clamp)(Qt[bt + 1]), Dt[Ct + 2] = 255 * (0, dt.Clamp)(Qt[bt + 2]), Tt.StoreLODInAlphaChannel ? Dt[Ct + 3] = Wt : Dt[Ct + 3] = 255 * (0, dt.Clamp)(Qt[bt + 3]), Ct += 4
          }
        return Dt
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(tt, jt, bt, qt, Kt, Dt) {
        const Qt = new Uint8Array(qt),
          Ct = new Uint16Array(Kt, bt);
        let Jt = 0;
        for (let Vt = 0; Vt < jt; Vt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = 4 * (jt + Vt * tt);
            Qt[Jt] = 255 * (0, dt.Clamp)((0, Wt.c)(Ct[bt])), Qt[Jt + 1] = 255 * (0, dt.Clamp)((0, Wt.c)(Ct[bt + 1])), Qt[Jt + 2] = 255 * (0, dt.Clamp)((0, Wt.c)(Ct[bt + 2])), Tt.StoreLODInAlphaChannel ? Qt[Jt + 3] = Dt : Qt[Jt + 3] = 255 * (0, dt.Clamp)((0, Wt.c)(Ct[bt + 3])), Jt += 4
          }
        return Qt
      }
      static _GetRGBAArrayBuffer(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt) {
        const Ct = new Uint8Array(dt),
          Jt = new Uint8Array(qt, bt);
        let Vt = 0;
        for (let pt = 0; pt < jt; pt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = 4 * (jt + pt * tt);
            Ct[Vt] = Jt[bt + Kt], Ct[Vt + 1] = Jt[bt + Wt], Ct[Vt + 2] = Jt[bt + Dt], Ct[Vt + 3] = Jt[bt + Qt], Vt += 4
          }
        return Ct
      }
      static _ExtractLongWordOrder(tt) {
        return 0 === tt || 255 === tt || -16777216 === tt ? 0 : 1 + Tt._ExtractLongWordOrder(tt >> 8)
      }
      static _GetRGBArrayBuffer(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = new Uint8Array(dt),
          Ct = new Uint8Array(qt, bt);
        let Jt = 0;
        for (let Vt = 0; Vt < jt; Vt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = 3 * (jt + Vt * tt);
            Qt[Jt] = Ct[bt + Kt], Qt[Jt + 1] = Ct[bt + Wt], Qt[Jt + 2] = Ct[bt + Dt], Jt += 3
          }
        return Qt
      }
      static _GetLuminanceArrayBuffer(tt, jt, bt, dt, qt) {
        const Kt = new Uint8Array(dt),
          Wt = new Uint8Array(qt, bt);
        let Dt = 0;
        for (let Qt = 0; Qt < jt; Qt++)
          for (let jt = 0; jt < tt; jt++) {
            const bt = jt + Qt * tt;
            Kt[Dt] = Wt[bt], Dt++
          }
        return Kt
      }
      static UploadDDSLevels(tt, jt, bt, dt, Wt, Qt) {
        let Ct = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          nt = arguments.length > 7 ? arguments[7] : void 0,
          ot = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          rt = null;
        dt.sphericalPolynomial && (rt = []);
        const it = !!tt.getCaps().s3tc;
        jt.generateMipMaps = Wt;
        const Rt = new Int32Array(bt.buffer, bt.byteOffset, 31);
        let zt, lt, Bt, Yt, Nt, vt, Ot, St = 0,
          Mt = 0,
          Ht = 1;
        if (542327876 !== Rt[0]) return void qt.d.Error("Invalid magic number in DDS header");
        if (!dt.isFourCC && !dt.isRGB && !dt.isLuminance) return void qt.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (dt.isCompressed && !it) return void qt.d.Error("Compressed textures are not supported on this platform.");
        let ct = Rt[22];
        Yt = Rt[1] + 4;
        let st = !1;
        if (dt.isFourCC) switch (zt = Rt[21], zt) {
          case Jt:
            Ht = 8, Mt = 33777;
            break;
          case Vt:
            Ht = 16, Mt = 33778;
            break;
          case pt:
            Ht = 16, Mt = 33779;
            break;
          case 113:
            st = !0, ct = 64;
            break;
          case 116:
            st = !0, ct = 128;
            break;
          case It: {
            Yt += 20;
            let tt = !1;
            switch (dt.dxgiFormat) {
              case 10:
                st = !0, ct = 64, tt = !0;
                break;
              case 2:
                st = !0, ct = 128, tt = !0;
                break;
              case 88:
                dt.isRGB = !0, dt.isFourCC = !1, ct = 32, tt = !0
            }
            if (tt) break
          }
          default:
            return void qt.d.Error(["Unsupported FourCC code:", (mt = zt, String.fromCharCode(255 & mt, mt >> 8 & 255, mt >> 16 & 255, mt >> 24 & 255))])
        }
        var mt;
        const et = Tt._ExtractLongWordOrder(Rt[23]),
          Ut = Tt._ExtractLongWordOrder(Rt[24]),
          Gt = Tt._ExtractLongWordOrder(Rt[25]),
          xt = Tt._ExtractLongWordOrder(Rt[26]);
        st && (Mt = tt._getRGBABufferInternalSizedFormat(dt.textureType)), vt = 1, Rt[2] & Dt && !1 !== Wt && (vt = Math.max(1, Rt[7]));
        const ht = nt || 0,
          Zt = tt.getCaps();
        for (let qt = ht; qt < Qt; qt++) {
          for (lt = Rt[4], Bt = Rt[3], Ot = 0; Ot < vt; ++Ot) {
            if (-1 === Ct || Ct === Ot) {
              const Kt = -1 === Ct ? Ot : 0;
              if (!dt.isCompressed && dt.isFourCC) {
                jt.format = 5, St = lt * Bt * 4;
                let dt = null;
                if (tt._badOS || tt._badDesktopOS || !Zt.textureHalfFloat && !Zt.textureFloat) 128 === ct ? (dt = Tt._GetFloatAsUIntRGBAArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt), rt && 0 == Kt && rt.push(Tt._GetFloatRGBAArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt))) : 64 === ct && (dt = Tt._GetHalfFloatAsUIntRGBAArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt), rt && 0 == Kt && rt.push(Tt._GetHalfFloatAsFloatRGBAArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt))), jt.type = 0;
                else {
                  const tt = Zt.textureFloat && (ot && Zt.textureFloatLinearFiltering || !ot),
                    qt = Zt.textureHalfFloat && (ot && Zt.textureHalfFloatLinearFiltering || !ot),
                    Wt = (128 === ct || 64 === ct && !qt) && tt ? 1 : (64 === ct || 128 === ct && !tt) && qt ? 2 : 0;
                  let Dt, Qt = null;
                  if (128 === ct) switch (Wt) {
                    case 1:
                      Dt = Tt._GetFloatRGBAArrayBuffer, Qt = null;
                      break;
                    case 2:
                      Dt = Tt._GetFloatAsHalfFloatRGBAArrayBuffer, Qt = Tt._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Dt = Tt._GetFloatAsUIntRGBAArrayBuffer, Qt = Tt._GetFloatRGBAArrayBuffer
                  } else switch (Wt) {
                    case 1:
                      Dt = Tt._GetHalfFloatAsFloatRGBAArrayBuffer, Qt = null;
                      break;
                    case 2:
                      Dt = Tt._GetHalfFloatRGBAArrayBuffer, Qt = Tt._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Dt = Tt._GetHalfFloatAsUIntRGBAArrayBuffer, Qt = Tt._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  jt.type = Wt, dt = Dt(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt), rt && 0 == Kt && rt.push(Qt ? Qt(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, Kt) : dt)
                }
                dt && tt._uploadDataToTextureDirectly(jt, dt, qt, Kt)
              } else if (dt.isRGB) jt.type = 0, 24 === ct ? (jt.format = 4, St = lt * Bt * 3, Nt = Tt._GetRGBArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, et, Ut, Gt), tt._uploadDataToTextureDirectly(jt, Nt, qt, Kt)) : (jt.format = 5, St = lt * Bt * 4, Nt = Tt._GetRGBAArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer, et, Ut, Gt, xt), tt._uploadDataToTextureDirectly(jt, Nt, qt, Kt));
              else if (dt.isLuminance) {
                const dt = tt._getUnpackAlignement(),
                  Wt = lt;
                St = Math.floor((lt + dt - 1) / dt) * dt * (Bt - 1) + Wt, Nt = Tt._GetLuminanceArrayBuffer(lt, Bt, bt.byteOffset + Yt, St, bt.buffer), jt.format = 1, jt.type = 0, tt._uploadDataToTextureDirectly(jt, Nt, qt, Kt)
              } else St = Math.max(4, lt) / 4 * Math.max(4, Bt) / 4 * Ht, Nt = new Uint8Array(bt.buffer, bt.byteOffset + Yt, St), jt.type = 0, tt._uploadCompressedDataToTextureDirectly(jt, Mt, lt, Bt, Nt, qt, Kt)
            }
            Yt += ct ? lt * Bt * (ct / 8) : St, lt *= .5, Bt *= .5, lt = Math.max(1, lt), Bt = Math.max(1, Bt)
          }
          if (void 0 !== nt) break
        }
        rt && rt.length > 0 ? dt.sphericalPolynomial = Kt.d.ConvertCubeMapToSphericalPolynomial({
          size: Rt[4],
          right: rt[0],
          left: rt[1],
          up: rt[2],
          down: rt[3],
          front: rt[4],
          back: rt[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : dt.sphericalPolynomial = void 0
      }
    }
    Tt.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);