export const id = 668;
export const ids = [668];
export const modules = {
  57215: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      _ENVTextureLoader: () => Lx
    });
    var Zx = gx(44051),
      Px = gx(40666),
      Ux = gx(40700),
      bx = gx(44107),
      Fx = gx(43959),
      fx = gx(44114),
      zx = (gx(44208), gx(57221)),
      kx = gx(42401),
      sx = (gx(57239), gx(57260), gx(44181));
    const ax = "image/png",
      wx = [134, 22, 135, 150, 246, 214, 150, 54];

    function Nx(xx) {
      const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let gx = 0;
      for (let bx = 0; bx < wx.length; bx++)
        if (px.getUint8(gx++) !== wx[bx]) return kx.c.Error("Not a babylon environment map"), null;
      let Zx, Px = "";
      for (; Zx = px.getUint8(gx++);) Px += String.fromCharCode(Zx);
      let Ux = JSON.parse(Px);
      return Ux = lx(Ux), Ux.binaryDataPosition = gx, Ux.specular && (Ux.specular.lodGenerationScale = Ux.specular.lodGenerationScale || .8), Ux
    }

    function lx(xx) {
      if (xx.version > 2) throw new Error(`Unsupported babylon environment map version "${xx.version}". Latest supported version is "2".`);
      return 2 === xx.version ? xx : xx = {
        ...xx,
        version: 2,
        imageType: ax
      }
    }

    function Ix(xx, px) {
      const gx = (px = lx(px)).specular;
      let Zx = Math.log2(px.width);
      if (Zx = Math.round(Zx) + 1, gx.mipmaps.length !== 6 * Zx) throw new Error(`Unsupported specular mipmaps number "${gx.mipmaps.length}"`);
      const Px = new Array(Zx);
      for (let Ux = 0; Ux < Zx; Ux++) {
        Px[Ux] = new Array(6);
        for (let Zx = 0; Zx < 6; Zx++) {
          const bx = gx.mipmaps[6 * Ux + Zx];
          Px[Ux][Zx] = new Uint8Array(xx.buffer, xx.byteOffset + px.binaryDataPosition + bx.position, bx.length)
        }
      }
      return Px
    }

    function cx(xx, px) {
      px = lx(px);
      const gx = new Array(6),
        Zx = px.irradiance?.irradianceTexture;
      if (Zx) {
        if (6 !== Zx.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Zx.faces.length}"`);
        for (let Px = 0; Px < 6; Px++) {
          const Ux = Zx.faces[Px];
          gx[Px] = new Uint8Array(xx.buffer, xx.byteOffset + px.binaryDataPosition + Ux.position, Ux.length)
        }
      }
      return gx
    }

    function vx(xx, px, gx) {
      const Zx = (gx = lx(gx)).specular;
      if (!Zx) return Promise.resolve([]);
      xx._lodGenerationScale = Zx.lodGenerationScale;
      const Ux = [],
        bx = Ix(px, gx);
      Ux.push(Yx(xx, bx, gx.imageType));
      const Fx = gx.irradiance?.irradianceTexture;
      if (Fx) {
        const Zx = cx(px, gx);
        let bx = null;
        gx.irradiance?.irradianceTexture?.dominantDirection && (bx = Px.o.FromArray(gx.irradiance.irradianceTexture.dominantDirection)), Ux.push(qx(xx, Zx, Fx.size, gx.imageType, bx))
      }
      return Promise.all(Ux)
    }
    async function dx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
      return await new Promise(((sx, ax) => {
        if (gx) {
          const gx = px.createTexture(null, !0, !0, null, 1, null, (xx => {
            ax(xx)
          }), xx);
          Zx?.onEffectCreatedObservable.addOnce((Fx => {
            Fx.executeWhenCompiled((() => {
              Zx.externalTextureSamplerBinding = !0, Zx.onApply = Zx => {
                Zx._bindTexture("textureSampler", gx), Zx.setFloat2("scale", 1, px._features.needsInvertingBitmap && xx instanceof ImageBitmap ? -1 : 1)
              }, px.scenes.length && (px.scenes[0].postProcessManager.directRender([Zx], zx, !0, Ux, bx), px.restoreDefaultFramebuffer(), gx.dispose(), URL.revokeObjectURL(Px), sx())
            }))
          }))
        } else {
          if (px._uploadImageToTexture(kx, xx, Ux, bx), Fx) {
            const gx = fx[bx];
            gx && px._uploadImageToTexture(gx._texture, xx, Ux, 0)
          }
          sx()
        }
      }))
    }
    async function Yx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ax;
      const Zx = xx.uN();
      xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, Zx.updateTextureSamplingMode(3, xx), await hx(xx, px, !0, gx), xx.isReady = !0
    }
    async function qx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ax,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ux = xx.uN(),
        bx = new Fx.d(Ux, 5),
        zx = new fx.d(Ux, bx);
      xx._irradianceTexture = zx, zx._dominantDirection = Px, bx.isCube = !0, bx.format = 5, bx.type = 0, bx.generateMipMaps = !0, bx._cachedAnisotropicFilteringLevel = null, bx.generateMipMaps = !0, bx.width = gx, bx.height = gx, Ux.updateTextureSamplingMode(3, bx), await hx(bx, [px], !1, Zx), Ux.generateMipMapsForCubemap(bx), bx.isReady = !0
    }
    async function hx(xx, px, Px) {
      let bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ax;
      if (!(0, Zx.h)(xx.width)) throw new Error("Texture size must be a power of two");
      const kx = (0, Ux.ILog2)(xx.width) + 1,
        wx = xx.uN();
      let Nx = !1,
        lx = !1,
        Ix = null,
        cx = null,
        vx = null;
      const Yx = wx.getCaps();
      Yx.textureLOD ? wx._features.supportRenderAndCopyToLodForFloatTextures ? Yx.textureHalfFloatRender && Yx.textureHalfFloatLinearFiltering ? (Nx = !0, xx.type = 2) : Yx.textureFloatRender && Yx.textureFloatLinearFiltering && (Nx = !0, xx.type = 1) : Nx = !1 : (Nx = !1, lx = Px);
      let qx = 0;
      if (Nx) wx.isWebGPU ? (qx = 1, await gx.e(702).then((() => gx(67745)))) : await gx.e(684).then((() => gx(67747))), Ix = new zx.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, wx, !1, void 0, xx.type, void 0, null, !1, void 0, qx), xx._isRGBD = !1, xx.invertY = !1, cx = wx.createRenderTargetCubeTexture(xx.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: xx.type,
        format: 5
      });
      else if (xx._isRGBD = !0, xx.invertY = !0, lx) {
        const px = 3;
        vx = {};
        const gx = xx._lodGenerationScale,
          Zx = xx._lodGenerationOffset;
        for (let Px = 0; Px < px; Px++) {
          const Ux = (kx - 1) * gx + Zx,
            bx = Zx + (Ux - Zx) * (1 - Px / (px - 1)),
            zx = Math.round(Math.min(Math.max(bx, 0), Ux)),
            sx = new Fx.d(wx, 2);
          sx.isCube = !0, sx.invertY = !0, sx.generateMipMaps = !1, wx.updateTextureSamplingMode(2, sx);
          const ax = new fx.d(null);
          switch (ax._isCube = !0, ax._texture = sx, vx[zx] = ax, Px) {
            case 0:
              xx._lodTextureLow = ax;
              break;
            case 1:
              xx._lodTextureMid = ax;
              break;
            case 2:
              xx._lodTextureHigh = ax
          }
        }
      }
      const hx = [];
      for (let gx = 0; gx < px.length; gx++)
        for (let Zx = 0; Zx < 6; Zx++) {
          const Px = px[gx][Zx],
            Ux = (0, sx.k)(Px),
            Fx = new Blob([Ux], {
              type: bx
            }),
            fx = URL.createObjectURL(Fx);
          let zx;
          if (wx._features.forceBitmapOverHTMLImageElement) zx = wx.createImageBitmap(Fx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async px => await dx(px, wx, Nx, Ix, fx, Zx, gx, lx, vx, cx, xx)));
          else {
            const px = new Image;
            px.src = fx, zx = new Promise(((Px, Ux) => {
              px.onload = () => {
                dx(px, wx, Nx, Ix, fx, Zx, gx, lx, vx, cx, xx).then((() => Px())).catch((xx => {
                  Ux(xx)
                }))
              }, px.onerror = xx => {
                Ux(xx)
              }
            }))
          }
          hx.push(zx)
        }
      if (await Promise.all(hx), px.length < kx) {
        let gx;
        const Zx = Math.pow(2, kx - 1 - px.length),
          Px = Zx * Zx * 4;
        switch (xx.type) {
          case 0:
            gx = new Uint8Array(Px);
            break;
          case 2:
            gx = new Uint16Array(Px);
            break;
          case 1:
            gx = new Float32Array(Px)
        }
        for (let Ux = px.length; Ux < kx; Ux++)
          for (let px = 0; px < 6; px++) wx._uploadArrayBufferViewToTexture(cx?.texture || xx, gx, px, Ux)
      }
      if (cx) {
        const px = xx._irradianceTexture;
        xx._irradianceTexture = null, wx._releaseTexture(xx), cx._swapAndDie(xx), xx._irradianceTexture = px
      }
      Ix && Ix.dispose(), lx && (xx._lodTextureHigh && xx._lodTextureHigh._texture && (xx._lodTextureHigh._texture.isReady = !0), xx._lodTextureMid && xx._lodTextureMid._texture && (xx._lodTextureMid._texture.isReady = !0), xx._lodTextureLow && xx._lodTextureLow._texture && (xx._lodTextureLow._texture.isReady = !0))
    }

    function nx(xx, px) {
      const gx = (px = lx(px)).irradiance;
      if (!gx) return;
      const Zx = new bx.c;
      Px.o.FromArrayToRef(gx.x, 0, Zx.x), Px.o.FromArrayToRef(gx.y, 0, Zx.y), Px.o.FromArrayToRef(gx.z, 0, Zx.z), Px.o.FromArrayToRef(gx.xx, 0, Zx.xx), Px.o.FromArrayToRef(gx.yy, 0, Zx.yy), Px.o.FromArrayToRef(gx.zz, 0, Zx.zz), Px.o.FromArrayToRef(gx.yz, 0, Zx.yz), Px.o.FromArrayToRef(gx.zx, 0, Zx.zx), Px.o.FromArrayToRef(gx.xy, 0, Zx.xy), xx._sphericalPolynomial = Zx
    }
    var ox = gx(57266);
    class Lx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, px, gx, Zx, Px) {
        if (Array.isArray(xx)) return;
        const Ux = Nx(xx);
        if (Ux) {
          px.width = Ux.width, px.height = Ux.width;
          try {
            (0, ox.d)(), nx(px, Ux), vx(px, xx, Ux).then((() => {
              px.isReady = !0, px.onLoadedObservable.notifyObservers(px), px.onLoadedObservable.clear(), Zx && Zx()
            }), (xx => {
              Px?.("Can not upload environment levels", xx)
            }))
          } catch (bx) {
            Px?.("Can not upload environment file", bx)
          }
        } else Px && Px("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  57266: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    var Zx = gx(57191),
      Px = gx(44114);
    let Ux = !1;

    function bx() {
      Ux || (Ux = !0, Px.d.prototype._sphericalPolynomialTargetSize = 0, Px.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Px.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Zx.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((xx => {
              this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(xx) {
          this._texture && (this._texture._sphericalPolynomial = xx)
        },
        enumerable: !0,
        configurable: !0
      }))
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
  57239: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(57221),
      Px = gx(57245);
    class Ux {
      static ExpandRGBDTexture(xx) {
        const px = xx._texture;
        if (!px || !xx.isRGBD) return;
        const Px = px.uN(),
          Ux = Px.getCaps(),
          bx = px.isReady;
        let Fx = !1;
        Ux.textureHalfFloatRender && Ux.textureHalfFloatLinearFiltering ? (Fx = !0, px.type = 2) : Ux.textureFloatRender && Ux.textureFloatLinearFiltering && (Fx = !0, px.type = 1), Fx && (px.isReady = !1, px._isRGBD = !1, px.invertY = !1);
        const fx = async () => {
          const Ux = Px.isWebGPU,
            bx = Ux ? 1 : 0;
          px.isReady = !1, Ux ? await gx.e(702).then((() => gx(67745))) : await gx.e(684).then((() => gx(67747)));
          const Fx = new Zx.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Px, !1, void 0, px.type, void 0, null, !1, void 0, bx);
          Fx.externalTextureSamplerBinding = !0;
          const fx = Px.createRenderTargetTexture(px.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: px.samplingMode,
            type: px.type,
            format: 5
          });
          Fx.onEffectCreatedObservable.addOnce((gx => {
            gx.executeWhenCompiled((() => {
              Fx.onApply = xx => {
                xx._bindTexture("textureSampler", px), xx.setFloat2("scale", 1, 1)
              }, xx.pG()?.postProcessManager.directRender([Fx], fx, !0), Px.restoreDefaultFramebuffer(), Px._releaseTexture(px), Fx && Fx.dispose(), fx._swapAndDie(px), px.isReady = !0
            }))
          }))
        };
        Fx && (bx ? fx() : xx.onLoadObservable.addOnce(fx))
      }
      static async EncodeTextureToRGBD(xx, px) {
        let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return px.uN().isWebGPU ? await gx.e(703).then((() => gx(67767))) : await gx.e(685).then((() => gx(67761))), await (0, Px.e)("rgbdEncode", xx, px, Zx, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);