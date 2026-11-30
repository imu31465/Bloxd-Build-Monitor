export const id = 632;
export const ids = [632];
export const modules = {
  54643: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      _ENVTextureLoader: () => hs
    });
    var Ts = fs(42326),
      ws = fs(39049),
      Ds = fs(39085),
      Ks = fs(42385),
      ls = fs(42234),
      Fs = fs(42393),
      vs = (fs(42486), fs(54651)),
      Us = fs(40759),
      Hs = (fs(54666), fs(54687), fs(42466));
    const as = "image/png",
      Bs = [134, 22, 135, 150, 246, 214, 150, 54];

    function Os(ss) {
      const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let fs = 0;
      for (let Ks = 0; Ks < Bs.length; Ks++)
        if (Qs.getUint8(fs++) !== Bs[Ks]) return Us.e.Error("Not a babylon environment map"), null;
      let Ts, ws = "";
      for (; Ts = Qs.getUint8(fs++);) ws += String.fromCharCode(Ts);
      let Ds = JSON.parse(ws);
      return Ds = As(Ds), Ds.binaryDataPosition = fs, Ds.specular && (Ds.specular.lodGenerationScale = Ds.specular.lodGenerationScale || .8), Ds
    }

    function As(ss) {
      if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
      return 2 === ss.version ? ss : ss = {
        ...ss,
        version: 2,
        imageType: as
      }
    }

    function Ms(ss, Qs) {
      const fs = (Qs = As(Qs)).specular;
      let Ts = Math.log2(Qs.width);
      if (Ts = Math.round(Ts) + 1, fs.mipmaps.length !== 6 * Ts) throw new Error(`Unsupported specular mipmaps number "${fs.mipmaps.length}"`);
      const ws = new Array(Ts);
      for (let Ds = 0; Ds < Ts; Ds++) {
        ws[Ds] = new Array(6);
        for (let Ts = 0; Ts < 6; Ts++) {
          const Ks = fs.mipmaps[6 * Ds + Ts];
          ws[Ds][Ts] = new Uint8Array(ss.buffer, ss.byteOffset + Qs.binaryDataPosition + Ks.position, Ks.length)
        }
      }
      return ws
    }

    function ys(ss, Qs) {
      Qs = As(Qs);
      const fs = new Array(6),
        Ts = Qs.irradiance?.irradianceTexture;
      if (Ts) {
        if (6 !== Ts.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Ts.faces.length}"`);
        for (let ws = 0; ws < 6; ws++) {
          const Ds = Ts.faces[ws];
          fs[ws] = new Uint8Array(ss.buffer, ss.byteOffset + Qs.binaryDataPosition + Ds.position, Ds.length)
        }
      }
      return fs
    }

    function es(ss, Qs, fs) {
      const Ts = (fs = As(fs)).specular;
      if (!Ts) return Promise.resolve([]);
      ss._lodGenerationScale = Ts.lodGenerationScale;
      const Ds = [],
        Ks = Ms(Qs, fs);
      Ds.push(Ns(ss, Ks, fs.imageType));
      const ls = fs.irradiance?.irradianceTexture;
      if (ls) {
        const Ts = ys(Qs, fs);
        let Ks = null;
        fs.irradiance?.irradianceTexture?.dominantDirection && (Ks = ws.m.FromArray(fs.irradiance.irradianceTexture.dominantDirection)), Ds.push(cs(ss, Ts, ls.size, fs.imageType, Ks))
      }
      return Promise.all(Ds)
    }
    async function ns(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
      return await new Promise(((Hs, as) => {
        if (fs) {
          const fs = Qs.createTexture(null, !0, !0, null, 1, null, (ss => {
            as(ss)
          }), ss);
          Ts?.onEffectCreatedObservable.addOnce((ls => {
            ls.executeWhenCompiled((() => {
              Ts.externalTextureSamplerBinding = !0, Ts.onApply = Ts => {
                Ts._bindTexture("textureSampler", fs), Ts.setFloat2("scale", 1, Qs._features.needsInvertingBitmap && ss instanceof ImageBitmap ? -1 : 1)
              }, Qs.scenes.length && (Qs.scenes[0].postProcessManager.directRender([Ts], vs, !0, Ds, Ks), Qs.restoreDefaultFramebuffer(), fs.dispose(), URL.revokeObjectURL(ws), Hs())
            }))
          }))
        } else {
          if (Qs._uploadImageToTexture(Us, ss, Ds, Ks), ls) {
            const fs = Fs[Ks];
            fs && Qs._uploadImageToTexture(fs._texture, ss, Ds, 0)
          }
          Hs()
        }
      }))
    }
    async function Ns(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as;
      const Ts = ss.tO();
      ss.format = 5, ss.type = 0, ss.generateMipMaps = !0, ss._cachedAnisotropicFilteringLevel = null, Ts.updateTextureSamplingMode(3, ss), await Gs(ss, Qs, !0, fs), ss.isReady = !0
    }
    async function cs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : as,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Ds = ss.tO(),
        Ks = new ls.c(Ds, 5),
        vs = new Fs.d(Ds, Ks);
      ss._irradianceTexture = vs, vs._dominantDirection = ws, Ks.isCube = !0, Ks.format = 5, Ks.type = 0, Ks.generateMipMaps = !0, Ks._cachedAnisotropicFilteringLevel = null, Ks.generateMipMaps = !0, Ks.width = fs, Ks.height = fs, Ds.updateTextureSamplingMode(3, Ks), await Gs(Ks, [Qs], !1, Ts), Ds.generateMipMapsForCubemap(Ks), Ks.isReady = !0
    }
    async function Gs(ss, Qs, ws) {
      let Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : as;
      if (!(0, Ts.f)(ss.width)) throw new Error("Texture size must be a power of two");
      const Us = (0, Ds.ILog2)(ss.width) + 1,
        Bs = ss.tO();
      let Os = !1,
        As = !1,
        Ms = null,
        ys = null,
        es = null;
      const Ns = Bs.getCaps();
      Ns.textureLOD ? Bs._features.supportRenderAndCopyToLodForFloatTextures ? Ns.textureHalfFloatRender && Ns.textureHalfFloatLinearFiltering ? (Os = !0, ss.type = 2) : Ns.textureFloatRender && Ns.textureFloatLinearFiltering && (Os = !0, ss.type = 1) : Os = !1 : (Os = !1, As = ws);
      let cs = 0;
      if (Os) Bs.isWebGPU ? (cs = 1, await fs.e(666).then((() => fs(65278)))) : await fs.e(648).then((() => fs(65280))), Ms = new vs.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Bs, !1, void 0, ss.type, void 0, null, !1, void 0, cs), ss._isRGBD = !1, ss.invertY = !1, ys = Bs.createRenderTargetCubeTexture(ss.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ss.type,
        format: 5
      });
      else if (ss._isRGBD = !0, ss.invertY = !0, As) {
        const Qs = 3;
        es = {};
        const fs = ss._lodGenerationScale,
          Ts = ss._lodGenerationOffset;
        for (let ws = 0; ws < Qs; ws++) {
          const Ds = (Us - 1) * fs + Ts,
            Ks = Ts + (Ds - Ts) * (1 - ws / (Qs - 1)),
            vs = Math.round(Math.min(Math.max(Ks, 0), Ds)),
            Hs = new ls.c(Bs, 2);
          Hs.isCube = !0, Hs.invertY = !0, Hs.generateMipMaps = !1, Bs.updateTextureSamplingMode(2, Hs);
          const as = new Fs.d(null);
          switch (as._isCube = !0, as._texture = Hs, es[vs] = as, ws) {
            case 0:
              ss._lodTextureLow = as;
              break;
            case 1:
              ss._lodTextureMid = as;
              break;
            case 2:
              ss._lodTextureHigh = as
          }
        }
      }
      const Gs = [];
      for (let fs = 0; fs < Qs.length; fs++)
        for (let Ts = 0; Ts < 6; Ts++) {
          const ws = Qs[fs][Ts],
            Ds = (0, Hs.k)(ws),
            ls = new Blob([Ds], {
              type: Ks
            }),
            Fs = URL.createObjectURL(ls);
          let vs;
          if (Bs._features.forceBitmapOverHTMLImageElement) vs = Bs.createImageBitmap(ls, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Qs => await ns(Qs, Bs, Os, Ms, Fs, Ts, fs, As, es, ys, ss)));
          else {
            const Qs = new Image;
            Qs.src = Fs, vs = new Promise(((ws, Ds) => {
              Qs.onload = () => {
                ns(Qs, Bs, Os, Ms, Fs, Ts, fs, As, es, ys, ss).then((() => ws())).catch((ss => {
                  Ds(ss)
                }))
              }, Qs.onerror = ss => {
                Ds(ss)
              }
            }))
          }
          Gs.push(vs)
        }
      if (await Promise.all(Gs), Qs.length < Us) {
        let fs;
        const Ts = Math.pow(2, Us - 1 - Qs.length),
          ws = Ts * Ts * 4;
        switch (ss.type) {
          case 0:
            fs = new Uint8Array(ws);
            break;
          case 2:
            fs = new Uint16Array(ws);
            break;
          case 1:
            fs = new Float32Array(ws)
        }
        for (let Ds = Qs.length; Ds < Us; Ds++)
          for (let Qs = 0; Qs < 6; Qs++) Bs._uploadArrayBufferViewToTexture(ys?.texture || ss, fs, Qs, Ds)
      }
      if (ys) {
        const Qs = ss._irradianceTexture;
        ss._irradianceTexture = null, Bs._releaseTexture(ss), ys._swapAndDie(ss), ss._irradianceTexture = Qs
      }
      Ms && Ms.dispose(), As && (ss._lodTextureHigh && ss._lodTextureHigh._texture && (ss._lodTextureHigh._texture.isReady = !0), ss._lodTextureMid && ss._lodTextureMid._texture && (ss._lodTextureMid._texture.isReady = !0), ss._lodTextureLow && ss._lodTextureLow._texture && (ss._lodTextureLow._texture.isReady = !0))
    }

    function Cs(ss, Qs) {
      const fs = (Qs = As(Qs)).irradiance;
      if (!fs) return;
      const Ts = new Ks.d;
      ws.m.FromArrayToRef(fs.x, 0, Ts.x), ws.m.FromArrayToRef(fs.y, 0, Ts.y), ws.m.FromArrayToRef(fs.z, 0, Ts.z), ws.m.FromArrayToRef(fs.xx, 0, Ts.xx), ws.m.FromArrayToRef(fs.yy, 0, Ts.yy), ws.m.FromArrayToRef(fs.zz, 0, Ts.zz), ws.m.FromArrayToRef(fs.yz, 0, Ts.yz), ws.m.FromArrayToRef(fs.zx, 0, Ts.zx), ws.m.FromArrayToRef(fs.xy, 0, Ts.xy), ss._sphericalPolynomial = Ts
    }
    var ks = fs(54692);
    class hs {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Qs, fs, Ts, ws) {
        if (Array.isArray(ss)) return;
        const Ds = Os(ss);
        if (Ds) {
          Qs.width = Ds.width, Qs.height = Ds.width;
          try {
            (0, ks.e)(), Cs(Qs, Ds), es(Qs, ss, Ds).then((() => {
              Qs.isReady = !0, Qs.onLoadedObservable.notifyObservers(Qs), Qs.onLoadedObservable.clear(), Ts && Ts()
            }), (ss => {
              ws?.("Can not upload environment levels", ss)
            }))
          } catch (Ks) {
            ws?.("Can not upload environment file", Ks)
          }
        } else ws && ws("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  54692: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(54620),
      ws = fs(42393);
    let Ds = !1;

    function Ks() {
      Ds || (Ds = !0, ws.d.prototype._sphericalPolynomialTargetSize = 0, ws.d.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(ws.d.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ts.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
              this._texture._sphericalPolynomial = ss, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(ss) {
          this._texture && (this._texture._sphericalPolynomial = ss)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  54620: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(42385),
      Ks = fs(39054),
      ls = fs(39168);
    class Fs {
      constructor(ss, Qs, fs, Ts) {
        this.name = ss, this.worldAxisForNormal = Qs, this.worldAxisForFileX = fs, this.worldAxisForFileY = Ts
      }
    }
    class vs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.Rm()?.tO().flushFramebuffer();
        const Qs = ss.getSize().width,
          fs = ss._sphericalPolynomialTargetSize,
          Ts = fs > 0 ? this._NearestPow2Floor(fs) : 0,
          ws = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Ds = Ts > 0 && Ts < Qs && ws,
          Ks = Ds ? Math.max(0, Math.round(Math.log2(Qs / Ts))) : 0,
          ls = Ds ? Math.max(1, Math.floor(Qs / Math.pow(2, Ks))) : Qs,
          Fs = ss.readPixels(0, Ks, void 0, !1),
          vs = ss.readPixels(1, Ks, void 0, !1);
        let Us, Hs;
        ss.isRenderTarget ? (Us = ss.readPixels(3, Ks, void 0, !1), Hs = ss.readPixels(2, Ks, void 0, !1)) : (Us = ss.readPixels(2, Ks, void 0, !1), Hs = ss.readPixels(3, Ks, void 0, !1));
        const as = ss.readPixels(4, Ks, void 0, !1),
          Bs = ss.readPixels(5, Ks, void 0, !1),
          Os = ss.gammaSpace,
          As = Ts > 0 && Ts < Qs && !Ds;
        return new Promise((ss => {
          Promise.all([vs, Fs, Us, Hs, as, Bs]).then((fs => {
            let [ws, Ds, Ks, Fs, vs, Us] = fs, Hs = ls;
            if (As) {
              const ss = 4;
              ws = this._DownsampleFace(ws, Qs, Ts, ss), Ds = this._DownsampleFace(Ds, Qs, Ts, ss), Ks = this._DownsampleFace(Ks, Qs, Ts, ss), Fs = this._DownsampleFace(Fs, Qs, Ts, ss), vs = this._DownsampleFace(vs, Qs, Ts, ss), Us = this._DownsampleFace(Us, Qs, Ts, ss), Hs = Ts
            }
            const as = {
              size: Hs,
              right: Ds,
              left: ws,
              up: Ks,
              down: Fs,
              front: vs,
              back: Us,
              format: 5,
              type: ws instanceof Float32Array ? 1 : 0,
              gammaSpace: Os
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(as))
          }))
        }))
      }
      static _AreaElement(ss, Qs) {
        return Math.atan2(ss * Qs, Math.sqrt(ss * ss + Qs * Qs + 1))
      }
      static _DownsampleFace(ss, Qs, fs, Ts) {
        const ws = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Ds = fs * fs * Ts,
          Ks = new Float32Array(Ds),
          ls = Qs / fs,
          Fs = 1 / (ls * ls);
        for (let Us = 0; Us < fs; Us++) {
          const ss = Math.floor(Us * ls),
            Ds = Math.floor((Us + 1) * ls);
          for (let vs = 0; vs < fs; vs++) {
            const Hs = Math.floor(vs * ls),
              as = Math.floor((vs + 1) * ls),
              Bs = (Us * fs + vs) * Ts;
            for (let fs = 0; fs < Ts; fs++) {
              let ls = 0;
              for (let Ks = ss; Ks < Ds; Ks++)
                for (let ss = Hs; ss < as; ss++) ls += ws[(Ks * Qs + ss) * Ts + fs];
              Ks[Bs + fs] = ls * Fs
            }
          }
        }
        if (ss instanceof Float32Array) return Ks;
        const vs = new(0, ss.constructor)(Ds);
        for (let Us = 0; Us < Ds; Us++) vs[Us] = Ks[Us] + .5 | 0;
        return vs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = Qs > 0 ? this._NearestPow2Floor(Qs) : 0;
        if (fs > 0 && ss.size > fs) {
          const Qs = 5 === ss.format ? 4 : 3,
            Ts = ["right", "left", "up", "down", "front", "back"],
            ws = {};
          for (const Ds of Ts) ws[Ds] = this._DownsampleFace(ss[Ds], ss.size, fs, Qs);
          ss = {
            ...ss,
            ...ws,
            size: fs
          }
        }
        const Ts = new Ds.b;
        let Fs = 0;
        const vs = 2 / ss.size,
          Us = vs,
          Hs = .5 * vs,
          as = Hs - 1;
        for (let Ds = 0; Ds < 6; Ds++) {
          const Qs = this._FileFaces[Ds],
            fs = ss[Qs.name];
          let Bs = as;
          const Os = 5 === ss.format ? 4 : 3;
          for (let Ds = 0; Ds < ss.size; Ds++) {
            let As = as;
            for (let Us = 0; Us < ss.size; Us++) {
              const as = Qs.worldAxisForFileX.scale(As).add(Qs.worldAxisForFileY.scale(Bs)).add(Qs.worldAxisForNormal);
              as.normalize();
              const Ms = this._AreaElement(As - Hs, Bs - Hs) - this._AreaElement(As - Hs, Bs + Hs) - this._AreaElement(As + Hs, Bs - Hs) + this._AreaElement(As + Hs, Bs + Hs);
              let ys = fs[Ds * ss.size * Os + Us * Os + 0],
                es = fs[Ds * ss.size * Os + Us * Os + 1],
                ns = fs[Ds * ss.size * Os + Us * Os + 2];
              isNaN(ys) && (ys = 0), isNaN(es) && (es = 0), isNaN(ns) && (ns = 0), 0 === ss.type && (ys /= 255, es /= 255, ns /= 255), ss.gammaSpace && (ys = Math.pow((0, ws.Clamp)(ys), Ks.h), es = Math.pow((0, ws.Clamp)(es), Ks.h), ns = Math.pow((0, ws.Clamp)(ns), Ks.h));
              const Ns = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(ys, es, ns);
                if (ss > Ns) {
                  const Qs = Ns / ss;
                  ys *= Qs, es *= Qs, ns *= Qs
                }
              } else ys = (0, ws.Clamp)(ys, 0, Ns), es = (0, ws.Clamp)(es, 0, Ns), ns = (0, ws.Clamp)(ns, 0, Ns);
              const cs = new ls.d(ys, es, ns);
              Ts.addLight(as, cs, Ms), Fs += Ms, As += vs
            }
            Bs += Us
          }
        }
        const Bs = 6 * (4 * Math.PI) / 6 / Fs;
        return Ts.scaleInPlace(Bs), Ts.convertIncidentRadianceToIrradiance(), Ts.convertIrradianceToLambertianRadiance(), Ds.d.FromHarmonics(Ts)
      }
    }
    vs._FileFaces = [new Fs("right", new Ts.m(1, 0, 0), new Ts.m(0, 0, -1), new Ts.m(0, -1, 0)), new Fs("left", new Ts.m(-1, 0, 0), new Ts.m(0, 0, 1), new Ts.m(0, -1, 0)), new Fs("up", new Ts.m(0, 1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, 1)), new Fs("down", new Ts.m(0, -1, 0), new Ts.m(1, 0, 0), new Ts.m(0, 0, -1)), new Fs("front", new Ts.m(0, 0, 1), new Ts.m(1, 0, 0), new Ts.m(0, -1, 0)), new Fs("back", new Ts.m(0, 0, -1), new Ts.m(-1, 0, 0), new Ts.m(0, -1, 0))], vs.MAX_HDRI_VALUE = 4096, vs.PRESERVE_CLAMPED_COLORS = !1
  },
  54666: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(54651),
      ws = fs(54669);
    class Ds {
      static ExpandRGBDTexture(ss) {
        const Qs = ss._texture;
        if (!Qs || !ss.isRGBD) return;
        const ws = Qs.tO(),
          Ds = ws.getCaps(),
          Ks = Qs.isReady;
        let ls = !1;
        Ds.textureHalfFloatRender && Ds.textureHalfFloatLinearFiltering ? (ls = !0, Qs.type = 2) : Ds.textureFloatRender && Ds.textureFloatLinearFiltering && (ls = !0, Qs.type = 1), ls && (Qs.isReady = !1, Qs._isRGBD = !1, Qs.invertY = !1);
        const Fs = async () => {
          const Ds = ws.isWebGPU,
            Ks = Ds ? 1 : 0;
          Qs.isReady = !1, Ds ? await fs.e(666).then((() => fs(65278))) : await fs.e(648).then((() => fs(65280)));
          const ls = new Ts.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ws, !1, void 0, Qs.type, void 0, null, !1, void 0, Ks);
          ls.externalTextureSamplerBinding = !0;
          const Fs = ws.createRenderTargetTexture(Qs.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Qs.samplingMode,
            type: Qs.type,
            format: 5
          });
          ls.onEffectCreatedObservable.addOnce((fs => {
            fs.executeWhenCompiled((() => {
              ls.onApply = ss => {
                ss._bindTexture("textureSampler", Qs), ss.setFloat2("scale", 1, 1)
              }, ss.Rm()?.postProcessManager.directRender([ls], Fs, !0), ws.restoreDefaultFramebuffer(), ws._releaseTexture(Qs), ls && ls.dispose(), Fs._swapAndDie(Qs), Qs.isReady = !0
            }))
          }))
        };
        ls && (Ks ? Fs() : ss.onLoadObservable.addOnce(Fs))
      }
      static async EncodeTextureToRGBD(ss, Qs) {
        let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Qs.tO().isWebGPU ? await fs.e(667).then((() => fs(65294))) : await fs.e(649).then((() => fs(65292))), await (0, ws.b)("rgbdEncode", ss, Qs, Ts, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);