export const id = 659;
export const ids = [658, 659];
export const modules = {
  56689: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      _DDSTextureLoader: () => Ys
    });
    var Ps = qs(43523),
      as = qs(56671);
    class Ys {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ss, Ms, qs, Ys) {
        const bs = Ms.hB();
        let gs, vs = !1,
          Fs = 1e3;
        if (Array.isArray(ss))
          for (let Ps = 0; Ps < ss.length; Ps++) {
            const qs = ss[Ps];
            gs = as.DDSTools.GetDDSInfo(qs), Ms.width = gs.width, Ms.height = gs.height, vs = (gs.isRGB || gs.isLuminance || gs.mipmapCount > 1) && Ms.generateMipMaps, bs._unpackFlipY(gs.isCompressed), as.DDSTools.UploadDDSLevels(bs, Ms, qs, gs, vs, 6, -1, Ps), gs.isFourCC || 1 !== gs.mipmapCount ? Fs = gs.mipmapCount - 1 : bs.generateMipMapsForCubemap(Ms)
          } else {
            const Ys = ss;
            gs = as.DDSTools.GetDDSInfo(Ys), Ms.width = gs.width, Ms.height = gs.height, qs && (gs.sphericalPolynomial = new Ps.g), vs = (gs.isRGB || gs.isLuminance || gs.mipmapCount > 1) && Ms.generateMipMaps, bs._unpackFlipY(gs.isCompressed), as.DDSTools.UploadDDSLevels(bs, Ms, Ys, gs, vs, 6), gs.isFourCC || 1 !== gs.mipmapCount ? Fs = gs.mipmapCount - 1 : bs.generateMipMapsForCubemap(Ms, !1)
          }
        bs._setCubeMapTextureParams(Ms, vs, Fs), Ms.isReady = !0, Ms.onLoadedObservable.notifyObservers(Ms), Ms.onLoadedObservable.clear(), Ys && Ys({
          isDDS: !0,
          width: Ms.width,
          info: gs,
          data: ss,
          texture: Ms
        })
      }
      loadData(ss, Ms, qs) {
        const Ps = as.DDSTools.GetDDSInfo(ss),
          Ys = (Ps.isRGB || Ps.isLuminance || Ps.mipmapCount > 1) && Ms.generateMipMaps && Math.max(Ps.width, Ps.height) >> Ps.mipmapCount - 1 === 1;
        qs(Ps.width, Ps.height, Ys, Ps.isFourCC, (() => {
          as.DDSTools.UploadDDSLevels(Ms.hB(), Ms, ss, Ps, Ys, 1)
        }))
      }
    }
  },
  56677: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(43523),
      bs = qs(40076),
      gs = qs(40196);
    class vs {
      constructor(ss, Ms, qs, Ps) {
        this.name = ss, this.worldAxisForNormal = Ms, this.worldAxisForFileX = qs, this.worldAxisForFileY = Ps
      }
    }
    class Fs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.kN()?.hB().flushFramebuffer();
        const Ms = ss.getSize().width,
          qs = ss._sphericalPolynomialTargetSize,
          Ps = qs > 0 ? this._NearestPow2Floor(qs) : 0,
          as = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ys = Ps > 0 && Ps < Ms && as,
          bs = Ys ? Math.max(0, Math.round(Math.log2(Ms / Ps))) : 0,
          gs = Ys ? Math.max(1, Math.floor(Ms / Math.pow(2, bs))) : Ms,
          vs = ss.readPixels(0, bs, void 0, !1),
          Fs = ss.readPixels(1, bs, void 0, !1);
        let zs, Xs;
        ss.isRenderTarget ? (zs = ss.readPixels(3, bs, void 0, !1), Xs = ss.readPixels(2, bs, void 0, !1)) : (zs = ss.readPixels(2, bs, void 0, !1), Xs = ss.readPixels(3, bs, void 0, !1));
        const ds = ss.readPixels(4, bs, void 0, !1),
          os = ss.readPixels(5, bs, void 0, !1),
          Bs = ss.gammaSpace,
          Os = Ps > 0 && Ps < Ms && !Ys;
        return new Promise((ss => {
          Promise.all([Fs, vs, zs, Xs, ds, os]).then((qs => {
            let [as, Ys, bs, vs, Fs, zs] = qs, Xs = gs;
            if (Os) {
              const ss = 4;
              as = this._DownsampleFace(as, Ms, Ps, ss), Ys = this._DownsampleFace(Ys, Ms, Ps, ss), bs = this._DownsampleFace(bs, Ms, Ps, ss), vs = this._DownsampleFace(vs, Ms, Ps, ss), Fs = this._DownsampleFace(Fs, Ms, Ps, ss), zs = this._DownsampleFace(zs, Ms, Ps, ss), Xs = Ps
            }
            const ds = {
              size: Xs,
              right: Ys,
              left: as,
              up: bs,
              down: vs,
              front: Fs,
              back: zs,
              format: 5,
              type: as instanceof Float32Array ? 1 : 0,
              gammaSpace: Bs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(ds))
          }))
        }))
      }
      static _AreaElement(ss, Ms) {
        return Math.atan2(ss * Ms, Math.sqrt(ss * ss + Ms * Ms + 1))
      }
      static _DownsampleFace(ss, Ms, qs, Ps) {
        const as = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ys = qs * qs * Ps,
          bs = new Float32Array(Ys),
          gs = Ms / qs,
          vs = 1 / (gs * gs);
        for (let zs = 0; zs < qs; zs++) {
          const ss = Math.floor(zs * gs),
            Ys = Math.floor((zs + 1) * gs);
          for (let Fs = 0; Fs < qs; Fs++) {
            const Xs = Math.floor(Fs * gs),
              ds = Math.floor((Fs + 1) * gs),
              os = (zs * qs + Fs) * Ps;
            for (let qs = 0; qs < Ps; qs++) {
              let gs = 0;
              for (let bs = ss; bs < Ys; bs++)
                for (let ss = Xs; ss < ds; ss++) gs += as[(bs * Ms + ss) * Ps + qs];
              bs[os + qs] = gs * vs
            }
          }
        }
        if (ss instanceof Float32Array) return bs;
        const Fs = new(0, ss.constructor)(Ys);
        for (let zs = 0; zs < Ys; zs++) Fs[zs] = bs[zs] + .5 | 0;
        return Fs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = Ms > 0 ? this._NearestPow2Floor(Ms) : 0;
        if (qs > 0 && ss.size > qs) {
          const Ms = 5 === ss.format ? 4 : 3,
            Ps = ["right", "left", "up", "down", "front", "back"],
            as = {};
          for (const Ys of Ps) as[Ys] = this._DownsampleFace(ss[Ys], ss.size, qs, Ms);
          ss = {
            ...ss,
            ...as,
            size: qs
          }
        }
        const Ps = new Ys.d;
        let vs = 0;
        const Fs = 2 / ss.size,
          zs = Fs,
          Xs = .5 * Fs,
          ds = Xs - 1;
        for (let Ys = 0; Ys < 6; Ys++) {
          const Ms = this._FileFaces[Ys],
            qs = ss[Ms.name];
          let os = ds;
          const Bs = 5 === ss.format ? 4 : 3;
          for (let Ys = 0; Ys < ss.size; Ys++) {
            let Os = ds;
            for (let zs = 0; zs < ss.size; zs++) {
              const ds = Ms.worldAxisForFileX.scale(Os).add(Ms.worldAxisForFileY.scale(os)).add(Ms.worldAxisForNormal);
              ds.normalize();
              const is = this._AreaElement(Os - Xs, os - Xs) - this._AreaElement(Os - Xs, os + Xs) - this._AreaElement(Os + Xs, os - Xs) + this._AreaElement(Os + Xs, os + Xs);
              let Ds = qs[Ys * ss.size * Bs + zs * Bs + 0],
                ts = qs[Ys * ss.size * Bs + zs * Bs + 1],
                Gs = qs[Ys * ss.size * Bs + zs * Bs + 2];
              isNaN(Ds) && (Ds = 0), isNaN(ts) && (ts = 0), isNaN(Gs) && (Gs = 0), 0 === ss.type && (Ds /= 255, ts /= 255, Gs /= 255), ss.gammaSpace && (Ds = Math.pow((0, as.Clamp)(Ds), bs.i), ts = Math.pow((0, as.Clamp)(ts), bs.i), Gs = Math.pow((0, as.Clamp)(Gs), bs.i));
              const Zs = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ds, ts, Gs);
                if (ss > Zs) {
                  const Ms = Zs / ss;
                  Ds *= Ms, ts *= Ms, Gs *= Ms
                }
              } else Ds = (0, as.Clamp)(Ds, 0, Zs), ts = (0, as.Clamp)(ts, 0, Zs), Gs = (0, as.Clamp)(Gs, 0, Zs);
              const Us = new gs.c(Ds, ts, Gs);
              Ps.addLight(ds, Us, is), vs += is, Os += Fs
            }
            os += zs
          }
        }
        const os = 6 * (4 * Math.PI) / 6 / vs;
        return Ps.scaleInPlace(os), Ps.convertIncidentRadianceToIrradiance(), Ps.convertIrradianceToLambertianRadiance(), Ys.g.FromHarmonics(Ps)
      }
    }
    Fs._FileFaces = [new vs("right", new Ps.l(1, 0, 0), new Ps.l(0, 0, -1), new Ps.l(0, -1, 0)), new vs("left", new Ps.l(-1, 0, 0), new Ps.l(0, 0, 1), new Ps.l(0, -1, 0)), new vs("up", new Ps.l(0, 1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, 1)), new vs("down", new Ps.l(0, -1, 0), new Ps.l(1, 0, 0), new Ps.l(0, 0, -1)), new vs("front", new Ps.l(0, 0, 1), new Ps.l(1, 0, 0), new Ps.l(0, -1, 0)), new vs("back", new Ps.l(0, 0, -1), new Ps.l(-1, 0, 0), new Ps.l(0, -1, 0))], Fs.MAX_HDRI_VALUE = 4096, Fs.PRESERVE_CLAMPED_COLORS = !1
  },
  56671: (ss, Ms, qs) => {
    qs.d(Ms, {
      DDSTools: () => Bs
    });
    var Ps = qs(40101),
      as = qs(41789),
      Ys = qs(56677),
      bs = qs(43611);
    const gs = 131072,
      vs = 131072;

    function Fs(ss) {
      return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
    }
    const zs = Fs("DXT1"),
      Xs = Fs("DXT3"),
      ds = Fs("DXT5"),
      os = Fs("DX10");
    class Bs {
      static GetDDSInfo(ss) {
        const Ms = new Int32Array(ss.buffer, ss.byteOffset, 31),
          qs = new Int32Array(ss.buffer, ss.byteOffset, 35);
        let Ps = 1;
        Ms[2] & gs && (Ps = Math.max(1, Ms[7]));
        const as = Ms[21],
          Ys = as === os ? qs[32] : 0;
        let bs = 0;
        switch (as) {
          case 113:
            bs = 2;
            break;
          case 116:
            bs = 1;
            break;
          case os:
            if (10 === Ys) {
              bs = 2;
              break
            }
            if (2 === Ys) {
              bs = 1;
              break
            }
        }
        return {
          width: Ms[4],
          height: Ms[3],
          mipmapCount: Ps,
          isFourCC: 4 === (4 & Ms[20]),
          isRGB: 64 === (64 & Ms[20]),
          isLuminance: (Ms[20] & vs) === vs,
          isCube: 512 === (512 & Ms[28]),
          isCompressed: as === zs || as === Xs || as === ds,
          dxgiFormat: Ys,
          textureType: bs
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ss, Ms, qs, Ps, as, Ys) {
        const gs = new Float32Array(Ps),
          vs = new Uint16Array(as, qs);
        let Fs = 0;
        for (let zs = 0; zs < Ms; zs++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = 4 * (Ms + zs * ss);
            gs[Fs] = (0, bs.d)(vs[qs]), gs[Fs + 1] = (0, bs.d)(vs[qs + 1]), gs[Fs + 2] = (0, bs.d)(vs[qs + 2]), Bs.StoreLODInAlphaChannel ? gs[Fs + 3] = Ys : gs[Fs + 3] = (0, bs.d)(vs[qs + 3]), Fs += 4
          }
        return gs
      }
      static _GetHalfFloatRGBAArrayBuffer(ss, Ms, qs, Ps, as, Ys) {
        if (Bs.StoreLODInAlphaChannel) {
          const gs = new Uint16Array(Ps),
            vs = new Uint16Array(as, qs);
          let Fs = 0;
          for (let qs = 0; qs < Ms; qs++)
            for (let Ms = 0; Ms < ss; Ms++) {
              const Ps = 4 * (Ms + qs * ss);
              gs[Fs] = vs[Ps], gs[Fs + 1] = vs[Ps + 1], gs[Fs + 2] = vs[Ps + 2], gs[Fs + 3] = (0, bs.f)(Ys), Fs += 4
            }
          return gs
        }
        return new Uint16Array(as, qs, Ps)
      }
      static _GetFloatRGBAArrayBuffer(ss, Ms, qs, Ps, as, Ys) {
        if (Bs.StoreLODInAlphaChannel) {
          const bs = new Float32Array(Ps),
            gs = new Float32Array(as, qs);
          let vs = 0;
          for (let qs = 0; qs < Ms; qs++)
            for (let Ms = 0; Ms < ss; Ms++) {
              const Ps = 4 * (Ms + qs * ss);
              bs[vs] = gs[Ps], bs[vs + 1] = gs[Ps + 1], bs[vs + 2] = gs[Ps + 2], bs[vs + 3] = Ys, vs += 4
            }
          return bs
        }
        return new Float32Array(as, qs, Ps)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ss, Ms, qs, Ps, as, Ys) {
        const gs = new Uint16Array(Ps),
          vs = new Float32Array(as, qs);
        let Fs = 0;
        for (let zs = 0; zs < Ms; zs++)
          for (let Ms = 0; Ms < ss; Ms++) gs[Fs] = (0, bs.f)(vs[Fs]), gs[Fs + 1] = (0, bs.f)(vs[Fs + 1]), gs[Fs + 2] = (0, bs.f)(vs[Fs + 2]), Bs.StoreLODInAlphaChannel ? gs[Fs + 3] = (0, bs.f)(Ys) : gs[Fs + 3] = (0, bs.f)(vs[Fs + 3]), Fs += 4;
        return gs
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ss, Ms, qs, as, Ys, bs) {
        const gs = new Uint8Array(as),
          vs = new Float32Array(Ys, qs);
        let Fs = 0;
        for (let zs = 0; zs < Ms; zs++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = 4 * (Ms + zs * ss);
            gs[Fs] = 255 * (0, Ps.Clamp)(vs[qs]), gs[Fs + 1] = 255 * (0, Ps.Clamp)(vs[qs + 1]), gs[Fs + 2] = 255 * (0, Ps.Clamp)(vs[qs + 2]), Bs.StoreLODInAlphaChannel ? gs[Fs + 3] = bs : gs[Fs + 3] = 255 * (0, Ps.Clamp)(vs[qs + 3]), Fs += 4
          }
        return gs
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ss, Ms, qs, as, Ys, gs) {
        const vs = new Uint8Array(as),
          Fs = new Uint16Array(Ys, qs);
        let zs = 0;
        for (let Xs = 0; Xs < Ms; Xs++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = 4 * (Ms + Xs * ss);
            vs[zs] = 255 * (0, Ps.Clamp)((0, bs.d)(Fs[qs])), vs[zs + 1] = 255 * (0, Ps.Clamp)((0, bs.d)(Fs[qs + 1])), vs[zs + 2] = 255 * (0, Ps.Clamp)((0, bs.d)(Fs[qs + 2])), Bs.StoreLODInAlphaChannel ? vs[zs + 3] = gs : vs[zs + 3] = 255 * (0, Ps.Clamp)((0, bs.d)(Fs[qs + 3])), zs += 4
          }
        return vs
      }
      static _GetRGBAArrayBuffer(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        const Fs = new Uint8Array(Ps),
          zs = new Uint8Array(as, qs);
        let Xs = 0;
        for (let ds = 0; ds < Ms; ds++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = 4 * (Ms + ds * ss);
            Fs[Xs] = zs[qs + Ys], Fs[Xs + 1] = zs[qs + bs], Fs[Xs + 2] = zs[qs + gs], Fs[Xs + 3] = zs[qs + vs], Xs += 4
          }
        return Fs
      }
      static _ExtractLongWordOrder(ss) {
        return 0 === ss || 255 === ss || -16777216 === ss ? 0 : 1 + Bs._ExtractLongWordOrder(ss >> 8)
      }
      static _GetRGBArrayBuffer(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = new Uint8Array(Ps),
          Fs = new Uint8Array(as, qs);
        let zs = 0;
        for (let Xs = 0; Xs < Ms; Xs++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = 3 * (Ms + Xs * ss);
            vs[zs] = Fs[qs + Ys], vs[zs + 1] = Fs[qs + bs], vs[zs + 2] = Fs[qs + gs], zs += 3
          }
        return vs
      }
      static _GetLuminanceArrayBuffer(ss, Ms, qs, Ps, as) {
        const Ys = new Uint8Array(Ps),
          bs = new Uint8Array(as, qs);
        let gs = 0;
        for (let vs = 0; vs < Ms; vs++)
          for (let Ms = 0; Ms < ss; Ms++) {
            const qs = Ms + vs * ss;
            Ys[gs] = bs[qs], gs++
          }
        return Ys
      }
      static UploadDDSLevels(ss, Ms, qs, Ps, bs, vs) {
        let Fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Os = arguments.length > 7 ? arguments[7] : void 0,
          is = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ds = null;
        Ps.sphericalPolynomial && (Ds = []);
        const ts = !!ss.getCaps().s3tc;
        Ms.generateMipMaps = bs;
        const Gs = new Int32Array(qs.buffer, qs.byteOffset, 31);
        let Zs, Us, Qs, Ws, Es, cs, Ss, ps = 0,
          Hs = 0,
          Ks = 1;
        if (542327876 !== Gs[0]) return void as.e.Error("Invalid magic number in DDS header");
        if (!Ps.isFourCC && !Ps.isRGB && !Ps.isLuminance) return void as.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Ps.isCompressed && !ts) return void as.e.Error("Compressed textures are not supported on this platform.");
        let ns = Gs[22];
        Ws = Gs[1] + 4;
        let Is = !1;
        if (Ps.isFourCC) switch (Zs = Gs[21], Zs) {
          case zs:
            Ks = 8, Hs = 33777;
            break;
          case Xs:
            Ks = 16, Hs = 33778;
            break;
          case ds:
            Ks = 16, Hs = 33779;
            break;
          case 113:
            Is = !0, ns = 64;
            break;
          case 116:
            Is = !0, ns = 128;
            break;
          case os: {
            Ws += 20;
            let ss = !1;
            switch (Ps.dxgiFormat) {
              case 10:
                Is = !0, ns = 64, ss = !0;
                break;
              case 2:
                Is = !0, ns = 128, ss = !0;
                break;
              case 88:
                Ps.isRGB = !0, Ps.isFourCC = !1, ns = 32, ss = !0
            }
            if (ss) break
          }
          default:
            return void as.e.Error(["Unsupported FourCC code:", (ks = Zs, String.fromCharCode(255 & ks, ks >> 8 & 255, ks >> 16 & 255, ks >> 24 & 255))])
        }
        var ks;
        const xs = Bs._ExtractLongWordOrder(Gs[23]),
          Ls = Bs._ExtractLongWordOrder(Gs[24]),
          Ts = Bs._ExtractLongWordOrder(Gs[25]),
          ls = Bs._ExtractLongWordOrder(Gs[26]);
        Is && (Hs = ss._getRGBABufferInternalSizedFormat(Ps.textureType)), cs = 1, Gs[2] & gs && !1 !== bs && (cs = Math.max(1, Gs[7]));
        const As = Os || 0,
          fs = ss.getCaps();
        for (let as = As; as < vs; as++) {
          for (Us = Gs[4], Qs = Gs[3], Ss = 0; Ss < cs; ++Ss) {
            if (-1 === Fs || Fs === Ss) {
              const Ys = -1 === Fs ? Ss : 0;
              if (!Ps.isCompressed && Ps.isFourCC) {
                Ms.format = 5, ps = Us * Qs * 4;
                let Ps = null;
                if (ss._badOS || ss._badDesktopOS || !fs.textureHalfFloat && !fs.textureFloat) 128 === ns ? (Ps = Bs._GetFloatAsUIntRGBAArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys), Ds && 0 == Ys && Ds.push(Bs._GetFloatRGBAArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys))) : 64 === ns && (Ps = Bs._GetHalfFloatAsUIntRGBAArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys), Ds && 0 == Ys && Ds.push(Bs._GetHalfFloatAsFloatRGBAArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys))), Ms.type = 0;
                else {
                  const ss = fs.textureFloat && (is && fs.textureFloatLinearFiltering || !is),
                    as = fs.textureHalfFloat && (is && fs.textureHalfFloatLinearFiltering || !is),
                    bs = (128 === ns || 64 === ns && !as) && ss ? 1 : (64 === ns || 128 === ns && !ss) && as ? 2 : 0;
                  let gs, vs = null;
                  if (128 === ns) switch (bs) {
                    case 1:
                      gs = Bs._GetFloatRGBAArrayBuffer, vs = null;
                      break;
                    case 2:
                      gs = Bs._GetFloatAsHalfFloatRGBAArrayBuffer, vs = Bs._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gs = Bs._GetFloatAsUIntRGBAArrayBuffer, vs = Bs._GetFloatRGBAArrayBuffer
                  } else switch (bs) {
                    case 1:
                      gs = Bs._GetHalfFloatAsFloatRGBAArrayBuffer, vs = null;
                      break;
                    case 2:
                      gs = Bs._GetHalfFloatRGBAArrayBuffer, vs = Bs._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      gs = Bs._GetHalfFloatAsUIntRGBAArrayBuffer, vs = Bs._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Ms.type = bs, Ps = gs(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys), Ds && 0 == Ys && Ds.push(vs ? vs(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, Ys) : Ps)
                }
                Ps && ss._uploadDataToTextureDirectly(Ms, Ps, as, Ys)
              } else if (Ps.isRGB) Ms.type = 0, 24 === ns ? (Ms.format = 4, ps = Us * Qs * 3, Es = Bs._GetRGBArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, xs, Ls, Ts), ss._uploadDataToTextureDirectly(Ms, Es, as, Ys)) : (Ms.format = 5, ps = Us * Qs * 4, Es = Bs._GetRGBAArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer, xs, Ls, Ts, ls), ss._uploadDataToTextureDirectly(Ms, Es, as, Ys));
              else if (Ps.isLuminance) {
                const Ps = ss._getUnpackAlignement(),
                  bs = Us;
                ps = Math.floor((Us + Ps - 1) / Ps) * Ps * (Qs - 1) + bs, Es = Bs._GetLuminanceArrayBuffer(Us, Qs, qs.byteOffset + Ws, ps, qs.buffer), Ms.format = 1, Ms.type = 0, ss._uploadDataToTextureDirectly(Ms, Es, as, Ys)
              } else ps = Math.max(4, Us) / 4 * Math.max(4, Qs) / 4 * Ks, Es = new Uint8Array(qs.buffer, qs.byteOffset + Ws, ps), Ms.type = 0, ss._uploadCompressedDataToTextureDirectly(Ms, Hs, Us, Qs, Es, as, Ys)
            }
            Ws += ns ? Us * Qs * (ns / 8) : ps, Us *= .5, Qs *= .5, Us = Math.max(1, Us), Qs = Math.max(1, Qs)
          }
          if (void 0 !== Os) break
        }
        Ds && Ds.length > 0 ? Ps.sphericalPolynomial = Ys.d.ConvertCubeMapToSphericalPolynomial({
          size: Gs[4],
          right: Ds[0],
          left: Ds[1],
          up: Ds[2],
          down: Ds[3],
          front: Ds[4],
          back: Ds[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Ps.sphericalPolynomial = void 0
      }
    }
    Bs.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);