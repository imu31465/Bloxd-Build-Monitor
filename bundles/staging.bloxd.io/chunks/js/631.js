export const id = 631;
export const ids = [630, 631];
export const modules = {
  55163: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _DDSTextureLoader: () => hx
    });
    var rx = Ox(42718),
      Kx = Ox(55142);
    class hx {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(xx, Hx, Ox, hx) {
        const cx = Hx.rj();
        let Jx, tx = !1,
          Sx = 1e3;
        if (Array.isArray(xx))
          for (let rx = 0; rx < xx.length; rx++) {
            const Ox = xx[rx];
            Jx = Kx.DDSTools.GetDDSInfo(Ox), Hx.width = Jx.width, Hx.height = Jx.height, tx = (Jx.isRGB || Jx.isLuminance || Jx.mipmapCount > 1) && Hx.generateMipMaps, cx._unpackFlipY(Jx.isCompressed), Kx.DDSTools.UploadDDSLevels(cx, Hx, Ox, Jx, tx, 6, -1, rx), Jx.isFourCC || 1 !== Jx.mipmapCount ? Sx = Jx.mipmapCount - 1 : cx.generateMipMapsForCubemap(Hx)
          } else {
            const hx = xx;
            Jx = Kx.DDSTools.GetDDSInfo(hx), Hx.width = Jx.width, Hx.height = Jx.height, Ox && (Jx.sphericalPolynomial = new rx.g), tx = (Jx.isRGB || Jx.isLuminance || Jx.mipmapCount > 1) && Hx.generateMipMaps, cx._unpackFlipY(Jx.isCompressed), Kx.DDSTools.UploadDDSLevels(cx, Hx, hx, Jx, tx, 6), Jx.isFourCC || 1 !== Jx.mipmapCount ? Sx = Jx.mipmapCount - 1 : cx.generateMipMapsForCubemap(Hx, !1)
          }
        cx._setCubeMapTextureParams(Hx, tx, Sx), Hx.isReady = !0, Hx.onLoadedObservable.notifyObservers(Hx), Hx.onLoadedObservable.clear(), hx && hx({
          isDDS: !0,
          width: Hx.width,
          info: Jx,
          data: xx,
          texture: Hx
        })
      }
      loadData(xx, Hx, Ox) {
        const rx = Kx.DDSTools.GetDDSInfo(xx),
          hx = (rx.isRGB || rx.isLuminance || rx.mipmapCount > 1) && Hx.generateMipMaps && Math.max(rx.width, rx.height) >> rx.mipmapCount - 1 === 1;
        Ox(rx.width, rx.height, hx, rx.isFourCC, (() => {
          Kx.DDSTools.UploadDDSLevels(Hx.rj(), Hx, xx, rx, hx, 1)
        }))
      }
    }
  },
  55148: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(42718),
      cx = Ox(39437),
      Jx = Ox(39555);
    class tx {
      constructor(xx, Hx, Ox, rx) {
        this.name = xx, this.worldAxisForNormal = Hx, this.worldAxisForFileX = Ox, this.worldAxisForFileY = rx
      }
    }
    class Sx {
      static _NearestPow2Floor(xx) {
        return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(xx) {
        if (!xx.isCube) return null;
        xx.qL()?.rj().flushFramebuffer();
        const Hx = xx.getSize().width,
          Ox = xx._sphericalPolynomialTargetSize,
          rx = Ox > 0 ? this._NearestPow2Floor(Ox) : 0,
          Kx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
          hx = rx > 0 && rx < Hx && Kx,
          cx = hx ? Math.max(0, Math.round(Math.log2(Hx / rx))) : 0,
          Jx = hx ? Math.max(1, Math.floor(Hx / Math.pow(2, cx))) : Hx,
          tx = xx.readPixels(0, cx, void 0, !1),
          Sx = xx.readPixels(1, cx, void 0, !1);
        let Dx, ox;
        xx.isRenderTarget ? (Dx = xx.readPixels(3, cx, void 0, !1), ox = xx.readPixels(2, cx, void 0, !1)) : (Dx = xx.readPixels(2, cx, void 0, !1), ox = xx.readPixels(3, cx, void 0, !1));
        const ix = xx.readPixels(4, cx, void 0, !1),
          Xx = xx.readPixels(5, cx, void 0, !1),
          Ix = xx.gammaSpace,
          jx = rx > 0 && rx < Hx && !hx;
        return new Promise((xx => {
          Promise.all([Sx, tx, Dx, ox, ix, Xx]).then((Ox => {
            let [Kx, hx, cx, tx, Sx, Dx] = Ox, ox = Jx;
            if (jx) {
              const xx = 4;
              Kx = this._DownsampleFace(Kx, Hx, rx, xx), hx = this._DownsampleFace(hx, Hx, rx, xx), cx = this._DownsampleFace(cx, Hx, rx, xx), tx = this._DownsampleFace(tx, Hx, rx, xx), Sx = this._DownsampleFace(Sx, Hx, rx, xx), Dx = this._DownsampleFace(Dx, Hx, rx, xx), ox = rx
            }
            const ix = {
              size: ox,
              right: hx,
              left: Kx,
              up: cx,
              down: tx,
              front: Sx,
              back: Dx,
              format: 5,
              type: Kx instanceof Float32Array ? 1 : 0,
              gammaSpace: Ix
            };
            xx(this.ConvertCubeMapToSphericalPolynomial(ix))
          }))
        }))
      }
      static _AreaElement(xx, Hx) {
        return Math.atan2(xx * Hx, Math.sqrt(xx * xx + Hx * Hx + 1))
      }
      static _DownsampleFace(xx, Hx, Ox, rx) {
        const Kx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
          hx = Ox * Ox * rx,
          cx = new Float32Array(hx),
          Jx = Hx / Ox,
          tx = 1 / (Jx * Jx);
        for (let Dx = 0; Dx < Ox; Dx++) {
          const xx = Math.floor(Dx * Jx),
            hx = Math.floor((Dx + 1) * Jx);
          for (let Sx = 0; Sx < Ox; Sx++) {
            const ox = Math.floor(Sx * Jx),
              ix = Math.floor((Sx + 1) * Jx),
              Xx = (Dx * Ox + Sx) * rx;
            for (let Ox = 0; Ox < rx; Ox++) {
              let Jx = 0;
              for (let cx = xx; cx < hx; cx++)
                for (let xx = ox; xx < ix; xx++) Jx += Kx[(cx * Hx + xx) * rx + Ox];
              cx[Xx + Ox] = Jx * tx
            }
          }
        }
        if (xx instanceof Float32Array) return cx;
        const Sx = new(0, xx.constructor)(hx);
        for (let Dx = 0; Dx < hx; Dx++) Sx[Dx] = cx[Dx] + .5 | 0;
        return Sx
      }
      static ConvertCubeMapToSphericalPolynomial(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = Hx > 0 ? this._NearestPow2Floor(Hx) : 0;
        if (Ox > 0 && xx.size > Ox) {
          const Hx = 5 === xx.format ? 4 : 3,
            rx = ["right", "left", "up", "down", "front", "back"],
            Kx = {};
          for (const hx of rx) Kx[hx] = this._DownsampleFace(xx[hx], xx.size, Ox, Hx);
          xx = {
            ...xx,
            ...Kx,
            size: Ox
          }
        }
        const rx = new hx.d;
        let tx = 0;
        const Sx = 2 / xx.size,
          Dx = Sx,
          ox = .5 * Sx,
          ix = ox - 1;
        for (let hx = 0; hx < 6; hx++) {
          const Hx = this._FileFaces[hx],
            Ox = xx[Hx.name];
          let Xx = ix;
          const Ix = 5 === xx.format ? 4 : 3;
          for (let hx = 0; hx < xx.size; hx++) {
            let jx = ix;
            for (let Dx = 0; Dx < xx.size; Dx++) {
              const ix = Hx.worldAxisForFileX.scale(jx).add(Hx.worldAxisForFileY.scale(Xx)).add(Hx.worldAxisForNormal);
              ix.normalize();
              const Nx = this._AreaElement(jx - ox, Xx - ox) - this._AreaElement(jx - ox, Xx + ox) - this._AreaElement(jx + ox, Xx - ox) + this._AreaElement(jx + ox, Xx + ox);
              let Ax = Ox[hx * xx.size * Ix + Dx * Ix + 0],
                fx = Ox[hx * xx.size * Ix + Dx * Ix + 1],
                Tx = Ox[hx * xx.size * Ix + Dx * Ix + 2];
              isNaN(Ax) && (Ax = 0), isNaN(fx) && (fx = 0), isNaN(Tx) && (Tx = 0), 0 === xx.type && (Ax /= 255, fx /= 255, Tx /= 255), xx.gammaSpace && (Ax = Math.pow((0, Kx.Clamp)(Ax), cx.h), fx = Math.pow((0, Kx.Clamp)(fx), cx.h), Tx = Math.pow((0, Kx.Clamp)(Tx), cx.h));
              const ax = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const xx = Math.max(Ax, fx, Tx);
                if (xx > ax) {
                  const Hx = ax / xx;
                  Ax *= Hx, fx *= Hx, Tx *= Hx
                }
              } else Ax = (0, Kx.Clamp)(Ax, 0, ax), fx = (0, Kx.Clamp)(fx, 0, ax), Tx = (0, Kx.Clamp)(Tx, 0, ax);
              const Px = new Jx.e(Ax, fx, Tx);
              rx.addLight(ix, Px, Nx), tx += Nx, jx += Sx
            }
            Xx += Dx
          }
        }
        const Xx = 6 * (4 * Math.PI) / 6 / tx;
        return rx.scaleInPlace(Xx), rx.convertIncidentRadianceToIrradiance(), rx.convertIrradianceToLambertianRadiance(), hx.g.FromHarmonics(rx)
      }
    }
    Sx._FileFaces = [new tx("right", new rx.n(1, 0, 0), new rx.n(0, 0, -1), new rx.n(0, -1, 0)), new tx("left", new rx.n(-1, 0, 0), new rx.n(0, 0, 1), new rx.n(0, -1, 0)), new tx("up", new rx.n(0, 1, 0), new rx.n(1, 0, 0), new rx.n(0, 0, 1)), new tx("down", new rx.n(0, -1, 0), new rx.n(1, 0, 0), new rx.n(0, 0, -1)), new tx("front", new rx.n(0, 0, 1), new rx.n(1, 0, 0), new rx.n(0, -1, 0)), new tx("back", new rx.n(0, 0, -1), new rx.n(-1, 0, 0), new rx.n(0, -1, 0))], Sx.MAX_HDRI_VALUE = 4096, Sx.PRESERVE_CLAMPED_COLORS = !1
  },
  55142: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      DDSTools: () => Ix
    });
    var rx = Ox(39472),
      Kx = Ox(41066),
      hx = Ox(55148),
      cx = Ox(42819);
    const Jx = 131072,
      tx = 131072;

    function Sx(xx) {
      return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
    }
    const Dx = Sx("DXT1"),
      ox = Sx("DXT3"),
      ix = Sx("DXT5"),
      Xx = Sx("DX10");
    class Ix {
      static GetDDSInfo(xx) {
        const Hx = new Int32Array(xx.buffer, xx.byteOffset, 31),
          Ox = new Int32Array(xx.buffer, xx.byteOffset, 35);
        let rx = 1;
        Hx[2] & Jx && (rx = Math.max(1, Hx[7]));
        const Kx = Hx[21],
          hx = Kx === Xx ? Ox[32] : 0;
        let cx = 0;
        switch (Kx) {
          case 113:
            cx = 2;
            break;
          case 116:
            cx = 1;
            break;
          case Xx:
            if (10 === hx) {
              cx = 2;
              break
            }
            if (2 === hx) {
              cx = 1;
              break
            }
        }
        return {
          width: Hx[4],
          height: Hx[3],
          mipmapCount: rx,
          isFourCC: 4 === (4 & Hx[20]),
          isRGB: 64 === (64 & Hx[20]),
          isLuminance: (Hx[20] & tx) === tx,
          isCube: 512 === (512 & Hx[28]),
          isCompressed: Kx === Dx || Kx === ox || Kx === ix,
          dxgiFormat: hx,
          textureType: cx
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, Hx, Ox, rx, Kx, hx) {
        const Jx = new Float32Array(rx),
          tx = new Uint16Array(Kx, Ox);
        let Sx = 0;
        for (let Dx = 0; Dx < Hx; Dx++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = 4 * (Hx + Dx * xx);
            Jx[Sx] = (0, cx.e)(tx[Ox]), Jx[Sx + 1] = (0, cx.e)(tx[Ox + 1]), Jx[Sx + 2] = (0, cx.e)(tx[Ox + 2]), Ix.StoreLODInAlphaChannel ? Jx[Sx + 3] = hx : Jx[Sx + 3] = (0, cx.e)(tx[Ox + 3]), Sx += 4
          }
        return Jx
      }
      static _GetHalfFloatRGBAArrayBuffer(xx, Hx, Ox, rx, Kx, hx) {
        if (Ix.StoreLODInAlphaChannel) {
          const Jx = new Uint16Array(rx),
            tx = new Uint16Array(Kx, Ox);
          let Sx = 0;
          for (let Ox = 0; Ox < Hx; Ox++)
            for (let Hx = 0; Hx < xx; Hx++) {
              const rx = 4 * (Hx + Ox * xx);
              Jx[Sx] = tx[rx], Jx[Sx + 1] = tx[rx + 1], Jx[Sx + 2] = tx[rx + 2], Jx[Sx + 3] = (0, cx.l)(hx), Sx += 4
            }
          return Jx
        }
        return new Uint16Array(Kx, Ox, rx)
      }
      static _GetFloatRGBAArrayBuffer(xx, Hx, Ox, rx, Kx, hx) {
        if (Ix.StoreLODInAlphaChannel) {
          const cx = new Float32Array(rx),
            Jx = new Float32Array(Kx, Ox);
          let tx = 0;
          for (let Ox = 0; Ox < Hx; Ox++)
            for (let Hx = 0; Hx < xx; Hx++) {
              const rx = 4 * (Hx + Ox * xx);
              cx[tx] = Jx[rx], cx[tx + 1] = Jx[rx + 1], cx[tx + 2] = Jx[rx + 2], cx[tx + 3] = hx, tx += 4
            }
          return cx
        }
        return new Float32Array(Kx, Ox, rx)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, Hx, Ox, rx, Kx, hx) {
        const Jx = new Uint16Array(rx),
          tx = new Float32Array(Kx, Ox);
        let Sx = 0;
        for (let Dx = 0; Dx < Hx; Dx++)
          for (let Hx = 0; Hx < xx; Hx++) Jx[Sx] = (0, cx.l)(tx[Sx]), Jx[Sx + 1] = (0, cx.l)(tx[Sx + 1]), Jx[Sx + 2] = (0, cx.l)(tx[Sx + 2]), Ix.StoreLODInAlphaChannel ? Jx[Sx + 3] = (0, cx.l)(hx) : Jx[Sx + 3] = (0, cx.l)(tx[Sx + 3]), Sx += 4;
        return Jx
      }
      static _GetFloatAsUIntRGBAArrayBuffer(xx, Hx, Ox, Kx, hx, cx) {
        const Jx = new Uint8Array(Kx),
          tx = new Float32Array(hx, Ox);
        let Sx = 0;
        for (let Dx = 0; Dx < Hx; Dx++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = 4 * (Hx + Dx * xx);
            Jx[Sx] = 255 * (0, rx.Clamp)(tx[Ox]), Jx[Sx + 1] = 255 * (0, rx.Clamp)(tx[Ox + 1]), Jx[Sx + 2] = 255 * (0, rx.Clamp)(tx[Ox + 2]), Ix.StoreLODInAlphaChannel ? Jx[Sx + 3] = cx : Jx[Sx + 3] = 255 * (0, rx.Clamp)(tx[Ox + 3]), Sx += 4
          }
        return Jx
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(xx, Hx, Ox, Kx, hx, Jx) {
        const tx = new Uint8Array(Kx),
          Sx = new Uint16Array(hx, Ox);
        let Dx = 0;
        for (let ox = 0; ox < Hx; ox++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = 4 * (Hx + ox * xx);
            tx[Dx] = 255 * (0, rx.Clamp)((0, cx.e)(Sx[Ox])), tx[Dx + 1] = 255 * (0, rx.Clamp)((0, cx.e)(Sx[Ox + 1])), tx[Dx + 2] = 255 * (0, rx.Clamp)((0, cx.e)(Sx[Ox + 2])), Ix.StoreLODInAlphaChannel ? tx[Dx + 3] = Jx : tx[Dx + 3] = 255 * (0, rx.Clamp)((0, cx.e)(Sx[Ox + 3])), Dx += 4
          }
        return tx
      }
      static _GetRGBAArrayBuffer(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        const Sx = new Uint8Array(rx),
          Dx = new Uint8Array(Kx, Ox);
        let ox = 0;
        for (let ix = 0; ix < Hx; ix++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = 4 * (Hx + ix * xx);
            Sx[ox] = Dx[Ox + hx], Sx[ox + 1] = Dx[Ox + cx], Sx[ox + 2] = Dx[Ox + Jx], Sx[ox + 3] = Dx[Ox + tx], ox += 4
          }
        return Sx
      }
      static _ExtractLongWordOrder(xx) {
        return 0 === xx || 255 === xx || -16777216 === xx ? 0 : 1 + Ix._ExtractLongWordOrder(xx >> 8)
      }
      static _GetRGBArrayBuffer(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = new Uint8Array(rx),
          Sx = new Uint8Array(Kx, Ox);
        let Dx = 0;
        for (let ox = 0; ox < Hx; ox++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = 3 * (Hx + ox * xx);
            tx[Dx] = Sx[Ox + hx], tx[Dx + 1] = Sx[Ox + cx], tx[Dx + 2] = Sx[Ox + Jx], Dx += 3
          }
        return tx
      }
      static _GetLuminanceArrayBuffer(xx, Hx, Ox, rx, Kx) {
        const hx = new Uint8Array(rx),
          cx = new Uint8Array(Kx, Ox);
        let Jx = 0;
        for (let tx = 0; tx < Hx; tx++)
          for (let Hx = 0; Hx < xx; Hx++) {
            const Ox = Hx + tx * xx;
            hx[Jx] = cx[Ox], Jx++
          }
        return hx
      }
      static UploadDDSLevels(xx, Hx, Ox, rx, cx, tx) {
        let Sx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          jx = arguments.length > 7 ? arguments[7] : void 0,
          Nx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Ax = null;
        rx.sphericalPolynomial && (Ax = []);
        const fx = !!xx.getCaps().s3tc;
        Hx.generateMipMaps = cx;
        const Tx = new Int32Array(Ox.buffer, Ox.byteOffset, 31);
        let ax, Px, zx, Wx, Yx, Fx, ux, dx = 0,
          Gx = 0,
          bx = 1;
        if (542327876 !== Tx[0]) return void Kx.d.Error("Invalid magic number in DDS header");
        if (!rx.isFourCC && !rx.isRGB && !rx.isLuminance) return void Kx.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (rx.isCompressed && !fx) return void Kx.d.Error("Compressed textures are not supported on this platform.");
        let Mx = Tx[22];
        Wx = Tx[1] + 4;
        let Qx = !1;
        if (rx.isFourCC) switch (ax = Tx[21], ax) {
          case Dx:
            bx = 8, Gx = 33777;
            break;
          case ox:
            bx = 16, Gx = 33778;
            break;
          case ix:
            bx = 16, Gx = 33779;
            break;
          case 113:
            Qx = !0, Mx = 64;
            break;
          case 116:
            Qx = !0, Mx = 128;
            break;
          case Xx: {
            Wx += 20;
            let xx = !1;
            switch (rx.dxgiFormat) {
              case 10:
                Qx = !0, Mx = 64, xx = !0;
                break;
              case 2:
                Qx = !0, Mx = 128, xx = !0;
                break;
              case 88:
                rx.isRGB = !0, rx.isFourCC = !1, Mx = 32, xx = !0
            }
            if (xx) break
          }
          default:
            return void Kx.d.Error(["Unsupported FourCC code:", (mx = ax, String.fromCharCode(255 & mx, mx >> 8 & 255, mx >> 16 & 255, mx >> 24 & 255))])
        }
        var mx;
        const sx = Ix._ExtractLongWordOrder(Tx[23]),
          nx = Ix._ExtractLongWordOrder(Tx[24]),
          lx = Ix._ExtractLongWordOrder(Tx[25]),
          ex = Ix._ExtractLongWordOrder(Tx[26]);
        Qx && (Gx = xx._getRGBABufferInternalSizedFormat(rx.textureType)), Fx = 1, Tx[2] & Jx && !1 !== cx && (Fx = Math.max(1, Tx[7]));
        const px = jx || 0,
          Ex = xx.getCaps();
        for (let Kx = px; Kx < tx; Kx++) {
          for (Px = Tx[4], zx = Tx[3], ux = 0; ux < Fx; ++ux) {
            if (-1 === Sx || Sx === ux) {
              const hx = -1 === Sx ? ux : 0;
              if (!rx.isCompressed && rx.isFourCC) {
                Hx.format = 5, dx = Px * zx * 4;
                let rx = null;
                if (xx._badOS || xx._badDesktopOS || !Ex.textureHalfFloat && !Ex.textureFloat) 128 === Mx ? (rx = Ix._GetFloatAsUIntRGBAArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx), Ax && 0 == hx && Ax.push(Ix._GetFloatRGBAArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx))) : 64 === Mx && (rx = Ix._GetHalfFloatAsUIntRGBAArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx), Ax && 0 == hx && Ax.push(Ix._GetHalfFloatAsFloatRGBAArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx))), Hx.type = 0;
                else {
                  const xx = Ex.textureFloat && (Nx && Ex.textureFloatLinearFiltering || !Nx),
                    Kx = Ex.textureHalfFloat && (Nx && Ex.textureHalfFloatLinearFiltering || !Nx),
                    cx = (128 === Mx || 64 === Mx && !Kx) && xx ? 1 : (64 === Mx || 128 === Mx && !xx) && Kx ? 2 : 0;
                  let Jx, tx = null;
                  if (128 === Mx) switch (cx) {
                    case 1:
                      Jx = Ix._GetFloatRGBAArrayBuffer, tx = null;
                      break;
                    case 2:
                      Jx = Ix._GetFloatAsHalfFloatRGBAArrayBuffer, tx = Ix._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Jx = Ix._GetFloatAsUIntRGBAArrayBuffer, tx = Ix._GetFloatRGBAArrayBuffer
                  } else switch (cx) {
                    case 1:
                      Jx = Ix._GetHalfFloatAsFloatRGBAArrayBuffer, tx = null;
                      break;
                    case 2:
                      Jx = Ix._GetHalfFloatRGBAArrayBuffer, tx = Ix._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Jx = Ix._GetHalfFloatAsUIntRGBAArrayBuffer, tx = Ix._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Hx.type = cx, rx = Jx(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx), Ax && 0 == hx && Ax.push(tx ? tx(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, hx) : rx)
                }
                rx && xx._uploadDataToTextureDirectly(Hx, rx, Kx, hx)
              } else if (rx.isRGB) Hx.type = 0, 24 === Mx ? (Hx.format = 4, dx = Px * zx * 3, Yx = Ix._GetRGBArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, sx, nx, lx), xx._uploadDataToTextureDirectly(Hx, Yx, Kx, hx)) : (Hx.format = 5, dx = Px * zx * 4, Yx = Ix._GetRGBAArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer, sx, nx, lx, ex), xx._uploadDataToTextureDirectly(Hx, Yx, Kx, hx));
              else if (rx.isLuminance) {
                const rx = xx._getUnpackAlignement(),
                  cx = Px;
                dx = Math.floor((Px + rx - 1) / rx) * rx * (zx - 1) + cx, Yx = Ix._GetLuminanceArrayBuffer(Px, zx, Ox.byteOffset + Wx, dx, Ox.buffer), Hx.format = 1, Hx.type = 0, xx._uploadDataToTextureDirectly(Hx, Yx, Kx, hx)
              } else dx = Math.max(4, Px) / 4 * Math.max(4, zx) / 4 * bx, Yx = new Uint8Array(Ox.buffer, Ox.byteOffset + Wx, dx), Hx.type = 0, xx._uploadCompressedDataToTextureDirectly(Hx, Gx, Px, zx, Yx, Kx, hx)
            }
            Wx += Mx ? Px * zx * (Mx / 8) : dx, Px *= .5, zx *= .5, Px = Math.max(1, Px), zx = Math.max(1, zx)
          }
          if (void 0 !== jx) break
        }
        Ax && Ax.length > 0 ? rx.sphericalPolynomial = hx.b.ConvertCubeMapToSphericalPolynomial({
          size: Tx[4],
          right: Ax[0],
          left: Ax[1],
          up: Ax[2],
          down: Ax[3],
          front: Ax[4],
          back: Ax[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : rx.sphericalPolynomial = void 0
      }
    }
    Ix.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);