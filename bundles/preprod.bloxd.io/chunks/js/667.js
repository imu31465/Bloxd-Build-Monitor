export const id = 667;
export const ids = [666, 667];
export const modules = {
  57407: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      _DDSTextureLoader: () => Hb
    });
    var Yb = Qb(44178),
      Vb = Qb(57390);
    class Hb {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(bb, Lb, Qb, Hb) {
        const Sb = Lb.MG();
        let rb, fb = !1,
          mb = 1e3;
        if (Array.isArray(bb))
          for (let Yb = 0; Yb < bb.length; Yb++) {
            const Qb = bb[Yb];
            rb = Vb.DDSTools.GetDDSInfo(Qb), Lb.width = rb.width, Lb.height = rb.height, fb = (rb.isRGB || rb.isLuminance || rb.mipmapCount > 1) && Lb.generateMipMaps, Sb._unpackFlipY(rb.isCompressed), Vb.DDSTools.UploadDDSLevels(Sb, Lb, Qb, rb, fb, 6, -1, Yb), rb.isFourCC || 1 !== rb.mipmapCount ? mb = rb.mipmapCount - 1 : Sb.generateMipMapsForCubemap(Lb)
          } else {
            const Hb = bb;
            rb = Vb.DDSTools.GetDDSInfo(Hb), Lb.width = rb.width, Lb.height = rb.height, Qb && (rb.sphericalPolynomial = new Yb.h), fb = (rb.isRGB || rb.isLuminance || rb.mipmapCount > 1) && Lb.generateMipMaps, Sb._unpackFlipY(rb.isCompressed), Vb.DDSTools.UploadDDSLevels(Sb, Lb, Hb, rb, fb, 6), rb.isFourCC || 1 !== rb.mipmapCount ? mb = rb.mipmapCount - 1 : Sb.generateMipMapsForCubemap(Lb, !1)
          }
        Sb._setCubeMapTextureParams(Lb, fb, mb), Lb.isReady = !0, Lb.onLoadedObservable.notifyObservers(Lb), Lb.onLoadedObservable.clear(), Hb && Hb({
          isDDS: !0,
          width: Lb.width,
          info: rb,
          data: bb,
          texture: Lb
        })
      }
      loadData(bb, Lb, Qb) {
        const Yb = Vb.DDSTools.GetDDSInfo(bb),
          Hb = (Yb.isRGB || Yb.isLuminance || Yb.mipmapCount > 1) && Lb.generateMipMaps && Math.max(Yb.width, Yb.height) >> Yb.mipmapCount - 1 === 1;
        Qb(Yb.width, Yb.height, Hb, Yb.isFourCC, (() => {
          Vb.DDSTools.UploadDDSLevels(Lb.MG(), Lb, bb, Yb, Hb, 1)
        }))
      }
    }
  },
  57397: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(44178),
      Sb = Qb(40630),
      rb = Qb(40749);
    class fb {
      constructor(bb, Lb, Qb, Yb) {
        this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
      }
    }
    class mb {
      static _NearestPow2Floor(bb) {
        return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(bb) {
        if (!bb.isCube) return null;
        bb.N_()?.MG().flushFramebuffer();
        const Lb = bb.getSize().width,
          Qb = bb._sphericalPolynomialTargetSize,
          Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
          Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
          Hb = Yb > 0 && Yb < Lb && Vb,
          Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
          rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
          fb = bb.readPixels(0, Sb, void 0, !1),
          mb = bb.readPixels(1, Sb, void 0, !1);
        let Ab, Fb;
        bb.isRenderTarget ? (Ab = bb.readPixels(3, Sb, void 0, !1), Fb = bb.readPixels(2, Sb, void 0, !1)) : (Ab = bb.readPixels(2, Sb, void 0, !1), Fb = bb.readPixels(3, Sb, void 0, !1));
        const wb = bb.readPixels(4, Sb, void 0, !1),
          Xb = bb.readPixels(5, Sb, void 0, !1),
          Gb = bb.gammaSpace,
          Tb = Yb > 0 && Yb < Lb && !Hb;
        return new Promise((bb => {
          Promise.all([mb, fb, Ab, Fb, wb, Xb]).then((Qb => {
            let [Vb, Hb, Sb, fb, mb, Ab] = Qb, Fb = rb;
            if (Tb) {
              const bb = 4;
              Vb = this._DownsampleFace(Vb, Lb, Yb, bb), Hb = this._DownsampleFace(Hb, Lb, Yb, bb), Sb = this._DownsampleFace(Sb, Lb, Yb, bb), fb = this._DownsampleFace(fb, Lb, Yb, bb), mb = this._DownsampleFace(mb, Lb, Yb, bb), Ab = this._DownsampleFace(Ab, Lb, Yb, bb), Fb = Yb
            }
            const wb = {
              size: Fb,
              right: Hb,
              left: Vb,
              up: Sb,
              down: fb,
              front: mb,
              back: Ab,
              format: 5,
              type: Vb instanceof Float32Array ? 1 : 0,
              gammaSpace: Gb
            };
            bb(this.ConvertCubeMapToSphericalPolynomial(wb))
          }))
        }))
      }
      static _AreaElement(bb, Lb) {
        return Math.atan2(bb * Lb, Math.sqrt(bb * bb + Lb * Lb + 1))
      }
      static _DownsampleFace(bb, Lb, Qb, Yb) {
        const Vb = bb instanceof Float32Array ? bb : Float32Array.from(bb),
          Hb = Qb * Qb * Yb,
          Sb = new Float32Array(Hb),
          rb = Lb / Qb,
          fb = 1 / (rb * rb);
        for (let Ab = 0; Ab < Qb; Ab++) {
          const bb = Math.floor(Ab * rb),
            Hb = Math.floor((Ab + 1) * rb);
          for (let mb = 0; mb < Qb; mb++) {
            const Fb = Math.floor(mb * rb),
              wb = Math.floor((mb + 1) * rb),
              Xb = (Ab * Qb + mb) * Yb;
            for (let Qb = 0; Qb < Yb; Qb++) {
              let rb = 0;
              for (let Sb = bb; Sb < Hb; Sb++)
                for (let bb = Fb; bb < wb; bb++) rb += Vb[(Sb * Lb + bb) * Yb + Qb];
              Sb[Xb + Qb] = rb * fb
            }
          }
        }
        if (bb instanceof Float32Array) return Sb;
        const mb = new(0, bb.constructor)(Hb);
        for (let Ab = 0; Ab < Hb; Ab++) mb[Ab] = Sb[Ab] + .5 | 0;
        return mb
      }
      static ConvertCubeMapToSphericalPolynomial(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = Lb > 0 ? this._NearestPow2Floor(Lb) : 0;
        if (Qb > 0 && bb.size > Qb) {
          const Lb = 5 === bb.format ? 4 : 3,
            Yb = ["right", "left", "up", "down", "front", "back"],
            Vb = {};
          for (const Hb of Yb) Vb[Hb] = this._DownsampleFace(bb[Hb], bb.size, Qb, Lb);
          bb = {
            ...bb,
            ...Vb,
            size: Qb
          }
        }
        const Yb = new Hb.e;
        let fb = 0;
        const mb = 2 / bb.size,
          Ab = mb,
          Fb = .5 * mb,
          wb = Fb - 1;
        for (let Hb = 0; Hb < 6; Hb++) {
          const Lb = this._FileFaces[Hb],
            Qb = bb[Lb.name];
          let Xb = wb;
          const Gb = 5 === bb.format ? 4 : 3;
          for (let Hb = 0; Hb < bb.size; Hb++) {
            let Tb = wb;
            for (let Ab = 0; Ab < bb.size; Ab++) {
              const wb = Lb.worldAxisForFileX.scale(Tb).add(Lb.worldAxisForFileY.scale(Xb)).add(Lb.worldAxisForNormal);
              wb.normalize();
              const kb = this._AreaElement(Tb - Fb, Xb - Fb) - this._AreaElement(Tb - Fb, Xb + Fb) - this._AreaElement(Tb + Fb, Xb - Fb) + this._AreaElement(Tb + Fb, Xb + Fb);
              let ib = Qb[Hb * bb.size * Gb + Ab * Gb + 0],
                ab = Qb[Hb * bb.size * Gb + Ab * Gb + 1],
                lb = Qb[Hb * bb.size * Gb + Ab * Gb + 2];
              isNaN(ib) && (ib = 0), isNaN(ab) && (ab = 0), isNaN(lb) && (lb = 0), 0 === bb.type && (ib /= 255, ab /= 255, lb /= 255), bb.gammaSpace && (ib = Math.pow((0, Vb.Clamp)(ib), Sb.i), ab = Math.pow((0, Vb.Clamp)(ab), Sb.i), lb = Math.pow((0, Vb.Clamp)(lb), Sb.i));
              const Nb = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const bb = Math.max(ib, ab, lb);
                if (bb > Nb) {
                  const Lb = Nb / bb;
                  ib *= Lb, ab *= Lb, lb *= Lb
                }
              } else ib = (0, Vb.Clamp)(ib, 0, Nb), ab = (0, Vb.Clamp)(ab, 0, Nb), lb = (0, Vb.Clamp)(lb, 0, Nb);
              const sb = new rb.c(ib, ab, lb);
              Yb.addLight(wb, sb, kb), fb += kb, Tb += mb
            }
            Xb += Ab
          }
        }
        const Xb = 6 * (4 * Math.PI) / 6 / fb;
        return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
      }
    }
    mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, -1)), new fb("front", new Yb.l(0, 0, 1), new Yb.l(1, 0, 0), new Yb.l(0, -1, 0)), new fb("back", new Yb.l(0, 0, -1), new Yb.l(-1, 0, 0), new Yb.l(0, -1, 0))], mb.MAX_HDRI_VALUE = 4096, mb.PRESERVE_CLAMPED_COLORS = !1
  },
  57390: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      DDSTools: () => Gb
    });
    var Yb = Qb(40659),
      Vb = Qb(42366),
      Hb = Qb(57397),
      Sb = Qb(44260);
    const rb = 131072,
      fb = 131072;

    function mb(bb) {
      return bb.charCodeAt(0) + (bb.charCodeAt(1) << 8) + (bb.charCodeAt(2) << 16) + (bb.charCodeAt(3) << 24)
    }
    const Ab = mb("DXT1"),
      Fb = mb("DXT3"),
      wb = mb("DXT5"),
      Xb = mb("DX10");
    class Gb {
      static GetDDSInfo(bb) {
        const Lb = new Int32Array(bb.buffer, bb.byteOffset, 31),
          Qb = new Int32Array(bb.buffer, bb.byteOffset, 35);
        let Yb = 1;
        Lb[2] & rb && (Yb = Math.max(1, Lb[7]));
        const Vb = Lb[21],
          Hb = Vb === Xb ? Qb[32] : 0;
        let Sb = 0;
        switch (Vb) {
          case 113:
            Sb = 2;
            break;
          case 116:
            Sb = 1;
            break;
          case Xb:
            if (10 === Hb) {
              Sb = 2;
              break
            }
            if (2 === Hb) {
              Sb = 1;
              break
            }
        }
        return {
          width: Lb[4],
          height: Lb[3],
          mipmapCount: Yb,
          isFourCC: 4 === (4 & Lb[20]),
          isRGB: 64 === (64 & Lb[20]),
          isLuminance: (Lb[20] & fb) === fb,
          isCube: 512 === (512 & Lb[28]),
          isCompressed: Vb === Ab || Vb === Fb || Vb === wb,
          dxgiFormat: Hb,
          textureType: Sb
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        const rb = new Float32Array(Yb),
          fb = new Uint16Array(Vb, Qb);
        let mb = 0;
        for (let Ab = 0; Ab < Lb; Ab++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = 4 * (Lb + Ab * bb);
            rb[mb] = (0, Sb.c)(fb[Qb]), rb[mb + 1] = (0, Sb.c)(fb[Qb + 1]), rb[mb + 2] = (0, Sb.c)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Hb : rb[mb + 3] = (0, Sb.c)(fb[Qb + 3]), mb += 4
          }
        return rb
      }
      static _GetHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        if (Gb.StoreLODInAlphaChannel) {
          const rb = new Uint16Array(Yb),
            fb = new Uint16Array(Vb, Qb);
          let mb = 0;
          for (let Qb = 0; Qb < Lb; Qb++)
            for (let Lb = 0; Lb < bb; Lb++) {
              const Yb = 4 * (Lb + Qb * bb);
              rb[mb] = fb[Yb], rb[mb + 1] = fb[Yb + 1], rb[mb + 2] = fb[Yb + 2], rb[mb + 3] = (0, Sb.j)(Hb), mb += 4
            }
          return rb
        }
        return new Uint16Array(Vb, Qb, Yb)
      }
      static _GetFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        if (Gb.StoreLODInAlphaChannel) {
          const Sb = new Float32Array(Yb),
            rb = new Float32Array(Vb, Qb);
          let fb = 0;
          for (let Qb = 0; Qb < Lb; Qb++)
            for (let Lb = 0; Lb < bb; Lb++) {
              const Yb = 4 * (Lb + Qb * bb);
              Sb[fb] = rb[Yb], Sb[fb + 1] = rb[Yb + 1], Sb[fb + 2] = rb[Yb + 2], Sb[fb + 3] = Hb, fb += 4
            }
          return Sb
        }
        return new Float32Array(Vb, Qb, Yb)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb) {
        const rb = new Uint16Array(Yb),
          fb = new Float32Array(Vb, Qb);
        let mb = 0;
        for (let Ab = 0; Ab < Lb; Ab++)
          for (let Lb = 0; Lb < bb; Lb++) rb[mb] = (0, Sb.j)(fb[mb]), rb[mb + 1] = (0, Sb.j)(fb[mb + 1]), rb[mb + 2] = (0, Sb.j)(fb[mb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = (0, Sb.j)(Hb) : rb[mb + 3] = (0, Sb.j)(fb[mb + 3]), mb += 4;
        return rb
      }
      static _GetFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, Sb) {
        const rb = new Uint8Array(Vb),
          fb = new Float32Array(Hb, Qb);
        let mb = 0;
        for (let Ab = 0; Ab < Lb; Ab++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = 4 * (Lb + Ab * bb);
            rb[mb] = 255 * (0, Yb.Clamp)(fb[Qb]), rb[mb + 1] = 255 * (0, Yb.Clamp)(fb[Qb + 1]), rb[mb + 2] = 255 * (0, Yb.Clamp)(fb[Qb + 2]), Gb.StoreLODInAlphaChannel ? rb[mb + 3] = Sb : rb[mb + 3] = 255 * (0, Yb.Clamp)(fb[Qb + 3]), mb += 4
          }
        return rb
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(bb, Lb, Qb, Vb, Hb, rb) {
        const fb = new Uint8Array(Vb),
          mb = new Uint16Array(Hb, Qb);
        let Ab = 0;
        for (let Fb = 0; Fb < Lb; Fb++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = 4 * (Lb + Fb * bb);
            fb[Ab] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb])), fb[Ab + 1] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 1])), fb[Ab + 2] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 2])), Gb.StoreLODInAlphaChannel ? fb[Ab + 3] = rb : fb[Ab + 3] = 255 * (0, Yb.Clamp)((0, Sb.c)(mb[Qb + 3])), Ab += 4
          }
        return fb
      }
      static _GetRGBAArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        const mb = new Uint8Array(Yb),
          Ab = new Uint8Array(Vb, Qb);
        let Fb = 0;
        for (let wb = 0; wb < Lb; wb++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = 4 * (Lb + wb * bb);
            mb[Fb] = Ab[Qb + Hb], mb[Fb + 1] = Ab[Qb + Sb], mb[Fb + 2] = Ab[Qb + rb], mb[Fb + 3] = Ab[Qb + fb], Fb += 4
          }
        return mb
      }
      static _ExtractLongWordOrder(bb) {
        return 0 === bb || 255 === bb || -16777216 === bb ? 0 : 1 + Gb._ExtractLongWordOrder(bb >> 8)
      }
      static _GetRGBArrayBuffer(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = new Uint8Array(Yb),
          mb = new Uint8Array(Vb, Qb);
        let Ab = 0;
        for (let Fb = 0; Fb < Lb; Fb++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = 3 * (Lb + Fb * bb);
            fb[Ab] = mb[Qb + Hb], fb[Ab + 1] = mb[Qb + Sb], fb[Ab + 2] = mb[Qb + rb], Ab += 3
          }
        return fb
      }
      static _GetLuminanceArrayBuffer(bb, Lb, Qb, Yb, Vb) {
        const Hb = new Uint8Array(Yb),
          Sb = new Uint8Array(Vb, Qb);
        let rb = 0;
        for (let fb = 0; fb < Lb; fb++)
          for (let Lb = 0; Lb < bb; Lb++) {
            const Qb = Lb + fb * bb;
            Hb[rb] = Sb[Qb], rb++
          }
        return Hb
      }
      static UploadDDSLevels(bb, Lb, Qb, Yb, Sb, fb) {
        let mb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Tb = arguments.length > 7 ? arguments[7] : void 0,
          kb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ib = null;
        Yb.sphericalPolynomial && (ib = []);
        const ab = !!bb.getCaps().s3tc;
        Lb.generateMipMaps = Sb;
        const lb = new Int32Array(Qb.buffer, Qb.byteOffset, 31);
        let Nb, sb, xb, zb, Pb, gb, Jb, eb = 0,
          Kb = 0,
          pb = 1;
        if (542327876 !== lb[0]) return void Vb.d.Error("Invalid magic number in DDS header");
        if (!Yb.isFourCC && !Yb.isRGB && !Yb.isLuminance) return void Vb.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Yb.isCompressed && !ab) return void Vb.d.Error("Compressed textures are not supported on this platform.");
        let Mb = lb[22];
        zb = lb[1] + 4;
        let ob = !1;
        if (Yb.isFourCC) switch (Nb = lb[21], Nb) {
          case Ab:
            pb = 8, Kb = 33777;
            break;
          case Fb:
            pb = 16, Kb = 33778;
            break;
          case wb:
            pb = 16, Kb = 33779;
            break;
          case 113:
            ob = !0, Mb = 64;
            break;
          case 116:
            ob = !0, Mb = 128;
            break;
          case Xb: {
            zb += 20;
            let bb = !1;
            switch (Yb.dxgiFormat) {
              case 10:
                ob = !0, Mb = 64, bb = !0;
                break;
              case 2:
                ob = !0, Mb = 128, bb = !0;
                break;
              case 88:
                Yb.isRGB = !0, Yb.isFourCC = !1, Mb = 32, bb = !0
            }
            if (bb) break
          }
          default:
            return void Vb.d.Error(["Unsupported FourCC code:", (jb = Nb, String.fromCharCode(255 & jb, jb >> 8 & 255, jb >> 16 & 255, jb >> 24 & 255))])
        }
        var jb;
        const Ib = Gb._ExtractLongWordOrder(lb[23]),
          Eb = Gb._ExtractLongWordOrder(lb[24]),
          Ob = Gb._ExtractLongWordOrder(lb[25]),
          Bb = Gb._ExtractLongWordOrder(lb[26]);
        ob && (Kb = bb._getRGBABufferInternalSizedFormat(Yb.textureType)), gb = 1, lb[2] & rb && !1 !== Sb && (gb = Math.max(1, lb[7]));
        const hb = Tb || 0,
          tb = bb.getCaps();
        for (let Vb = hb; Vb < fb; Vb++) {
          for (sb = lb[4], xb = lb[3], Jb = 0; Jb < gb; ++Jb) {
            if (-1 === mb || mb === Jb) {
              const Hb = -1 === mb ? Jb : 0;
              if (!Yb.isCompressed && Yb.isFourCC) {
                Lb.format = 5, eb = sb * xb * 4;
                let Yb = null;
                if (bb._badOS || bb._badDesktopOS || !tb.textureHalfFloat && !tb.textureFloat) 128 === Mb ? (Yb = Gb._GetFloatAsUIntRGBAArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb), ib && 0 == Hb && ib.push(Gb._GetFloatRGBAArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb))) : 64 === Mb && (Yb = Gb._GetHalfFloatAsUIntRGBAArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb), ib && 0 == Hb && ib.push(Gb._GetHalfFloatAsFloatRGBAArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb))), Lb.type = 0;
                else {
                  const bb = tb.textureFloat && (kb && tb.textureFloatLinearFiltering || !kb),
                    Vb = tb.textureHalfFloat && (kb && tb.textureHalfFloatLinearFiltering || !kb),
                    Sb = (128 === Mb || 64 === Mb && !Vb) && bb ? 1 : (64 === Mb || 128 === Mb && !bb) && Vb ? 2 : 0;
                  let rb, fb = null;
                  if (128 === Mb) switch (Sb) {
                    case 1:
                      rb = Gb._GetFloatRGBAArrayBuffer, fb = null;
                      break;
                    case 2:
                      rb = Gb._GetFloatAsHalfFloatRGBAArrayBuffer, fb = Gb._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      rb = Gb._GetFloatAsUIntRGBAArrayBuffer, fb = Gb._GetFloatRGBAArrayBuffer
                  } else switch (Sb) {
                    case 1:
                      rb = Gb._GetHalfFloatAsFloatRGBAArrayBuffer, fb = null;
                      break;
                    case 2:
                      rb = Gb._GetHalfFloatRGBAArrayBuffer, fb = Gb._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      rb = Gb._GetHalfFloatAsUIntRGBAArrayBuffer, fb = Gb._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Lb.type = Sb, Yb = rb(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb), ib && 0 == Hb && ib.push(fb ? fb(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Hb) : Yb)
                }
                Yb && bb._uploadDataToTextureDirectly(Lb, Yb, Vb, Hb)
              } else if (Yb.isRGB) Lb.type = 0, 24 === Mb ? (Lb.format = 4, eb = sb * xb * 3, Pb = Gb._GetRGBArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Ib, Eb, Ob), bb._uploadDataToTextureDirectly(Lb, Pb, Vb, Hb)) : (Lb.format = 5, eb = sb * xb * 4, Pb = Gb._GetRGBAArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer, Ib, Eb, Ob, Bb), bb._uploadDataToTextureDirectly(Lb, Pb, Vb, Hb));
              else if (Yb.isLuminance) {
                const Yb = bb._getUnpackAlignement(),
                  Sb = sb;
                eb = Math.floor((sb + Yb - 1) / Yb) * Yb * (xb - 1) + Sb, Pb = Gb._GetLuminanceArrayBuffer(sb, xb, Qb.byteOffset + zb, eb, Qb.buffer), Lb.format = 1, Lb.type = 0, bb._uploadDataToTextureDirectly(Lb, Pb, Vb, Hb)
              } else eb = Math.max(4, sb) / 4 * Math.max(4, xb) / 4 * pb, Pb = new Uint8Array(Qb.buffer, Qb.byteOffset + zb, eb), Lb.type = 0, bb._uploadCompressedDataToTextureDirectly(Lb, Kb, sb, xb, Pb, Vb, Hb)
            }
            zb += Mb ? sb * xb * (Mb / 8) : eb, sb *= .5, xb *= .5, sb = Math.max(1, sb), xb = Math.max(1, xb)
          }
          if (void 0 !== Tb) break
        }
        ib && ib.length > 0 ? Yb.sphericalPolynomial = Hb.b.ConvertCubeMapToSphericalPolynomial({
          size: lb[4],
          right: ib[0],
          left: ib[1],
          up: ib[2],
          down: ib[3],
          front: ib[4],
          back: ib[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Yb.sphericalPolynomial = void 0
      }
    }
    Gb.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);