export const id = 673;
export const ids = [672, 673];
export const modules = {
  57670: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      _DDSTextureLoader: () => cs
    });
    var us = Gs(44502),
      ns = Gs(57649);
    class cs {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ss, ws, Gs, cs) {
        const Es = ws.NP();
        let Ks, bs = !1,
          os = 1e3;
        if (Array.isArray(ss))
          for (let us = 0; us < ss.length; us++) {
            const Gs = ss[us];
            Ks = ns.DDSTools.GetDDSInfo(Gs), ws.width = Ks.width, ws.height = Ks.height, bs = (Ks.isRGB || Ks.isLuminance || Ks.mipmapCount > 1) && ws.generateMipMaps, Es._unpackFlipY(Ks.isCompressed), ns.DDSTools.UploadDDSLevels(Es, ws, Gs, Ks, bs, 6, -1, us), Ks.isFourCC || 1 !== Ks.mipmapCount ? os = Ks.mipmapCount - 1 : Es.generateMipMapsForCubemap(ws)
          } else {
            const cs = ss;
            Ks = ns.DDSTools.GetDDSInfo(cs), ws.width = Ks.width, ws.height = Ks.height, Gs && (Ks.sphericalPolynomial = new us.e), bs = (Ks.isRGB || Ks.isLuminance || Ks.mipmapCount > 1) && ws.generateMipMaps, Es._unpackFlipY(Ks.isCompressed), ns.DDSTools.UploadDDSLevels(Es, ws, cs, Ks, bs, 6), Ks.isFourCC || 1 !== Ks.mipmapCount ? os = Ks.mipmapCount - 1 : Es.generateMipMapsForCubemap(ws, !1)
          }
        Es._setCubeMapTextureParams(ws, bs, os), ws.isReady = !0, ws.onLoadedObservable.notifyObservers(ws), ws.onLoadedObservable.clear(), cs && cs({
          isDDS: !0,
          width: ws.width,
          info: Ks,
          data: ss,
          texture: ws
        })
      }
      loadData(ss, ws, Gs) {
        const us = ns.DDSTools.GetDDSInfo(ss),
          cs = (us.isRGB || us.isLuminance || us.mipmapCount > 1) && ws.generateMipMaps && Math.max(us.width, us.height) >> us.mipmapCount - 1 === 1;
        Gs(us.width, us.height, cs, us.isFourCC, (() => {
          ns.DDSTools.UploadDDSLevels(ws.NP(), ws, ss, us, cs, 1)
        }))
      }
    }
  },
  57658: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(44502),
      Es = Gs(41096),
      Ks = Gs(41193);
    class bs {
      constructor(ss, ws, Gs, us) {
        this.name = ss, this.worldAxisForNormal = ws, this.worldAxisForFileX = Gs, this.worldAxisForFileY = us
      }
    }
    class os {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.RY()?.NP().flushFramebuffer();
        const ws = ss.getSize().width,
          Gs = ss._sphericalPolynomialTargetSize,
          us = Gs > 0 ? this._NearestPow2Floor(Gs) : 0,
          ns = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          cs = us > 0 && us < ws && ns,
          Es = cs ? Math.max(0, Math.round(Math.log2(ws / us))) : 0,
          Ks = cs ? Math.max(1, Math.floor(ws / Math.pow(2, Es))) : ws,
          bs = ss.readPixels(0, Es, void 0, !1),
          os = ss.readPixels(1, Es, void 0, !1);
        let Zs, Us;
        ss.isRenderTarget ? (Zs = ss.readPixels(3, Es, void 0, !1), Us = ss.readPixels(2, Es, void 0, !1)) : (Zs = ss.readPixels(2, Es, void 0, !1), Us = ss.readPixels(3, Es, void 0, !1));
        const Ps = ss.readPixels(4, Es, void 0, !1),
          xs = ss.readPixels(5, Es, void 0, !1),
          qs = ss.gammaSpace,
          ks = us > 0 && us < ws && !cs;
        return new Promise((ss => {
          Promise.all([os, bs, Zs, Us, Ps, xs]).then((Gs => {
            let [ns, cs, Es, bs, os, Zs] = Gs, Us = Ks;
            if (ks) {
              const ss = 4;
              ns = this._DownsampleFace(ns, ws, us, ss), cs = this._DownsampleFace(cs, ws, us, ss), Es = this._DownsampleFace(Es, ws, us, ss), bs = this._DownsampleFace(bs, ws, us, ss), os = this._DownsampleFace(os, ws, us, ss), Zs = this._DownsampleFace(Zs, ws, us, ss), Us = us
            }
            const Ps = {
              size: Us,
              right: cs,
              left: ns,
              up: Es,
              down: bs,
              front: os,
              back: Zs,
              format: 5,
              type: ns instanceof Float32Array ? 1 : 0,
              gammaSpace: qs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ps))
          }))
        }))
      }
      static _AreaElement(ss, ws) {
        return Math.atan2(ss * ws, Math.sqrt(ss * ss + ws * ws + 1))
      }
      static _DownsampleFace(ss, ws, Gs, us) {
        const ns = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          cs = Gs * Gs * us,
          Es = new Float32Array(cs),
          Ks = ws / Gs,
          bs = 1 / (Ks * Ks);
        for (let Zs = 0; Zs < Gs; Zs++) {
          const ss = Math.floor(Zs * Ks),
            cs = Math.floor((Zs + 1) * Ks);
          for (let os = 0; os < Gs; os++) {
            const Us = Math.floor(os * Ks),
              Ps = Math.floor((os + 1) * Ks),
              xs = (Zs * Gs + os) * us;
            for (let Gs = 0; Gs < us; Gs++) {
              let Ks = 0;
              for (let Es = ss; Es < cs; Es++)
                for (let ss = Us; ss < Ps; ss++) Ks += ns[(Es * ws + ss) * us + Gs];
              Es[xs + Gs] = Ks * bs
            }
          }
        }
        if (ss instanceof Float32Array) return Es;
        const os = new(0, ss.constructor)(cs);
        for (let Zs = 0; Zs < cs; Zs++) os[Zs] = Es[Zs] + .5 | 0;
        return os
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = ws > 0 ? this._NearestPow2Floor(ws) : 0;
        if (Gs > 0 && ss.size > Gs) {
          const ws = 5 === ss.format ? 4 : 3,
            us = ["right", "left", "up", "down", "front", "back"],
            ns = {};
          for (const cs of us) ns[cs] = this._DownsampleFace(ss[cs], ss.size, Gs, ws);
          ss = {
            ...ss,
            ...ns,
            size: Gs
          }
        }
        const us = new cs.c;
        let bs = 0;
        const os = 2 / ss.size,
          Zs = os,
          Us = .5 * os,
          Ps = Us - 1;
        for (let cs = 0; cs < 6; cs++) {
          const ws = this._FileFaces[cs],
            Gs = ss[ws.name];
          let xs = Ps;
          const qs = 5 === ss.format ? 4 : 3;
          for (let cs = 0; cs < ss.size; cs++) {
            let ks = Ps;
            for (let Zs = 0; Zs < ss.size; Zs++) {
              const Ps = ws.worldAxisForFileX.scale(ks).add(ws.worldAxisForFileY.scale(xs)).add(ws.worldAxisForNormal);
              Ps.normalize();
              const Qs = this._AreaElement(ks - Us, xs - Us) - this._AreaElement(ks - Us, xs + Us) - this._AreaElement(ks + Us, xs - Us) + this._AreaElement(ks + Us, xs + Us);
              let Ms = Gs[cs * ss.size * qs + Zs * qs + 0],
                ls = Gs[cs * ss.size * qs + Zs * qs + 1],
                Cs = Gs[cs * ss.size * qs + Zs * qs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ls) && (ls = 0), isNaN(Cs) && (Cs = 0), 0 === ss.type && (Ms /= 255, ls /= 255, Cs /= 255), ss.gammaSpace && (Ms = Math.pow((0, ns.Clamp)(Ms), Es.j), ls = Math.pow((0, ns.Clamp)(ls), Es.j), Cs = Math.pow((0, ns.Clamp)(Cs), Es.j));
              const ms = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ls, Cs);
                if (ss > ms) {
                  const ws = ms / ss;
                  Ms *= ws, ls *= ws, Cs *= ws
                }
              } else Ms = (0, ns.Clamp)(Ms, 0, ms), ls = (0, ns.Clamp)(ls, 0, ms), Cs = (0, ns.Clamp)(Cs, 0, ms);
              const gs = new Ks.d(Ms, ls, Cs);
              us.addLight(Ps, gs, Qs), bs += Qs, ks += os
            }
            xs += Zs
          }
        }
        const xs = 6 * (4 * Math.PI) / 6 / bs;
        return us.scaleInPlace(xs), us.convertIncidentRadianceToIrradiance(), us.convertIrradianceToLambertianRadiance(), cs.e.FromHarmonics(us)
      }
    }
    os._FileFaces = [new bs("right", new us.o(1, 0, 0), new us.o(0, 0, -1), new us.o(0, -1, 0)), new bs("left", new us.o(-1, 0, 0), new us.o(0, 0, 1), new us.o(0, -1, 0)), new bs("up", new us.o(0, 1, 0), new us.o(1, 0, 0), new us.o(0, 0, 1)), new bs("down", new us.o(0, -1, 0), new us.o(1, 0, 0), new us.o(0, 0, -1)), new bs("front", new us.o(0, 0, 1), new us.o(1, 0, 0), new us.o(0, -1, 0)), new bs("back", new us.o(0, 0, -1), new us.o(-1, 0, 0), new us.o(0, -1, 0))], os.MAX_HDRI_VALUE = 4096, os.PRESERVE_CLAMPED_COLORS = !1
  },
  57649: (ss, ws, Gs) => {
    Gs.d(ws, {
      DDSTools: () => qs
    });
    var us = Gs(41124),
      ns = Gs(42727),
      cs = Gs(57658),
      Es = Gs(44575);
    const Ks = 131072,
      bs = 131072;

    function os(ss) {
      return ss.charCodeAt(0) + (ss.charCodeAt(1) << 8) + (ss.charCodeAt(2) << 16) + (ss.charCodeAt(3) << 24)
    }
    const Zs = os("DXT1"),
      Us = os("DXT3"),
      Ps = os("DXT5"),
      xs = os("DX10");
    class qs {
      static GetDDSInfo(ss) {
        const ws = new Int32Array(ss.buffer, ss.byteOffset, 31),
          Gs = new Int32Array(ss.buffer, ss.byteOffset, 35);
        let us = 1;
        ws[2] & Ks && (us = Math.max(1, ws[7]));
        const ns = ws[21],
          cs = ns === xs ? Gs[32] : 0;
        let Es = 0;
        switch (ns) {
          case 113:
            Es = 2;
            break;
          case 116:
            Es = 1;
            break;
          case xs:
            if (10 === cs) {
              Es = 2;
              break
            }
            if (2 === cs) {
              Es = 1;
              break
            }
        }
        return {
          width: ws[4],
          height: ws[3],
          mipmapCount: us,
          isFourCC: 4 === (4 & ws[20]),
          isRGB: 64 === (64 & ws[20]),
          isLuminance: (ws[20] & bs) === bs,
          isCube: 512 === (512 & ws[28]),
          isCompressed: ns === Zs || ns === Us || ns === Ps,
          dxgiFormat: cs,
          textureType: Es
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ss, ws, Gs, us, ns, cs) {
        const Ks = new Float32Array(us),
          bs = new Uint16Array(ns, Gs);
        let os = 0;
        for (let Zs = 0; Zs < ws; Zs++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = 4 * (ws + Zs * ss);
            Ks[os] = (0, Es.b)(bs[Gs]), Ks[os + 1] = (0, Es.b)(bs[Gs + 1]), Ks[os + 2] = (0, Es.b)(bs[Gs + 2]), qs.StoreLODInAlphaChannel ? Ks[os + 3] = cs : Ks[os + 3] = (0, Es.b)(bs[Gs + 3]), os += 4
          }
        return Ks
      }
      static _GetHalfFloatRGBAArrayBuffer(ss, ws, Gs, us, ns, cs) {
        if (qs.StoreLODInAlphaChannel) {
          const Ks = new Uint16Array(us),
            bs = new Uint16Array(ns, Gs);
          let os = 0;
          for (let Gs = 0; Gs < ws; Gs++)
            for (let ws = 0; ws < ss; ws++) {
              const us = 4 * (ws + Gs * ss);
              Ks[os] = bs[us], Ks[os + 1] = bs[us + 1], Ks[os + 2] = bs[us + 2], Ks[os + 3] = (0, Es.i)(cs), os += 4
            }
          return Ks
        }
        return new Uint16Array(ns, Gs, us)
      }
      static _GetFloatRGBAArrayBuffer(ss, ws, Gs, us, ns, cs) {
        if (qs.StoreLODInAlphaChannel) {
          const Es = new Float32Array(us),
            Ks = new Float32Array(ns, Gs);
          let bs = 0;
          for (let Gs = 0; Gs < ws; Gs++)
            for (let ws = 0; ws < ss; ws++) {
              const us = 4 * (ws + Gs * ss);
              Es[bs] = Ks[us], Es[bs + 1] = Ks[us + 1], Es[bs + 2] = Ks[us + 2], Es[bs + 3] = cs, bs += 4
            }
          return Es
        }
        return new Float32Array(ns, Gs, us)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ss, ws, Gs, us, ns, cs) {
        const Ks = new Uint16Array(us),
          bs = new Float32Array(ns, Gs);
        let os = 0;
        for (let Zs = 0; Zs < ws; Zs++)
          for (let ws = 0; ws < ss; ws++) Ks[os] = (0, Es.i)(bs[os]), Ks[os + 1] = (0, Es.i)(bs[os + 1]), Ks[os + 2] = (0, Es.i)(bs[os + 2]), qs.StoreLODInAlphaChannel ? Ks[os + 3] = (0, Es.i)(cs) : Ks[os + 3] = (0, Es.i)(bs[os + 3]), os += 4;
        return Ks
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ss, ws, Gs, ns, cs, Es) {
        const Ks = new Uint8Array(ns),
          bs = new Float32Array(cs, Gs);
        let os = 0;
        for (let Zs = 0; Zs < ws; Zs++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = 4 * (ws + Zs * ss);
            Ks[os] = 255 * (0, us.Clamp)(bs[Gs]), Ks[os + 1] = 255 * (0, us.Clamp)(bs[Gs + 1]), Ks[os + 2] = 255 * (0, us.Clamp)(bs[Gs + 2]), qs.StoreLODInAlphaChannel ? Ks[os + 3] = Es : Ks[os + 3] = 255 * (0, us.Clamp)(bs[Gs + 3]), os += 4
          }
        return Ks
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ss, ws, Gs, ns, cs, Ks) {
        const bs = new Uint8Array(ns),
          os = new Uint16Array(cs, Gs);
        let Zs = 0;
        for (let Us = 0; Us < ws; Us++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = 4 * (ws + Us * ss);
            bs[Zs] = 255 * (0, us.Clamp)((0, Es.b)(os[Gs])), bs[Zs + 1] = 255 * (0, us.Clamp)((0, Es.b)(os[Gs + 1])), bs[Zs + 2] = 255 * (0, us.Clamp)((0, Es.b)(os[Gs + 2])), qs.StoreLODInAlphaChannel ? bs[Zs + 3] = Ks : bs[Zs + 3] = 255 * (0, us.Clamp)((0, Es.b)(os[Gs + 3])), Zs += 4
          }
        return bs
      }
      static _GetRGBAArrayBuffer(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        const os = new Uint8Array(us),
          Zs = new Uint8Array(ns, Gs);
        let Us = 0;
        for (let Ps = 0; Ps < ws; Ps++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = 4 * (ws + Ps * ss);
            os[Us] = Zs[Gs + cs], os[Us + 1] = Zs[Gs + Es], os[Us + 2] = Zs[Gs + Ks], os[Us + 3] = Zs[Gs + bs], Us += 4
          }
        return os
      }
      static _ExtractLongWordOrder(ss) {
        return 0 === ss || 255 === ss || -16777216 === ss ? 0 : 1 + qs._ExtractLongWordOrder(ss >> 8)
      }
      static _GetRGBArrayBuffer(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = new Uint8Array(us),
          os = new Uint8Array(ns, Gs);
        let Zs = 0;
        for (let Us = 0; Us < ws; Us++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = 3 * (ws + Us * ss);
            bs[Zs] = os[Gs + cs], bs[Zs + 1] = os[Gs + Es], bs[Zs + 2] = os[Gs + Ks], Zs += 3
          }
        return bs
      }
      static _GetLuminanceArrayBuffer(ss, ws, Gs, us, ns) {
        const cs = new Uint8Array(us),
          Es = new Uint8Array(ns, Gs);
        let Ks = 0;
        for (let bs = 0; bs < ws; bs++)
          for (let ws = 0; ws < ss; ws++) {
            const Gs = ws + bs * ss;
            cs[Ks] = Es[Gs], Ks++
          }
        return cs
      }
      static UploadDDSLevels(ss, ws, Gs, us, Es, bs) {
        let os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          ks = arguments.length > 7 ? arguments[7] : void 0,
          Qs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ms = null;
        us.sphericalPolynomial && (Ms = []);
        const ls = !!ss.getCaps().s3tc;
        ws.generateMipMaps = Es;
        const Cs = new Int32Array(Gs.buffer, Gs.byteOffset, 31);
        let ms, gs, rs, Ds, ys, Fs, zs, Os = 0,
          Is = 0,
          es = 1;
        if (542327876 !== Cs[0]) return void ns.c.Error("Invalid magic number in DDS header");
        if (!us.isFourCC && !us.isRGB && !us.isLuminance) return void ns.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (us.isCompressed && !ls) return void ns.c.Error("Compressed textures are not supported on this platform.");
        let Bs = Cs[22];
        Ds = Cs[1] + 4;
        let Hs = !1;
        if (us.isFourCC) switch (ms = Cs[21], ms) {
          case Zs:
            es = 8, Is = 33777;
            break;
          case Us:
            es = 16, Is = 33778;
            break;
          case Ps:
            es = 16, Is = 33779;
            break;
          case 113:
            Hs = !0, Bs = 64;
            break;
          case 116:
            Hs = !0, Bs = 128;
            break;
          case xs: {
            Ds += 20;
            let ss = !1;
            switch (us.dxgiFormat) {
              case 10:
                Hs = !0, Bs = 64, ss = !0;
                break;
              case 2:
                Hs = !0, Bs = 128, ss = !0;
                break;
              case 88:
                us.isRGB = !0, us.isFourCC = !1, Bs = 32, ss = !0
            }
            if (ss) break
          }
          default:
            return void ns.c.Error(["Unsupported FourCC code:", (Ts = ms, String.fromCharCode(255 & Ts, Ts >> 8 & 255, Ts >> 16 & 255, Ts >> 24 & 255))])
        }
        var Ts;
        const hs = qs._ExtractLongWordOrder(Cs[23]),
          Ss = qs._ExtractLongWordOrder(Cs[24]),
          ts = qs._ExtractLongWordOrder(Cs[25]),
          Rs = qs._ExtractLongWordOrder(Cs[26]);
        Hs && (Is = ss._getRGBABufferInternalSizedFormat(us.textureType)), Fs = 1, Cs[2] & Ks && !1 !== Es && (Fs = Math.max(1, Cs[7]));
        const Ws = ks || 0,
          Vs = ss.getCaps();
        for (let ns = Ws; ns < bs; ns++) {
          for (gs = Cs[4], rs = Cs[3], zs = 0; zs < Fs; ++zs) {
            if (-1 === os || os === zs) {
              const cs = -1 === os ? zs : 0;
              if (!us.isCompressed && us.isFourCC) {
                ws.format = 5, Os = gs * rs * 4;
                let us = null;
                if (ss._badOS || ss._badDesktopOS || !Vs.textureHalfFloat && !Vs.textureFloat) 128 === Bs ? (us = qs._GetFloatAsUIntRGBAArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs), Ms && 0 == cs && Ms.push(qs._GetFloatRGBAArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs))) : 64 === Bs && (us = qs._GetHalfFloatAsUIntRGBAArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs), Ms && 0 == cs && Ms.push(qs._GetHalfFloatAsFloatRGBAArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs))), ws.type = 0;
                else {
                  const ss = Vs.textureFloat && (Qs && Vs.textureFloatLinearFiltering || !Qs),
                    ns = Vs.textureHalfFloat && (Qs && Vs.textureHalfFloatLinearFiltering || !Qs),
                    Es = (128 === Bs || 64 === Bs && !ns) && ss ? 1 : (64 === Bs || 128 === Bs && !ss) && ns ? 2 : 0;
                  let Ks, bs = null;
                  if (128 === Bs) switch (Es) {
                    case 1:
                      Ks = qs._GetFloatRGBAArrayBuffer, bs = null;
                      break;
                    case 2:
                      Ks = qs._GetFloatAsHalfFloatRGBAArrayBuffer, bs = qs._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ks = qs._GetFloatAsUIntRGBAArrayBuffer, bs = qs._GetFloatRGBAArrayBuffer
                  } else switch (Es) {
                    case 1:
                      Ks = qs._GetHalfFloatAsFloatRGBAArrayBuffer, bs = null;
                      break;
                    case 2:
                      Ks = qs._GetHalfFloatRGBAArrayBuffer, bs = qs._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Ks = qs._GetHalfFloatAsUIntRGBAArrayBuffer, bs = qs._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  ws.type = Es, us = Ks(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs), Ms && 0 == cs && Ms.push(bs ? bs(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, cs) : us)
                }
                us && ss._uploadDataToTextureDirectly(ws, us, ns, cs)
              } else if (us.isRGB) ws.type = 0, 24 === Bs ? (ws.format = 4, Os = gs * rs * 3, ys = qs._GetRGBArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, hs, Ss, ts), ss._uploadDataToTextureDirectly(ws, ys, ns, cs)) : (ws.format = 5, Os = gs * rs * 4, ys = qs._GetRGBAArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer, hs, Ss, ts, Rs), ss._uploadDataToTextureDirectly(ws, ys, ns, cs));
              else if (us.isLuminance) {
                const us = ss._getUnpackAlignement(),
                  Es = gs;
                Os = Math.floor((gs + us - 1) / us) * us * (rs - 1) + Es, ys = qs._GetLuminanceArrayBuffer(gs, rs, Gs.byteOffset + Ds, Os, Gs.buffer), ws.format = 1, ws.type = 0, ss._uploadDataToTextureDirectly(ws, ys, ns, cs)
              } else Os = Math.max(4, gs) / 4 * Math.max(4, rs) / 4 * es, ys = new Uint8Array(Gs.buffer, Gs.byteOffset + Ds, Os), ws.type = 0, ss._uploadCompressedDataToTextureDirectly(ws, Is, gs, rs, ys, ns, cs)
            }
            Ds += Bs ? gs * rs * (Bs / 8) : Os, gs *= .5, rs *= .5, gs = Math.max(1, gs), rs = Math.max(1, rs)
          }
          if (void 0 !== ks) break
        }
        Ms && Ms.length > 0 ? us.sphericalPolynomial = cs.c.ConvertCubeMapToSphericalPolynomial({
          size: Cs[4],
          right: Ms[0],
          left: Ms[1],
          up: Ms[2],
          down: Ms[3],
          front: Ms[4],
          back: Ms[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : us.sphericalPolynomial = void 0
      }
    }
    qs.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);