export const id = 659;
export const ids = [658, 659];
export const modules = {
  56662: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _DDSTextureLoader: () => Es
    });
    var ks = ts(43572),
      os = ts(56649);
    class Es {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ss, Cs, ts, Es) {
        const Ps = Cs.zH();
        let Os, zs = !1,
          hs = 1e3;
        if (Array.isArray(ss))
          for (let ks = 0; ks < ss.length; ks++) {
            const ts = ss[ks];
            Os = os.DDSTools.GetDDSInfo(ts), Cs.width = Os.width, Cs.height = Os.height, zs = (Os.isRGB || Os.isLuminance || Os.mipmapCount > 1) && Cs.generateMipMaps, Ps._unpackFlipY(Os.isCompressed), os.DDSTools.UploadDDSLevels(Ps, Cs, ts, Os, zs, 6, -1, ks), Os.isFourCC || 1 !== Os.mipmapCount ? hs = Os.mipmapCount - 1 : Ps.generateMipMapsForCubemap(Cs)
          } else {
            const Es = ss;
            Os = os.DDSTools.GetDDSInfo(Es), Cs.width = Os.width, Cs.height = Os.height, ts && (Os.sphericalPolynomial = new ks.e), zs = (Os.isRGB || Os.isLuminance || Os.mipmapCount > 1) && Cs.generateMipMaps, Ps._unpackFlipY(Os.isCompressed), os.DDSTools.UploadDDSLevels(Ps, Cs, Es, Os, zs, 6), Os.isFourCC || 1 !== Os.mipmapCount ? hs = Os.mipmapCount - 1 : Ps.generateMipMapsForCubemap(Cs, !1)
          }
        Ps._setCubeMapTextureParams(Cs, zs, hs), Cs.isReady = !0, Cs.onLoadedObservable.notifyObservers(Cs), Cs.onLoadedObservable.clear(), Es && Es({
          isDDS: !0,
          width: Cs.width,
          info: Os,
          data: ss,
          texture: Cs
        })
      }
      loadData(ss, Cs, ts) {
        const ks = os.DDSTools.GetDDSInfo(ss),
          Es = (ks.isRGB || ks.isLuminance || ks.mipmapCount > 1) && Cs.generateMipMaps && Math.max(ks.width, ks.height) >> ks.mipmapCount - 1 === 1;
        ts(ks.width, ks.height, Es, ks.isFourCC, (() => {
          os.DDSTools.UploadDDSLevels(Cs.zH(), Cs, ss, ks, Es, 1)
        }))
      }
    }
  },
  56654: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(43572),
      Ps = ts(40179),
      Os = ts(40282);
    class zs {
      constructor(ss, Cs, ts, ks) {
        this.name = ss, this.worldAxisForNormal = Cs, this.worldAxisForFileX = ts, this.worldAxisForFileY = ks
      }
    }
    class hs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.JY()?.zH().flushFramebuffer();
        const Cs = ss.getSize().width,
          ts = ss._sphericalPolynomialTargetSize,
          ks = ts > 0 ? this._NearestPow2Floor(ts) : 0,
          os = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Es = ks > 0 && ks < Cs && os,
          Ps = Es ? Math.max(0, Math.round(Math.log2(Cs / ks))) : 0,
          Os = Es ? Math.max(1, Math.floor(Cs / Math.pow(2, Ps))) : Cs,
          zs = ss.readPixels(0, Ps, void 0, !1),
          hs = ss.readPixels(1, Ps, void 0, !1);
        let ps, xs;
        ss.isRenderTarget ? (ps = ss.readPixels(3, Ps, void 0, !1), xs = ss.readPixels(2, Ps, void 0, !1)) : (ps = ss.readPixels(2, Ps, void 0, !1), xs = ss.readPixels(3, Ps, void 0, !1));
        const Ds = ss.readPixels(4, Ps, void 0, !1),
          qs = ss.readPixels(5, Ps, void 0, !1),
          fs = ss.gammaSpace,
          Hs = ks > 0 && ks < Cs && !Es;
        return new Promise((ss => {
          Promise.all([hs, zs, ps, xs, Ds, qs]).then((ts => {
            let [os, Es, Ps, zs, hs, ps] = ts, xs = Os;
            if (Hs) {
              const ss = 4;
              os = this._DownsampleFace(os, Cs, ks, ss), Es = this._DownsampleFace(Es, Cs, ks, ss), Ps = this._DownsampleFace(Ps, Cs, ks, ss), zs = this._DownsampleFace(zs, Cs, ks, ss), hs = this._DownsampleFace(hs, Cs, ks, ss), ps = this._DownsampleFace(ps, Cs, ks, ss), xs = ks
            }
            const Ds = {
              size: xs,
              right: Es,
              left: os,
              up: Ps,
              down: zs,
              front: hs,
              back: ps,
              format: 5,
              type: os instanceof Float32Array ? 1 : 0,
              gammaSpace: fs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ds))
          }))
        }))
      }
      static _AreaElement(ss, Cs) {
        return Math.atan2(ss * Cs, Math.sqrt(ss * ss + Cs * Cs + 1))
      }
      static _DownsampleFace(ss, Cs, ts, ks) {
        const os = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Es = ts * ts * ks,
          Ps = new Float32Array(Es),
          Os = Cs / ts,
          zs = 1 / (Os * Os);
        for (let ps = 0; ps < ts; ps++) {
          const ss = Math.floor(ps * Os),
            Es = Math.floor((ps + 1) * Os);
          for (let hs = 0; hs < ts; hs++) {
            const xs = Math.floor(hs * Os),
              Ds = Math.floor((hs + 1) * Os),
              qs = (ps * ts + hs) * ks;
            for (let ts = 0; ts < ks; ts++) {
              let Os = 0;
              for (let Ps = ss; Ps < Es; Ps++)
                for (let ss = xs; ss < Ds; ss++) Os += os[(Ps * Cs + ss) * ks + ts];
              Ps[qs + ts] = Os * zs
            }
          }
        }
        if (ss instanceof Float32Array) return Ps;
        const hs = new(0, ss.constructor)(Es);
        for (let ps = 0; ps < Es; ps++) hs[ps] = Ps[ps] + .5 | 0;
        return hs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = Cs > 0 ? this._NearestPow2Floor(Cs) : 0;
        if (ts > 0 && ss.size > ts) {
          const Cs = 5 === ss.format ? 4 : 3,
            ks = ["right", "left", "up", "down", "front", "back"],
            os = {};
          for (const Es of ks) os[Es] = this._DownsampleFace(ss[Es], ss.size, ts, Cs);
          ss = {
            ...ss,
            ...os,
            size: ts
          }
        }
        const ks = new Es.d;
        let zs = 0;
        const hs = 2 / ss.size,
          ps = hs,
          xs = .5 * hs,
          Ds = xs - 1;
        for (let Es = 0; Es < 6; Es++) {
          const Cs = this._FileFaces[Es],
            ts = ss[Cs.name];
          let qs = Ds;
          const fs = 5 === ss.format ? 4 : 3;
          for (let Es = 0; Es < ss.size; Es++) {
            let Hs = Ds;
            for (let ps = 0; ps < ss.size; ps++) {
              const Ds = Cs.worldAxisForFileX.scale(Hs).add(Cs.worldAxisForFileY.scale(qs)).add(Cs.worldAxisForNormal);
              Ds.normalize();
              const Ts = this._AreaElement(Hs - xs, qs - xs) - this._AreaElement(Hs - xs, qs + xs) - this._AreaElement(Hs + xs, qs - xs) + this._AreaElement(Hs + xs, qs + xs);
              let Ms = ts[Es * ss.size * fs + ps * fs + 0],
                ws = ts[Es * ss.size * fs + ps * fs + 1],
                Xs = ts[Es * ss.size * fs + ps * fs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ws) && (ws = 0), isNaN(Xs) && (Xs = 0), 0 === ss.type && (Ms /= 255, ws /= 255, Xs /= 255), ss.gammaSpace && (Ms = Math.pow((0, os.Clamp)(Ms), Ps.h), ws = Math.pow((0, os.Clamp)(ws), Ps.h), Xs = Math.pow((0, os.Clamp)(Xs), Ps.h));
              const As = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ws, Xs);
                if (ss > As) {
                  const Cs = As / ss;
                  Ms *= Cs, ws *= Cs, Xs *= Cs
                }
              } else Ms = (0, os.Clamp)(Ms, 0, As), ws = (0, os.Clamp)(ws, 0, As), Xs = (0, os.Clamp)(Xs, 0, As);
              const Ss = new Os.c(Ms, ws, Xs);
              ks.addLight(Ds, Ss, Ts), zs += Ts, Hs += hs
            }
            qs += ps
          }
        }
        const qs = 6 * (4 * Math.PI) / 6 / zs;
        return ks.scaleInPlace(qs), ks.convertIncidentRadianceToIrradiance(), ks.convertIrradianceToLambertianRadiance(), Es.e.FromHarmonics(ks)
      }
    }
    hs._FileFaces = [new zs("right", new ks.r(1, 0, 0), new ks.r(0, 0, -1), new ks.r(0, -1, 0)), new zs("left", new ks.r(-1, 0, 0), new ks.r(0, 0, 1), new ks.r(0, -1, 0)), new zs("up", new ks.r(0, 1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, 1)), new zs("down", new ks.r(0, -1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, -1)), new zs("front", new ks.r(0, 0, 1), new ks.r(1, 0, 0), new ks.r(0, -1, 0)), new zs("back", new ks.r(0, 0, -1), new ks.r(-1, 0, 0), new ks.r(0, -1, 0))], hs.MAX_HDRI_VALUE = 4096, hs.PRESERVE_CLAMPED_COLORS = !1
  },
  56649: (ss, Cs, ts) => {
    ts.d(Cs, {
      DDSTools: () => fs
    });
    var ks = ts(40206),
      os = ts(41872),
      Es = ts(56654),
      Ps = ts(43664);
    const Os = 131072,
      zs = 131072;

    function hs(ss) {
      return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
    }
    const ps = hs("DXT1"),
      xs = hs("DXT3"),
      Ds = hs("DXT5"),
      qs = hs("DX10");
    class fs {
      static GetDDSInfo(ss) {
        const Cs = new Int32Array(ss.buffer, ss.byteOffset, 31),
          ts = new Int32Array(ss.buffer, ss.byteOffset, 35);
        let ks = 1;
        Cs[2] & Os && (ks = Math.max(1, Cs[7]));
        const os = Cs[21],
          Es = os === qs ? ts[32] : 0;
        let Ps = 0;
        switch (os) {
          case 113:
            Ps = 2;
            break;
          case 116:
            Ps = 1;
            break;
          case qs:
            if (10 === Es) {
              Ps = 2;
              break
            }
            if (2 === Es) {
              Ps = 1;
              break
            }
        }
        return {
          width: Cs[4],
          height: Cs[3],
          mipmapCount: ks,
          isFourCC: 4 === (4 & Cs[20]),
          isRGB: 64 === (64 & Cs[20]),
          isLuminance: (Cs[20] & zs) === zs,
          isCube: 512 === (512 & Cs[28]),
          isCompressed: os === ps || os === xs || os === Ds,
          dxgiFormat: Es,
          textureType: Ps
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ss, Cs, ts, ks, os, Es) {
        const Os = new Float32Array(ks),
          zs = new Uint16Array(os, ts);
        let hs = 0;
        for (let ps = 0; ps < Cs; ps++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = 4 * (Cs + ps * ss);
            Os[hs] = (0, Ps.d)(zs[ts]), Os[hs + 1] = (0, Ps.d)(zs[ts + 1]), Os[hs + 2] = (0, Ps.d)(zs[ts + 2]), fs.StoreLODInAlphaChannel ? Os[hs + 3] = Es : Os[hs + 3] = (0, Ps.d)(zs[ts + 3]), hs += 4
          }
        return Os
      }
      static _GetHalfFloatRGBAArrayBuffer(ss, Cs, ts, ks, os, Es) {
        if (fs.StoreLODInAlphaChannel) {
          const Os = new Uint16Array(ks),
            zs = new Uint16Array(os, ts);
          let hs = 0;
          for (let ts = 0; ts < Cs; ts++)
            for (let Cs = 0; Cs < ss; Cs++) {
              const ks = 4 * (Cs + ts * ss);
              Os[hs] = zs[ks], Os[hs + 1] = zs[ks + 1], Os[hs + 2] = zs[ks + 2], Os[hs + 3] = (0, Ps.j)(Es), hs += 4
            }
          return Os
        }
        return new Uint16Array(os, ts, ks)
      }
      static _GetFloatRGBAArrayBuffer(ss, Cs, ts, ks, os, Es) {
        if (fs.StoreLODInAlphaChannel) {
          const Ps = new Float32Array(ks),
            Os = new Float32Array(os, ts);
          let zs = 0;
          for (let ts = 0; ts < Cs; ts++)
            for (let Cs = 0; Cs < ss; Cs++) {
              const ks = 4 * (Cs + ts * ss);
              Ps[zs] = Os[ks], Ps[zs + 1] = Os[ks + 1], Ps[zs + 2] = Os[ks + 2], Ps[zs + 3] = Es, zs += 4
            }
          return Ps
        }
        return new Float32Array(os, ts, ks)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ss, Cs, ts, ks, os, Es) {
        const Os = new Uint16Array(ks),
          zs = new Float32Array(os, ts);
        let hs = 0;
        for (let ps = 0; ps < Cs; ps++)
          for (let Cs = 0; Cs < ss; Cs++) Os[hs] = (0, Ps.j)(zs[hs]), Os[hs + 1] = (0, Ps.j)(zs[hs + 1]), Os[hs + 2] = (0, Ps.j)(zs[hs + 2]), fs.StoreLODInAlphaChannel ? Os[hs + 3] = (0, Ps.j)(Es) : Os[hs + 3] = (0, Ps.j)(zs[hs + 3]), hs += 4;
        return Os
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ss, Cs, ts, os, Es, Ps) {
        const Os = new Uint8Array(os),
          zs = new Float32Array(Es, ts);
        let hs = 0;
        for (let ps = 0; ps < Cs; ps++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = 4 * (Cs + ps * ss);
            Os[hs] = 255 * (0, ks.Clamp)(zs[ts]), Os[hs + 1] = 255 * (0, ks.Clamp)(zs[ts + 1]), Os[hs + 2] = 255 * (0, ks.Clamp)(zs[ts + 2]), fs.StoreLODInAlphaChannel ? Os[hs + 3] = Ps : Os[hs + 3] = 255 * (0, ks.Clamp)(zs[ts + 3]), hs += 4
          }
        return Os
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ss, Cs, ts, os, Es, Os) {
        const zs = new Uint8Array(os),
          hs = new Uint16Array(Es, ts);
        let ps = 0;
        for (let xs = 0; xs < Cs; xs++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = 4 * (Cs + xs * ss);
            zs[ps] = 255 * (0, ks.Clamp)((0, Ps.d)(hs[ts])), zs[ps + 1] = 255 * (0, ks.Clamp)((0, Ps.d)(hs[ts + 1])), zs[ps + 2] = 255 * (0, ks.Clamp)((0, Ps.d)(hs[ts + 2])), fs.StoreLODInAlphaChannel ? zs[ps + 3] = Os : zs[ps + 3] = 255 * (0, ks.Clamp)((0, Ps.d)(hs[ts + 3])), ps += 4
          }
        return zs
      }
      static _GetRGBAArrayBuffer(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        const hs = new Uint8Array(ks),
          ps = new Uint8Array(os, ts);
        let xs = 0;
        for (let Ds = 0; Ds < Cs; Ds++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = 4 * (Cs + Ds * ss);
            hs[xs] = ps[ts + Es], hs[xs + 1] = ps[ts + Ps], hs[xs + 2] = ps[ts + Os], hs[xs + 3] = ps[ts + zs], xs += 4
          }
        return hs
      }
      static _ExtractLongWordOrder(ss) {
        return 0 === ss || 255 === ss || -16777216 === ss ? 0 : 1 + fs._ExtractLongWordOrder(ss >> 8)
      }
      static _GetRGBArrayBuffer(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = new Uint8Array(ks),
          hs = new Uint8Array(os, ts);
        let ps = 0;
        for (let xs = 0; xs < Cs; xs++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = 3 * (Cs + xs * ss);
            zs[ps] = hs[ts + Es], zs[ps + 1] = hs[ts + Ps], zs[ps + 2] = hs[ts + Os], ps += 3
          }
        return zs
      }
      static _GetLuminanceArrayBuffer(ss, Cs, ts, ks, os) {
        const Es = new Uint8Array(ks),
          Ps = new Uint8Array(os, ts);
        let Os = 0;
        for (let zs = 0; zs < Cs; zs++)
          for (let Cs = 0; Cs < ss; Cs++) {
            const ts = Cs + zs * ss;
            Es[Os] = Ps[ts], Os++
          }
        return Es
      }
      static UploadDDSLevels(ss, Cs, ts, ks, Ps, zs) {
        let hs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Hs = arguments.length > 7 ? arguments[7] : void 0,
          Ts = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ms = null;
        ks.sphericalPolynomial && (Ms = []);
        const ws = !!ss.getCaps().s3tc;
        Cs.generateMipMaps = Ps;
        const Xs = new Int32Array(ts.buffer, ts.byteOffset, 31);
        let As, Ss, us, ns, vs, ls, Vs, Gs = 0,
          as = 0,
          Fs = 1;
        if (542327876 !== Xs[0]) return void os.e.Error("Invalid magic number in DDS header");
        if (!ks.isFourCC && !ks.isRGB && !ks.isLuminance) return void os.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (ks.isCompressed && !ws) return void os.e.Error("Compressed textures are not supported on this platform.");
        let Bs = Xs[22];
        ns = Xs[1] + 4;
        let bs = !1;
        if (ks.isFourCC) switch (As = Xs[21], As) {
          case ps:
            Fs = 8, as = 33777;
            break;
          case xs:
            Fs = 16, as = 33778;
            break;
          case Ds:
            Fs = 16, as = 33779;
            break;
          case 113:
            bs = !0, Bs = 64;
            break;
          case 116:
            bs = !0, Bs = 128;
            break;
          case qs: {
            ns += 20;
            let ss = !1;
            switch (ks.dxgiFormat) {
              case 10:
                bs = !0, Bs = 64, ss = !0;
                break;
              case 2:
                bs = !0, Bs = 128, ss = !0;
                break;
              case 88:
                ks.isRGB = !0, ks.isFourCC = !1, Bs = 32, ss = !0
            }
            if (ss) break
          }
          default:
            return void os.e.Error(["Unsupported FourCC code:", (cs = As, String.fromCharCode(255 & cs, cs >> 8 & 255, cs >> 16 & 255, cs >> 24 & 255))])
        }
        var cs;
        const Ks = fs._ExtractLongWordOrder(Xs[23]),
          Rs = fs._ExtractLongWordOrder(Xs[24]),
          Ls = fs._ExtractLongWordOrder(Xs[25]),
          gs = fs._ExtractLongWordOrder(Xs[26]);
        bs && (as = ss._getRGBABufferInternalSizedFormat(ks.textureType)), ls = 1, Xs[2] & Os && !1 !== Ps && (ls = Math.max(1, Xs[7]));
        const Us = Hs || 0,
          ys = ss.getCaps();
        for (let os = Us; os < zs; os++) {
          for (Ss = Xs[4], us = Xs[3], Vs = 0; Vs < ls; ++Vs) {
            if (-1 === hs || hs === Vs) {
              const Es = -1 === hs ? Vs : 0;
              if (!ks.isCompressed && ks.isFourCC) {
                Cs.format = 5, Gs = Ss * us * 4;
                let ks = null;
                if (ss._badOS || ss._badDesktopOS || !ys.textureHalfFloat && !ys.textureFloat) 128 === Bs ? (ks = fs._GetFloatAsUIntRGBAArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es), Ms && 0 == Es && Ms.push(fs._GetFloatRGBAArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es))) : 64 === Bs && (ks = fs._GetHalfFloatAsUIntRGBAArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es), Ms && 0 == Es && Ms.push(fs._GetHalfFloatAsFloatRGBAArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es))), Cs.type = 0;
                else {
                  const ss = ys.textureFloat && (Ts && ys.textureFloatLinearFiltering || !Ts),
                    os = ys.textureHalfFloat && (Ts && ys.textureHalfFloatLinearFiltering || !Ts),
                    Ps = (128 === Bs || 64 === Bs && !os) && ss ? 1 : (64 === Bs || 128 === Bs && !ss) && os ? 2 : 0;
                  let Os, zs = null;
                  if (128 === Bs) switch (Ps) {
                    case 1:
                      Os = fs._GetFloatRGBAArrayBuffer, zs = null;
                      break;
                    case 2:
                      Os = fs._GetFloatAsHalfFloatRGBAArrayBuffer, zs = fs._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Os = fs._GetFloatAsUIntRGBAArrayBuffer, zs = fs._GetFloatRGBAArrayBuffer
                  } else switch (Ps) {
                    case 1:
                      Os = fs._GetHalfFloatAsFloatRGBAArrayBuffer, zs = null;
                      break;
                    case 2:
                      Os = fs._GetHalfFloatRGBAArrayBuffer, zs = fs._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Os = fs._GetHalfFloatAsUIntRGBAArrayBuffer, zs = fs._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Cs.type = Ps, ks = Os(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es), Ms && 0 == Es && Ms.push(zs ? zs(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Es) : ks)
                }
                ks && ss._uploadDataToTextureDirectly(Cs, ks, os, Es)
              } else if (ks.isRGB) Cs.type = 0, 24 === Bs ? (Cs.format = 4, Gs = Ss * us * 3, vs = fs._GetRGBArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Ks, Rs, Ls), ss._uploadDataToTextureDirectly(Cs, vs, os, Es)) : (Cs.format = 5, Gs = Ss * us * 4, vs = fs._GetRGBAArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer, Ks, Rs, Ls, gs), ss._uploadDataToTextureDirectly(Cs, vs, os, Es));
              else if (ks.isLuminance) {
                const ks = ss._getUnpackAlignement(),
                  Ps = Ss;
                Gs = Math.floor((Ss + ks - 1) / ks) * ks * (us - 1) + Ps, vs = fs._GetLuminanceArrayBuffer(Ss, us, ts.byteOffset + ns, Gs, ts.buffer), Cs.format = 1, Cs.type = 0, ss._uploadDataToTextureDirectly(Cs, vs, os, Es)
              } else Gs = Math.max(4, Ss) / 4 * Math.max(4, us) / 4 * Fs, vs = new Uint8Array(ts.buffer, ts.byteOffset + ns, Gs), Cs.type = 0, ss._uploadCompressedDataToTextureDirectly(Cs, as, Ss, us, vs, os, Es)
            }
            ns += Bs ? Ss * us * (Bs / 8) : Gs, Ss *= .5, us *= .5, Ss = Math.max(1, Ss), us = Math.max(1, us)
          }
          if (void 0 !== Hs) break
        }
        Ms && Ms.length > 0 ? ks.sphericalPolynomial = Es.c.ConvertCubeMapToSphericalPolynomial({
          size: Xs[4],
          right: Ms[0],
          left: Ms[1],
          up: Ms[2],
          down: Ms[3],
          front: Ms[4],
          back: Ms[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : ks.sphericalPolynomial = void 0
      }
    }
    fs.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);