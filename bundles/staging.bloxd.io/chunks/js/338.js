export const id = 338;
export const ids = [337, 338];
export const modules = {
  53975: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      _DDSTextureLoader: () => vx
    });
    var Kx = Hx(41522),
      rx = Hx(53956);
    class vx {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(xx, Ex, Hx, vx) {
        const Bx = Ex.bS();
        let ox, fx = !1,
          cx = 1e3;
        if (Array.isArray(xx))
          for (let Kx = 0; Kx < xx.length; Kx++) {
            const Hx = xx[Kx];
            ox = rx.DDSTools.GetDDSInfo(Hx), Ex.width = ox.width, Ex.height = ox.height, fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, Hx, ox, fx, 6, -1, Kx), ox.isFourCC || 1 !== ox.mipmapCount ? cx = ox.mipmapCount - 1 : Bx.generateMipMapsForCubemap(Ex)
          } else {
            const vx = xx;
            ox = rx.DDSTools.GetDDSInfo(vx), Ex.width = ox.width, Ex.height = ox.height, Hx && (ox.sphericalPolynomial = new Kx.e), fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, vx, ox, fx, 6), ox.isFourCC || 1 !== ox.mipmapCount ? cx = ox.mipmapCount - 1 : Bx.generateMipMapsForCubemap(Ex, !1)
          }
        Bx._setCubeMapTextureParams(Ex, fx, cx), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), vx && vx({
          isDDS: !0,
          width: Ex.width,
          info: ox,
          data: xx,
          texture: Ex
        })
      }
      loadData(xx, Ex, Hx) {
        const Kx = rx.DDSTools.GetDDSInfo(xx),
          vx = (Kx.isRGB || Kx.isLuminance || Kx.mipmapCount > 1) && Ex.generateMipMaps && Math.max(Kx.width, Kx.height) >> Kx.mipmapCount - 1 === 1;
        Hx(Kx.width, Kx.height, vx, Kx.isFourCC, (() => {
          rx.DDSTools.UploadDDSLevels(Ex.bS(), Ex, xx, Kx, vx, 1)
        }))
      }
    }
  },
  53962: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx
    });
    var Kx = Hx(41527),
      rx = Hx(41544),
      vx = Hx(41522),
      Bx = Hx(41529),
      ox = Hx(41593);
    class fx {
      constructor(xx, Ex, Hx, Kx) {
        this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
      }
    }
    class cx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.r_()?.bS().flushFramebuffer();
        const Ex = xx.getSize().width,
          Hx = xx._sphericalPolynomialTargetSize,
          Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
          rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          vx = Kx > 0 && Kx < Ex && rx,
          Bx = vx ? Math.max(0, Math.round(Math.log2(Ex / Kx))) : 0,
          ox = vx ? Math.max(1, Math.floor(Ex / Math.pow(2, Bx))) : Ex,
          fx = xx.readPixels(0, Bx, void 0, !1),
          cx = xx.readPixels(1, Bx, void 0, !1);
        let Tx, px;
        xx.isRenderTarget ? (Tx = xx.readPixels(3, Bx, void 0, !1), px = xx.readPixels(2, Bx, void 0, !1)) : (Tx = xx.readPixels(2, Bx, void 0, !1), px = xx.readPixels(3, Bx, void 0, !1));
        const hx = xx.readPixels(4, Bx, void 0, !1),
          Px = xx.readPixels(5, Bx, void 0, !1),
          Zx = xx.gammaSpace,
          jx = Kx > 0 && Kx < Ex && !vx;
        return new Promise((xx => {
          Promise.all([cx, fx, Tx, px, hx, Px]).then((Hx => {
            let [rx, vx, Bx, fx, cx, Tx] = Hx, px = ox;
            if (jx) {
              const xx = 4;
              rx = this._DownsampleFace(rx, Ex, Kx, xx), vx = this._DownsampleFace(vx, Ex, Kx, xx), Bx = this._DownsampleFace(Bx, Ex, Kx, xx), fx = this._DownsampleFace(fx, Ex, Kx, xx), cx = this._DownsampleFace(cx, Ex, Kx, xx), Tx = this._DownsampleFace(Tx, Ex, Kx, xx), px = Kx
            }
            const hx = {
              size: px,
              right: vx,
              left: rx,
              up: Bx,
              down: fx,
              front: cx,
              back: Tx,
              format: 5,
              type: rx instanceof Float32Array ? 1 : 0,
              gammaSpace: Zx
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(hx))
          }))
        }))
      }
      static _AreaElement(xx, Ex) {
        return Math.atan2(xx * Ex, Math.sqrt(xx * xx + Ex * Ex + 1))
      }
      static _DownsampleFace(xx, Ex, Hx, Kx) {
        const rx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          vx = Hx * Hx * Kx,
          Bx = new Float32Array(vx),
          ox = Ex / Hx,
          fx = 1 / (ox * ox);
        for (let Tx = 0; Tx < Hx; Tx++) {
          const xx = Math.floor(Tx * ox),
            vx = Math.floor((Tx + 1) * ox);
          for (let cx = 0; cx < Hx; cx++) {
            const px = Math.floor(cx * ox),
              hx = Math.floor((cx + 1) * ox),
              Px = (Tx * Hx + cx) * Kx;
            for (let Hx = 0; Hx < Kx; Hx++) {
              let ox = 0;
              for (let Bx = xx; Bx < vx; Bx++)
                for (let xx = px; xx < hx; xx++) ox += rx[(Bx * Ex + xx) * Kx + Hx];
              Bx[Px + Hx] = ox * fx
            }
          }
        }
        if (xx instanceof Float32Array) return Bx;
        const cx = new(0, xx.constructor)(vx);
        for (let Tx = 0; Tx < vx; Tx++) cx[Tx] = Bx[Tx] + .5 | 0;
        return cx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Hx = Ex > 0 ? this._NearestPow2Floor(Ex) : 0;
        if (Hx > 0 && xx.size > Hx) {
          const Ex = 5 === xx.format ? 4 : 3,
            Kx = ["right", "left", "up", "down", "front", "back"],
            rx = {};
          for (const vx of Kx) rx[vx] = this._DownsampleFace(xx[vx], xx.size, Hx, Ex);
          xx = {
            ...xx,
            ...rx,
            size: Hx
          }
        }
        const Kx = new vx.d;
        let fx = 0;
        const cx = 2 / xx.size,
          Tx = cx,
          px = .5 * cx,
          hx = px - 1;
        for (let vx = 0; vx < 6; vx++) {
          const Ex = this._FileFaces[vx],
            Hx = xx[Ex.name];
          let Px = hx;
          const Zx = 5 === xx.format ? 4 : 3;
          for (let vx = 0; vx < xx.size; vx++) {
            let jx = hx;
            for (let Tx = 0; Tx < xx.size; Tx++) {
              const hx = Ex.worldAxisForFileX.scale(jx).add(Ex.worldAxisForFileY.scale(Px)).add(Ex.worldAxisForNormal);
              hx.normalize();
              const Yx = this._AreaElement(jx - px, Px - px) - this._AreaElement(jx - px, Px + px) - this._AreaElement(jx + px, Px - px) + this._AreaElement(jx + px, Px + px);
              let Sx = Hx[vx * xx.size * Zx + Tx * Zx + 0],
                dx = Hx[vx * xx.size * Zx + Tx * Zx + 1],
                Gx = Hx[vx * xx.size * Zx + Tx * Zx + 2];
              isNaN(Sx) && (Sx = 0), isNaN(dx) && (dx = 0), isNaN(Gx) && (Gx = 0), 0 === xx.type && (Sx /= 255, dx /= 255, Gx /= 255), xx.gammaSpace && (Sx = Math.pow((0, rx.b)(Sx), Bx.j), dx = Math.pow((0, rx.b)(dx), Bx.j), Gx = Math.pow((0, rx.b)(Gx), Bx.j));
              const ux = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(Sx, dx, Gx);
                if (xx > ux) {
                  const Ex = ux / xx;
                  Sx *= Ex, dx *= Ex, Gx *= Ex
                }
              } else Sx = (0, rx.b)(Sx, 0, ux), dx = (0, rx.b)(dx, 0, ux), Gx = (0, rx.b)(Gx, 0, ux);
              const ax = new ox.e(Sx, dx, Gx);
              Kx.addLight(hx, ax, Yx), fx += Yx, jx += cx
            }
            Px += Tx
          }
        }
        const Px = 6 * (4 * Math.PI) / 6 / fx;
        return Kx.scaleInPlace(Px), Kx.convertIncidentRadianceToIrradiance(), Kx.convertIrradianceToLambertianRadiance(), vx.e.FromHarmonics(Kx)
      }
    }
    cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, -1)), new fx("front", new Kx.m(0, 0, 1), new Kx.m(1, 0, 0), new Kx.m(0, -1, 0)), new fx("back", new Kx.m(0, 0, -1), new Kx.m(-1, 0, 0), new Kx.m(0, -1, 0))], cx.MAX_HDRI_VALUE = 4096, cx.PRESERVE_CLAMPED_COLORS = !1
  },
  53956: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      DDSTools: () => Zx
    });
    var Kx = Hx(41544),
      rx = Hx(41392),
      vx = Hx(53962),
      Bx = Hx(41617);
    const ox = 131072,
      fx = 131072;

    function cx(xx) {
      return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
    }
    const Tx = cx("DXT1"),
      px = cx("DXT3"),
      hx = cx("DXT5"),
      Px = cx("DX10");
    class Zx {
      static GetDDSInfo(xx) {
        const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
          Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
        let Kx = 1;
        Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
        const rx = Ex[21],
          vx = rx === Px ? Hx[32] : 0;
        let Bx = 0;
        switch (rx) {
          case 113:
            Bx = 2;
            break;
          case 116:
            Bx = 1;
            break;
          case Px:
            if (10 === vx) {
              Bx = 2;
              break
            }
            if (2 === vx) {
              Bx = 1;
              break
            }
        }
        return {
          width: Ex[4],
          height: Ex[3],
          mipmapCount: Kx,
          isFourCC: 4 === (4 & Ex[20]),
          isRGB: 64 === (64 & Ex[20]),
          isLuminance: (Ex[20] & fx) === fx,
          isCube: 512 === (512 & Ex[28]),
          isCompressed: rx === Tx || rx === px || rx === hx,
          dxgiFormat: vx,
          textureType: Bx
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
        const ox = new Float32Array(Kx),
          fx = new Uint16Array(rx, Hx);
        let cx = 0;
        for (let Tx = 0; Tx < Ex; Tx++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = 4 * (Ex + Tx * xx);
            ox[cx] = (0, Bx.d)(fx[Hx]), ox[cx + 1] = (0, Bx.d)(fx[Hx + 1]), ox[cx + 2] = (0, Bx.d)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = vx : ox[cx + 3] = (0, Bx.d)(fx[Hx + 3]), cx += 4
          }
        return ox
      }
      static _GetHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
        if (Zx.StoreLODInAlphaChannel) {
          const ox = new Uint16Array(Kx),
            fx = new Uint16Array(rx, Hx);
          let cx = 0;
          for (let Hx = 0; Hx < Ex; Hx++)
            for (let Ex = 0; Ex < xx; Ex++) {
              const Kx = 4 * (Ex + Hx * xx);
              ox[cx] = fx[Kx], ox[cx + 1] = fx[Kx + 1], ox[cx + 2] = fx[Kx + 2], ox[cx + 3] = (0, Bx.i)(vx), cx += 4
            }
          return ox
        }
        return new Uint16Array(rx, Hx, Kx)
      }
      static _GetFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
        if (Zx.StoreLODInAlphaChannel) {
          const Bx = new Float32Array(Kx),
            ox = new Float32Array(rx, Hx);
          let fx = 0;
          for (let Hx = 0; Hx < Ex; Hx++)
            for (let Ex = 0; Ex < xx; Ex++) {
              const Kx = 4 * (Ex + Hx * xx);
              Bx[fx] = ox[Kx], Bx[fx + 1] = ox[Kx + 1], Bx[fx + 2] = ox[Kx + 2], Bx[fx + 3] = vx, fx += 4
            }
          return Bx
        }
        return new Float32Array(rx, Hx, Kx)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
        const ox = new Uint16Array(Kx),
          fx = new Float32Array(rx, Hx);
        let cx = 0;
        for (let Tx = 0; Tx < Ex; Tx++)
          for (let Ex = 0; Ex < xx; Ex++) ox[cx] = (0, Bx.i)(fx[cx]), ox[cx + 1] = (0, Bx.i)(fx[cx + 1]), ox[cx + 2] = (0, Bx.i)(fx[cx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = (0, Bx.i)(vx) : ox[cx + 3] = (0, Bx.i)(fx[cx + 3]), cx += 4;
        return ox
      }
      static _GetFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, Bx) {
        const ox = new Uint8Array(rx),
          fx = new Float32Array(vx, Hx);
        let cx = 0;
        for (let Tx = 0; Tx < Ex; Tx++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = 4 * (Ex + Tx * xx);
            ox[cx] = 255 * (0, Kx.b)(fx[Hx]), ox[cx + 1] = 255 * (0, Kx.b)(fx[Hx + 1]), ox[cx + 2] = 255 * (0, Kx.b)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = Bx : ox[cx + 3] = 255 * (0, Kx.b)(fx[Hx + 3]), cx += 4
          }
        return ox
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, ox) {
        const fx = new Uint8Array(rx),
          cx = new Uint16Array(vx, Hx);
        let Tx = 0;
        for (let px = 0; px < Ex; px++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = 4 * (Ex + px * xx);
            fx[Tx] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx])), fx[Tx + 1] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 1])), fx[Tx + 2] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 2])), Zx.StoreLODInAlphaChannel ? fx[Tx + 3] = ox : fx[Tx + 3] = 255 * (0, Kx.b)((0, Bx.d)(cx[Hx + 3])), Tx += 4
          }
        return fx
      }
      static _GetRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        const cx = new Uint8Array(Kx),
          Tx = new Uint8Array(rx, Hx);
        let px = 0;
        for (let hx = 0; hx < Ex; hx++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = 4 * (Ex + hx * xx);
            cx[px] = Tx[Hx + vx], cx[px + 1] = Tx[Hx + Bx], cx[px + 2] = Tx[Hx + ox], cx[px + 3] = Tx[Hx + fx], px += 4
          }
        return cx
      }
      static _ExtractLongWordOrder(xx) {
        return 0 === xx || 255 === xx || -16777216 === xx ? 0 : 1 + Zx._ExtractLongWordOrder(xx >> 8)
      }
      static _GetRGBArrayBuffer(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
        const fx = new Uint8Array(Kx),
          cx = new Uint8Array(rx, Hx);
        let Tx = 0;
        for (let px = 0; px < Ex; px++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = 3 * (Ex + px * xx);
            fx[Tx] = cx[Hx + vx], fx[Tx + 1] = cx[Hx + Bx], fx[Tx + 2] = cx[Hx + ox], Tx += 3
          }
        return fx
      }
      static _GetLuminanceArrayBuffer(xx, Ex, Hx, Kx, rx) {
        const vx = new Uint8Array(Kx),
          Bx = new Uint8Array(rx, Hx);
        let ox = 0;
        for (let fx = 0; fx < Ex; fx++)
          for (let Ex = 0; Ex < xx; Ex++) {
            const Hx = Ex + fx * xx;
            vx[ox] = Bx[Hx], ox++
          }
        return vx
      }
      static UploadDDSLevels(xx, Ex, Hx, Kx, Bx, fx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          jx = arguments.length > 7 ? arguments[7] : void 0,
          Yx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Sx = null;
        Kx.sphericalPolynomial && (Sx = []);
        const dx = !!xx.getCaps().s3tc;
        Ex.generateMipMaps = Bx;
        const Gx = new Int32Array(Hx.buffer, Hx.byteOffset, 31);
        let ux, ax, Rx, tx, Ax, bx, Qx, nx = 0,
          wx = 0,
          Dx = 1;
        if (542327876 !== Gx[0]) return void rx.d.Error("Invalid magic number in DDS header");
        if (!Kx.isFourCC && !Kx.isRGB && !Kx.isLuminance) return void rx.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Kx.isCompressed && !dx) return void rx.d.Error("Compressed textures are not supported on this platform.");
        let Fx = Gx[22];
        tx = Gx[1] + 4;
        let Xx = !1;
        if (Kx.isFourCC) switch (ux = Gx[21], ux) {
          case Tx:
            Dx = 8, wx = 33777;
            break;
          case px:
            Dx = 16, wx = 33778;
            break;
          case hx:
            Dx = 16, wx = 33779;
            break;
          case 113:
            Xx = !0, Fx = 64;
            break;
          case 116:
            Xx = !0, Fx = 128;
            break;
          case Px: {
            tx += 20;
            let xx = !1;
            switch (Kx.dxgiFormat) {
              case 10:
                Xx = !0, Fx = 64, xx = !0;
                break;
              case 2:
                Xx = !0, Fx = 128, xx = !0;
                break;
              case 88:
                Kx.isRGB = !0, Kx.isFourCC = !1, Fx = 32, xx = !0
            }
            if (xx) break
          }
          default:
            return void rx.d.Error(["Unsupported FourCC code:", (qx = ux, String.fromCharCode(255 & qx, qx >> 8 & 255, qx >> 16 & 255, qx >> 24 & 255))])
        }
        var qx;
        const gx = Zx._ExtractLongWordOrder(Gx[23]),
          Vx = Zx._ExtractLongWordOrder(Gx[24]),
          Ix = Zx._ExtractLongWordOrder(Gx[25]),
          lx = Zx._ExtractLongWordOrder(Gx[26]);
        Xx && (wx = xx._getRGBABufferInternalSizedFormat(Kx.textureType)), bx = 1, Gx[2] & ox && !1 !== Bx && (bx = Math.max(1, Gx[7]));
        const yx = jx || 0,
          Ux = xx.getCaps();
        for (let rx = yx; rx < fx; rx++) {
          for (ax = Gx[4], Rx = Gx[3], Qx = 0; Qx < bx; ++Qx) {
            if (-1 === cx || cx === Qx) {
              const vx = -1 === cx ? Qx : 0;
              if (!Kx.isCompressed && Kx.isFourCC) {
                Ex.format = 5, nx = ax * Rx * 4;
                let Kx = null;
                if (xx._badOS || xx._badDesktopOS || !Ux.textureHalfFloat && !Ux.textureFloat) 128 === Fx ? (Kx = Zx._GetFloatAsUIntRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(Zx._GetFloatRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx))) : 64 === Fx && (Kx = Zx._GetHalfFloatAsUIntRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(Zx._GetHalfFloatAsFloatRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx))), Ex.type = 0;
                else {
                  const xx = Ux.textureFloat && (Yx && Ux.textureFloatLinearFiltering || !Yx),
                    rx = Ux.textureHalfFloat && (Yx && Ux.textureHalfFloatLinearFiltering || !Yx),
                    Bx = (128 === Fx || 64 === Fx && !rx) && xx ? 1 : (64 === Fx || 128 === Fx && !xx) && rx ? 2 : 0;
                  let ox, fx = null;
                  if (128 === Fx) switch (Bx) {
                    case 1:
                      ox = Zx._GetFloatRGBAArrayBuffer, fx = null;
                      break;
                    case 2:
                      ox = Zx._GetFloatAsHalfFloatRGBAArrayBuffer, fx = Zx._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ox = Zx._GetFloatAsUIntRGBAArrayBuffer, fx = Zx._GetFloatRGBAArrayBuffer
                  } else switch (Bx) {
                    case 1:
                      ox = Zx._GetHalfFloatAsFloatRGBAArrayBuffer, fx = null;
                      break;
                    case 2:
                      ox = Zx._GetHalfFloatRGBAArrayBuffer, fx = Zx._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ox = Zx._GetHalfFloatAsUIntRGBAArrayBuffer, fx = Zx._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Ex.type = Bx, Kx = ox(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(fx ? fx(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx) : Kx)
                }
                Kx && xx._uploadDataToTextureDirectly(Ex, Kx, rx, vx)
              } else if (Kx.isRGB) Ex.type = 0, 24 === Fx ? (Ex.format = 4, nx = ax * Rx * 3, Ax = Zx._GetRGBArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, gx, Vx, Ix), xx._uploadDataToTextureDirectly(Ex, Ax, rx, vx)) : (Ex.format = 5, nx = ax * Rx * 4, Ax = Zx._GetRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, gx, Vx, Ix, lx), xx._uploadDataToTextureDirectly(Ex, Ax, rx, vx));
              else if (Kx.isLuminance) {
                const Kx = xx._getUnpackAlignement(),
                  Bx = ax;
                nx = Math.floor((ax + Kx - 1) / Kx) * Kx * (Rx - 1) + Bx, Ax = Zx._GetLuminanceArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer), Ex.format = 1, Ex.type = 0, xx._uploadDataToTextureDirectly(Ex, Ax, rx, vx)
              } else nx = Math.max(4, ax) / 4 * Math.max(4, Rx) / 4 * Dx, Ax = new Uint8Array(Hx.buffer, Hx.byteOffset + tx, nx), Ex.type = 0, xx._uploadCompressedDataToTextureDirectly(Ex, wx, ax, Rx, Ax, rx, vx)
            }
            tx += Fx ? ax * Rx * (Fx / 8) : nx, ax *= .5, Rx *= .5, ax = Math.max(1, ax), Rx = Math.max(1, Rx)
          }
          if (void 0 !== jx) break
        }
        Sx && Sx.length > 0 ? Kx.sphericalPolynomial = vx.d.ConvertCubeMapToSphericalPolynomial({
          size: Gx[4],
          right: Sx[0],
          left: Sx[1],
          up: Sx[2],
          down: Sx[3],
          front: Sx[4],
          back: Sx[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Kx.sphericalPolynomial = void 0
      }
    }
    Zx.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);