export const id = 660;
export const ids = [660];
export const modules = {
  56674: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      _ENVTextureLoader: () => ls
    });
    var ks = ts(43524),
      os = ts(40170),
      Es = ts(40206),
      Ps = ts(43572),
      Os = ts(43417),
      zs = ts(43579),
      hs = (ts(43680), ts(56679)),
      ps = ts(41872),
      xs = (ts(56687), ts(56713), ts(43659));
    const Ds = "image/png",
      qs = [134, 22, 135, 150, 246, 214, 150, 54];

    function fs(ss) {
      const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      let ts = 0;
      for (let Ps = 0; Ps < qs.length; Ps++)
        if (Cs.getUint8(ts++) !== qs[Ps]) return ps.e.Error("Not a babylon environment map"), null;
      let ks, os = "";
      for (; ks = Cs.getUint8(ts++);) os += String.fromCharCode(ks);
      let Es = JSON.parse(os);
      return Es = Hs(Es), Es.binaryDataPosition = ts, Es.specular && (Es.specular.lodGenerationScale = Es.specular.lodGenerationScale || .8), Es
    }

    function Hs(ss) {
      if (ss.version > 2) throw new Error(`Unsupported babylon environment map version "${ss.version}". Latest supported version is "2".`);
      return 2 === ss.version ? ss : ss = {
        ...ss,
        version: 2,
        imageType: Ds
      }
    }

    function Ts(ss, Cs) {
      const ts = (Cs = Hs(Cs)).specular;
      let ks = Math.log2(Cs.width);
      if (ks = Math.round(ks) + 1, ts.mipmaps.length !== 6 * ks) throw new Error(`Unsupported specular mipmaps number "${ts.mipmaps.length}"`);
      const os = new Array(ks);
      for (let Es = 0; Es < ks; Es++) {
        os[Es] = new Array(6);
        for (let ks = 0; ks < 6; ks++) {
          const Ps = ts.mipmaps[6 * Es + ks];
          os[Es][ks] = new Uint8Array(ss.buffer, ss.byteOffset + Cs.binaryDataPosition + Ps.position, Ps.length)
        }
      }
      return os
    }

    function Ms(ss, Cs) {
      Cs = Hs(Cs);
      const ts = new Array(6),
        ks = Cs.irradiance?.irradianceTexture;
      if (ks) {
        if (6 !== ks.faces.length) throw new Error(`Incorrect irradiance texture faces number "${ks.faces.length}"`);
        for (let os = 0; os < 6; os++) {
          const Es = ks.faces[os];
          ts[os] = new Uint8Array(ss.buffer, ss.byteOffset + Cs.binaryDataPosition + Es.position, Es.length)
        }
      }
      return ts
    }

    function ws(ss, Cs, ts) {
      const ks = (ts = Hs(ts)).specular;
      if (!ks) return Promise.resolve([]);
      ss._lodGenerationScale = ks.lodGenerationScale;
      const Es = [],
        Ps = Ts(Cs, ts);
      Es.push(As(ss, Ps, ts.imageType));
      const Os = ts.irradiance?.irradianceTexture;
      if (Os) {
        const ks = Ms(Cs, ts);
        let Ps = null;
        ts.irradiance?.irradianceTexture?.dominantDirection && (Ps = os.r.FromArray(ts.irradiance.irradianceTexture.dominantDirection)), Es.push(Ss(ss, ks, Os.size, ts.imageType, Ps))
      }
      return Promise.all(Es)
    }
    async function Xs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
      return await new Promise(((xs, Ds) => {
        if (ts) {
          const ts = Cs.createTexture(null, !0, !0, null, 1, null, (ss => {
            Ds(ss)
          }), ss);
          ks?.onEffectCreatedObservable.addOnce((Os => {
            Os.executeWhenCompiled((() => {
              ks.externalTextureSamplerBinding = !0, ks.onApply = ks => {
                ks._bindTexture("textureSampler", ts), ks.setFloat2("scale", 1, Cs._features.needsInvertingBitmap && ss instanceof ImageBitmap ? -1 : 1)
              }, Cs.scenes.length && (Cs.scenes[0].postProcessManager.directRender([ks], hs, !0, Es, Ps), Cs.restoreDefaultFramebuffer(), ts.dispose(), URL.revokeObjectURL(os), xs())
            }))
          }))
        } else {
          if (Cs._uploadImageToTexture(ps, ss, Es, Ps), Os) {
            const ts = zs[Ps];
            ts && Cs._uploadImageToTexture(ts._texture, ss, Es, 0)
          }
          xs()
        }
      }))
    }
    async function As(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ds;
      const ks = ss.zH();
      ss.format = 5, ss.type = 0, ss.generateMipMaps = !0, ss._cachedAnisotropicFilteringLevel = null, ks.updateTextureSamplingMode(3, ss), await us(ss, Cs, !0, ts), ss.isReady = !0
    }
    async function Ss(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ds,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const Es = ss.zH(),
        Ps = new Os.e(Es, 5),
        hs = new zs.c(Es, Ps);
      ss._irradianceTexture = hs, hs._dominantDirection = os, Ps.isCube = !0, Ps.format = 5, Ps.type = 0, Ps.generateMipMaps = !0, Ps._cachedAnisotropicFilteringLevel = null, Ps.generateMipMaps = !0, Ps.width = ts, Ps.height = ts, Es.updateTextureSamplingMode(3, Ps), await us(Ps, [Cs], !1, ks), Es.generateMipMapsForCubemap(Ps), Ps.isReady = !0
    }
    async function us(ss, Cs, os) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ds;
      if (!(0, ks.h)(ss.width)) throw new Error("Texture size must be a power of two");
      const ps = (0, Es.ILog2)(ss.width) + 1,
        qs = ss.zH();
      let fs = !1,
        Hs = !1,
        Ts = null,
        Ms = null,
        ws = null;
      const As = qs.getCaps();
      As.textureLOD ? qs._features.supportRenderAndCopyToLodForFloatTextures ? As.textureHalfFloatRender && As.textureHalfFloatLinearFiltering ? (fs = !0, ss.type = 2) : As.textureFloatRender && As.textureFloatLinearFiltering && (fs = !0, ss.type = 1) : fs = !1 : (fs = !1, Hs = os);
      let Ss = 0;
      if (fs) qs.isWebGPU ? (Ss = 1, await ts.e(694).then((() => ts(67302)))) : await ts.e(676).then((() => ts(67309))), Ts = new hs.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qs, !1, void 0, ss.type, void 0, null, !1, void 0, Ss), ss._isRGBD = !1, ss.invertY = !1, Ms = qs.createRenderTargetCubeTexture(ss.width, {
        generateDepthBuffer: !1,
        generateMipMaps: !0,
        generateStencilBuffer: !1,
        samplingMode: 3,
        type: ss.type,
        format: 5
      });
      else if (ss._isRGBD = !0, ss.invertY = !0, Hs) {
        const Cs = 3;
        ws = {};
        const ts = ss._lodGenerationScale,
          ks = ss._lodGenerationOffset;
        for (let os = 0; os < Cs; os++) {
          const Es = (ps - 1) * ts + ks,
            Ps = ks + (Es - ks) * (1 - os / (Cs - 1)),
            hs = Math.round(Math.min(Math.max(Ps, 0), Es)),
            xs = new Os.e(qs, 2);
          xs.isCube = !0, xs.invertY = !0, xs.generateMipMaps = !1, qs.updateTextureSamplingMode(2, xs);
          const Ds = new zs.c(null);
          switch (Ds._isCube = !0, Ds._texture = xs, ws[hs] = Ds, os) {
            case 0:
              ss._lodTextureLow = Ds;
              break;
            case 1:
              ss._lodTextureMid = Ds;
              break;
            case 2:
              ss._lodTextureHigh = Ds
          }
        }
      }
      const us = [];
      for (let ts = 0; ts < Cs.length; ts++)
        for (let ks = 0; ks < 6; ks++) {
          const os = Cs[ts][ks],
            Es = (0, xs.k)(os),
            Os = new Blob([Es], {
              type: Ps
            }),
            zs = URL.createObjectURL(Os);
          let hs;
          if (qs._features.forceBitmapOverHTMLImageElement) hs = qs.createImageBitmap(Os, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          }).then((async Cs => await Xs(Cs, qs, fs, Ts, zs, ks, ts, Hs, ws, Ms, ss)));
          else {
            const Cs = new Image;
            Cs.src = zs, hs = new Promise(((os, Es) => {
              Cs.onload = () => {
                Xs(Cs, qs, fs, Ts, zs, ks, ts, Hs, ws, Ms, ss).then((() => os())).catch((ss => {
                  Es(ss)
                }))
              }, Cs.onerror = ss => {
                Es(ss)
              }
            }))
          }
          us.push(hs)
        }
      if (await Promise.all(us), Cs.length < ps) {
        let ts;
        const ks = Math.pow(2, ps - 1 - Cs.length),
          os = ks * ks * 4;
        switch (ss.type) {
          case 0:
            ts = new Uint8Array(os);
            break;
          case 2:
            ts = new Uint16Array(os);
            break;
          case 1:
            ts = new Float32Array(os)
        }
        for (let Es = Cs.length; Es < ps; Es++)
          for (let Cs = 0; Cs < 6; Cs++) qs._uploadArrayBufferViewToTexture(Ms?.texture || ss, ts, Cs, Es)
      }
      if (Ms) {
        const Cs = ss._irradianceTexture;
        ss._irradianceTexture = null, qs._releaseTexture(ss), Ms._swapAndDie(ss), ss._irradianceTexture = Cs
      }
      Ts && Ts.dispose(), Hs && (ss._lodTextureHigh && ss._lodTextureHigh._texture && (ss._lodTextureHigh._texture.isReady = !0), ss._lodTextureMid && ss._lodTextureMid._texture && (ss._lodTextureMid._texture.isReady = !0), ss._lodTextureLow && ss._lodTextureLow._texture && (ss._lodTextureLow._texture.isReady = !0))
    }

    function ns(ss, Cs) {
      const ts = (Cs = Hs(Cs)).irradiance;
      if (!ts) return;
      const ks = new Ps.e;
      os.r.FromArrayToRef(ts.x, 0, ks.x), os.r.FromArrayToRef(ts.y, 0, ks.y), os.r.FromArrayToRef(ts.z, 0, ks.z), os.r.FromArrayToRef(ts.xx, 0, ks.xx), os.r.FromArrayToRef(ts.yy, 0, ks.yy), os.r.FromArrayToRef(ts.zz, 0, ks.zz), os.r.FromArrayToRef(ts.yz, 0, ks.yz), os.r.FromArrayToRef(ts.zx, 0, ks.zx), os.r.FromArrayToRef(ts.xy, 0, ks.xy), ss._sphericalPolynomial = ks
    }
    var vs = ts(56722);
    class ls {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ss, Cs, ts, ks, os) {
        if (Array.isArray(ss)) return;
        const Es = fs(ss);
        if (Es) {
          Cs.width = Es.width, Cs.height = Es.width;
          try {
            (0, vs.d)(), ns(Cs, Es), ws(Cs, ss, Es).then((() => {
              Cs.isReady = !0, Cs.onLoadedObservable.notifyObservers(Cs), Cs.onLoadedObservable.clear(), ks && ks()
            }), (ss => {
              os?.("Can not upload environment levels", ss)
            }))
          } catch (Ps) {
            os?.("Can not upload environment file", Ps)
          }
        } else os && os("Can not parse the environment file", null)
      }
      loadData() {
        throw ".env not supported in 2d."
      }
    }
  },
  56722: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(56654),
      os = ts(43579);
    let Es = !1;

    function Ps() {
      Es || (Es = !0, os.c.prototype._sphericalPolynomialTargetSize = 0, os.c.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(os.c.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ks.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ss => {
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
  56654: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(43572),
      Ps = ts(40179),
      Os = ts(40282);
    class zs {
      constructor(ss, Cs, ts, ks) {
        this.name = ss, this.worldAxisForNormal = Cs, this.worldAxisForFileX = ts, this.worldAxisForFileY = ks
      }
    }
    class hs {
      static _NearestPow2Floor(ss) {
        return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ss) {
        if (!ss.isCube) return null;
        ss.JY()?.zH().flushFramebuffer();
        const Cs = ss.getSize().width,
          ts = ss._sphericalPolynomialTargetSize,
          ks = ts > 0 ? this._NearestPow2Floor(ts) : 0,
          os = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
          Es = ks > 0 && ks < Cs && os,
          Ps = Es ? Math.max(0, Math.round(Math.log2(Cs / ks))) : 0,
          Os = Es ? Math.max(1, Math.floor(Cs / Math.pow(2, Ps))) : Cs,
          zs = ss.readPixels(0, Ps, void 0, !1),
          hs = ss.readPixels(1, Ps, void 0, !1);
        let ps, xs;
        ss.isRenderTarget ? (ps = ss.readPixels(3, Ps, void 0, !1), xs = ss.readPixels(2, Ps, void 0, !1)) : (ps = ss.readPixels(2, Ps, void 0, !1), xs = ss.readPixels(3, Ps, void 0, !1));
        const Ds = ss.readPixels(4, Ps, void 0, !1),
          qs = ss.readPixels(5, Ps, void 0, !1),
          fs = ss.gammaSpace,
          Hs = ks > 0 && ks < Cs && !Es;
        return new Promise((ss => {
          Promise.all([hs, zs, ps, xs, Ds, qs]).then((ts => {
            let [os, Es, Ps, zs, hs, ps] = ts, xs = Os;
            if (Hs) {
              const ss = 4;
              os = this._DownsampleFace(os, Cs, ks, ss), Es = this._DownsampleFace(Es, Cs, ks, ss), Ps = this._DownsampleFace(Ps, Cs, ks, ss), zs = this._DownsampleFace(zs, Cs, ks, ss), hs = this._DownsampleFace(hs, Cs, ks, ss), ps = this._DownsampleFace(ps, Cs, ks, ss), xs = ks
            }
            const Ds = {
              size: xs,
              right: Es,
              left: os,
              up: Ps,
              down: zs,
              front: hs,
              back: ps,
              format: 5,
              type: os instanceof Float32Array ? 1 : 0,
              gammaSpace: fs
            };
            ss(this.ConvertCubeMapToSphericalPolynomial(Ds))
          }))
        }))
      }
      static _AreaElement(ss, Cs) {
        return Math.atan2(ss * Cs, Math.sqrt(ss * ss + Cs * Cs + 1))
      }
      static _DownsampleFace(ss, Cs, ts, ks) {
        const os = ss instanceof Float32Array ? ss : Float32Array.from(ss),
          Es = ts * ts * ks,
          Ps = new Float32Array(Es),
          Os = Cs / ts,
          zs = 1 / (Os * Os);
        for (let ps = 0; ps < ts; ps++) {
          const ss = Math.floor(ps * Os),
            Es = Math.floor((ps + 1) * Os);
          for (let hs = 0; hs < ts; hs++) {
            const xs = Math.floor(hs * Os),
              Ds = Math.floor((hs + 1) * Os),
              qs = (ps * ts + hs) * ks;
            for (let ts = 0; ts < ks; ts++) {
              let Os = 0;
              for (let Ps = ss; Ps < Es; Ps++)
                for (let ss = xs; ss < Ds; ss++) Os += os[(Ps * Cs + ss) * ks + ts];
              Ps[qs + ts] = Os * zs
            }
          }
        }
        if (ss instanceof Float32Array) return Ps;
        const hs = new(0, ss.constructor)(Es);
        for (let ps = 0; ps < Es; ps++) hs[ps] = Ps[ps] + .5 | 0;
        return hs
      }
      static ConvertCubeMapToSphericalPolynomial(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = Cs > 0 ? this._NearestPow2Floor(Cs) : 0;
        if (ts > 0 && ss.size > ts) {
          const Cs = 5 === ss.format ? 4 : 3,
            ks = ["right", "left", "up", "down", "front", "back"],
            os = {};
          for (const Es of ks) os[Es] = this._DownsampleFace(ss[Es], ss.size, ts, Cs);
          ss = {
            ...ss,
            ...os,
            size: ts
          }
        }
        const ks = new Es.d;
        let zs = 0;
        const hs = 2 / ss.size,
          ps = hs,
          xs = .5 * hs,
          Ds = xs - 1;
        for (let Es = 0; Es < 6; Es++) {
          const Cs = this._FileFaces[Es],
            ts = ss[Cs.name];
          let qs = Ds;
          const fs = 5 === ss.format ? 4 : 3;
          for (let Es = 0; Es < ss.size; Es++) {
            let Hs = Ds;
            for (let ps = 0; ps < ss.size; ps++) {
              const Ds = Cs.worldAxisForFileX.scale(Hs).add(Cs.worldAxisForFileY.scale(qs)).add(Cs.worldAxisForNormal);
              Ds.normalize();
              const Ts = this._AreaElement(Hs - xs, qs - xs) - this._AreaElement(Hs - xs, qs + xs) - this._AreaElement(Hs + xs, qs - xs) + this._AreaElement(Hs + xs, qs + xs);
              let Ms = ts[Es * ss.size * fs + ps * fs + 0],
                ws = ts[Es * ss.size * fs + ps * fs + 1],
                Xs = ts[Es * ss.size * fs + ps * fs + 2];
              isNaN(Ms) && (Ms = 0), isNaN(ws) && (ws = 0), isNaN(Xs) && (Xs = 0), 0 === ss.type && (Ms /= 255, ws /= 255, Xs /= 255), ss.gammaSpace && (Ms = Math.pow((0, os.Clamp)(Ms), Ps.h), ws = Math.pow((0, os.Clamp)(ws), Ps.h), Xs = Math.pow((0, os.Clamp)(Xs), Ps.h));
              const As = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ss = Math.max(Ms, ws, Xs);
                if (ss > As) {
                  const Cs = As / ss;
                  Ms *= Cs, ws *= Cs, Xs *= Cs
                }
              } else Ms = (0, os.Clamp)(Ms, 0, As), ws = (0, os.Clamp)(ws, 0, As), Xs = (0, os.Clamp)(Xs, 0, As);
              const Ss = new Os.c(Ms, ws, Xs);
              ks.addLight(Ds, Ss, Ts), zs += Ts, Hs += hs
            }
            qs += ps
          }
        }
        const qs = 6 * (4 * Math.PI) / 6 / zs;
        return ks.scaleInPlace(qs), ks.convertIncidentRadianceToIrradiance(), ks.convertIrradianceToLambertianRadiance(), Es.e.FromHarmonics(ks)
      }
    }
    hs._FileFaces = [new zs("right", new ks.r(1, 0, 0), new ks.r(0, 0, -1), new ks.r(0, -1, 0)), new zs("left", new ks.r(-1, 0, 0), new ks.r(0, 0, 1), new ks.r(0, -1, 0)), new zs("up", new ks.r(0, 1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, 1)), new zs("down", new ks.r(0, -1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, -1)), new zs("front", new ks.r(0, 0, 1), new ks.r(1, 0, 0), new ks.r(0, -1, 0)), new zs("back", new ks.r(0, 0, -1), new ks.r(-1, 0, 0), new ks.r(0, -1, 0))], hs.MAX_HDRI_VALUE = 4096, hs.PRESERVE_CLAMPED_COLORS = !1
  },
  56687: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(56679),
      os = ts(56694);
    class Es {
      static ExpandRGBDTexture(ss) {
        const Cs = ss._texture;
        if (!Cs || !ss.isRGBD) return;
        const os = Cs.zH(),
          Es = os.getCaps(),
          Ps = Cs.isReady;
        let Os = !1;
        Es.textureHalfFloatRender && Es.textureHalfFloatLinearFiltering ? (Os = !0, Cs.type = 2) : Es.textureFloatRender && Es.textureFloatLinearFiltering && (Os = !0, Cs.type = 1), Os && (Cs.isReady = !1, Cs._isRGBD = !1, Cs.invertY = !1);
        const zs = async () => {
          const Es = os.isWebGPU,
            Ps = Es ? 1 : 0;
          Cs.isReady = !1, Es ? await ts.e(694).then((() => ts(67302))) : await ts.e(676).then((() => ts(67309)));
          const Os = new ks.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, os, !1, void 0, Cs.type, void 0, null, !1, void 0, Ps);
          Os.externalTextureSamplerBinding = !0;
          const zs = os.createRenderTargetTexture(Cs.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Cs.samplingMode,
            type: Cs.type,
            format: 5
          });
          Os.onEffectCreatedObservable.addOnce((ts => {
            ts.executeWhenCompiled((() => {
              Os.onApply = ss => {
                ss._bindTexture("textureSampler", Cs), ss.setFloat2("scale", 1, 1)
              }, ss.JY()?.postProcessManager.directRender([Os], zs, !0), os.restoreDefaultFramebuffer(), os._releaseTexture(Cs), Os && Os.dispose(), zs._swapAndDie(Cs), Cs.isReady = !0
            }))
          }))
        };
        Os && (Ps ? zs() : ss.onLoadObservable.addOnce(zs))
      }
      static async EncodeTextureToRGBD(ss, Cs) {
        let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Cs.zH().isWebGPU ? await ts.e(695).then((() => ts(67319))) : await ts.e(677).then((() => ts(67317))), await (0, os.d)("rgbdEncode", ss, Cs, ks, 1, 5)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);