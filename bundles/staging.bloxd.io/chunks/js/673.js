export const id = 673;
export const ids = [672, 673];
export const modules = {
  57950: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      _DDSTextureLoader: () => At
    });
    var Lt = ht(44818),
      Rt = ht(57934);
    class At {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(tt, pt, ht, At) {
        const bt = pt.Vr();
        let Ut, Gt = !1,
          et = 1e3;
        if (Array.isArray(tt))
          for (let Lt = 0; Lt < tt.length; Lt++) {
            const ht = tt[Lt];
            Ut = Rt.DDSTools.GetDDSInfo(ht), pt.width = Ut.width, pt.height = Ut.height, Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, ht, Ut, Gt, 6, -1, Lt), Ut.isFourCC || 1 !== Ut.mipmapCount ? et = Ut.mipmapCount - 1 : bt.generateMipMapsForCubemap(pt)
          } else {
            const At = tt;
            Ut = Rt.DDSTools.GetDDSInfo(At), pt.width = Ut.width, pt.height = Ut.height, ht && (Ut.sphericalPolynomial = new Lt.f), Gt = (Ut.isRGB || Ut.isLuminance || Ut.mipmapCount > 1) && pt.generateMipMaps, bt._unpackFlipY(Ut.isCompressed), Rt.DDSTools.UploadDDSLevels(bt, pt, At, Ut, Gt, 6), Ut.isFourCC || 1 !== Ut.mipmapCount ? et = Ut.mipmapCount - 1 : bt.generateMipMapsForCubemap(pt, !1)
          }
        bt._setCubeMapTextureParams(pt, Gt, et), pt.isReady = !0, pt.onLoadedObservable.notifyObservers(pt), pt.onLoadedObservable.clear(), At && At({
          isDDS: !0,
          width: pt.width,
          info: Ut,
          data: tt,
          texture: pt
        })
      }
      loadData(tt, pt, ht) {
        const Lt = Rt.DDSTools.GetDDSInfo(tt),
          At = (Lt.isRGB || Lt.isLuminance || Lt.mipmapCount > 1) && pt.generateMipMaps && Math.max(Lt.width, Lt.height) >> Lt.mipmapCount - 1 === 1;
        ht(Lt.width, Lt.height, At, Lt.isFourCC, (() => {
          Rt.DDSTools.UploadDDSLevels(pt.Vr(), pt, tt, Lt, At, 1)
        }))
      }
    }
  },
  57939: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(44818),
      bt = ht(41232),
      Ut = ht(41329);
    class Gt {
      constructor(tt, pt, ht, Lt) {
        this.name = tt, this.worldAxisForNormal = pt, this.worldAxisForFileX = ht, this.worldAxisForFileY = Lt
      }
    }
    class et {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.bJ()?.Vr().flushFramebuffer();
        const pt = tt.getSize().width,
          ht = tt._sphericalPolynomialTargetSize,
          Lt = ht > 0 ? this._NearestPow2Floor(ht) : 0,
          Rt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          At = Lt > 0 && Lt < pt && Rt,
          bt = At ? Math.max(0, Math.round(Math.log2(pt / Lt))) : 0,
          Ut = At ? Math.max(1, Math.floor(pt / Math.pow(2, bt))) : pt,
          Gt = tt.readPixels(0, bt, void 0, !1),
          et = tt.readPixels(1, bt, void 0, !1);
        let kt, mt;
        tt.isRenderTarget ? (kt = tt.readPixels(3, bt, void 0, !1), mt = tt.readPixels(2, bt, void 0, !1)) : (kt = tt.readPixels(2, bt, void 0, !1), mt = tt.readPixels(3, bt, void 0, !1));
        const Tt = tt.readPixels(4, bt, void 0, !1),
          Ot = tt.readPixels(5, bt, void 0, !1),
          rt = tt.gammaSpace,
          ft = Lt > 0 && Lt < pt && !At;
        return new Promise((tt => {
          Promise.all([et, Gt, kt, mt, Tt, Ot]).then((ht => {
            let [Rt, At, bt, Gt, et, kt] = ht, mt = Ut;
            if (ft) {
              const tt = 4;
              Rt = this._DownsampleFace(Rt, pt, Lt, tt), At = this._DownsampleFace(At, pt, Lt, tt), bt = this._DownsampleFace(bt, pt, Lt, tt), Gt = this._DownsampleFace(Gt, pt, Lt, tt), et = this._DownsampleFace(et, pt, Lt, tt), kt = this._DownsampleFace(kt, pt, Lt, tt), mt = Lt
            }
            const Tt = {
              size: mt,
              right: At,
              left: Rt,
              up: bt,
              down: Gt,
              front: et,
              back: kt,
              format: 5,
              type: Rt instanceof Float32Array ? 1 : 0,
              gammaSpace: rt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(Tt))
          }))
        }))
      }
      static _AreaElement(tt, pt) {
        return Math.atan2(tt * pt, Math.sqrt(tt * tt + pt * pt + 1))
      }
      static _DownsampleFace(tt, pt, ht, Lt) {
        const Rt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          At = ht * ht * Lt,
          bt = new Float32Array(At),
          Ut = pt / ht,
          Gt = 1 / (Ut * Ut);
        for (let kt = 0; kt < ht; kt++) {
          const tt = Math.floor(kt * Ut),
            At = Math.floor((kt + 1) * Ut);
          for (let et = 0; et < ht; et++) {
            const mt = Math.floor(et * Ut),
              Tt = Math.floor((et + 1) * Ut),
              Ot = (kt * ht + et) * Lt;
            for (let ht = 0; ht < Lt; ht++) {
              let Ut = 0;
              for (let bt = tt; bt < At; bt++)
                for (let tt = mt; tt < Tt; tt++) Ut += Rt[(bt * pt + tt) * Lt + ht];
              bt[Ot + ht] = Ut * Gt
            }
          }
        }
        if (tt instanceof Float32Array) return bt;
        const et = new(0, tt.constructor)(At);
        for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
        return et
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
        if (ht > 0 && tt.size > ht) {
          const pt = 5 === tt.format ? 4 : 3,
            Lt = ["right", "left", "up", "down", "front", "back"],
            Rt = {};
          for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
          tt = {
            ...tt,
            ...Rt,
            size: ht
          }
        }
        const Lt = new At.b;
        let Gt = 0;
        const et = 2 / tt.size,
          kt = et,
          mt = .5 * et,
          Tt = mt - 1;
        for (let At = 0; At < 6; At++) {
          const pt = this._FileFaces[At],
            ht = tt[pt.name];
          let Ot = Tt;
          const rt = 5 === tt.format ? 4 : 3;
          for (let At = 0; At < tt.size; At++) {
            let ft = Tt;
            for (let kt = 0; kt < tt.size; kt++) {
              const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
              Tt.normalize();
              const Kt = this._AreaElement(ft - mt, Ot - mt) - this._AreaElement(ft - mt, Ot + mt) - this._AreaElement(ft + mt, Ot - mt) + this._AreaElement(ft + mt, Ot + mt);
              let it = ht[At * tt.size * rt + kt * rt + 0],
                qt = ht[At * tt.size * rt + kt * rt + 1],
                ot = ht[At * tt.size * rt + kt * rt + 2];
              isNaN(it) && (it = 0), isNaN(qt) && (qt = 0), isNaN(ot) && (ot = 0), 0 === tt.type && (it /= 255, qt /= 255, ot /= 255), tt.gammaSpace && (it = Math.pow((0, Rt.Clamp)(it), bt.i), qt = Math.pow((0, Rt.Clamp)(qt), bt.i), ot = Math.pow((0, Rt.Clamp)(ot), bt.i));
              const It = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(it, qt, ot);
                if (tt > It) {
                  const pt = It / tt;
                  it *= pt, qt *= pt, ot *= pt
                }
              } else it = (0, Rt.Clamp)(it, 0, It), qt = (0, Rt.Clamp)(qt, 0, It), ot = (0, Rt.Clamp)(ot, 0, It);
              const Qt = new Ut.c(it, qt, ot);
              Lt.addLight(Tt, Qt, Kt), Gt += Kt, ft += et
            }
            Ot += kt
          }
        }
        const Ot = 6 * (4 * Math.PI) / 6 / Gt;
        return Lt.scaleInPlace(Ot), Lt.convertIncidentRadianceToIrradiance(), Lt.convertIrradianceToLambertianRadiance(), At.f.FromHarmonics(Lt)
      }
    }
    et._FileFaces = [new Gt("right", new Lt.s(1, 0, 0), new Lt.s(0, 0, -1), new Lt.s(0, -1, 0)), new Gt("left", new Lt.s(-1, 0, 0), new Lt.s(0, 0, 1), new Lt.s(0, -1, 0)), new Gt("up", new Lt.s(0, 1, 0), new Lt.s(1, 0, 0), new Lt.s(0, 0, 1)), new Gt("down", new Lt.s(0, -1, 0), new Lt.s(1, 0, 0), new Lt.s(0, 0, -1)), new Gt("front", new Lt.s(0, 0, 1), new Lt.s(1, 0, 0), new Lt.s(0, -1, 0)), new Gt("back", new Lt.s(0, 0, -1), new Lt.s(-1, 0, 0), new Lt.s(0, -1, 0))], et.MAX_HDRI_VALUE = 4096, et.PRESERVE_CLAMPED_COLORS = !1
  },
  57934: (tt, pt, ht) => {
    ht.d(pt, {
      DDSTools: () => rt
    });
    var Lt = ht(41267),
      Rt = ht(42964),
      At = ht(57939),
      bt = ht(44903);
    const Ut = 131072,
      Gt = 131072;

    function et(tt) {
      return tt.charCodeAt(0) + (tt.charCodeAt(1) << 8) + (tt.charCodeAt(2) << 16) + (tt.charCodeAt(3) << 24)
    }
    const kt = et("DXT1"),
      mt = et("DXT3"),
      Tt = et("DXT5"),
      Ot = et("DX10");
    class rt {
      static GetDDSInfo(tt) {
        const pt = new Int32Array(tt.buffer, tt.byteOffset, 31),
          ht = new Int32Array(tt.buffer, tt.byteOffset, 35);
        let Lt = 1;
        pt[2] & Ut && (Lt = Math.max(1, pt[7]));
        const Rt = pt[21],
          At = Rt === Ot ? ht[32] : 0;
        let bt = 0;
        switch (Rt) {
          case 113:
            bt = 2;
            break;
          case 116:
            bt = 1;
            break;
          case Ot:
            if (10 === At) {
              bt = 2;
              break
            }
            if (2 === At) {
              bt = 1;
              break
            }
        }
        return {
          width: pt[4],
          height: pt[3],
          mipmapCount: Lt,
          isFourCC: 4 === (4 & pt[20]),
          isRGB: 64 === (64 & pt[20]),
          isLuminance: (pt[20] & Gt) === Gt,
          isCube: 512 === (512 & pt[28]),
          isCompressed: Rt === kt || Rt === mt || Rt === Tt,
          dxgiFormat: At,
          textureType: bt
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
        const Ut = new Float32Array(Lt),
          Gt = new Uint16Array(Rt, ht);
        let et = 0;
        for (let kt = 0; kt < pt; kt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = 4 * (pt + kt * tt);
            Ut[et] = (0, bt.c)(Gt[ht]), Ut[et + 1] = (0, bt.c)(Gt[ht + 1]), Ut[et + 2] = (0, bt.c)(Gt[ht + 2]), rt.StoreLODInAlphaChannel ? Ut[et + 3] = At : Ut[et + 3] = (0, bt.c)(Gt[ht + 3]), et += 4
          }
        return Ut
      }
      static _GetHalfFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
        if (rt.StoreLODInAlphaChannel) {
          const Ut = new Uint16Array(Lt),
            Gt = new Uint16Array(Rt, ht);
          let et = 0;
          for (let ht = 0; ht < pt; ht++)
            for (let pt = 0; pt < tt; pt++) {
              const Lt = 4 * (pt + ht * tt);
              Ut[et] = Gt[Lt], Ut[et + 1] = Gt[Lt + 1], Ut[et + 2] = Gt[Lt + 2], Ut[et + 3] = (0, bt.h)(At), et += 4
            }
          return Ut
        }
        return new Uint16Array(Rt, ht, Lt)
      }
      static _GetFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
        if (rt.StoreLODInAlphaChannel) {
          const bt = new Float32Array(Lt),
            Ut = new Float32Array(Rt, ht);
          let Gt = 0;
          for (let ht = 0; ht < pt; ht++)
            for (let pt = 0; pt < tt; pt++) {
              const Lt = 4 * (pt + ht * tt);
              bt[Gt] = Ut[Lt], bt[Gt + 1] = Ut[Lt + 1], bt[Gt + 2] = Ut[Lt + 2], bt[Gt + 3] = At, Gt += 4
            }
          return bt
        }
        return new Float32Array(Rt, ht, Lt)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At) {
        const Ut = new Uint16Array(Lt),
          Gt = new Float32Array(Rt, ht);
        let et = 0;
        for (let kt = 0; kt < pt; kt++)
          for (let pt = 0; pt < tt; pt++) Ut[et] = (0, bt.h)(Gt[et]), Ut[et + 1] = (0, bt.h)(Gt[et + 1]), Ut[et + 2] = (0, bt.h)(Gt[et + 2]), rt.StoreLODInAlphaChannel ? Ut[et + 3] = (0, bt.h)(At) : Ut[et + 3] = (0, bt.h)(Gt[et + 3]), et += 4;
        return Ut
      }
      static _GetFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, bt) {
        const Ut = new Uint8Array(Rt),
          Gt = new Float32Array(At, ht);
        let et = 0;
        for (let kt = 0; kt < pt; kt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = 4 * (pt + kt * tt);
            Ut[et] = 255 * (0, Lt.Clamp)(Gt[ht]), Ut[et + 1] = 255 * (0, Lt.Clamp)(Gt[ht + 1]), Ut[et + 2] = 255 * (0, Lt.Clamp)(Gt[ht + 2]), rt.StoreLODInAlphaChannel ? Ut[et + 3] = bt : Ut[et + 3] = 255 * (0, Lt.Clamp)(Gt[ht + 3]), et += 4
          }
        return Ut
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(tt, pt, ht, Rt, At, Ut) {
        const Gt = new Uint8Array(Rt),
          et = new Uint16Array(At, ht);
        let kt = 0;
        for (let mt = 0; mt < pt; mt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = 4 * (pt + mt * tt);
            Gt[kt] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht])), Gt[kt + 1] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 1])), Gt[kt + 2] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 2])), rt.StoreLODInAlphaChannel ? Gt[kt + 3] = Ut : Gt[kt + 3] = 255 * (0, Lt.Clamp)((0, bt.c)(et[ht + 3])), kt += 4
          }
        return Gt
      }
      static _GetRGBAArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        const et = new Uint8Array(Lt),
          kt = new Uint8Array(Rt, ht);
        let mt = 0;
        for (let Tt = 0; Tt < pt; Tt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = 4 * (pt + Tt * tt);
            et[mt] = kt[ht + At], et[mt + 1] = kt[ht + bt], et[mt + 2] = kt[ht + Ut], et[mt + 3] = kt[ht + Gt], mt += 4
          }
        return et
      }
      static _ExtractLongWordOrder(tt) {
        return 0 === tt || 255 === tt || -16777216 === tt ? 0 : 1 + rt._ExtractLongWordOrder(tt >> 8)
      }
      static _GetRGBArrayBuffer(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = new Uint8Array(Lt),
          et = new Uint8Array(Rt, ht);
        let kt = 0;
        for (let mt = 0; mt < pt; mt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = 3 * (pt + mt * tt);
            Gt[kt] = et[ht + At], Gt[kt + 1] = et[ht + bt], Gt[kt + 2] = et[ht + Ut], kt += 3
          }
        return Gt
      }
      static _GetLuminanceArrayBuffer(tt, pt, ht, Lt, Rt) {
        const At = new Uint8Array(Lt),
          bt = new Uint8Array(Rt, ht);
        let Ut = 0;
        for (let Gt = 0; Gt < pt; Gt++)
          for (let pt = 0; pt < tt; pt++) {
            const ht = pt + Gt * tt;
            At[Ut] = bt[ht], Ut++
          }
        return At
      }
      static UploadDDSLevels(tt, pt, ht, Lt, bt, Gt) {
        let et = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          ft = arguments.length > 7 ? arguments[7] : void 0,
          Kt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          it = null;
        Lt.sphericalPolynomial && (it = []);
        const qt = !!tt.getCaps().s3tc;
        pt.generateMipMaps = bt;
        const ot = new Int32Array(ht.buffer, ht.byteOffset, 31);
        let It, Qt, Yt, Bt, Dt, Mt, Ct, jt = 0,
          lt = 0,
          Xt = 1;
        if (542327876 !== ot[0]) return void Rt.c.Error("Invalid magic number in DDS header");
        if (!Lt.isFourCC && !Lt.isRGB && !Lt.isLuminance) return void Rt.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Lt.isCompressed && !qt) return void Rt.c.Error("Compressed textures are not supported on this platform.");
        let st = ot[22];
        Bt = ot[1] + 4;
        let dt = !1;
        if (Lt.isFourCC) switch (It = ot[21], It) {
          case kt:
            Xt = 8, lt = 33777;
            break;
          case mt:
            Xt = 16, lt = 33778;
            break;
          case Tt:
            Xt = 16, lt = 33779;
            break;
          case 113:
            dt = !0, st = 64;
            break;
          case 116:
            dt = !0, st = 128;
            break;
          case Ot: {
            Bt += 20;
            let tt = !1;
            switch (Lt.dxgiFormat) {
              case 10:
                dt = !0, st = 64, tt = !0;
                break;
              case 2:
                dt = !0, st = 128, tt = !0;
                break;
              case 88:
                Lt.isRGB = !0, Lt.isFourCC = !1, st = 32, tt = !0
            }
            if (tt) break
          }
          default:
            return void Rt.c.Error(["Unsupported FourCC code:", (Wt = It, String.fromCharCode(255 & Wt, Wt >> 8 & 255, Wt >> 16 & 255, Wt >> 24 & 255))])
        }
        var Wt;
        const ut = rt._ExtractLongWordOrder(ot[23]),
          Pt = rt._ExtractLongWordOrder(ot[24]),
          gt = rt._ExtractLongWordOrder(ot[25]),
          Ft = rt._ExtractLongWordOrder(ot[26]);
        dt && (lt = tt._getRGBABufferInternalSizedFormat(Lt.textureType)), Mt = 1, ot[2] & Ut && !1 !== bt && (Mt = Math.max(1, ot[7]));
        const nt = ft || 0,
          vt = tt.getCaps();
        for (let Rt = nt; Rt < Gt; Rt++) {
          for (Qt = ot[4], Yt = ot[3], Ct = 0; Ct < Mt; ++Ct) {
            if (-1 === et || et === Ct) {
              const At = -1 === et ? Ct : 0;
              if (!Lt.isCompressed && Lt.isFourCC) {
                pt.format = 5, jt = Qt * Yt * 4;
                let Lt = null;
                if (tt._badOS || tt._badDesktopOS || !vt.textureHalfFloat && !vt.textureFloat) 128 === st ? (Lt = rt._GetFloatAsUIntRGBAArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At), it && 0 == At && it.push(rt._GetFloatRGBAArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At))) : 64 === st && (Lt = rt._GetHalfFloatAsUIntRGBAArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At), it && 0 == At && it.push(rt._GetHalfFloatAsFloatRGBAArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At))), pt.type = 0;
                else {
                  const tt = vt.textureFloat && (Kt && vt.textureFloatLinearFiltering || !Kt),
                    Rt = vt.textureHalfFloat && (Kt && vt.textureHalfFloatLinearFiltering || !Kt),
                    bt = (128 === st || 64 === st && !Rt) && tt ? 1 : (64 === st || 128 === st && !tt) && Rt ? 2 : 0;
                  let Ut, Gt = null;
                  if (128 === st) switch (bt) {
                    case 1:
                      Ut = rt._GetFloatRGBAArrayBuffer, Gt = null;
                      break;
                    case 2:
                      Ut = rt._GetFloatAsHalfFloatRGBAArrayBuffer, Gt = rt._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ut = rt._GetFloatAsUIntRGBAArrayBuffer, Gt = rt._GetFloatRGBAArrayBuffer
                  } else switch (bt) {
                    case 1:
                      Ut = rt._GetHalfFloatAsFloatRGBAArrayBuffer, Gt = null;
                      break;
                    case 2:
                      Ut = rt._GetHalfFloatRGBAArrayBuffer, Gt = rt._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ut = rt._GetHalfFloatAsUIntRGBAArrayBuffer, Gt = rt._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  pt.type = bt, Lt = Ut(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At), it && 0 == At && it.push(Gt ? Gt(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, At) : Lt)
                }
                Lt && tt._uploadDataToTextureDirectly(pt, Lt, Rt, At)
              } else if (Lt.isRGB) pt.type = 0, 24 === st ? (pt.format = 4, jt = Qt * Yt * 3, Dt = rt._GetRGBArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, ut, Pt, gt), tt._uploadDataToTextureDirectly(pt, Dt, Rt, At)) : (pt.format = 5, jt = Qt * Yt * 4, Dt = rt._GetRGBAArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer, ut, Pt, gt, Ft), tt._uploadDataToTextureDirectly(pt, Dt, Rt, At));
              else if (Lt.isLuminance) {
                const Lt = tt._getUnpackAlignement(),
                  bt = Qt;
                jt = Math.floor((Qt + Lt - 1) / Lt) * Lt * (Yt - 1) + bt, Dt = rt._GetLuminanceArrayBuffer(Qt, Yt, ht.byteOffset + Bt, jt, ht.buffer), pt.format = 1, pt.type = 0, tt._uploadDataToTextureDirectly(pt, Dt, Rt, At)
              } else jt = Math.max(4, Qt) / 4 * Math.max(4, Yt) / 4 * Xt, Dt = new Uint8Array(ht.buffer, ht.byteOffset + Bt, jt), pt.type = 0, tt._uploadCompressedDataToTextureDirectly(pt, lt, Qt, Yt, Dt, Rt, At)
            }
            Bt += st ? Qt * Yt * (st / 8) : jt, Qt *= .5, Yt *= .5, Qt = Math.max(1, Qt), Yt = Math.max(1, Yt)
          }
          if (void 0 !== ft) break
        }
        it && it.length > 0 ? Lt.sphericalPolynomial = At.d.ConvertCubeMapToSphericalPolynomial({
          size: ot[4],
          right: it[0],
          left: it[1],
          up: it[2],
          down: it[3],
          front: it[4],
          back: it[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Lt.sphericalPolynomial = void 0
      }
    }
    rt.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);