export const id = 632;
export const ids = [632];
export const modules = {
  55172: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      _ENVTextureLoader: () => Fx
    });
    var rx = Ox(42651),
      Kx = Ox(39428),
      hx = Ox(39472),
      cx = Ox(42718),
      Jx = Ox(42540),
      tx = Ox(42727),
      Sx = (Ox(42849), Ox(55181)),
      Dx = Ox(41066),
      ox = (Ox(55195), Ox(55215), Ox(42811));
    const ix = "image/png",
      Xx = [134, 22, 135, 150, 246, 214, 150, 54];

    function Ix(xx) {
      const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      let Ox = 0;
      for (let cx = 0; cx < Xx.length; cx++)
        if (Hx.getUint8(Ox++) !== Xx[cx]) return Dx.d.Error("Not a babylon environment map"), null;
      let rx, Kx = "";
      for (; rx = Hx.getUint8(Ox++);) Kx += String.fromCharCode(rx);
      let hx = JSON.parse(Kx);
      return hx = jx(hx), hx.binaryDataPosition = Ox, hx.specular && (hx.specular.lodGenerationScale = hx.specular.lodGenerationScale || .8), hx
    }

    function jx(xx) {
      if (xx.version > 2) throw new Error(`Unsupported babylon environment map version "${xx.version}". Latest supported version is "2".`);
      return 2 === xx.version ? xx : xx = {
        ...xx,
        version: 2,
        imageType: ix
      }
    }

    function Nx(xx, Hx) {
      const Ox = (Hx = jx(Hx)).specular;
      let rx = Math.log2(Hx.width);
      if (rx = Math.round(rx) + 1, Ox.mipmaps.length !== 6 * rx) throw new Error(`Unsupported specular mipmaps number "${Ox.mipmaps.length}"`);
      const Kx = new Array(rx);
      for (let hx = 0; hx < rx; hx++) {
        Kx[hx] = new Array(6);
        for (let rx = 0; rx < 6; rx++) {
          const cx = Ox.mipmaps[6 * hx + rx];
          Kx[hx][rx] = new Uint8Array(xx.buffer, xx.byteOffset + Hx.binaryDataPosition + cx.position, cx.length)
        }
      }
      return Kx
    }

    function Ax(xx, Hx) {
      Hx = jx(Hx);
      const Ox = new Array(6),
        rx = Hx.irradiance?.irradianceTexture;
      if (rx) {
        if (6 !== rx.faces.length) throw new Error(`Incorrect irradiance texture faces number "${rx.faces.length}"`);
        for (let Kx = 0; Kx < 6; Kx++) {
          const hx = rx.faces[Kx];
          Ox[Kx] = new Uint8Array(xx.buffer, xx.byteOffset + Hx.binaryDataPosition + hx.position, hx.length)
        }
      }
      return Ox
    }

    function fx(xx, Hx, Ox) {
      const rx = (Ox = jx(Ox)).specular;
      if (!rx) return Promise.resolve([]);
      xx._lodGenerationScale = rx.lodGenerationScale;
      const hx = [],
        cx = Nx(Hx, Ox);
      hx.push(ax(xx, cx, Ox.imageType));
      const Jx = Ox.irradiance?.irradianceTexture;
      if (Jx) {
        const rx = Ax(Hx, Ox);
        let cx = null;
        Ox.irradiance?.irradianceTexture?.dominantDirection && (cx = Kx.n.FromArray(Ox.irradiance.irradianceTexture.dominantDirection)), hx.push(Px(xx, rx, Jx.size, Ox.imageType, cx))
      }
      return Promise.all(hx)
    }
    async function Tx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
      return await new Promise(((ox, ix) => {
        if (Ox) {
          const Ox = Hx.createTexture(null, !0, !0, null, 1, null, (xx => {
            ix(xx)
          }), xx);
          rx?.onEffectCreatedObservable.addOnce((Jx => {
            Jx.executeWhenCompiled((() => {
              rx.externalTextureSamplerBinding = !0, rx.onApply = rx => {
                rx._bindTexture("textureSampler", Ox), rx.setFloat2("scale", 1, Hx._features.needsInvertingBitmap && xx instanceof ImageBitmap ? -1 : 1)
              }, Hx.scenes.length && (Hx.scenes[0].postProcessManager.directRender([rx], Sx, !0, hx, cx), Hx.restoreDefaultFramebuffer(), Ox.dispose(), URL.revokeObjectURL(Kx), ox())
            }))
          }))
        } else {
          if (Hx._uploadImageToTexture(Dx, xx, hx, cx), Jx) {
            const Ox = tx[cx];
            Ox && Hx._uploadImageToTexture(Ox._texture, xx, hx, 0)
          }
          ox()
        }
      }))
    }
    async function ax(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ix;
      const rx = xx.rj();
      xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, rx.updateTextureSamplingMode(3, xx), await zx(xx, Hx, !0, Ox), xx.isReady = !0
    }
    async function Px(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ix,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const hx = xx.rj(),
        cx = new Jx.c(hx, 5),
        Sx = new tx.d(hx, cx);
      xx._irradianceTexture = Sx, Sx._dominantDirection = Kx, cx.isCube = !0, cx.format = 5, cx.type = 0, cx.generateMipMaps = !0, cx._cachedAnisotropicFilteringLevel = null, cx.generateMipMaps = !0, cx.width = Ox, cx.height = Ox, hx.updateTextureSamplingMode(3, cx), await zx(cx, [Hx], !1, rx), hx.generateMipMapsForCubemap(cx), cx.isReady = !0
    }
    async function zx(xx, Hx, Kx) {
      let cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ix;
      if (!(0, rx.g)(xx.width)) throw new Error("Texture size must be a power of two");
      const Dx = (0, hx.ILog2)(xx.width) + 1,
        Xx = xx.rj();
      let Ix = !1,
        jx = !1,
        Nx = null,
        Ax = null,
        fx = null;
      const ax = Xx.getCaps();
      ax.textureLOD ? Xx._features.supportRenderAndCopyToLodForFloatTextures ? ax.textureHalfFloatRender && ax.textureHalfFloatLinearFiltering ? (Ix = !0, xx.type = 2) : ax.textureFloatRender && ax.textureFloatLinearFiltering && (Ix = !0, xx.type = 1) : Ix = !1 : (Ix = !1, jx = Kx);
      let Px = 0;
      if (Ix) Xx.isWebGPU ? (Px = 1, await Ox.e(666).then((() => Ox(65608)))) : await Ox.e(648).then((() => Ox(65611))), Nx = new Sx.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Xx, !1, void 0, xx.type, void 0, null, !1, void 0, Px), xx._isRGBD = !1, xx.invertY = !1, Ax = Xx.createRenderTargetCubeTexture(xx.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: xx.type,
        format: 5
      });
      else if (xx._isRGBD = !0, xx.invertY = !0, jx) {
        const Hx = 3;
        fx = {};
        const Ox = xx._lodGenerationScale,
          rx = xx._lodGenerationOffset;
        for (let Kx = 0; Kx < Hx; Kx++) {
          const hx = (Dx - 1) * Ox + rx,
            cx = rx + (hx - rx) * (1 - Kx / (Hx - 1)),
            Sx = Math.round(Math.min(Math.max(cx, 0), hx)),
            ox = new Jx.c(Xx, 2);
          ox.isCube = !0, ox.invertY = !0, ox.generateMipMaps = !1, Xx.updateTextureSamplingMode(2, ox);
          const ix = new tx.d(null);
          switch (ix._isCube = !0, ix._texture = ox, fx[Sx] = ix, Kx) {
            case 0:
              xx._lodTextureLow = ix;
              break;
            case 1:
              xx._lodTextureMid = ix;
              break;
            case 2:
              xx._lodTextureHigh = ix
          }
        }
      }
      const zx = [];
      for (let Ox = 0; Ox < Hx.length; Ox++)
        for (let rx = 0; rx < 6; rx++) {
          const Kx = Hx[Ox][rx],
            hx = (0, ox.m)(Kx),
            Jx = new Blob([hx], {
              type: cx
            }),
            tx = URL.createObjectURL(Jx);
          let Sx;
          if (Xx._features.forceBitmapOverHTMLImageElement) Sx = Xx.createImageBitmap(Jx, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Hx => await Tx(Hx, Xx, Ix, Nx, tx, rx, Ox, jx, fx, Ax, xx)));
          else {
            const Hx = new Image;
            Hx.src = tx, Sx = new Promise(((Kx, hx) => {
              Hx.onload = () => {
                Tx(Hx, Xx, Ix, Nx, tx, rx, Ox, jx, fx, Ax, xx).then((() => Kx())).catch((xx => {
                  hx(xx)
                }))
              }, Hx.onerror = xx => {
                hx(xx)
              }
            }))
          }
          zx.push(Sx)
        }
      if (await Promise.all(zx), Hx.length < Dx) {
        let Ox;
        const rx = Math.pow(2, Dx - 1 - Hx.length),
          Kx = rx * rx * 4;
        switch (xx.type) {
          case 0:
            Ox = new Uint8Array(Kx);
            break;
          case 2:
            Ox = new Uint16Array(Kx);
            break;
          case 1:
            Ox = new Float32Array(Kx)
        }
        for (let hx = Hx.length; hx < Dx; hx++)
          for (let Hx = 0; Hx < 6; Hx++) Xx._uploadArrayBufferViewToTexture(Ax?.texture || xx, Ox, Hx, hx)
      }
      if (Ax) {
        const Hx = xx._irradianceTexture;
        xx._irradianceTexture = null, Xx._releaseTexture(xx), Ax._swapAndDie(xx), xx._irradianceTexture = Hx
      }
      Nx && Nx.dispose(), jx && (xx._lodTextureHigh && xx._lodTextureHigh._texture && (xx._lodTextureHigh._texture.isReady = !0), xx._lodTextureMid && xx._lodTextureMid._texture && (xx._lodTextureMid._texture.isReady = !0), xx._lodTextureLow && xx._lodTextureLow._texture && (xx._lodTextureLow._texture.isReady = !0))
    }

    function Wx(xx, Hx) {
      const Ox = (Hx = jx(Hx)).irradiance;
      if (!Ox) return;
      const rx = new cx.g;
      Kx.n.FromArrayToRef(Ox.x, 0, rx.x), Kx.n.FromArrayToRef(Ox.y, 0, rx.y), Kx.n.FromArrayToRef(Ox.z, 0, rx.z), Kx.n.FromArrayToRef(Ox.xx, 0, rx.xx), Kx.n.FromArrayToRef(Ox.yy, 0, rx.yy), Kx.n.FromArrayToRef(Ox.zz, 0, rx.zz), Kx.n.FromArrayToRef(Ox.yz, 0, rx.yz), Kx.n.FromArrayToRef(Ox.zx, 0, rx.zx), Kx.n.FromArrayToRef(Ox.xy, 0, rx.xy), xx._sphericalPolynomial = rx
    }
    var Yx = Ox(55223);
    class Fx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(xx, Hx, Ox, rx, Kx) {
        if (Array.isArray(xx)) return;
        const hx = Ix(xx);
        if (hx) {
          Hx.width = hx.width, Hx.height = hx.width;
          try {
            (0, Yx.e)(), Wx(Hx, hx), fx(Hx, xx, hx).then((() => {
              Hx.isReady = !0, Hx.onLoadedObservable.notifyObservers(Hx), Hx.onLoadedObservable.clear(), rx && rx()
            }), (xx => {
              Kx?.("Can not upload environment levels", xx)
            }))
          } catch (cx) {
            Kx?.("Can not upload environment file", cx)
          }
        } else Kx && Kx("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  55223: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(55148),
      Kx = Ox(42727);
    let hx = !1;

    function cx() {
      hx || (hx = !0, Kx.d.prototype._sphericalPolynomialTargetSize = 0, Kx.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(Kx.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = rx.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((xx => {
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
  55195: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(55181),
      Kx = Ox(55201);
    class hx {
      static ExpandRGBDTexture(xx) {
        const Hx = xx._texture;
        if (!Hx || !xx.isRGBD) return;
        const Kx = Hx.rj(),
          hx = Kx.getCaps(),
          cx = Hx.isReady;
        let Jx = !1;
        hx.textureHalfFloatRender && hx.textureHalfFloatLinearFiltering ? (Jx = !0, Hx.type = 2) : hx.textureFloatRender && hx.textureFloatLinearFiltering && (Jx = !0, Hx.type = 1), Jx && (Hx.isReady = !1, Hx._isRGBD = !1, Hx.invertY = !1);
        const tx = async () => {
          const hx = Kx.isWebGPU,
            cx = hx ? 1 : 0;
          Hx.isReady = !1, hx ? await Ox.e(666).then((() => Ox(65608))) : await Ox.e(648).then((() => Ox(65611)));
          const Jx = new rx.c("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Kx, !1, void 0, Hx.type, void 0, null, !1, void 0, cx);
          Jx.externalTextureSamplerBinding = !0;
          const tx = Kx.createRenderTargetTexture(Hx.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Hx.samplingMode,
            type: Hx.type,
            format: 5
          });
          Jx.onEffectCreatedObservable.addOnce((Ox => {
            Ox.executeWhenCompiled((() => {
              Jx.onApply = xx => {
                xx._bindTexture("textureSampler", Hx), xx.setFloat2("scale", 1, 1)
              }, xx.qL()?.postProcessManager.directRender([Jx], tx, !0), Kx.restoreDefaultFramebuffer(), Kx._releaseTexture(Hx), Jx && Jx.dispose(), tx._swapAndDie(Hx), Hx.isReady = !0
            }))
          }))
        };
        Jx && (cx ? tx() : xx.onLoadObservable.addOnce(tx))
      }
      static async EncodeTextureToRGBD(xx, Hx) {
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Hx.rj().isWebGPU ? await Ox.e(667).then((() => Ox(65622))) : await Ox.e(649).then((() => Ox(65618))), await (0, Kx.e)("rgbdEncode", xx, Hx, rx, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);