export const id = 667;
export const ids = [666, 667];
export const modules = {
  57202: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _DDSTextureLoader: () => Ux
    });
    var Zx = gx(44107),
      Px = gx(57185);
    class Ux {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(xx, px, gx, Ux) {
        const bx = px.uN();
        let Fx, fx = !1,
          zx = 1e3;
        if (Array.isArray(xx))
          for (let Zx = 0; Zx < xx.length; Zx++) {
            const gx = xx[Zx];
            Fx = Px.DDSTools.GetDDSInfo(gx), px.width = Fx.width, px.height = Fx.height, fx = (Fx.isRGB || Fx.isLuminance || Fx.mipmapCount > 1) && px.generateMipMaps, bx._unpackFlipY(Fx.isCompressed), Px.DDSTools.UploadDDSLevels(bx, px, gx, Fx, fx, 6, -1, Zx), Fx.isFourCC || 1 !== Fx.mipmapCount ? zx = Fx.mipmapCount - 1 : bx.generateMipMapsForCubemap(px)
          } else {
            const Ux = xx;
            Fx = Px.DDSTools.GetDDSInfo(Ux), px.width = Fx.width, px.height = Fx.height, gx && (Fx.sphericalPolynomial = new Zx.c), fx = (Fx.isRGB || Fx.isLuminance || Fx.mipmapCount > 1) && px.generateMipMaps, bx._unpackFlipY(Fx.isCompressed), Px.DDSTools.UploadDDSLevels(bx, px, Ux, Fx, fx, 6), Fx.isFourCC || 1 !== Fx.mipmapCount ? zx = Fx.mipmapCount - 1 : bx.generateMipMapsForCubemap(px, !1)
          }
        bx._setCubeMapTextureParams(px, fx, zx), px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), Ux && Ux({
          isDDS: !0,
          width: px.width,
          info: Fx,
          data: xx,
          texture: px
        })
      }
      loadData(xx, px, gx) {
        const Zx = Px.DDSTools.GetDDSInfo(xx),
          Ux = (Zx.isRGB || Zx.isLuminance || Zx.mipmapCount > 1) && px.generateMipMaps && Math.max(Zx.width, Zx.height) >> Zx.mipmapCount - 1 === 1;
        gx(Zx.width, Zx.height, Ux, Zx.isFourCC, (() => {
          Px.DDSTools.UploadDDSLevels(px.uN(), px, xx, Zx, Ux, 1)
        }))
      }
    }
  },
  57191: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(44107),
      bx = gx(40670),
      Fx = gx(40779);
    class fx {
      constructor(xx, px, gx, Zx) {
        this.name = xx, this.worldAxisForNormal = px, this.worldAxisForFileX = gx, this.worldAxisForFileY = Zx
      }
    }
    class zx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.pG()?.uN().flushFramebuffer();
        const px = xx.getSize().width,
          gx = xx._sphericalPolynomialTargetSize,
          Zx = gx > 0 ? this._NearestPow2Floor(gx) : 0,
          Px = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          Ux = Zx > 0 && Zx < px && Px,
          bx = Ux ? Math.max(0, Math.round(Math.log2(px / Zx))) : 0,
          Fx = Ux ? Math.max(1, Math.floor(px / Math.pow(2, bx))) : px,
          fx = xx.readPixels(0, bx, void 0, !1),
          zx = xx.readPixels(1, bx, void 0, !1);
        let kx, sx;
        xx.isRenderTarget ? (kx = xx.readPixels(3, bx, void 0, !1), sx = xx.readPixels(2, bx, void 0, !1)) : (kx = xx.readPixels(2, bx, void 0, !1), sx = xx.readPixels(3, bx, void 0, !1));
        const ax = xx.readPixels(4, bx, void 0, !1),
          wx = xx.readPixels(5, bx, void 0, !1),
          Nx = xx.gammaSpace,
          lx = Zx > 0 && Zx < px && !Ux;
        return new Promise((xx => {
          Promise.all([zx, fx, kx, sx, ax, wx]).then((gx => {
            let [Px, Ux, bx, fx, zx, kx] = gx, sx = Fx;
            if (lx) {
              const xx = 4;
              Px = this._DownsampleFace(Px, px, Zx, xx), Ux = this._DownsampleFace(Ux, px, Zx, xx), bx = this._DownsampleFace(bx, px, Zx, xx), fx = this._DownsampleFace(fx, px, Zx, xx), zx = this._DownsampleFace(zx, px, Zx, xx), kx = this._DownsampleFace(kx, px, Zx, xx), sx = Zx
            }
            const ax = {
              size: sx,
              right: Ux,
              left: Px,
              up: bx,
              down: fx,
              front: zx,
              back: kx,
              format: 5,
              type: Px instanceof Float32Array ? 1 : 0,
              gammaSpace: Nx
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(ax))
          }))
        }))
      }
      static _AreaElement(xx, px) {
        return Math.atan2(xx * px, Math.sqrt(xx * xx + px * px + 1))
      }
      static _DownsampleFace(xx, px, gx, Zx) {
        const Px = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          Ux = gx * gx * Zx,
          bx = new Float32Array(Ux),
          Fx = px / gx,
          fx = 1 / (Fx * Fx);
        for (let kx = 0; kx < gx; kx++) {
          const xx = Math.floor(kx * Fx),
            Ux = Math.floor((kx + 1) * Fx);
          for (let zx = 0; zx < gx; zx++) {
            const sx = Math.floor(zx * Fx),
              ax = Math.floor((zx + 1) * Fx),
              wx = (kx * gx + zx) * Zx;
            for (let gx = 0; gx < Zx; gx++) {
              let Fx = 0;
              for (let bx = xx; bx < Ux; bx++)
                for (let xx = sx; xx < ax; xx++) Fx += Px[(bx * px + xx) * Zx + gx];
              bx[wx + gx] = Fx * fx
            }
          }
        }
        if (xx instanceof Float32Array) return bx;
        const zx = new(0, xx.constructor)(Ux);
        for (let kx = 0; kx < Ux; kx++) zx[kx] = bx[kx] + .5 | 0;
        return zx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = px > 0 ? this._NearestPow2Floor(px) : 0;
        if (gx > 0 && xx.size > gx) {
          const px = 5 === xx.format ? 4 : 3,
            Zx = ["right", "left", "up", "down", "front", "back"],
            Px = {};
          for (const Ux of Zx) Px[Ux] = this._DownsampleFace(xx[Ux], xx.size, gx, px);
          xx = {
            ...xx,
            ...Px,
            size: gx
          }
        }
        const Zx = new Ux.b;
        let fx = 0;
        const zx = 2 / xx.size,
          kx = zx,
          sx = .5 * zx,
          ax = sx - 1;
        for (let Ux = 0; Ux < 6; Ux++) {
          const px = this._FileFaces[Ux],
            gx = xx[px.name];
          let wx = ax;
          const Nx = 5 === xx.format ? 4 : 3;
          for (let Ux = 0; Ux < xx.size; Ux++) {
            let lx = ax;
            for (let kx = 0; kx < xx.size; kx++) {
              const ax = px.worldAxisForFileX.scale(lx).add(px.worldAxisForFileY.scale(wx)).add(px.worldAxisForNormal);
              ax.normalize();
              const Ix = this._AreaElement(lx - sx, wx - sx) - this._AreaElement(lx - sx, wx + sx) - this._AreaElement(lx + sx, wx - sx) + this._AreaElement(lx + sx, wx + sx);
              let cx = gx[Ux * xx.size * Nx + kx * Nx + 0],
                vx = gx[Ux * xx.size * Nx + kx * Nx + 1],
                dx = gx[Ux * xx.size * Nx + kx * Nx + 2];
              isNaN(cx) && (cx = 0), isNaN(vx) && (vx = 0), isNaN(dx) && (dx = 0), 0 === xx.type && (cx /= 255, vx /= 255, dx /= 255), xx.gammaSpace && (cx = Math.pow((0, Px.Clamp)(cx), bx.i), vx = Math.pow((0, Px.Clamp)(vx), bx.i), dx = Math.pow((0, Px.Clamp)(dx), bx.i));
              const Yx = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(cx, vx, dx);
                if (xx > Yx) {
                  const px = Yx / xx;
                  cx *= px, vx *= px, dx *= px
                }
              } else cx = (0, Px.Clamp)(cx, 0, Yx), vx = (0, Px.Clamp)(vx, 0, Yx), dx = (0, Px.Clamp)(dx, 0, Yx);
              const qx = new Fx.b(cx, vx, dx);
              Zx.addLight(ax, qx, Ix), fx += Ix, lx += zx
            }
            wx += kx
          }
        }
        const wx = 6 * (4 * Math.PI) / 6 / fx;
        return Zx.scaleInPlace(wx), Zx.convertIncidentRadianceToIrradiance(), Zx.convertIrradianceToLambertianRadiance(), Ux.c.FromHarmonics(Zx)
      }
    }
    zx._FileFaces = [new fx("right", new Zx.o(1, 0, 0), new Zx.o(0, 0, -1), new Zx.o(0, -1, 0)), new fx("left", new Zx.o(-1, 0, 0), new Zx.o(0, 0, 1), new Zx.o(0, -1, 0)), new fx("up", new Zx.o(0, 1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, 1)), new fx("down", new Zx.o(0, -1, 0), new Zx.o(1, 0, 0), new Zx.o(0, 0, -1)), new fx("front", new Zx.o(0, 0, 1), new Zx.o(1, 0, 0), new Zx.o(0, -1, 0)), new fx("back", new Zx.o(0, 0, -1), new Zx.o(-1, 0, 0), new Zx.o(0, -1, 0))], zx.MAX_HDRI_VALUE = 4096, zx.PRESERVE_CLAMPED_COLORS = !1
  },
  57185: (xx, px, gx) => {
    gx.d(px, {
      DDSTools: () => Nx
    });
    var Zx = gx(40700),
      Px = gx(42401),
      Ux = gx(57191),
      bx = gx(44190);
    const Fx = 131072,
      fx = 131072;

    function zx(xx) {
      return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
    }
    const kx = zx("DXT1"),
      sx = zx("DXT3"),
      ax = zx("DXT5"),
      wx = zx("DX10");
    class Nx {
      static GetDDSInfo(xx) {
        const px = new Int32Array(xx.buffer, xx.byteOffset, 31),
          gx = new Int32Array(xx.buffer, xx.byteOffset, 35);
        let Zx = 1;
        px[2] & Fx && (Zx = Math.max(1, px[7]));
        const Px = px[21],
          Ux = Px === wx ? gx[32] : 0;
        let bx = 0;
        switch (Px) {
          case 113:
            bx = 2;
            break;
          case 116:
            bx = 1;
            break;
          case wx:
            if (10 === Ux) {
              bx = 2;
              break
            }
            if (2 === Ux) {
              bx = 1;
              break
            }
        }
        return {
          width: px[4],
          height: px[3],
          mipmapCount: Zx,
          isFourCC: 4 === (4 & px[20]),
          isRGB: 64 === (64 & px[20]),
          isLuminance: (px[20] & fx) === fx,
          isCube: 512 === (512 & px[28]),
          isCompressed: Px === kx || Px === sx || Px === ax,
          dxgiFormat: Ux,
          textureType: bx
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
        const Fx = new Float32Array(Zx),
          fx = new Uint16Array(Px, gx);
        let zx = 0;
        for (let kx = 0; kx < px; kx++)
          for (let px = 0; px < xx; px++) {
            const gx = 4 * (px + kx * xx);
            Fx[zx] = (0, bx.e)(fx[gx]), Fx[zx + 1] = (0, bx.e)(fx[gx + 1]), Fx[zx + 2] = (0, bx.e)(fx[gx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = Ux : Fx[zx + 3] = (0, bx.e)(fx[gx + 3]), zx += 4
          }
        return Fx
      }
      static _GetHalfFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
        if (Nx.StoreLODInAlphaChannel) {
          const Fx = new Uint16Array(Zx),
            fx = new Uint16Array(Px, gx);
          let zx = 0;
          for (let gx = 0; gx < px; gx++)
            for (let px = 0; px < xx; px++) {
              const Zx = 4 * (px + gx * xx);
              Fx[zx] = fx[Zx], Fx[zx + 1] = fx[Zx + 1], Fx[zx + 2] = fx[Zx + 2], Fx[zx + 3] = (0, bx.g)(Ux), zx += 4
            }
          return Fx
        }
        return new Uint16Array(Px, gx, Zx)
      }
      static _GetFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
        if (Nx.StoreLODInAlphaChannel) {
          const bx = new Float32Array(Zx),
            Fx = new Float32Array(Px, gx);
          let fx = 0;
          for (let gx = 0; gx < px; gx++)
            for (let px = 0; px < xx; px++) {
              const Zx = 4 * (px + gx * xx);
              bx[fx] = Fx[Zx], bx[fx + 1] = Fx[Zx + 1], bx[fx + 2] = Fx[Zx + 2], bx[fx + 3] = Ux, fx += 4
            }
          return bx
        }
        return new Float32Array(Px, gx, Zx)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux) {
        const Fx = new Uint16Array(Zx),
          fx = new Float32Array(Px, gx);
        let zx = 0;
        for (let kx = 0; kx < px; kx++)
          for (let px = 0; px < xx; px++) Fx[zx] = (0, bx.g)(fx[zx]), Fx[zx + 1] = (0, bx.g)(fx[zx + 1]), Fx[zx + 2] = (0, bx.g)(fx[zx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = (0, bx.g)(Ux) : Fx[zx + 3] = (0, bx.g)(fx[zx + 3]), zx += 4;
        return Fx
      }
      static _GetFloatAsUIntRGBAArrayBuffer(xx, px, gx, Px, Ux, bx) {
        const Fx = new Uint8Array(Px),
          fx = new Float32Array(Ux, gx);
        let zx = 0;
        for (let kx = 0; kx < px; kx++)
          for (let px = 0; px < xx; px++) {
            const gx = 4 * (px + kx * xx);
            Fx[zx] = 255 * (0, Zx.Clamp)(fx[gx]), Fx[zx + 1] = 255 * (0, Zx.Clamp)(fx[gx + 1]), Fx[zx + 2] = 255 * (0, Zx.Clamp)(fx[gx + 2]), Nx.StoreLODInAlphaChannel ? Fx[zx + 3] = bx : Fx[zx + 3] = 255 * (0, Zx.Clamp)(fx[gx + 3]), zx += 4
          }
        return Fx
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(xx, px, gx, Px, Ux, Fx) {
        const fx = new Uint8Array(Px),
          zx = new Uint16Array(Ux, gx);
        let kx = 0;
        for (let sx = 0; sx < px; sx++)
          for (let px = 0; px < xx; px++) {
            const gx = 4 * (px + sx * xx);
            fx[kx] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx])), fx[kx + 1] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 1])), fx[kx + 2] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 2])), Nx.StoreLODInAlphaChannel ? fx[kx + 3] = Fx : fx[kx + 3] = 255 * (0, Zx.Clamp)((0, bx.e)(zx[gx + 3])), kx += 4
          }
        return fx
      }
      static _GetRGBAArrayBuffer(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        const zx = new Uint8Array(Zx),
          kx = new Uint8Array(Px, gx);
        let sx = 0;
        for (let ax = 0; ax < px; ax++)
          for (let px = 0; px < xx; px++) {
            const gx = 4 * (px + ax * xx);
            zx[sx] = kx[gx + Ux], zx[sx + 1] = kx[gx + bx], zx[sx + 2] = kx[gx + Fx], zx[sx + 3] = kx[gx + fx], sx += 4
          }
        return zx
      }
      static _ExtractLongWordOrder(xx) {
        return 0 === xx || 255 === xx || -16777216 === xx ? 0 : 1 + Nx._ExtractLongWordOrder(xx >> 8)
      }
      static _GetRGBArrayBuffer(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = new Uint8Array(Zx),
          zx = new Uint8Array(Px, gx);
        let kx = 0;
        for (let sx = 0; sx < px; sx++)
          for (let px = 0; px < xx; px++) {
            const gx = 3 * (px + sx * xx);
            fx[kx] = zx[gx + Ux], fx[kx + 1] = zx[gx + bx], fx[kx + 2] = zx[gx + Fx], kx += 3
          }
        return fx
      }
      static _GetLuminanceArrayBuffer(xx, px, gx, Zx, Px) {
        const Ux = new Uint8Array(Zx),
          bx = new Uint8Array(Px, gx);
        let Fx = 0;
        for (let fx = 0; fx < px; fx++)
          for (let px = 0; px < xx; px++) {
            const gx = px + fx * xx;
            Ux[Fx] = bx[gx], Fx++
          }
        return Ux
      }
      static UploadDDSLevels(xx, px, gx, Zx, bx, fx) {
        let zx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          lx = arguments.length > 7 ? arguments[7] : void 0,
          Ix = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          cx = null;
        Zx.sphericalPolynomial && (cx = []);
        const vx = !!xx.getCaps().s3tc;
        px.generateMipMaps = bx;
        const dx = new Int32Array(gx.buffer, gx.byteOffset, 31);
        let Yx, qx, hx, nx, ox, Lx, Tx, Cx = 0,
          Hx = 0,
          Bx = 1;
        if (542327876 !== dx[0]) return void Px.c.Error("Invalid magic number in DDS header");
        if (!Zx.isFourCC && !Zx.isRGB && !Zx.isLuminance) return void Px.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Zx.isCompressed && !vx) return void Px.c.Error("Compressed textures are not supported on this platform.");
        let ex = dx[22];
        nx = dx[1] + 4;
        let Xx = !1;
        if (Zx.isFourCC) switch (Yx = dx[21], Yx) {
          case kx:
            Bx = 8, Hx = 33777;
            break;
          case sx:
            Bx = 16, Hx = 33778;
            break;
          case ax:
            Bx = 16, Hx = 33779;
            break;
          case 113:
            Xx = !0, ex = 64;
            break;
          case 116:
            Xx = !0, ex = 128;
            break;
          case wx: {
            nx += 20;
            let xx = !1;
            switch (Zx.dxgiFormat) {
              case 10:
                Xx = !0, ex = 64, xx = !0;
                break;
              case 2:
                Xx = !0, ex = 128, xx = !0;
                break;
              case 88:
                Zx.isRGB = !0, Zx.isFourCC = !1, ex = 32, xx = !0
            }
            if (xx) break
          }
          default:
            return void Px.c.Error(["Unsupported FourCC code:", (yx = Yx, String.fromCharCode(255 & yx, yx >> 8 & 255, yx >> 16 & 255, yx >> 24 & 255))])
        }
        var yx;
        const Dx = Nx._ExtractLongWordOrder(dx[23]),
          Jx = Nx._ExtractLongWordOrder(dx[24]),
          Qx = Nx._ExtractLongWordOrder(dx[25]),
          Kx = Nx._ExtractLongWordOrder(dx[26]);
        Xx && (Hx = xx._getRGBABufferInternalSizedFormat(Zx.textureType)), Lx = 1, dx[2] & Fx && !1 !== bx && (Lx = Math.max(1, dx[7]));
        const Wx = lx || 0,
          tx = xx.getCaps();
        for (let Px = Wx; Px < fx; Px++) {
          for (qx = dx[4], hx = dx[3], Tx = 0; Tx < Lx; ++Tx) {
            if (-1 === zx || zx === Tx) {
              const Ux = -1 === zx ? Tx : 0;
              if (!Zx.isCompressed && Zx.isFourCC) {
                px.format = 5, Cx = qx * hx * 4;
                let Zx = null;
                if (xx._badOS || xx._badDesktopOS || !tx.textureHalfFloat && !tx.textureFloat) 128 === ex ? (Zx = Nx._GetFloatAsUIntRGBAArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux), cx && 0 == Ux && cx.push(Nx._GetFloatRGBAArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux))) : 64 === ex && (Zx = Nx._GetHalfFloatAsUIntRGBAArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux), cx && 0 == Ux && cx.push(Nx._GetHalfFloatAsFloatRGBAArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux))), px.type = 0;
                else {
                  const xx = tx.textureFloat && (Ix && tx.textureFloatLinearFiltering || !Ix),
                    Px = tx.textureHalfFloat && (Ix && tx.textureHalfFloatLinearFiltering || !Ix),
                    bx = (128 === ex || 64 === ex && !Px) && xx ? 1 : (64 === ex || 128 === ex && !xx) && Px ? 2 : 0;
                  let Fx, fx = null;
                  if (128 === ex) switch (bx) {
                    case 1:
                      Fx = Nx._GetFloatRGBAArrayBuffer, fx = null;
                      break;
                    case 2:
                      Fx = Nx._GetFloatAsHalfFloatRGBAArrayBuffer, fx = Nx._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Fx = Nx._GetFloatAsUIntRGBAArrayBuffer, fx = Nx._GetFloatRGBAArrayBuffer
                  } else switch (bx) {
                    case 1:
                      Fx = Nx._GetHalfFloatAsFloatRGBAArrayBuffer, fx = null;
                      break;
                    case 2:
                      Fx = Nx._GetHalfFloatRGBAArrayBuffer, fx = Nx._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Fx = Nx._GetHalfFloatAsUIntRGBAArrayBuffer, fx = Nx._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  px.type = bx, Zx = Fx(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux), cx && 0 == Ux && cx.push(fx ? fx(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Ux) : Zx)
                }
                Zx && xx._uploadDataToTextureDirectly(px, Zx, Px, Ux)
              } else if (Zx.isRGB) px.type = 0, 24 === ex ? (px.format = 4, Cx = qx * hx * 3, ox = Nx._GetRGBArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Dx, Jx, Qx), xx._uploadDataToTextureDirectly(px, ox, Px, Ux)) : (px.format = 5, Cx = qx * hx * 4, ox = Nx._GetRGBAArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer, Dx, Jx, Qx, Kx), xx._uploadDataToTextureDirectly(px, ox, Px, Ux));
              else if (Zx.isLuminance) {
                const Zx = xx._getUnpackAlignement(),
                  bx = qx;
                Cx = Math.floor((qx + Zx - 1) / Zx) * Zx * (hx - 1) + bx, ox = Nx._GetLuminanceArrayBuffer(qx, hx, gx.byteOffset + nx, Cx, gx.buffer), px.format = 1, px.type = 0, xx._uploadDataToTextureDirectly(px, ox, Px, Ux)
              } else Cx = Math.max(4, qx) / 4 * Math.max(4, hx) / 4 * Bx, ox = new Uint8Array(gx.buffer, gx.byteOffset + nx, Cx), px.type = 0, xx._uploadCompressedDataToTextureDirectly(px, Hx, qx, hx, ox, Px, Ux)
            }
            nx += ex ? qx * hx * (ex / 8) : Cx, qx *= .5, hx *= .5, qx = Math.max(1, qx), hx = Math.max(1, hx)
          }
          if (void 0 !== lx) break
        }
        cx && cx.length > 0 ? Zx.sphericalPolynomial = Ux.e.ConvertCubeMapToSphericalPolynomial({
          size: dx[4],
          right: cx[0],
          left: cx[1],
          up: cx[2],
          down: cx[3],
          front: cx[4],
          back: cx[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Zx.sphericalPolynomial = void 0
      }
    }
    Nx.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);