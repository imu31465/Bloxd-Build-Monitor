export const id = 627;
export const ids = [627];
export const modules = {
  54178: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      _ENVTextureLoader: () => vt
    });
    var dt = bt(41754),
      qt = bt(38548),
      Kt = bt(38584),
      Wt = bt(41792),
      Dt = bt(41653),
      Qt = bt(41796),
      Ct = (bt(41904), bt(54187)),
      Jt = bt(40187),
      Vt = (bt(54197), bt(54222), bt(41873));
    const pt = "image/png",
      It = [134, 22, 135, 150, 246, 214, 150, 54];

    function Tt(tt) {
      const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      let bt = 0;
      for (let Wt = 0; Wt < It.length; Wt++)
        if (jt.getUint8(bt++) !== It[Wt]) return Jt.d.Error("Not a babylon environment map"), null;
      let dt, qt = "";
      for (; dt = jt.getUint8(bt++);) qt += String.fromCharCode(dt);
      let Kt = JSON.parse(qt);
      return Kt = nt(Kt), Kt.binaryDataPosition = bt, Kt.specular && (Kt.specular.lodGenerationScale = Kt.specular.lodGenerationScale || .8), Kt
    }

    function nt(tt) {
      if (tt.version > 2) throw new Error(`Unsupported babylon environment map version "${tt.version}". Latest supported version is "2".`);
      return 2 === tt.version ? tt : tt = {
        ...tt,
        version: 2,
        imageType: pt
      }
    }

    function ot(tt, jt) {
      const bt = (jt = nt(jt)).specular;
      let dt = Math.log2(jt.width);
      if (dt = Math.round(dt) + 1, bt.mipmaps.length !== 6 * dt) throw new Error(`Unsupported specular mipmaps number "${bt.mipmaps.length}"`);
      const qt = new Array(dt);
      for (let Kt = 0; Kt < dt; Kt++) {
        qt[Kt] = new Array(6);
        for (let dt = 0; dt < 6; dt++) {
          const Wt = bt.mipmaps[6 * Kt + dt];
          qt[Kt][dt] = new Uint8Array(tt.buffer, tt.byteOffset + jt.binaryDataPosition + Wt.position, Wt.length)
        }
      }
      return qt
    }

    function rt(tt, jt) {
      jt = nt(jt);
      const bt = new Array(6),
        dt = jt.irradiance?.irradianceTexture;
      if (dt) {
        if (6 !== dt.faces.length) throw new Error(`Incorrect irradiance texture faces number "${dt.faces.length}"`);
        for (let qt = 0; qt < 6; qt++) {
          const Kt = dt.faces[qt];
          bt[qt] = new Uint8Array(tt.buffer, tt.byteOffset + jt.binaryDataPosition + Kt.position, Kt.length)
        }
      }
      return bt
    }

    function it(tt, jt, bt) {
      const dt = (bt = nt(bt)).specular;
      if (!dt) return Promise.resolve([]);
      tt._lodGenerationScale = dt.lodGenerationScale;
      const Kt = [],
        Wt = ot(jt, bt);
      Kt.push(zt(tt, Wt, bt.imageType));
      const Dt = bt.irradiance?.irradianceTexture;
      if (Dt) {
        const dt = rt(jt, bt);
        let Wt = null;
        bt.irradiance?.irradianceTexture?.dominantDirection && (Wt = qt.o.FromArray(bt.irradiance.irradianceTexture.dominantDirection)), Kt.push(lt(tt, dt, Dt.size, bt.imageType, Wt))
      }
      return Promise.all(Kt)
    }
    async function Rt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
      return await new Promise(((Vt, pt) => {
        if (bt) {
          const bt = jt.createTexture(null, !0, !0, null, 1, null, (tt => {
            pt(tt)
          }), tt);
          dt?.onEffectCreatedObservable.addOnce((Dt => {
            Dt.executeWhenCompiled((() => {
              dt.externalTextureSamplerBinding = !0, dt.onApply = dt => {
                dt._bindTexture("textureSampler", bt), dt.setFloat2("scale", 1, jt._features.needsInvertingBitmap && tt instanceof ImageBitmap ? -1 : 1)
              }, jt.scenes.length && (jt.scenes[0].postProcessManager.directRender([dt], Ct, !0, Kt, Wt), jt.restoreDefaultFramebuffer(), bt.dispose(), URL.revokeObjectURL(qt), Vt())
            }))
          }))
        } else {
          if (jt._uploadImageToTexture(Jt, tt, Kt, Wt), Dt) {
            const bt = Qt[Wt];
            bt && jt._uploadImageToTexture(bt._texture, tt, Kt, 0)
          }
          Vt()
        }
      }))
    }
    async function zt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt;
      const dt = tt.HI();
      tt.format = 5, tt.type = 0, tt.generateMipMaps = !0, tt._cachedAnisotropicFilteringLevel = null, dt.updateTextureSamplingMode(3, tt), await Bt(tt, jt, !0, bt), tt.isReady = !0
    }
    async function lt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Kt = tt.HI(),
        Wt = new Dt.d(Kt, 5),
        Ct = new Qt.d(Kt, Wt);
      tt._irradianceTexture = Ct, Ct._dominantDirection = qt, Wt.isCube = !0, Wt.format = 5, Wt.type = 0, Wt.generateMipMaps = !0, Wt._cachedAnisotropicFilteringLevel = null, Wt.generateMipMaps = !0, Wt.width = bt, Wt.height = bt, Kt.updateTextureSamplingMode(3, Wt), await Bt(Wt, [jt], !1, dt), Kt.generateMipMapsForCubemap(Wt), Wt.isReady = !0
    }
    async function Bt(tt, jt, qt) {
      let Wt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt;
      if (!(0, dt.i)(tt.width)) throw new Error("Texture size must be a power of two");
      const Jt = (0, Kt.ILog2)(tt.width) + 1,
        It = tt.HI();
      let Tt = !1,
        nt = !1,
        ot = null,
        rt = null,
        it = null;
      const zt = It.getCaps();
      zt.textureLOD ? It._features.supportRenderAndCopyToLodForFloatTextures ? zt.textureHalfFloatRender && zt.textureHalfFloatLinearFiltering ? (Tt = !0, tt.type = 2) : zt.textureFloatRender && zt.textureFloatLinearFiltering && (Tt = !0, tt.type = 1) : Tt = !1 : (Tt = !1, nt = qt);
      let lt = 0;
      if (Tt) It.isWebGPU ? (lt = 1, await bt.e(661).then((() => bt(64781)))) : await bt.e(643).then((() => bt(64790))), ot = new Ct.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, It, !1, void 0, tt.type, void 0, null, !1, void 0, lt), tt._isRGBD = !1, tt.invertY = !1, rt = It.createRenderTargetCubeTexture(tt.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: tt.type,
        format: 5
      });
      else if (tt._isRGBD = !0, tt.invertY = !0, nt) {
        const jt = 3;
        it = {};
        const bt = tt._lodGenerationScale,
          dt = tt._lodGenerationOffset;
        for (let qt = 0; qt < jt; qt++) {
          const Kt = (Jt - 1) * bt + dt,
            Wt = dt + (Kt - dt) * (1 - qt / (jt - 1)),
            Ct = Math.round(Math.min(Math.max(Wt, 0), Kt)),
            Vt = new Dt.d(It, 2);
          Vt.isCube = !0, Vt.invertY = !0, Vt.generateMipMaps = !1, It.updateTextureSamplingMode(2, Vt);
          const pt = new Qt.d(null);
          switch (pt._isCube = !0, pt._texture = Vt, it[Ct] = pt, qt) {
            case 0:
              tt._lodTextureLow = pt;
              break;
            case 1:
              tt._lodTextureMid = pt;
              break;
            case 2:
              tt._lodTextureHigh = pt
          }
        }
      }
      const Bt = [];
      for (let bt = 0; bt < jt.length; bt++)
        for (let dt = 0; dt < 6; dt++) {
          const qt = jt[bt][dt],
            Kt = (0, Vt.j)(qt),
            Dt = new Blob([Kt], {
              type: Wt
            }),
            Qt = URL.createObjectURL(Dt);
          let Ct;
          if (It._features.forceBitmapOverHTMLImageElement) Ct = It.createImageBitmap(Dt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async jt => await Rt(jt, It, Tt, ot, Qt, dt, bt, nt, it, rt, tt)));
          else {
            const jt = new Image;
            jt.src = Qt, Ct = new Promise(((qt, Kt) => {
              jt.onload = () => {
                Rt(jt, It, Tt, ot, Qt, dt, bt, nt, it, rt, tt).then((() => qt())).catch((tt => {
                  Kt(tt)
                }))
              }, jt.onerror = tt => {
                Kt(tt)
              }
            }))
          }
          Bt.push(Ct)
        }
      if (await Promise.all(Bt), jt.length < Jt) {
        let bt;
        const dt = Math.pow(2, Jt - 1 - jt.length),
          qt = dt * dt * 4;
        switch (tt.type) {
          case 0:
            bt = new Uint8Array(qt);
            break;
          case 2:
            bt = new Uint16Array(qt);
            break;
          case 1:
            bt = new Float32Array(qt)
        }
        for (let Kt = jt.length; Kt < Jt; Kt++)
          for (let jt = 0; jt < 6; jt++) It._uploadArrayBufferViewToTexture(rt?.texture || tt, bt, jt, Kt)
      }
      if (rt) {
        const jt = tt._irradianceTexture;
        tt._irradianceTexture = null, It._releaseTexture(tt), rt._swapAndDie(tt), tt._irradianceTexture = jt
      }
      ot && ot.dispose(), nt && (tt._lodTextureHigh && tt._lodTextureHigh._texture && (tt._lodTextureHigh._texture.isReady = !0), tt._lodTextureMid && tt._lodTextureMid._texture && (tt._lodTextureMid._texture.isReady = !0), tt._lodTextureLow && tt._lodTextureLow._texture && (tt._lodTextureLow._texture.isReady = !0))
    }

    function Yt(tt, jt) {
      const bt = (jt = nt(jt)).irradiance;
      if (!bt) return;
      const dt = new Wt.i;
      qt.o.FromArrayToRef(bt.x, 0, dt.x), qt.o.FromArrayToRef(bt.y, 0, dt.y), qt.o.FromArrayToRef(bt.z, 0, dt.z), qt.o.FromArrayToRef(bt.xx, 0, dt.xx), qt.o.FromArrayToRef(bt.yy, 0, dt.yy), qt.o.FromArrayToRef(bt.zz, 0, dt.zz), qt.o.FromArrayToRef(bt.yz, 0, dt.yz), qt.o.FromArrayToRef(bt.zx, 0, dt.zx), qt.o.FromArrayToRef(bt.xy, 0, dt.xy), tt._sphericalPolynomial = dt
    }
    var Nt = bt(54230);
    class vt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, jt, bt, dt, qt) {
        if (Array.isArray(tt)) return;
        const Kt = Tt(tt);
        if (Kt) {
          jt.width = Kt.width, jt.height = Kt.width;
          try {
            (0, Nt.e)(), Yt(jt, Kt), it(jt, tt, Kt).then((() => {
              jt.isReady = !0, jt.onLoadedObservable.notifyObservers(jt), jt.onLoadedObservable.clear(), dt && dt()
            }), (tt => {
              qt?.("Can not upload environment levels", tt)
            }))
          } catch (Wt) {
            qt?.("Can not upload environment file", Wt)
          }
        } else qt && qt("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54230: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(54152),
      qt = bt(41796);
    let Kt = !1;

    function Wt() {
      Kt || (Kt = !0, qt.d.prototype._sphericalPolynomialTargetSize = 0, qt.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(qt.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = dt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((tt => {
              this._texture._sphericalPolynomial = tt, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(tt) {
          this._texture && (this._texture._sphericalPolynomial = tt)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  54152: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(41792),
      Wt = bt(38553),
      Dt = bt(38663);
    class Qt {
      constructor(tt, jt, bt, dt) {
        this.name = tt, this.worldAxisForNormal = jt, this.worldAxisForFileX = bt, this.worldAxisForFileY = dt
      }
    }
    class Ct {
      static _NearestPow2Floor(tt) {
        return tt <= 1 ? 1 : 1 << Math.floor(Math.log2(tt))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(tt) {
        if (!tt.isCube) return null;
        tt.Hx()?.HI().flushFramebuffer();
        const jt = tt.getSize().width,
          bt = tt._sphericalPolynomialTargetSize,
          dt = bt > 0 ? this._NearestPow2Floor(bt) : 0,
          qt = !tt.noMipmap && !0 === tt._texture?.generateMipMaps,
          Kt = dt > 0 && dt < jt && qt,
          Wt = Kt ? Math.max(0, Math.round(Math.log2(jt / dt))) : 0,
          Dt = Kt ? Math.max(1, Math.floor(jt / Math.pow(2, Wt))) : jt,
          Qt = tt.readPixels(0, Wt, void 0, !1),
          Ct = tt.readPixels(1, Wt, void 0, !1);
        let Jt, Vt;
        tt.isRenderTarget ? (Jt = tt.readPixels(3, Wt, void 0, !1), Vt = tt.readPixels(2, Wt, void 0, !1)) : (Jt = tt.readPixels(2, Wt, void 0, !1), Vt = tt.readPixels(3, Wt, void 0, !1));
        const pt = tt.readPixels(4, Wt, void 0, !1),
          It = tt.readPixels(5, Wt, void 0, !1),
          Tt = tt.gammaSpace,
          nt = dt > 0 && dt < jt && !Kt;
        return new Promise((tt => {
          Promise.all([Ct, Qt, Jt, Vt, pt, It]).then((bt => {
            let [qt, Kt, Wt, Qt, Ct, Jt] = bt, Vt = Dt;
            if (nt) {
              const tt = 4;
              qt = this._DownsampleFace(qt, jt, dt, tt), Kt = this._DownsampleFace(Kt, jt, dt, tt), Wt = this._DownsampleFace(Wt, jt, dt, tt), Qt = this._DownsampleFace(Qt, jt, dt, tt), Ct = this._DownsampleFace(Ct, jt, dt, tt), Jt = this._DownsampleFace(Jt, jt, dt, tt), Vt = dt
            }
            const pt = {
              size: Vt,
              right: Kt,
              left: qt,
              up: Wt,
              down: Qt,
              front: Ct,
              back: Jt,
              format: 5,
              type: qt instanceof Float32Array ? 1 : 0,
              gammaSpace: Tt
            };
            tt(this.ConvertCubeMapToSphericalPolynomial(pt))
          }))
        }))
      }
      static _AreaElement(tt, jt) {
        return Math.atan2(tt * jt, Math.sqrt(tt * tt + jt * jt + 1))
      }
      static _DownsampleFace(tt, jt, bt, dt) {
        const qt = tt instanceof Float32Array ? tt : Float32Array.from(tt),
          Kt = bt * bt * dt,
          Wt = new Float32Array(Kt),
          Dt = jt / bt,
          Qt = 1 / (Dt * Dt);
        for (let Jt = 0; Jt < bt; Jt++) {
          const tt = Math.floor(Jt * Dt),
            Kt = Math.floor((Jt + 1) * Dt);
          for (let Ct = 0; Ct < bt; Ct++) {
            const Vt = Math.floor(Ct * Dt),
              pt = Math.floor((Ct + 1) * Dt),
              It = (Jt * bt + Ct) * dt;
            for (let bt = 0; bt < dt; bt++) {
              let Dt = 0;
              for (let Wt = tt; Wt < Kt; Wt++)
                for (let tt = Vt; tt < pt; tt++) Dt += qt[(Wt * jt + tt) * dt + bt];
              Wt[It + bt] = Dt * Qt
            }
          }
        }
        if (tt instanceof Float32Array) return Wt;
        const Ct = new(0, tt.constructor)(Kt);
        for (let Jt = 0; Jt < Kt; Jt++) Ct[Jt] = Wt[Jt] + .5 | 0;
        return Ct
      }
      static ConvertCubeMapToSphericalPolynomial(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = jt > 0 ? this._NearestPow2Floor(jt) : 0;
        if (bt > 0 && tt.size > bt) {
          const jt = 5 === tt.format ? 4 : 3,
            dt = ["right", "left", "up", "down", "front", "back"],
            qt = {};
          for (const Kt of dt) qt[Kt] = this._DownsampleFace(tt[Kt], tt.size, bt, jt);
          tt = {
            ...tt,
            ...qt,
            size: bt
          }
        }
        const dt = new Kt.e;
        let Qt = 0;
        const Ct = 2 / tt.size,
          Jt = Ct,
          Vt = .5 * Ct,
          pt = Vt - 1;
        for (let Kt = 0; Kt < 6; Kt++) {
          const jt = this._FileFaces[Kt],
            bt = tt[jt.name];
          let It = pt;
          const Tt = 5 === tt.format ? 4 : 3;
          for (let Kt = 0; Kt < tt.size; Kt++) {
            let nt = pt;
            for (let Jt = 0; Jt < tt.size; Jt++) {
              const pt = jt.worldAxisForFileX.scale(nt).add(jt.worldAxisForFileY.scale(It)).add(jt.worldAxisForNormal);
              pt.normalize();
              const ot = this._AreaElement(nt - Vt, It - Vt) - this._AreaElement(nt - Vt, It + Vt) - this._AreaElement(nt + Vt, It - Vt) + this._AreaElement(nt + Vt, It + Vt);
              let rt = bt[Kt * tt.size * Tt + Jt * Tt + 0],
                it = bt[Kt * tt.size * Tt + Jt * Tt + 1],
                Rt = bt[Kt * tt.size * Tt + Jt * Tt + 2];
              isNaN(rt) && (rt = 0), isNaN(it) && (it = 0), isNaN(Rt) && (Rt = 0), 0 === tt.type && (rt /= 255, it /= 255, Rt /= 255), tt.gammaSpace && (rt = Math.pow((0, qt.Clamp)(rt), Wt.i), it = Math.pow((0, qt.Clamp)(it), Wt.i), Rt = Math.pow((0, qt.Clamp)(Rt), Wt.i));
              const zt = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const tt = Math.max(rt, it, Rt);
                if (tt > zt) {
                  const jt = zt / tt;
                  rt *= jt, it *= jt, Rt *= jt
                }
              } else rt = (0, qt.Clamp)(rt, 0, zt), it = (0, qt.Clamp)(it, 0, zt), Rt = (0, qt.Clamp)(Rt, 0, zt);
              const lt = new Dt.b(rt, it, Rt);
              dt.addLight(pt, lt, ot), Qt += ot, nt += Ct
            }
            It += Jt
          }
        }
        const It = 6 * (4 * Math.PI) / 6 / Qt;
        return dt.scaleInPlace(It), dt.convertIncidentRadianceToIrradiance(), dt.convertIrradianceToLambertianRadiance(), Kt.i.FromHarmonics(dt)
      }
    }
    Ct._FileFaces = [new Qt("right", new dt.o(1, 0, 0), new dt.o(0, 0, -1), new dt.o(0, -1, 0)), new Qt("left", new dt.o(-1, 0, 0), new dt.o(0, 0, 1), new dt.o(0, -1, 0)), new Qt("up", new dt.o(0, 1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, 1)), new Qt("down", new dt.o(0, -1, 0), new dt.o(1, 0, 0), new dt.o(0, 0, -1)), new Qt("front", new dt.o(0, 0, 1), new dt.o(1, 0, 0), new dt.o(0, -1, 0)), new Qt("back", new dt.o(0, 0, -1), new dt.o(-1, 0, 0), new dt.o(0, -1, 0))], Ct.MAX_HDRI_VALUE = 4096, Ct.PRESERVE_CLAMPED_COLORS = !1
  },
  54197: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(54187),
      qt = bt(54206);
    class Kt {
      static ExpandRGBDTexture(tt) {
        const jt = tt._texture;
        if (!jt || !tt.isRGBD) return;
        const qt = jt.HI(),
          Kt = qt.getCaps(),
          Wt = jt.isReady;
        let Dt = !1;
        Kt.textureHalfFloatRender && Kt.textureHalfFloatLinearFiltering ? (Dt = !0, jt.type = 2) : Kt.textureFloatRender && Kt.textureFloatLinearFiltering && (Dt = !0, jt.type = 1), Dt && (jt.isReady = !1, jt._isRGBD = !1, jt.invertY = !1);
        const Qt = async () => {
          const Kt = qt.isWebGPU,
            Wt = Kt ? 1 : 0;
          jt.isReady = !1, Kt ? await bt.e(661).then((() => bt(64781))) : await bt.e(643).then((() => bt(64790)));
          const Dt = new dt.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qt, !1, void 0, jt.type, void 0, null, !1, void 0, Wt);
          Dt.externalTextureSamplerBinding = !0;
          const Qt = qt.createRenderTargetTexture(jt.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: jt.samplingMode,
            type: jt.type,
            format: 5
          });
          Dt.onEffectCreatedObservable.addOnce((bt => {
            bt.executeWhenCompiled((() => {
              Dt.onApply = tt => {
                tt._bindTexture("textureSampler", jt), tt.setFloat2("scale", 1, 1)
              }, tt.Hx()?.postProcessManager.directRender([Dt], Qt, !0), qt.restoreDefaultFramebuffer(), qt._releaseTexture(jt), Dt && Dt.dispose(), Qt._swapAndDie(jt), jt.isReady = !0
            }))
          }))
        };
        Dt && (Wt ? Qt() : tt.onLoadObservable.addOnce(Qt))
      }
      static async EncodeTextureToRGBD(tt, jt) {
        let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return jt.HI().isWebGPU ? await bt.e(662).then((() => bt(64804))) : await bt.e(644).then((() => bt(64796))), await (0, qt.d)("rgbdEncode", tt, jt, dt, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);