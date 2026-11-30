export const id = 631;
export const ids = [630, 631];
export const modules = {
  54631: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _DDSTextureLoader: () => Ds
    });
    var Ts = fs(42385),
      ws = fs(54612);
    class Ds {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ss, Qs, fs, Ds) {
        const Ks = Qs.tO();
        let ls, Fs = !1,
          vs = 1e3;
        if (Array.isArray(ss))
          for (let Ts = 0; Ts < ss.length; Ts++) {
            const fs = ss[Ts];
            ls = ws.DDSTools.GetDDSInfo(fs), Qs.width = ls.width, Qs.height = ls.height, Fs = (ls.isRGB || ls.isLuminance || ls.mipmapCount > 1) && Qs.generateMipMaps, Ks._unpackFlipY(ls.isCompressed), ws.DDSTools.UploadDDSLevels(Ks, Qs, fs, ls, Fs, 6, -1, Ts), ls.isFourCC || 1 !== ls.mipmapCount ? vs = ls.mipmapCount - 1 : Ks.generateMipMapsForCubemap(Qs)
          } else {
            const Ds = ss;
            ls = ws.DDSTools.GetDDSInfo(Ds), Qs.width = ls.width, Qs.height = ls.height, fs && (ls.sphericalPolynomial = new Ts.d), Fs = (ls.isRGB || ls.isLuminance || ls.mipmapCount > 1) && Qs.generateMipMaps, Ks._unpackFlipY(ls.isCompressed), ws.DDSTools.UploadDDSLevels(Ks, Qs, Ds, ls, Fs, 6), ls.isFourCC || 1 !== ls.mipmapCount ? vs = ls.mipmapCount - 1 : Ks.generateMipMapsForCubemap(Qs, !1)
          }
        Ks._setCubeMapTextureParams(Qs, Fs, vs), Qs.isReady = !0, Qs.onLoadedObservable.notifyObservers(Qs), Qs.onLoadedObservable.clear(), Ds && Ds({
          isDDS: !0,
          width: Qs.width,
          info: ls,
          data: ss,
          texture: Qs
        })
      }
      loadData(ss, Qs, fs) {
        const Ts = ws.DDSTools.GetDDSInfo(ss),
          Ds = (Ts.isRGB || Ts.isLuminance || Ts.mipmapCount > 1) && Qs.generateMipMaps && Math.max(Ts.width, Ts.height) >> Ts.mipmapCount - 1 === 1;
        fs(Ts.width, Ts.height, Ds, Ts.isFourCC, (() => {
          ws.DDSTools.UploadDDSLevels(Qs.tO(), Qs, ss, Ts, Ds, 1)
        }))
      }
    }
  },
  54620: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(42385),
      Ks = fs(39054),
      ls = fs(39168);
    class Fs {
      constructor(ss, Qs, fs, Ts) {
        this.name = ss, this.worldAxisForNormal = Qs, this.worldAxisForFileX = fs, this.worldAxisForFileY = Ts
      }
    }
    class vs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.Rm()?.tO().flushFramebuffer();
        const Qs = ss.getSize().width,
          fs = ss._sphericalPolynomialTargetSize,
          Ts = fs > 0 ? this._NearestPow2Floor(fs) : 0,
          ws = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ds = Ts > 0 && Ts < Qs && ws,
          Ks = Ds ? Math.max(0, Math.round(Math.log2(Qs / Ts))) : 0,
          ls = Ds ? Math.max(1, Math.floor(Qs / Math.pow(2, Ks))) : Qs,
          Fs = ss.readPixels(0, Ks, void 0, !1),
          vs = ss.readPixels(1, Ks, void 0, !1);
        let Us, Hs;
        ss.isRenderTarget ? (Us = ss.readPixels(3, Ks, void 0, !1), Hs = ss.readPixels(2, Ks, void 0, !1)) : (Us = ss.readPixels(2, Ks, void 0, !1), Hs = ss.readPixels(3, Ks, void 0, !1));
        const as = ss.readPixels(4, Ks, void 0, !1),
          Bs = ss.readPixels(5, Ks, void 0, !1),
          Os = ss.gammaSpace,
          As = Ts > 0 && Ts < Qs && !Ds;
        return new Promise((ss => {
          Promise.all([vs, Fs, Us, Hs, as, Bs]).then((fs => {
            let [ws, Ds, Ks, Fs, vs, Us] = fs, Hs = ls;
            if (As) {
              const ss = 4;
              ws = this._DownsampleFace(ws, Qs, Ts, ss), Ds = this._DownsampleFace(Ds, Qs, Ts, ss), Ks = this._DownsampleFace(Ks, Qs, Ts, ss), Fs = this._DownsampleFace(Fs, Qs, Ts, ss), vs = this._DownsampleFace(vs, Qs, Ts, ss), Us = this._DownsampleFace(Us, Qs, Ts, ss), Hs = Ts
            }
            const as = {
              size: Hs,
              right: Ds,
              left: ws,
              up: Ks,
              down: Fs,
              front: vs,
              back: Us,
              format: 5,
              type: ws instanceof Float32Array ? 1 : 0,
              gammaSpace: Os
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(as))
          }))
        }))
      }
      static _AreaElement(ss, Qs) {
        return Math.atan2(ss * Qs, Math.sqrt(ss * ss + Qs * Qs + 1))
      }
      static _DownsampleFace(ss, Qs, fs, Ts) {
        const ws = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ds = fs * fs * Ts,
          Ks = new Float32Array(Ds),
          ls = Qs / fs,
          Fs = 1 / (ls * ls);
        for (let Us = 0; Us < fs; Us++) {
          const ss = Math.floor(Us * ls),
            Ds = Math.floor((Us + 1) * ls);
          for (let vs = 0; vs < fs; vs++) {
            const Hs = Math.floor(vs * ls),
              as = Math.floor((vs + 1) * ls),
              Bs = (Us * fs + vs) * Ts;
            for (let fs = 0; fs < Ts; fs++) {
              let ls = 0;
              for (let Ks = ss; Ks < Ds; Ks++)
                for (let ss = Hs; ss < as; ss++) ls += ws[(Ks * Qs + ss) * Ts + fs];
              Ks[Bs + fs] = ls * Fs
            }
          }
        }
        if (ss instanceof Float32Array) return Ks;
        const vs = new(0, ss.constructor)(Ds);
        for (let Us = 0; Us < Ds; Us++) vs[Us] = Ks[Us] + .5 | 0;
        return vs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = Qs > 0 ? this._NearestPow2Floor(Qs) : 0;
        if (fs > 0 && ss.size > fs) {
          const Qs = 5 === ss.format ? 4 : 3,
            Ts = ["right", "left", "up", "down", "front", "back"],
            ws = {};
          for (const Ds of Ts) ws[Ds] = this._DownsampleFace(ss[Ds], ss.size, fs, Qs);
          ss = {
            ...ss,
            ...ws,
            size: fs
          }
        }
        const Ts = new Ds.b;
        let Fs = 0;
        const vs = 2 / ss.size,
          Us = vs,
          Hs = .5 * vs,
          as = Hs - 1;
        for (let Ds = 0; Ds < 6; Ds++) {
          const Qs = this._FileFaces[Ds],
            fs = ss[Qs.name];
          let Bs = as;
          const Os = 5 === ss.format ? 4 : 3;
          for (let Ds = 0; Ds < ss.size; Ds++) {
            let As = as;
            for (let Us = 0; Us < ss.size; Us++) {
              const as = Qs.worldAxisForFileX.scale(As).add(Qs.worldAxisForFileY.scale(Bs)).add(Qs.worldAxisForNormal);
              as.normalize();
              const Ms = this._AreaElement(As - Hs, Bs - Hs) - this._AreaElement(As - Hs, Bs + Hs) - this._AreaElement(As + Hs, Bs - Hs) + this._AreaElement(As + Hs, Bs + Hs);
              let ys = fs[Ds * ss.size * Os + Us * Os + 0],
                es = fs[Ds * ss.size * Os + Us * Os + 1],
                ns = fs[Ds * ss.size * Os + Us * Os + 2];
              isNaN(ys) && (ys = 0), isNaN(es) && (es = 0), isNaN(ns) && (ns = 0), 0 === ss.type && (ys /= 255, es /= 255, ns /= 255), ss.gammaSpace && (ys = Math.pow((0, ws.Clamp)(ys), Ks.h), es = Math.pow((0, ws.Clamp)(es), Ks.h), ns = Math.pow((0, ws.Clamp)(ns), Ks.h));
              const Ns = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(ys, es, ns);
                if (ss > Ns) {
                  const Qs = Ns / ss;
                  ys *= Qs, es *= Qs, ns *= Qs
                }
              } else ys = (0, ws.Clamp)(ys, 0, Ns), es = (0, ws.Clamp)(es, 0, Ns), ns = (0, ws.Clamp)(ns, 0, Ns);
              const cs = new ls.d(ys, es, ns);
              Ts.addLight(as, cs, Ms), Fs += Ms, As += vs
            }
            Bs += Us
          }
        }
        const Bs = 6 * (4 * Math.PI) / 6 / Fs;
        return Ts.scaleInPlace(Bs), Ts.convertIncidentRadianceToIrradiance(), Ts.convertIrradianceToLambertianRadiance(), Ds.d.FromHarmonics(Ts)
      }
    }
    vs._FileFaces = [new Fs("right", new Ts.m(1, 0, 0), new Ts.m(0, 0, -1), new Ts.m(0, -1, 0)), new Fs("left", new Ts.m(-1, 0, 0), new Ts.m(0, 0, 1), new Ts.m(0, -1, 0)), new Fs("up", new Ts.m(0, 1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, 1)), new Fs("down", new Ts.m(0, -1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, -1)), new Fs("front", new Ts.m(0, 0, 1), new Ts.m(1, 0, 0), new Ts.m(0, -1, 0)), new Fs("back", new Ts.m(0, 0, -1), new Ts.m(-1, 0, 0), new Ts.m(0, -1, 0))], vs.MAX_HDRI_VALUE = 4096, vs.PRESERVE_CLAMPED_COLORS = !1
  },
  54612: (ss, Qs, fs) => {
    fs.d(Qs, {
      DDSTools: () => Os
    });
    var Ts = fs(39085),
      ws = fs(40759),
      Ds = fs(54620),
      Ks = fs(42472);
    const ls = 131072,
      Fs = 131072;

    function vs(ss) {
      return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
    }
    const Us = vs("DXT1"),
      Hs = vs("DXT3"),
      as = vs("DXT5"),
      Bs = vs("DX10");
    class Os {
      static GetDDSInfo(ss) {
        const Qs = new Int32Array(ss.buffer, ss.byteOffset, 31),
          fs = new Int32Array(ss.buffer, ss.byteOffset, 35);
        let Ts = 1;
        Qs[2] & ls && (Ts = Math.max(1, Qs[7]));
        const ws = Qs[21],
          Ds = ws === Bs ? fs[32] : 0;
        let Ks = 0;
        switch (ws) {
          case 113:
            Ks = 2;
            break;
          case 116:
            Ks = 1;
            break;
          case Bs:
            if (10 === Ds) {
              Ks = 2;
              break
            }
            if (2 === Ds) {
              Ks = 1;
              break
            }
        }
        return {
          width: Qs[4],
          height: Qs[3],
          mipmapCount: Ts,
          isFourCC: 4 === (4 & Qs[20]),
          isRGB: 64 === (64 & Qs[20]),
          isLuminance: (Qs[20] & Fs) === Fs,
          isCube: 512 === (512 & Qs[28]),
          isCompressed: ws === Us || ws === Hs || ws === as,
          dxgiFormat: Ds,
          textureType: Ks
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ss, Qs, fs, Ts, ws, Ds) {
        const ls = new Float32Array(Ts),
          Fs = new Uint16Array(ws, fs);
        let vs = 0;
        for (let Us = 0; Us < Qs; Us++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = 4 * (Qs + Us * ss);
            ls[vs] = (0, Ks.c)(Fs[fs]), ls[vs + 1] = (0, Ks.c)(Fs[fs + 1]), ls[vs + 2] = (0, Ks.c)(Fs[fs + 2]), Os.StoreLODInAlphaChannel ? ls[vs + 3] = Ds : ls[vs + 3] = (0, Ks.c)(Fs[fs + 3]), vs += 4
          }
        return ls
      }
      static _GetHalfFloatRGBAArrayBuffer(ss, Qs, fs, Ts, ws, Ds) {
        if (Os.StoreLODInAlphaChannel) {
          const ls = new Uint16Array(Ts),
            Fs = new Uint16Array(ws, fs);
          let vs = 0;
          for (let fs = 0; fs < Qs; fs++)
            for (let Qs = 0; Qs < ss; Qs++) {
              const Ts = 4 * (Qs + fs * ss);
              ls[vs] = Fs[Ts], ls[vs + 1] = Fs[Ts + 1], ls[vs + 2] = Fs[Ts + 2], ls[vs + 3] = (0, Ks.e)(Ds), vs += 4
            }
          return ls
        }
        return new Uint16Array(ws, fs, Ts)
      }
      static _GetFloatRGBAArrayBuffer(ss, Qs, fs, Ts, ws, Ds) {
        if (Os.StoreLODInAlphaChannel) {
          const Ks = new Float32Array(Ts),
            ls = new Float32Array(ws, fs);
          let Fs = 0;
          for (let fs = 0; fs < Qs; fs++)
            for (let Qs = 0; Qs < ss; Qs++) {
              const Ts = 4 * (Qs + fs * ss);
              Ks[Fs] = ls[Ts], Ks[Fs + 1] = ls[Ts + 1], Ks[Fs + 2] = ls[Ts + 2], Ks[Fs + 3] = Ds, Fs += 4
            }
          return Ks
        }
        return new Float32Array(ws, fs, Ts)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ss, Qs, fs, Ts, ws, Ds) {
        const ls = new Uint16Array(Ts),
          Fs = new Float32Array(ws, fs);
        let vs = 0;
        for (let Us = 0; Us < Qs; Us++)
          for (let Qs = 0; Qs < ss; Qs++) ls[vs] = (0, Ks.e)(Fs[vs]), ls[vs + 1] = (0, Ks.e)(Fs[vs + 1]), ls[vs + 2] = (0, Ks.e)(Fs[vs + 2]), Os.StoreLODInAlphaChannel ? ls[vs + 3] = (0, Ks.e)(Ds) : ls[vs + 3] = (0, Ks.e)(Fs[vs + 3]), vs += 4;
        return ls
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ss, Qs, fs, ws, Ds, Ks) {
        const ls = new Uint8Array(ws),
          Fs = new Float32Array(Ds, fs);
        let vs = 0;
        for (let Us = 0; Us < Qs; Us++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = 4 * (Qs + Us * ss);
            ls[vs] = 255 * (0, Ts.Clamp)(Fs[fs]), ls[vs + 1] = 255 * (0, Ts.Clamp)(Fs[fs + 1]), ls[vs + 2] = 255 * (0, Ts.Clamp)(Fs[fs + 2]), Os.StoreLODInAlphaChannel ? ls[vs + 3] = Ks : ls[vs + 3] = 255 * (0, Ts.Clamp)(Fs[fs + 3]), vs += 4
          }
        return ls
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ss, Qs, fs, ws, Ds, ls) {
        const Fs = new Uint8Array(ws),
          vs = new Uint16Array(Ds, fs);
        let Us = 0;
        for (let Hs = 0; Hs < Qs; Hs++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = 4 * (Qs + Hs * ss);
            Fs[Us] = 255 * (0, Ts.Clamp)((0, Ks.c)(vs[fs])), Fs[Us + 1] = 255 * (0, Ts.Clamp)((0, Ks.c)(vs[fs + 1])), Fs[Us + 2] = 255 * (0, Ts.Clamp)((0, Ks.c)(vs[fs + 2])), Os.StoreLODInAlphaChannel ? Fs[Us + 3] = ls : Fs[Us + 3] = 255 * (0, Ts.Clamp)((0, Ks.c)(vs[fs + 3])), Us += 4
          }
        return Fs
      }
      static _GetRGBAArrayBuffer(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = new Uint8Array(Ts),
          Us = new Uint8Array(ws, fs);
        let Hs = 0;
        for (let as = 0; as < Qs; as++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = 4 * (Qs + as * ss);
            vs[Hs] = Us[fs + Ds], vs[Hs + 1] = Us[fs + Ks], vs[Hs + 2] = Us[fs + ls], vs[Hs + 3] = Us[fs + Fs], Hs += 4
          }
        return vs
      }
      static _ExtractLongWordOrder(ss) {
        return 0 === ss || 255 === ss || -16777216 === ss ? 0 : 1 + Os._ExtractLongWordOrder(ss >> 8)
      }
      static _GetRGBArrayBuffer(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = new Uint8Array(Ts),
          vs = new Uint8Array(ws, fs);
        let Us = 0;
        for (let Hs = 0; Hs < Qs; Hs++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = 3 * (Qs + Hs * ss);
            Fs[Us] = vs[fs + Ds], Fs[Us + 1] = vs[fs + Ks], Fs[Us + 2] = vs[fs + ls], Us += 3
          }
        return Fs
      }
      static _GetLuminanceArrayBuffer(ss, Qs, fs, Ts, ws) {
        const Ds = new Uint8Array(Ts),
          Ks = new Uint8Array(ws, fs);
        let ls = 0;
        for (let Fs = 0; Fs < Qs; Fs++)
          for (let Qs = 0; Qs < ss; Qs++) {
            const fs = Qs + Fs * ss;
            Ds[ls] = Ks[fs], ls++
          }
        return Ds
      }
      static UploadDDSLevels(ss, Qs, fs, Ts, Ks, Fs) {
        let vs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          As = arguments.length > 7 ? arguments[7] : void 0,
          Ms = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ys = null;
        Ts.sphericalPolynomial && (ys = []);
        const es = !!ss.getCaps().s3tc;
        Qs.generateMipMaps = Ks;
        const ns = new Int32Array(fs.buffer, fs.byteOffset, 31);
        let Ns, cs, Gs, Cs, ks, hs, Zs, Ls = 0,
          ds = 0,
          ts = 1;
        if (542327876 !== ns[0]) return void ws.e.Error("Invalid magic number in DDS header");
        if (!Ts.isFourCC && !Ts.isRGB && !Ts.isLuminance) return void ws.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Ts.isCompressed && !es) return void ws.e.Error("Compressed textures are not supported on this platform.");
        let rs = ns[22];
        Cs = ns[1] + 4;
        let us = !1;
        if (Ts.isFourCC) switch (Ns = ns[21], Ns) {
          case Us:
            ts = 8, ds = 33777;
            break;
          case Hs:
            ts = 16, ds = 33778;
            break;
          case as:
            ts = 16, ds = 33779;
            break;
          case 113:
            us = !0, rs = 64;
            break;
          case 116:
            us = !0, rs = 128;
            break;
          case Bs: {
            Cs += 20;
            let ss = !1;
            switch (Ts.dxgiFormat) {
              case 10:
                us = !0, rs = 64, ss = !0;
                break;
              case 2:
                us = !0, rs = 128, ss = !0;
                break;
              case 88:
                Ts.isRGB = !0, Ts.isFourCC = !1, rs = 32, ss = !0
            }
            if (ss) break
          }
          default:
            return void ws.e.Error(["Unsupported FourCC code:", (Is = Ns, String.fromCharCode(255 & Is, Is >> 8 & 255, Is >> 16 & 255, Is >> 24 & 255))])
        }
        var Is;
        const ps = Os._ExtractLongWordOrder(ns[23]),
          xs = Os._ExtractLongWordOrder(ns[24]),
          qs = Os._ExtractLongWordOrder(ns[25]),
          ms = Os._ExtractLongWordOrder(ns[26]);
        us && (ds = ss._getRGBABufferInternalSizedFormat(Ts.textureType)), hs = 1, ns[2] & ls && !1 !== Ks && (hs = Math.max(1, ns[7]));
        const is = As || 0,
          Vs = ss.getCaps();
        for (let ws = is; ws < Fs; ws++) {
          for (cs = ns[4], Gs = ns[3], Zs = 0; Zs < hs; ++Zs) {
            if (-1 === vs || vs === Zs) {
              const Ds = -1 === vs ? Zs : 0;
              if (!Ts.isCompressed && Ts.isFourCC) {
                Qs.format = 5, Ls = cs * Gs * 4;
                let Ts = null;
                if (ss._badOS || ss._badDesktopOS || !Vs.textureHalfFloat && !Vs.textureFloat) 128 === rs ? (Ts = Os._GetFloatAsUIntRGBAArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds), ys && 0 == Ds && ys.push(Os._GetFloatRGBAArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds))) : 64 === rs && (Ts = Os._GetHalfFloatAsUIntRGBAArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds), ys && 0 == Ds && ys.push(Os._GetHalfFloatAsFloatRGBAArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds))), Qs.type = 0;
                else {
                  const ss = Vs.textureFloat && (Ms && Vs.textureFloatLinearFiltering || !Ms),
                    ws = Vs.textureHalfFloat && (Ms && Vs.textureHalfFloatLinearFiltering || !Ms),
                    Ks = (128 === rs || 64 === rs && !ws) && ss ? 1 : (64 === rs || 128 === rs && !ss) && ws ? 2 : 0;
                  let ls, Fs = null;
                  if (128 === rs) switch (Ks) {
                    case 1:
                      ls = Os._GetFloatRGBAArrayBuffer, Fs = null;
                      break;
                    case 2:
                      ls = Os._GetFloatAsHalfFloatRGBAArrayBuffer, Fs = Os._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ls = Os._GetFloatAsUIntRGBAArrayBuffer, Fs = Os._GetFloatRGBAArrayBuffer
                  } else switch (Ks) {
                    case 1:
                      ls = Os._GetHalfFloatAsFloatRGBAArrayBuffer, Fs = null;
                      break;
                    case 2:
                      ls = Os._GetHalfFloatRGBAArrayBuffer, Fs = Os._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ls = Os._GetHalfFloatAsUIntRGBAArrayBuffer, Fs = Os._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Qs.type = Ks, Ts = ls(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds), ys && 0 == Ds && ys.push(Fs ? Fs(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, Ds) : Ts)
                }
                Ts && ss._uploadDataToTextureDirectly(Qs, Ts, ws, Ds)
              } else if (Ts.isRGB) Qs.type = 0, 24 === rs ? (Qs.format = 4, Ls = cs * Gs * 3, ks = Os._GetRGBArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, ps, xs, qs), ss._uploadDataToTextureDirectly(Qs, ks, ws, Ds)) : (Qs.format = 5, Ls = cs * Gs * 4, ks = Os._GetRGBAArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer, ps, xs, qs, ms), ss._uploadDataToTextureDirectly(Qs, ks, ws, Ds));
              else if (Ts.isLuminance) {
                const Ts = ss._getUnpackAlignement(),
                  Ks = cs;
                Ls = Math.floor((cs + Ts - 1) / Ts) * Ts * (Gs - 1) + Ks, ks = Os._GetLuminanceArrayBuffer(cs, Gs, fs.byteOffset + Cs, Ls, fs.buffer), Qs.format = 1, Qs.type = 0, ss._uploadDataToTextureDirectly(Qs, ks, ws, Ds)
              } else Ls = Math.max(4, cs) / 4 * Math.max(4, Gs) / 4 * ts, ks = new Uint8Array(fs.buffer, fs.byteOffset + Cs, Ls), Qs.type = 0, ss._uploadCompressedDataToTextureDirectly(Qs, ds, cs, Gs, ks, ws, Ds)
            }
            Cs += rs ? cs * Gs * (rs / 8) : Ls, cs *= .5, Gs *= .5, cs = Math.max(1, cs), Gs = Math.max(1, Gs)
          }
          if (void 0 !== As) break
        }
        ys && ys.length > 0 ? Ts.sphericalPolynomial = Ds.e.ConvertCubeMapToSphericalPolynomial({
          size: ns[4],
          right: ys[0],
          left: ys[1],
          up: ys[2],
          down: ys[3],
          front: ys[4],
          back: ys[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Ts.sphericalPolynomial = void 0
      }
    }
    Os.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);