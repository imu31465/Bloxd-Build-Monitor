export const id = 361;
export const ids = [360, 361];
export const modules = {
  55168: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      _DDSTextureLoader: () => zp
    });
    var Zp = gp(42304),
      Tp = gp(55146);
    class zp {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(pp, op, gp, zp) {
        const Op = op.kU();
        let Dp, ap = !1,
          Bp = 1e3;
        if (Array.isArray(pp))
          for (let Zp = 0; Zp < pp.length; Zp++) {
            const gp = pp[Zp];
            Dp = Tp.DDSTools.GetDDSInfo(gp), op.width = Dp.width, op.height = Dp.height, ap = (Dp.isRGB || Dp.isLuminance || Dp.mipmapCount > 1) && op.generateMipMaps, Op._unpackFlipY(Dp.isCompressed), Tp.DDSTools.UploadDDSLevels(Op, op, gp, Dp, ap, 6, -1, Zp), Dp.isFourCC || 1 !== Dp.mipmapCount ? Bp = Dp.mipmapCount - 1 : Op.generateMipMapsForCubemap(op)
          } else {
            const zp = pp;
            Dp = Tp.DDSTools.GetDDSInfo(zp), op.width = Dp.width, op.height = Dp.height, gp && (Dp.sphericalPolynomial = new Zp.f), ap = (Dp.isRGB || Dp.isLuminance || Dp.mipmapCount > 1) && op.generateMipMaps, Op._unpackFlipY(Dp.isCompressed), Tp.DDSTools.UploadDDSLevels(Op, op, zp, Dp, ap, 6), Dp.isFourCC || 1 !== Dp.mipmapCount ? Bp = Dp.mipmapCount - 1 : Op.generateMipMapsForCubemap(op, !1)
          }
        Op._setCubeMapTextureParams(op, ap, Bp), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), zp && zp({
          isDDS: !0,
          width: op.width,
          info: Dp,
          data: pp,
          texture: op
        })
      }
      loadData(pp, op, gp) {
        const Zp = Tp.DDSTools.GetDDSInfo(pp),
          zp = (Zp.isRGB || Zp.isLuminance || Zp.mipmapCount > 1) && op.generateMipMaps && Math.max(Zp.width, Zp.height) >> Zp.mipmapCount - 1 === 1;
        gp(Zp.width, Zp.height, zp, Zp.isFourCC, (() => {
          Tp.DDSTools.UploadDDSLevels(op.kU(), op, pp, Zp, zp, 1)
        }))
      }
    }
  },
  55154: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp
    });
    var Zp = gp(42311),
      Tp = gp(42337),
      zp = gp(42304),
      Op = gp(42319),
      Dp = gp(42390);
    class ap {
      constructor(pp, op, gp, Zp) {
        this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
      }
    }
    class Bp {
      static _NearestPow2Floor(pp) {
        return pp <= 1 ? 1 : 1 << Math.floor(Math.log2(pp))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(pp) {
        if (!pp.isCube) return null;
        pp.rK()?.kU().flushFramebuffer();
        const op = pp.getSize().width,
          gp = pp._sphericalPolynomialTargetSize,
          Zp = gp > 0 ? this._NearestPow2Floor(gp) : 0,
          Tp = !pp.noMipmap && !0 === pp._texture?.generateMipMaps,
          zp = Zp > 0 && Zp < op && Tp,
          Op = zp ? Math.max(0, Math.round(Math.log2(op / Zp))) : 0,
          Dp = zp ? Math.max(1, Math.floor(op / Math.pow(2, Op))) : op,
          ap = pp.readPixels(0, Op, void 0, !1),
          Bp = pp.readPixels(1, Op, void 0, !1);
        let Ip, lp;
        pp.isRenderTarget ? (Ip = pp.readPixels(3, Op, void 0, !1), lp = pp.readPixels(2, Op, void 0, !1)) : (Ip = pp.readPixels(2, Op, void 0, !1), lp = pp.readPixels(3, Op, void 0, !1));
        const bp = pp.readPixels(4, Op, void 0, !1),
          jp = pp.readPixels(5, Op, void 0, !1),
          qp = pp.gammaSpace,
          Cp = Zp > 0 && Zp < op && !zp;
        return new Promise((pp => {
          Promise.all([Bp, ap, Ip, lp, bp, jp]).then((gp => {
            let [Tp, zp, Op, ap, Bp, Ip] = gp, lp = Dp;
            if (Cp) {
              const pp = 4;
              Tp = this._DownsampleFace(Tp, op, Zp, pp), zp = this._DownsampleFace(zp, op, Zp, pp), Op = this._DownsampleFace(Op, op, Zp, pp), ap = this._DownsampleFace(ap, op, Zp, pp), Bp = this._DownsampleFace(Bp, op, Zp, pp), Ip = this._DownsampleFace(Ip, op, Zp, pp), lp = Zp
            }
            const bp = {
              size: lp,
              right: zp,
              left: Tp,
              up: Op,
              down: ap,
              front: Bp,
              back: Ip,
              format: 5,
              type: Tp instanceof Float32Array ? 1 : 0,
              gammaSpace: qp
            };
            pp(this.ConvertCubeMapToSphericalPolynomial(bp))
          }))
        }))
      }
      static _AreaElement(pp, op) {
        return Math.atan2(pp * op, Math.sqrt(pp * pp + op * op + 1))
      }
      static _DownsampleFace(pp, op, gp, Zp) {
        const Tp = pp instanceof Float32Array ? pp : Float32Array.from(pp),
          zp = gp * gp * Zp,
          Op = new Float32Array(zp),
          Dp = op / gp,
          ap = 1 / (Dp * Dp);
        for (let Ip = 0; Ip < gp; Ip++) {
          const pp = Math.floor(Ip * Dp),
            zp = Math.floor((Ip + 1) * Dp);
          for (let Bp = 0; Bp < gp; Bp++) {
            const lp = Math.floor(Bp * Dp),
              bp = Math.floor((Bp + 1) * Dp),
              jp = (Ip * gp + Bp) * Zp;
            for (let gp = 0; gp < Zp; gp++) {
              let Dp = 0;
              for (let Op = pp; Op < zp; Op++)
                for (let pp = lp; pp < bp; pp++) Dp += Tp[(Op * op + pp) * Zp + gp];
              Op[jp + gp] = Dp * ap
            }
          }
        }
        if (pp instanceof Float32Array) return Op;
        const Bp = new(0, pp.constructor)(zp);
        for (let Ip = 0; Ip < zp; Ip++) Bp[Ip] = Op[Ip] + .5 | 0;
        return Bp
      }
      static ConvertCubeMapToSphericalPolynomial(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gp = op > 0 ? this._NearestPow2Floor(op) : 0;
        if (gp > 0 && pp.size > gp) {
          const op = 5 === pp.format ? 4 : 3,
            Zp = ["right", "left", "up", "down", "front", "back"],
            Tp = {};
          for (const zp of Zp) Tp[zp] = this._DownsampleFace(pp[zp], pp.size, gp, op);
          pp = {
            ...pp,
            ...Tp,
            size: gp
          }
        }
        const Zp = new zp.e;
        let ap = 0;
        const Bp = 2 / pp.size,
          Ip = Bp,
          lp = .5 * Bp,
          bp = lp - 1;
        for (let zp = 0; zp < 6; zp++) {
          const op = this._FileFaces[zp],
            gp = pp[op.name];
          let jp = bp;
          const qp = 5 === pp.format ? 4 : 3;
          for (let zp = 0; zp < pp.size; zp++) {
            let Cp = bp;
            for (let Ip = 0; Ip < pp.size; Ip++) {
              const bp = op.worldAxisForFileX.scale(Cp).add(op.worldAxisForFileY.scale(jp)).add(op.worldAxisForNormal);
              bp.normalize();
              const ip = this._AreaElement(Cp - lp, jp - lp) - this._AreaElement(Cp - lp, jp + lp) - this._AreaElement(Cp + lp, jp - lp) + this._AreaElement(Cp + lp, jp + lp);
              let Up = gp[zp * pp.size * qp + Ip * qp + 0],
                rp = gp[zp * pp.size * qp + Ip * qp + 1],
                dp = gp[zp * pp.size * qp + Ip * qp + 2];
              isNaN(Up) && (Up = 0), isNaN(rp) && (rp = 0), isNaN(dp) && (dp = 0), 0 === pp.type && (Up /= 255, rp /= 255, dp /= 255), pp.gammaSpace && (Up = Math.pow((0, Tp.d)(Up), Op.h), rp = Math.pow((0, Tp.d)(rp), Op.h), dp = Math.pow((0, Tp.d)(dp), Op.h));
              const Vp = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const pp = Math.max(Up, rp, dp);
                if (pp > Vp) {
                  const op = Vp / pp;
                  Up *= op, rp *= op, dp *= op
                }
              } else Up = (0, Tp.d)(Up, 0, Vp), rp = (0, Tp.d)(rp, 0, Vp), dp = (0, Tp.d)(dp, 0, Vp);
              const vp = new Dp.b(Up, rp, dp);
              Zp.addLight(bp, vp, ip), ap += ip, Cp += Bp
            }
            jp += Ip
          }
        }
        const jp = 6 * (4 * Math.PI) / 6 / ap;
        return Zp.scaleInPlace(jp), Zp.convertIncidentRadianceToIrradiance(), Zp.convertIrradianceToLambertianRadiance(), zp.f.FromHarmonics(Zp)
      }
    }
    Bp._FileFaces = [new ap("right", new Zp.r(1, 0, 0), new Zp.r(0, 0, -1), new Zp.r(0, -1, 0)), new ap("left", new Zp.r(-1, 0, 0), new Zp.r(0, 0, 1), new Zp.r(0, -1, 0)), new ap("up", new Zp.r(0, 1, 0), new Zp.r(1, 0, 0), new Zp.r(0, 0, 1)), new ap("down", new Zp.r(0, -1, 0), new Zp.r(1, 0, 0), new Zp.r(0, 0, -1)), new ap("front", new Zp.r(0, 0, 1), new Zp.r(1, 0, 0), new Zp.r(0, -1, 0)), new ap("back", new Zp.r(0, 0, -1), new Zp.r(-1, 0, 0), new Zp.r(0, -1, 0))], Bp.MAX_HDRI_VALUE = 4096, Bp.PRESERVE_CLAMPED_COLORS = !1
  },
  55146: (pp, op, gp) => {
    gp.d(op, {
      DDSTools: () => qp
    });
    var Zp = gp(42337),
      Tp = gp(42162),
      zp = gp(55154),
      Op = gp(42419);
    const Dp = 131072,
      ap = 131072;

    function Bp(pp) {
      return pp.charCodeAt(0) + (pp.charCodeAt(1) << 8) + (pp.charCodeAt(2) << 16) + (pp.charCodeAt(3) << 24)
    }
    const Ip = Bp("DXT1"),
      lp = Bp("DXT3"),
      bp = Bp("DXT5"),
      jp = Bp("DX10");
    class qp {
      static GetDDSInfo(pp) {
        const op = new Int32Array(pp.buffer, pp.byteOffset, 31),
          gp = new Int32Array(pp.buffer, pp.byteOffset, 35);
        let Zp = 1;
        op[2] & Dp && (Zp = Math.max(1, op[7]));
        const Tp = op[21],
          zp = Tp === jp ? gp[32] : 0;
        let Op = 0;
        switch (Tp) {
          case 113:
            Op = 2;
            break;
          case 116:
            Op = 1;
            break;
          case jp:
            if (10 === zp) {
              Op = 2;
              break
            }
            if (2 === zp) {
              Op = 1;
              break
            }
        }
        return {
          width: op[4],
          height: op[3],
          mipmapCount: Zp,
          isFourCC: 4 === (4 & op[20]),
          isRGB: 64 === (64 & op[20]),
          isLuminance: (op[20] & ap) === ap,
          isCube: 512 === (512 & op[28]),
          isCompressed: Tp === Ip || Tp === lp || Tp === bp,
          dxgiFormat: zp,
          textureType: Op
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
        const Dp = new Float32Array(Zp),
          ap = new Uint16Array(Tp, gp);
        let Bp = 0;
        for (let Ip = 0; Ip < op; Ip++)
          for (let op = 0; op < pp; op++) {
            const gp = 4 * (op + Ip * pp);
            Dp[Bp] = (0, Op.e)(ap[gp]), Dp[Bp + 1] = (0, Op.e)(ap[gp + 1]), Dp[Bp + 2] = (0, Op.e)(ap[gp + 2]), qp.StoreLODInAlphaChannel ? Dp[Bp + 3] = zp : Dp[Bp + 3] = (0, Op.e)(ap[gp + 3]), Bp += 4
          }
        return Dp
      }
      static _GetHalfFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
        if (qp.StoreLODInAlphaChannel) {
          const Dp = new Uint16Array(Zp),
            ap = new Uint16Array(Tp, gp);
          let Bp = 0;
          for (let gp = 0; gp < op; gp++)
            for (let op = 0; op < pp; op++) {
              const Zp = 4 * (op + gp * pp);
              Dp[Bp] = ap[Zp], Dp[Bp + 1] = ap[Zp + 1], Dp[Bp + 2] = ap[Zp + 2], Dp[Bp + 3] = (0, Op.m)(zp), Bp += 4
            }
          return Dp
        }
        return new Uint16Array(Tp, gp, Zp)
      }
      static _GetFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
        if (qp.StoreLODInAlphaChannel) {
          const Op = new Float32Array(Zp),
            Dp = new Float32Array(Tp, gp);
          let ap = 0;
          for (let gp = 0; gp < op; gp++)
            for (let op = 0; op < pp; op++) {
              const Zp = 4 * (op + gp * pp);
              Op[ap] = Dp[Zp], Op[ap + 1] = Dp[Zp + 1], Op[ap + 2] = Dp[Zp + 2], Op[ap + 3] = zp, ap += 4
            }
          return Op
        }
        return new Float32Array(Tp, gp, Zp)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
        const Dp = new Uint16Array(Zp),
          ap = new Float32Array(Tp, gp);
        let Bp = 0;
        for (let Ip = 0; Ip < op; Ip++)
          for (let op = 0; op < pp; op++) Dp[Bp] = (0, Op.m)(ap[Bp]), Dp[Bp + 1] = (0, Op.m)(ap[Bp + 1]), Dp[Bp + 2] = (0, Op.m)(ap[Bp + 2]), qp.StoreLODInAlphaChannel ? Dp[Bp + 3] = (0, Op.m)(zp) : Dp[Bp + 3] = (0, Op.m)(ap[Bp + 3]), Bp += 4;
        return Dp
      }
      static _GetFloatAsUIntRGBAArrayBuffer(pp, op, gp, Tp, zp, Op) {
        const Dp = new Uint8Array(Tp),
          ap = new Float32Array(zp, gp);
        let Bp = 0;
        for (let Ip = 0; Ip < op; Ip++)
          for (let op = 0; op < pp; op++) {
            const gp = 4 * (op + Ip * pp);
            Dp[Bp] = 255 * (0, Zp.d)(ap[gp]), Dp[Bp + 1] = 255 * (0, Zp.d)(ap[gp + 1]), Dp[Bp + 2] = 255 * (0, Zp.d)(ap[gp + 2]), qp.StoreLODInAlphaChannel ? Dp[Bp + 3] = Op : Dp[Bp + 3] = 255 * (0, Zp.d)(ap[gp + 3]), Bp += 4
          }
        return Dp
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(pp, op, gp, Tp, zp, Dp) {
        const ap = new Uint8Array(Tp),
          Bp = new Uint16Array(zp, gp);
        let Ip = 0;
        for (let lp = 0; lp < op; lp++)
          for (let op = 0; op < pp; op++) {
            const gp = 4 * (op + lp * pp);
            ap[Ip] = 255 * (0, Zp.d)((0, Op.e)(Bp[gp])), ap[Ip + 1] = 255 * (0, Zp.d)((0, Op.e)(Bp[gp + 1])), ap[Ip + 2] = 255 * (0, Zp.d)((0, Op.e)(Bp[gp + 2])), qp.StoreLODInAlphaChannel ? ap[Ip + 3] = Dp : ap[Ip + 3] = 255 * (0, Zp.d)((0, Op.e)(Bp[gp + 3])), Ip += 4
          }
        return ap
      }
      static _GetRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
        const Bp = new Uint8Array(Zp),
          Ip = new Uint8Array(Tp, gp);
        let lp = 0;
        for (let bp = 0; bp < op; bp++)
          for (let op = 0; op < pp; op++) {
            const gp = 4 * (op + bp * pp);
            Bp[lp] = Ip[gp + zp], Bp[lp + 1] = Ip[gp + Op], Bp[lp + 2] = Ip[gp + Dp], Bp[lp + 3] = Ip[gp + ap], lp += 4
          }
        return Bp
      }
      static _ExtractLongWordOrder(pp) {
        return 0 === pp || 255 === pp || -16777216 === pp ? 0 : 1 + qp._ExtractLongWordOrder(pp >> 8)
      }
      static _GetRGBArrayBuffer(pp, op, gp, Zp, Tp, zp, Op, Dp) {
        const ap = new Uint8Array(Zp),
          Bp = new Uint8Array(Tp, gp);
        let Ip = 0;
        for (let lp = 0; lp < op; lp++)
          for (let op = 0; op < pp; op++) {
            const gp = 3 * (op + lp * pp);
            ap[Ip] = Bp[gp + zp], ap[Ip + 1] = Bp[gp + Op], ap[Ip + 2] = Bp[gp + Dp], Ip += 3
          }
        return ap
      }
      static _GetLuminanceArrayBuffer(pp, op, gp, Zp, Tp) {
        const zp = new Uint8Array(Zp),
          Op = new Uint8Array(Tp, gp);
        let Dp = 0;
        for (let ap = 0; ap < op; ap++)
          for (let op = 0; op < pp; op++) {
            const gp = op + ap * pp;
            zp[Dp] = Op[gp], Dp++
          }
        return zp
      }
      static UploadDDSLevels(pp, op, gp, Zp, Op, ap) {
        let Bp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          Cp = arguments.length > 7 ? arguments[7] : void 0,
          ip = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Up = null;
        Zp.sphericalPolynomial && (Up = []);
        const rp = !!pp.getCaps().s3tc;
        op.generateMipMaps = Op;
        const dp = new Int32Array(gp.buffer, gp.byteOffset, 31);
        let Vp, vp, Sp, Rp, Fp, Ap, yp, sp = 0,
          Jp = 0,
          Lp = 1;
        if (542327876 !== dp[0]) return void Tp.c.Error("Invalid magic number in DDS header");
        if (!Zp.isFourCC && !Zp.isRGB && !Zp.isLuminance) return void Tp.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Zp.isCompressed && !rp) return void Tp.c.Error("Compressed textures are not supported on this platform.");
        let kp = dp[22];
        Rp = dp[1] + 4;
        let Mp = !1;
        if (Zp.isFourCC) switch (Vp = dp[21], Vp) {
          case Ip:
            Lp = 8, Jp = 33777;
            break;
          case lp:
            Lp = 16, Jp = 33778;
            break;
          case bp:
            Lp = 16, Jp = 33779;
            break;
          case 113:
            Mp = !0, kp = 64;
            break;
          case 116:
            Mp = !0, kp = 128;
            break;
          case jp: {
            Rp += 20;
            let pp = !1;
            switch (Zp.dxgiFormat) {
              case 10:
                Mp = !0, kp = 64, pp = !0;
                break;
              case 2:
                Mp = !0, kp = 128, pp = !0;
                break;
              case 88:
                Zp.isRGB = !0, Zp.isFourCC = !1, kp = 32, pp = !0
            }
            if (pp) break
          }
          default:
            return void Tp.c.Error(["Unsupported FourCC code:", (np = Vp, String.fromCharCode(255 & np, np >> 8 & 255, np >> 16 & 255, np >> 24 & 255))])
        }
        var np;
        const Xp = qp._ExtractLongWordOrder(dp[23]),
          mp = qp._ExtractLongWordOrder(dp[24]),
          Wp = qp._ExtractLongWordOrder(dp[25]),
          cp = qp._ExtractLongWordOrder(dp[26]);
        Mp && (Jp = pp._getRGBABufferInternalSizedFormat(Zp.textureType)), Ap = 1, dp[2] & Dp && !1 !== Op && (Ap = Math.max(1, dp[7]));
        const Gp = Cp || 0,
          wp = pp.getCaps();
        for (let Tp = Gp; Tp < ap; Tp++) {
          for (vp = dp[4], Sp = dp[3], yp = 0; yp < Ap; ++yp) {
            if (-1 === Bp || Bp === yp) {
              const zp = -1 === Bp ? yp : 0;
              if (!Zp.isCompressed && Zp.isFourCC) {
                op.format = 5, sp = vp * Sp * 4;
                let Zp = null;
                if (pp._badOS || pp._badDesktopOS || !wp.textureHalfFloat && !wp.textureFloat) 128 === kp ? (Zp = qp._GetFloatAsUIntRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp), Up && 0 == zp && Up.push(qp._GetFloatRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp))) : 64 === kp && (Zp = qp._GetHalfFloatAsUIntRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp), Up && 0 == zp && Up.push(qp._GetHalfFloatAsFloatRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp))), op.type = 0;
                else {
                  const pp = wp.textureFloat && (ip && wp.textureFloatLinearFiltering || !ip),
                    Tp = wp.textureHalfFloat && (ip && wp.textureHalfFloatLinearFiltering || !ip),
                    Op = (128 === kp || 64 === kp && !Tp) && pp ? 1 : (64 === kp || 128 === kp && !pp) && Tp ? 2 : 0;
                  let Dp, ap = null;
                  if (128 === kp) switch (Op) {
                    case 1:
                      Dp = qp._GetFloatRGBAArrayBuffer, ap = null;
                      break;
                    case 2:
                      Dp = qp._GetFloatAsHalfFloatRGBAArrayBuffer, ap = qp._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Dp = qp._GetFloatAsUIntRGBAArrayBuffer, ap = qp._GetFloatRGBAArrayBuffer
                  } else switch (Op) {
                    case 1:
                      Dp = qp._GetHalfFloatAsFloatRGBAArrayBuffer, ap = null;
                      break;
                    case 2:
                      Dp = qp._GetHalfFloatRGBAArrayBuffer, ap = qp._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Dp = qp._GetHalfFloatAsUIntRGBAArrayBuffer, ap = qp._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  op.type = Op, Zp = Dp(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp), Up && 0 == zp && Up.push(ap ? ap(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp) : Zp)
                }
                Zp && pp._uploadDataToTextureDirectly(op, Zp, Tp, zp)
              } else if (Zp.isRGB) op.type = 0, 24 === kp ? (op.format = 4, sp = vp * Sp * 3, Fp = qp._GetRGBArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, Xp, mp, Wp), pp._uploadDataToTextureDirectly(op, Fp, Tp, zp)) : (op.format = 5, sp = vp * Sp * 4, Fp = qp._GetRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, Xp, mp, Wp, cp), pp._uploadDataToTextureDirectly(op, Fp, Tp, zp));
              else if (Zp.isLuminance) {
                const Zp = pp._getUnpackAlignement(),
                  Op = vp;
                sp = Math.floor((vp + Zp - 1) / Zp) * Zp * (Sp - 1) + Op, Fp = qp._GetLuminanceArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer), op.format = 1, op.type = 0, pp._uploadDataToTextureDirectly(op, Fp, Tp, zp)
              } else sp = Math.max(4, vp) / 4 * Math.max(4, Sp) / 4 * Lp, Fp = new Uint8Array(gp.buffer, gp.byteOffset + Rp, sp), op.type = 0, pp._uploadCompressedDataToTextureDirectly(op, Jp, vp, Sp, Fp, Tp, zp)
            }
            Rp += kp ? vp * Sp * (kp / 8) : sp, vp *= .5, Sp *= .5, vp = Math.max(1, vp), Sp = Math.max(1, Sp)
          }
          if (void 0 !== Cp) break
        }
        Up && Up.length > 0 ? Zp.sphericalPolynomial = zp.b.ConvertCubeMapToSphericalPolynomial({
          size: dp[4],
          right: Up[0],
          left: Up[1],
          up: Up[2],
          down: Up[3],
          front: Up[4],
          back: Up[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Zp.sphericalPolynomial = void 0
      }
    }
    qp.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);