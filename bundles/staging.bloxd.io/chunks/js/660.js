export const id = 660;
export const ids = [659, 660];
export const modules = {
  56690: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      _DDSTextureLoader: () => Gs
    });
    var fs = xs(43709),
      Bs = xs(56674);
    class Gs {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ss, ds, xs, Gs) {
        const Ys = ds.IK();
        let Xs, rs = !1,
          Es = 1e3;
        if (Array.isArray(ss))
          for (let fs = 0; fs < ss.length; fs++) {
            const xs = ss[fs];
            Xs = Bs.DDSTools.GetDDSInfo(xs), ds.width = Xs.width, ds.height = Xs.height, rs = (Xs.isRGB || Xs.isLuminance || Xs.mipmapCount > 1) && ds.generateMipMaps, Ys._unpackFlipY(Xs.isCompressed), Bs.DDSTools.UploadDDSLevels(Ys, ds, xs, Xs, rs, 6, -1, fs), Xs.isFourCC || 1 !== Xs.mipmapCount ? Es = Xs.mipmapCount - 1 : Ys.generateMipMapsForCubemap(ds)
          } else {
            const Gs = ss;
            Xs = Bs.DDSTools.GetDDSInfo(Gs), ds.width = Xs.width, ds.height = Xs.height, xs && (Xs.sphericalPolynomial = new fs.d), rs = (Xs.isRGB || Xs.isLuminance || Xs.mipmapCount > 1) && ds.generateMipMaps, Ys._unpackFlipY(Xs.isCompressed), Bs.DDSTools.UploadDDSLevels(Ys, ds, Gs, Xs, rs, 6), Xs.isFourCC || 1 !== Xs.mipmapCount ? Es = Xs.mipmapCount - 1 : Ys.generateMipMapsForCubemap(ds, !1)
          }
        Ys._setCubeMapTextureParams(ds, rs, Es), ds.isReady = !0, ds.onLoadedObservable.notifyObservers(ds), ds.onLoadedObservable.clear(), Gs && Gs({
          isDDS: !0,
          width: ds.width,
          info: Xs,
          data: ss,
          texture: ds
        })
      }
      loadData(ss, ds, xs) {
        const fs = Bs.DDSTools.GetDDSInfo(ss),
          Gs = (fs.isRGB || fs.isLuminance || fs.mipmapCount > 1) && ds.generateMipMaps && Math.max(fs.width, fs.height) >> fs.mipmapCount - 1 === 1;
        xs(fs.width, fs.height, Gs, fs.isFourCC, (() => {
          Bs.DDSTools.UploadDDSLevels(ds.IK(), ds, ss, fs, Gs, 1)
        }))
      }
    }
  },
  56681: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(43709),
      Ys = xs(40277),
      Xs = xs(40390);
    class rs {
      constructor(ss, ds, xs, fs) {
        this.name = ss, this.worldAxisForNormal = ds, this.worldAxisForFileX = xs, this.worldAxisForFileY = fs
      }
    }
    class Es {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.x_()?.IK().flushFramebuffer();
        const ds = ss.getSize().width,
          xs = ss._sphericalPolynomialTargetSize,
          fs = xs > 0 ? this._NearestPow2Floor(xs) : 0,
          Bs = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Gs = fs > 0 && fs < ds && Bs,
          Ys = Gs ? Math.max(0, Math.round(Math.log2(ds / fs))) : 0,
          Xs = Gs ? Math.max(1, Math.floor(ds / Math.pow(2, Ys))) : ds,
          rs = ss.readPixels(0, Ys, void 0, !1),
          Es = ss.readPixels(1, Ys, void 0, !1);
        let qs, Ns;
        ss.isRenderTarget ? (qs = ss.readPixels(3, Ys, void 0, !1), Ns = ss.readPixels(2, Ys, void 0, !1)) : (qs = ss.readPixels(2, Ys, void 0, !1), Ns = ss.readPixels(3, Ys, void 0, !1));
        const Ks = ss.readPixels(4, Ys, void 0, !1),
          ws = ss.readPixels(5, Ys, void 0, !1),
          Ls = ss.gammaSpace,
          Vs = fs > 0 && fs < ds && !Gs;
        return new Promise((ss => {
          Promise.all([Es, rs, qs, Ns, Ks, ws]).then((xs => {
            let [Bs, Gs, Ys, rs, Es, qs] = xs, Ns = Xs;
            if (Vs) {
              const ss = 4;
              Bs = this._DownsampleFace(Bs, ds, fs, ss), Gs = this._DownsampleFace(Gs, ds, fs, ss), Ys = this._DownsampleFace(Ys, ds, fs, ss), rs = this._DownsampleFace(rs, ds, fs, ss), Es = this._DownsampleFace(Es, ds, fs, ss), qs = this._DownsampleFace(qs, ds, fs, ss), Ns = fs
            }
            const Ks = {
              size: Ns,
              right: Gs,
              left: Bs,
              up: Ys,
              down: rs,
              front: Es,
              back: qs,
              format: 5,
              type: Bs instanceof Float32Array ? 1 : 0,
              gammaSpace: Ls
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ks))
          }))
        }))
      }
      static _AreaElement(ss, ds) {
        return Math.atan2(ss * ds, Math.sqrt(ss * ss + ds * ds + 1))
      }
      static _DownsampleFace(ss, ds, xs, fs) {
        const Bs = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Gs = xs * xs * fs,
          Ys = new Float32Array(Gs),
          Xs = ds / xs,
          rs = 1 / (Xs * Xs);
        for (let qs = 0; qs < xs; qs++) {
          const ss = Math.floor(qs * Xs),
            Gs = Math.floor((qs + 1) * Xs);
          for (let Es = 0; Es < xs; Es++) {
            const Ns = Math.floor(Es * Xs),
              Ks = Math.floor((Es + 1) * Xs),
              ws = (qs * xs + Es) * fs;
            for (let xs = 0; xs < fs; xs++) {
              let Xs = 0;
              for (let Ys = ss; Ys < Gs; Ys++)
                for (let ss = Ns; ss < Ks; ss++) Xs += Bs[(Ys * ds + ss) * fs + xs];
              Ys[ws + xs] = Xs * rs
            }
          }
        }
        if (ss instanceof Float32Array) return Ys;
        const Es = new(0, ss.constructor)(Gs);
        for (let qs = 0; qs < Gs; qs++) Es[qs] = Ys[qs] + .5 | 0;
        return Es
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = ds > 0 ? this._NearestPow2Floor(ds) : 0;
        if (xs > 0 && ss.size > xs) {
          const ds = 5 === ss.format ? 4 : 3,
            fs = ["right", "left", "up", "down", "front", "back"],
            Bs = {};
          for (const Gs of fs) Bs[Gs] = this._DownsampleFace(ss[Gs], ss.size, xs, ds);
          ss = {
            ...ss,
            ...Bs,
            size: xs
          }
        }
        const fs = new Gs.b;
        let rs = 0;
        const Es = 2 / ss.size,
          qs = Es,
          Ns = .5 * Es,
          Ks = Ns - 1;
        for (let Gs = 0; Gs < 6; Gs++) {
          const ds = this._FileFaces[Gs],
            xs = ss[ds.name];
          let ws = Ks;
          const Ls = 5 === ss.format ? 4 : 3;
          for (let Gs = 0; Gs < ss.size; Gs++) {
            let Vs = Ks;
            for (let qs = 0; qs < ss.size; qs++) {
              const Ks = ds.worldAxisForFileX.scale(Vs).add(ds.worldAxisForFileY.scale(ws)).add(ds.worldAxisForNormal);
              Ks.normalize();
              const Fs = this._AreaElement(Vs - Ns, ws - Ns) - this._AreaElement(Vs - Ns, ws + Ns) - this._AreaElement(Vs + Ns, ws - Ns) + this._AreaElement(Vs + Ns, ws + Ns);
              let is = xs[Gs * ss.size * Ls + qs * Ls + 0],
                Os = xs[Gs * ss.size * Ls + qs * Ls + 1],
                ps = xs[Gs * ss.size * Ls + qs * Ls + 2];
              isNaN(is) && (is = 0), isNaN(Os) && (Os = 0), isNaN(ps) && (ps = 0), 0 === ss.type && (is /= 255, Os /= 255, ps /= 255), ss.gammaSpace && (is = Math.pow((0, Bs.Clamp)(is), Ys.e), Os = Math.pow((0, Bs.Clamp)(Os), Ys.e), ps = Math.pow((0, Bs.Clamp)(ps), Ys.e));
              const us = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(is, Os, ps);
                if (ss > us) {
                  const ds = us / ss;
                  is *= ds, Os *= ds, ps *= ds
                }
              } else is = (0, Bs.Clamp)(is, 0, us), Os = (0, Bs.Clamp)(Os, 0, us), ps = (0, Bs.Clamp)(ps, 0, us);
              const gs = new Xs.c(is, Os, ps);
              fs.addLight(Ks, gs, Fs), rs += Fs, Vs += Es
            }
            ws += qs
          }
        }
        const ws = 6 * (4 * Math.PI) / 6 / rs;
        return fs.scaleInPlace(ws), fs.convertIncidentRadianceToIrradiance(), fs.convertIrradianceToLambertianRadiance(), Gs.d.FromHarmonics(fs)
      }
    }
    Es._FileFaces = [new rs("right", new fs.o(1, 0, 0), new fs.o(0, 0, -1), new fs.o(0, -1, 0)), new rs("left", new fs.o(-1, 0, 0), new fs.o(0, 0, 1), new fs.o(0, -1, 0)), new rs("up", new fs.o(0, 1, 0), new fs.o(1, 0, 0), new fs.o(0, 0, 1)), new rs("down", new fs.o(0, -1, 0), new fs.o(1, 0, 0), new fs.o(0, 0, -1)), new rs("front", new fs.o(0, 0, 1), new fs.o(1, 0, 0), new fs.o(0, -1, 0)), new rs("back", new fs.o(0, 0, -1), new fs.o(-1, 0, 0), new fs.o(0, -1, 0))], Es.MAX_HDRI_VALUE = 4096, Es.PRESERVE_CLAMPED_COLORS = !1
  },
  56674: (ss, ds, xs) => {
    xs.d(ds, {
      DDSTools: () => Ls
    });
    var fs = xs(40301),
      Bs = xs(42004),
      Gs = xs(56681),
      Ys = xs(43787);
    const Xs = 131072,
      rs = 131072;

    function Es(ss) {
      return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
    }
    const qs = Es("DXT1"),
      Ns = Es("DXT3"),
      Ks = Es("DXT5"),
      ws = Es("DX10");
    class Ls {
      static GetDDSInfo(ss) {
        const ds = new Int32Array(ss.buffer, ss.byteOffset, 31),
          xs = new Int32Array(ss.buffer, ss.byteOffset, 35);
        let fs = 1;
        ds[2] & Xs && (fs = Math.max(1, ds[7]));
        const Bs = ds[21],
          Gs = Bs === ws ? xs[32] : 0;
        let Ys = 0;
        switch (Bs) {
          case 113:
            Ys = 2;
            break;
          case 116:
            Ys = 1;
            break;
          case ws:
            if (10 === Gs) {
              Ys = 2;
              break
            }
            if (2 === Gs) {
              Ys = 1;
              break
            }
        }
        return {
          width: ds[4],
          height: ds[3],
          mipmapCount: fs,
          isFourCC: 4 === (4 & ds[20]),
          isRGB: 64 === (64 & ds[20]),
          isLuminance: (ds[20] & rs) === rs,
          isCube: 512 === (512 & ds[28]),
          isCompressed: Bs === qs || Bs === Ns || Bs === Ks,
          dxgiFormat: Gs,
          textureType: Ys
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ss, ds, xs, fs, Bs, Gs) {
        const Xs = new Float32Array(fs),
          rs = new Uint16Array(Bs, xs);
        let Es = 0;
        for (let qs = 0; qs < ds; qs++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = 4 * (ds + qs * ss);
            Xs[Es] = (0, Ys.e)(rs[xs]), Xs[Es + 1] = (0, Ys.e)(rs[xs + 1]), Xs[Es + 2] = (0, Ys.e)(rs[xs + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = Gs : Xs[Es + 3] = (0, Ys.e)(rs[xs + 3]), Es += 4
          }
        return Xs
      }
      static _GetHalfFloatRGBAArrayBuffer(ss, ds, xs, fs, Bs, Gs) {
        if (Ls.StoreLODInAlphaChannel) {
          const Xs = new Uint16Array(fs),
            rs = new Uint16Array(Bs, xs);
          let Es = 0;
          for (let xs = 0; xs < ds; xs++)
            for (let ds = 0; ds < ss; ds++) {
              const fs = 4 * (ds + xs * ss);
              Xs[Es] = rs[fs], Xs[Es + 1] = rs[fs + 1], Xs[Es + 2] = rs[fs + 2], Xs[Es + 3] = (0, Ys.k)(Gs), Es += 4
            }
          return Xs
        }
        return new Uint16Array(Bs, xs, fs)
      }
      static _GetFloatRGBAArrayBuffer(ss, ds, xs, fs, Bs, Gs) {
        if (Ls.StoreLODInAlphaChannel) {
          const Ys = new Float32Array(fs),
            Xs = new Float32Array(Bs, xs);
          let rs = 0;
          for (let xs = 0; xs < ds; xs++)
            for (let ds = 0; ds < ss; ds++) {
              const fs = 4 * (ds + xs * ss);
              Ys[rs] = Xs[fs], Ys[rs + 1] = Xs[fs + 1], Ys[rs + 2] = Xs[fs + 2], Ys[rs + 3] = Gs, rs += 4
            }
          return Ys
        }
        return new Float32Array(Bs, xs, fs)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ss, ds, xs, fs, Bs, Gs) {
        const Xs = new Uint16Array(fs),
          rs = new Float32Array(Bs, xs);
        let Es = 0;
        for (let qs = 0; qs < ds; qs++)
          for (let ds = 0; ds < ss; ds++) Xs[Es] = (0, Ys.k)(rs[Es]), Xs[Es + 1] = (0, Ys.k)(rs[Es + 1]), Xs[Es + 2] = (0, Ys.k)(rs[Es + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = (0, Ys.k)(Gs) : Xs[Es + 3] = (0, Ys.k)(rs[Es + 3]), Es += 4;
        return Xs
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ss, ds, xs, Bs, Gs, Ys) {
        const Xs = new Uint8Array(Bs),
          rs = new Float32Array(Gs, xs);
        let Es = 0;
        for (let qs = 0; qs < ds; qs++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = 4 * (ds + qs * ss);
            Xs[Es] = 255 * (0, fs.Clamp)(rs[xs]), Xs[Es + 1] = 255 * (0, fs.Clamp)(rs[xs + 1]), Xs[Es + 2] = 255 * (0, fs.Clamp)(rs[xs + 2]), Ls.StoreLODInAlphaChannel ? Xs[Es + 3] = Ys : Xs[Es + 3] = 255 * (0, fs.Clamp)(rs[xs + 3]), Es += 4
          }
        return Xs
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ss, ds, xs, Bs, Gs, Xs) {
        const rs = new Uint8Array(Bs),
          Es = new Uint16Array(Gs, xs);
        let qs = 0;
        for (let Ns = 0; Ns < ds; Ns++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = 4 * (ds + Ns * ss);
            rs[qs] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs])), rs[qs + 1] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 1])), rs[qs + 2] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 2])), Ls.StoreLODInAlphaChannel ? rs[qs + 3] = Xs : rs[qs + 3] = 255 * (0, fs.Clamp)((0, Ys.e)(Es[xs + 3])), qs += 4
          }
        return rs
      }
      static _GetRGBAArrayBuffer(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        const Es = new Uint8Array(fs),
          qs = new Uint8Array(Bs, xs);
        let Ns = 0;
        for (let Ks = 0; Ks < ds; Ks++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = 4 * (ds + Ks * ss);
            Es[Ns] = qs[xs + Gs], Es[Ns + 1] = qs[xs + Ys], Es[Ns + 2] = qs[xs + Xs], Es[Ns + 3] = qs[xs + rs], Ns += 4
          }
        return Es
      }
      static _ExtractLongWordOrder(ss) {
        return 0 === ss || 255 === ss || -16777216 === ss ? 0 : 1 + Ls._ExtractLongWordOrder(ss >> 8)
      }
      static _GetRGBArrayBuffer(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = new Uint8Array(fs),
          Es = new Uint8Array(Bs, xs);
        let qs = 0;
        for (let Ns = 0; Ns < ds; Ns++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = 3 * (ds + Ns * ss);
            rs[qs] = Es[xs + Gs], rs[qs + 1] = Es[xs + Ys], rs[qs + 2] = Es[xs + Xs], qs += 3
          }
        return rs
      }
      static _GetLuminanceArrayBuffer(ss, ds, xs, fs, Bs) {
        const Gs = new Uint8Array(fs),
          Ys = new Uint8Array(Bs, xs);
        let Xs = 0;
        for (let rs = 0; rs < ds; rs++)
          for (let ds = 0; ds < ss; ds++) {
            const xs = ds + rs * ss;
            Gs[Xs] = Ys[xs], Xs++
          }
        return Gs
      }
      static UploadDDSLevels(ss, ds, xs, fs, Ys, rs) {
        let Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Vs = arguments.length > 7 ? arguments[7] : void 0,
          Fs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          is = null;
        fs.sphericalPolynomial && (is = []);
        const Os = !!ss.getCaps().s3tc;
        ds.generateMipMaps = Ys;
        const ps = new Int32Array(xs.buffer, xs.byteOffset, 31);
        let us, gs, es, Rs, Ss, bs, Ws, cs = 0,
          Hs = 0,
          vs = 1;
        if (542327876 !== ps[0]) return void Bs.d.Error("Invalid magic number in DDS header");
        if (!fs.isFourCC && !fs.isRGB && !fs.isLuminance) return void Bs.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (fs.isCompressed && !Os) return void Bs.d.Error("Compressed textures are not supported on this platform.");
        let Us = ps[22];
        Rs = ps[1] + 4;
        let Ts = !1;
        if (fs.isFourCC) switch (us = ps[21], us) {
          case qs:
            vs = 8, Hs = 33777;
            break;
          case Ns:
            vs = 16, Hs = 33778;
            break;
          case Ks:
            vs = 16, Hs = 33779;
            break;
          case 113:
            Ts = !0, Us = 64;
            break;
          case 116:
            Ts = !0, Us = 128;
            break;
          case ws: {
            Rs += 20;
            let ss = !1;
            switch (fs.dxgiFormat) {
              case 10:
                Ts = !0, Us = 64, ss = !0;
                break;
              case 2:
                Ts = !0, Us = 128, ss = !0;
                break;
              case 88:
                fs.isRGB = !0, fs.isFourCC = !1, Us = 32, ss = !0
            }
            if (ss) break
          }
          default:
            return void Bs.d.Error(["Unsupported FourCC code:", (ys = us, String.fromCharCode(255 & ys, ys >> 8 & 255, ys >> 16 & 255, ys >> 24 & 255))])
        }
        var ys;
        const Zs = Ls._ExtractLongWordOrder(ps[23]),
          Cs = Ls._ExtractLongWordOrder(ps[24]),
          As = Ls._ExtractLongWordOrder(ps[25]),
          zs = Ls._ExtractLongWordOrder(ps[26]);
        Ts && (Hs = ss._getRGBABufferInternalSizedFormat(fs.textureType)), bs = 1, ps[2] & Xs && !1 !== Ys && (bs = Math.max(1, ps[7]));
        const as = Vs || 0,
          ls = ss.getCaps();
        for (let Bs = as; Bs < rs; Bs++) {
          for (gs = ps[4], es = ps[3], Ws = 0; Ws < bs; ++Ws) {
            if (-1 === Es || Es === Ws) {
              const Gs = -1 === Es ? Ws : 0;
              if (!fs.isCompressed && fs.isFourCC) {
                ds.format = 5, cs = gs * es * 4;
                let fs = null;
                if (ss._badOS || ss._badDesktopOS || !ls.textureHalfFloat && !ls.textureFloat) 128 === Us ? (fs = Ls._GetFloatAsUIntRGBAArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs), is && 0 == Gs && is.push(Ls._GetFloatRGBAArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs))) : 64 === Us && (fs = Ls._GetHalfFloatAsUIntRGBAArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs), is && 0 == Gs && is.push(Ls._GetHalfFloatAsFloatRGBAArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs))), ds.type = 0;
                else {
                  const ss = ls.textureFloat && (Fs && ls.textureFloatLinearFiltering || !Fs),
                    Bs = ls.textureHalfFloat && (Fs && ls.textureHalfFloatLinearFiltering || !Fs),
                    Ys = (128 === Us || 64 === Us && !Bs) && ss ? 1 : (64 === Us || 128 === Us && !ss) && Bs ? 2 : 0;
                  let Xs, rs = null;
                  if (128 === Us) switch (Ys) {
                    case 1:
                      Xs = Ls._GetFloatRGBAArrayBuffer, rs = null;
                      break;
                    case 2:
                      Xs = Ls._GetFloatAsHalfFloatRGBAArrayBuffer, rs = Ls._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Xs = Ls._GetFloatAsUIntRGBAArrayBuffer, rs = Ls._GetFloatRGBAArrayBuffer
                  } else switch (Ys) {
                    case 1:
                      Xs = Ls._GetHalfFloatAsFloatRGBAArrayBuffer, rs = null;
                      break;
                    case 2:
                      Xs = Ls._GetHalfFloatRGBAArrayBuffer, rs = Ls._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Xs = Ls._GetHalfFloatAsUIntRGBAArrayBuffer, rs = Ls._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ds.type = Ys, fs = Xs(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs), is && 0 == Gs && is.push(rs ? rs(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Gs) : fs)
                }
                fs && ss._uploadDataToTextureDirectly(ds, fs, Bs, Gs)
              } else if (fs.isRGB) ds.type = 0, 24 === Us ? (ds.format = 4, cs = gs * es * 3, Ss = Ls._GetRGBArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Zs, Cs, As), ss._uploadDataToTextureDirectly(ds, Ss, Bs, Gs)) : (ds.format = 5, cs = gs * es * 4, Ss = Ls._GetRGBAArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer, Zs, Cs, As, zs), ss._uploadDataToTextureDirectly(ds, Ss, Bs, Gs));
              else if (fs.isLuminance) {
                const fs = ss._getUnpackAlignement(),
                  Ys = gs;
                cs = Math.floor((gs + fs - 1) / fs) * fs * (es - 1) + Ys, Ss = Ls._GetLuminanceArrayBuffer(gs, es, xs.byteOffset + Rs, cs, xs.buffer), ds.format = 1, ds.type = 0, ss._uploadDataToTextureDirectly(ds, Ss, Bs, Gs)
              } else cs = Math.max(4, gs) / 4 * Math.max(4, es) / 4 * vs, Ss = new Uint8Array(xs.buffer, xs.byteOffset + Rs, cs), ds.type = 0, ss._uploadCompressedDataToTextureDirectly(ds, Hs, gs, es, Ss, Bs, Gs)
            }
            Rs += Us ? gs * es * (Us / 8) : cs, gs *= .5, es *= .5, gs = Math.max(1, gs), es = Math.max(1, es)
          }
          if (void 0 !== Vs) break
        }
        is && is.length > 0 ? fs.sphericalPolynomial = Gs.e.ConvertCubeMapToSphericalPolynomial({
          size: ps[4],
          right: is[0],
          left: is[1],
          up: is[2],
          down: is[3],
          front: is[4],
          back: is[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : fs.sphericalPolynomial = void 0
      }
    }
    Ls.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);