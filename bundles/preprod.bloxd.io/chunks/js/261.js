export const id = 261;
export const ids = [261];
export const modules = {
  55393: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      f: () => SV,
      i: () => IV,
      m: () => jV
    });
    var tV = PV(40082),
      pV = PV(41701),
      fV = PV(41695);

    function IV(VV, XV, PV, tV) {
      const pV = fV.t;
      XV.fill(0), VV.gravity.toArray(XV, pV.gravity), VV.colorDead.toArray(XV, pV.colorDead), PV[pV.ramp] = VV.useRampGradients ? 1 : 0;
      const IV = VV.getColorGradients(),
        SV = bV(VV, IV, "colour", tV);
      PV[pV.colorCount] = SV;
      for (let fV = 0; fV < SV; fV++) {
        var gV;
        const VV = IV[kV(IV, fV)];
        XV[pV.colorPositions + fV] = VV.gradient, VV.color1.toArray(XV, pV.color1 + 4 * fV), (null !== (gV = VV.color2) && void 0 !== gV ? gV : VV.color1).toArray(XV, pV.color2 + 4 * fV)
      }
      const jV = VV.getVelocityGradients(),
        ZV = bV(VV, jV, "sw", tV);
      PV[pV.velocityCount] = ZV;
      for (let fV = 0; fV < ZV; fV++) eV(XV, pV.sw + 4 * fV, jV[kV(jV, fV)]);
      const cV = VV.useRampGradients ? VV.getColorRemapGradients() : null,
        LV = bV(VV, cV, "colour remap", tV);
      PV[pV.remapCount] = LV;
      for (let fV = 0; fV < LV; fV++) eV(XV, pV.remap + 4 * fV, cV[kV(cV, fV)])
    }

    function SV() {
      return {
        key: [],
        texels: new Uint8Array(4 * fV.i)
      }
    }
    const gV = [];

    function jV(VV, XV) {
      return ZV(VV, gV), !nV(gV, XV.key) && (XV.key.length = 0, XV.key.push(...gV), XV.key.length > 0 && function(VV, XV) {
        for (let PV = 0; PV < fV.i; PV++) pV.l.GetCurrentGradient(PV / fV.i, VV, ((VV, XV, PV) => {
          tV.Color3.LerpToRef(VV.color, XV.color, PV, cV)
        })), XV[4 * PV] = 255 * cV.r, XV[4 * PV + 1] = 255 * cV.g, XV[4 * PV + 2] = 255 * cV.b, XV[4 * PV + 3] = 255
      }(VV.getRampGradients(), XV.texels), !0)
    }

    function ZV(VV, XV) {
      XV.length = 0;
      const PV = VV.useRampGradients ? VV.getRampGradients() : null;
      if (null !== PV && void 0 !== PV && PV.length) {
        XV.push(PV.length);
        for (const VV of PV) XV.push(VV.gradient, VV.color.r, VV.color.g, VV.color.b)
      }
    }
    const cV = new tV.Color3;

    function bV(VV, XV, PV, tV) {
      return XV ? XV.length > fV.c ? (tV(`particleStops:${PV}`, `GPU particles use the first 2 and last ${fV.c-2} of more than ${fV.c} ${PV} gradient stops (${VV.name})`), fV.c) : XV.length : 0
    }

    function kV(VV, XV) {
      return XV < 2 || VV.length <= fV.c ? XV : VV.length - fV.c + XV
    }
    const LV = new Float32Array(fV.m),
      TV = new Uint32Array(LV.buffer);

    function wV(VV, XV, PV) {
      return IV(VV, LV, TV, PV), XV && nV(TV, XV) ? null : TV.slice()
    }

    function nV(VV, XV) {
      if (VV.length !== XV.length) return !1;
      for (let PV = 0; PV < VV.length; PV++)
        if (VV[PV] !== XV[PV]) return !1;
      return !0
    }

    function eV(VV, XV, PV) {
      var tV;
      VV[XV] = PV.gradient, VV[XV + 1] = PV.factor1, VV[XV + 2] = null !== (tV = PV.factor2) && void 0 !== tV ? tV : PV.factor1
    }
  },
  44253: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = XV * XV * 4,
        pV = VV[0].layers,
        fV = pV * (VV.length - 1) + VV[VV.length - 1].layers,
        IV = new Uint8Array(fV * tV);
      VV.forEach(((XV, PV) => {
        const fV = PV + 1 < VV.length ? Math.min(XV.layers, pV) : XV.layers;
        IV.set(new Uint8Array(XV.pixels.buffer, XV.pixels.byteOffset, fV * tV), PV * pV * tV)
      }));
      const SV = Math.max(1, Math.min(fV, PV || fV));
      if (SV === fV) return [{
        pixels: IV,
        layers: fV
      }];
      const gV = [];
      for (let jV = 0; jV < fV; jV += SV) {
        const VV = Math.min(fV, jV + SV);
        gV.push({
          pixels: IV.slice(jV * tV, VV * tV),
          layers: VV - jV
        })
      }
      return gV
    }
    PV.d(XV, {
      b: () => tV,
      e: () => fV
    });
    const pV = new WeakMap;

    function fV(VV, XV, PV) {
      var tV, fV;
      const IV = null !== (tV = pV.get(VV)) && void 0 !== tV ? tV : new Map;
      pV.set(VV, IV);
      const SV = null !== (fV = IV.get(XV[0])) && void 0 !== fV ? fV : [];
      IV.set(XV[0], SV);
      const gV = SV.find((VV => VV.urls.length === XV.length && VV.urls.every(((VV, PV) => VV === XV[PV]))));
      if (gV) return gV.built;
      const jV = {
        urls: [...XV],
        built: PV()
      };
      return SV.push(jV), jV.built.catch((() => {
        SV.splice(SV.indexOf(jV), 1)
      })), jV.built
    }
  },
  55385: (VV, XV, PV) => {
    function tV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const XV = new Set;
      return (PV, tV) => {
        XV.has(PV) || (XV.add(PV), console.warn(VV + tV))
      }
    }
    PV.d(XV, {
      c: () => tV
    })
  },
  55429: (VV, XV, PV) => {
    PV.d(XV, {
      createLiteRendererAsync: () => AZ,
      liteBabylonBackend: () => QV,
      setPipelineFailureHook: () => SX
    });
    var tV = PV(40082),
      pV = PV(40409),
      fV = PV(40786),
      IV = PV(40141),
      SV = PV(40799);
    class gV extends SV.d {
      constructor() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        super(...XV), this.color = new tV.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: XV[0].xJ().getUniqueId(),
          shaderPath: "color",
          fillMode: 4,
          sideOrientation: null,
          alphaMode: 2,
          forceDepthWrite: !1,
          disableDepthWrite: !1,
          backFaceCulling: !0,
          cullBackFaces: !0,
          depthFunction: 0,
          zOffset: 0,
          zOffsetUnits: 0,
          disableColorWrite: !1,
          getClassName: () => "ShaderMaterial",
          needAlphaBlendingForMesh: VV => VV.visibility < 1 || VV.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const jV = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      ZV = VV => 1 << jV.indexOf(VV),
      cV = ZV("VERTEXCOLOR"),
      bV = ZV("INSTANCES"),
      kV = ZV("THIN_INSTANCES"),
      LV = ZV("INSTANCESCOLOR"),
      TV = ZV("FOG"),
      wV = ZV("LITE_FRONT_LAYER");

    function nV(VV, XV, PV, tV) {
      let pV = 0;
      return VV.isVerticesDataPresent("color") && (pV |= cV), "none" !== XV && (pV |= bV), "thin" === XV && (pV |= kV, VV.isVerticesDataPresent("instanceColor") && (pV |= LV)), tV.fogEnabled && VV.applyFog && 0 !== tV.fogMode && (pV |= TV), PV >= 1 && (pV |= wV), pV
    }

    function eV(VV, XV) {
      VV.updateColor4("color", XV.color, XV.alpha)
    }
    var sV = PV(40723),
      YV = PV(40225);
    var UV = PV(40154),
      CV = PV(40098),
      lV = PV(40708),
      EV = PV(40721),
      OV = PV(40125),
      FV = PV(40134),
      KV = PV(40148);
    const rV = CV.d.GLSL;
    class WV {
      constructor(VV, XV) {
        this.name = VV, this.RT = XV, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.HJ = {
          addOnce: VV => {
            this.disposers.push(VV)
          }
        }, this.uniqueId = XV.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      xJ() {
        return this.RT
      }
      getClassName() {
        return "LiteMaterial"
      }
      freeze() {
        this.checkReadyOnlyOnce = !0
      }
      unfreeze() {
        this.checkReadyOnlyOnce = !1
      }
      markDirty() {}
      get fillMode() {
        return this.model.fillMode
      }
      needAlphaBlendingForMesh(VV) {
        return (0, OV.U)(this.model, VV.visibility, VV.hasVertexAlpha)
      }
      needAlphaTestingForMesh(VV) {
        return (0, OV.X)(this.model, VV.visibility, VV.hasVertexAlpha)
      }
      dispose() {
        (0, YV.n)(this);
        for (const VV of this.disposers.splice(0)) VV()
      }
      get model() {
        return (0, OV.eb)(this)
      }
    }
    const dV = new WeakSet;

    function aV(VV) {
      return dV.has(VV)
    }

    function iV(VV) {
      dV.add(VV)
    }
    const zV = {
      create: (VV, XV) => ((0, UV.o)(VV, new WV(VV.name, XV)), FV.d.defines()),
      write: () => {},
      addFeature: (VV, XV) => {
        const PV = VV.mirror;
        XV.feature === EV.h && XV.state.dirLightCount > 0 && (VV.disableLighting = !0, (0, OV.db)(VV)), "BLOXD_LIGHTING" in XV.defines && (0, YV.m)(PV), XV.feature === lV.e && ((0, sV.i)(XV.state, rV), function(VV, XV) {
          const PV = VV.xJ().QL();
          setTimeout((() => {
            PV.atlasArrays(XV.sources).then((PV => {
              (0, sV.b)(VV, XV, PV.map((VV => ({
                atlas: VV,
                layers: VV.layers
              }))), PV[0].layerWidth, rV)
            })).catch((VV => {
              console.error("Failed to build the atlas's texture arrays", VV)
            }))
          }))
        }(PV, XV.state))
      },
      texture: (VV, XV, PV) => {
        let {
          data: tV,
          sets: pV
        } = PV;
        var fV;
        (iV(VV), tV) && (VV.uvSet = null !== (fV = null === pV || void 0 === pV ? void 0 : pV.coordinatesIndex) && void 0 !== fV ? fV : 0, (0, UV.V)(VV.matrix, null !== pV && void 0 !== pV ? pV : {}))
      },
      cube: iV,
      canvas: (VV, XV, PV) => {
        let {
          width: tV,
          height: pV,
          mipmaps: fV,
          samplingMode: IV = KV.h.trilinear,
          hasAlpha: SV = !1,
          wrap: gV = KV.d.clamp
        } = PV;
        const jV = function(VV) {
            return VV.getContext("2d", {
              willReadFrequently: !0
            }), VV
          }(VV.QL().createCanvas(tV, pV)),
          ZV = new KV.l("2d", {
            kind: "canvas",
            width: tV,
            height: pV,
            canvas: jV
          }, {
            samplingMode: IV,
            wrapU: gV,
            wrapV: gV,
            noMipmap: !fV,
            invertY: !0
          });
        return ZV.hasAlpha = SV, iV(ZV), ZV
      }
    };
    var uV = PV(40243),
      vV = PV(39997);
    class DV {
      constructor(VV, XV, PV) {
        this.engine = VV, this.clearColor = XV, this.ambientColor = PV, this.onBeforeRenderObservable = new vV.b, this.onBeforeCameraRenderObservable = new vV.b, this.onAfterRenderObservable = new vV.b, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.uF = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      QL() {
        return this.engine
      }
      getUniqueId() {
        return ++this.lastId
      }
      getFrameId() {
        return this.frameId
      }
      getAnimationRatio() {
        return this.animationRatio
      }
      addPendingData(VV) {
        this.pending.push(VV)
      }
      removePendingData(VV) {
        const XV = this.pending.indexOf(VV); - 1 !== XV && this.pending.splice(XV, 1)
      }
      getWaitingItemsCount() {
        return this.pending.length
      }
      isReady() {
        return 0 === this.pending.length
      }
      getActiveMeshes() {
        return []
      }
      render() {
        this.frameId++, this.animationRatio = .06 * Math.max(1, Math.min(this.engine.getDeltaTime(), 1e3)), this.draw(), this.onAfterRenderObservable.notifyObservers(this)
      }
    }

    function BV() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const QV = {
      dpV: BV,
      vgV: (VV, XV) => {
        const PV = new DV(VV.engine, tV.c.FromArray(XV.clearColor), tV.Color3.FromArray(XV.ambientColor));
        (0, IV.d)(zV, PV), VV.RT = PV,
          function(VV, XV) {
            const PV = Object.assign((0, uV.h)(VV, "camera"), {
              layerMask: 268435455
            });
            VV.model.nodes.setWorldSource(PV.row, VV.model.view.worldMatrix), VV.camera = XV.activeCamera = PV
          }(VV, PV), (0, pV.l)(VV, ((VV, XV, PV) => (0, fV.g)(VV, XV, PV, SV.d)))
      },
      agV: () => {},
      setBabylonFog: () => {},
      BgV: BV,
      qgV: () => {},
      linesFromArrays: (VV, XV, PV) => (0, fV.g)(VV, XV, PV, gV),
      MT: () => {},
      hgV: BV
    };
    var oV = PV(55480),
      hV = PV(55489),
      qV = PV(55495);
    class GV {
      constructor(VV) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const XV = new Promise((VV => {
          this.refused = VV
        }));
        this.deviceLost = Promise.race([VV, XV]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(VV) {
        (function(VV) {
          const {
            name: XV,
            message: PV
          } = null !== VV && void 0 !== VV ? VV : {};
          return "InvalidStateError" === XV && "string" === typeof PV && PV.startsWith("GPUDevice.")
        })(VV) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: VV.message,
          framesRefused: !0
        }))
      }
    }
    var JV = PV(44253),
      NV = PV(41705);

    function RV(VV) {
      return Math.max(4, 4 * Math.ceil(VV / 4))
    }

    function MV(VV, XV, PV, tV) {
      const pV = VV.createBuffer({
        label: tV,
        size: RV(XV.byteLength),
        usage: PV,
        mappedAtCreation: !0
      });
      return new Uint8Array(pV.getMappedRange(), 0, XV.byteLength).set(new Uint8Array(XV.buffer, XV.byteOffset, XV.byteLength)), pV.unmap(), pV
    }

    function AV(VV, XV) {
      return Math.floor(Math.log2(Math.max(VV, XV))) + 1
    }

    function yV(VV, XV, PV, tV, pV, fV) {
      const IV = VV.createTexture({
          label: fV,
          size: {
            width: PV,
            height: tV,
            depthOrArrayLayers: pV
          },
          format: "rgba8unorm",
          mipLevelCount: AV(PV, tV),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        SV = (XV, PV, tV, fV) => {
          VV.queue.writeTexture({
            texture: IV,
            mipLevel: PV
          }, XV, {
            bytesPerRow: 4 * tV,
            rowsPerImage: fV
          }, {
            width: tV,
            height: fV,
            depthOrArrayLayers: pV
          })
        };
      SV(XV, 0, PV, tV);
      let gV = 1;
      for (const jV of function*(VV, XV, PV, tV) {
          let pV = VV,
            fV = XV,
            IV = PV;
          for (; fV > 1 || IV > 1;) {
            const VV = Math.max(1, fV >> 1),
              XV = Math.max(1, IV >> 1),
              PV = new Uint8Array(VV * XV * tV * 4),
              SV = 4 * fV;
            let gV = 0;
            for (let jV = 0; jV < tV; jV++) {
              const tV = jV * SV * IV;
              for (let jV = 0; jV < XV; jV++) {
                const XV = tV + Math.min(2 * jV, IV - 1) * SV,
                  ZV = tV + Math.min(2 * jV + 1, IV - 1) * SV;
                for (let tV = 0; tV < VV; tV++) {
                  const VV = 4 * Math.min(2 * tV, fV - 1),
                    IV = 4 * Math.min(2 * tV + 1, fV - 1);
                  for (let tV = 0; tV < 4; tV++) PV[gV++] = pV[XV + VV + tV] + pV[XV + IV + tV] + pV[ZV + VV + tV] + pV[ZV + IV + tV] + 2 >> 2
                }
              }
            }
            yield {
              data: PV,
              width: VV,
              height: XV
            }, pV = PV, fV = VV, IV = XV
          }
        }(XV, PV, tV, pV)) SV(jV.data, gV++, jV.width, jV.height);
      return IV
    }
    const xV = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function HV(VV) {
      if (VV.startsWith("data:")) {
        const XV = VV.search(/[;,]/);
        return `data:${XV>5?VV.slice(5,XV):""} URL of ${VV.length} characters`
      }
      return VV.length > 80 ? `${VV.slice(0,80)}...` : VV
    }
    async function mV(VV) {
      const XV = await fetch(VV);
      if (!XV.ok) throw new Error(`${HV(VV)}: ${XV.status} ${XV.statusText}`);
      return createImageBitmap(await XV.blob(), xV)
    }
    async function VX(VV) {
      const XV = await mV(VV),
        PV = new OffscreenCanvas(XV.width, XV.height),
        tV = PV.getContext("2d", {
          willReadFrequently: !0
        });
      if (!tV) throw new Error("No 2D context to decode an image");
      tV.drawImage(XV, 0, 0);
      const {
        data: pV
      } = tV.getImageData(0, 0, XV.width, XV.height);
      return XV.close(), {
        pixels: new Uint8Array(pV.buffer, pV.byteOffset, pV.byteLength),
        width: PV.width,
        height: PV.height
      }
    }

    function XX(VV, XV) {
      return (0, JV.e)(VV, XV.urls, (async () => {
        const PV = await Promise.all(XV.urls.map((async (VV, PV) => {
            var tV, pV, fV, IV, SV;
            return null !== (IV = null !== (pV = null === (fV = XV.pixels) || void 0 === fV ? void 0 : fV[PV]) && void 0 !== pV ? pV : null, SV = XV.layerWidth, tV = null !== IV && void 0 !== IV && IV.byteLength && SV && IV.byteLength % (SV * SV * 4) === 0 ? {
              pixels: IV,
              layerWidth: SV,
              layers: IV.byteLength / (SV * SV * 4)
            } : null) && void 0 !== tV ? tV : await async function(VV) {
              const {
                pixels: XV,
                width: PV
              } = await VX(VV);
              return {
                pixels: XV,
                layerWidth: PV,
                layers: XV.byteLength / (PV * PV * 4)
              }
            }(VV)
          }))),
          tV = PV[0].layerWidth;
        return (0, JV.b)(PV, tV, VV.limits.maxTextureArrayLayers).map(((PV, pV) => {
          let {
            pixels: fV,
            layers: IV
          } = PV;
          return {
            texture: yV(VV, fV, tV, tV, IV, `atlas-${pV}-${HV(XV.urls[0])}`),
            layerWidth: tV,
            layers: IV
          }
        }))
      }))
    }
    const PX = new Map([
        [0, "zero"],
        [1, "one"],
        [768, "src"],
        [769, "one-minus-src"],
        [770, "src-alpha"],
        [771, "one-minus-src-alpha"],
        [772, "dst-alpha"],
        [773, "one-minus-dst-alpha"],
        [774, "dst"],
        [775, "one-minus-dst"],
        [776, "src-alpha-saturated"]
      ]),
      tX = new Map([
        [1, [770, 1, "add"]],
        [2, [770, 771, "add"]],
        [3, [0, 769, "add"]],
        [4, [774, 0, "add"]],
        [5, [770, 769, "add"]],
        [6, [1, 1, "add"]],
        [7, [1, 771, "add"]],
        [8, [1, 771, "add"]],
        [10, [1, 769, "add"]],
        [11, [1, 1, "add"]],
        [14, [1, 771, "add"]],
        [15, [1, 1, "add"]],
        [17, [770, 771, "add"]],
        [18, [1, 1, "min"]],
        [19, [1, 1, "max"]]
      ]);

    function pX(VV) {
      for (const XV of (0, NV.m)(VV))
        if (!tX.has((0, NV.j)(XV))) return !1;
      return !0
    }

    function fX(VV) {
      const XV = tX.get(VV);
      if (!XV) return null;
      const [PV, tV, pV] = XV;
      return {
        srcFactor: PX.get(PV),
        dstFactor: PX.get(tV),
        operation: pV
      }
    }
    let IX = null;

    function SX(VV) {
      IX = VV
    }
    const gX = new WeakSet;

    function jX(VV) {
      return gX.has(VV)
    }

    function ZX(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var fV;
      jX(VV) || (null === (fV = IX) || void 0 === fV || fV(XV, PV, tV, pV))
    }
    class cX {
      constructor(VV) {
        this.resources = VV, this.matrixKey = {
          yc: 0
        }, this.attributesKey = {
          yc: 0
        }, this.inputs = Object.create(null);
        for (let XV = 0; XV < 4; XV++) this.inputs[`world${XV}`] = new LX(this.matrixKey, 16 * XV, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(VV, XV) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, VV, !0), XV && this.resources.vertexBufferCreated(this.attributesKey, XV, !0)
      }
    }
    class bX extends cX {
      constructor(VV, XV, PV) {
        super(VV), this.mesh = XV, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const tV = this.inputs;
        let pV = 0;
        for (const {
            size: IV
          }
          of PV) pV += IV;
        for (const {
            name: IV,
            offset: SV,
            size: gV,
            type: jV
          }
          of PV) tV[IV] = new LX(this.attributesKey, 4 * SV, 4 * pV, gV, !0, jV);
        this.rowStride = pV, VV.cXV.set(XV, this);
        const fV = XV.isVerticesDataPresent;
        XV.isVerticesDataPresent = (VV, PV) => VV in tV || fV.call(XV, VV, PV)
      }
      attach(VV, XV) {
        this.matrices = VV, this.attributes = XV, this.bind(VV, XV), this.mirror(VV, VV.length, VV.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      NXV(VV) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, VV ? 64 * VV : void 0)
      }
      RXV() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(VV, XV) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * VV, 16 * XV)
      }
      attributeRows(VV, XV) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, VV * this.rowStride, XV * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(VV, XV, PV) {
        const tV = this.mesh._thinInstanceDataStorage;
        tV.matrixData = VV, tV.matrixBufferSize = XV, tV.worldMatrices = null, tV.instancesCount = PV
      }
    }
    class kX extends cX {
      constructor(VV, XV, PV) {
        var tV, pV, fV, IV;
        super(VV), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (tV = null === PV || void 0 === PV ? void 0 : PV.interleavedKinds) && void 0 !== tV ? tV : null, this.offsets = null !== (pV = null === PV || void 0 === PV ? void 0 : PV.interleavedOffsets) && void 0 !== pV ? pV : [], this.rowStride = null !== (fV = null === PV || void 0 === PV ? void 0 : PV.interleavedRowStride) && void 0 !== fV ? fV : 0, null === (IV = this.layout) || void 0 === IV || IV.forEach(((VV, XV) => {
          this.inputs[VV] = new LX(this.attributesKey, 4 * this.offsets[XV], 4 * this.rowStride, PV.strides[VV])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), VV.batchUploads.set(XV, this), XV.HJ.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(VV) {
        const XV = this.packedBatch;
        return XV.renderSelf ? 0 === VV ? this.packedSource : XV.instances[VV - 1] : XV.instances[VV]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(VV, XV, PV, tV) {
        const pV = (XV.renderSelf ? 1 : 0) + XV.rows.length;
        if (this.frame = tV, this.count = pV, this.packedSource = VV, this.packedBatch = XV, 0 === pV) return;
        if (VV.getWorldMatrix(), 16 * pV > this.matrices.length) {
          let VV = this.matrices.length / 16;
          for (; VV < pV;) VV *= 2;
          this.matrices = new Float32Array(16 * VV), this.attributes &&= new Float32Array(VV * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let fV = 0;
        XV.renderSelf && this.packRow(fV++, VV, XV.row, PV);
        for (let IV = 0; IV < XV.rows.length; IV++) this.packRow(fV++, XV.instances[IV], XV.rows[IV], PV);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * pV), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, pV * this.rowStride)
      }
      packRow(VV, XV, PV, tV) {
        const pV = this.matrices;
        if (PV < 0) pV.set(XV.getWorldMatrix().m, 16 * VV);
        else
          for (let jV = 0; jV < 16; jV++) pV[16 * VV + jV] = tV[16 * PV + jV];
        const fV = this.attributes;
        if (!fV) return;
        const IV = XV.uR,
          SV = this.layout;
        for (let jV = 0; jV < SV.length; jV++) {
          var gV;
          const XV = null !== (gV = IV[SV[jV]]) && void 0 !== gV ? gV : 0,
            PV = VV * this.rowStride + this.offsets[jV];
          XV.toArray ? XV.toArray(fV, PV) : XV.copyToArray ? XV.copyToArray(fV, PV) : fV[PV] = XV
        }
      }
    }
    class LX {
      constructor(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = VV, this.byteOffset = XV, this.byteStride = PV, this.size = tV, this.instanced = pV, this.type = fV, this.normalized = IV
      }
      getBuffer() {
        return this.key
      }
      getSize() {
        return this.size
      }
      getIsInstanced() {
        return this.instanced
      }
    }
    const TX = "CANVAS_ALPHA_ONE",
      wX = `override ${TX}: bool = false;`,
      nX = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function eX(VV, XV, PV) {
      var tV;
      let pV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nX;
      const IV = null !== (tV = XV._colorFormat) && void 0 !== tV ? tV : "bgra8unorm",
        SV = pV ? 15 : 0;
      return PV ? {
        ...VV,
        targets: [{
          format: IV,
          blend: {
            color: PV,
            alpha: fV
          },
          writeMask: SV
        }]
      } : {
        ...VV,
        constants: {
          ...VV.constants,
          [TX]: 1
        },
        targets: [{
          format: IV,
          writeMask: SV
        }]
      }
    }

    function sX(VV, XV) {
      VV._renderables.push(XV)
    }

    function YX(VV) {
      return VV._device
    }

    function UX(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = VV._frameGraph) || void 0 === PV ? void 0 : PV._tasks) && void 0 !== XV ? XV : []
    }

    function CX(VV) {
      return VV._currentEncoder
    }

    function lX(VV) {
      return VV.createBindGroupLayout({
        label: "lite-scene-equivalent",
        entries: [{
          binding: 0,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      })
    }
    const EX = "greater-equal",
      OX = 2e5,
      FX = 1e5,
      KX = new WeakMap;

    function rX(VV, XV) {
      let PV = KX.get(VV);
      if (!PV) {
        PV = {
          module: VV.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, KX.set(VV, PV)
      }
      const tV = `${XV._colorFormat}|${XV._depthStencilFormat}|${XV._sampleCount}`;
      let pV = PV.pipelines.get(tV);
      if (!pV) {
        var fV;
        const {
          module: IV
        } = PV;
        pV = VV.createRenderPipeline({
          label: `placeholder ${tV}`,
          layout: VV.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: IV,
            entryPoint: "v"
          },
          fragment: {
            module: IV,
            entryPoint: "f",
            targets: [{
              format: null !== (fV = XV._colorFormat) && void 0 !== fV ? fV : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: XV._depthStencilFormat ? {
            format: XV._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: XV._sampleCount
          }
        }), PV.pipelines.set(tV, pV)
      }
      return pV
    }

    function WX(VV, XV, PV) {
      const tV = XV.eye,
        pV = XV.viewMatrix;
      VV[0] = tV[0] + pV[2] * PV, VV[1] = tV[1] + pV[6] * PV, VV[2] = tV[2] + pV[10] * PV
    }
    var dX = PV(40849),
      aX = PV(55385),
      iX = PV(40112),
      zX = PV(39081),
      uX = PV(41729);
    const vX = Math.PI,
      DX = vX / 1.95,
      BX = [5e-4 / 94, 125e-7, 5e-4 / 18],
      QX = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((VV => {
        let [XV, PV] = VV;
        return .434 * vX * Math.pow(2 * vX / XV, 2) * PV
      }));

    function oX(VV, XV, PV) {
      const {
        up: tV,
        mieDirectionalG: pV
      } = VV, fV = 1 - GX(1 - Math.exp(XV[1] / 45e4), 0, 1), IV = VV.rayleigh - (1 - fV), SV = Math.hypot(XV[0], XV[1], XV[2]), gV = SV > 0 ? 1 / SV : 0, jV = PV.sunDir;
      for (let kV = 0; kV < 3; kV++) jV[kV] = XV[kV] * gV;
      const ZV = jV[0] * tV[0] + jV[1] * tV[1] + jV[2] * tV[2],
        cV = 1e3 * Math.max(0, 1 - Math.exp(-(DX - Math.acos(GX(ZV, -1, 1))) / 1.5));
      PV.sunE = cV;
      const bV = .2 * VV.turbidity * 1e-17 * VV.mieCoefficient;
      for (let kV = 0; kV < 3; kV++) {
        const VV = BX[kV] * IV,
          XV = QX[kV] * bV,
          tV = cV / (VV + XV);
        PV.inScatterR[kV] = VV * tV, PV.inScatterM[kV] = XV * tV, PV.extinctionBeta[kV] = 8400 * VV + 1250 * XV
      }
      return PV.sunsetMix = GX(Math.pow(1 - ZV, 5), 0, 1), PV.sunDiscE = 19e3 * cV, PV.mieScale = (1 - pV * pV) / (4 * vX), PV.mieBase = 1 + pV * pV, PV.mieSlope = 2 * pV, PV
    }
    const hX = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const qX = 1 / function(VV) {
      const {
        A: XV,
        B: PV,
        C: tV,
        D: pV,
        E: fV,
        F: IV
      } = hX;
      return (VV * (XV * VV + tV * PV) + pV * fV) / (VV * (XV * VV + PV) + pV * IV) - fV / IV
    }(1e3);

    function GX(VV, XV, PV) {
      return Math.min(Math.max(VV, XV), PV)
    }
    const JX = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      NX = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${JX};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      RX = NX.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function MX(VV, XV) {
      return XV ? `${XV}${VV[0].toUpperCase()}${VV.slice(1)}` : VV
    }

    function AX(VV) {
      return NX.replace(new RegExp(`\\b(${RX.join("|")})\\b`, "g"), (XV => MX(XV, VV)))
    }

    function yX(VV, XV, PV) {
      return {
        position: XV,
        exposure: `${VV}.exposure`,
        turbidity: `${VV}.turbidity`,
        rayleigh: `${VV}.rayleigh`,
        zenithOffset: `${VV}.zenithOffset`,
        tint: PV
      }
    }
    const xX = [128, 64],
      HX = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function mX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !tV;
      const fV = VV => MX(VV, tV),
        {
          position: IV,
          exposure: SV,
          turbidity: gV,
          rayleigh: jV,
          zenithOffset: ZV,
          tint: cV
        } = XV,
        bV = `let radiance = ${fV("earthSkyRadiance")}(${fV("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${ZV}), ${VV}.sun, ${VV}.up, ${gV}, ${jV}, ${VV}.mieStrength, ${VV}.mieFocus));`;
      if (!pV) return `\tlet toSky = ${IV} - ${VV}.viewFrom;\n\t${bV}\n\t${PV} = ${fV("earthSkyColour")}(radiance, ${SV}) * ${cV};\n`;
      const [kV, LV] = xX, {
        texture: TV,
        sampler: wV
      } = !0 === pV ? HX : pV;
      return `\tlet toSky = ${IV} - ${VV}.viewFrom;\n\tlet cosTheta = dot(toSky, ${VV}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${ZV};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${VV}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${TV}, ${wV}, (uv * vec2f(${kV-1}.0, ${LV-1}.0) + 0.5) / vec2f(${kV}.0, ${LV}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${fV("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${bV}\n\t\tlutColour = ${fV("earthSkyColour")}(radiance, ${SV});\n\t}\n\t${PV} = lutColour * ${cV};\n`
    }

    function VP(VV, XV) {
      return `fn ${VV}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${XV}.y;\n\tlet fogEnd = ${XV}.z;\n\tlet fogDensity = ${XV}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${XV}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${XV}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${XV}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var XP = PV(8121);
    const PP = new Map([
      ["float", {
        wgsl: "f32",
        align: 1,
        floats: 1
      }],
      ["vec2", {
        wgsl: "vec2f",
        align: 2,
        floats: 2
      }],
      ["vec3", {
        wgsl: "vec3f",
        align: 4,
        floats: 3
      }],
      ["vec4", {
        wgsl: "vec4f",
        align: 4,
        floats: 4
      }],
      ["mat4", {
        wgsl: "mat4x4f",
        align: 4,
        floats: 16
      }]
    ]);

    function tP(VV, XV) {
      const PV = new Map;
      let tV = 0;
      const pV = [],
        fV = [],
        IV = [];
      for (const jV of XV) {
        var SV, gV;
        const XV = null !== (SV = jV.type.trim().split(/\s+/).pop()) && void 0 !== SV ? SV : jV.type,
          ZV = PP.get(XV);
        if (!ZV) throw new Error(`Lite: no uniform layout for ${jV.name}: ${jV.type}`);
        const cV = null !== (gV = jV.arraySize) && void 0 !== gV ? gV : 0,
          bV = cV ? 4 : ZV.align;
        tV = Math.ceil(tV / bV) * bV;
        const kV = cV ? 4 * Math.ceil(ZV.floats / 4) : ZV.floats;
        if (PV.set(jV.name, {
            offset: tV,
            floats: ZV.floats,
            arraySize: cV,
            stride: kV
          }), cV && ZV.floats <= 2) {
          const XV = `${VV}_${IV.length}_strided`;
          fV.push(`struct ${XV} {\n\t@size(16) el: ${ZV.wgsl},\n}`), IV.push(jV.name), pV.push(`\t@align(16) ${jV.name}: array<${XV}, ${cV}>,`)
        } else cV ? pV.push(`\t@align(16) ${jV.name}: array<${ZV.wgsl}, ${cV}>,`) : pV.push(`\t${jV.name}: ${ZV.wgsl},`);
        tV += cV ? kV * cV : ZV.floats
      }
      return {
        slots: PV,
        floats: Math.max(4, 4 * Math.ceil(tV / 4)),
        wgsl: `${fV.join("\n")}\nstruct ${VV} {\n${pV.join("\n")}\n}\n`,
        stridedArrays: IV
      }
    }
    const pP = [{
        name: "fogColour",
        type: "vec3"
      }, {
        name: "sunOpacity",
        type: "float"
      }, {
        name: "skyLightColour",
        type: "vec3"
      }, {
        name: "moonOpacity",
        type: "float"
      }, {
        name: "ambientLightColour",
        type: "vec3"
      }, {
        name: "starOpacity",
        type: "float"
      }],
      fP = "BloxdSpSkyUniforms",
      IP = [{
        name: "viewFrom",
        type: "vec3"
      }, {
        name: "zenithOffset",
        type: "vec3"
      }, {
        name: "up",
        type: "vec3"
      }, {
        name: "sun",
        type: "vec3"
      }, {
        name: "tint",
        type: "vec3"
      }, {
        name: "exposure",
        type: "float"
      }, {
        name: "turbidity",
        type: "float"
      }, {
        name: "rayleigh",
        type: "float"
      }, {
        name: "mieStrength",
        type: "float"
      }, {
        name: "mieFocus",
        type: "float"
      }, {
        name: "fogOn",
        type: "float"
      }, {
        name: "boxCentre",
        type: "vec3"
      }, {
        name: "boxHalf",
        type: "float"
      }, {
        name: "clear",
        type: "vec3"
      }, {
        name: "kind",
        type: "float"
      }, {
        name: "cubeMatrix",
        type: "mat4"
      }, {
        name: "cubeLevel",
        type: "float"
      }, {
        name: "cubeOppositeZ",
        type: "float"
      }, {
        name: "cubeLuminance",
        type: "float"
      }, {
        name: "fogInfos",
        type: "vec4"
      }, ...pP],
      SP = tP(fP, [...IP, {
        name: "sunDir",
        type: "vec3"
      }]),
      gP = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      jP = 0,
      ZP = 1,
      cP = 2,
      bP = "bloxdSpSky",
      kP = "bloxdSpScatter",
      LP = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function TP(VV, XV) {
      const PV = `${zX.j}.lit != 0u`,
        tV = {
          ...XV,
          luminance: `${VV}.exposure`,
          turbidity: `${VV}.turbidity`,
          rayleigh: `${VV}.rayleigh`,
          yCameraOffset: `${VV}.zenithOffset.y`,
          fogColour: `${VV}.fogColour`,
          sunOpacity: `${VV}.sunOpacity`,
          moonOpacity: `${VV}.moonOpacity`,
          starOpacity: `${VV}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${VV}.skyLightColour, ${PV})`,
          ambientLightColour: `select(vec3f(1.0), ${VV}.ambientLightColour, ${PV})`
        };
      return `BloxdSkyIn(${LP.map((VV=>tV[VV])).join(", ")})`
    }

    function wP(VV, XV, PV) {
      const tV = function(VV, XV) {
          return {
            position: `${VV}.position`,
            exposure: `${VV}.luminance`,
            turbidity: `${VV}.turbidity`,
            rayleigh: `${VV}.rayleigh`,
            zenithOffset: `vec3f(${XV}.zenithOffset.x, ${VV}.yCameraOffset, ${XV}.zenithOffset.z)`,
            tint: `${VV}.tint`
          }
        }("bloxdSpIn", VV),
        pV = yX(VV, tV.position, tV.tint),
        fV = Object.keys(tV).filter((VV => tV[VV] !== pV[VV])).map((VV => `all(vec3f(${tV[VV]}) == vec3f(${pV[VV]}))`)),
        IV = mX(VV, pV, "let bloxdSpPlain", !0 === PV ? "" : XV, PV);
      return `fn ${XP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${fV.join(" && ")}) {\n${IV.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${mX(VV,tV,"let bloxdSpColour",XV)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const nP = "bloxdSpSkyPixel";

    function eP(VV, XV) {
      return VV ? `\n\t${nP} = ${XV};\n` : ""
    }
    const sP = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${bP}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${bP}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${bP}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${bP}.cubeLevel;\n`;

    function YP(VV, XV) {
      if (!VV) return "";
      const PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!XV) return `fn ${XP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${XP.d}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${PV}`;
      const tV = zX.g,
        pV = zX.u,
        fV = bP;
      return `${SP.wgsl}@group(${tV}) @binding(${pV.lookup}) var ${gP.texture}: texture_2d<f32>;\n@group(${tV}) @binding(${pV.lookupSampler}) var ${gP.sampler}: sampler;\n@group(${tV}) @binding(${pV.uniform}) var<uniform> ${fV}: ${fP};\n@group(${tV}) @binding(${pV.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${tV}) @binding(${pV.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${nP}: vec2f;\n${AX(kP)}${VP("bloxdSpSkyFog",`${fV}.fogInfos`)}\n${wP(bP,kP,gP)}${PV}fn ${XP.d}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${fV}.kind == ${ZP}.0) {\n${function(VV){return`\t\tlet bloxdSpFrom = ${bP}.viewFrom - ${bP}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${bP}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${bP}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${TP(bP,{position:`${bP}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:nP,tint:`${bP}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${VV}(bloxdSpIn).colour;\n`}(VV)}\t}\n\tif (${fV}.kind == ${cP}.0) {\n${sP}\t}\n\treturn ${fV}.clear;\n}\n`
    }
    const UP = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function CP(VV, XV) {
      const PV = new Map(XV),
        tV = [],
        pV = [],
        fV = () => 0 === pV.length || pV[pV.length - 1].active;
      let IV = null;
      const SV = () => {
        const VV = [...PV].filter((VV => {
            let [, XV] = VV;
            return !0 !== XV
          })),
          XV = VV.map((VV => {
            let [XV] = VV;
            return XV
          })).join("|");
        IV = VV.length ? new RegExp(`\\b(${XV})\\b`, "g") : null
      };
      SV();
      for (const gV of VV.split("\n")) {
        const VV = UP.exec(gV);
        if (!VV) {
          fV() && tV.push(IV ? lP(gV, IV, PV) : gV);
          continue
        }
        const XV = VV[1],
          jV = VV[2].trim();
        if ("ifdef" === XV || "ifndef" === XV || "if" === XV) {
          const VV = fV(),
            tV = "if" === XV ? EP(jV, PV) : PV.has(jV) === ("ifdef" === XV);
          pV.push({
            active: VV && tV,
            parentActive: VV,
            taken: tV
          })
        } else if ("elif" === XV || "else" === XV) {
          const VV = pV[pV.length - 1];
          if (!VV) throw new Error(`#${XV} without #if`);
          const tV = !VV.taken && ("else" === XV || EP(jV, PV));
          VV.active = VV.parentActive && tV, VV.taken = VV.taken || tV
        } else if ("endif" === XV) {
          if (!pV.pop()) throw new Error("#endif without #if")
        } else if (fV()) {
          const [VV, ...tV] = jV.split(/\s+/);
          "undef" === XV ? PV.delete(VV) : PV.set(VV, !tV.length || tV.join(" ")), SV()
        }
      }
      if (pV.length) throw new Error("Unterminated #if");
      return tV.join("\n")
    }

    function lP(VV, XV, PV) {
      return VV.replace(XV, (VV => {
        const XV = PV.get(VV);
        return "string" === typeof XV ? XV : VV
      }))
    }

    function EP(VV, XV) {
      var PV;
      const tV = null !== (PV = VV.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== PV ? PV : [];
      let pV = 0;
      const fV = () => tV[pV],
        IV = () => tV[pV++],
        SV = VV => {
          const PV = /^\d/.test(VV) ? VV : XV.get(VV);
          return "string" === typeof PV ? parseInt(PV) : Number.NaN
        },
        gV = () => {
          const VV = IV();
          if ("!" === VV) return !gV();
          if ("(" === VV) {
            const VV = ZV();
            return IV(), VV
          }
          if ("defined" === VV) {
            const VV = "(" === fV();
            VV && IV();
            const PV = IV();
            return VV && IV(), XV.has(PV)
          }
          const PV = fV();
          if ("==" === PV || "!=" === PV || ">" === PV || "<" === PV || ">=" === PV || "<=" === PV) {
            IV();
            const XV = SV(VV),
              tV = SV(IV());
            if (Number.isNaN(XV) || Number.isNaN(tV)) return !1;
            switch (PV) {
              case "==":
                return XV === tV;
              case "!=":
                return XV !== tV;
              case ">":
                return XV > tV;
              case "<":
                return XV < tV;
              case ">=":
                return XV >= tV;
              default:
                return XV <= tV
            }
          }
          return XV.has(VV)
        },
        jV = () => {
          let VV = gV();
          for (;
            "&&" === fV();) {
            IV();
            const XV = gV();
            VV = VV && XV
          }
          return VV
        },
        ZV = () => {
          let VV = jV();
          for (;
            "||" === fV();) {
            IV();
            const XV = jV();
            VV = VV || XV
          }
          return VV
        },
        cV = ZV();
      if (pV !== tV.length) throw new Error(`Cannot evaluate #if ${VV}`);
      return cV
    }
    var OP = PV(40211),
      FP = PV(40325),
      KP = PV(40329);
    const rP = 32,
      WP = [10, 3, 10],
      dP = [21, 7, 21],
      aP = dP[0] * dP[1] * dP[2],
      iP = 0,
      zP = 1,
      uP = 2,
      vP = 3,
      DP = 64,
      BP = 512,
      QP = 4 * aP,
      oP = 1536,
      hP = QP + aP * oP,
      qP = 1073741824,
      GP = hP + 1;

    function JP(VV, XV) {
      const PV = VV % XV;
      return PV < 0 ? PV + XV : PV
    }

    function NP(VV, XV, PV) {
      return tV = JP(VV, dP[0]), pV = JP(XV, dP[1]), fV = JP(PV, dP[2]), tV + dP[0] * (pV + dP[1] * fV);
      var tV, pV, fV
    }

    function RP(VV, XV, PV) {
      return VV + 8 * (XV + 8 * PV)
    }

    function MP(VV, XV, PV) {
      return VV + 4 * (XV + 4 * PV)
    }
    const AP = 65535,
      yP = 0,
      xP = 1,
      HP = 2,
      mP = 3;

    function Vt(VV) {
      return Math.ceil(VV * VV / 32)
    }
    const Xt = 8192,
      Pt = 1 << 18,
      tt = 65536,
      pt = 294912,
      ft = 128,
      It = 4096,
      St = 16,
      gt = 16385,
      jt = 81921,
      Zt = 147457,
      ct = 4194304;
    const bt = [0, 0, 0],
      kt = [0, 0, 0];

    function Lt(VV, XV, PV, tV) {
      ! function(VV, XV, PV) {
        const [tV, pV, fV] = [VV[0], VV[1], VV[2]];
        let IV, SV, gV;
        Math.abs(pV) < .99 ? (IV = fV, SV = 0, gV = -tV) : (IV = -pV, SV = tV, gV = 0);
        const jV = Math.hypot(IV, SV, gV);
        XV[0] = IV / jV, XV[1] = SV / jV, XV[2] = gV / jV, PV[0] = pV * XV[2] - fV * XV[1], PV[1] = fV * XV[0] - tV * XV[2], PV[2] = tV * XV[1] - pV * XV[0]
      }(tV, bt, kt);
      const pV = 1 / 32;
      for (const [fV, IV] of [
          [0, bt],
          [4, kt]
        ]) {
        for (let PV = 0; PV < 3; PV++) VV[XV + fV + PV] = IV[PV] * pV;
        VV[XV + fV + 3] = -(IV[0] * PV[0] + IV[1] * PV[1] + IV[2] * PV[2]) * pV
      }
    }
    class Tt {
      constructor() {
        this.words = new Uint32Array(Zt), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      sc(VV, XV) {
        this.parts = 0, this.refs = 0, this.view = VV, this.viewAt = XV;
        const PV = VV[XV + 1] * VV[XV + 6] - VV[XV + 2] * VV[XV + 5],
          tV = VV[XV + 2] * VV[XV + 4] - VV[XV] * VV[XV + 6],
          pV = VV[XV] * VV[XV + 5] - VV[XV + 1] * VV[XV + 4],
          fV = Math.hypot(PV, tV, pV) || 1;
        this.light[0] = PV / fV, this.light[1] = tV / fV, this.light[2] = pV / fV
      }
      add(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= It || ! function(VV, XV, PV) {
            const tV = VV[XV],
              pV = VV[XV + 1],
              fV = VV[XV + 2],
              IV = VV[XV + 3],
              SV = VV[XV + 4],
              gV = VV[XV + 5],
              jV = VV[XV + 6],
              ZV = VV[XV + 7],
              cV = VV[XV + 8],
              bV = VV[XV + 9],
              kV = VV[XV + 10],
              LV = VV[XV + 11],
              TV = VV[XV + 12],
              wV = VV[XV + 13],
              nV = VV[XV + 14],
              eV = VV[XV + 15],
              sV = tV * gV - pV * SV,
              YV = tV * jV - fV * SV,
              UV = tV * ZV - IV * SV,
              CV = pV * jV - fV * gV,
              lV = pV * ZV - IV * gV,
              EV = fV * ZV - IV * jV,
              OV = cV * wV - bV * TV,
              FV = cV * nV - kV * TV,
              KV = cV * eV - LV * TV,
              rV = bV * nV - kV * wV,
              WV = bV * eV - LV * wV,
              dV = kV * eV - LV * nV,
              aV = sV * dV - YV * WV + UV * rV + CV * KV - lV * FV + EV * OV;
            if (!(Math.abs(aV) > 1e-12)) return !1;
            const iV = 1 / aV;
            return PV[0] = (gV * dV - jV * WV + ZV * rV) * iV, PV[1] = (fV * WV - pV * dV - IV * rV) * iV, PV[2] = (wV * EV - nV * lV + eV * CV) * iV, PV[3] = (kV * lV - bV * EV - LV * CV) * iV, PV[4] = (jV * KV - SV * dV - ZV * FV) * iV, PV[5] = (tV * dV - fV * KV + IV * FV) * iV, PV[6] = (nV * UV - TV * EV - eV * YV) * iV, PV[7] = (cV * EV - kV * UV + LV * YV) * iV, PV[8] = (SV * WV - gV * KV + ZV * OV) * iV, PV[9] = (pV * KV - tV * WV - IV * OV) * iV, PV[10] = (TV * lV - wV * UV + eV * sV) * iV, PV[11] = (bV * UV - cV * lV - LV * sV) * iV, PV[12] = (gV * FV - SV * rV - jV * OV) * iV, PV[13] = (tV * rV - pV * FV + fV * OV) * iV, PV[14] = (wV * YV - TV * CV - nV * sV) * iV, PV[15] = (cV * CV - bV * YV + kV * sV) * iV, !0
          }(XV, PV, this.inverse)) return;
        const {
          view: tV,
          viewAt: pV
        } = this, fV = PV;
        let IV = 1 / 0,
          SV = 1 / 0,
          gV = -1 / 0,
          jV = -1 / 0,
          ZV = -1 / 0;
        const [cV, bV, kV] = this.light;
        for (let UV = 0; UV < 8; UV++) {
          const PV = 1 & UV ? VV.hi[0] : VV.lo[0],
            LV = 2 & UV ? VV.hi[1] : VV.lo[1],
            TV = 4 & UV ? VV.hi[2] : VV.lo[2],
            wV = PV * XV[fV] + LV * XV[fV + 4] + TV * XV[fV + 8] + XV[fV + 12],
            nV = PV * XV[fV + 1] + LV * XV[fV + 5] + TV * XV[fV + 9] + XV[fV + 13],
            eV = PV * XV[fV + 2] + LV * XV[fV + 6] + TV * XV[fV + 10] + XV[fV + 14],
            sV = tV[pV] * wV + tV[pV + 1] * nV + tV[pV + 2] * eV + tV[pV + 3],
            YV = tV[pV + 4] * wV + tV[pV + 5] * nV + tV[pV + 6] * eV + tV[pV + 7];
          IV = Math.min(IV, sV), SV = Math.min(SV, YV), gV = Math.max(gV, sV), jV = Math.max(jV, YV), ZV = Math.max(ZV, cV * wV + bV * nV + kV * eV)
        }
        if (gV < -1 || jV < -1 || IV >= 1 || SV >= 1) return;
        const LV = this.parts++,
          TV = this.rects;
        TV[4 * LV] = wt(IV), TV[4 * LV + 1] = wt(SV), TV[4 * LV + 2] = wt(gV), TV[4 * LV + 3] = wt(jV);
        const wV = this.inverse,
          {
            cell: nV,
            dims: eV,
            lo: sV
          } = VV,
          YV = jt + LV * St;
        for (let UV = 0; UV < 3; UV++) this.floats[YV + 4 * UV] = wV[UV] / nV, this.floats[YV + 4 * UV + 1] = wV[4 + UV] / nV, this.floats[YV + 4 * UV + 2] = wV[8 + UV] / nV, this.floats[YV + 4 * UV + 3] = (wV[12 + UV] - sV[UV]) / nV;
        this.words[YV + 12] = VV.at, this.floats[YV + 13] = ZV + .001 * (1 + Math.abs(ZV)), this.words[YV + 14] = eV[0] | eV[1] << 8 | eV[2] << 16
      }
      finish() {
        const VV = ft,
          {
            counts: XV,
            rects: PV,
            words: tV
          } = this;
        XV.fill(0);
        let pV = 0,
          fV = 0;
        for (; fV < this.parts; fV++) {
          const tV = 4 * fV,
            IV = (PV[tV + 2] - PV[tV] + 1) * (PV[tV + 3] - PV[tV + 1] + 1);
          if (pV + IV > 65536) break;
          pV += IV;
          for (let pV = PV[tV + 1]; pV <= PV[tV + 3]; pV++)
            for (let fV = PV[tV]; fV <= PV[tV + 2]; fV++) XV[pV * VV + fV]++
        }
        let IV = 0;
        for (let gV = 0; gV < 16384; gV++) tV[gV] = IV, IV += XV[gV], XV[gV] = tV[gV];
        tV[16384] = IV;
        for (let gV = 0; gV < fV; gV++) {
          const pV = 4 * gV;
          for (let fV = PV[pV + 1]; fV <= PV[pV + 3]; fV++)
            for (let IV = PV[pV]; IV <= PV[pV + 2]; IV++) tV[gt + XV[fV * VV + IV]++] = gV
        }
        const SV = this.floats;
        for (let gV = 0; gV < 16384; gV++) {
          const VV = gt + tV[gV],
            XV = VV + Math.min(tV[gV + 1] - tV[gV], 64);
          for (let PV = VV + 1; PV < XV; PV++) {
            const XV = tV[PV],
              pV = SV[81934 + XV * St];
            let fV = PV - 1;
            for (; fV >= VV && SV[81934 + tV[fV] * St] < pV; fV--) tV[fV + 1] = tV[fV];
            tV[fV + 1] = XV
          }
        }
        this.refs = pV
      }
    }

    function wt(VV) {
      return Math.min(127, Math.max(0, Math.floor((.5 * VV + .5) * ft)))
    }

    function nt(VV, XV, PV, tV, pV) {
      for (let fV = 0; fV < 4; fV++)
        for (let IV = 0; IV < 4; IV++) pV[4 * fV + IV] = VV[XV + 4 * fV] * PV[tV + IV] + VV[XV + 4 * fV + 1] * PV[tV + 4 + IV] + VV[XV + 4 * fV + 2] * PV[tV + 8 + IV] + VV[XV + 4 * fV + 3] * PV[tV + 12 + IV]
    }

    function et(VV, XV, PV, tV, pV) {
      const fV = VV[0] - XV,
        IV = VV[1] - PV,
        SV = VV[2] - tV,
        gV = VV[3] - XV,
        jV = VV[4] - PV,
        ZV = VV[5] - tV,
        cV = VV[6] - XV,
        bV = VV[7] - PV,
        kV = VV[8] - tV;
      if (Math.min(fV, gV, cV) > pV || Math.max(fV, gV, cV) < -pV) return !1;
      if (Math.min(IV, jV, bV) > pV || Math.max(IV, jV, bV) < -pV) return !1;
      if (Math.min(SV, ZV, kV) > pV || Math.max(SV, ZV, kV) < -pV) return !1;
      const LV = gV - fV,
        TV = jV - IV,
        wV = ZV - SV,
        nV = cV - gV,
        eV = bV - jV,
        sV = kV - ZV,
        YV = TV * sV - wV * eV,
        UV = wV * nV - LV * sV,
        CV = LV * eV - TV * nV;
      if (Math.abs(YV * fV + UV * IV + CV * SV) > pV * (Math.abs(YV) + Math.abs(UV) + Math.abs(CV))) return !1;
      const lV = [LV, TV, wV, nV, eV, sV, fV - cV, IV - bV, SV - kV];
      for (let EV = 0; EV < 3; EV++) {
        const VV = lV[3 * EV],
          XV = lV[3 * EV + 1],
          PV = lV[3 * EV + 2];
        for (let tV = 0; tV < 3; tV++) {
          const LV = 0 === tV ? 0 : 1 === tV ? PV : -XV,
            TV = 0 === tV ? -PV : 1 === tV ? 0 : VV,
            wV = 0 === tV ? XV : 1 === tV ? -VV : 0,
            nV = LV * fV + TV * IV + wV * SV,
            eV = LV * gV + TV * jV + wV * ZV,
            sV = LV * cV + TV * bV + wV * kV,
            YV = pV * (Math.abs(LV) + Math.abs(TV) + Math.abs(wV));
          if (Math.min(nV, eV, sV) > YV || Math.max(nV, eV, sV) < -YV) return !1
        }
      }
      return !0
    }
    const st = new Float32Array(1);
    new Uint32Array(st.buffer);
    var Yt = PV(41737);

    function Ut(VV) {
      const [XV, PV, tV] = Yt.r;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${VV.group}) @binding(${VV.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${XV-1}, ${PV-1}, ${tV-1});\n}\n`
    }

    function Ct(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pV, fV, IV] = dP, [SV, gV, jV] = WP, ZV = Math.log2(rP), cV = tV ? "var<private> bloxdSpCrossed: bool;\n" : "", bV = tV ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${VV.group}) @binding(${VV.Hb}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${VV.group}) @binding(${VV.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${PV?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${cV}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${xP}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${HP}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${PV?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${mP}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${pV}, ${fV}, ${IV});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${pV} * (s.y + ${fV} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${SV}, ${gV}, ${jV}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${ZV}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${vP}u) {\n\t\treturn named && state == ${uP}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${QP}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${hP}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${XV?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${XV?`\t\tif (exits && step > 0 && step % ${Ot} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${ZV}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${iP}u || kind == ${zP}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${uP}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${QP}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${bV}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const lt = {
      group: 0,
      uniform: 0,
      Hb: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Et() {
      const VV = lt;
      return `${Ut(VV)}${Ct(VV,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${Yt.c}>,\n}\n@group(${VV.group}) @binding(${VV.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${VV.group}) @binding(${VV.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${Yt.l})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${Yt.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${Yt.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Ot = 2;
    const Ft = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function Kt(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const tV = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${XV.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        pV = "trace" === PV || "lit" === PV,
        fV = "maskEdge" === PV ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        IV = pV ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${XV.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${XV.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===PV?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${fV};\n`,
        SV = VV.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${pV?function(){const[VV,XV,PV]=Yt.r;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${VV}.0, ${XV}.0, ${PV}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${IV}}\n` : "",
        gV = VV.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${XV.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${XV.renderOffset});\n}\n${function(VV){const[XV,PV,tV]=Yt.r;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${XV}.0, ${PV}.0, ${tV}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${VV.eyePosition} - vec3f(bloxdSpLo - ${VV.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${VV.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(XV)}` : "";
      return `${tV}${SV}${gV}`
    }
    const rt = "bloxdSpOwnTexture";

    function Wt(VV) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${VV.texture}) - 1u)))`
    }
    const dt = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((VV => {
        const XV = (VV, XV) => 0 === VV ? `-bloxdSpStep.${XV}` : 1 === VV ? "0.0" : `bloxdSpStep.${XV}`;
        return `vec2f(${XV(VV%3,"x")}, ${XV(Math.floor(VV/3),"y")})`
      })),
      it = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const zt = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${dX.d.map((VV=>{let[XV,PV]=VV;return`\tbloxdSpOut.${XV} = (bloxdSpWord & ${PV}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function ut(VV) {
      return `bloxdSpFlags(${VV})`
    }
    const vt = `${zX.j}.eyePosition`;

    function Dt(VV, XV, PV, tV, pV) {
      const fV = VV.indexOf(XV);
      if (fV < 0 || VV.indexOf(XV, fV + 1) >= 0) throw new Error(`Lite's ${pV} program changed at the shader pack ${tV} hook: ${fV<0?"no":"more than one"} anchor (lite/${pV}ShaderPack.ts)`);
      return VV.slice(0, fV) + PV + VV.slice(fV + XV.length)
    }

    function Bt(VV) {
      return VV.sunShadow || VV.airShadow
    }

    function Qt(VV, XV) {
      return XV && Bt(VV)
    }
    const ot = {
      group: zX.g,
      ...zX.v
    };

    function ht(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Bt(VV)) return "";
      if (XV) {
        const XV = ot,
          pV = "trace" === PV || "lit" === PV;
        let fV = "";
        VV.sunShadow && (fV = pV ? `${Ct(XV,!0,"lit"===PV)}${tV=XV,`@group(${tV.group}) @binding(${tV.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${tV.group}) @binding(${tV.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(VV, XV, PV) {
          const tV = `@group(${VV}) @binding(${XV}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return PV ? `${tV}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Ft}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((VV=>`\t{\n\t\tlet o = vec2i(${VV});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : tV
        }(XV.group, zX.z, "maskEdge" === PV));
        const IV = {
          shadowDirection: `${zX.j}.shadowDirection`,
          renderOffset: `${zX.j}.renderOffset`,
          eyePosition: `${zX.j}.eyePosition`
        };
        return `${Ut(XV)}${fV}${function(VV){const[XV,PV,tV]=Yt.r;return`@group(${VV.group}) @binding(${VV.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${VV.group}) @binding(${VV.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${XV}.0, ${PV}.0, ${tV}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(XV)}${Kt(VV,IV,PV)}`
      }
      var tV;
      return `${VV.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${VV.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function qt(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!XV) return "";
      const fV = (IV = "fragmentInputs.vPositionW", SV = VV.sunShadow ? {
        normal: PV,
        flags: tV
      } : null, `\n\tbloxdSpShadowPosition = ${IV};\n${SV?`\tbloxdSpShadowNormal = normalize(${SV.normal});\n\tbloxdSpShadowEmissive = (${SV.flags} & ${dX.c.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${SV.flags} & ${dX.f}u) != 0u;\n`:""}`);
      var IV, SV;
      return VV.sunShadow && ("mask" === pV || "maskEdge" === pV) ? `${fV}${gV="fragmentInputs.position",jV="maskEdge"===pV,`\n\tbloxdSpShadowPixel = vec2i(${gV}.xy);\n${jV?`\tbloxdSpShadowZ = ${gV}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${gV}.z), dpdy(${gV}.z));\n`:""}`}` : fV;
      var gV, jV
    }
    const Gt = "bloxdSpTextureRotation",
      Jt = "bloxdSpTextureLayers",
      Nt = "bloxdSpOwnLayer",
      Rt = `@group(${zX.g}) @binding(${zX.C}) var<storage, read> ${Jt}: array<u32>;\n`;

    function Mt(VV) {
      const XV = "vertexOutputs.vPackTexture";
      return `\t${XV} = ${Jt}[min(u32(${VV}), arrayLength(&${Jt}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${XV} |= select(0u, 0x80000000u, (${XV} & 0xffffu) == u32(${VV}) + 1u);\n`:""}`
    }

    function At(VV) {
      return void 0 !== VV.uv
    }

    function yt(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const PV = function(VV) {
        if (!VV) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (At(VV)) return function(VV) {
          const {
            texture: XV,
            cells: PV,
            layers: tV
          } = VV, pV = `textureDimensions(${XV}, bloxdSpLevel)`, fV = PV ? `max(vec2u(vec2f(${pV}) / ${PV}), vec2u(1u))` : pV, IV = PV ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${fV};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${PV}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${PV}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${XV}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${pV} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${fV};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${XV}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let SV;
          if (PV)
            if (1 === tV.length) SV = `\treturn bloxdSpOwnTexel(${tV[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const VV = tV.length - 1;
              SV = `\tvar bloxdSpColour = bloxdSpOwnTexel(${tV[VV]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let XV = VV - 1; XV >= 0; XV--) SV += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${tV[XV]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              SV += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else SV = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${VV.id?`var<private> ${rt}: u32;\n`:""}${IV}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Wt(VV)};\n\treturn ${fV};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${VV.id?rt:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Wt(VV)};\n${SV}}\n`
        }(VV);
        const XV = VV,
          PV = VV => {
            const PV = VV > 0 ? `bloxdSpLayer - ${XV.layers*VV}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${VV}, ${XV.sampler}, bloxdSpTurned, ${PV}, round(bloxdSpMipLevel));`
          };
        let tV = "";
        for (let fV = 0; fV < XV.count - 1; fV++) tV += `\tif (bloxdSpLayer < ${XV.layers*(fV+1)}u) {\n\t\t${PV(fV)}\n\t}\n`;
        const pV = XV.ownLayer ? `var<private> ${rt}: u32;\nvar<private> ${Nt}: f32;\n` : "";
        return `var<private> ${Gt}: u32;\n${pV}${Rt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Gt} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Gt} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Gt} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${xt(XV)}${tV}\t${PV(XV.count-1)}\n}\n`
      }(VV);
      return XV.includes("bloxdTexelNeighbourhood") ? `${PV}${VV&&!At(VV)?function(VV,XV,PV){const tV=dt.map(((VV,XV)=>`\tlet bloxdSpTurned${XV} = bloxdSpTurn(bloxdSpUv + ${VV});\n`)),pV=(XV,PV)=>{const tV=XV>0?`bloxdSpLayer - ${VV.layers*XV}u`:"bloxdSpLayer",pV=dt.map(((pV,fV)=>`${PV}\ttextureSampleLevel(textureAtlas${XV}, ${VV.sampler}, bloxdSpTurned${fV}, ${tV}, bloxdSpLevel),\n`));return`${PV}return array<vec4f, 9>(\n${pV.join("")}${PV});\n`};let fV="";for(let IV=0;IV<VV.count-1;IV++)fV+=`\
      tif(bloxdSpLayer < $ {
          VV.layers * (IV + 1)
        }
        u) {
        \
        n$ {
          pV(IV, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          PV
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        it
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        tV.join("")
      }
      $ {
        XV
      }
      $ {
        fV
      }
      $ {
        pV(VV.count - 1, "\t")
      }
    }\
    n`}(VV,xt(VV),Gt):function(){const VV=dt.map((VV=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      VV
    }, bloxdSpMipLevel), \n`));return`
    $ {
      it
    }\
    treturn array < vec4f, 9 > (\n$ {
        VV.join("")
      }\
      t);\
    n
  }\
  n`}()}`: PV
}

function xt(VV) {
  if (!VV.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const XV = VV.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return VV.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${Nt}));\n\tif (bloxdSpTextureId != ${rt}) {${XV.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${XV}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function Ht(VV, XV, PV) {
  return !!VV.surface && "bloxdDefaultSurface" !== VV.surface && function(VV, XV) {
    return "liquid" === XV || !VV
  }(XV, PV)
}

function mt(VV, XV) {
  return VV.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${XV.vertexLocalPosition}, ${ut(XV.vertexFlags)});\n\t\tlet bloxdSpVertex = ${VV.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Vp(VV, XV, PV, tV, pV) {
  if (!VV.surface) return "";
  const fV = (VV, XV) => `\n\tlet bloxdSpTexelUV = ${VV};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${XV}) - 1u));`;
  let IV = "",
    SV = "0u, 0u, vec2f(0.0), 0.0";
  const gV = tV && At(tV) ? tV : null,
    jV = tV && !At(tV) ? tV : null;
  if (gV) {
    IV = `${gV.id?`\n\tlet bloxdSpTexture = ${gV.id};\n\t${rt} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${gV.uv};${fV(function(VV,XV){var PV;return`${null!==(PV=VV.levelUv)&&void 0!==PV?PV:VV.cells?`${XV} / ${VV.cells}`:XV} * vec2f(textureDimensions(${VV.texture}))`}(gV,"bloxdSpUv"),gV.texture)}`, SV = (gV.id ? `${rt}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (jV) {
    IV = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${jV.ownLayer?`\n\t${Gt} = (bloxdSpTexture >> 16u) & 3u;\n\t${rt} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${Nt} = ${jV.ownLayer};`:`\n\t${Gt} = bloxdSpTexture >> 16u;`}${fV(`fragmentInputs.vMainUV1 * ${(0,OP.yb)(jV.width)}`,"textureAtlas0")}`, SV = `bloxdSpTexture & 0xffffu, ${Gt}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const ZV = pV.overlayColour,
    cV = ZV ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    bV = "bloxdDefaultSurface" !== VV.surface || ZV ? `\n\tbaseColor = vec4f(${cV}, baseColor.a);` : "",
    kV = Ht(VV, XV, PV) ? `\n\t${pV.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${IV}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${pV.alpha}, ${pV.enchantTier}, ${pV.enchantColour}, ${pV.enchantSpeed}, ${null!==ZV&&void 0!==ZV?ZV:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${pV.normal}, ${pV.localPosition}, ${ut(pV.flags)}, ${SV});\n\tlet bloxdSpSurface = ${VV.surface}(bloxdSpSurfaceIn);${bV}${kV}\n`
}
const Xp = "bloxdSpLightIn";

function Pp(VV, XV, PV, tV) {
  if (!VV.light) return "";
  const {
    lambert: pV,
    diffuse: fV,
    emissive: IV,
    ambient: SV,
    fogColour: gV,
    fogAlpha: jV,
    normal: ZV,
    glow: cV
  } = tV, bV = [`${OP.m}.rgb`, `${OP.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", OP.k], kV = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function LV(VV, XV) {
    return null === cV ? VV : `mix(${VV}, ${XV}, ${cV})`
  }
  const TV = (XV ? bV.map(((VV, XV) => LV(VV, kV[XV]))) : kV).join(", "),
    wV = PV ? LV(pV, "0.0") : "0.0";
  return `\tvar ${Xp} = BloxdLightIn(vec3f(0.0), ${wV}, ${fV}, ${LV(IV,"vec3f(1.0)")}, ${SV}, ${TV}, ${gV}, ${jV}, fragmentInputs.vPositionW, ${ZV}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${Xp}.litColour = bloxdLitColour(bloxdSpSurface, ${Xp});\n`
}

function tp(VV) {
  return VV.light ? `\n\t{\n\t\tlet bloxdSpLight = ${VV.light}(bloxdSpSurface, ${Xp});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const pp = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  fp = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  Ip = "\treturn color;\n}",
  Sp = {
    vertexFlags: "vertexOutputs.vBlockFlags",
    vertexLocalPosition: "vec3f(0.0)",
    flags: "fragmentInputs.vBlockFlags",
    normal: "normalize(fragmentInputs.vNormalW)",
    alpha: "alpha",
    alphaOut: "alpha",
    lambert: "fragmentInputs.vTerrainLambert",
    diffuse: "material.vDiffuseColor.rgb",
    emissive: "material.emissiveAndLevel.xyz",
    ambient: "ambient",
    fogColour: "select(vec3f(0.0), uniforms.vFogColor, uniforms.vFogInfos.x != 0.0)",
    fogAlpha: "1.0 - fog",
    enchantTier: "0u",
    enchantColour: "vec4f(0.0)",
    enchantSpeed: "0.0",
    localPosition: "vec3f(0.0)",
    overlayColour: null,
    glow: null
  };
const gp = Object.freeze({});

function jp(VV) {
  var XV;
  return !(null === (XV = (0, uX.h)(VV)) || void 0 === XV || !XV.sceneDepth)
}

function Zp(VV) {
  const XV = (0, uX.h)(VV);
  return !!XV && Ht(XV.hooks, XV.strict, XV.program)
}

function cp(VV) {
  return VV.animated && bp(VV).texel
}

function bp(VV) {
  return (0, uX.d)(VV.packVariant, VV.liquid ? "liquid" : "terrain")
}

function kp(VV, XV, PV, tV) {
  return Dt(VV, XV, PV, tV, "terrain")
}

function Lp(VV, XV, PV) {
  let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const fV = bp(VV),
    {
      hooks: IV
    } = fV,
    SV = Qt(fV, tV),
    gV = "edge" === pV ? "maskEdge" : "plain" === pV ? "mask" : "trace",
    jV = mt(IV, Sp);
  jV && (XV = kp(XV, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${jV}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const ZV = "atlas" === VV.texture ? {
      count: VV.atlasCount,
      layers: VV.atlasLayers,
      width: VV.GVV,
      sampler: "atlasSampler",
      frame: VV.animated ? PV : null,
      ownLayer: cp(VV) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    cV = `${eP(fV.sky,"fragmentInputs.position.xy")}${fV.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${qt(fV,SV,Sp.normal,Sp.flags,gV)}${Vp(IV,fV.strict,fV.program,ZV,Sp)}`;
  cV && (XV = kp(XV, pp, `${pp.slice(0,-1)}${cV}`, "surface"));
  const bV = tp(IV);
  bV && (XV = kp(XV, fp, `${Pp(IV,VV.lighting,VV.dirLightCount>0,Sp)}${fp}`, "light input"), XV = kp(XV, Ip, `${bV.slice(1)}${Ip}`, "light"));
  const kV = `${fV.sceneDepth?`@group(${zX.g}) @binding(${zX.r}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${vt};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${ht(fV,SV,gV)}${YP(fV.sky,!0,fV.stars)}${yt(ZV,fV.code)}`;
  return `${(0,zX.I)()}${kV}${zt}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${fV.code}${XV}`
}
const Tp = CV.d.WGSL;

function wp(VV) {
  return void 0 !== VV.packVariant
}
const np = {
    GgV: 0,
    JgV: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  ep = np.aoLevels + 4,
  sp = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  Yp = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Up = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  Cp = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  lp = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Ep = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  Op = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Fp = 0,
  Kp = 3,
  rp = 4,
  Wp = 5,
  dp = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${FP.b}, ${FP.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${FP.b}, ${FP.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  ap = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((VV=>KP.e>>VV&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const ip = {
  rc: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: VV => `animDataPerTex[${VV}]`
};

function zp(VV, XV) {
  let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ip;
  return `\n\tlet atlasIdxIn = ${VV};\n\tlet animTick = ${PV.rc};\n\tlet animTickStride = ${PV.stride};\n\tlet numAnimTextures = ${PV.count};\n\t${(0,lV.d)(CV.d.WGSL,PV.perTexture)}\n\t${XV}animLayer;\n`
}

function vp(VV) {
  const XV = (XV, PV) => {
    const tV = XV > 0 ? `fragmentInputs.texAtlasIndex - ${VV.atlasLayers.toFixed(1)} * ${XV.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${PV?"textureSampleLevel":"textureSample"}(textureAtlas${XV}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${tV}))${PV?", atlasLod":""})`
  };
  if (1 === VV.atlasCount) return `baseColor = ${XV(0,!1)};`;
  let PV = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,OP.yb)(VV.GVV)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let tV = 0; tV < VV.atlasCount; tV++) {
    const pV = VV.atlasLayers * (tV + 1) - .5;
    PV += `${tV>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,OP.yb)(pV)}) {\n\t\tbaseColor = ${XV(tV,!0)};\n\t}`
  }
  return PV
}

function Dp(VV) {
  return `terrain-${VV.texture}${"atlas"===VV.texture?VV.atlasCount:""}${VV.animated?"-anim":""}${VV.alphaTest?"-test":""}${VV.lighting?"-lit":""}-dir${VV.dirLightCount}${VV.packed?"-packed":""}${wp(VV)?`-sp${VV.packVariant}`:""}${VV.liquid?"-liquid":""}${VV.resting?"-rest":""}`
}

function Bp(VV) {
  let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const tV = function(VV) {
    let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const PV = "none" !== VV.texture,
      tV = "atlas" === VV.texture,
      pV = VV.dirLightCount > 0,
      fV = wp(VV);
    if (VV.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${VV.dirLightCount}`);
    let IV = 1,
      SV = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (tV) {
      VV.animated && (SV += `@group(2) @binding(${IV++}) var<storage, read> animDataPerTex: array<f32>;\n`), SV += `@group(2) @binding(${IV++}) var atlasSampler: sampler;\n`;
      for (let XV = 0; XV < VV.atlasCount; XV++) SV += `@group(2) @binding(${IV++}) var textureAtlas${XV}: texture_2d_array<f32>;\n`
    } else "single" === VV.texture && (SV += `@group(2) @binding(${IV++}) var diffuseSamplerSampler: sampler;\n`, SV += `@group(2) @binding(${IV++}) var diffuseSampler: texture_2d<f32>;\n`);
    const gV = function(VV) {
        const XV = Op,
          PV = "none" !== VV.texture,
          tV = "atlas" === VV.texture,
          pV = wp(VV),
          fV = VV.dirLightCount > 0;
        return VV.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${PV?"uv: vec2f,":""}\n\t${tV?"texAtlasIndices: f32,":""}\n\t${VV.lighting?"aPackedLightLevels: f32,":""}\n\t${pV?"blockFlagWords: vec2u,":""}\n}\n${dp}\n${ap}\n${"single"===VV.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${PV?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===VV.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${tV?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${VV.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${pV?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${fV?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${XV.position}) position: vec3f,\n\t@location(${XV.normal}) normal: vec4f,\n\t@location(${XV.color}) color: vec4f,\n\t${PV?`@location(${XV.uv}) uv: vec2f,`:""}\n\t${VV.lighting?`@location(${XV.packedLight}) aPackedLightLevels: f32,`:""}\n\t${pV?`@location(${XV.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: fV ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(VV),
      jV = `\n${Cp}\n${Yp}\n${Up}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${SV}\n${wX}\n${gV.declarations}\nstruct Varyings {\n\t${"none"===XV?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${VV.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${pV?"@location(5) vTerrainLambert: f32,":""}\n\t${PV?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${tV?"@location(7) texAtlasIndex: f32,":""}\n\t${VV.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${fV?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${fV&&tV?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${VV.resting?"":(0,OP.w)(Tp)}\n${Ep}\n\n@vertex\nfn mainVertex(${gV.parameter}) -> Varyings {\n\t${gV.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${fV?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${dX.c.placed}u;`:""}\n\t${fV&&tV?function(VV){return Mt("vertexInputs.texAtlasIndices",cp(VV)).trim()}(VV):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${VV.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${PV?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${tV?function(VV){return VV?zp("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(VV.animated):""}\n\t${"single"===VV.texture&&VV.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,OP.hb)(Tp)}\n\t${(0,OP.O)(Tp,VV.dirLightCount)}\n\t${pV?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${VV.resting?"":lp}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${tV?vp(VV):""}\n\t${"single"===VV.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${PV?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${VV.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${pV?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${TX}));\n\t${wp(VV)?(0,OP.tb)(CV.d.WGSL):(0,OP.$)(Tp)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      ZV = new Set;
    VV.lighting && ZV.add("BLOXD_LIGHTING");
    pV && ZV.add("BLOXD_TERRAIN_DIRECTIONAL");
    return CP(jV, new Map([...ZV].map((VV => [VV, !0]))))
  }(VV, PV);
  if (!wp(VV)) return tV;
  const pV = Lp(VV, tV, zp, XV, PV);
  return "none" === PV ? pV : `${pV}${function(VV){const XV="none"!==VV.texture&&VV.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${VV.resting?"":lp}\n\t${VV.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${XV&&"atlas"===VV.texture?vp(VV):""}\n\t${XV&&"single"===VV.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${XV?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${dX.c.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(VV)}`
}
const Qp = [{
    name: "vDiffuseColor",
    type: "vec4"
  }, {
    name: "vDiffuseInfos",
    type: "vec2"
  }, {
    name: "alphaCutOff",
    type: "float"
  }, {
    name: "vEmissiveColor",
    type: "vec3"
  }, {
    name: "vAmbientColor",
    type: "vec3"
  }, {
    name: "vSpecularColor",
    type: "vec4"
  }, {
    name: "diffuseMatrix",
    type: "mat4"
  }, {
    name: "vReflectionInfos",
    type: "vec2"
  }, {
    name: "reflectionMatrix",
    type: "mat4"
  }],
  op = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  hp = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function qp(VV, XV) {
  return `#if defined(${VV}) && ${VV}DIRECTUV == 0\nvarying v${XV}UV: vec2f;\n#endif`
}

function Gp(VV, XV, PV) {
  return `#if defined(${VV}) && ${VV}DIRECTUV == 0\nif (uniforms.v${XV}Infos.x==0.)\n{vertexOutputs.v${XV}UV= (uniforms.${PV}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${XV}UV= (uniforms.${PV}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function Jp(VV, XV, PV) {
  return `#ifdef ${VV}\n#if ${VV}DIRECTUV == 1\n#define v${XV}UV vMainUV1\n#elif ${VV}DIRECTUV == 2\n#define v${XV}UV vMainUV2\n#else\nvarying v${XV}UV: vec2f;\n#endif\nvar ${PV}SamplerSampler: sampler;\nvar ${PV}Sampler: texture_2d<f32>;\n#endif`
}
const Np = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Rp = 256,
  Mp = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  Ap = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  yp = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  xp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  Hp = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  mp = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  Vf = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  Xf = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ap}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${qp("OPACITY","Opacity")}\n${qp("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Vf}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${yp}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Gp("OPACITY","Opacity","opacity")}\n${Gp("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${xp}\n#define CUSTOM_VERTEX_MAIN_END\n${Hp}\n}\n`;
const Pf = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${Jp("OPACITY","Opacity","opacity")}\n${Jp("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Vf}\n${mp}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((VV,XV)=>function(VV){const XV=`
frame.lights[LITE_LIGHT$ {
    VV
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  VV
}\
nvar diffuse$ {
  VV
}: vec4f = $ {
  XV
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  VV
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  XV
}.vLightData, diffuse$ {
  VV
}.rgb, $ {
  XV
}.vLightSpecular.rgb, diffuse$ {
  VV
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(XV))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, tf = /^([gimus]+)!/, pf = new Set;

function ff(VV) {
  pf.has(VV) || (pf.add(VV), console.warn(`Lite: no place for plugin code at ${VV} in the standard shader: it is left out`))
}

function If(VV, XV) {
  let PV = VV;
  const tV = new Map;
  for (const [fV, IV] of XV) {
    var pV;
    tV.set(fV, `${null!==(pV=tV.get(fV))&&void 0!==pV?pV:""}${IV}\n`)
  }
  for (const [fV, IV] of tV) {
    if (!fV.startsWith("!")) {
      const VV = `#define ${fV}`;
      if (!PV.includes(VV)) {
        ff(fV);
        continue
      }
      PV = PV.replace(VV, (() => `\n${IV}\n${VV}`));
      continue
    }
    let VV = fV.substring(1),
      XV = "g";
    if (VV.startsWith("!")) XV = "", VV = VV.substring(1);
    else {
      const PV = tf.exec(VV);
      PV && (XV = PV[1], VV = VV.substring(XV.length + 1))
    }
    const tV = new RegExp(VV, XV.includes("g") ? XV : `${XV}g`);
    let pV = tV.exec(PV);
    for (pV || ff(fV); pV;) {
      const VV = pV,
        XV = IV.replace(/\$(\d+)/g, ((XV, PV) => Number(PV) < VV.length ? VV[Number(PV)] : ""));
      PV = PV.substring(0, VV.index) + XV + PV.substring(VV.index + VV[0].length), tV.lastIndex = VV.index + XV.length, pV = tV.exec(PV)
    }
  }
  return PV
}
const Sf = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  gf = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  jf = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function Zf(VV) {
  const XV = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let PV = VV.replace(Sf, ((VV, PV, tV, pV, fV, IV) => ("attribute" === PV ? XV.attributes.push({
    name: fV,
    type: IV
  }) : void 0 === PV ? XV.varyings.push({
    name: fV,
    type: IV,
    interpolation: kf(IV, tV, pV)
  }) : XV.uniforms.push({
    name: fV,
    type: bf(IV)
  }), "")));
  return PV = PV.replace(gf, ((VV, PV) => (XV.samplers.add(PV), ""))), PV = PV.replace(jf, ((VV, PV, tV) => (XV.textures.push({
    name: PV,
    type: tV
  }), ""))), XV.body = PV, XV
}

function bf(VV) {
  const XV = VV.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    PV = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(XV);
  if (!PV) throw new Error(`Lite: unsupported uniform type ${VV}`);
  return PV
}

function kf(VV, XV, PV) {
  return void 0 === XV && void 0 === PV ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(VV.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === XV ? "@interpolate(flat) " : `@interpolate(${null!==XV&&void 0!==XV?XV:"perspective"}, ${null!==PV&&void 0!==PV?PV:"center"}) `
}

function Lf(VV) {
  return ef({
    defines: VV.defines,
    vertex: If(Xf, VV.vertexCode),
    fragment: If(Pf, VV.fragmentCode),
    members: [...Qp, ...VV.defines.has("OPACITY") ? op : [], ...VV.defines.has("EMISSIVE") ? hp : [], ...VV.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function Tf(VV) {
  const XV = VV.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (XV === VV) throw new Error("Lite: fragment main has no return");
  return XV
}
const wf = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ap}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${yp}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${xp}\n${Hp}\n}\n`,
  nf = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${mp}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function ef(VV) {
  const XV = VV.defines,
    PV = Zf(CP(VV.vertex, XV)),
    tV = Zf(CP(VV.fragment, XV)),
    pV = new Map;
  for (const sV of [...PV.varyings, ...tV.varyings]) pV.has(sV.name) || pV.set(sV.name, sV);
  const fV = [...pV.values()].map(((VV, XV) => `\t@location(${XV}) ${VV.interpolation}${VV.name}: ${VV.type},`)),
    IV = [...VV.members];
  for (const sV of [...PV.uniforms, ...tV.uniforms]) IV.some((VV => VV.name === sV.name)) || IV.push(sV);
  const SV = tP(VV.structName, IV),
    gV = [],
    jV = [];
  let ZV = 1;
  const cV = new Set;
  for (const sV of [...PV.textures, ...tV.textures]) {
    if (cV.has(sV.name)) continue;
    cV.add(sV.name);
    const VV = `${sV.name}Sampler`,
      XV = ZV++,
      PV = ZV++,
      tV = sV.type.startsWith("texture_2d_array") ? "2d-array" : sV.type.startsWith("texture_cube") ? "cube" : "2d";
    gV.push({
      name: sV.name,
      binding: XV,
      samplerBinding: PV,
      dimension: tV
    }), jV.push(`@group(2) @binding(${XV}) var ${sV.name}: ${sV.type};`), jV.push(`@group(2) @binding(${PV}) var ${VV}: sampler;`)
  }
  for (const sV of [...PV.samplers, ...tV.samplers])
    if (!cV.has(sV.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${sV} has no texture`);
  const bV = [Cp, Mp, SV.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${VV.structName};`, ...jV].join("\n"),
    kV = PV.attributes,
    LV = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...PV.attributes.map(((VV, XV) => `\t@location(${XV}) ${VV.name}: ${VV.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    TV = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...fV, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    wV = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...tV.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...fV, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", wX, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${TX}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    nV = VV => {
      for (const XV of SV.stridedArrays) VV = VV.replace(new RegExp(`\\b${XV}\\s*\\[(.*?)\\]`, "g"), `${XV}[$1].el`);
      return VV
    };
  return {
    vertex: `${bV}\n${LV}\n${TV}\n${nV(PV.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${bV}\n${wV}\n${Tf((eV=nV(tV.body),eV.includes("fragmentInputs.position")?eV.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):eV))}`,
    attributes: kV,
    material: SV,
    textures: gV
  };
  var eV
}
const sf = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  Yf = VV => ({
    name: VV,
    type: "vec3"
  }),
  Uf = VV => ({
    name: VV,
    type: "float"
  }),
  Cf = [Yf("viewFrom"), Uf("exposureScale"), Yf("zenithOffset"), Uf("fogOn"), Yf("up"), Uf("ditherOn"), Yf("sun"), Uf("turbidity"), Yf("tint"), Uf("rayleigh"), Yf("sunDir"), Uf("mieStrength"), Yf("inScatterR"), Uf("mieFocus"), Yf("inScatterM"), Uf("sunE"), Yf("extinctionBeta"), Uf("sunsetMix"), Uf("mieScale"), Uf("mieBase"), Uf("mieSlope"), Uf("sunDiscE"), Uf("exposure")],
  lf = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  Ef = tP("EarthSkyUniforms", [...Cf, Uf("stars")]),
  Of = tP("EarthSkyUniforms", [...Cf, ...pP]),
  Ff = "starsCovered",
  Kf = "EARTH_SKY_GATE_OPEN",
  rf = tP("EarthSkyUniforms", [...Cf, Uf(Ff), ...pP]),
  Wf = "cone",
  df = {
    name: Wf,
    type: "vec4",
    arraySize: 2
  },
  af = tP("EarthSkyUniforms", [...Cf, Uf(Ff), ...pP, df]),
  zf = tP("EarthSkyUniforms", [...Cf, Uf("stars"), df]),
  [uf, vf, Df, Bf] = ["input.position.x", "input.position.y", `sky.${Wf}[0]`, `sky.${Wf}[1]`],
  Qf = `dot(${Bf}.yzw, vec3f(${uf}, ${vf}, 1.0))`,
  of = `${Qf} * abs(${Qf}) > ${uf} * (${Df}.x * ${uf} + ${Df}.y * ${vf} + ${Df}.w) + ${vf} * (${Df}.z * ${vf} + ${Bf}.x) + 1.0`;

function hf(VV) {
  return `${Cp}\n${Mp}\n${VV.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const qf = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${sf.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Gf = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  Jf = Object.entries(hX).map((VV => {
    let [XV, PV] = VV;
    return `const TONE_${XV}: f32 = ${PV};`
  })).join(" "),
  Nf = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  Rf = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  Mf = `@group(2) @binding(${Rf.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${Rf.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function Af(VV, XV) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${JX};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${VV};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${XV};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function yf() {
  const [VV, XV] = xX;
  return `${Ef.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Gf}\n${Jf}\n${Nf}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${Af("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${VV-1}.0, ${XV-1}.0))) * ${qX}, 1.0);\n}\n`
}
const xf = `@group(2) @binding(${lf.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${lf.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  Hf = `override ${Kf}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function mf(VV, XV) {
  let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${wX}\n${XV?xf:""}${Gf}\n${Mf}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Jf}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${Nf}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${Af("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${qX};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${VP("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${VV}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===XV?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${TX}) { colour.a = ${PV}; }\n\treturn colour;\n}\n`
}

function VI(VV) {
  return `earthSky-sp${VV}`
}

function XI(VV) {
  let {
    stars: XV = !0,
    cover: PV = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === VV) {
    const VV = hf(Ef),
      PV = mX("sky", yX("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      tV = [Rf, lf];
    return {
      vertex: VV + qf,
      fragment: VV + mf(PV, XV ? "add" : "read"),
      attributes: [],
      material: Ef,
      textures: tV
    }
  }
  const tV = (0, uX.d)(VV, "sky"),
    pV = PV ? af : tV.stars ? rf : Of,
    fV = hf(pV),
    IV = TP("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    SV = `\tlet skyColour = ${tV.hooks.light}(${IV}).colour;\n`,
    {
      scattering: gV,
      defaultLight: jV
    } = {
      scattering: AX(kP),
      defaultLight: wP("sky", kP, !0)
    },
    ZV = tV.stars ? Hf : "",
    cV = `${Kf} && sky.${Ff} != 0.0`,
    bV = PV ? `(${cV}) || ${of}` : cV,
    kV = tV.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${bV})` : "1.0";
  return {
    vertex: fV + qf,
    fragment: `${(0,zX.I)()}${gV}${jV}${ZV}${tV.code}${fV}${mf(SV,null,kV)}`,
    attributes: [],
    material: pV,
    textures: [Rf]
  }
}

function PI() {
  let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const XV = VV ? zf : Ef,
    PV = hf(XV);
  return {
    vertex: PV + qf,
    fragment: PV + `${xf}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${VV?`select(1.0, 0.0, ${of})`:"1.0"});\n}\n`,
    attributes: [],
    material: XV,
    textures: [lf]
  }
}
const tI = {
  color: {
    srcFactor: "dst-alpha",
    dstFactor: "one",
    operation: "add"
  },
  alpha: {
    srcFactor: "one",
    dstFactor: "zero",
    operation: "add"
  }
};
class pI {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(VV, XV, PV, tV, pV) {
    PV !== this.pipeline && (VV.setPipeline(PV), this.pipeline = PV), VV.setBindGroup(1, tV, [pV]);
    const fV = XV.material.bindGroup;
    fV !== this.materialGroup && (VV.setBindGroup(2, fV), this.materialGroup = fV);
    const IV = XV.program.packGroup;
    IV && IV !== this.packGroup && (VV.setBindGroup(zX.g, IV), this.packGroup = IV);
    const {
      vertexBuffers: SV,
      vertexOffsets: gV
    } = this;
    for (let jV = 0; jV < XV.vertexBuffers.length; jV++) SV[jV] === XV.vertexBuffers[jV] && gV[jV] === XV.vertexOffsets[jV] || (VV.setVertexBuffer(jV, XV.vertexBuffers[jV], XV.vertexOffsets[jV]), SV[jV] = XV.vertexBuffers[jV], gV[jV] = XV.vertexOffsets[jV]);
    XV.indexBuffer && XV.indexBuffer !== this.indexBuffer && (VV.setIndexBuffer(XV.indexBuffer, XV.indexFormat), this.indexBuffer = XV.indexBuffer)
  }
}
class fI {
  constructor(VV, XV, PV, tV) {
    this.modelMeshes = VV, this.rXV = XV, this.maker = PV, this.warnOnce = tV, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (VV, XV) => {
      (XV < -1 || XV > 1) && this.warnOnce(`group:${XV}`, `rendering group ${XV} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(VV) {
    this.collectGroup(VV, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(VV, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(VV, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.rXV.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(II), this.transparentDraws.sort(SI)
  }
  collectGroup(VV, XV, PV, tV, pV) {
    const fV = this.modelMeshes.group(XV),
      IV = this.rXV.group(XV),
      SV = 0 === XV ? null === IV || void 0 === IV ? void 0 : IV.opaque : void 0;
    this.collectList(VV, null === fV || void 0 === fV ? void 0 : fV.opaque, SV || null === IV || void 0 === IV ? void 0 : IV.opaque, XV, !1, PV, pV), SV && (this.rXV.drawn += this.maker.bundleDraws(VV, SV, XV)), this.collectList(VV, null === fV || void 0 === fV ? void 0 : fV.alphaTest, void 0, XV, !1, PV, pV), this.collectList(VV, null === fV || void 0 === fV ? void 0 : fV.transparent, null === IV || void 0 === IV ? void 0 : IV.transparent, XV, !0, tV, pV)
  }
  collectList(VV, XV, PV, tV, pV, fV, IV) {
    var SV;
    const gV = fV.length;
    XV && this.maker.pushDraws(VV, XV.units, XV.units.length, tV, pV, fV, XV.rows), PV && (this.rXV.drawn += this.maker.pushDraws(VV, PV, PV.length, tV, pV, fV));
    const jV = pV ? null === (SV = this.modelMeshes.group(tV)) || void 0 === SV ? void 0 : SV.text : void 0;
    jV && this.maker.pushDraws(VV, jV.units, jV.units.length, tV, !0, fV, jV.rows), IV && gI(fV, gV)
  }
}

function II(VV, XV) {
  return VV.program.id - XV.program.id || VV.material.owner.uniqueId - XV.material.owner.uniqueId
}

function SI(VV, XV) {
  return VV.material.owner.uniqueId - XV.material.owner.uniqueId
}

function gI(VV, XV) {
  for (let PV = XV + 1; PV < VV.length; PV++) {
    const tV = VV[PV];
    let pV = PV - 1;
    for (; pV >= XV && SI(VV[pV], tV) > 0; pV--) VV[pV + 1] = VV[pV];
    VV[pV + 1] = tV
  }
}
const jI = {};

function ZI(VV) {
  return VV.hasThinInstances ? "thin" : VV.NgV || VV._userInstancedBuffersStorage ? "instanced" : "none"
}

function cI(VV, XV, PV) {
  return VV ? (PV._needUVs = !0, VV.optimizeUVAllocation && (0, KV.F)(VV.matrix) ? (PV[`${XV}DIRECTUV`] = VV.uvSet + 1, PV[`MAINUV${VV.uvSet+1}`] = !0) : PV[`${XV}DIRECTUV`] = 0, !0) : (PV[`${XV}DIRECTUV`] = 0, !1)
}

function bI(VV) {
  const XV = new Map;
  for (const PV in VV) {
    if (95 === PV.charCodeAt(0)) continue;
    const tV = VV[PV],
      pV = typeof tV;
    "number" === pV || "string" === pV ? XV.set(PV, String(tV)) : tV && "function" !== pV && XV.set(PV, !0)
  }
  return XV
}

function kI(VV) {
  let XV = "";
  for (const [PV, tV] of VV) XV += !0 === tV ? `${PV};` : `${PV}=${tV};`;
  return XV
}

function LI(VV) {
  const XV = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: PV
    }
    of VV.features)
    for (const VV in PV) XV[VV] = PV[VV];
  return XV
}

function TI(VV) {
  const XV = VV.parts.geometry;
  return null !== XV && void 0 !== XV && XV.live ? XV : null
}

function wI(VV) {
  var XV;
  return null !== (XV = TI(VV)) && void 0 !== XV ? XV : jI
}
class nI {
  constructor(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = VV, this.warnOnce = XV, this.programWithModel = PV, this.packFailed = tV, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(VV, XV, PV, tV, pV) {
    const fV = XV.owner;
    let IV = this.drawStates.get(XV);
    if (!IV) {
      const VV = XV.parts.materials[XV.range];
      if (!VV) return this.warnOnce("model", `${PV.name} on ${fV.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      IV = {
        defines: LI(VV),
        model: VV,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: pV,
        groupId: tV,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(XV, IV)
    }
    if (this.programCurrent(IV, XV, pV, tV)) return IV.program;
    const {
      model: SV
    } = IV, gV = wI(XV), jV = this.instanceLayout(fV, pV), ZV = this.definesBits(fV);
    if (!this.prepareModelDefines(VV, fV, SV, IV.defines, tV, pV)) return null;
    IV.instancing = pV, IV.groupId = tV, IV.modelVersion = SV.version, IV.geometry = gV, IV.instanceLayout = jV, IV.definesBits = ZV;
    const cV = kI(bI(IV.defines));
    return cV === IV.definesKey && IV.packVariant === this.modelPackVariant && IV.program && !this.packFailed(IV.program) || (IV.definesKey = cV, IV.packVariant = this.modelPackVariant, IV.program = this.programWithModel(SV, IV.defines, cV)), IV.program
  }
  programCurrent(VV, XV, PV, tV) {
    return null !== VV.program && !this.packFailed(VV.program) && VV.instancing === PV && VV.groupId === tV && this.definesHold(VV, XV, PV)
  }
  definesHold(VV, XV, PV) {
    return VV.modelVersion === VV.model.version && VV.geometry === wI(XV) && VV.instanceLayout === this.instanceLayout(XV.owner, PV) && VV.definesBits === this.definesBits(XV.owner) && VV.packVariant === this.modelPackVariant
  }
  modelPackKind(VV) {
    var XV;
    return 0 === this.modelPackVariant ? null : null !== (XV = (0, OV.u)(VV, EV.h.name)) && void 0 !== XV && XV.active ? "placed" : VV.item ? "item" : VV.lifeform ? "lifeform" : VV.box ? "box" : null
  }
  instanceLayout(VV, XV) {
    var PV, tV, pV;
    return "thin" === XV ? null !== (pV = this.resources.cXV.get(VV)) && void 0 !== pV ? pV : null : "instanced" === XV && null !== (PV = null === (tV = VV._userInstancedBuffersStorage) || void 0 === tV ? void 0 : tV.interleavedKinds) && void 0 !== PV ? PV : null
  }
  definesBits(VV) {
    const XV = this.view;
    return (VV.visibility < 1 ? 1 : 0) | (VV.hasVertexAlpha ? 2 : 0) | (VV.applyFog ? 4 : 0) | (VV.useVertexColors ? 8 : 0) | (VV.nonUniformScaling ? 16 : 0) | (XV.fogEnabled && 0 !== XV.fogMode ? 32 : 0) | (XV.lightsEnabled ? 64 : 0) | XV.lightCount << 7
  }
  prepareLightDefines(VV, XV, PV) {
    let tV = 0;
    if (this.view.lightsEnabled && !XV) {
      const XV = Math.min(PV, 4);
      for (; tV < this.view.lightCount && (VV[`LIGHT${tV}`] = !0, VV[`LITE_LIGHT${tV}_SLOT`] = tV, tV++, VV._needNormals = !0, tV !== XV););
    }
    for (let pV = tV; pV < 4; pV++) VV[`LIGHT${pV}`] = !1, VV[`LITE_LIGHT${pV}_SLOT`] = void 0
  }
  prepareModelDefines(VV, XV, PV, tV, pV, fV) {
    const {
      features: IV
    } = PV;
    tV._needNormals = !1, tV._needUVs = !1;
    const SV = this.view;
    this.prepareLightDefines(tV, PV.disableLighting, PV.maxSimultaneousLights), tV.MAINUV1 = !1, tV.MAINUV2 = !1;
    const gV = PV.diffuseTexture;
    gV ? (tV._needUVs = !0, tV.DIFFUSE = !0, gV.optimizeUVAllocation && (0, KV.F)(gV.matrix) ? (tV.DIFFUSEDIRECTUV = gV.uvSet + 1, tV[`MAINUV${gV.uvSet+1}`] = !0) : tV.DIFFUSEDIRECTUV = 0, gV.uvSet > 1 && this.warnOnce(`uvset:${PV.name}`, `${PV.name} samples UV set ${gV.uvSet+1}, which is not supported`)) : (tV.DIFFUSE = !1, tV.DIFFUSEDIRECTUV = 0);
    const jV = PV.opacityTexture,
      ZV = PV.emissiveTexture;
    tV.OPACITY = cI(jV, "OPACITY", tV), tV.OPACITYRGB = null !== jV && jV.getAlphaFromRGB, tV.EMISSIVE = cI(ZV, "EMISSIVE", tV), (jV && jV.uvSet > 1 || ZV && ZV.uvSet > 1) && this.warnOnce(`uvset:${PV.name}`, `${PV.name} samples a UV set past 2, which is not supported`);
    const cV = PV.reflectionTexture,
      bV = null !== cV;
    if (bV) {
      if (!this.resources.boundTexture(cV)) return !1;
      tV._needNormals = !0
    }
    tV.REFLECTION = bV, tV.REFLECTIONMAP_3D = bV, tV.REFLECTIONMAP_SKYBOX = bV, tV.REFLECTIONMAP_OPPOSITEZ = bV && (VV.useRightHandedSystem ? !cV.invertZ : cV.invertZ), tV.ROUGHNESS = bV && PV.roughness > 0, tV.REFLECTIONOVERALPHA = bV && PV.useReflectionOverAlpha, tV.LITE_REFLECTION_LUMINANCE = bV && "cube" === cV.source.kind && cV.source.luminance, (XV.skeleton || XV.morphTargetManager) && this.warnOnce(`skin:${XV.name}`, `${XV.name} has bones or morph targets, which are not supported`), tV.FOG = PV.fogEnabled && XV.applyFog && SV.fogEnabled && 0 !== SV.fogMode, tV.NONUNIFORMSCALING = XV.nonUniformScaling;
    const {
      visibility: kV,
      hasVertexAlpha: LV
    } = XV;
    tV.ALPHATEST = (0, OV.X)(PV, kV, LV), tV.ALPHAFROMDIFFUSE = (0, OV.lb)(PV), tV.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== PV.transparencyMode, tV.ALPHABLEND = null === PV.transparencyMode || (0, OV.U)(PV, kV, LV), tV.PREMULTIPLYALPHA = 7 === PV.alphaMode || 8 === PV.alphaMode, tV.EMISSIVEASILLUMINATION = PV.useEmissiveAsIllumination, tV.LINKEMISSIVEWITHDIFFUSE = PV.linkEmissiveWithDiffuse, tV.TWOSIDEDLIGHTING = !PV.backFaceCulling && PV.twoSidedLighting, tV.INSTANCES = "none" !== fV, tV.THIN_INSTANCES = "thin" === fV, tV.LITE_FRONT_LAYER = pV >= 1;
    for (const {
        feature: lV,
        state: EV,
        active: OV
      }
      of IV) {
      var TV, wV;
      if (OV) null === (TV = (wV = (0, iX.g)(lV)).prepareDefinesBeforeAttributes) || void 0 === TV || TV.call(wV, EV, tV, VV, XV)
    }
    this.modelPackKind(PV) && (tV._needNormals = !0), tV.NORMAL = tV._needNormals && XV.isVerticesDataPresent("normal"), tV.UV1 = tV._needUVs && XV.isVerticesDataPresent("uv"), tV.UV2 = tV._needUVs && XV.isVerticesDataPresent("uv2");
    const nV = XV.useVertexColors && XV.isVerticesDataPresent("color");
    tV.VERTEXCOLOR = nV, tV.VERTEXALPHA = XV.hasVertexAlpha && nV, tV.INSTANCESCOLOR = "none" !== fV && XV.isVerticesDataPresent("instanceColor");
    for (const {
        feature: lV,
        state: EV,
        active: OV
      }
      of IV) {
      var eV, sV;
      if (OV) null === (eV = (sV = (0, iX.g)(lV)).prepareDefines) || void 0 === eV || eV.call(sV, EV, tV, VV, XV, PV)
    }
    const YV = VV.QL();
    for (const {
        feature: lV,
        state: EV,
        active: OV
      }
      of IV) {
      var UV, CV;
      if (OV && !1 === (null === (UV = (CV = (0, iX.g)(lV)).isReadyForSubMesh) || void 0 === UV ? void 0 : UV.call(CV, EV, tV, VV, YV))) return !1
    }
    return !0
  }
}

function eI(VV, XV, PV) {
  return VV.codeVersion !== XV.version && function(VV, XV) {
    const PV = [],
      tV = [];
    for (const {
        feature: bV,
        state: kV,
        active: LV
      }
      of XV.features) {
      var pV, fV, IV, SV;
      if (LV) sI(null === (pV = (fV = (0, iX.g)(bV)).getCustomCode) || void 0 === pV ? void 0 : pV.call(fV, kV, "vertex", CV.d.WGSL), PV), sI(null === (IV = (SV = (0, iX.g)(bV)).getCustomCode) || void 0 === IV ? void 0 : IV.call(SV, kV, "fragment", CV.d.WGSL), tV)
    }
    const gV = [];
    for (const {
        feature: bV,
        state: kV
      }
      of XV.features) {
      var jV, ZV;
      const VV = null === (jV = (ZV = (0, iX.g)(bV)).getUniforms) || void 0 === jV ? void 0 : jV.call(ZV, kV, CV.d.WGSL);
      for (const XV of null !== (cV = null === VV || void 0 === VV ? void 0 : VV.ubo) && void 0 !== cV ? cV : []) {
        var cV;
        XV.size && XV.type && gV.push({
          name: XV.name,
          type: XV.type,
          arraySize: XV.arraySize
        })
      }
    }
    VV.vertexCode = PV, VV.fragmentCode = tV, VV.pluginUniforms = gV, VV.codeKey = JSON.stringify([PV, tV, gV]), VV.codeVersion = XV.version
  }(VV, XV), `${PV}#${VV.codeKey}`
}

function sI(VV, XV) {
  if (VV)
    for (const PV in VV) VV[PV] && XV.push([PV, VV[PV]])
}
const YI = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class UI {
  constructor(VV) {
    this.warnOnce = VV, this.states = new Map
  }
  renderState(VV, XV, PV, tV) {
    var pV;
    let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      IV = null !== (pV = VV.sideOrientation) && void 0 !== pV ? pV : XV.sideOrientation;
    XV._getWorldMatrixDeterminant() < 0 && (IV = 0 === IV ? 1 : 0);
    const SV = "triangle-list" === fV,
      gV = PV ? VV.alphaMode : 0,
      jV = (!PV || (0 === gV || VV.forceDepthWrite)) && !VV.disableDepthWrite,
      ZV = SV && VV.backFaceCulling ? VV.cullBackFaces ? "back" : "front" : "none",
      cV = SV && 0 !== IV ? "ccw" : "cw",
      bV = VV.depthFunction,
      kV = SV ? VV.zOffset : 0,
      LV = SV ? VV.zOffsetUnits : 0,
      TV = !VV.disableColorWrite;
    return tV && tV.alphaMode === gV && tV.depthWrite === jV && tV.depthFunction === bV && tV.cullMode === ZV && tV.frontFace === cV && tV.zOffset === kV && tV.zOffsetUnits === LV && tV.colourWrite === TV && tV.topology === fV ? tV : this.stateFor(gV, jV, bV, ZV, cV, kV, LV, TV, fV)
  }
  stateFor(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
    const jV = `${VV}|${XV}|${PV}|${tV}|${pV}|${fV}|${IV}|${SV}|${gV}`;
    let ZV = this.states.get(jV);
    if (!ZV) {
      var cV;
      const bV = VV ? fX(VV) : null;
      VV && !bV && this.warnOnce(`alpha:${VV}`, `alpha mode ${VV} is not supported`), ZV = {
        key: jV,
        alphaMode: VV,
        depthFunction: PV,
        zOffset: fV,
        zOffsetUnits: IV,
        topology: gV,
        blend: bV,
        depthWrite: XV,
        depthCompare: PV && null !== (cV = YI.get(PV)) && void 0 !== cV ? cV : null,
        cullMode: tV,
        frontFace: pV,
        depthBias: -IV,
        depthBiasSlopeScale: -fV,
        colourWrite: SV
      }, this.states.set(jV, ZV)
    }
    return ZV
  }
}
var CI = PV(40236);

function lI(VV) {
  if (!VV.frozen) return -1;
  let XV = VV.version;
  for (const {
      feature: PV,
      state: tV,
      active: pV
    }
    of VV.features) {
    if (!pV || !PV.bind) continue;
    const VV = (0, iX.g)(PV).uniformsVersion;
    if (!VV) return -1;
    XV += VV(tV)
  }
  return XV
}
class EI {
  constructor(VV, XV, PV) {
    this.slots = VV, this.data = XV, this.textures = PV, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(VV, XV) {
    this.write4(VV, XV, 0, 0, 0, 1)
  }
  updateFloat2(VV, XV, PV) {
    this.write4(VV, XV, PV, 0, 0, 2)
  }
  updateFloat3(VV, XV, PV, tV) {
    this.write4(VV, XV, PV, tV, 0, 3)
  }
  updateFloat4(VV, XV, PV, tV, pV) {
    this.write4(VV, XV, PV, tV, pV, 4)
  }
  updateVector3(VV, XV) {
    this.write4(VV, XV.x, XV.y, XV.z, 0, 3)
  }
  updateVector4(VV, XV) {
    this.write4(VV, XV.x, XV.y, XV.z, XV.w, 4)
  }
  updateColor3(VV, XV) {
    this.write4(VV, XV.r, XV.g, XV.b, 0, 3)
  }
  updateColor4(VV, XV, PV) {
    this.write4(VV, XV.r, XV.g, XV.b, PV, 4)
  }
  updateFloatsFrom(VV, XV, PV, tV) {
    const pV = this.slots.get(VV);
    if (!pV) return;
    const fV = this.data,
      IV = pV.offset;
    for (let SV = 0; SV < tV; SV++) fV[IV + SV] = XV[PV + SV]
  }
  updateFloat3TimesFloats(VV, XV, PV, tV) {
    const pV = this.slots.get(VV);
    if (!pV) return;
    const fV = this.data,
      IV = pV.offset;
    fV[IV] = XV[PV] * tV[0], fV[IV + 1] = XV[PV + 1] * tV[1], fV[IV + 2] = XV[PV + 2] * tV[2]
  }
  JXV(VV, XV) {
    const PV = this.slots.get(VV);
    PV && this.data.set(XV.m, PV.offset)
  }
  updateMatrixFloats(VV, XV) {
    const PV = this.slots.get(VV);
    PV && this.data.set(XV, PV.offset)
  }
  updateFloatArray(VV, XV) {
    const PV = this.slots.get(VV);
    if (!PV) return;
    if (!PV.arraySize || PV.stride === PV.floats) return void this.data.set(XV, PV.offset);
    const tV = Math.min(XV.length, PV.floats * PV.arraySize);
    for (let pV = 0; pV < tV; pV++) this.data[PV.offset + Math.floor(pV / PV.floats) * PV.stride + pV % PV.floats] = XV[pV]
  }
  updateArray(VV, XV) {
    this.updateFloatArray(VV, XV)
  }
  setTexture(VV, XV) {
    this.textures.set(VV, XV), this.expected.delete(VV)
  }
  expectTexture(VV) {
    this.textures.set(VV, null), this.expected.add(VV)
  }
  write4(VV, XV, PV, tV, pV, fV) {
    const IV = this.slots.get(VV);
    if (!IV) return;
    const SV = this.data,
      gV = IV.offset;
    SV[gV] = XV, fV > 1 && (SV[gV + 1] = PV), fV > 2 && (SV[gV + 2] = tV), fV > 3 && (SV[gV + 3] = pV)
  }
}

function OI(VV, XV) {
  const PV = Np,
    tV = CI.h,
    pV = VV.lights,
    fV = Math.min(VV.lightCount, 8);
  for (let IV = 0; IV < fV; IV++) {
    const VV = PV.lights + IV * PV.lightStride,
      fV = IV * CI.e;
    XV[VV] = pV[fV + tV.vector], XV[VV + 1] = pV[fV + tV.vector + 1], XV[VV + 2] = pV[fV + tV.vector + 2], XV[VV + 3] = pV[fV + tV.kind] === CI.f.directional ? 1 : 0, XV[VV + 4] = pV[fV + tV.diffuse], XV[VV + 5] = pV[fV + tV.diffuse + 1], XV[VV + 6] = pV[fV + tV.diffuse + 2], XV[VV + 7] = pV[fV + tV.range], XV[VV + 8] = pV[fV + tV.specular], XV[VV + 9] = pV[fV + tV.specular + 1], XV[VV + 10] = pV[fV + tV.specular + 2], XV[VV + 11] = pV[fV + tV.range]
  }
  XV[PV.fogInfos] = VV.fogMode, XV[PV.fogInfos + 1] = VV.fogStart, XV[PV.fogInfos + 2] = VV.fogEnd, XV[PV.fogInfos + 3] = VV.fogDensity, XV[PV.fogColour] = VV.fogColour[0], XV[PV.fogColour + 1] = VV.fogColour[1], XV[PV.fogColour + 2] = VV.fogColour[2], XV[PV.outputHeight] = VV.renderHeight, XV[PV.animTick] = VV.animTick, XV[PV.timeMs] = VV.timeMs
}
class FI {
  constructor(VV) {
    this.instancesOf = VV
  }
  refreshModelUniforms(VV, XV, PV, tV) {
    const pV = lI(PV);
    if (pV >= 0 && pV === XV.heldVersion && XV.textures.get("diffuseSampler") === PV.diffuseTexture && XV.textures.get("reflectionCubeSampler") === PV.reflectionTexture && XV.textures.get("opacitySampler") === PV.opacityTexture && XV.textures.get("emissiveSampler") === PV.emissiveTexture) return !0;
    if (pV < 0)
      for (const fV of this.instancesOf(PV)) fV.heldVersion = -1;
    return this.writeModelUniforms(VV, XV, PV, tV), XV.heldVersion = pV, !1
  }
  writeModelUniforms(VV, XV, PV, tV) {
    const {
      ubo: pV
    } = XV, fV = PV.diffuseTexture, IV = PV.diffuseColor;
    pV.updateFloat4("vDiffuseColor", IV[0], IV[1], IV[2], PV.alpha), fV && (pV.updateFloat2("vDiffuseInfos", fV.uvSet, fV.level), pV.updateMatrixFloats("diffuseMatrix", fV.matrix)), pV.updateFloat("alphaCutOff", PV.alphaCutOff), pV.updateFloatsFrom("vEmissiveColor", PV.emissiveColor, 0, 3), pV.updateFloat3TimesFloats("vAmbientColor", tV.ambientColour, 0, PV.ambientColor);
    const SV = PV.specularColor;
    pV.updateFloat4("vSpecularColor", SV[0], SV[1], SV[2], PV.specularPower), pV.setTexture("diffuseSampler", fV);
    const gV = PV.opacityTexture;
    gV && (pV.updateFloat2("vOpacityInfos", gV.uvSet, gV.level), pV.updateMatrixFloats("opacityMatrix", gV.matrix)), pV.setTexture("opacitySampler", gV);
    const jV = PV.emissiveTexture;
    jV && (pV.updateFloat2("vEmissiveInfos", jV.uvSet, jV.level), pV.updateMatrixFloats("emissiveMatrix", jV.matrix)), pV.setTexture("emissiveSampler", jV);
    const ZV = PV.reflectionTexture;
    ZV && pV.updateMatrixFloats("reflectionMatrix", ZV.matrix), pV.updateFloat2("vReflectionInfos", ZV ? ZV.level * VV.iblIntensity : 0, PV.roughness), pV.setTexture("reflectionCubeSampler", ZV);
    const cV = VV.QL();
    for (const {
        feature: LV,
        state: TV,
        active: wV
      }
      of PV.features) {
      var bV, kV;
      if (wV) null === (bV = (kV = (0, iX.g)(LV)).bind) || void 0 === bV || bV.call(kV, TV, pV, VV, cV)
    }
  }
}

function KI(VV) {
  const XV = VV.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(XV) ? "u32" : /i32|^vec\di$/.test(XV) ? "i32" : "f32"
}

function rI(VV, XV) {
  const PV = VV.getSize(),
    tV = KI(XV),
    pV = VV => 4 === PV ? `${VV}x4` : 2 === PV ? `${VV}x2` : null;
  if ("f32" === tV) {
    if (5126 === VV.type) return 1 === PV ? "float32" : PV >= 2 && PV <= 4 ? `float32x${PV}` : null;
    if (!VV.normalized) return null;
    switch (VV.type) {
      case 5121:
        return pV("unorm8");
      case 5120:
        return pV("snorm8");
      case 5123:
        return pV("unorm16");
      case 5122:
        return pV("snorm16")
    }
    return null
  }
  const fV = "u32" === tV ? "uint" : "sint";
  switch (VV.type) {
    case 5125:
    case 5124:
      return 1 === PV ? `${fV}32` : PV <= 4 ? `${fV}32x${PV}` : null;
    case 5121:
    case 5120:
      return pV(`${fV}8`);
    case 5123:
    case 5122:
      return pV(`${fV}16`)
  }
  return null
}

function WI(VV) {
  var XV;
  const PV = /(8|16|32)(?:x(\d))?$/.exec(VV);
  return PV ? Number(PV[1]) / 8 * Number(null !== (XV = PV[2]) && void 0 !== XV ? XV : 1) : 4
}
class dI {
  constructor(VV, XV, PV) {
    this.resources = VV, this.limits = XV, this.warnOnce = PV, this.layouts = new Map
  }
  resolveInputs(VV, XV, PV, tV) {
    const pV = [],
      fV = PV.program.attributes,
      IV = [];
    for (let ZV = 0; ZV < fV.length; ZV++) {
      const PV = fV[ZV],
        SV = PV.optional ? null : this.resources.vertexInput(VV, PV.name, tV);
      if (!SV) {
        const VV = KI(PV.type),
          XV = "u32" === VV ? "uint32x4" : "i32" === VV ? "sint32x4" : "float32x4";
        IV.push(null);
        const tV = pV.find((VV => null === VV.data));
        tV ? tV.attributes.push({
          shaderLocation: ZV,
          offset: 0,
          format: XV
        }) : pV.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: ZV,
            offset: 0,
            format: XV
          }]
        });
        continue
      }
      const gV = SV.getBuffer();
      IV.push(SV);
      const jV = rI(SV, PV.type);
      if (!jV) return this.warnOnce(`format:${XV}:${PV.name}`, `${XV}'s ${PV.name} (type ${SV.type}, size ${SV.getSize()}) has no WebGPU vertex format`), null;
      const cV = SV.getIsInstanced() ? "instance" : "vertex",
        bV = SV.byteStride,
        kV = WI(jV),
        LV = pV.find((VV => VV.data === gV && VV.stride === bV && VV.step === cV && SV.byteOffset >= VV.base && SV.byteOffset - VV.base + kV <= bV));
      LV ? LV.attributes.push({
        shaderLocation: ZV,
        offset: SV.byteOffset - LV.base,
        format: jV
      }) : pV.push({
        data: gV,
        base: SV.byteOffset,
        stride: bV,
        step: cV,
        attributes: [{
          shaderLocation: ZV,
          offset: 0,
          format: jV
        }]
      })
    }
    if (pV.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${XV}`, `${XV} needs ${pV.length} vertex buffers`), null;
    let SV = "";
    for (const ZV of pV) {
      SV += `${ZV.stride}${"instance"===ZV.step?"i":"v"}`;
      for (const VV of ZV.attributes) SV += `,${VV.shaderLocation}:${VV.offset}:${VV.format}`;
      SV += ";"
    }
    let gV = this.layouts.get(SV);
    gV || (gV = {
      key: SV,
      buffers: pV.map((VV => ({
        arrayStride: VV.stride,
        stepMode: VV.step,
        attributes: VV.attributes
      }))),
      instanceEnds: pV.map((VV => {
        let XV = -1;
        if ("instance" === VV.step)
          for (const PV of VV.attributes) XV = Math.max(XV, PV.offset + WI(PV.format));
        return XV
      }))
    }, this.layouts.set(SV, gV));
    const jV = pV.map((VV => VV.base));
    return {
      program: PV,
      sources: IV,
      layout: gV,
      slotData: pV.map((VV => VV.data)),
      aXV: jV,
      buffers: [],
      offsets: jV,
      ends: [],
      state: null,
      pipelineKey: "",
      pipeline: null,
      pipelineTarget: "",
      geometry: null,
      instanceLayout: null,
      draw: null,
      retained: null,
      gpuVersion: -1,
      fitInstances: 0
    }
  }
}

function aI(VV, XV, PV, tV) {
  const pV = XV.program.program.attributes;
  for (let fV = 0; fV < pV.length; fV++) {
    if ((pV[fV].optional ? null : PV.vertexInput(VV, pV[fV].name, tV)) !== XV.sources[fV]) return !1
  }
  return !0
}
var iI = PV(39964);
const zI = new iI.hL,
  uI = new iI.hL,
  vI = new iI.Quaternion,
  DI = new Float64Array(3),
  BI = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  QI = new WeakMap,
  oI = new Float64Array(16);

function hI(VV, XV, PV) {
  var tV;
  const pV = PV.worldMatrix;
  VV.updateFloat3("viewFrom", pV[12], pV[13], pV[14]), VV.updateFloatsFrom("zenithOffset", XV.cameraOffset, 0, 3), VV.updateFloatsFrom("up", XV.up, 0, 3), XV.luminance > 0 && QI.set(XV, XV.luminance);
  const fV = null !== (tV = QI.get(XV)) && void 0 !== tV ? tV : 0;
  var IV;
  VV.updateFloat("exposure", fV), VV.updateFloat("exposureScale", fV > 0 ? (IV = fV, Math.log2(2 / Math.pow(IV, 4))) : 0), VV.updateFloat("turbidity", XV.turbidity), VV.updateFloat("rayleigh", XV.rayleigh), VV.updateFloat("mieStrength", XV.mieCoefficient), VV.updateFloat("mieFocus", XV.mieDirectionalG), VV.updateFloatsFrom("tint", XV.tint, 0, 3), VV.updateFloat("fogOn", XV.fog && PV.fogEnabled && 0 !== PV.fogMode ? 1 : 0), VV.updateFloat("ditherOn", XV.dithering ? 1 : 0);
  const SV = XV.sunPosition;
  if (zI.set(SV[0], SV[1], SV[2]), !XV.useSunPosition) {
    const VV = Math.PI * (XV.inclination - .5),
      PV = 2 * Math.PI * (XV.azimuth - .5);
    zI.set(XV.distance * Math.cos(PV) * Math.cos(VV), XV.distance * Math.sin(-VV), XV.distance * Math.sin(PV) * Math.cos(VV)), iI.Quaternion.FromUnitVectorsToRef(iI.hL.UpReadOnly, uI.set(XV.up[0], XV.up[1], XV.up[2]), vI), zI.rotateByQuaternionToRef(vI, zI)
  }
  VV.updateVector3("sun", zI), DI[0] = zI.x, DI[1] = zI.y, DI[2] = zI.z;
  const gV = oX(XV, DI, BI);
  VV.updateFloatsFrom("sunDir", gV.sunDir, 0, 3), VV.updateFloat("sunE", gV.sunE), VV.updateFloatsFrom("inScatterR", gV.inScatterR, 0, 3), VV.updateFloatsFrom("inScatterM", gV.inScatterM, 0, 3), VV.updateFloatsFrom("extinctionBeta", gV.extinctionBeta, 0, 3), VV.updateFloat("sunsetMix", gV.sunsetMix), VV.updateFloat("sunDiscE", gV.sunDiscE), VV.updateFloat("mieScale", gV.mieScale), VV.updateFloat("mieBase", gV.mieBase), VV.updateFloat("mieSlope", gV.mieSlope)
}

function qI(VV, XV) {
  const PV = XV.fogEnabled && 0 !== XV.fogMode ? 1 : 0,
    tV = XV.fogColour;
  VV.updateFloat3("fogColour", tV[0] * PV, tV[1] * PV, tV[2] * PV), VV.updateFloatsFrom("skyLightColour", XV.skyLightColour, 0, 3), VV.updateFloatsFrom("ambientLightColour", XV.ambientLightColour, 0, 3);
  const pV = XV.gpV;
  VV.updateFloat("sunOpacity", pV[0]), VV.updateFloat("moonOpacity", pV[1]), VV.updateFloat("starOpacity", pV[2])
}

function GI(VV, XV) {
  const PV = oI;
  PV[0] = XV.far, PV[5] = XV.far, PV[10] = XV.far, PV[15] = 1;
  const tV = VV.infiniteDistance;
  for (let pV = 0; pV < 3; pV++) PV[12 + pV] = VV.position[pV] + (tV ? XV.worldMatrix[12 + pV] : 0);
  return oI
}
var JI;
const NI = "earth-sky-lut",
  RI = new WeakMap;

function MI(VV) {
  let XV = RI.get(VV);
  if (!XV) {
    const PV = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    XV = {
      view: VV.createTexture({
        label: NI,
        size: [...xX],
        format: "rgba16float",
        usage: PV
      }).createView(),
      sampler: VV.createSampler({
        label: NI,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, RI.set(VV, XV)
  }
  return XV
}

function AI() {
  const {
    lookup: VV,
    lookupSampler: XV
  } = zX.u, PV = GPUShaderStage.FRAGMENT;
  return [{
    binding: VV,
    visibility: PV,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: XV,
    visibility: PV,
    sampler: {
      type: "filtering"
    }
  }]
}

function yI(VV) {
  const {
    view: XV,
    sampler: PV
  } = MI(VV), {
    lookup: tV,
    lookupSampler: pV
  } = zX.u;
  return [{
    binding: tV,
    resource: XV
  }, {
    binding: pV,
    resource: PV
  }]
}
const xI = [...new Set((null !== (JI = yf().match(/\bsky\.\w+/g)) && void 0 !== JI ? JI : []).map((VV => VV.slice(4))))].map((VV => Ef.slots.get(VV)));
class HI {
  constructor(VV, XV) {
    this.device = VV, this.handle = {}, this.drawn = new Float32Array(Ef.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const PV = MI(VV);
    this.target = PV.view, XV.bindEngineTexture(this.handle, PV), this.layout = VV.createBindGroupLayout({
      label: NI,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(VV, XV) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: PV
    } = this;
    if (xI.every((XV => {
        let {
          offset: tV,
          floats: pV
        } = XV;
        for (let fV = tV; fV < tV + pV; fV++)
          if (VV[fV] !== PV[fV]) return !1;
        return !0
      }))) return;
    let tV = this.groups.get(XV);
    tV || (tV = this.device.createBindGroup({
      label: NI,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: XV
        }
      }]
    }), this.groups.set(XV, tV)), this.pending = {
      data: VV,
      group: tV
    }
  }
  encode(VV) {
    const {
      pending: XV,
      pipeline: PV
    } = this;
    if (!XV || !PV) return;
    this.pending = null, this.drawn.set(XV.data.subarray(0, this.drawn.length));
    const tV = VV.beginRenderPass({
      label: NI,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    tV.setPipeline(PV), tV.setBindGroup(0, XV.group), tV.draw(3), tV.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const VV = this.device.createShaderModule({
      label: NI,
      code: yf()
    });
    this.device.createRenderPipelineAsync({
      label: NI,
      layout: this.device.createPipelineLayout({
        label: NI,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: VV,
        entryPoint: "vs"
      },
      fragment: {
        module: VV,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((VV => {
      this.pipeline = VV
    }), (VV => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", VV), ZX(this.device, "mesh", NI, VV)
    }))
  }
}
var mI = PV(40416),
  VS = PV(40289);
const XS = new Float64Array(9),
  PS = new Float64Array(3),
  tS = new Float64Array(4);

function pS(VV, XV) {
  return XS[3 * VV] * XS[3 * XV] + XS[3 * VV + 1] * XS[3 * XV + 1] + XS[3 * VV + 2] * XS[3 * XV + 2]
}

function fS(VV, XV, PV) {
  return PS[VV] * PS[XV] - pS(VV, XV) / PV
}

function IS(VV, XV, PV, tV, pV) {
  const fV = Math.sqrt(XV * XV - VV * PV),
    IV = Math.floor((XV - fV) / PV) - 2,
    SV = Math.ceil((XV + fV) / PV) + 2,
    gV = PV > 0 && IV <= SV;
  tS[pV] = gV ? Math.min(Math.max(IV, 0), tV) : 0, tS[pV + 1] = gV ? Math.min(Math.max(SV, 0), tV) : tV
}

function SS(VV, XV, PV, tV, pV, fV) {
  VV[4 * XV] = PV, VV[4 * XV + 1] = tV, VV[4 * XV + 2] = pV, VV[4 * XV + 3] = fV
}

function gS(VV, XV, PV, tV, pV) {
  const fV = XV;
  if (fV[1] || fV[3] || fV[4] || fV[7] || fV[12] || fV[13] || fV[15] || !(fV[0] && fV[5] && fV[11] && tV > 0 && pV > 0)) return !1;
  const IV = 1 / fV[11],
    SV = 2 / (fV[0] * tV),
    gV = -2 / (fV[5] * pV),
    jV = -(1 + fV[8] * IV) / fV[0],
    ZV = (1 - fV[9] * IV) / fV[5];
  for (let TV = 0; TV < 3; TV++) XS[TV] = PV[TV] * SV, XS[3 + TV] = PV[4 + TV] * gV, XS[6 + TV] = PV[TV] * jV + PV[4 + TV] * ZV + PV[8 + TV] * IV;
  const cV = pS(2, 2),
    bV = Math.cos(VV.angle) * Math.sqrt(cV);
  if (!(bV > 0)) return !1;
  const kV = VV.uniform,
    LV = VV.screen;
  LV[0] = pS(0, 0) / cV, LV[1] = 2 * pS(0, 1) / cV, LV[2] = pS(1, 1) / cV, LV[3] = 2 * pS(0, 2) / cV, LV[4] = 2 * pS(1, 2) / cV;
  for (let TV = 0; TV < 3; TV++) PS[TV] = (XS[3 * TV] * kV[0] + XS[3 * TV + 1] * kV[1] + XS[3 * TV + 2] * kV[2]) / bV, LV[5 + TV] = PS[TV];
  return function(VV, XV, PV, tV) {
    const pV = fS(0, 0, VV),
      fV = fS(0, 1, VV),
      IV = fS(1, 1, VV),
      SV = fS(0, 2, VV),
      gV = fS(1, 2, VV),
      jV = fS(2, 2, VV),
      ZV = pV * IV - fV ** 2;
    IS(IV * jV - gV ** 2, fV * gV - SV * IV, ZV, XV, 0), IS(pV * jV - SV ** 2, fV * SV - pV * gV, ZV, PV, 2);
    const cV = tS[0],
      bV = tS[1],
      kV = tS[2],
      LV = tS[3];
    SS(tV, 0, 0, 0, XV, kV), SS(tV, 1, 0, LV, XV, PV - LV), SS(tV, 2, 0, kV, cV, LV - kV), SS(tV, 3, bV, kV, XV - bV, LV - kV), SS(tV, 4, cV, kV, bV - cV, LV - kV)
  }(cV, tV, pV, VV.cut), VV.width = tV, VV.height = pV, !0
}
class jS {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function ZS(VV, XV, PV, tV, pV) {
  const fV = VV[XV + 12] - PV[0],
    IV = VV[XV + 13] - PV[1],
    SV = VV[XV + 14] - PV[2],
    gV = Math.hypot(fV, IV, SV),
    jV = Math.hypot(VV[XV], VV[XV + 1], VV[XV + 2]),
    ZV = Math.hypot(VV[XV + 4], VV[XV + 5], VV[XV + 6]);
  return gV > 0 && jV > 0 && ZV > 0 && (pV.angle = Math.atan(Math.hypot(jV, ZV) / (2 * gV)) + tV, pV.pad = tV, pV.ringTan = 1.6 * Math.min(jV, ZV) / (2 * gV), pV.uniform[0] = fV / gV, pV.uniform[1] = IV / gV, pV.uniform[2] = SV / gV, pV.uniform[3] = Math.cos(pV.angle), !0)
}

function cS(VV, XV, PV) {
  const tV = Math.min(Math.abs(VV[0]) * XV, Math.abs(VV[5]) * PV) / 2;
  return tV > 0 ? Math.atan(1 / tV) : Math.PI / 2
}

function bS(VV, XV) {
  const PV = VV.angle + XV;
  return XV <= VV.pad && PV < Math.PI / 2 && Math.tan(PV) <= VV.ringTan
}

function kS(VV, XV) {
  const PV = VV.uniform,
    tV = -Math.sin(VV.angle);
  for (let pV = 8; pV < 24; pV += 4)
    if (XV[pV] * PV[0] + XV[pV + 1] * PV[1] + XV[pV + 2] * PV[2] < tV) return !1;
  return !0
}
const LS = (VV, XV) => ({
    srcFactor: VV,
    dstFactor: XV,
    operation: "add"
  }),
  TS = new WeakMap,
  wS = {
    color: tI.color,
    alpha: LS("one", "one-minus-src-alpha")
  };
class nS {
  constructor() {
    this.geometry = (0, VS.j)(function() {
      const VV = (0, mI.k)({
          width: 1,
          height: 1
        }),
        {
          positions: XV,
          normals: PV,
          uvs: tV,
          indices: pV
        } = VV,
        fV = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const IV of [1, 1.6])
        for (let pV = 0; pV < 4; pV++) XV.push(VV.positions[3 * pV] * IV, VV.positions[3 * pV + 1] * IV, 0), PV.push(0, 0, -1), tV.push((VV.uvs[2 * pV] - .5) * IV + .5, (VV.uvs[2 * pV + 1] - .5) * IV + .5), fV.push(1, 1, 1, 0);
      for (let IV = 0; IV < 4; IV++) {
        const VV = (IV + 1) % 4;
        pV.push(4 + IV, 8 + IV, 8 + VV, 4 + IV, 8 + VV, 4 + VV)
      }
      return {
        positions: XV,
        normals: PV,
        uvs: tV,
        indices: pV,
        named: {
          color: fV
        }
      }
    }()), this.cone = new jS, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new jS, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  sk(VV, XV, PV) {
    this.projection.set(PV.projectionMatrix);
    const tV = cS(PV.projectionMatrix, PV.renderWidth, PV.renderHeight),
      pV = this.eye;
    for (let IV = 0; IV < 3; IV++) pV[IV] = PV.worldMatrix[12 + IV];
    this.width = PV.renderWidth, this.height = PV.renderHeight, this.sighted = null;
    let fV = null;
    for (const IV of VV) {
      const VV = IV.material.model,
        SV = IV.slotOffset / 4,
        gV = this.spare;
      if (null !== VV && void 0 !== VV && VV.skyBody && VV.alpha * XV[SV + 16] > 0 && (this.sighted ??= IV, ZS(XV, SV, pV, tV, gV) && kS(gV, PV.frustum) && bS(gV, tV))) {
        if (fV) return null;
        fV = IV, this.spare = this.cone, this.cone = gV, this.opaque = VV.alpha * XV[SV + 16] >= 1
      }
    }
    return fV && gS(this.cone, PV.projectionMatrix, PV.worldMatrix, PV.renderWidth, PV.renderHeight) ? fV : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(VV, XV, PV) {
    const tV = this.madeOf;
    return tV[0] === VV && tV[1] === XV && tV[2] === PV.program && tV[3] === PV.state || (tV.splice(0, 4, VV, XV, PV.program, PV.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(VV, XV) {
    (this.building ? XV && this.complete : this.warmOn.has(VV)) ? this.warmOn.add(VV): (this.warmOn.delete(VV), this.cold = !0)
  }
  secondKey(VV) {
    let XV = this.secondKeys.get(VV);
    return XV || (XV = {}, this.secondKeys.set(VV, XV)), XV
  }
  warm(VV) {
    for (const XV of VV) this.warmDraw(XV)
  }
  warmDraw(VV) {
    let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    VV ? XV.push(VV) : this.complete = !1
  }
  set(VV, XV, PV, tV, pV, fV, IV) {
    for (const SV of VV) SV === pV ? this.list.push(fV, IV) : this.list.push(SV === VV[0] ? XV : SV === PV ? tV : SV);
    this.twins.set(XV, VV[0]), this.needs.push(XV, VV[0]), tV && (this.twins.set(tV, PV), this.needs.push(tV, PV)), this.needs.push(fV, IV)
  }
  setNight(VV, XV, PV, tV) {
    this.list.push(VV[0], tV, XV);
    for (const pV of VV) pV !== VV[0] && pV !== XV && pV !== PV && this.list.push(pV);
    this.needs.push(VV[0], XV, tV)
  }
  draw(VV, XV) {
    if (0 === this.twins.size) return XV(this.list);
    const {
      cut: PV,
      width: tV,
      height: pV
    } = this.cone, fV = this.one;
    let IV = 0;
    for (const SV of this.list) {
      const gV = this.twins.get(SV);
      if (fV[0] = SV, gV) {
        for (let tV = 0; tV < PV.length; tV += 4) PV[tV + 2] > 0 && PV[tV + 3] > 0 && (VV.setScissorRect(PV[tV], PV[tV + 1], PV[tV + 2], PV[tV + 3]), fV[0] = tV < 16 ? gV : SV, IV += XV(fV));
        VV.setScissorRect(0, 0, tV, pV)
      } else IV += XV(fV)
    }
    return IV
  }
  fits(VV) {
    const {
      targetWidth: XV,
      targetHeight: PV
    } = VV;
    return XV === this.cone.width && PV === this.cone.height && bS(this.cone, cS(this.projection, XV, PV))
  }
  aheadOn(VV) {
    return this.ahead && VV.targetWidth === this.width && VV.targetHeight === this.height
  }
}
class eS {
  constructor(VV, XV) {
    this.device = VV, this.resources = XV, this.version = 0, this.data = new Float32Array(SP.floats), this.ubo = new EI(SP.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(VV, XV, PV, tV) {
    var pV;
    if (! function(VV) {
        return !!VV && XP.c.some((XV => {
          var PV;
          return !(null === (PV = (0, uX.h)(VV.defineFor(XV))) || void 0 === PV || !PV.sky)
        }))
      }(tV)) return;
    const fV = this.ubo;
    let IV = jP;
    XV && (hI(fV, XV, VV), qI(fV, VV), fV.updateFloat4("fogInfos", VV.fogMode, VV.fogStart, VV.fogEnd, VV.fogDensity), fV.updateFloatsFrom("boxCentre", GI(XV, VV), 12, 3), fV.updateFloat("boxHalf", VV.far / 2), IV = ZP);
    let SV = null;
    !XV && PV && (SV = this.resources.boundTexture(PV), SV && (fV.updateMatrixFloats("cubeMatrix", PV.matrix), fV.updateFloat("cubeLevel", PV.level), fV.updateFloat("cubeOppositeZ", PV.invertZ ? 1 : 0), fV.updateFloat("cubeLuminance", "cube" === PV.source.kind && PV.source.luminance ? 1 : 0), IV = cP)), fV.updateFloatsFrom("clear", VV.clearColour, 0, 3), fV.updateFloat("kind", IV), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (pV = SV) && void 0 !== pV ? pV : this.standInCube())
  }
  entries() {
    var VV;
    const XV = zX.u,
      PV = null !== (VV = this.cube) && void 0 !== VV ? VV : this.standInCube();
    return [{
      binding: XV.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: XV.cube,
      resource: PV.view
    }, {
      binding: XV.sampler,
      resource: PV.sampler
    }, ...yI(this.device)]
  }
  bindCube(VV) {
    var XV;
    (null === (XV = this.cube) || void 0 === XV ? void 0 : XV.view) === VV.view && this.cube.sampler === VV.sampler || (this.cube = VV, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * SP.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const VV = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: VV.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: "shader-pack-sky-stand-in"
        })
      }
    }
    return this.standIn
  }
}
var sS = PV(41734);
const YS = new WeakMap,
  US = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  CS = new WeakMap;

function lS(VV) {
  let XV = CS.get(VV);
  if (!XV) {
    const PV = zX.q,
      tV = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      pV = VV.createTexture({
        label: "shader-pack-noise",
        size: [PV, PV],
        format: "rgba8unorm",
        usage: tV
      });
    VV.queue.writeTexture({
      texture: pV
    }, (0, zX.M)(), {
      bytesPerRow: 4 * PV
    }, [PV, PV]);
    const fV = VV.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    XV = {
      view: pV.createView(),
      sampler: fV
    }, CS.set(VV, XV)
  }
  return XV
}
const ES = {
  tile: new WeakMap,
  reach: new WeakMap
};

function OS(VV, XV) {
  let PV = ES[XV].get(VV);
  if (!PV) {
    const tV = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [pV, fV] = "tile" === XV ? ["sky-cells", "r32float"] : ["sky-cell-reach", sS.k.reach.format];
    PV = VV.createTexture({
      label: pV,
      size: [sS.k.size, sS.k.size],
      format: fV,
      usage: tV
    }).createView(), ES[XV].set(VV, PV)
  }
  return PV
}

function FS(VV) {
  return OS(VV, "tile")
}

function KS(VV) {
  return OS(VV, "reach")
}

function rS(VV) {
  return `${VV.depth?"-depth":""}${VV.sunShadow?"-shadow":""}${VV.shadowMask?"-mask":""}${VV.sky?"-sky":""}${VV.noise?"-noise":""}${VV.cells?"-cells":""}${"reach"===VV.cells?"-reach":""}`
}

function WS(VV) {
  let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${VV.depth||XV&&VV.shadowMask?"terrain-":""}shader-pack-inputs${rS(VV)}`
}

function dS(VV, XV) {
  let PV = YS.get(VV);
  PV || (PV = new Map, YS.set(VV, PV));
  const tV = rS(XV);
  let pV = PV.get(tV);
  if (!pV) {
    const fV = [{
      binding: zX.d,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: zX.h
      }
    }, {
      binding: zX.C,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (XV.depth && fV.push({
        binding: zX.r,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), XV.sunShadow && fV.push(... function() {
        const VV = GPUShaderStage.FRAGMENT,
          XV = zX.v;
        return [{
          binding: XV.uniform,
          visibility: VV,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: XV.Hb,
          visibility: VV,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: XV.special,
          visibility: VV,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: XV.volume,
          visibility: VV,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: XV.sampler,
          visibility: VV,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: XV.entities,
          visibility: VV,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: XV.entityGrids,
          visibility: VV,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), XV.shadowMask && fV.push({
        binding: zX.z,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), XV.sky && fV.push(... function() {
        const VV = GPUShaderStage.FRAGMENT,
          XV = zX.u;
        return [{
          binding: XV.uniform,
          visibility: VV,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * SP.floats
          }
        }, {
          binding: XV.cube,
          visibility: VV,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: XV.sampler,
          visibility: VV,
          sampler: {
            type: "filtering"
          }
        }, ...AI()]
      }()), XV.noise && fV.push(... function() {
        const VV = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: zX.n.texture,
          visibility: VV,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: zX.n.sampler,
          visibility: VV,
          sampler: {
            type: "filtering"
          }
        }]
      }()), XV.cells) {
      const VV = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      fV.push({
        binding: sS.k.texture,
        visibility: VV,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === XV.cells && fV.push({
        binding: sS.k.reach.texture,
        visibility: VV,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    pV = VV.createBindGroupLayout({
      label: WS(XV),
      entries: fV
    }), PV.set(tV, pV)
  }
  return pV
}

function aS(VV) {
  return dS(VV, US)
}

function iS(VV, XV) {
  if (!XV) return !1;
  const PV = (0, uX.h)(VV);
  return !!PV && Qt(PV, XV)
}

function zS(VV) {
  var XV;
  return !(null === (XV = (0, uX.h)(VV)) || void 0 === XV || !XV.sky)
}

function uS(VV) {
  var XV;
  return !(null === (XV = (0, uX.h)(VV)) || void 0 === XV || !XV.noise)
}

function vS(VV) {
  const XV = (0, uX.h)(VV);
  return null !== XV && void 0 !== XV && XV.skyCellReach ? "reach" : !(null === XV || void 0 === XV || !XV.skyCells) && "tile"
}

function DS(VV, XV) {
  let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!wp(XV)) return [];
  return [dS(VV, {
    depth: jp(XV.packVariant),
    sunShadow: iS(XV.packVariant, PV),
    shadowMask: tV,
    sky: zS(XV.packVariant),
    noise: uS(XV.packVariant),
    cells: vS(XV.packVariant)
  })]
}
class BS {
  constructor(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = VV, this.sunShadow = PV, this.sky = tV, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(zX.h), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = VV.createBuffer({
      label: "shader-pack-inputs",
      size: zX.h,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const pV = (0, zX.F)(XV);
    this.textures = VV.createBuffer({
      label: "shader-pack-textures",
      size: pV.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), VV.queue.writeBuffer(this.textures, 0, pV), this.bindGroup = VV.createBindGroup({
      label: "shader-pack-inputs",
      layout: aS(VV),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: zX.d,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: zX.C,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(VV, XV, PV) {
    (0, zX.P)(this.data, {
      seconds: VV.seconds(),
      lit: PV,
      renderOffset: VV.renderOffset(),
      sunDirection: VV.sunDirection(),
      eyePosition: XV,
      shadowDirection: VV.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(VV, XV) {
    var PV;
    let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const SV = XV ? this.sunShadow : null;
    if ((XV || tV) && !SV) throw new Error("A shader pack program binds sun shadows on a page without them");
    const gV = pV ? this.sky : null;
    if (pV && !gV) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!VV && !SV && !gV && !fV && !IV) return this.bindGroup;
    VV && this.depthView !== VV && (this.depthView = VV, this.forgetGroups((VV => VV.depth))), tV && this.maskView !== tV && (this.maskView = tV, this.forgetGroups((VV => !!VV.shadowMask))), gV && this.skyVersion !== gV.version && (this.skyVersion = gV.version, this.forgetGroups((VV => !!VV.sky)));
    const jV = (VV ? 1 : 0) | (SV ? 2 : 0) | (tV ? 4 : 0) | (gV ? 8 : 0) | (fV ? 16 : 0) | (IV ? 32 : 0) | ("reach" === IV ? 64 : 0);
    let ZV = null === (PV = this.partsBindGroups[jV]) || void 0 === PV ? void 0 : PV.group;
    if (!ZV) {
      const XV = {
          depth: !!VV,
          sunShadow: !!SV,
          shadowMask: !!tV,
          sky: pV,
          noise: fV,
          cells: IV
        },
        PV = this.entries();
      if (VV && PV.push({
          binding: zX.r,
          resource: VV
        }), SV && PV.push(...SV.entries()), tV && PV.push({
          binding: zX.z,
          resource: tV
        }), gV && PV.push(...gV.entries()), fV) {
        const {
          view: VV,
          sampler: XV
        } = lS(this.device);
        PV.push({
          binding: zX.n.texture,
          resource: VV
        }, {
          binding: zX.n.sampler,
          resource: XV
        })
      }
      IV && PV.push({
        binding: sS.k.texture,
        resource: FS(this.device)
      }), "reach" === IV && PV.push({
        binding: sS.k.reach.texture,
        resource: KS(this.device)
      }), ZV = this.device.createBindGroup({
        label: WS(XV, !0),
        layout: dS(this.device, XV),
        entries: PV
      }), this.partsBindGroups[jV] = {
        parts: XV,
        group: ZV
      }
    }
    return ZV
  }
  forgetGroups(VV) {
    for (const [XV, PV] of this.partsBindGroups.entries()) PV && VV(PV.parts) && (this.partsBindGroups[XV] = void 0)
  }
  bind(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    VV.setBindGroup(zX.g, this.bindGroupFor(XV, PV, tV, pV, fV, IV))
  }
}
const QS = {
  name: "earthSky",
  uniqueId: -1
};
class oS {
  constructor(VV, XV, PV) {
    this.meshes = VV, this.device = XV, this.resources = PV, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new nS, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  earthSkyProgramFor(VV) {
    const XV = this.plainEarthSky(VV);
    if (0 === this.skyPackVariant) return XV;
    const PV = this.skyPackVariant,
      tV = VI(PV),
      pV = this.meshes.programOnce(tV, tV, {
        ...US,
        noise: uS(PV),
        cells: vS(PV)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => XI(PV)));
    return pV && !pV.failed ? pV : XV
  }
  plainEarthSky(VV) {
    return VV ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", XI(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", XI(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const VV = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(VI(this.skyPackVariant));
    return VV && !VV.failed ? VV.key : "earthSky"
  }
  pushEarthSky(VV, XV) {
    this.earthSkyLut ??= new HI(this.device, this.resources);
    const PV = this.meshes.lists.skyDraws[0],
      tV = PV && function(VV) {
        var XV;
        const PV = VV.material.model,
          tV = null === PV || void 0 === PV ? void 0 : PV.reflectionTexture,
          pV = null === (XV = VV.unit) || void 0 === XV ? void 0 : XV.owner;
        if (null === PV || void 0 === PV || !PV.stars || !tV || "cube" !== tV.source.kind || !tV.source.luminance || tV.invertZ || !pV) return !1;
        return function(VV) {
          for (let XV = 0; XV < 16; XV++)
            if (VV[XV] !== (XV % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(tV.matrix) && pV.infiniteDistance && function(VV) {
          const XV = VV[0];
          return XV > 0 && VV[5] === XV && VV[10] === XV && 0 === VV[1] && 0 === VV[2] && 0 === VV[4] && 0 === VV[6] && 0 === VV[8] && 0 === VV[9]
        }(pV.getWorldMatrix().m) && !(PV.fogEnabled && pV.applyFog)
      }(PV) ? PV : null;
    let pV = null;
    if (tV) {
      const VV = tV.material.model.reflectionTexture;
      pV = this.starsAt ??= {
        cube: VV,
        brightness: 0
      }, pV.cube = VV, pV.brightness = function(VV, XV) {
        var PV, tV;
        const pV = VV.material.model;
        return pV.reflectionTexture.level * XV * pV.alpha * (null !== (PV = null === (tV = VV.unit) || void 0 === tV ? void 0 : tV.owner.visibility) && void 0 !== PV ? PV : 1)
      }(tV, XV)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(VV, tV, pV);
    const fV = !!pV && pV.brightness > 0,
      IV = this.earthSkyDraw(this.earthSkyProgramFor(fV), VV, pV);
    if (!IV) return;
    this.placeEarthSky(IV, VV);
    const SV = this.meshes.compiling > 0 || !IV.inputs.pipeline;
    !fV && SV ? this.standIn(IV, this.plainEarthSky(!0), VV, pV) : SV && this.earthSkyStarless && this.standIn(IV, this.earthSkyStarless, VV, null), tV && this.meshes.lists.skyDraws.shift(), IV.warms = tV, this.meshes.lists.skyDraws.unshift(IV)
  }
  pushPackSky(VV, XV, PV) {
    const tV = this.earthSkyProgramFor(!1),
      pV = tV.program.material.slots.has(Ff),
      fV = XV && PV.brightness > 0 && pV ? this.starsProgram(!1) : null,
      IV = fV && this.earthSkyDraw(fV, VV, PV),
      SV = this.earthSkyDraw(tV, VV, null);
    if (!SV) return;
    const gV = this.plainEarthSky(!1),
      jV = tV !== gV && (this.meshes.compiling > 0 || !SV.inputs.pipeline || this.meshes.awaitsCells(tV));
    if (this.placeEarthSky(SV, VV), jV) {
      this.standIn(SV, gV, VV, null);
      const PV = XV ? this.plainEarthSky(!0) : this.earthSkyProgram;
      SV.whileCompiling && PV && this.standIn(SV.whileCompiling, PV, VV, null)
    }
    const ZV = IV && this.earthSkyDraw(tV, VV, null, !0);
    ZV && (ZV.slotOffset = IV.slotOffset = SV.slotOffset, ZV.whileCompiling = SV, ZV.needs = IV, IV.whileCompiling = XV, IV.needs = ZV, this.meshes.lists.skyDraws[0] = IV), this.meshes.lists.skyDraws.unshift(ZV || SV), pV && this.pushSkyBodyCover(VV, tV, ZV ? IV : null, PV)
  }
  pushSkyBodyCover(VV, XV, PV, tV) {
    const pV = this.skyBodyCover,
      fV = this.meshes.lists.skyDraws,
      IV = pV.sk(fV, this.meshes.meshSlots.data, this.meshes.view),
      SV = pV.sighted;
    if (!SV && !tV) return;
    if (this.coverProgram(XV), !IV) {
      if (SV && (pV.ahead = !0, pV.warming("ahead", XV, SV))) {
        if (pV.warmDraw(this.bodyCoverDraw(SV, SV.program, 2)), this.ringedProgram(SV)) {
          const fV = this.coverDraws(VV, XV, PV, tV, SV);
          pV.warm(PV ? fV : [fV[0], fV[2], fV[3]]), this.warmCoverGate(VV, XV, PV)
        }
        PV || this.warmDusk(VV, XV)
      }
      return
    }
    const gV = null !== PV && pV.opaque,
      jV = pV.warming(gV ? "once" : PV ? "pass" : "day", XV, IV);
    if (gV) {
      const SV = this.bodyCoverDraw(IV, IV.program, 2);
      return void(SV && (SV.count = 6, pV.setNight(fV, PV, IV, SV), jV && this.ringedProgram(IV) && (pV.warm(this.coverDraws(VV, XV, PV, tV, IV)), this.warmCoverGate(VV, XV, PV))))
    }
    const ZV = this.coverDraws(VV, XV, PV, tV, IV),
      cV = ZV[0],
      bV = ZV[1],
      kV = ZV[2],
      LV = ZV[3];
    cV && kV && LV && (bV || !PV) && (cV.slotOffset = fV[0].slotOffset, bV && (bV.slotOffset = cV.slotOffset), pV.set(fV, cV, PV, bV, IV, kV, LV), jV && (pV.warmDraw(this.bodyCoverDraw(IV, IV.program, 2)), this.warmCoverGate(VV, XV, PV))), jV && !PV && (pV.ahead ||= !this.ringedProgram(IV), this.warmDusk(VV, XV))
  }
  warmCoverGate(VV, XV, PV) {
    const tV = this.coverProgram(XV);
    this.skyBodyCover.warmDraw(tV && this.earthSkyDraw(tV, VV, null, null === PV, this.skyBodyCover.cone.screen))
  }
  warmDusk(VV, XV) {
    const PV = this.skyBodyCover;
    PV.warmDraw(this.earthSkyDraw(this.starsProgram(!1), VV, null), PV.dusk), PV.warmDraw(this.earthSkyDraw(this.starsProgram(!0), VV, null, !1, PV.cone.screen), PV.dusk), PV.warmDraw(this.earthSkyDraw(XV, VV, null, !0), PV.dusk)
  }
  coverDraws(VV, XV, PV, tV, pV) {
    const fV = this.coverProgram(XV),
      IV = this.skyBodyCover.cone.screen,
      SV = this.coverMade;
    SV[0] = fV && this.earthSkyDraw(fV, VV, null, null !== PV, IV), SV[1] = PV && this.earthSkyDraw(this.starsProgram(!0), VV, tV, !1, IV);
    const gV = this.ringedProgram(pV);
    return SV[2] = gV && this.bodyCoverDraw(pV, gV, 0), SV[3] = gV && SV[2] && this.bodyCoverDraw(pV, gV, 1), SV
  }
  coverProgram(VV) {
    var XV;
    if ((null === (XV = this.covered) || void 0 === XV ? void 0 : XV[0]) !== VV) {
      const XV = this.meshes.programOnce(`${VV.key}-cover`, `${VV.key}-cover`, VV.packParts, "the sky's cover of the sun and moon", (() => XI(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [VV, XV], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(VV) {
    return VV ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", PI(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", PI(), "earthSky")
  }
  ringedProgram(VV) {
    const XV = this.ringedPrograms.get(VV.program);
    if (void 0 !== XV) return XV;
    const PV = this.meshes.drawDefines.drawStates.get(VV.unit);
    if (!PV) return null;
    const tV = PV.defines,
      pV = {
        ...tV,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      fV = tV.ALPHABLEND && !(tV.ALPHATEST || tV.VERTEXCOLOR || tV.INSTANCES || tV.PREMULTIPLYALPHA) ? this.meshes.programWithModel(PV.model, pV, kI(bI(pV))) : null;
    return this.ringedPrograms.set(VV.program, fV), fV
  }
  bodyCoverDraw(VV, XV, PV) {
    const tV = this.skyBodyCover.geometry,
      pV = VV.material.model,
      fV = this.meshes.modelInstance(pV, XV),
      IV = fV.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(VV.unit.owner.xJ(), fV, pV, this.meshes.view),
      SV = 1 === PV ? this.skyBodyCover.secondKey(fV) : fV,
      gV = this.meshes.bindMaterial(fV, IV) && this.meshes.vertexInputs(SV, tV, "skyBodyCover", XV, tV),
      jV = this.resources.modelIndex(tV),
      ZV = this.resources.gpuBuffer(jV);
    if (!gV || !ZV) return null;
    const cV = this.meshes.makeDraw(XV, gV, function(VV) {
      let XV = TS.get(VV);
      if (!XV) {
        const PV = LS("dst-alpha", "one-minus-dst-alpha");
        XV = [{
          ...VV,
          key: `${VV.key}|cover-body1`,
          blend: LS("zero", "one"),
          blendAlpha: LS("zero", "src-alpha")
        }, {
          ...VV,
          key: `${VV.key}|cover-body2`,
          blend: PV,
          blendAlpha: LS("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...VV,
          key: `${VV.key}|cover-night`,
          blend: PV,
          blendAlpha: LS("zero", "zero"),
          canvasAlphaOne: !0
        }], TS.set(VV, XV)
      }
      return XV
    }(VV.state)[PV], fV, 1);
    return cV.indexBuffer = ZV, cV.indexFormat = this.resources.indexFormat(jV), cV.count = 30, cV.slotOffset = VV.slotOffset, cV
  }
  placeEarthSky(VV, XV) {
    this.earthSkyLut.update(VV.material.data, VV.material.buffer);
    const PV = GI(XV, this.meshes.view);
    VV.slotOffset = this.meshes.writeMeshSlot(PV, 1), VV.whileCompiling = null, VV.warms = null
  }
  standIn(VV, XV, PV, tV) {
    const pV = XV === VV.program ? null : this.earthSkyDraw(XV, PV, tV);
    pV && (pV.slotOffset = VV.slotOffset, pV.whileCompiling = pV.needs = pV.warms = null, VV.whileCompiling = pV)
  }
  earthSkyDraw(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const fV = tV ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let IV = fV.get(VV);
    IV || (IV = this.meshes.newMaterialInstance(QS, null, VV), IV.ubo.setTexture(Rf.name, this.earthSkyLut.handle), fV.set(VV, IV)), hI(IV.ubo, XV, this.meshes.view), pV && IV.ubo.updateFloatsFrom(Wf, pV, 0, 8), "earthSky" === VV.kind ? (IV.ubo.updateFloat("stars", PV ? PV.brightness : 0), IV.ubo.setTexture(lf.name, PV ? PV.cube : this.noStarsCube())) : (qI(IV.ubo, this.meshes.view), IV.ubo.updateFloat(Ff, tV ? 1 : 0));
    const SV = this.meshes.vertexInputs(IV, QS, "earthSky", VV, null);
    if (VV.failed || !SV || !this.meshes.bindMaterial(IV, !1)) return null;
    let gV = SV.state;
    if (!gV)
      if (gV = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), VV === this.earthSkyStarsOnly || VV === this.earthSkyStarsCover) {
        const {
          color: XV,
          alpha: PV
        } = VV === this.earthSkyStarsOnly ? tI : wS;
        gV = {
          ...gV,
          key: `${gV.key}|stars`,
          blend: XV,
          blendAlpha: PV
        }
      } else tV && (gV = {
        ...gV,
        key: `${gV.key}|open`,
        gateOpen: !0
      });
    const jV = this.meshes.makeDraw(VV, SV, gV, IV, 1);
    return jV.count = sf.length, jV
  }
  noStarsCube() {
    if (!this.noStars) {
      const VV = "earth-sky-no-stars",
        XV = this.device.createTexture({
          label: VV,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: XV.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: VV
        })
      })
    }
    return this.noStars
  }
}
const hS = "sky-cells",
  qS = new WeakMap;

function GS(VV, XV) {
  return VV.createBindGroupLayout({
    label: hS,
    entries: XV
  })
}
class JS {
  constructor(VV) {
    this.device = VV, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const XV = GPUShaderStage.COMPUTE,
      {
        out: PV
      } = sS.k.bindings,
      tV = GS(VV, [{
        binding: PV,
        visibility: XV,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      pV = GS(VV, [{
        binding: zX.d,
        visibility: XV,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: zX.n.texture,
        visibility: XV,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: zX.n.sampler,
        visibility: XV,
        sampler: {
          type: "filtering"
        }
      }]),
      fV = GS(VV, []);
    this.layout = VV.createPipelineLayout({
      label: hS,
      bindGroupLayouts: [tV, fV, fV, pV]
    });
    const IV = VV.createBuffer({
        label: hS,
        size: zX.h,
        usage: GPUBufferUsage.UNIFORM
      }),
      SV = lS(VV);
    this.groups = {
      own: VV.createBindGroup({
        label: hS,
        layout: tV,
        entries: [{
          binding: PV,
          resource: FS(VV)
        }]
      }),
      empty: VV.createBindGroup({
        label: hS,
        layout: fV,
        entries: []
      }),
      pack: VV.createBindGroup({
        label: hS,
        layout: pV,
        entries: [{
          binding: zX.d,
          resource: {
            buffer: IV
          }
        }, {
          binding: zX.n.texture,
          resource: SV.view
        }, {
          binding: zX.n.sampler,
          resource: SV.sampler
        }]
      })
    }
  }
  update(VV) {
    var XV, PV;
    const tV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.skyCellsCodeId()) && void 0 !== XV ? XV : 0;
    this.readsReach = 0 !== tV && !0 === (null === VV || void 0 === VV ? void 0 : VV.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), tV !== this.codeId && (this.codeId = tV, this.pipeline = null, this.failed = !1, 0 === tV || this.baked || this.build(tV));
    const pV = this.baked ? null : this.pipeline;
    (pV || (this.baked || this.failed) && this.reachDue && null !== (PV = this.reach) && void 0 !== PV && PV.pipeline) && this.submit(pV), qS.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var VV;
    return this.readsReach && this.reached !== this.tile && !(null !== (VV = this.reach) && void 0 !== VV && VV.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(VV) {
    var XV;
    const {
      own: PV,
      empty: tV,
      pack: pV
    } = this.groups, fV = this.device.createCommandEncoder({
      label: hS
    }), IV = fV.beginComputePass({
      label: hS
    });
    VV && (IV.setPipeline(VV), IV.setBindGroup(0, PV), IV.setBindGroup(1, tV), IV.setBindGroup(2, tV), IV.setBindGroup(zX.g, pV), IV.dispatchWorkgroups(sS.k.workgroups, sS.k.workgroups), this.tile = this.codeId);
    const SV = this.reachDue ? null === (XV = this.reach) || void 0 === XV ? void 0 : XV.pipeline : null;
    SV && (IV.setPipeline(SV), IV.setBindGroup(0, this.reach.group), IV.dispatchWorkgroups(sS.k.reach.workgroups, sS.k.reach.workgroups), this.reached = this.tile), IV.end(), this.device.queue.submit([fV.finish()])
  }
  build(VV) {
    const XV = (0, uX.h)(VV).code,
      PV = this.device.createShaderModule({
        label: hS,
        code: (0, zX.I)() + XV + sS.e
      }),
      tV = sS.k.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${hS}-${tV}`,
      layout: this.layout,
      compute: {
        module: PV,
        entryPoint: tV
      }
    }).then((XV => {
      this.codeId === VV && (this.pipeline = XV)
    }), (XV => {
      this.codeId === VV && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", XV), ZX(this.device, "mesh", hS, XV))
    }))
  }
  buildReach() {
    const {
      bindings: VV,
      entry: XV
    } = sS.k.reach, PV = GPUShaderStage.COMPUTE, tV = GS(this.device, [{
      binding: VV.values,
      visibility: PV,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: VV.out,
      visibility: PV,
      storageTexture: {
        access: "write-only",
        format: sS.k.reach.format
      }
    }]), pV = [{
      binding: VV.values,
      resource: FS(this.device)
    }, {
      binding: VV.out,
      resource: KS(this.device)
    }], fV = {
      group: this.device.createBindGroup({
        label: hS,
        layout: tV,
        entries: pV
      }),
      pipeline: null,
      failed: !1
    }, IV = this.device.createShaderModule({
      label: `${hS}-reach`,
      code: sS.h
    }), SV = this.device.createPipelineLayout({
      label: `${hS}-reach`,
      bindGroupLayouts: [tV]
    });
    return this.device.createComputePipelineAsync({
      label: `${hS}-${XV}`,
      layout: SV,
      compute: {
        module: IV,
        entryPoint: XV
      }
    }).then((VV => {
      fV.pipeline = VV
    }), (VV => {
      fV.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", VV), ZX(this.device, "mesh", `${hS}-reach`, VV)
    })), fV
  }
}
const NS = 64;
class RS {
  constructor(VV, XV, PV, tV) {
    this.device = VV, this.layout = XV, this.frameBuffer = PV, this.label = tV, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(VV) {
    if (VV * NS <= this.data.length) return !1;
    let XV = 2 * this.data.length;
    for (; VV * NS > XV;) XV *= 2;
    const PV = new Float32Array(XV);
    return PV.set(this.data), this.data = PV, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const pV = this.data,
      fV = VV * NS;
    let IV = pV[fV + 16] !== PV;
    for (let SV = 0; SV < 16 && !IV; SV++) IV = pV[fV + SV] !== XV[tV + SV];
    if (IV) {
      for (let VV = 0; VV < 16; VV++) pV[fV + VV] = XV[tV + VV];
      pV[fV + 16] = PV
    }
    return IV
  }
  upload(VV, XV) {
    this.device.queue.writeBuffer(this.buffer, VV * Rp, this.data, VV * NS, (XV - VV) * NS)
  }
  createBuffer() {
    return this.device.createBuffer({
      label: this.label,
      size: this.data.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  createBindGroup() {
    return this.device.createBindGroup({
      label: this.label,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.buffer,
          size: 80
        }
      }]
    })
  }
}

function MS(VV) {
  return VV.gpu[KV.g.lite] ??= VV.materials.map(((XV, PV) => ({
    parts: VV,
    range: PV,
    owner: VV.owner
  })))
}

function AS(VV) {
  var XV, PV, tV;
  return null !== (XV = null !== (PV = null === (tV = VV.parts.materials[VV.range]) || void 0 === tV ? void 0 : tV.mirror) && void 0 !== PV ? PV : VV.owner.material) && void 0 !== XV ? XV : null
}
const yS = ["opaque", "alphaTest", "transparent", "text"];

function xS(VV) {
  for (const XV of yS) VV[XV].units.length = 0, VV[XV].rows.length = 0
}
class HS {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, aX.c)("Lite: ")
  }
  attach(VV, XV) {
    this.model = VV, this.mirror = XV
  }
  get worlds() {
    return this.model.nodes.uc
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(VV) {
    return this.groups.get(VV)
  }
  forEachGroup(VV) {
    this.groups.forEach(VV)
  }
  forEachSelected(VV) {
    for (const [XV, PV] of this.groups)
      for (const tV of yS)
        for (const pV of PV[tV].units) VV(pV.owner, "text" === tV ? "transparent" : tV, XV)
  }
  select(VV, XV) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(xS);
    const {
      model: PV,
      mirror: tV
    } = this;
    if (!PV || !tV || !VV) return;
    this.rows.length < PV.nodes.yc && (this.rows = new Int32Array(PV.nodes.yc));
    const pV = this.rows,
      fV = PV.meshes;
    for (let SV = 0; SV < fV.looseCount; SV++) {
      const VV = fV.loose[SV],
        PV = tV.nodes[VV];
      PV && !PV.isBlocked && PV.isEnabled() && !PV.Ec.hasAZeroComponent && fV.selects(VV, XV.frustum) && (this.activate(PV, VV), this.selectedCount++)
    }
    const IV = fV.selectTextPlanes(XV.frustum, pV);
    for (let SV = 0; SV < IV; SV++) {
      const XV = pV[SV],
        fV = tV.nodes[XV],
        IV = PV.meshes.parts[XV];
      if (!fV.isVisible || !(fV.visibility > 0) || 0 === (fV.layerMask & VV.layerMask) || !IV) continue;
      const gV = this.groupOf(PV.meshes.layer[XV]).text;
      for (const VV of MS(IV)) gV.units.push(VV), gV.rows.push(XV);
      this.selectedCount++
    }
  }
  instanceBatch(VV) {
    const XV = this.batchOf(VV);
    return XV.dispatched || (XV.dispatched = XV.renderSelf = !0, XV.row = this.rowOf(VV)), XV
  }
  rowOf(VV) {
    return VV.row
  }
  activate(VV, XV) {
    if (!VV.mJ) {
      const PV = VV;
      if (PV.NgV) {
        const VV = this.batchOf(PV);
        VV.dispatched = !0, VV.renderSelf = !0, VV.row = XV
      }
      return void this.dispatch(PV, XV, XV)
    }
    const PV = VV,
      tV = PV.RgV;
    if (tV._getWorldMatrixDeterminant() >= 0 !== PV._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${tV.name}`, `A mirrored InstancedMesh of ${tV.name} is not drawn yet`);
    const pV = this.batchOf(tV);
    pV.instances.push(PV), pV.rows.push(XV), pV.dispatched || (pV.dispatched = !0, this.dispatch(tV, XV, this.rowOf(tV)))
  }
  batchOf(VV) {
    let XV = this.batches.get(VV);
    return XV || (XV = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(VV, XV)), XV.frame !== this.frame && (XV.frame = this.frame, XV.dispatched = !1, XV.renderSelf = !1, XV.instances.length = 0, XV.rows.length = 0), XV
  }
  dispatch(VV, XV, PV) {
    const {
      layer: tV,
      parts: pV
    } = this.model.meshes;
    if (!pV[XV]) return;
    const fV = this.groupOf(tV[XV]),
      IV = VV;
    for (const SV of MS(pV[XV])) {
      const VV = AS(SV);
      if (!VV) continue;
      const XV = VV.needAlphaBlendingForMesh(IV) ? fV.transparent : VV.needAlphaTestingForMesh(IV) ? fV.alphaTest : fV.opaque;
      XV.units.push(SV), XV.rows.push(PV)
    }
  }
  groupOf(VV) {
    let XV = this.groups.get(VV);
    return XV || (XV = {
      opaque: {
        units: [],
        rows: []
      },
      alphaTest: {
        units: [],
        rows: []
      },
      transparent: {
        units: [],
        rows: []
      },
      text: {
        units: [],
        rows: []
      }
    }, this.groups.set(VV, XV)), XV
  }
}

function mS(VV) {
  VV.opaque.length = 0, VV.transparent.length = 0
}
class Vg {
  constructor() {
    this.Zg = new Map, this.enabled = [], this.groups = new Map, this.Pc = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(VV) {
    if (this.Zg.has(VV)) return;
    const XV = {
      mesh: VV,
      observer: VV.onEffectiveEnabledStateChangedObservable.add((VV => {
        this.bC(XV, VV)
      })),
      index: -1,
      steady: null
    };
    this.Zg.set(VV, XV), this.bC(XV, VV.isEnabled())
  }
  remove(VV) {
    const XV = this.Zg.get(VV);
    XV && (XV.observer.remove(!0), this.bC(XV, !1), this.Zg.delete(VV))
  }
  dropSteady() {
    for (const VV of this.Zg.values()) VV.steady = null
  }
  base(VV) {
    return this.Zg.get(VV)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      Zg: this.Zg.size
    }
  }
  forEachSelected(VV) {
    for (const [XV, PV] of this.groups) {
      for (const tV of PV.opaque) VV(tV.owner, "opaque", XV);
      for (const tV of PV.transparent) VV(tV.owner, "transparent", XV)
    }
    for (const XV of this.Pc) VV(XV.mesh, "opaque", 0)
  }
  group(VV) {
    return this.groups.get(VV)
  }
  forEachGroup(VV) {
    this.groups.forEach(VV)
  }
  select(VV, XV) {
    if (this.drawn = 0, this.selected = 0, this.Pc.length = 0, this.groups.forEach(mS), !VV) return;
    const PV = this.enabled;
    for (let tV = 0; tV < PV.length; tV++) {
      const pV = PV[tV];
      if (pV.steady && XV(pV, VV)) {
        this.selected++, this.Pc.push(pV);
        continue
      }
      const fV = pV.mesh;
      if (fV.isBlocked || fV.Ec.hasAZeroComponent) continue;
      if (!fV.isVisible || fV.visibility <= 0 || 0 === (fV.layerMask & VV.layerMask)) continue;
      if (fV.NgV) {
        this.warned.has(fV.name) || (this.warned.add(fV.name), console.warn(`Lite: thin instance base ${fV.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: IV
      } = fV;
      if (!IV) continue;
      fV.computeWorldMatrix(), this.selected++;
      const SV = this.listsFor(fV.renderingGroupId);
      for (const VV of MS(IV)) {
        const XV = AS(VV);
        XV && (XV.needAlphaBlendingForMesh(fV) ? SV.transparent.push(VV) : SV.opaque.push(VV))
      }
    }
  }
  bC(VV, XV) {
    if (XV === VV.index >= 0) return;
    VV.steady = null;
    const PV = this.enabled;
    if (XV) VV.index = PV.length, PV.push(VV);
    else {
      const XV = PV.pop();
      XV !== VV && (PV[VV.index] = XV, XV.index = VV.index), VV.index = -1
    }
  }
  listsFor(VV) {
    let XV = this.groups.get(VV);
    return XV || (XV = {
      opaque: [],
      transparent: []
    }, this.groups.set(VV, XV)), XV
  }
}
var Xg = PV(42718);
class Pg {
  constructor() {
    this.bundle = null, this.stale = !0, this.Zg = new Set
  }
}
class tg {
  constructor(VV, XV, PV) {
    this.device = VV, this.slots = XV, this.host = PV, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new Pg, this.WG = new Pg, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new pI, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = VV => {
      VV.seen !== this.frame && (VV.draw && (VV.draw = null, this.args[5 * VV.slot + 1] = 0, this.argsDirty = !0, this.WG.stale ||= VV.WG), this.frame - VV.seen > 120 && (this.records.delete(VV.unit), this.freeSlots.push(VV.slot), VV.recorded && (this.bundleOf(VV).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(VV) {
      var XV, PV;
      let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (XV = null === (PV = globalThis.navigator) || void 0 === PV ? void 0 : PV.userAgent) && void 0 !== XV ? XV : "";
      const pV = VV.adapterInfo;
      return "intel" === (null === pV || void 0 === pV ? void 0 : pV.vendor) && "gen-12lp" === pV.architecture && tV.includes("Windows")
    }(VV), (0, Xg.B)(this.direct)
  }
  LO() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, Xg.B)(this.directThisFrame)
  }
  add(VV, XV, PV, tV) {
    let pV = this.records.get(VV);
    return pV || (pV = this.createRecord(VV), this.records.set(VV, pV)), pV.recorded && fg(pV, XV) || (this.bundleOf(pV).stale = !0), this.place(pV, XV, PV, tV), pV
  }
  bundleOf(VV) {
    return VV.WG ? this.WG : this.main
  }
  addAgain(VV, XV, PV, tV) {
    VV.recorded || (this.bundleOf(VV).stale = !0), this.place(VV, XV, PV, tV)
  }
  place(VV, XV, PV, tV) {
    VV.seen = this.frame, VV.WG && null === VV.draw && (this.WG.stale = !0), VV.draw = XV, this.drawn++, PV && this.slots.write(VV.slot, PV, tV) && (this.slotsFrom = Math.min(this.slotsFrom, VV.slot), this.slotsTo = Math.max(this.slotsTo, VV.slot));
    const pV = this.args,
      fV = 5 * VV.slot;
    pV[fV] === XV.count && pV[fV + 1] === XV.instances && pV[fV + 2] === XV.first || (pV[fV] = XV.count, pV[fV + 1] = XV.instances, pV[fV + 2] = XV.first, this.argsDirty = !0, this.WG.stale ||= VV.WG)
  }
  lc() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(VV) {
    for (const XV of this.records.values()) XV.draw && XV.seen === this.frame && !XV.WG && VV(XV.draw, this.slots.data, XV.slot * Rp / 4)
  }
  resourceDestroyed(VV) {
    this.main.stale ||= this.main.Zg.has(VV), this.WG.stale ||= this.WG.Zg.has(VV)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.WG.stale = !0
  }
  execute(VV, XV, PV) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(VV, XV, PV, "direct"), this.drawn;
    const tV = this.host.sceneGroup(XV);
    if (!tV) return this.main.bundle = null, this.WG.bundle = null, this.recordedSceneGroup = null, this.encode(VV, XV, PV, "direct"), this.drawn;
    this.recordedTarget === PV && this.recordedSceneGroup === tV || (this.recordedTarget = PV, this.recordedSceneGroup = tV, this.main.stale = !0, this.WG.stale = !0);
    const pV = this.main,
      fV = this.WG;
    let IV = !1;
    !pV.stale && pV.bundle || (pV.bundle = this.record(XV, PV, tV, "indirect"), IV = !0);
    const SV = (0, Xg.i)();
    return (fV.stale || this.rangedEpoch !== SV) && (this.rangedEpoch = SV, fV.bundle = this.drawsRanged() ? this.record(XV, PV, tV, "WG") : this.noRangedBundle(), IV = !0), IV && (this.bundles = fV.bundle ? [pV.bundle, fV.bundle] : [pV.bundle]), VV.executeBundles(this.bundles), VV.setBindGroup(0, tV), this.drawn
  }
  record(VV, XV, PV, tV) {
    const pV = this.device.createRenderBundleEncoder({
      label: "WG" === tV ? "thin-bases-ranged" : "thin-bases",
      colorFormats: VV._colorFormat ? [VV._colorFormat] : [],
      depthStencilFormat: VV._depthStencilFormat,
      sampleCount: VV._sampleCount
    });
    return pV.setBindGroup(0, PV), this.encode(pV, VV, XV, tV), pV.finish()
  }
  noRangedBundle() {
    for (const VV of this.records.values()) VV.WG && (VV.recorded = !1);
    return this.WG.Zg.clear(), this.WG.stale = !1, null
  }
  drawsRanged() {
    for (const VV of this.records.values())
      if (VV.WG && VV.draw) return !0;
    return !1
  }
  encode(VV, XV, PV, tV) {
    const pV = [];
    for (const gV of this.records.values()) "direct" !== tV && gV.WG !== ("WG" === tV) || (gV.recorded = !1, gV.draw && pV.push(gV));
    pV.sort(Ig);
    const fV = "direct" === tV ? null : "WG" === tV ? this.WG : this.main;
    null === fV || void 0 === fV || fV.Zg.clear(), this.binder.reset();
    let IV = !1;
    for (const gV of pV) {
      var SV;
      const pV = gV.draw,
        jV = this.host.pipelineFor(pV, XV, PV);
      if (!jV) {
        this.host.pipelineCompiling(pV, PV) ? IV = !0 : fV && this.keep(gV, pV, fV.Zg);
        continue
      }
      let ZV;
      if (gV.WG && "indirect" !== tV) {
        const VV = gV.unit.owner;
        ZV = "direct" === tV && (0, Xg.r)(VV) || (0, Xg.m)(VV) || void 0
      }
      if (fV && this.keep(gV, pV, fV.Zg), 0 === (null === (SV = ZV) || void 0 === SV ? void 0 : SV.count)) continue;
      this.binder.bind(VV, pV, jV, this.slots.bindGroup, gV.slot * Rp);
      const cV = 5 * gV.slot;
      if ("indirect" === tV) {
        pV.indexBuffer ? VV.drawIndexedIndirect(this.argsBuffer, 4 * cV) : VV.drawIndirect(this.argsBuffer, 4 * cV);
        continue
      }
      const bV = this.args;
      ZV ? pg(VV, null !== pV.indexBuffer, bV, cV, ZV) : pV.indexBuffer ? VV.drawIndexed(bV[cV], bV[cV + 1], bV[cV + 2], 0, 0) : VV.draw(bV[cV], bV[cV + 1], bV[cV + 2], 0)
    }
    fV && (fV.stale = IV)
  }
  keep(VV, XV, PV) {
    VV.recorded = !0, VV.pipelineKey = XV.pipelineKey, VV.materialGroup = XV.material.bindGroup, VV.vertexBuffers.length = 0, VV.vertexBuffers.push(...XV.vertexBuffers), VV.vertexOffsets = XV.vertexOffsets, VV.indexBuffer = XV.indexBuffer, VV.indexFormat = XV.indexFormat;
    for (const tV of XV.vertexBuffers) PV.add(tV);
    XV.indexBuffer && PV.add(XV.indexBuffer), PV.add(XV.material.buffer);
    for (const tV of XV.material.bound) tV && PV.add(tV)
  }
  createRecord(VV) {
    let XV = this.freeSlots.pop();
    return void 0 === XV && (XV = this.slotCount++, this.grow()), {
      unit: VV,
      slot: XV,
      WG: void 0 !== (0, Xg.m)(VV.owner),
      seen: -1,
      draw: null,
      recorded: !1,
      pipelineKey: "",
      materialGroup: null,
      vertexBuffers: [],
      vertexOffsets: [],
      indexBuffer: null,
      indexFormat: "uint16"
    }
  }
  grow() {
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.WG.stale = !0), 5 * this.slotCount > this.args.length) {
      const VV = new Uint32Array(2 * this.args.length);
      VV.set(this.args), this.args = VV, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
    }
  }
  createArgsBuffer() {
    return this.device.createBuffer({
      label: "thin-bases-args",
      size: this.args.byteLength,
      usage: GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST
    })
  }
}

function pg(VV, XV, PV, tV, pV) {
  const fV = PV[tV + 1],
    IV = pV.data;
  for (let SV = 0; SV < pV.count; SV++) {
    const pV = Math.min(IV[2 * SV], fV),
      gV = Math.min(IV[2 * SV + 1], fV - pV);
    0 !== gV && (XV ? VV.drawIndexed(PV[tV], gV, PV[tV + 2], 0, pV) : VV.draw(PV[tV], gV, PV[tV + 2], pV))
  }
}

function fg(VV, XV) {
  if (VV.pipelineKey !== XV.pipelineKey || VV.materialGroup !== XV.material.bindGroup || VV.indexBuffer !== XV.indexBuffer || VV.indexFormat !== XV.indexFormat || VV.vertexOffsets !== XV.vertexOffsets || VV.vertexBuffers.length !== XV.vertexBuffers.length) return !1;
  for (let PV = 0; PV < VV.vertexBuffers.length; PV++)
    if (VV.vertexBuffers[PV] !== XV.vertexBuffers[PV]) return !1;
  return !0
}

function Ig(VV, XV) {
  return II(VV.draw, XV.draw)
}

function Sg(VV, XV, PV) {
  if (VV.gpuVersion === XV.gpuBuffersVersion) return !0;
  let tV;
  do {
    if (tV = XV.gpuBuffersVersion, !gg(VV, XV, PV)) return !1
  } while (XV.gpuBuffersVersion !== tV);
  return VV.gpuVersion = tV, VV.fitInstances = 0, !0
}

function gg(VV, XV, PV) {
  let tV = null;
  for (let fV = 0; fV < VV.slotData.length; fV++) {
    var pV;
    const IV = VV.slotData[fV],
      SV = IV ? XV.gpuBuffer(IV) : PV;
    if (!SV) return !1;
    IV && VV.layout.instanceEnds[fV] < 0 && XV.cover(IV, Number.POSITIVE_INFINITY), VV.buffers[fV] = SV;
    const gV = VV.aXV[fV] + (IV ? XV.gpuOffset(IV) : 0);
    gV !== (null !== (pV = tV) && void 0 !== pV ? pV : VV.offsets)[fV] && (tV ??= VV.offsets.slice(), tV[fV] = gV), VV.ends[fV] = IV ? XV.gpuEnd(IV) : SV.size
  }
  return tV && (VV.offsets = tV), !0
}

function jg(VV, XV, PV, tV) {
  if (XV <= VV.fitInstances) return null;
  const {
    layout: pV,
    ends: fV,
    offsets: IV,
    slotData: SV,
    aXV: gV
  } = VV;
  let jV = !1;
  for (let ZV = 0; ZV < pV.buffers.length; ZV++) {
    const VV = pV.instanceEnds[ZV];
    if (VV < 0) continue;
    const tV = (XV - 1) * pV.buffers[ZV].arrayStride + VV;
    if (fV[ZV] - IV[ZV] < tV) return {
      index: ZV,
      needed: tV
    };
    const cV = SV[ZV];
    cV && PV.cover(cV, gV[ZV] + tV) && (jV = !0)
  }
  return jV && Sg(VV, PV, tV), VV.fitInstances = XV, null
}
var Zg = PV(40701),
  cg = PV(40727);
const bg = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  kg = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  Lg = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  Tg = "atlasIdxIn",
  wg = `((vertexInputs.aPackedLightLevels >> 16u) | ${dX.c.placed}u)`,
  ng = "u32(vertexInputs.aShaderPackItem.x)",
  eg = `${dX.c.lifeform}u`;

function sg(VV) {
  return "item" === VV.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const Yg = "bloxdSpEnchant",
  Ug = "floor(finalWorld[3].xyz)";

function Cg(VV, XV, PV) {
  return "placed" === XV.kind && VV.reads[PV].includes("bloxdFragmentBlockPosition")
}

function lg(VV, XV) {
  let [PV, tV] = VV;
  return PV === XV.point && tV === XV.code
}

function Eg(VV, XV) {
  var PV;
  return null === (PV = VV.find((VV => VV[XV]))) || void 0 === PV ? void 0 : PV[XV]
}

function Og(VV, XV) {
  const PV = Eg(VV, "texture"),
    tV = Eg(VV, "enchantTier"),
    pV = Eg(VV, "glow"),
    fV = Eg(VV, "overlay"),
    IV = fV ? XV.filter((VV => lg(VV, fV))).length : 0;
  return fV && 1 === IV ? {
    texture: PV,
    overlay: fV,
    enchantTier: tV,
    glow: pV
  } : {
    texture: PV,
    enchantTier: tV,
    glow: pV
  }
}

function Fg(VV) {
  if ("item" === VV.kind) {
    return {
      vertexFlags: `(${ng} & 0xffffu)`,
      varying: "vPackItem",
      value: ng,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return VV.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: wg,
    varying: "vPackFlags",
    value: wg,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Kg(VV) {
  return "lifeform" === VV.kind ? eg : "0u"
}

function rg(VV) {
  return !!VV.BLOXD_PLUGIN_ENCHANTMENT
}

function Wg(VV, XV) {
  const {
    enchantTier: PV
  } = XV;
  return PV && rg(XV.defines) && "lifeform" === XV.kind && vg(VV, "enchantTier") ? PV : null
}

function dg(VV, XV) {
  return rg(XV.defines) && vg(VV, "enchantSpeed")
}

function ag(VV) {
  const {
    overlay: XV,
    defines: PV
  } = VV;
  if (!XV || !PV.DIFFUSE) return null;
  const tV = PV.VERTEXCOLOR || PV.INSTANCESCOLOR && PV.INSTANCES;
  return `vec4f(${XV.colour}.rgb * uniforms.vDiffuseInfos.y${tV?" * fragmentInputs.vColor.rgb":""}, ${XV.colour}.a)`
}
const ig = "fragmentInputs.vPackTexture";

function zg(VV) {
  const {
    atlas: XV,
    defines: PV,
    texture: tV
  } = VV;
  if (XV || !PV.DIFFUSE) return null;
  if (tV) return {
    texture: "diffuseSampler",
    ...tV
  };
  const pV = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===PV.DIFFUSEDIRECTUV?"vMainUV1":2===PV.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== VV.kind) return pV;
  if (!PV.BLOXD_PLUGIN_ANIMATED) return {
    ...pV,
    id: ig
  };
  const fV = CV.d.WGSL,
    IV = (0, CV.Fb)(fV, "uAnimStatesNum"),
    SV = (0, CV.hb)(fV, (0, Zg.f)(fV), IV),
    gV = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${IV})`,
    layers: [SV],
    uv: `vec2f(${gV}.x, ${gV}.y * ${IV} - ${SV})`,
    levelUv: gV,
    id: ig
  }
}

function ug(VV, XV) {
  return "box" === XV.kind && !!VV.hooks.surface && null !== zg(XV)
}

function vg(VV, XV) {
  return VV.reads.fragment.includes(XV)
}

function Dg(VV) {
  return !!VV.BLOXD_LIGHTING && !VV.BLOXD_UNLIT
}

function Bg(VV, XV, PV, tV) {
  const pV = VV.filter((VV => {
    let [PV, tV] = VV;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === PV && tV === XV
  }));
  if (1 !== pV.length) throw new Error(`A model program for shader packs has ${0===pV.length?"no":"more than one"} ${tV} code before fog (lite/modelShaderPack.ts)`);
  return VV.map((VV => VV === pV[0] ? [VV[0], PV] : VV))
}

function Qg(VV, XV, PV, tV) {
  const {
    hooks: pV
  } = VV, {
    kind: fV,
    defines: IV
  } = XV, SV = [...PV];
  var gV;
  XV.atlas && pV.surface && SV.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Mt(Tg)]), "item" === fV && SV.push(["CUSTOM_VERTEX_DEFINITIONS", (0, CV.f)(CV.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), ug(VV, XV) && SV.push(["CUSTOM_VERTEX_DEFINITIONS", (0, CV.f)(CV.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (gV = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Jt}[min(u32(${gV}) - 1u, arrayLength(&${Jt}) - 1u)], ${gV} > 0.5);\n`)]);
  const jV = Fg(XV);
  jV && (pV.surface || pV.light) && SV.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${jV.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${jV.varying} = ${jV.value};`]);
  let ZV = tV;
  if (Cg(VV, XV, "fragment") && (SV.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${Ug});`]), ZV = [...ZV, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), vg(VV, "localPosition") && SV.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${sg(XV)};`]), rg(IV) && pV.surface) {
    dg(VV, XV) && SV.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const PV = Wg(VV, XV);
    PV && SV.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${PV});`]);
    const tV = (0, CV.tb)(CV.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    ZV = [...Bg(ZV, (0, cg.k)(CV.d.WGSL), tV, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, cg.e)(Yg)]]
  }
  const {
    overlay: cV
  } = XV;
  cV && ag(XV) && pV.surface && (ZV = ZV.filter((VV => !lg(VV, cV))));
  const bV = pV.light ? function(VV) {
    return "placed" === VV.kind ? {
      name: "terrain",
      engine: (0, OP.$)(CV.d.WGSL),
      pack: (0, OP.tb)(CV.d.WGSL)
    } : VV.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, OP.P)(CV.d.WGSL),
      pack: (0, OP.ob)(CV.d.WGSL)
    } : null
  }(XV) : null;
  if (bV && (ZV = Bg(ZV, bV.engine, bV.pack, `${bV.name} light`), "placed" !== fV && Dg(IV))) {
    const VV = IV.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, CV.Fb)(CV.d.WGSL, "uEntityLightLevels") : (0, CV.Ob)(CV.d.WGSL, "aLightLevels");
    SV.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${OP.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, OP.rb)(CV.d.WGSL, VV)])
  }
  return {
    vertexCode: SV,
    fragmentCode: ZV
  }
}

function og(VV, XV, PV, tV) {
  return Dt(VV, XV, PV, tV, "model")
}
const hg = "\t@builtin(position) position: vec4f,\n";

function qg(VV, XV) {
  const PV = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(VV)[0];
  return `${PV}${XV}${VV.slice(PV.length)}`
}

function Gg(VV, XV, PV) {
  let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: pV
  } = XV, fV = Qt(XV, tV), {
    kind: IV,
    defines: SV
  } = PV, gV = function(VV, XV) {
    var PV, tV, pV, fV;
    const {
      defines: IV
    } = XV, SV = Fg(XV), gV = !!IV.FOG, jV = rg(IV), ZV = null !== (PV = null === SV || void 0 === SV ? void 0 : SV.enchantTier) && void 0 !== PV ? PV : Wg(VV, XV) ? "fragmentInputs.vPackEnchantTier" : "0u", cV = "lifeform" === XV.kind && !IV.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (tV = null === SV || void 0 === SV ? void 0 : SV.vertexFlags) && void 0 !== tV ? tV : Kg(XV),
      vertexLocalPosition: sg(XV),
      flags: null !== (pV = null === SV || void 0 === SV ? void 0 : SV.flags) && void 0 !== pV ? pV : Kg(XV),
      normal: "normalW",
      alpha: cV ? "alpha * baseColor.a" : "alpha",
      alphaOut: cV ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: gV ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: gV ? "1.0 - fog" : "0.0",
      enchantTier: ZV,
      enchantColour: jV ? `${Yg}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: dg(VV, XV) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: vg(VV, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: ag(XV),
      glow: null !== (fV = XV.glow) && void 0 !== fV ? fV : null
    }
  }(XV, PV), jV = VV.material.slots.has("uAnimDataPerTex"), ZV = VV.textures.filter((VV => /^textureAtlas\d+$/.test(VV.name))).length, cV = PV.atlas && ZV > 0 ? {
    count: ZV,
    layers: PV.atlas.layers,
    width: PV.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: jV ? (XV, PV) => zp(XV, PV, function(VV) {
      const XV = VV.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        rc: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: VV => `uniforms.uAnimDataPerTex[${VV}]${XV}`
      }
    }(VV)) : null,
    ownLayer: jV && XV.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, bV = "placed" === IV ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", kV = null !== cV && void 0 !== cV ? cV : zg(PV), LV = function(VV, PV, tV) {
    let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const fV = `${ht(XV,PV)}${YP(XV.sky,tV,XV.stars)}${pV}${yt(VV,XV.code)}`;
    return `${(0,zX.I)()}${fV}${zt}${bV}${XV.code}`
  };
  let {
    vertex: TV,
    fragment: wV
  } = VV;
  null !== cV && void 0 !== cV && cV.ownLayer && (TV = og(TV, Mt(Tg).trim(), Mt(Tg, !0).trim(), "texture word"));
  const nV = mt(pV, gV);
  if (nV) {
    const VV = Cg(XV, PV, "vertex") ? `\tbloxdSpCell = ${Ug};\n` : "";
    TV = og(TV, bg, `${VV}${nV.slice(1)}${bg}`, "vertex")
  }
  const eV = `${eP(XV.sky,"input.position.xy")}${qt(XV,fV,function(VV,XV){return XV.TWOSIDEDLIGHTING?VV:`select(-(${VV}), ${VV}, fragmentInputs.frontFacing)`}(gV.normal,SV),gV.flags)}${Vp(pV,XV.strict,XV.program,kV,gV)}`;
  eV && (wV = og(wV, kg, `${eV.slice(1)}${kg}`, "surface")), fV && XV.sunShadow && !SV.TWOSIDEDLIGHTING && (wV = og(wV, hg, `${hg}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const sV = tp(pV);
  if (sV) {
    const VV = Pp(pV, Dg(SV), !0, gV);
    wV = og(wV, Lg, `${VV}${sV.slice(1)}${Lg}`, "light")
  }
  const YV = ug(XV, PV) ? Rt : "";
  return {
    ...VV,
    vertex: qg(TV, LV(cV, !1, !1, YV)),
    fragment: qg(wV, LV(kV, fV, !0))
  }
}
class Jg {
  constructor(VV, XV) {
    this.resources = VV, this.epoch = XV, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const VV of this.instances.values()) VV.released = !0, this.resources.destroyBuffer(VV.buffer);
    this.instances.clear()
  }
}

function Ng(VV) {
  return VV.failed && null !== VV.packGroup
}
class Rg {
  constructor(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Vg,
      pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HS;
    this.device = VV, this.resources = XV, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.rXV = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new pI, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new FI((VV => this.modelSlot(VV).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, aX.c)("Lite: "), this.renderStates = new UI(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (VV, XV) => this.keepSteady(VV, XV), this.lists = void 0, this.slotCount = 0, this.rXV = tV, this.modelMeshes = pV, this.lists = new fI(pV, tV, this, this.warnOnce), this.earthSkyDraws = new oS(this, VV, XV), this.drawDefines = new nI(XV, this.warnOnce, ((VV, XV, PV) => this.programWithModel(VV, XV, PV)), Ng), this.vertexLayouts = new dI(XV, VV.limits, this.warnOnce), this.sceneLayout = lX(VV), this.frameLayout = VV.createBindGroupLayout({
      label: "meshes-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0,
          minBindingSize: 80
        }
      }]
    }), this.frameBuffer = VV.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new RS(VV, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = VV.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new tg(VV, new RS(VV, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (VV, XV, PV) => this.pipelineFor(VV, XV, PV),
      pipelineCompiling: (VV, XV) => !VV.program.failed && !1 !== this.pipelines.get(`${VV.pipelineKey}|${XV}`),
      sceneGroup: VV => {
        const XV = PV(VV);
        return XV || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), XV
      }
    }), XV.onDestroy = VV => {
      this.thinBundle.resourceDestroyed(VV)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const pV = {
      order: VV,
      isTransparent: XV,
      _direct: !XV,
      bind: (VV, XV) => this.createBinding(pV, XV, PV, tV)
    };
    return pV
  }
  get pipelinesCompiling() {
    var VV;
    return this.compiling + (null !== (VV = this.skyCells) && void 0 !== VV && VV.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(VV) {
    var XV;
    null === (XV = this.earthSkyDraws.earthSkyLut) || void 0 === XV || XV.encode(VV)
  }
  prepare(VV, XV, PV) {
    var tV, pV, fV;
    let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = XV, this.drawDefines.view = XV, this.thinBundle.LO(), this.writeFrameUniforms();
    const SV = null !== (tV = null === IV || void 0 === IV ? void 0 : IV.defineFor("model")) && void 0 !== tV ? tV : 0;
    this.drawDefines.modelPackVariant = SV, this.earthSkyDraws.skyPackVariant = null !== (pV = null === IV || void 0 === IV ? void 0 : IV.defineFor("sky")) && void 0 !== pV ? pV : 0, !IV || 0 === SV && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new BS(this.device, IV.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(IV, XV.eye, IV.hT()), this.refreshSkyPackGroups()), (0 !== (null !== (fV = null === IV || void 0 === IV ? void 0 : IV.skyCellsCodeId()) && void 0 !== fV ? fV : 0) || this.skyCells) && (this.skyCells ??= new JS(this.device), this.skyCells.update(IV)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const gV = VV.activeCamera;
    this.rXV.select(gV, this.keepSteadyBase), this.modelMeshes.select(gV, XV), this.lists.collect(VV), PV && this.earthSkyDraws.pushEarthSky(PV, VV.iblIntensity), this.thinBundle.lc(), this.uploadMeshSlots()
  }
  pushDraws(VV, XV, PV, tV, pV, fV) {
    let IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const SV = fV.length;
    for (let gV = 0; gV < PV; gV++) {
      const PV = XV[gV];
      let SV = this.retainedDraw(VV, PV, tV, pV);
      if (void 0 === SV && (SV = this.drawFor(VV, PV, tV, pV), this.retain(PV, SV)), SV) {
        const VV = PV.owner,
          XV = IV ? IV[gV] : -1;
        SV.slotOffset = XV < 0 ? this.writeMeshSlot(VV.getWorldMatrix().m, VV.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[XV], 16 * XV), fV.push(SV)
      }
    }
    return fV.length - SV
  }
  bundleDraws(VV, XV, PV) {
    let tV = 0;
    for (const pV of XV) {
      let XV = this.retainedDraw(VV, pV, PV, !1);
      const fV = void 0 !== XV;
      if (void 0 === XV && (XV = this.drawFor(VV, pV, PV, !1), this.retain(pV, XV)), XV) {
        const VV = pV.owner,
          PV = this.thinBundle.add(pV, XV, VV.getWorldMatrix().m, VV.visibility);
        fV && this.steadyFrom(pV, XV, PV), tV++
      }
    }
    return tV
  }
  steadyFrom(VV, XV, PV) {
    const tV = VV.owner,
      pV = this.rXV.base(tV),
      fV = tV.material,
      {
        drawState: IV,
        instance: SV
      } = XV.inputs.retained;
    if (!pV || !fV || 1 !== VV.parts.materials.length || AS(VV) !== fV) return;
    const gV = pV.steady ??= {
      unit: VV,
      material: fV,
      visibility: 1,
      draw: XV,
      record: PV,
      drawState: IV,
      instance: SV,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    gV.unit = VV, gV.material = fV, gV.visibility = tV.visibility, gV.draw = XV, gV.record = PV, gV.drawState = IV, gV.instance = SV, gV.bindGroup = SV.bindGroup, gV.gpuVersion = this.resources.gpuBuffersVersion, gV.fitInstances = XV.inputs.fitInstances, gV.worldFlag = tV.getWorldMatrix().updateFlag, gV.handedFrame = this.frame
  }
  keepSteady(VV, XV) {
    const PV = VV.steady;
    if (PV.handedFrame !== this.frame - 1 || (this.frame + PV.phase) % 8 === 0) return !1;
    const tV = VV.mesh,
      {
        unit: pV,
        draw: fV,
        instance: IV,
        drawState: SV
      } = PV,
      gV = tV.forcedInstanceCount || tV.DXV;
    if (!tV.isVisible || tV.NgV || tV.visibility !== PV.visibility || 0 === (tV.layerMask & XV.layerMask) || tV.material !== PV.material || 0 !== tV.renderingGroupId || tV.hasVertexAlpha || !this.drawDefines.definesHold(SV, pV, SV.instancing) || PV.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(fV.inputs, pV, SV.instancing, fV.program) || fV.program.failed || IV.released || gV <= 0 || gV > PV.fitInstances) return !1;
    if (IV.frame !== this.frame && this.bindMaterial(IV, this.modelUniforms.refreshModelUniforms(tV.xJ(), IV, IV.model, this.view)), !IV.bindable || IV.bindGroup !== PV.bindGroup) return !1;
    const jV = tV.computeWorldMatrix(),
      ZV = jV.updateFlag !== PV.worldFlag;
    return PV.worldFlag = jV.updateFlag, fV.instances = gV, this.thinBundle.addAgain(PV.record, fV, ZV ? jV.m : null, PV.visibility), PV.handedFrame = this.frame, this.rXV.drawn++, !0
  }
  retainedDraw(VV, XV, PV, tV) {
    const pV = this.inputs.get(XV),
      fV = null === pV || void 0 === pV ? void 0 : pV.retained;
    if (!pV || !fV) return;
    const {
      drawState: IV,
      program: SV,
      instance: gV,
      instancing: jV
    } = fV, ZV = XV.owner;
    if (ZI(ZV) !== jV) return;
    const cV = this.instanceCount(ZV, jV);
    if (cV <= 0) return null;
    if (gV.released || SV.failed || IV.program !== SV || !this.drawDefines.programCurrent(IV, XV, jV, PV) || !this.inputsStamped(pV, XV, jV, SV) || ZV.isUnIndexed !== fV.unIndexed || this.indexKey(XV) !== fV.indexData) return;
    if (fV.indexBuffer && fV.gpuVersion !== this.resources.gpuBuffersVersion) {
      const VV = this.resources.gpuBuffer(fV.indexData);
      if (!VV) return;
      fV.indexBuffer = VV, fV.gpuVersion = this.resources.gpuBuffersVersion
    }
    let bV = !1;
    if (gV.frame !== this.frame && (bV = this.modelUniforms.refreshModelUniforms(VV, gV, gV.model, this.view)), !this.bindMaterial(gV, bV) || !this.withGpuBuffers(pV) || !this.instanceBuffersFit(ZV.name, pV, cV)) return null;
    const kV = this.makeDraw(SV, pV, this.renderStates.renderState(IV.model, ZV, tV, pV.state), gV, cV);
    return this.setRange(kV, XV, fV.indexBuffer, fV.indexData), kV
  }
  retain(VV, XV) {
    const PV = this.drawDefines.drawStates.get(VV);
    if (!XV || !PV || PV.program !== XV.program) {
      const XV = this.inputs.get(VV);
      return void(XV && (XV.retained = null))
    }
    const tV = VV.owner,
      pV = PV.instancing,
      fV = this.indexKey(VV),
      IV = XV.inputs.retained;
    IV ? (IV.drawState = PV, IV.instancing = pV, IV.program = XV.program, IV.instance = XV.material, IV.indexData = fV, IV.unIndexed = tV.isUnIndexed, IV.indexBuffer = XV.indexBuffer, IV.gpuVersion = this.resources.gpuBuffersVersion) : XV.inputs.retained = {
      drawState: PV,
      instancing: pV,
      program: XV.program,
      instance: XV.material,
      indexData: fV,
      unIndexed: tV.isUnIndexed,
      indexBuffer: XV.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(VV, XV, PV, tV) {
    const pV = XV.owner,
      fV = AS(XV);
    if (!fV) return null;
    const IV = fV.getClassName();
    let SV = null;
    if (function(VV) {
        return "LinesMesh" === VV.getClassName()
      }(pV)) {
      if (! function(VV) {
          return "ShaderMaterial" === VV.getClassName() && "color" === VV.shaderPath
        }(fV)) return this.warnOnce(`lines:${IV}`, `A LinesMesh with a ${IV} is not drawn yet (${fV.name})`), null;
      SV = pV
    } else if ("StandardMaterial" !== IV && "LiteMaterial" !== IV) return this.warnOnce(`class:${IV}`, `${IV} is not drawn yet (${fV.name})`), null;
    const gV = ZI(pV),
      jV = this.instanceCount(pV, gV);
    if (jV <= 0) return null;
    const ZV = SV ? this.lineProgramFor(pV, PV, gV) : this.drawDefines.programFor(VV, XV, fV, PV, gV);
    if (!ZV || ZV.failed) return null;
    const cV = SV ? null : this.drawDefines.drawStates.get(XV).model,
      bV = cV ? this.modelInstance(cV, ZV) : this.materialInstance(pV, ZV);
    let kV = !1;
    if (bV.frame !== this.frame && (SV ? eV(bV.ubo, SV) : kV = this.modelUniforms.refreshModelUniforms(VV, bV, bV.model, this.view)), !this.bindMaterial(bV, kV)) return null;
    const LV = this.meshInputs(XV, ZV, gV);
    if (!LV || !this.instanceBuffersFit(pV.name, LV, jV)) return null;
    const TV = this.indexKey(XV);
    let wV = null;
    if (TV && !pV.isUnIndexed && (wV = this.resources.gpuBuffer(TV), !wV)) return null;
    const nV = this.renderStates.renderState(null !== cV && void 0 !== cV ? cV : fV, pV, tV, LV.state, SV ? "line-list" : "triangle-list"),
      sV = this.makeDraw(ZV, LV, nV, bV, jV);
    return this.setRange(sV, XV, wV, TV), sV
  }
  indexKey(VV) {
    const XV = TI(VV);
    return XV ? this.resources.modelIndex(XV) : null
  }
  setRange(VV, XV, PV, tV) {
    PV && (VV.indexBuffer = PV, VV.indexFormat = this.resources.indexFormat(tV));
    const pV = 4 * XV.range + (PV ? 0 : 2);
    VV.unit = XV, VV.first = XV.parts.Lw[pV], VV.count = XV.parts.Lw[pV + 1]
  }
  makeDraw(VV, XV, PV, tV, pV) {
    XV.state !== PV && (XV.state = PV, XV.pipelineKey = `${VV.id}|${XV.layout.key}|${PV.key}`, XV.pipeline = null);
    const fV = XV.draw ??= {
      program: VV,
      inputs: XV,
      pipelineKey: "",
      layout: XV.layout,
      state: PV,
      material: tV,
      slotOffset: 0,
      vertexBuffers: XV.buffers,
      vertexOffsets: XV.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: pV,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return fV.program = VV, fV.pipelineKey = XV.pipelineKey, fV.state = PV, fV.material = tV, fV.vertexOffsets = XV.offsets, fV.indexBuffer = null, fV.instances = pV, fV
  }
  instanceCount(VV, XV) {
    switch (XV) {
      case "thin":
        return VV.forcedInstanceCount || VV.DXV;
      case "instanced":
        return this.prepareInstances(VV);
      case "none":
        return 1
    }
  }
  prepareInstances(VV) {
    const XV = function(VV, XV) {
      const PV = XV._userInstancedBuffersStorage,
        tV = VV.batchUploads.get(XV);
      if (tV) {
        var pV;
        if (tV.layout === (null !== (pV = null === PV || void 0 === PV ? void 0 : PV.interleavedKinds) && void 0 !== pV ? pV : null)) return tV;
        tV.release()
      }
      return new kX(VV, XV, PV)
    }(this.resources, VV);
    return XV.frame !== this.frame && XV.pack(VV, this.modelMeshes.instanceBatch(VV), this.modelMeshes.worlds, this.frame), XV.count
  }
  programWithModel(VV, XV, PV) {
    const tV = this.modelSlot(VV),
      pV = eI(tV, VV, PV),
      fV = this.drawDefines.modelPackKind(VV),
      IV = fV ? function(VV, XV, PV, tV) {
        const pV = (0, OV.u)(VV, lV.e.name),
          fV = [];
        for (const {
            feature: gV,
            state: jV,
            active: ZV
          }
          of VV.features) {
          var IV, SV;
          const VV = ZV ? null === (IV = (SV = (0, iX.g)(gV)).sL) || void 0 === IV ? void 0 : IV.call(SV, jV) : void 0;
          VV && fV.push(VV)
        }
        return {
          kind: XV,
          atlas: null !== pV && void 0 !== pV && pV.active ? (0, lV.b)(pV.state) : null,
          defines: PV,
          ...Og(fV, tV)
        }
      }(VV, fV, XV, tV.fragmentCode) : null;
    if (IV && function(VV) {
        const XV = VV.defines;
        return (null === VV.atlas || !!XV.DIFFUSE && 1 === XV.DIFFUSEDIRECTUV) && !!XV.NORMAL && !XV.REFLECTION && !XV.EMISSIVEASILLUMINATION && !XV.LINKEMISSIVEWITHDIFFUSE
      }(IV)) {
      const PV = this.modelPackProgram(VV, XV, `${pV}#${fV}#sp${this.drawDefines.modelPackVariant}`, tV, IV);
      if (PV && !PV.failed) return PV
    }
    return this.programOnce(pV, "standard", null, `a program for ${VV.name}`, (() => Lf({
      defines: bI(XV),
      vertexCode: tV.vertexCode,
      fragmentCode: tV.fragmentCode,
      pluginUniforms: tV.pluginUniforms
    })))
  }
  programOnce(VV, XV, PV, tV, pV) {
    const fV = this.programs.get(VV);
    if (fV || this.unbuildable.has(VV)) return null !== fV && void 0 !== fV ? fV : null;
    let IV;
    try {
      IV = pV()
    } catch (SV) {
      return this.unbuildable.add(VV), this.warnOnce(`build:${VV}`, `could not build ${tV}: ${String(SV)}`), null
    }
    return this.createProgram(VV, IV, XV, PV)
  }
  refreshSkyPackGroups() {
    const VV = this.shaderPackSky;
    if (!VV || VV.version === this.packSkyVersion) return;
    this.packSkyVersion = VV.version;
    let XV = !1;
    for (const PV of this.programs.values()) {
      const VV = PV.packParts;
      null !== VV && void 0 !== VV && VV.sky && (PV.packGroup = this.packInputs.bindGroupFor(null, VV.sunShadow, null, VV.sky, VV.noise, VV.cells), XV = !0)
    }
    XV && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(VV, XV, PV, tV, pV) {
    const fV = this.drawDefines.modelPackVariant,
      IV = {
        depth: !1,
        sunShadow: iS(fV, !!this.sunShadow),
        sky: zS(fV),
        noise: uS(fV),
        cells: vS(fV)
      };
    return this.programOnce(PV, `standard-sp${fV}`, IV, `a shader pack program for ${VV.name}, which draws without the pack`, (() => {
      const VV = function(VV) {
          return (0, uX.d)(VV, "model")
        }(fV),
        PV = Qg(VV, pV, tV.vertexCode, tV.fragmentCode);
      return Gg(Lf({
        defines: bI(XV),
        ...PV,
        pluginUniforms: tV.pluginUniforms
      }), VV, pV, !!this.sunShadow)
    }))
  }
  lineProgramFor(VV, XV, PV) {
    const tV = nV(VV, PV, XV, this.view);
    let pV = this.linePrograms.get(tV);
    var fV;
    return pV || (pV = this.createProgram(`lines#${tV}`, (fV = function(VV) {
      const XV = new Map;
      for (let PV = 0; PV < jV.length; PV++) VV & 1 << PV && XV.set(jV[PV], !0);
      return XV
    }(tV), ef({
      defines: fV,
      vertex: wf,
      fragment: nf,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(tV, pV)), pV
  }
  createProgram(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const pV = this.nextProgramId++,
      fV = `${PV}-${pV}`,
      IV = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      SV = [{
        binding: 0,
        visibility: IV,
        buffer: {
          type: "uniform"
        }
      }];
    for (const ZV of XV.textures) SV.push({
      binding: ZV.binding,
      visibility: IV,
      texture: {
        viewDimension: ZV.dimension
      }
    }), SV.push({
      binding: ZV.samplerBinding,
      visibility: IV,
      sampler: {}
    });
    const gV = this.device.createBindGroupLayout({
        label: fV,
        entries: SV
      }),
      jV = {
        key: VV,
        id: pV,
        kind: PV,
        program: XV,
        vertex: this.device.createShaderModule({
          label: `${fV}-vertex`,
          code: XV.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${fV}-fragment`,
          code: XV.fragment
        }),
        materialLayout: gV,
        pipelineLayout: this.device.createPipelineLayout({
          label: fV,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, gV, ...tV ? [dS(this.device, tV)] : []]
        }),
        packGroup: tV ? this.packInputs.bindGroupFor(null, tV.sunShadow, null, tV.sky, tV.noise, tV.cells) : null,
        packParts: tV,
        failed: !1
      };
    return this.programs.set(VV, jV), jV
  }
  writeFrameUniforms() {
    const VV = this.frameUniforms;
    OI(this.view, VV), this.device.queue.writeBuffer(this.frameBuffer, 0, VV)
  }
  materialInstance(VV, XV) {
    let PV = this.materials.get(VV);
    if (!PV) {
      const XV = new Map;
      this.materials.set(VV, XV);
      const {
        resources: tV,
        materials: pV
      } = this;
      VV.HJ.addOnce((() => {
        for (const VV of XV.values()) VV.released = !0, tV.destroyBuffer(VV.buffer);
        pV.delete(VV)
      })), PV = XV
    }
    let tV = PV.get(XV.key);
    return tV || (tV = this.newMaterialInstance(VV, null, XV), PV.set(XV.key, tV)), tV
  }
  modelInstance(VV, XV) {
    const PV = this.modelSlot(VV);
    let tV = PV.instances.get(XV.key);
    return tV || (tV = this.newMaterialInstance(VV, VV, XV), PV.instances.set(XV.key, tV)), tV
  }
  modelSlot(VV) {
    var XV;
    let PV = VV.gpu[KV.g.lite];
    return (null === (XV = PV) || void 0 === XV ? void 0 : XV.epoch) !== this.resources.epoch && (PV = new Jg(this.resources, this.resources.epoch), VV.gpu[KV.g.lite] = PV), PV
  }
  newMaterialInstance(VV, XV, PV) {
    const tV = PV.program.material.floats,
      pV = new Float32Array(tV),
      fV = new Map;
    return {
      owner: VV,
      model: XV,
      program: PV,
      data: pV,
      uploaded: new Float32Array(tV).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${VV.name}-uniforms`,
        size: Math.max(16, 4 * tV),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: fV,
      ubo: new EI(PV.program.material.slots, pV, fV),
      bindGroup: null,
      bound: new Array(2 * PV.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(VV) {
    const {
      data: XV,
      uploaded: PV
    } = VV;
    for (let tV = 0; tV < XV.length; tV++)
      if (XV[tV] !== PV[tV]) return PV.set(XV), void this.device.queue.writeBuffer(VV.buffer, 0, XV)
  }
  bindMaterial(VV, XV) {
    return VV.frame !== this.frame && (VV.frame = this.frame, XV || this.uploadIfChanged(VV), VV.bindable = this.bindTextures(VV)), VV.bindable
  }
  bindTextures(VV) {
    const {
      program: XV,
      bound: PV
    } = VV, tV = XV.program.textures;
    let pV = !VV.bindGroup,
      fV = !0;
    for (let IV = 0; IV < tV.length; IV++) {
      const XV = VV.textures.get(tV[IV].name),
        SV = XV ? this.resources.boundTexture(XV) : null;
      SV ? PV[2 * IV] === SV.view && PV[2 * IV + 1] === SV.sampler || (PV[2 * IV] = SV.view, PV[2 * IV + 1] = SV.sampler, pV = !0) : (XV || VV.ubo.expected.has(tV[IV].name) || this.warnOnce(`texture:${VV.owner.name}:${tV[IV].name}`, `${VV.owner.name} has no ${tV[IV].name}`), fV = !1)
    }
    if (!fV) return pV && (VV.bindGroup = null), !1;
    if (pV) {
      const pV = [{
        binding: 0,
        resource: {
          buffer: VV.buffer
        }
      }];
      for (let VV = 0; VV < tV.length; VV++) pV.push({
        binding: tV[VV].binding,
        resource: PV[2 * VV]
      }), pV.push({
        binding: tV[VV].samplerBinding,
        resource: PV[2 * VV + 1]
      });
      VV.bindGroup = this.device.createBindGroup({
        label: `${VV.owner.name}-material`,
        layout: XV.materialLayout,
        entries: pV
      })
    }
    return !0
  }
  writeMeshSlot(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, VV, XV, PV), this.slotCount++ * Rp
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(VV, XV, PV, tV, pV) {
    let fV = this.inputs.get(VV);
    if (!fV || fV.program !== tV || !aI(XV, fV, this.resources, pV)) {
      var IV;
      if (fV = null !== (IV = this.vertexLayouts.resolveInputs(XV, PV, tV, pV)) && void 0 !== IV ? IV : void 0, !fV) return null;
      this.inputs.set(VV, fV)
    }
    return this.withGpuBuffers(fV)
  }
  meshInputs(VV, XV, PV) {
    const tV = this.inputs.get(VV);
    if (tV && this.inputsStamped(tV, VV, PV, XV)) return this.withGpuBuffers(tV);
    const pV = VV.owner,
      fV = TI(VV),
      IV = this.vertexInputs(VV, pV, pV.name, XV, fV);
    return IV && (IV.geometry = wI(VV), IV.instanceLayout = this.drawDefines.instanceLayout(pV, PV)), IV
  }
  inputsStamped(VV, XV, PV, tV) {
    return function(VV, XV, PV, tV) {
      return VV.program === PV && VV.geometry === wI(XV) && VV.instanceLayout === tV
    }(VV, XV, tV, this.drawDefines.instanceLayout(XV.owner, PV))
  }
  withGpuBuffers(VV) {
    return Sg(VV, this.resources, this.zeroBuffer) ? VV : null
  }
  instanceBuffersFit(VV, XV, PV) {
    const tV = jg(XV, PV, this.resources, this.zeroBuffer);
    if (tV) {
      const pV = XV.ends[tV.index] - XV.offsets[tV.index] + XV.aXV[tV.index];
      return this.warnOnce(`overrun:${VV}`, `${VV} draws ${PV} instances from a ${pV}-byte buffer (${tV.needed} needed)`), !1
    }
    return !0
  }
  createBinding(VV, XV, PV, tV) {
    const pV = `${XV._colorFormat}|${XV._depthStencilFormat}|${XV._depthCompare}|${XV._sampleCount}`,
      fV = rX(this.device, XV);
    if (VV === this.skyLastRenderable) {
      let PV = null;
      return {
        renderable: VV,
        pipeline: fV,
        draw: VV => PV ? this.drawSky(VV, XV, pV, PV) : 0,
        update: VV => {
          PV = VV
        }
      }
    }
    return {
      renderable: VV,
      pipeline: fV,
      draw: VV => (tV ? tV.execute(VV, XV, pV) : 0) + this.drawList(VV, XV, pV, PV)
    }
  }
  drawSky(VV, XV, PV, tV) {
    const pV = this.skyCovered(XV, PV, tV),
      fV = pV ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      IV = fV.length > 0;
    if (IV) {
      var SV;
      const PV = (null !== (SV = XV._depthCompare) && void 0 !== SV ? SV : EX).startsWith("greater") ? 0 : 1;
      VV.setViewport(0, 0, tV.targetWidth, tV.targetHeight, PV, PV)
    }
    const gV = pV ? this.earthSkyDraws.skyBodyCover.draw(VV, (tV => this.drawList(VV, XV, PV, tV))) : this.drawList(VV, XV, PV, fV);
    return IV && VV.setViewport(0, 0, tV.targetWidth, tV.targetHeight, 0, 1), gV
  }
  skyCovered(VV, XV, PV) {
    const tV = this.earthSkyDraws.skyBodyCover,
      pV = tV.needs.length > 0 && tV.fits(PV);
    if (!pV && !tV.aheadOn(PV)) return !1;
    for (const SV of this.lists.skyDraws) this.readyDraw(SV, VV, XV);
    let fV = pV;
    for (const SV of tV.needs) fV = null !== this.pipelineFor(SV, VV, XV) && fV;
    let IV = !0;
    for (const SV of tV.warms) IV = this.settledOn(SV, VV, XV) && IV;
    for (const SV of tV.dusk) IV = this.settledOn(SV, VV, XV) && IV;
    return tV.warmedOn(XV, IV), fV
  }
  settledOn(VV, XV, PV) {
    return null !== this.pipelineFor(VV, XV, PV) || VV.program.failed || !1 === this.pipelines.get(`${VV.pipelineKey}|${PV}`)
  }
  drawList(VV, XV, PV, tV) {
    let pV = 0;
    const fV = this.binder;
    fV.reset();
    for (const IV of tV) {
      const tV = this.readyDraw(IV, XV, PV);
      tV && (fV.bind(VV, tV, tV.inputs.pipeline, this.meshSlots.bindGroup, tV.slotOffset), tV.indexBuffer ? VV.drawIndexed(tV.count, tV.instances, tV.first, 0, 0) : VV.draw(tV.count, tV.instances, tV.first, 0), pV++)
    }
    return pV
  }
  awaitsCells(VV) {
    var XV;
    return !(null === (XV = VV.packParts) || void 0 === XV || !XV.cells) && ! function(VV) {
      var XV;
      return null !== (XV = qS.get(VV)) && void 0 !== XV && XV
    }(this.device)
  }
  readyDraw(VV, XV, PV) {
    const tV = VV.whileCompiling && this.readyDraw(VV.whileCompiling, XV, PV),
      pV = !!this.pipelineFor(VV, XV, PV) && (!VV.needs || !!this.pipelineFor(VV.needs, XV, PV));
    return VV.warms && this.pipelineFor(VV.warms, XV, PV), pV ? VV : tV
  }
  pipelineFor(VV, XV, PV) {
    var tV, pV;
    if (VV.program.failed) return null;
    const fV = this.awaitsCells(VV.program),
      IV = VV.inputs;
    if (IV.pipeline && IV.pipelineTarget === PV) return fV ? null : IV.pipeline;
    const SV = `${VV.pipelineKey}|${PV}`,
      gV = this.pipelines.get(SV);
    if (void 0 !== gV) return gV && (IV.pipeline = gV, IV.pipelineTarget = PV), fV ? null : gV || null;
    this.pipelines.set(SV, null);
    const {
      program: jV,
      layout: ZV,
      state: cV
    } = VV;
    let bV;
    cV.canvasAlphaOne && (bV = {
      [TX]: 1
    }), cV.gateOpen && (bV = {
      ...bV,
      [Kf]: 1
    });
    const kV = {
      label: `standard-${jV.id}`,
      layout: jV.pipelineLayout,
      vertex: {
        module: jV.vertex,
        entryPoint: "main",
        buffers: ZV.buffers
      },
      fragment: eX({
        module: jV.fragment,
        entryPoint: "main",
        constants: bV
      }, XV, cV.blend, cV.colourWrite, cV.blendAlpha),
      depthStencil: XV._depthStencilFormat ? {
        format: XV._depthStencilFormat,
        depthCompare: null !== (tV = null !== (pV = cV.depthCompare) && void 0 !== pV ? pV : XV._depthCompare) && void 0 !== tV ? tV : EX,
        depthWriteEnabled: cV.depthWrite,
        depthBias: cV.depthBias,
        depthBiasSlopeScale: cV.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: XV._sampleCount
      },
      primitive: {
        topology: cV.topology,
        frontFace: cV.frontFace,
        cullMode: cV.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(kV).then((VV => {
      this.compiling--, this.pipelines.set(SV, VV)
    }), (VV => {
      this.compiling--, this.reportFailure(jV, SV, VV)
    })), null
  }
  forEachSunShadowCaster(VV) {
    const XV = this.caster,
      PV = (PV, tV, pV) => {
        const fV = PV.unit && function(VV) {
          const XV = VV.material.model;
          return null !== XV && (XV.lifeform || XV.item) && XV.castsSunShadow && "triangle-list" === VV.state.topology
        }(PV) ? TI(PV.unit) : null;
        if (!fV) return;
        const IV = PV.unit.owner;
        switch (XV.geometry = fV, XV.skip = IV.noSunShadowVertices, XV.indexed = null !== PV.indexBuffer, XV.first = PV.first, XV.count = PV.count, XV.uc = tV, XV.worldAt = pV, XV.instances = null, XV.instanceCount = 1, XV.thin = !1, ZI(IV)) {
          case "thin": {
            const VV = IV._thinInstanceDataStorage.matrixData;
            if (!VV) return;
            XV.instances = VV, XV.instanceCount = Math.min(PV.instances, VV.length / 16), XV.thin = !0;
            break
          }
          case "instanced": {
            const VV = this.resources.batchUploads.get(IV);
            if (!VV || VV.frame !== this.frame || !this.writeBatchCasters(VV)) return;
            break
          }
        }
        VV(XV)
      };
    for (const tV of this.lists.opaqueDraws) PV(tV, this.meshSlots.data, tV.slotOffset / 4);
    this.thinBundle.forEachDrawn(PV)
  }
  writeBatchCasters(VV) {
    const {
      caster: XV
    } = this, PV = VV.packedMatrices, tV = VV.count;
    XV.instances = PV, XV.instanceCount = tV;
    let pV = -1;
    for (let fV = 0; fV < tV; fV++) {
      const XV = Mg(VV.packedRowMesh(fV));
      XV && pV < 0 ? (this.casterWorlds.length < 16 * tV && (this.casterWorlds = new Float32Array(PV.length)), this.casterWorlds.set(PV.subarray(0, 16 * fV)), pV = fV) : !XV && pV >= 0 && (this.casterWorlds.set(PV.subarray(16 * fV, 16 * fV + 16), 16 * pV), pV++)
    }
    return pV >= 0 && (XV.instances = this.casterWorlds, XV.instanceCount = pV), XV.instanceCount > 0
  }
  async reportFailure(VV, XV, PV) {
    const tV = [];
    let pV = !0;
    for (const [fV, IV] of [
        ["vertex", VV.vertex],
        ["fragment", VV.fragment]
      ]) {
      const VV = await IV.getCompilationInfo();
      for (const XV of VV.messages) pV &&= "error" !== XV.type, tV.push(`${fV}:${XV.lineNum}:${XV.linePos} ${XV.type}: ${XV.message}`)
    }
    if (pV && !VV.packGroup) return this.pipelines.set(XV, !1), console.error(`Lite: pipeline ${XV} failed`, PV), void ZX(this.device, "mesh", VV.kind, PV);
    VV.failed || (VV.failed = !0, console.error(`Lite: program ${VV.id} failed`, PV, tV.join("\n"), {
      program: VV.program,
      key: VV.key
    }), ZX(this.device, "mesh", VV.kind, PV, pV ? null : tV[0]))
  }
}

function Mg(VV) {
  var XV, PV;
  const tV = null === (XV = VV.uR) || void 0 === XV || null === (PV = XV.aShaderPackItem) || void 0 === PV ? void 0 : PV.x;
  return void 0 !== tV && 0 !== (tV & dX.f)
}
var Ag = PV(55466),
  yg = PV(55471),
  xg = PV(55477),
  Hg = PV(55434);
const mg = [0, 3, 1, 4, 2, 5];

function Vj(VV, XV, PV, tV, pV) {
  const fV = PV[0].width;
  try {
    return pV ? function(VV, XV, PV) {
      const tV = (0, Hg.e)(VV, PV, PV, 6);
      for (let pV = 0; pV < 6; pV++)(0, Hg.f)(VV, tV, pV, XV[mg[pV]], {
        invertY: !1
      });
      return tV.texture
    }(VV, PV, fV) : function(VV, XV, PV, tV) {
      const pV = VV.createTexture({
        label: "sink-cube",
        size: {
          width: PV,
          height: PV,
          depthOrArrayLayers: 6
        },
        format: tV,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let fV = 0; fV < 6; fV++) VV.queue.copyExternalImageToTexture({
        source: XV[mg[fV]]
      }, {
        texture: pV,
        origin: {
          x: 0,
          y: 0,
          z: fV
        }
      }, {
        width: PV,
        height: PV
      });
      return pV
    }(XV, PV, fV, 1 === tV ? "r8unorm" : "rgba8unorm")
  } finally {
    Xj(PV)
  }
}

function Xj(VV) {
  for (const XV of null !== VV && void 0 !== VV ? VV : []) null === XV || void 0 === XV || XV.close()
}
async function Pj(VV) {
  const XV = [],
    PV = [];
  if (await Promise.all(VV.map(((VV, tV) => (XV[tV] = null, VV.then((VV => {
      XV[tV] = VV
    }), (VV => {
      PV.push(VV)
    })))))), PV.length > 0) throw Xj(XV), PV[0];
  return XV
}
class tj {
  constructor(VV) {
    this.yc = VV, this.starts = [], this.lengths = [], this.used = 0, VV > 0 && (this.starts.push(0), this.lengths.push(VV))
  }
  allocate(VV) {
    const {
      starts: XV,
      lengths: PV
    } = this;
    for (let tV = 0; tV < XV.length; tV++) {
      if (PV[tV] < VV) continue;
      const pV = XV[tV];
      return PV[tV] === VV ? (XV.splice(tV, 1), PV.splice(tV, 1)) : (XV[tV] += VV, PV[tV] -= VV), this.used += VV, pV
    }
    return -1
  }
  free(VV, XV) {
    this.used -= XV;
    const PV = Math.min(VV + XV, this.yc);
    PV > VV && this.release(VV, PV - VV)
  }
  grow(VV) {
    const XV = this.yc;
    this.yc = VV, this.release(XV, VV - XV)
  }
  truncate(VV) {
    const {
      starts: XV,
      lengths: PV
    } = this;
    for (let tV = XV.length - 1; tV >= 0 && XV[tV] + PV[tV] > VV; tV--) XV[tV] >= VV ? (XV.splice(tV, 1), PV.splice(tV, 1)) : PV[tV] = VV - XV[tV];
    this.yc = VV
  }
  release(VV, XV) {
    const {
      starts: PV,
      lengths: tV
    } = this;
    let pV = 0,
      fV = PV.length;
    for (; pV < fV;) {
      const XV = pV + fV >> 1;
      PV[XV] < VV ? pV = XV + 1 : fV = XV
    }
    const IV = pV,
      SV = IV > 0 && PV[IV - 1] + tV[IV - 1] === VV,
      gV = IV < PV.length && VV + XV === PV[IV];
    SV && gV ? (tV[IV - 1] += XV + tV[IV], PV.splice(IV, 1), tV.splice(IV, 1)) : SV ? tV[IV - 1] += XV : gV ? (PV[IV] = VV, tV[IV] += XV) : (PV.splice(IV, 0, VV), tV.splice(IV, 0, XV))
  }
}
const pj = 256;
class fj {
  constructor(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = VV, this.onReplaced = XV, this.mergeGap = PV, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Lw = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const pV = Math.max(pj, Math.ceil(tV / pj) * pj);
    this.bytes = new Uint8Array(pV), this.words = new Uint32Array(this.bytes.buffer), this.Lw = new tj(pV / pj)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(VV) {
    return Math.max(1, Math.ceil(VV / pj)) * pj
  }
  allocate(VV) {
    let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV;
    const tV = fj.slotBytes(VV),
      pV = tV / pj;
    let fV = this.Lw.allocate(pV);
    fV < 0 && (this.grow(this.Lw.yc + pV), fV = this.Lw.allocate(pV));
    const IV = fV * pj;
    return this.growTo(IV + Math.max(PV, tV)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, IV, IV + tV), XV && this.bytes.set(new Uint8Array(XV.buffer, XV.byteOffset, Math.min(XV.byteLength, tV)), IV), this.markDirty(IV, IV + tV), IV
  }
  growTo(VV) {
    const XV = Math.ceil(VV / pj);
    XV > this.Lw.yc && this.grow(XV)
  }
  free(VV, XV) {
    this.freed.push(VV, XV)
  }
  write(VV, XV, PV, tV) {
    let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (tV <= 0) return;
    tV <= 1024 && 0 === (3 & (VV | PV | tV)) ? this.copyWords(VV >> 2, XV.buffer, PV >> 2, tV >> 2) : this.bytes.set(new Uint8Array(XV.buffer, PV, tV), VV);
    let fV = VV + tV;
    if (pV) {
      const XV = VV + 4 * Math.ceil(tV / 4);
      this.bytes.fill(0, fV, XV), fV = XV
    }
    this.markDirty(VV, fV)
  }
  copyWords(VV, XV, PV, tV) {
    let pV = this.sourceWords.get(XV);
    pV || (pV = new Uint32Array(XV, 0, XV.byteLength >> 2), this.sourceWords.set(XV, pV));
    const fV = this.words;
    for (let IV = 0; IV < tV; IV++) fV[VV + IV] = pV[PV + IV]
  }
  move(VV, XV, PV) {
    this.bytes.copyWithin(XV, VV, VV + PV), this.markDirty(XV, XV + PV)
  }
  flush() {
    for (const XV of this.retired) this.onReplaced(XV), XV.destroy();
    this.retired.length = 0;
    const VV = this.dirtyStarts.length;
    if (VV > 0) {
      const {
        dirtyStarts: XV,
        dirtyEnds: PV,
        order: tV
      } = this;
      tV.length = VV;
      for (let SV = 0; SV < VV; SV++) tV[SV] = SV;
      VV > 1 && tV.sort(((VV, PV) => XV[VV] - XV[PV]));
      const pV = this.mergeGap;
      let fV = XV[tV[0]],
        IV = PV[tV[0]];
      for (let SV = 1; SV < VV; SV++) {
        const VV = tV[SV];
        XV[VV] - IV <= pV ? IV = Math.max(IV, PV[VV]) : (this.send(fV, IV), fV = XV[VV], IV = PV[VV])
      }
      this.send(fV, IV), XV.length = 0, PV.length = 0
    }
    this.holding = !1
  }
  lc() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const VV = this.freed;
    for (let XV = 0; XV < VV.length; XV += 2) this.Lw.free(VV[XV] / pj, VV[XV + 1] / pj);
    VV.length = 0
  }
  send(VV, XV) {
    this.device.queue.writeBuffer(this.gpu, VV, this.bytes.buffer, VV, XV - VV);
    for (const PV of this.replaced) {
      const tV = Math.min(XV, PV.size);
      tV > VV && this.device.queue.writeBuffer(PV, VV, this.bytes.buffer, VV, tV - VV)
    }
  }
  markDirty(VV, XV) {
    VV &= -4, XV = XV + 3 & -4, this.holding ? (this.dirtyStarts.push(VV), this.dirtyEnds.push(XV)) : this.send(VV, XV)
  }
  grow(VV) {
    const XV = this.Lw.yc,
      PV = Math.max(2 * XV, VV),
      tV = new Uint8Array(PV * pj);
    tV.set(this.bytes);
    const pV = this.gpu;
    this.gpu = this.createGpu(tV.byteLength), this.bytes = tV, this.words = new Uint32Array(tV.buffer), this.Lw.grow(PV), pV && (this.replaced.push(pV), this.onReplaced(pV)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, XV * pj)
  }
  createGpu(VV) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: VV,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Ij(VV) {
  return Array.isArray(VV) ? new Float32Array(VV) : VV
}

function Sj(VV, XV, PV, tV, pV) {
  const fV = RV(pV),
    IV = Math.min(pV, tV.byteLength);
  if (fV === IV && tV.byteOffset % 4 === 0) return void VV.queue.writeBuffer(XV, PV, tV.buffer, tV.byteOffset, fV);
  const SV = new Uint8Array(fV);
  SV.set(new Uint8Array(tV.buffer, tV.byteOffset, IV)), VV.queue.writeBuffer(XV, PV, SV)
}

function gj(VV, XV, PV) {
  const tV = "linear",
    pV = "nearest";
  let fV = pV,
    IV = pV,
    SV = "nearest",
    gV = !XV;
  switch (VV) {
    case 11:
      fV = tV, IV = tV;
      break;
    case 3:
      fV = tV, IV = tV, SV = XV ? "linear" : "nearest";
      break;
    case 8:
      SV = XV ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      IV = tV;
      break;
    case 6:
      IV = tV, SV = XV ? "linear" : "nearest";
      break;
    case 7:
      IV = tV, gV = !0;
      break;
    case 9:
      fV = tV;
      break;
    case 10:
      fV = tV, SV = XV ? "linear" : "nearest";
      break;
    case 2:
      fV = tV, IV = tV, PV > 1 ? (SV = "linear", gV = !1) : gV = !0;
      break;
    case 12:
      fV = tV, gV = !0;
      break;
    default:
      gV = !0
  }
  return PV > 1 && !gV ? {
    magFilter: tV,
    minFilter: tV,
    mipmapFilter: "linear",
    maxAnisotropy: PV
  } : {
    magFilter: fV,
    minFilter: IV,
    mipmapFilter: SV,
    ...gV ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function jj(VV) {
  return 0 === VV ? "clamp-to-edge" : 2 === VV ? "mirror-repeat" : "repeat"
}
class Zj {
  constructor(VV, XV) {
    let {
      vertexArena: PV = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = VV, this.device = XV, this.buffers = new WeakMap, this.cXV = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = PV ? this.createArena() : null
  }
  createArena() {
    return new fj(this.device, (VV => {
      var XV;
      null === (XV = this.onDestroy) || void 0 === XV || XV.call(this, VV), this.gpuBuffersVersion++
    }))
  }
  rebind(VV, XV) {
    this.engine = VV, this.device = XV, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const PV of this.liveUploads) PV.rebind();
    for (const PV of this.rebindWaiters.splice(0)) PV()
  }
  flushUploads() {
    var VV;
    null === (VV = this.arena) || void 0 === VV || VV.flush()
  }
  endUploadFrame() {
    var VV;
    null === (VV = this.arena) || void 0 === VV || VV.lc()
  }
  vertexBufferCreated(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PV ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(VV);
    const pV = Ij(XV);
    VV.yc = pV.byteLength, this.buffers.set(VV, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: PV && null !== this.arena,
      pending: pV,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: tV
    })
  }
  vertexBufferUpdated(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      tV = arguments.length > 3 ? arguments[3] : void 0;
    const pV = this.buffers.get(VV);
    if (!pV) return;
    const fV = Ij(XV),
      IV = void 0 === tV ? fV.byteLength : Math.min(tV, fV.byteLength);
    this.update(pV, fV, PV, IV)
  }
  vertexBufferFloatsUpdated(VV, XV, PV, tV) {
    const pV = this.buffers.get(VV);
    if (!pV) return;
    const fV = PV * Float32Array.BYTES_PER_ELEMENT,
      IV = (tV - PV) * Float32Array.BYTES_PER_ELEMENT;
    pV.slot >= 0 && IV > 0 && fV + IV <= pV.size ? this.writeSlot(pV, fV, XV, XV.byteOffset + fV, IV, !1) : pV.gpu && IV > 0 && fV + IV <= pV.gpu.size ? this.device.queue.writeBuffer(pV.gpu, fV, XV.buffer, XV.byteOffset + fV, IV) : this.update(pV, XV.subarray(PV, tV), fV, IV)
  }
  indexBufferCreated(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(VV);
    const tV = function(VV) {
      if (VV instanceof Uint16Array || VV instanceof Uint32Array) return VV;
      for (let XV = 0; XV < VV.length; XV++)
        if (VV[XV] >= 65535) return new Uint32Array(VV);
      return new Uint16Array(VV)
    }(XV);
    VV.is32Bits = 4 === tV.BYTES_PER_ELEMENT, VV.yc = tV.byteLength, this.buffers.set(VV, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: tV,
      ownsPending: tV !== XV,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: PV
    })
  }
  bufferDeleted(VV) {
    const XV = this.buffers.get(VV);
    null !== XV && void 0 !== XV && XV.gpu ? (this.destroyBuffer(XV.gpu), this.gpuBuffersVersion++) : XV && XV.slot >= 0 && (this.arena.free(XV.slot, XV.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(VV)
  }
  update(VV, XV, PV, tV) {
    if (VV.slot >= 0) this.updateSlot(VV, XV, PV, tV);
    else if (VV.gpu) {
      if (PV + RV(tV) > VV.gpu.size) {
        const XV = this.device.createBuffer({
            label: VV.label,
            size: RV(Math.max(2 * VV.gpu.size, PV + tV)),
            usage: VV.usage | GPUBufferUsage.COPY_SRC
          }),
          pV = this.device.createCommandEncoder();
        pV.copyBufferToBuffer(VV.gpu, 0, XV, 0, VV.gpu.size), this.device.queue.submit([pV.finish()]), this.destroyBuffer(VV.gpu), this.gpuBuffersVersion++, VV.gpu = XV
      }
      Sj(this.device, VV.gpu, PV, XV, tV)
    } else {
      const fV = new Uint8Array(XV.buffer, XV.byteOffset, tV),
        IV = VV.pending;
      if (IV && VV.ownsPending && PV + tV <= IV.byteLength) new Uint8Array(IV.buffer, IV.byteOffset, IV.byteLength).set(fV, PV);
      else if (IV && 0 === PV && tV === IV.byteLength && XV.byteLength === tV) VV.pending = XV, VV.ownsPending = !1;
      else {
        var pV;
        const XV = new Uint8Array(Math.max(null !== (pV = null === IV || void 0 === IV ? void 0 : IV.byteLength) && void 0 !== pV ? pV : 0, PV + tV));
        IV && XV.set(new Uint8Array(IV.buffer, IV.byteOffset, IV.byteLength)), XV.set(fV, PV), VV.pending = XV, VV.ownsPending = !0
      }
    }
  }
  updateSlot(VV, XV, PV, tV) {
    const pV = this.arena;
    PV + RV(tV) > VV.size && (VV.size = RV(Math.max(2 * VV.size, PV + tV)), pV.growTo(VV.slot + VV.size), this.gpuBuffersVersion++), 0 === tV ? this.writeSlot(VV, PV, bj, 0, 4, !1) : this.writeSlot(VV, PV, XV, XV.byteOffset, tV, !0)
  }
  writeSlot(VV, XV, PV, tV, pV, fV) {
    const IV = XV + (fV ? RV(pV) : pV);
    IV > VV.slotBytes && this.moveSlot(VV, IV), this.arena.write(VV.slot + XV, PV, tV, pV, fV)
  }
  moveSlot(VV, XV) {
    const PV = this.arena,
      tV = fj.slotBytes(Math.max(XV, Math.min(2 * VV.slotBytes, VV.size))),
      pV = PV.allocate(tV, null, VV.size);
    PV.move(VV.slot, pV, VV.slotBytes), PV.free(VV.slot, VV.slotBytes), VV.slot = pV, VV.slotBytes = tV, this.gpuBuffersVersion++
  }
  cover(VV, XV) {
    const PV = this.buffers.get(VV);
    if (!PV || PV.slot < 0) return !1;
    const tV = Math.min(XV, PV.size);
    return !(tV <= PV.slotBytes) && (this.moveSlot(PV, tV), !0)
  }
  destroyBuffer(VV) {
    var XV;
    null === (XV = this.onDestroy) || void 0 === XV || XV.call(this, VV), VV.destroy()
  }
  gpuBuffer(VV) {
    const XV = this.buffers.get(VV);
    if (!XV) return null;
    if (XV.slot >= 0) return this.arena.buffer;
    if (XV.arena && XV.pending) {
      const VV = XV.pending,
        PV = this.arena;
      return XV.size = RV(VV.byteLength), XV.slotBytes = fj.slotBytes(function(VV) {
        const XV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength);
        let PV = XV.length;
        if (VV.byteOffset % 4 === 0) {
          for (; PV % 4 !== 0 && 0 === XV[PV - 1];) PV--;
          if (PV % 4 === 0) {
            const XV = new Uint32Array(VV.buffer, VV.byteOffset, PV / 4);
            let tV = XV.length;
            for (; tV > 0 && 0 === XV[tV - 1];) tV--;
            PV = 4 * tV
          }
        }
        for (; PV > 0 && 0 === XV[PV - 1];) PV--;
        return PV
      }(VV)), XV.slot = PV.allocate(XV.slotBytes, VV, XV.size), XV.pending = null, PV.buffer
    }
    if (!XV.gpu && XV.pending) {
      const VV = XV.pending;
      XV.gpu = this.device.createBuffer({
        label: XV.label,
        size: RV(VV.byteLength),
        usage: XV.usage
      }), Sj(this.device, XV.gpu, 0, VV, VV.byteLength), XV.pending = null
    }
    return XV.gpu
  }
  gpuOffset(VV) {
    var XV, PV;
    const tV = null !== (XV = null === (PV = this.buffers.get(VV)) || void 0 === PV ? void 0 : PV.slot) && void 0 !== XV ? XV : -1;
    return tV < 0 ? 0 : tV
  }
  gpuEnd(VV) {
    var XV, PV;
    const tV = this.buffers.get(VV);
    return tV ? tV.slot >= 0 ? tV.slot + tV.size : null !== (XV = null === (PV = tV.gpu) || void 0 === PV ? void 0 : PV.size) && void 0 !== XV ? XV : 0 : 0
  }
  vertexInput(VV, XV, PV) {
    var tV, pV, fV, IV;
    return null !== (tV = null !== (pV = PV && this.modelInput(PV, XV)) && void 0 !== pV ? pV : null === (fV = null !== (IV = this.cXV.get(VV)) && void 0 !== IV ? IV : this.batchUploads.get(VV)) || void 0 === fV ? void 0 : fV.inputs[XV]) && void 0 !== tV ? tV : null
  }
  modelInput(VV, XV) {
    const PV = this.geometrySlot(VV);
    let tV = PV.inputs.get(XV);
    if (void 0 === tV) {
      const pV = VV.vertexAttributes.find((VV => VV.kind === XV));
      tV = pV ? new LX(this.modelKey(PV, pV.data, !1), pV.offset, pV.stride, pV.components, !1, pV.glType, pV.isNormalized) : null, PV.inputs.set(XV, tV)
    }
    return tV
  }
  modelIndex(VV) {
    return VV.indexData && this.modelKey(this.geometrySlot(VV), VV.indexData, !0)
  }
  geometrySlot(VV) {
    var XV;
    let PV = VV.gpu[KV.g.lite];
    if ((null === (XV = PV) || void 0 === XV ? void 0 : XV.epoch) !== this.epoch) {
      const XV = new Map,
        tV = () => {
          for (const VV of XV.values()) this.bufferDeleted(VV)
        },
        pV = VV => {
          const PV = XV.get(VV);
          PV && this.vertexBufferUpdated(PV, VV)
        };
      PV = {
        keys: XV,
        inputs: new Map,
        release: tV,
        updated: pV,
        epoch: this.epoch
      }, VV.gpu[KV.g.lite] = PV
    }
    return PV
  }
  modelKey(VV, XV, PV) {
    let tV = VV.keys.get(XV);
    if (!tV) {
      if (PV) {
        const VV = {
          yc: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(VV, XV, "model-indices"), tV = VV
      } else tV = {
        yc: 0
      }, this.vertexBufferCreated(tV, XV, !1, "model-vertices");
      VV.keys.set(XV, tV)
    }
    return tV
  }
  indexFormat(VV) {
    return VV.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(VV, XV) {
    --VV.refs > 0 || (this.releaseTexture(VV), Xj(VV.images), null !== XV && this.textures.delete(XV))
  }
  load(VV, XV) {
    const {
      epoch: PV
    } = this, tV = XV.decoded = async function(VV) {
      if ("cube" === VV.kind) return async function(VV) {
        if (6 !== VV.length) throw new Error(`${VV.length} files where six faces were expected`);
        const XV = await Pj(VV.map((VV => mV(VV)))),
          PV = XV[0].width;
        return Pj(XV.map((async VV => {
          if (VV.width === PV && VV.height === PV) return VV;
          try {
            return await createImageBitmap(VV, {
              ...xV,
              resizeWidth: PV,
              resizeHeight: PV
            })
          } finally {
            VV.close()
          }
        })))
      }(VV.files);
      if ("data" === VV.kind && VV.data) return [await createImageBitmap(new Blob([VV.data]), xV)];
      return [await mV(cj(VV))]
    }(VV.source).then((VV => {
      0 === XV.refs || PV !== this.epoch ? Xj(VV) : XV.images = VV
    }));
    this.track(XV, cj(VV.source), tV, (() => {
      XV.wanted && !XV.failed && XV.refs > 0 && this.upload(VV, XV)
    }))
  }
  canvasUpdated(VV, XV, PV) {
    const {
      state: tV
    } = this.textureSlot(VV);
    tV.dynamicSource = {
      invertY: XV,
      premultiplied: PV
    }, tV.dynamic && this.pushDynamic(VV.source, tV)
  }
  bindEngineTexture(VV, XV) {
    this.handleBindings.set(VV, XV)
  }
  async atlasArrays(VV) {
    const {
      device: XV,
      epoch: PV
    } = this;
    let tV;
    try {
      tV = await XX(XV, VV)
    } catch (fV) {
      if (PV === this.epoch) {
        if (!jX(XV)) throw fV;
        await new Promise((VV => {
          this.rebindWaiters.push(VV)
        }))
      }
      return this.atlasArrays(VV)
    }
    if (tV.forEach(((XV, PV) => {
        this.atlasSources.has(XV) || this.atlasSources.set(XV, {
          sources: VV,
          index: PV,
          stride: tV[0].layers
        })
      })), PV !== this.epoch) return tV;
    const pV = (0, Ag.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const IV of tV) this.handleBindings.has(IV) || this.handleBindings.set(IV, {
      view: IV.texture.createView({
        dimension: "2d-array"
      }),
      sampler: pV
    });
    return tV
  }
  boundTexture(VV) {
    const XV = this.handleBindings.get(VV);
    if (XV) return XV;
    const PV = this.atlasSources.get(VV);
    if (PV) return this.rebuildAtlas(VV, PV), null;
    const tV = VV;
    if (tV.released) return null;
    const pV = this.textureSlot(tV, !0),
      {
        state: fV
      } = pV;
    if (!fV.view && (fV.wanted = !0, fV.loading || fV.failed || this.upload(tV, fV), !fV.view)) return null;
    const IV = this.chosenSampler(tV, pV),
      SV = pV.bound;
    return SV && SV.view === fV.view && SV.sampler === IV ? SV : (pV.bound = {
      view: fV.view,
      sampler: IV
    }, pV.bound)
  }
  rebuildAtlas(VV, XV) {
    let {
      sources: PV,
      index: tV,
      stride: pV
    } = XV;
    if (this.atlasRebuilds.has(VV)) return;
    this.atlasRebuilds.add(VV);
    const {
      epoch: fV
    } = this;
    this.atlasArrays(PV).then((XV => {
      XV[0].layers === pV && XV[tV] ? fV === this.epoch && this.handleBindings.set(VV, this.handleBindings.get(XV[tV])) : console.error(`Lite: the new device splits the atlas ${HV(PV.urls[0])} into other arrays than its materials read`)
    }), (VV => {
      console.error(`Lite: could not build the atlas ${HV(PV.urls[0])} again on a new device`, VV)
    }))
  }
  textureLoaded(VV) {
    var XV, PV;
    return null !== (XV = null === (PV = this.heldSlot(VV)) || void 0 === PV ? void 0 : PV.state.decoded) && void 0 !== XV ? XV : null
  }
  textureFailed(VV) {
    var XV;
    return !0 === (null === (XV = this.heldSlot(VV)) || void 0 === XV ? void 0 : XV.state.failed)
  }
  heldSlot(VV) {
    const XV = VV.gpu[KV.g.lite];
    return (null === XV || void 0 === XV ? void 0 : XV.epoch) === this.epoch ? XV : void 0
  }
  chosenSampler(VV, XV) {
    const {
      samplingMode: PV,
      wrapU: tV,
      wrapV: pV
    } = VV.sampler, fV = XV.state.hasMips, IV = function(VV, XV) {
      const {
        bilinear: PV,
        trilinear: tV
      } = KV.h;
      return !XV && VV !== PV || 11 !== VV && VV !== tV && VV !== PV ? 1 : 4
    }(PV, fV), SV = XV.sampler;
    if (SV && SV.samplingMode === PV && SV.hasMips === fV && SV.anisotropy === IV && SV.wrapU === tV && SV.wrapV === pV) return SV.sampler;
    const gV = this.samplerFor(PV, fV, IV, tV, pV);
    return XV.sampler = {
      samplingMode: PV,
      hasMips: fV,
      anisotropy: IV,
      wrapU: tV,
      wrapV: pV,
      sampler: gV
    }, gV
  }
  releaseTexture(VV) {
    var XV, PV;
    VV.view && (null === (PV = this.onDestroy) || void 0 === PV || PV.call(this, VV.view));
    null === (XV = VV.destroy) || void 0 === XV || XV.call(VV)
  }
  textureSlot(VV) {
    let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const PV = VV.gpu[KV.g.lite];
    if ((null === PV || void 0 === PV ? void 0 : PV.epoch) === this.epoch) return PV;
    const tV = function(VV) {
      let {
        source: XV,
        sampler: PV
      } = VV;
      return "canvas" === XV.kind ? null : `${XV.kind}|${cj(XV)}|${PV.noMipmap}|${PV.samplingMode}|${PV.invertY}`
    }(VV);
    let pV = null === tV ? void 0 : this.textures.get(tV);
    var fV;
    pV || (pV = {
      refs: 0,
      view: null,
      destroy: null,
      loading: !1,
      decoded: null,
      failed: !1,
      wanted: !1,
      hasMips: !1,
      images: null,
      dynamic: null,
      dynamicSource: null !== (fV = null === PV || void 0 === PV ? void 0 : PV.state.dynamicSource) && void 0 !== fV ? fV : null
    }, null !== tV && (this.textures.set(tV, pV), this.load(VV, pV), XV && !PV && this.firstBindDecodes++));
    pV.refs++;
    const IV = pV,
      {
        epoch: SV
      } = this,
      gV = {
        state: pV,
        bound: null,
        sampler: null,
        release: () => {
          SV === this.epoch && this.releaseSlot(IV, tV)
        },
        epoch: SV
      };
    return VV.gpu[KV.g.lite] = gV, gV
  }
  samplerFor(VV, XV, PV, tV, pV) {
    const fV = `${VV}|${XV}|${PV}|${tV}|${pV}`;
    let IV = this.samplers.get(fV);
    if (!IV) {
      const SV = {
        ...gj(VV, XV, PV),
        addressModeU: jj(tV),
        addressModeV: jj(pV)
      };
      IV = (0, Ag.b)(this.engine, SV), this.samplers.set(fV, IV)
    }
    return IV
  }
  upload(VV, XV) {
    const {
      source: PV,
      sampler: tV
    } = VV;
    XV.hasMips = !tV.noMipmap, "canvas" === PV.kind ? this.createDynamic(PV, XV) : "cube" === PV.kind ? this.uploadCube(XV, PV.luminance) : this.uploadImage(XV, !0 === tV.invertY, PV.url)
  }
  uploadImage(VV, XV, PV) {
    const [tV] = VV.images;
    VV.images = null;
    const {
      epoch: pV
    } = this, fV = (0, yg.c)(this.engine, tV, {
      mipMaps: VV.hasMips,
      invertY: XV,
      srgb: !1
    }).then((XV => {
      tV.close(), 0 !== VV.refs && pV === this.epoch ? (VV.view = XV.view, VV.destroy = XV.texture.destroy.bind(XV.texture)) : XV.texture.destroy()
    }));
    this.track(VV, PV, fV)
  }
  track(VV, XV, PV, tV) {
    const {
      epoch: pV
    } = this;
    VV.loading = !0, this.pending++, PV.catch((PV => {
      pV === this.epoch && (VV.failed = !0, console.warn(`Lite: could not load texture ${HV(XV)}`, PV))
    })).finally((() => {
      pV === this.epoch && (VV.loading = !1, this.pending--, null === tV || void 0 === tV || tV())
    }))
  }
  uploadCube(VV, XV) {
    const PV = VV.images;
    VV.images = null;
    const tV = Vj(this.engine, this.device, PV, (0, KV.t)(XV), VV.hasMips);
    VV.view = tV.createView({
      dimension: "cube"
    }), VV.destroy = () => {
      tV.destroy()
    }
  }
  createDynamic(VV, XV) {
    const {
      canvas: PV
    } = VV, tV = (0, xg.d)(this.engine, Math.max(1, PV.width), Math.max(1, PV.height), {
      mipMaps: XV.hasMips,
      srgb: !1
    });
    XV.dynamic = tV, XV.view = tV.view, XV.destroy = () => {
      tV.texture.destroy()
    }, this.pushDynamic(VV, XV)
  }
  pushDynamic(VV, XV) {
    const PV = XV.dynamicSource,
      tV = XV.dynamic,
      {
        canvas: pV
      } = VV;
    if (PV && tV && 0 !== pV.width && 0 !== pV.height) return pV.width !== tV.width || pV.height !== tV.height ? (this.releaseTexture(XV), XV.dynamic = null, XV.view = null, void this.createDynamic(VV, XV)) : void(0, xg.f)(this.engine, tV, pV, {
      invertY: PV.invertY,
      premultiplyAlpha: PV.premultiplied
    })
  }
}

function cj(VV) {
  return "cube" === VV.kind ? VV.rootUrl : "canvas" === VV.kind ? "canvas" : VV.url
}
const bj = new Uint8Array(4);
var kj = PV(41725);

function Lj(VV) {
  const XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  VV._colorAttachment.storeOp = VV._targetSignature._sampleCount > 1 ? XV : "store";
  const PV = VV._renderPassDescriptor.depthStencilAttachment;
  PV && (PV.depthStoreOp = XV, PV.stencilStoreOp && (PV.stencilStoreOp = XV))
}
var Tj = PV(40651),
  wj = PV(40191),
  nj = PV(40228),
  ej = PV(40276),
  sj = PV(42720);
const Yj = new Float64Array([1, 1, 1]),
  Uj = new Float64Array([0, 1, 0]),
  Cj = new Float64Array(4),
  lj = new Float32Array(16),
  Ej = new Float64Array(3),
  Oj = new Float64Array(4);

function Fj(VV, XV, PV) {
  VV.fov = XV.fov, VV.near = XV.near, VV.far = XV.far, VV.renderWidth = PV.renderWidth, VV.renderHeight = PV.renderHeight, (0, ej.v)(XV.holderRotation, 0, Cj, 0), (0, ej.d)(Yj, 0, Cj, 0, XV.holderPosition, 0, lj);
  const tV = XV.sVV;
  Ej[0] = tV[0], Ej[1] = tV[1], Ej[2] = tV[2] + 1;
  const pV = VV.viewMatrix;
  (0, ej.l)(tV, Ej, Uj, pV), (0, ej.h)(pV, 0, pV), (0, ej.p)(pV, lj, 0, pV), (0, ej.h)(pV, 0, pV);
  const fV = VV.worldMatrix;
  (0, ej.h)(pV, 0, fV), VV.eye[0] = fV[12], VV.eye[1] = fV[13], VV.eye[2] = fV[14], Oj[0] = VV.fov, Oj[1] = VV.renderWidth / VV.renderHeight, Oj[2] = VV.near, Oj[3] = VV.far, (0, ej.t)(Oj, VV.projectionMatrix), (0, ej.p)(pV, VV.projectionMatrix, 0, VV.viewProjectionMatrix), (0, sj.e)(VV.viewProjectionMatrix, VV.frustum)
}

function Kj(VV, XV) {
  let PV = VV.frustumPlanes;
  PV || (PV = VV.frustumPlanes = Array.from({
    length: 6
  }, (() => new Tj.d(0, 0, 0, 0))));
  for (let tV = 0; tV < 6; tV++) {
    const VV = PV[tV].normal;
    VV._x = XV[4 * tV], VV._y = XV[4 * tV + 1], VV._z = XV[4 * tV + 2], VV._isDirty = !0, PV[tV].d = XV[4 * tV + 3]
  }
}

function rj(VV, XV) {
  const PV = XV.clearColor;
  VV.clearColour[0] = PV.r, VV.clearColour[1] = PV.g, VV.clearColour[2] = PV.b, VV.clearColour[3] = PV.a;
  const tV = XV.ambientColor;
  VV.ambientColour[0] = tV.r, VV.ambientColour[1] = tV.g, VV.ambientColour[2] = tV.b, VV.animationRatio = XV.animationRatio, VV.frameId = XV.frameId, VV.version++
}

function Wj(VV, XV) {
  (0, nj.J)(XV, VV.skyLightColour, 0, VV.ambientLightColour, 0), VV.gpV.set(XV.gpV)
}

function dj(VV) {
  const XV = VV.model.view;
  return XV.animTick = (0, wj.e)(), XV.timeMs = performance.now(), rj(XV, VV.RT), VV.rb.sL && Wj(XV, VV), VV.model.update(XV.frameId), XV
}

function aj(VV) {
  const XV = VV.RT,
    {
      view: PV,
      eVV: tV
    } = VV.model;
  return Fj(PV, tV, XV.QL()), XV.onBeforeRenderObservable.notifyObservers(XV), Kj(XV, PV.frustum), XV.onBeforeCameraRenderObservable.notifyObservers(XV.activeCamera), dj(VV)
}
var ij = PV(40348),
  zj = PV(40696);

function uj(VV) {
  var XV, PV;
  const tV = (0, OV.eb)(VV);
  if (!tV || tV.diffuseTexture && (0, zj.g)(VV)) return null;
  const pV = null === (XV = (0, OV.u)(tV, lV.e.name)) || void 0 === XV ? void 0 : XV.state,
    fV = null === (PV = (0, OV.u)(tV, Zg.d.name)) || void 0 === PV ? void 0 : PV.state,
    IV = new Float32Array(16);
  return function(VV, XV, PV, tV, pV) {
    var fV, IV;
    const SV = sp;
    pV.set(VV.diffuseColor, SV.diffuse), pV[SV.diffuse + 3] = VV.alpha, pV.set(VV.ambientColor, SV.ambientAndCutoff), pV[SV.ambientAndCutoff + 3] = VV.alphaCutOff, pV.set(VV.emissiveColor, SV.emissiveAndLevel), pV[SV.emissiveAndLevel + 3] = null !== (fV = null === (IV = VV.diffuseTexture) || void 0 === IV ? void 0 : IV.level) && void 0 !== fV ? fV : 1, pV[SV.anim + 3] = tV ? 1 : 0, null !== XV && void 0 !== XV && XV.animDataPerTex ? (pV[SV.anim + 1] = wj.c, pV[SV.anim + 2] = XV.animDataPerTex.length / 3 - 1) : PV && (pV[SV.anim + 1] = PV.numAnimStates, pV[SV.anim + 2] = PV.ticksPerAnimState)
  }(tV, pV, fV, (0, zj.m)(VV), IV), {
    model: tV,
    atlas: pV,
    texture: pV ? "atlas" : tV.diffuseTexture ? "single" : "none",
    animated: pV ? !!pV.animDataPerTex : !!fV,
    liquid: (0, zj.j)(VV),
    customRenderMat: (0, zj.g)(VV),
    uniformData: IV
  }
}
var vj = PV(4515);
class Dj {
  constructor(VV) {
    this.units = VV, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var VV;
    this.buffer.destroy(), null === (VV = this.twin) || void 0 === VV || VV.destroy()
  }
}
class Bj {
  constructor(VV, XV) {
    this.arena = VV, this.Lw = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Lw = new tj(XV);
    const PV = new Dj(XV);
    PV.buffer = this.createBuffer(PV, !1), this.backings.push(PV), this.refresh()
  }
  get yc() {
    return this.Lw.yc
  }
  get canGrow() {
    return this.growable && !this.dropped
  }
  get live() {
    return !this.dropped
  }
  get hasTwin() {
    return null !== this.backings[this.backings.length - 1].twin
  }
  get allocatedBytes() {
    let VV = 0;
    for (const XV of this.backings) VV += XV.units * (this.arena.unitBytes + (XV.twin ? this.arena.twinUnitBytes : 0));
    return VV
  }
  holds(VV) {
    return VV.start + VV.length <= this.usable
  }
  lost(VV) {
    return this.dropped || VV.start + VV.length > this.yc
  }
  write(VV, XV) {
    const {
      device: PV,
      unitBytes: tV
    } = this.arena;
    for (const pV of this.backings) {
      const fV = (pV.units - VV.start) * tV;
      fV > 0 && PV.queue.writeBuffer(pV.buffer, VV.start * tV, XV, 0, Math.min(XV.byteLength, fV))
    }
  }
  writeLight(VV, XV) {
    const {
      device: PV,
      twinUnitBytes: tV,
      verticesPerUnit: pV
    } = this.arena, {
      light: fV,
      count: IV
    } = this.arena.twinLight(XV, Math.min(XV.length, VV.length * pV));
    for (const SV of this.backings) {
      SV.twin || (SV.twin = this.createBuffer(SV, !0));
      const XV = (SV.units - VV.start) * pV;
      XV > 0 && PV.queue.writeBuffer(SV.twin, VV.start * tV, fV, 0, Math.min(IV, XV))
    }
  }
  grow(VV) {
    this.arena.assertNotDrawing();
    const {
      device: XV,
      unitBytes: PV,
      label: tV
    } = this.arena, pV = this.backings[this.backings.length - 1], fV = new Dj(VV), IV = XV.createCommandEncoder({
      label: `${tV}-grow`
    });
    fV.buffer = this.createBuffer(fV, !1), IV.copyBufferToBuffer(pV.buffer, 0, fV.buffer, 0, pV.units * PV), pV.twin && (fV.twin = this.createBuffer(fV, !0), IV.copyBufferToBuffer(pV.twin, 0, fV.twin, 0, pV.units * this.arena.twinUnitBytes)), XV.queue.submit([IV.finish()]), this.backings.push(fV), this.Lw.grow(VV)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const VV of this.backings) VV.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(VV, XV) {
    const {
      device: PV,
      unitBytes: tV,
      twinUnitBytes: pV,
      usage: fV,
      label: IV
    } = this.arena;
    PV.pushErrorScope("out-of-memory");
    const SV = PV.createBuffer({
      label: XV ? `${IV}-light` : IV,
      size: VV.units * (XV ? pV : tV),
      usage: (XV ? this.arena.twinUsage : fV) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, PV.popErrorScope().then((PV => {
      this.arena.awaitingVerdict--, this.settle(VV, XV, !PV, !0)
    }), (PV => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${IV} buffer, taken as failed: ${String(PV)}`), this.settle(VV, XV, !1, !1)
    })), SV
  }
  settle(VV, XV, PV, tV) {
    const pV = this.backings.indexOf(VV);
    if (!(this.dropped || pV < 0)) {
      if (!PV) {
        if (tV && this.arena.ranOutOfMemory(VV.units, VV.units * (XV ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === pV) return void this.drop();
        for (const VV of this.backings.splice(pV)) VV.destroy();
        return this.Lw.truncate(this.backings[pV - 1].units), this.growable = !1, void this.promote()
      }
      XV ? VV.twinReady = !0 : (VV.bufferReady = !0, this.arena.allocatedBuffer(VV.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: VV
    } = this;
    let XV = 0;
    for (; XV + 1 < VV.length && VV[XV].ready && VV[XV + 1].ready;) XV++;
    for (const PV of VV.splice(0, XV)) PV.destroy();
    this.refresh()
  }
  refresh() {
    const VV = this.backings[0];
    this.buffer = VV.buffer, this.twin = VV.twinReady ? VV.twin : null, this.usable = !this.dropped && VV.bufferReady ? VV.units : 0
  }
}
class Qj {
  constructor(VV, XV, PV, tV) {
    let {
      verticesPerUnit: pV = 1,
      twinUsage: fV = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = VV, this.unitBytes = XV, this.usage = PV, this.label = tV, this.pages = [], this.Cc = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, aX.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), XV % 4 !== 0) throw new Error(`${tV}: ${XV}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = pV, this.twinUsage = fV, this.twinValueBytes = pV > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * pV
  }
  twinLight(VV, XV) {
    if (4 === this.twinValueBytes) return this.widened.length < XV && (this.widened = new Float32Array(Math.max(XV, 2 * this.widened.length))), this.widened.set(VV.subarray(0, XV)), {
      light: this.widened,
      count: XV
    };
    const PV = XV % this.verticesPerUnit;
    if (0 === PV) return {
      light: VV,
      count: XV
    };
    const tV = XV - PV + this.verticesPerUnit;
    return this.padded.length < tV && (this.padded = new Uint16Array(Math.max(tV, 2 * this.padded.length))), this.padded.set(VV.subarray(0, XV)), this.padded.fill(0, XV, tV), {
      light: this.padded,
      count: tV
    }
  }
  allocate(VV) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), VV > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const pV of this.pages) {
      const XV = pV.Lw.allocate(VV);
      if (XV >= 0) return {
        page: pV,
        start: XV,
        length: VV
      }
    }
    const XV = this.pages[this.pages.length - 1];
    if (null !== XV && void 0 !== XV && XV.canGrow) {
      const PV = Math.min(this.ceiling, Math.max(2 * XV.yc, XV.yc + VV));
      if (PV - XV.yc >= VV) return XV.grow(PV), {
        page: XV,
        start: XV.Lw.allocate(VV),
        length: VV
      }
    }
    XV && XV !== this.pages[0] && 0 === XV.Lw.used && XV.drop();
    const PV = Math.floor(1048576 / this.unitBytes),
      tV = new Bj(this, Math.max(VV, Math.min(this.ceiling, PV)));
    return this.pages.push(tV), {
      page: tV,
      start: tV.Lw.allocate(VV),
      length: VV
    }
  }
  free(VV) {
    this.assertNotDrawing();
    const {
      page: XV
    } = VV;
    XV.Lw.free(VV.start, VV.length), 0 === XV.Lw.used && XV !== this.pages[0] && XV !== this.pages[this.pages.length - 1] && XV.drop()
  }
  retire() {
    for (const VV of this.pages) VV.retire()
  }
  remove(VV) {
    const XV = this.pages.indexOf(VV);
    XV >= 0 && this.pages.splice(XV, 1)
  }
  ranOutOfMemory(VV, XV) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${XV}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, VV), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, VV) / 2));
    const PV = performance.now();
    PV >= this.shortageUntil && (this.forgetFailedAt = PV + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = PV + 1e3)
  }
  allocatedBuffer(VV) {
    VV >= this.failed && (this.failed = 1 / 0);
    const XV = Math.min(2 * VV, Math.floor((VV + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, XV))
  }
  stats() {
    let VV = 0,
      XV = 0,
      PV = 0,
      tV = 0;
    for (const pV of this.pages) VV += pV.yc, XV += pV.Lw.used, PV += pV.hasTwin ? pV.yc * this.twinUnitBytes : 0, tV += pV.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: VV * this.unitBytes,
      usedBytes: XV * this.unitBytes,
      twinBytes: PV,
      allocatedBytes: tV
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: VV,
      maxStorageBufferBindingSize: XV
    } = this.device.limits;
    let PV = Math.floor(Math.min(67108864, VV) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (PV = Math.min(PV, Math.floor(XV / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (PV = Math.min(PV, Math.floor(XV / this.twinUnitBytes))), PV
  }
}
const oj = 16383;

function hj(VV, XV, PV, tV, pV) {
  let fV = 0;
  for (let IV = PV; IV < tV; IV += oj) VV.drawIndexed(6 * Math.min(oj, tV - IV), 1, 0, XV + 4 * IV, pV), fV++;
  return fV
}
class qj {
  constructor(VV, XV) {
    this.recordsGroup = XV, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const PV = FP.d.strideWithoutAtlas;
    this.vertexArena = new Qj(VV, PV, GPUBufferUsage.VERTEX, `terrain-vertices-${PV}`), this.quadArena = new Qj(VV, ij.d, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const tV = (0, KP.g)(new Uint16Array(98298), oj);
    this.quadPattern = VV.createBuffer({
      label: "terrain-quad-pattern",
      size: tV.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), VV.queue.writeBuffer(this.quadPattern, 0, tV)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  set(VV, XV) {
    const PV = XV.packedVertices,
      tV = PV ? this.quadArena.allocate(VV.faceCount) : this.vertexArena.allocate(VV.vertexCount);
    if (!tV) return !1;
    VV.vertices = tV;
    const pV = PV ? new Uint8Array(PV.buffer, PV.byteOffset, PV.byteLength) : new Uint8Array(XV.vertices);
    return tV.page.write(tV, pV), !0
  }
  setLight(VV, XV) {
    const {
      vertices: PV
    } = VV;
    PV && 0 !== XV.length && PV.page.live && (XV.length < VV.vertexCount ? PV.page.arena.warnOnce("shortLight", `a part's ${XV.length} light values are fewer than its ${VV.vertexCount} vertices, so its light is left as it was`) : (PV.page.writeLight(PV, XV), VV.lit = !0))
  }
  lightFullSky(VV, XV) {
    this.fullSky.length < XV && (this.fullSky = new Uint16Array(Math.max(XV, 4096)).fill(vj.k));
    for (const PV of VV) {
      const VV = PV.vertices;
      VV.page.live && (VV.page.writeLight(VV, this.fullSky), PV.lit = !0)
    }
  }
  backed(VV) {
    const {
      vertices: XV
    } = VV;
    return !!XV && XV.page.holds(XV)
  }
  lost(VV) {
    const {
      vertices: XV
    } = VV;
    return !!XV && XV.page.lost(XV)
  }
  release(VV) {
    VV.vertices && VV.vertices.page.arena.free(VV.vertices), VV.vertices = null, VV.lit = !1
  }
  setDrawing(VV) {
    this.forgetBound()
  }
  draw(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XV.faceCount;
    const fV = XV.vertices,
      IV = fV.page,
      SV = PV ? IV.twin : null;
    if (!IV.holds(fV) || PV && !SV) return 0;
    const {
      verticesPerUnit: gV
    } = IV.arena;
    let jV = fV.start * gV;
    this.boundPattern || (VV.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const ZV = tV + pV;
    if (gV > 1) return IV.buffer === this.boundRecords && SV === this.boundRecordsLight || (VV.setBindGroup(1, this.recordsGroup(IV.buffer, SV)), this.boundRecords = IV.buffer, this.boundRecordsLight = SV), hj(VV, jV, tV, ZV, XV.slot);
    IV.buffer !== this.boundVertices && (VV.setVertexBuffer(0, IV.buffer), this.boundVertices = IV.buffer), SV && SV !== this.boundLight && (VV.setVertexBuffer(1, SV), this.boundLight = SV);
    const cV = XV.faceCount;
    return ZV <= cV ? hj(VV, jV, tV, ZV, XV.slot) : hj(VV, jV, tV, cV, XV.slot) + hj(VV, jV, Math.max(tV, cV) - cV, ZV - cV, XV.slot)
  }
  get buffersAwaitingVerdict() {
    let VV = 0;
    for (const XV of this.arenas()) VV += XV.awaitingVerdict;
    return VV
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Gj {
  constructor(VV, XV, PV, tV) {
    this.device = VV, this.splitBefore = XV, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = VV.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const pV = VV.createShaderModule({
      label: "scene-depth-copy",
      code: (fV = PV._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${fV?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var fV;
    VV.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: pV,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: pV,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((VV => {
      this.pipeline = VV, this.building = !1
    }), (VV => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", VV)
    })), PV._executeWithTransmission = () => this.execute(PV, tV)
  }
  get compiling() {
    return this.building
  }
  setWanted(VV) {
    this.wanted = VV
  }
  setPlanes(VV, XV) {
    VV === this.near && XV === this.far || (this.near = VV, this.far = XV, this.unproject[0] = VV / (XV - VV), this.unproject[1] = XV * VV / (XV - VV), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var VV, XV;
    return null !== (VV = null === (XV = this.copy) || void 0 === XV ? void 0 : XV.view) && void 0 !== VV ? VV : null
  }
  execute(VV, XV) {
    var PV;
    null === (PV = this.retired) || void 0 === PV || PV.destroy(), this.retired = null;
    const tV = CX(XV),
      pV = VV._transparentBindings,
      fV = this.wanted && this.pipeline ? this.splitIndex(pV) : -1,
      IV = VV._colorAttachment,
      SV = IV.resolveTarget;
    fV >= 0 && (IV.resolveTarget = void 0, Lj(VV, !0));
    let gV = tV.beginRenderPass(VV._renderPassDescriptor);
    gV.setBindGroup(0, VV._sceneBG);
    let jV = this.drawList(gV, XV, VV._opaqueBindings, 0, VV._opaqueBindings.length);
    if (jV += this.drawList(gV, XV, VV._directBindings, 0, VV._directBindings.length), jV += this.drawList(gV, XV, pV, 0, fV >= 0 ? fV : pV.length), gV.end(), fV < 0) return jV;
    Lj(VV);
    const ZV = VV._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: cV,
        stencilLoadOp: bV
      } = ZV,
      kV = IV.loadOp;
    IV.resolveTarget = SV;
    try {
      this.copyDepth(tV, VV), IV.loadOp = "load", ZV.depthLoadOp = "load", bV && (ZV.stencilLoadOp = "load"), gV = tV.beginRenderPass(VV._renderPassDescriptor), gV.setBindGroup(0, VV._sceneBG), jV += this.drawList(gV, XV, pV, fV, pV.length), gV.end()
    } finally {
      IV.loadOp = kV, ZV.depthLoadOp = cV, ZV.stencilLoadOp = bV
    }
    return jV
  }
  splitIndex(VV) {
    for (let XV = 0; XV < VV.length; XV++)
      if (VV[XV].renderable === this.splitBefore) return XV;
    return -1
  }
  drawList(VV, XV, PV, tV, pV) {
    let fV = null,
      IV = 0;
    for (let SV = tV; SV < pV; SV++) {
      const tV = PV[SV],
        pV = tV.renderable.mesh;
      pV && !1 === pV.visible || (tV.pipeline !== fV && (VV.setPipeline(tV.pipeline), fV = tV.pipeline), IV += tV.draw(VV, XV))
    }
    return IV
  }
  copyDepth(VV, XV) {
    var PV, tV;
    const pV = (null !== (PV = XV._config.depth) && void 0 !== PV ? PV : XV._config.rt)._depthTexture,
      fV = (null === (tV = this.copy) || void 0 === tV ? void 0 : tV.source) === pV ? this.copy : this.remakeCopy(pV),
      IV = VV.beginRenderPass(fV.pass);
    IV.setPipeline(this.pipeline), IV.setBindGroup(0, fV.bindGroup), IV.draw(3), IV.end()
  }
  remakeCopy(VV) {
    var XV, PV;
    this.retired = null !== (XV = null === (PV = this.copy) || void 0 === PV ? void 0 : PV.texture) && void 0 !== XV ? XV : null;
    const tV = this.device.createTexture({
        label: "scene-depth",
        size: [VV.width, VV.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      pV = tV.createView(),
      fV = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: VV.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      IV = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: pV,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: VV,
      texture: tV,
      view: pV,
      bindGroup: fV,
      pass: IV
    }, this.copy
  }
}
const Jj = "rgba8unorm";

function Nj(VV) {
  return VV ? 15 : 1
}
class Rj {
  constructor(VV, XV, PV, tV) {
    this.device = VV, this.terrain = tV, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = XV._targetSignature._sampleCount > 1, this.cameraBuffer = VV.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = VV.createBindGroupLayout({
      label: "sun-shadow-mask",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }]
    });
    const pV = VV.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = VV.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: pV,
      entries: []
    });
    const fV = VV.createShaderModule({
      label: "sun-shadow-mask",
      code: (IV = this.edge, `${(0,zX.I)()}${ht({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${IV?Ft:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${Nj(IV)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${IV?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var IV;
    VV.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: VV.createPipelineLayout({
        bindGroupLayouts: [this.layout, pV, pV, dS(VV, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: fV,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: fV,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((VV => {
      this.pipeline = VV, this.building = !1
    }), (VV => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", VV)
    }));
    const SV = XV._executeWithTransmission;
    XV._executeWithTransmission = VV => this.execute(XV, PV, (() => SV ? SV(VV) : function(VV, XV) {
      const PV = CX(XV).beginRenderPass(VV._renderPassDescriptor);
      PV.setBindGroup(0, VV._sceneBG);
      let tV = Mj(PV, XV, VV._opaqueBindings);
      return tV += Mj(PV, XV, VV._directBindings), tV += Mj(PV, XV, VV._transparentBindings), PV.end(), tV
    }(XV, PV)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var VV, XV;
    return null !== (VV = null === (XV = this.targets) || void 0 === XV ? void 0 : XV.maskView) && void 0 !== VV ? VV : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(VV) {
    ! function(VV, XV) {
      const PV = VV.worldMatrix,
        tV = VV.projectionMatrix,
        pV = 1 / tV[0],
        fV = 1 / tV[5],
        IV = VV.far * VV.near / (VV.far - VV.near);
      XV[0] = VV.eye[0], XV[1] = VV.eye[1], XV[2] = VV.eye[2], XV[3] = 2 ** -23 / IV, XV[4] = PV[0] * pV, XV[5] = PV[1] * pV, XV[6] = PV[2] * pV, XV[7] = IV, XV[8] = PV[4] * fV, XV[9] = PV[5] * fV, XV[10] = PV[6] * fV, XV[11] = VV.near / (VV.far - VV.near), XV[12] = PV[8], XV[13] = PV[9], XV[14] = PV[10], XV[15] = 0
    }(VV, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(VV, XV, PV) {
    if (this.retire(), !this.terrain.readsMask) return PV();
    const tV = this.targetsFor(VV),
      pV = CX(XV),
      fV = VV._renderPassDescriptor.depthStencilAttachment;
    this.edge || (tV.prepass.depthStencilAttachment.view = fV.view);
    const IV = this.terrain.drawPrepass(pV, tV.prepass, VV._sceneBG);
    if (0 === IV) return PV();
    if (this.trace(pV, tV), this.edge) return IV + 1 + PV();
    const {
      depthLoadOp: SV,
      stencilLoadOp: gV
    } = fV;
    fV.depthLoadOp = "load", gV && (fV.stencilLoadOp = "load");
    try {
      return IV + 1 + PV()
    } finally {
      fV.depthLoadOp = SV, fV.stencilLoadOp = gV
    }
  }
  trace(VV, XV) {
    const PV = this.terrain.sunShadowGroup(),
      tV = VV.beginRenderPass(XV.trace);
    this.pipeline && PV && (tV.setPipeline(this.pipeline), tV.setBindGroup(0, XV.bindGroup), tV.setBindGroup(1, this.empty), tV.setBindGroup(2, this.empty), tV.setBindGroup(3, PV), tV.draw(3)), tV.end()
  }
  retire() {
    const VV = this.retired;
    var XV;
    VV && (VV.mask.destroy(), VV.normals.destroy(), null === (XV = VV.depth) || void 0 === XV || XV.destroy(), this.retired = null)
  }
  targetsFor(VV) {
    var XV, PV;
    const tV = (null !== (XV = VV._config.depth) && void 0 !== XV ? XV : VV._config.rt)._depthTexture;
    return (null === (PV = this.targets) || void 0 === PV ? void 0 : PV.source) === tV ? this.targets : this.remake(VV, tV)
  }
  remake(VV, XV) {
    var PV;
    this.retired = this.targets;
    const tV = [XV.width, XV.height],
      pV = this.device.createTexture({
        label: "sun-shadow-mask",
        size: tV,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      fV = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: tV,
        format: Jj,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      IV = null !== (PV = VV._targetSignature._depthStencilFormat) && void 0 !== PV ? PV : XV.format,
      SV = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: tV,
        format: IV,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      gV = VV._renderPassDescriptor.depthStencilAttachment,
      jV = IV.includes("stencil"),
      ZV = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: fV.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: SV ? SV.createView() : gV.view,
          depthClearValue: gV.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...jV ? {
            stencilClearValue: gV.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      cV = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== SV && void 0 !== SV ? SV : XV).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: fV.createView()
        }]
      }),
      bV = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: pV.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [Nj(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: XV,
      mask: pV,
      maskView: pV.createView(),
      normals: fV,
      depth: SV,
      bindGroup: cV,
      prepass: ZV,
      trace: bV
    }, this.targets
  }
}

function Mj(VV, XV, PV) {
  let tV = null,
    pV = 0;
  for (const fV of PV) {
    const PV = fV.renderable.mesh;
    PV && !1 === PV.visible || (fV.pipeline !== tV && (VV.setPipeline(fV.pipeline), tV = fV.pipeline), pV += fV.draw(VV, XV))
  }
  return pV
}
const Aj = 6e4,
  yj = {
    status: "ok"
  },
  xj = {
    status: "skipped"
  };
async function Hj(VV, XV) {
  const {
    isCancelled: PV
  } = VV;
  if (PV()) return {
    status: "iV"
  };
  const {
    target: tV
  } = XV;
  if (!tV) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const pV = [],
    fV = Promise.all(Array.from(new Set(VV.materials), (async PV => {
      pV.push(await async function(VV, XV, PV, tV) {
        const pV = {
          lighting: VV.lighting,
          dirLightCount: Math.min(VV.dirLightCount, 4),
          sL: VV.runtime
        };
        try {
          const fV = XV.material(tV);
          return fV && wp(XV.programKey(fV, !1, pV)) ? (await fV.ready, VV.isCancelled() ? yj : fV.bindGroupLayout ? await async function(VV, XV, PV, tV) {
            const {
              device: pV
            } = VV;
            let fV, IV;
            pV.pushErrorScope("validation");
            try {
              fV = VV.pipelineBuild(XV, PV, tV)
            } finally {
              IV = pV.popErrorScope().catch((() => null))
            }
            const [SV, gV] = await Promise.all([IV, fV.built.then((() => null), (VV => null !== VV && void 0 !== VV ? VV : new Error("pipeline failed")))]);
            if (!SV && !gV) return yj;
            const jV = await mj(fV.module),
              ZV = jV.length > 0 ? jV.map((VV => `${fV.name} ${VV.lineNum}:${VV.linePos}: ${VV.message}`)).join("\n") : `${fV.name}: ${VZ(null!==gV&&void 0!==gV?gV:SV)}`;
            return {
              status: "failed",
              material: XV.model.name,
              message: ZV
            }
          }(XV, fV, XV.programKey(fV, "none" !== fV.texture, pV), PV): (console.warn(`Shader pack: skipped the compile check for "${tV.name}", whose textures failed to load`), xj)) : yj
        } catch (fV) {
          return {
            status: "failed",
            material: tV.name,
            message: VZ(fV)
          }
        }
      }(VV, XV, tV, PV))
    }))),
    IV = function(VV, XV) {
      let PV, tV, pV = !1;
      const fV = new Promise((fV => {
        var IV;
        PV = setTimeout((() => {
          fV("timeout")
        }), null !== (IV = XV.timeoutMs) && void 0 !== IV ? IV : Aj), tV = setInterval((() => {
          XV.isCancelled() && fV("iV")
        }), 50), VV.lost.then((() => {
          pV = !0, fV("lost")
        }))
      }));
      return {
        signal: fV,
        lost: () => pV,
        dispose: () => {
          clearTimeout(PV), clearInterval(tV)
        }
      }
    }(XV.device, VV);
  let SV;
  try {
    SV = await Promise.race([fV.then((() => "done")), IV.signal])
  } finally {
    IV.dispose()
  }
  if ("iV" === SV || PV()) return {
    status: "iV"
  };
  const gV = pV.find((VV => "failed" === VV.status));
  return gV && "lost" !== SV && !IV.lost() && await new Promise((VV => {
    setTimeout(VV, 0)
  })), "lost" === SV || IV.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : gV ? {
    status: "failed",
    failure: {
      material: gV.material,
      message: gV.message
    }
  } : "timeout" === SV ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(jV=VV.timeoutMs)&&void 0!==jV?jV:Aj)/1e3} s`), {
    status: "skipped"
  }) : pV.some((VV => "skipped" === VV.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var jV
}
async function mj(VV) {
  if (!VV) return [];
  try {
    return (await VV.getCompilationInfo()).messages.filter((VV => "error" === VV.type))
  } catch {
    return []
  }
}

function VZ(VV) {
  var XV;
  return null !== (XV = null === VV || void 0 === VV ? void 0 : VV.message) && void 0 !== XV ? XV : String(VV)
}

function XZ(VV, XV, PV, tV, pV) {
  wp(XV) ? mj(tV).then((XV => {
    const [tV] = XV;
    ZX(VV, "terrain", PV, pV, tV ? `${tV.lineNum}:${tV.linePos} error: ${tV.message}` : null)
  })) : ZX(VV, "terrain", PV, pV)
}
var PZ = PV(40354),
  tZ = PV(40366),
  pZ = PV(40372),
  fZ = PV(4502);

function IZ(VV, XV, PV, tV, pV) {
  const fV = Math.hypot(PV[0], PV[1], PV[2]);
  if (!(fV > 0)) return;
  const IV = [PV[0] / fV, PV[1] / fV, PV[2] / fV],
    SV = [Math.floor(XV[0]), Math.floor(XV[1]), Math.floor(XV[2])],
    gV = [0, 0, 0],
    jV = [1 / 0, 1 / 0, 1 / 0],
    ZV = [1 / 0, 1 / 0, 1 / 0];
  for (let kV = 0; kV < 3; kV++) IV[kV] > 0 ? (gV[kV] = 1, jV[kV] = (SV[kV] + 1 - XV[kV]) / IV[kV], ZV[kV] = 1 / IV[kV]) : IV[kV] < 0 && (gV[kV] = -1, jV[kV] = (SV[kV] - XV[kV]) / IV[kV], ZV[kV] = -1 / IV[kV]);
  const {
    wc: cV
  } = VV;
  let bV = VV.A_(SV[0], SV[1], SV[2]);
  for (;;) {
    const XV = jV[0] < jV[1] ? jV[0] < jV[2] ? 0 : 2 : jV[1] < jV[2] ? 1 : 2;
    if (jV[XV] > tV) return;
    const PV = gV[XV] > 0 ? SV[XV] + 1 : SV[XV];
    SV[XV] += gV[XV], jV[XV] += ZV[XV];
    const fV = VV.A_(SV[0], SV[1], SV[2]),
      IV = fV !== bV && !(VV.opaque[bV] && VV.opaque[fV]);
    if (IV) {
      const tV = [SV[0], SV[1], SV[2]];
      tV[XV] = PV;
      const fV = Math.floor(tV[0] / cV),
        IV = Math.floor(tV[1] / cV),
        gV = Math.floor(tV[2] / cV);
      !VV.isDrawn(fV, IV, gV) && VV.hasParts(fV, IV, gV) && pV.add(`${fV},${IV},${gV}`)
    }
    if (IV && VV.occluders[fV]) return;
    bV = fV
  }
}

function SZ(VV, XV) {
  return VV.group - XV.group || VV.nearest - XV.nearest
}
class gZ {
  constructor(VV, XV) {
    this.device = VV, this.AY = XV, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var VV;
    const XV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.next++;
    if (8 * XV >= this.data.length) {
      const VV = new Float32Array(2 * this.data.length);
      VV.set(this.data), this.data = VV, this.words = new Uint32Array(VV.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.AY()
    }
    return XV
  }
  release(VV) {
    this.free.push(VV)
  }
  set(VV, XV, PV, tV, pV) {
    const fV = 8 * VV + Fp;
    this.data[fV] = XV, this.data[fV + 1] = PV, this.data[fV + 2] = tV, this.setVisibility(VV, pV)
  }
  setVisibility(VV, XV) {
    this.data[8 * VV + Kp] = XV, this.markDirty(VV, VV)
  }
  setFaces(VV, XV, PV) {
    const tV = 8 * VV;
    this.words[tV + rp] = XV, this.words[tV + Wp] = PV, this.markDirty(VV, VV)
  }
  markDirty(VV, XV) {
    this.dirtyMin = Math.min(this.dirtyMin, VV), this.dirtyMax = Math.max(this.dirtyMax, XV)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const jZ = Op,
  ZZ = !0;
const cZ = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: jZ.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  bZ = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class kZ {
  constructor(VV) {
    this.device = VV, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(ep), this.dirLightUniforms = this.frameUniforms.subarray(np.dirLights, np.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, aX.c)(), this.faceGroups = !0, this.visibilityGraph = ZZ, this.visCull = ZZ, this.visCheck = !1, this.visCullMinDistance = pZ.d, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new nZ, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.sL = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new qj(VV, ((VV, XV) => this.recordsGroup(VV, XV))), this.slots = new gZ(VV, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = lX(VV), this.frameLayout = VV.createBindGroupLayout({
      label: "terrain-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 3,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }]
    }), this.frameBuffer = VV.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = VV.createSampler({
      label: "terrain",
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    }), this.opaqueRenderable = {
      order: 100,
      isTransparent: !1,
      _direct: !0,
      bind: (VV, XV) => this.createBinding(this.opaqueRenderable, XV, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (VV, XV) => this.createBinding(this.transparentRenderable, XV, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(VV, XV) {
    this.sceneDepth = new Gj(this.device, this.transparentRenderable, VV, XV)
  }
  createFrameBindGroup() {
    let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return this.device.createBindGroup({
      label: "terrain-frame",
      layout: this.frameLayout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.slots.buffer
        }
      }, {
        binding: 2,
        resource: {
          buffer: null !== VV && void 0 !== VV ? VV : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== XV && void 0 !== XV ? XV : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(VV, XV) {
    const PV = null !== XV && void 0 !== XV ? XV : VV;
    let tV = this.recordsGroups.get(PV);
    return tV || (tV = this.createFrameBindGroup(VV, XV), this.recordsGroups.set(PV, tV)), tV
  }
  setChunkMesh(VV, XV, PV) {
    var tV;
    let pV = this.chunks.get(VV);
    pV ? this.geometry.release(pV) : (pV = {
      mesh: VV,
      slot: this.slots.allocate(),
      origin: [PV[0], PV[1], PV[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      lostRetryAt: 0,
      visibility: VV.visibility,
      distance: 0,
      faceGroups: null,
      planePX: 0,
      planeNX: 0,
      planePY: 0,
      planeNY: 0,
      planePZ: 0,
      planeNZ: 0,
      faceMask: -1,
      faceEpoch: -1,
      rangeCount: 1,
      first0: 0,
      count0: 0,
      first1: 0,
      count1: 0,
      ci: NaN,
      cj: NaN,
      ck: NaN,
      key: NaN
    }, this.chunks.set(VV, pV), this.writeSlot(pV)), pV.material = VV.material ? this.materialFor(VV.material) : null, pV.packed = !!XV.packedVertices, pV.vertexCount = (0, ij.f)(XV), pV.faceCount = pV.vertexCount / 4;
    const fV = null !== (tV = XV.faceGroups) && void 0 !== tV ? tV : null;
    if (pV.faceGroups = fV, fV) {
      const VV = PZ.k;
      pV.planePX = fV[VV], pV.planeNX = fV[VV + 1], pV.planePY = fV[VV + 2], pV.planeNY = fV[VV + 3], pV.planePZ = fV[VV + 4], pV.planeNZ = fV[VV + 5]
    }
    this.drawWhole(pV), 0 !== pV.faceCount && (this.geometry.set(pV, XV) ? (pV.packed && this.slots.setFaces(pV.slot, pV.vertices.start + pV.faceCount, pV.faceCount), XV.CL && this.setChunkMeshLight(VV, XV.CL)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${pV.vertexCount} vertices is more than a buffer may hold, and is left out.`))
  }
  setChunkMeshLight(VV, XV) {
    const PV = this.chunks.get(VV);
    PV && this.geometry.setLight(PV, XV)
  }
  drawStats() {
    let VV = this.transparent.length;
    for (const XV of this.opaqueBatches) VV += XV.meshes.length;
    return {
      drawn: VV,
      loaded: this.chunks.size,
      triangles: this.submittedTriangles,
      visCulled: this.visCulledParts,
      visCulledTriangles: this.visCulledTriangles,
      visViolations: this.visViolations,
      visSweeps: this.visSweeps,
      visPassable: this.visPassable.size
    }
  }
  get pipelinesCompiling() {
    return this.compiling
  }
  get buffersAwaitingVerdict() {
    return this.geometry.buffersAwaitingVerdict
  }
  removeChunkMesh(VV) {
    const XV = this.chunks.get(VV);
    XV && (this.geometry.release(XV), this.slots.release(XV.slot), this.chunks.delete(VV))
  }
  remeshLost(VV, XV) {
    this.geometry.release(XV), XV.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** XV.lostRemeshes++);
    const PV = VV.uc,
      [tV, pV, fV] = PV.tfV(XV.origin[0], XV.origin[1], XV.origin[2]),
      IV = PV.ET.OT(tV, pV, fV);
    IV && (IV.CT = !0, IV.KT = !0, PV.lT(IV, !1))
  }
  chooseFaceRanges(VV, XV, PV) {
    const tV = this.faceRanges;
    VV.faceMask = PV, VV.rangeCount = (0, tZ.o)(XV, PV, tV), VV.first0 = tV[0], VV.count0 = tV[1], VV.first1 = tV[2], VV.count1 = tV[3]
  }
  drawWhole(VV) {
    VV.faceMask = -1, VV.faceEpoch = -1, VV.rangeCount = 1, VV.first0 = 0, VV.count0 = VV.faceCount
  }
  writeSlot(VV) {
    const [XV, PV, tV] = this.originOffset;
    this.slots.set(VV.slot, VV.origin[0] - XV, VV.origin[1] - PV, VV.origin[2] - tV, VV.visibility)
  }
  materialFor(VV) {
    const XV = this.materials.get(VV);
    if (XV) return XV;
    const PV = uj(VV);
    if (!PV) return this.warnOnce(`material:${VV.name}`, `Lite terrain cannot draw material "${VV.name}"; its chunks are skipped.`), null;
    const {
      model: tV,
      atlas: pV,
      texture: fV,
      animated: IV,
      uniformData: SV
    } = PV, gV = {
      id: this.materials.size,
      model: tV,
      texture: fV,
      animated: IV,
      uniformData: SV,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${VV.name}`,
        size: SV.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: PV.liquid,
      customRenderMat: PV.customRenderMat,
      atlasCount: 0,
      GVV: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(VV, gV), this.device.queue.writeBuffer(gV.uniformBuffer, 0, SV), gV.ready = this.createMaterialBindGroup(gV, pV).catch((XV => {
      console.error(`Lite terrain failed to load the textures of material "${VV.name}"`, XV)
    })), gV
  }
  materialLayout(VV) {
    const XV = function(VV) {
        const XV = ["uniforms"];
        if ("atlas" === VV.texture) {
          VV.animated && XV.push("animData"), XV.push("sampler");
          for (let PV = 0; PV < VV.atlasCount; PV++) XV.push("textureArray")
        } else "single" === VV.texture && XV.push("sampler", "texture");
        return XV
      }(VV),
      PV = XV.join(",");
    let tV = this.materialLayouts.get(PV);
    if (!tV) {
      const VV = GPUShaderStage.FRAGMENT;
      tV = this.device.createBindGroupLayout({
        label: `terrain-material-${PV}`,
        entries: XV.map(((XV, PV) => {
          switch (XV) {
            case "uniforms":
              return {
                binding: PV, visibility: GPUShaderStage.VERTEX | VV, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: PV, visibility: GPUShaderStage.VERTEX | VV, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: PV, visibility: VV, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: PV, visibility: VV, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: PV, visibility: VV, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(PV, tV)
    }
    return tV
  }
  async createMaterialBindGroup(VV, XV) {
    const PV = [{
      buffer: VV.uniformBuffer
    }];
    if (XV) {
      const tV = await XX(this.device, XV.sources);
      VV.atlasCount = tV.length, VV.GVV = tV[0].layerWidth, VV.atlasLayers = tV[0].layers, XV.animDataPerTex && PV.push({
        buffer: MV(this.device, Float32Array.from(XV.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), PV.push(this.sampler);
      for (const VV of tV) PV.push(VV.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === VV.texture) {
      const {
        url: XV
      } = VV.model.diffuseTexture.source, {
        pixels: tV,
        width: pV,
        height: fV
      } = await VX(XV);
      PV.push(this.sampler), PV.push(yV(this.device, tV, pV, fV, 1, `terrain-${XV}`).createView({
        dimension: "2d"
      }))
    }
    const tV = this.materialLayout(this.programKey(VV, !1));
    VV.bindGroupLayout = tV, VV.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${VV.model.name}`,
      layout: tV,
      entries: PV.map(((VV, XV) => ({
        binding: XV,
        resource: VV
      })))
    })
  }
  programKey(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const tV = PV ? PV.lighting : this.lighting,
      pV = PV ? PV.sL : this.sL,
      fV = {
        texture: VV.texture,
        atlasCount: VV.atlasCount,
        GVV: VV.GVV,
        atlasLayers: VV.atlasLayers,
        animated: VV.animated,
        alphaTest: VV.model.transparencyMode === OV.o.alphaTest,
        lighting: tV,
        dirLightCount: PV ? PV.dirLightCount : this.dirLightCount,
        packed: XV
      };
    if (!pV) return fV;
    const IV = this.shaderPackFields(VV, pV),
      SV = "atlas" === VV.texture && VV.model.transparencyMode === OV.o.opaque && Zp(IV.packVariant);
    return {
      ...fV,
      ...IV,
      alphaTest: fV.alphaTest || SV
    }
  }
  shaderPackFields(VV, XV) {
    const PV = this.packVariant(VV, XV);
    return void 0 === PV ? gp : {
      packVariant: PV,
      liquid: VV.liquid
    }
  }
  packVariant(VV, XV) {
    return VV.customRenderMat ? void 0 : function(VV, XV) {
      const PV = VV ? VV.defineFor(XV ? "liquid" : "terrain") : 0;
      return 0 === PV ? void 0 : PV
    }(XV, VV.liquid)
  }
  isBlended(VV) {
    return VV.model.transparencyMode === OV.o.alphaBlend
  }
  shaderModule(VV, XV) {
    let PV = this.modules.get(VV);
    return PV || (PV = this.device.createShaderModule({
      label: XV,
      code: VV
    }), this.modules.set(VV, PV)), PV
  }
  pipelineFor(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!VV.bindGroupLayout) return null;
    if (!tV) return this.pipelineOf(VV, XV, PV);
    const pV = this.pipelineIdNow(VV, XV, !0, PV),
      fV = this.pipelines.get(pV);
    if (fV) return fV;
    const IV = this.pipelineOf(VV, XV, PV);
    return IV && void 0 === fV && this.startPipeline(pV, VV, {
      ...this.programKey(VV, XV),
      resting: tV
    }, PV), IV
  }
  pipelineOf(VV, XV, PV) {
    const tV = this.pipelineIdNow(VV, XV, !1, PV),
      pV = this.pipelines.get(tV);
    return void 0 !== pV ? pV : (this.startPipeline(tV, VV, this.programKey(VV, XV), PV), null)
  }
  pipelineIdNow(VV, XV, PV, tV) {
    const {
      lighting: pV,
      dirLightCount: fV
    } = this, {
      transparencyMode: IV,
      backFaceCulling: SV
    } = VV.model, gV = this.packVariant(VV, this.sL), jV = (XV ? 2 : 0) + (PV ? 1 : 0), ZV = VV.pipelineIds[jV];
    if (null !== ZV && ZV.lighting === pV && ZV.dirLightCount === fV && ZV.packVariant === gV && ZV.transparencyMode === IV && ZV.cull === SV && ZV.atlasCount === VV.atlasCount && ZV.GVV === VV.GVV && ZV.atlasLayers === VV.atlasLayers && ZV.colorFormat === tV._colorFormat && ZV.depthStencilFormat === tV._depthStencilFormat && ZV.sampleCount === tV._sampleCount) return ZV.id;
    const cV = this.programKey(VV, XV),
      bV = this.pipelineId(VV, PV ? {
        ...cV,
        resting: PV
      } : cV, tV);
    return VV.pipelineIds[jV] = {
      id: bV,
      lighting: pV,
      dirLightCount: fV,
      packVariant: gV,
      transparencyMode: IV,
      cull: SV,
      atlasCount: VV.atlasCount,
      GVV: VV.GVV,
      atlasLayers: VV.atlasLayers,
      colorFormat: tV._colorFormat,
      depthStencilFormat: tV._depthStencilFormat,
      sampleCount: tV._sampleCount
    }, bV
  }
  pipelineId(VV, XV, PV) {
    return LZ(XV, this.isBlended(VV), VV.model.backFaceCulling, PV)
  }
  pipelineBuild(VV, XV, PV) {
    var tV;
    const pV = this.pipelineId(VV, XV, PV);
    return null !== (tV = this.builds.get(pV)) && void 0 !== tV ? tV : this.startPipeline(pV, VV, XV, PV)
  }
  startPipeline(VV, XV, PV, tV) {
    var pV;
    this.pipelines.set(VV, null);
    const fV = Dp(PV),
      IV = this.isBlended(XV),
      SV = this.shadowMask && tV._depthStencilFormat ? function(VV, XV, PV, tV) {
        if (void 0 === VV.packVariant || VV.liquid || XV) return "none";
        const pV = (0, uX.h)(VV.packVariant);
        return null === pV || void 0 === pV || !pV.sunShadow || !Qt(pV, PV) || pV.discards || VV.alphaTest && Zp(VV.packVariant) ? "none" : tV ? "edge" : "plain"
      }(PV, IV, !!this.sunShadow, tV._sampleCount > 1) : "none";
    let gV;
    try {
      gV = Bp(PV, !!this.sunShadow, SV)
    } catch (wV) {
      if (!wp(PV)) throw wV;
      return this.failedPackBuild(VV, PV, fV, wV)
    }
    const jV = this.shaderModule(gV, fV),
      ZV = [];
    PV.packed || (ZV.push(function(VV, XV) {
      const PV = [{
        shaderLocation: jZ.position,
        offset: FP.d.SV,
        format: "float32x3"
      }, {
        shaderLocation: jZ.normal,
        offset: FP.d.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: jZ.color,
        offset: FP.d.colorOffset,
        format: "unorm8x4"
      }];
      return VV && PV.push({
        shaderLocation: jZ.uv,
        offset: FP.d.uvOffset,
        format: "float32x2"
      }), XV && PV.push({
        shaderLocation: jZ.blockFlagWords,
        offset: FP.d.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: FP.d.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: PV
      }
    }("none" !== PV.texture, wp(PV))), PV.lighting && ZV.push(cZ));
    const cV = XV.model.backFaceCulling,
      bV = {
        label: fV,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, XV.bindGroupLayout, ...DS(this.device, PV, !!this.sunShadow, "none" !== SV)]
        }),
        vertex: {
          module: jV,
          entryPoint: "mainVertex",
          buffers: ZV
        },
        fragment: eX({
          module: jV,
          entryPoint: "mainFragment"
        }, tV, IV ? bZ : null),
        depthStencil: tV._depthStencilFormat ? {
          format: tV._depthStencilFormat,
          depthCompare: null !== (pV = tV._depthCompare) && void 0 !== pV ? pV : EX,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: tV._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: cV ? "back" : "none"
        }
      },
      kV = PV.resting ? 0 : 1;
    this.compiling += kV;
    const LV = "none" === SV ? this.device.createRenderPipelineAsync(bV) : this.startMaskPipelines(jV, bV, "edge" === SV);
    LV.then((XV => {
      this.compiling -= kV, this.pipelines.set(VV, XV)
    }), (VV => {
      this.compiling -= kV, console.error(`Lite terrain pipeline ${fV} failed`, VV), XZ(this.device, PV, fV, jV, VV)
    }));
    const TV = {
      name: fV,
      module: jV,
      built: LV
    };
    return this.builds.set(VV, TV), TV
  }
  startMaskPipelines(VV, XV, PV) {
    const tV = XV.depthStencil,
      pV = this.device.createRenderPipelineAsync(PV ? XV : {
        ...XV,
        depthStencil: {
          ...tV,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      fV = this.device.createRenderPipelineAsync({
        ...XV,
        label: `${XV.label}-prepass`,
        fragment: {
          module: VV,
          entryPoint: "prepassFragment",
          targets: [{
            format: Jj
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([pV, fV]).then((VV => {
      let [XV, PV] = VV;
      return this.prepassOf.set(XV, PV), this.maskPipelines++, XV
    }))
  }
  failedPackBuild(VV, XV, PV, tV) {
    console.error(`Lite terrain pipeline ${PV} failed`, tV), XZ(this.device, XV, PV, null, tV);
    const pV = Promise.reject(tV);
    pV.catch((() => {}));
    const fV = {
      name: PV,
      module: null,
      built: pV
    };
    return this.builds.set(VV, fV), fV
  }
  checkShaderPack(VV) {
    return Hj(VV, {
      device: this.device,
      target: this.target,
      material: VV => this.materialFor(VV),
      programKey: (VV, XV, PV) => this.programKey(VV, XV, PV),
      pipelineBuild: (VV, XV, PV) => this.pipelineBuild(VV, XV, PV)
    })
  }
  createBinding(VV, XV, PV) {
    return this.target = XV, {
      renderable: VV,
      pipeline: rX(this.device, XV),
      draw: VV => {
        this.geometry.setDrawing(!0);
        try {
          return PV ? this.drawTransparent(VV, XV) : this.drawOpaque(VV, XV)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(VV, XV) {
    var PV, tV, pV, fV;
    const {
      rb: IV
    } = VV;
    this.lighting = VV.hT;
    const SV = (0, nj.D)(XV);
    this.dirLightCount = Math.min(SV, 4), this.sL = null !== (PV = IV.sL) && void 0 !== PV ? PV : null, SV > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(VV, XV), this.animateMaterials(XV.animTick);
    const gV = IV.Mb,
      jV = gV[0] !== this.originOffset[0] || gV[1] !== this.originOffset[1] || gV[2] !== this.originOffset[2];
    jV && (this.originOffset[0] = gV[0], this.originOffset[1] = gV[1], this.originOffset[2] = gV[2]);
    const ZV = XV.eye;
    this.eye[0] = ZV[0], this.eye[1] = ZV[1], this.eye[2] = ZV[2], this.writeShaderPackInputs();
    const cV = XV.projectionMatrix,
      bV = 0 === cV[15];
    let kV = 0;
    (jV || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: LV
    } = this;
    WX(this.transparentRenderable._worldCenter, XV, FX), this.resetBatches(bV), this.transparent.length = 0, this.unlit.length = 0;
    const TV = IV.uc.nc,
      wV = TV / 2 * Math.sqrt(3);
    let nV = 0;
    const eV = !!this.sL && jp(this.sL.defineFor("liquid"));
    let sV = !1;
    const YV = null !== (tV = null === (pV = IV.HO) || void 0 === pV ? void 0 : pV.visibility) && void 0 !== tV ? tV : null,
      UV = this.visCull && bV && 0 === this.compiling && null !== YV && IV.uc.ZgV[0] >= this.visCullMinDistance ? this.target : null,
      CV = this.visPassable,
      lV = this.visCandidates,
      EV = this.visCandidateBatches;
    CV.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let OV = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let FV = 0;
    const KV = (VV, PV) => {
      if (!PV) return this.transparent.push(VV), void(FV += 2 * VV.faceCount);
      if (null !== VV.faceGroups && PV.faceCull) {
        if (0 === kV && (kV = (0, tZ.e)(cV, XV.renderWidth, XV.renderHeight), kV !== this.faceFocalPx && (this.faceFocalPx = kV, LV = ++this.faceEpoch)), VV.faceEpoch !== LV) {
          VV.faceEpoch = LV;
          const XV = Math.sqrt(VV.distance) + wV,
            PV = (0, tZ.k)(VV.planePX, VV.planeNX, VV.planePY, VV.planeNY, VV.planePZ, VV.planeNZ, this.eye[0] - (VV.origin[0] - this.originOffset[0]), this.eye[1] - (VV.origin[1] - this.originOffset[1]), this.eye[2] - (VV.origin[2] - this.originOffset[2]), (0, tZ.g)(XV, kV));
          PV !== VV.faceMask && this.chooseFaceRanges(VV, VV.faceGroups, PV)
        }
        if (0 === VV.rangeCount) return
      } else - 1 !== VV.faceMask && this.drawWhole(VV);
      PV.meshes.push(VV), FV += 2 * ((VV.rangeCount > 0 ? VV.count0 : 0) + (VV.rangeCount > 1 ? VV.count1 : 0))
    };
    for (const WV of this.chunks.values()) {
      jV && this.writeSlot(WV);
      const VV = WV.mesh.visibility;
      VV !== WV.visibility && (WV.visibility = VV, this.slots.setVisibility(WV.slot, VV));
      const {
        material: PV
      } = WV;
      this.geometry.lost(WV) && performance.now() >= WV.lostRetryAt && this.remeshLost(IV, WV);
      const tV = !(null === PV || void 0 === PV || !PV.bindGroup) && this.geometry.backed(WV),
        pV = tV && this.lighting && !WV.vertices.page.twin;
      if (UV && (Number.isNaN(WV.key) && (WV.ci = Math.floor(WV.origin[0] / TV), WV.cj = Math.floor(WV.origin[1] / TV), WV.ck = Math.floor(WV.origin[2] / TV), WV.key = (0, fZ.h)(WV.ci, WV.cj, WV.ck)), (!tV || VV < 1 || pV || !this.batchDraws(PV, WV.packed, UV)) && this.visSeeThrough(WV, UV) && CV.add(WV.key)), !tV) continue;
      pV || (WV.lostRemeshes = 0);
      const fV = WV.origin[0] - this.originOffset[0],
        SV = WV.origin[1] - this.originOffset[1],
        gV = WV.origin[2] - this.originOffset[2];
      if (!(0, sj.d)(XV.frustum, fV, SV, gV, TV)) continue;
      const ZV = fV + TV / 2 - this.eye[0],
        cV = SV + TV / 2 - this.eye[1],
        kV = gV + TV / 2 - this.eye[2];
      if (WV.distance = ZV * ZV + cV * cV + kV * kV, this.lighting && !WV.lit && (nV = Math.max(nV, WV.vertexCount), this.unlit.push(WV)), pV) continue;
      const LV = this.isBlended(PV) ? null : this.batchFor(PV, WV.packed, WV.vertices.page, 1 === VV, bV);
      UV ? (lV[OV] = WV, EV[OV++] = LV) : KV(WV, LV)
    }
    const rV = UV ? this.sweepVisibility(VV, XV, YV) : null;
    null === (fV = (0, Xg.u)(IV)) || void 0 === fV || fV.update(XV.frustum, this.originOffset, TV, rV);
    for (let WV = 0; WV < OV; WV++) {
      const VV = lV[WV];
      !rV || rV.isDrawn(VV.ci, VV.cj, VV.ck) ? KV(VV, EV[WV]) : (this.visCulledParts++, this.visCulledTriangles += 2 * VV.faceCount)
    }
    for (const WV of this.transparent) sV ||= eV && WV.material.liquid && !WV.material.customRenderMat;
    this.submittedTriangles = FV, rV && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(VV, XV, rV)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(sV) : sV && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && nV > 0 && this.geometry.lightFullSky(this.unlit, nV);
    for (const WV of this.opaqueBatches) this.chunkSorter.sort(WV.meshes, 1) || WV.meshes.sort(TZ);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(wZ)
  }
  sweepVisibility(VV, XV, PV) {
    const {
      uc: tV
    } = VV.rb, pV = tV.nc, fV = this.visPassable, IV = this.eye[0] + this.originOffset[0], SV = this.eye[1] + this.originOffset[1], gV = this.eye[2] + this.originOffset[2];
    if (!PV.eyeClear(IV, SV, gV, XV.near, XV.projectionMatrix, tV)) return null;
    const [jV, ZV] = tV.ZgV, cV = PV.update(IV, SV, gV, pV, jV, ZV, fV);
    return this.visSweeps = PV.sweeps, cV ? PV : null
  }
  visSeeThrough(VV, XV) {
    const {
      material: PV
    } = VV;
    return (!PV || !this.isBlended(PV)) && (VV.mesh.visibility < 1 || !(null !== PV && void 0 !== PV && PV.bindGroup) || VV.faceCount > 0 && (!this.geometry.backed(VV) || this.lighting && !VV.vertices.page.twin) || !this.batchDraws(PV, VV.packed, XV))
  }
  batchDraws(VV, XV, PV) {
    var tV;
    const pV = XV ? 2 : 0;
    if (VV === this.visDrawsMaterial && function(VV, XV) {
        return 0 !== (VV & 1 << XV)
      }(this.visDrawsBits, pV)) return 0 !== (this.visDrawsBits & 2 << pV);
    let fV = null !== (tV = this.visBatchDraws.get(VV)) && void 0 !== tV ? tV : 0;
    if (!(fV & 1 << pV)) {
      fV |= 1 << pV | (!!VV.bindGroupLayout && this.canDraw(VV, XV) && !!this.pipelines.get(this.pipelineIdNow(VV, XV, !1, PV)) ? 2 << pV : 0), this.visBatchDraws.set(VV, fV)
    }
    return this.visDrawsMaterial = VV, this.visDrawsBits = fV, 0 !== (fV & 2 << pV)
  }
  runVisCheck(VV, XV, PV) {
    const {
      rb: tV
    } = VV, {
      uc: pV
    } = tV, fV = pV.nc, IV = new Set;
    for (const kV of this.chunks.values()) IV.add(kV.key);
    const SV = iI.Matrix.FromArray(XV.viewProjectionMatrix).invert(),
      [gV, jV, ZV] = this.originOffset,
      cV = new iI.hL,
      bV = function(VV, XV, PV, tV) {
        const pV = new Set;
        for (let fV = 0; fV < 27; fV++)
          for (let IV = 0; IV < 48; IV++) {
            const SV = PV((IV + .5) / 48 * 2 - 1, (fV + .5) / 27 * 2 - 1);
            IZ(VV, XV, [SV[0] - XV[0], SV[1] - XV[1], SV[2] - XV[2]], tV, pV)
          }
        return pV
      }({
        A_: (VV, XV, PV) => pV.A_(VV, XV, PV),
        occluders: PV.occluders,
        opaque: PV.opaque,
        wc: fV,
        isDrawn: (VV, XV, tV) => PV.isDrawn(VV, XV, tV),
        hasParts: (VV, XV, PV) => IV.has((0, fZ.h)(VV, XV, PV))
      }, [this.eye[0] + gV, this.eye[1] + jV, this.eye[2] + ZV], ((VV, XV) => (iI.hL.TransformCoordinatesFromFloatsToRef(VV, XV, .5, SV, cV), [cV.x + gV, cV.y + jV, cV.z + ZV])), (pV.ZgV[0] + 1) * fV);
    this.visViolations = bV.size;
    for (const kV of bV) this.warnOnce(`vis:${kV}`, `Lite terrain cave culling skipped chunk ${kV}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const VV = this.sL;
    !VV || 0 === VV.defineFor("terrain") && 0 === VV.defineFor("liquid") || (this.shaderPackInputs ??= new BS(this.device, VV.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(VV, this.eye, this.lighting))
  }
  bindShaderPackInputs(VV, XV, PV) {
    var tV, pV, fV, IV;
    let SV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const gV = this.packVariant(XV, PV);
    if (void 0 === gV) return;
    this.shaderPackInputs || (this.shaderPackInputs = new BS(this.device, PV.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(PV, this.eye, this.lighting));
    const jV = jp(gV) ? null !== (tV = null === (pV = this.sceneDepth) || void 0 === pV ? void 0 : pV.view) && void 0 !== tV ? tV : this.standIn() : null,
      ZV = SV ? null !== (fV = null === (IV = this.shadowMask) || void 0 === IV ? void 0 : IV.view) && void 0 !== fV ? fV : this.standIn() : null;
    this.shaderPackInputs.bind(VV, jV, iS(gV, !!this.sunShadow), ZV, zS(gV), uS(gV), vS(gV))
  }
  standIn() {
    return this.depthStandIn ??= this.device.createTexture({
      label: "scene-depth-stand-in",
      size: [1, 1],
      format: "r32float",
      usage: GPUTextureUsage.TEXTURE_BINDING
    }).createView()
  }
  sunShadowGroup() {
    var VV, XV;
    return null !== (VV = null === (XV = this.shaderPackInputs) || void 0 === XV ? void 0 : XV.bindGroupFor(null, !0)) && void 0 !== VV ? VV : null
  }
  resetBatches(VV) {
    const XV = this.opaqueBatches;
    let PV = 0;
    for (const tV of XV) tV.meshes.length > 0 && (tV.meshes.length = 0, tV.faceCull = this.batchFaceCull(tV.material, VV), XV[PV++] = tV);
    XV.length = PV
  }
  orderBatches() {
    const VV = this.opaqueBatches;
    for (let XV = 0; XV < VV.length; XV++) {
      const PV = VV[XV];
      PV.group = XV;
      for (let tV = 0; tV < XV; tV++) {
        const XV = VV[tV];
        if (XV.material === PV.material && XV.packed === PV.packed) {
          PV.group = XV.group;
          break
        }
      }
      PV.nearest = PV.meshes.length > 0 ? PV.meshes[0].distance : 1 / 0
    }
    VV.sort(SZ)
  }
  batchFor(VV, XV, PV, tV, pV) {
    for (const IV of this.opaqueBatches)
      if (IV.material === VV && IV.packed === XV && IV.page === PV && IV.resting === tV) return IV;
    const fV = {
      material: VV,
      packed: XV,
      page: PV,
      resting: tV,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(VV, pV)
    };
    return this.opaqueBatches.push(fV), fV
  }
  batchFaceCull(VV, XV) {
    return !(!XV || !(0, PZ.r)(VV.model)) && (!this.sL || ! function(VV) {
      var XV;
      return !(null === (XV = (0, uX.h)(VV)) || void 0 === XV || !XV.movesVertices)
    }(this.packVariant(VV, this.sL)))
  }
  writeFrameUniforms(VV, XV) {
    const PV = this.frameUniforms,
      tV = np;
    if ((0, nj.G)(VV, PV), PV[tV.fogInfos] = XV.fogEnabled ? XV.fogMode : 0, PV[tV.fogInfos + 1] = XV.fogStart, PV[tV.fogInfos + 2] = XV.fogEnd, PV[tV.fogInfos + 3] = XV.fogDensity, PV.set(XV.fogColour, tV.fogColour), PV[tV.outputHeight] = XV.renderHeight, PV.set(XV.ambientColour, tV.sceneAmbient), (0, nj.x)(XV, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const XV = (0, ij.i)(VV.gT, VV.uL, VV.vL);
      for (let VV = 0; VV < 4; VV++) PV[tV.aoLevels + VV] = XV[VV] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, PV)
  }
  animateMaterials(VV) {
    const XV = sp.anim;
    for (const PV of this.materials.values()) PV.animated && (PV.uniformData[XV] = VV, this.device.queue.writeBuffer(PV.uniformBuffer, 4 * XV, PV.uniformData, XV, 1))
  }
  canDraw(VV, XV) {
    return !("atlas" === VV.texture && !XV) || (this.warnOnce(`stride:${VV.id}`, `Lite terrain: material "${VV.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(VV, XV) {
    let PV = 0;
    VV.setBindGroup(1, this.frameBindGroup);
    for (const tV of this.opaqueBatches) {
      if (!tV.meshes.length || !this.canDraw(tV.material, tV.packed)) continue;
      const pV = this.pipelineFor(tV.material, tV.packed, XV, tV.resting);
      pV && (VV.setPipeline(pV), VV.setBindGroup(2, tV.material.bindGroup), this.sL && this.bindShaderPackInputs(VV, tV.material, this.sL, this.prepassOf.has(pV)), PV += this.drawBatch(VV, tV))
    }
    return PV
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(VV, XV, PV) {
    const tV = this.target,
      pV = this.sL;
    if (!tV || !pV || 0 === this.maskPipelines) return 0;
    let fV = 0,
      IV = null;
    this.geometry.setDrawing(!0);
    try {
      for (const SV of this.opaqueBatches) {
        if (!SV.meshes.length || !this.canDraw(SV.material, SV.packed)) continue;
        const gV = this.pipelineFor(SV.material, SV.packed, tV, SV.resting),
          jV = gV && this.prepassOf.get(gV);
        jV && (IV || (IV = VV.beginRenderPass(XV), IV.setBindGroup(0, PV), IV.setBindGroup(1, this.frameBindGroup)), IV.setPipeline(jV), IV.setBindGroup(2, SV.material.bindGroup), this.bindShaderPackInputs(IV, SV.material, pV, !0), fV += this.drawBatch(IV, SV))
      }
    } finally {
      var SV;
      null === (SV = IV) || void 0 === SV || SV.end(), this.geometry.setDrawing(!1)
    }
    return fV
  }
  drawBatch(VV, XV) {
    let PV = 0;
    for (const tV of XV.meshes) {
      const {
        rangeCount: XV
      } = tV;
      XV > 0 && (PV += this.geometry.draw(VV, tV, this.lighting, tV.first0, tV.count0), XV > 1 && (PV += this.geometry.draw(VV, tV, this.lighting, tV.first1, tV.count1)))
    }
    return PV
  }
  drawTransparent(VV, XV) {
    let PV = 0,
      tV = null,
      pV = null;
    VV.setBindGroup(1, this.frameBindGroup);
    for (const fV of this.transparent) {
      const IV = fV.material;
      if (!this.canDraw(IV, fV.packed)) continue;
      const SV = this.pipelineFor(IV, fV.packed, XV);
      SV && (SV !== tV && (VV.setPipeline(SV), tV = SV, this.sL && this.bindShaderPackInputs(VV, IV, this.sL)), IV !== pV && (VV.setBindGroup(2, IV.bindGroup), pV = IV), PV += this.geometry.draw(VV, fV, this.lighting))
    }
    return PV
  }
}

function LZ(VV, XV, PV, tV) {
  return `${Dp(VV)}|${VV.atlasLayers}|${VV.GVV}|${XV}|${PV}|${tV._colorFormat}|${tV._depthStencilFormat}|${tV._sampleCount}`
}

function TZ(VV, XV) {
  return VV.distance - XV.distance
}

function wZ(VV, XV) {
  return XV.distance - VV.distance
}
class nZ {
  constructor() {
    this.left = []
  }
  sort(VV, XV) {
    for (let PV = 0; PV < VV.length; PV++) {
      const XV = VV[PV].distance;
      if (XV - XV !== 0) return !1
    }
    return this.sortRange(VV, 0, VV.length, XV), !0
  }
  sortRange(VV, XV, PV, tV) {
    if (PV - XV <= 16) {
      for (let pV = XV + 1; pV < PV; pV++) {
        const PV = VV[pV],
          fV = tV * PV.distance;
        let IV = pV - 1;
        for (; IV >= XV && tV * VV[IV].distance > fV; IV--) VV[IV + 1] = VV[IV];
        VV[IV + 1] = PV
      }
      return
    }
    const pV = XV + PV >>> 1;
    if (this.sortRange(VV, XV, pV, tV), this.sortRange(VV, pV, PV, tV), tV * VV[pV - 1].distance <= tV * VV[pV].distance) return;
    const {
      left: fV
    } = this, IV = pV - XV;
    for (let ZV = 0; ZV < IV; ZV++) fV[ZV] = VV[XV + ZV];
    let SV = 0,
      gV = pV,
      jV = XV;
    for (; SV < IV && gV < PV;) VV[jV++] = tV * VV[gV].distance < tV * fV[SV].distance ? VV[gV++] : fV[SV++];
    for (; SV < IV;) VV[jV++] = fV[SV++]
  }
}
const eZ = Math.ceil(102);

function sZ(VV, XV, PV, tV) {
  let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XV;
  const fV = Math.min(XV, PV),
    IV = new Uint32Array(Vt(tV));
  for (let SV = 0; SV < tV; SV++) {
    const XV = Math.floor(SV * fV / tV),
      PV = Math.max(XV + 1, Math.floor((SV + 1) * fV / tV));
    for (let gV = 0; gV < tV; gV++) {
      const jV = Math.floor(gV * fV / tV),
        ZV = Math.max(jV + 1, Math.floor((gV + 1) * fV / tV));
      let cV = 0;
      for (let tV = XV; tV < PV; tV++)
        for (let XV = jV; XV < ZV; XV++) VV[tV * pV + XV] >= eZ && cV++;
      if (2 * cV >= (PV - XV) * (ZV - jV)) {
        const VV = gV + tV * SV;
        IV[VV >>> 5] |= 1 << (31 & VV)
      }
    }
  }
  return IV
}

function YZ(VV) {
  return Math.max(1, Math.min(16, VV))
}
class UZ {
  constructor(VV, XV) {
    let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = VV, this.loadTexture = XV, this.warn = PV, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(VV, XV) {
    return (VV.Qm !== this.builtVersion || this.blockCaster.length !== XV) && (this.build(VV, XV), !0)
  }
  build(VV, XV) {
    this.builtVersion = VV.Qm;
    const PV = new Uint16Array(XV),
      tV = new Map;
    for (let pV = 1; pV < XV; pV++) {
      const XV = this.classify(VV, pV, tV);
      if (null === XV || XV === AP) {
        PV[pV] = null === XV ? 0 : AP;
        continue
      }
      let fV = this.byKey.get(XV.key);
      void 0 === fV && (fV = this.allocate(XV), this.byKey.set(XV.key, fV)), PV[pV] = fV
    }
    this.blockCaster = PV, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(VV, XV) {
    const PV = VV.pXV[XV];
    if ("function" !== typeof PV) return PV;
    try {
      return PV()
    } catch (tV) {
      return this.warnOnce(`Sun shadows: no caster option for block ${XV}: ${tV instanceof Error?tV.message:String(tV)}`), null
    }
  }
  classify(VV, XV, PV) {
    const tV = this.option(VV, XV);
    if ("none" === tV) return null;
    if (tV && tV.planes.length > 0) {
      const VV = tV.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(VV)}`,
        planes: VV
      }
    }
    if (VV.ik[XV]) return null;
    const pV = VV.zk[XV] ? VV.Jm(XV) : null;
    if (pV && pV.length >= 6) {
      const VV = function(VV) {
        const XV = new Uint32Array(16);
        for (let PV = 0; PV + 6 <= VV.length; PV += 6) {
          const tV = [0, 1, 2].map((XV => Math.max(0, Math.ceil(8 * VV[PV + XV] - .5)))),
            pV = [0, 1, 2].map((XV => Math.min(7, Math.floor(8 * VV[PV + XV + 3] - .5))));
          for (let VV = tV[2]; VV <= pV[2]; VV++)
            for (let PV = tV[1]; PV <= pV[1]; PV++)
              for (let fV = tV[0]; fV <= pV[0]; fV++) {
                const tV = fV + 8 * (PV + 8 * VV);
                XV[tV >>> 5] |= 1 << (31 & tV)
              }
        }
        return XV
      }(pV);
      return function(VV) {
        return VV.every((VV => 4294967295 === VV))
      }(VV) ? AP : VV.every((VV => 0 === VV)) ? null : {
        kind: "shape",
        key: `shape:${VV.join(",")}`,
        mask: VV
      }
    }
    if (VV.Qv[XV] || !VV.jT[XV]) return null;
    const fV = [0, 1, 2, 3, 4, 5].map((tV => {
      const pV = VV.ZT[6 * XV + tV];
      let fV = PV.get(pV);
      return void 0 === fV && (fV = function(VV) {
        if (!VV || VV.YT) return null;
        const {
          qVV: XV,
          GVV: PV,
          hVV: tV
        } = VV;
        if (!XV || !PV || !(PV > 0) || void 0 === tV || !(tV >= 0)) return null;
        const pV = XV[0],
          fV = PV * PV * 4;
        if (!pV || pV.byteLength < fV) return null;
        const IV = Math.floor(pV.byteLength / fV),
          SV = XV[Math.floor(tV / IV)];
        if (!SV) return null;
        const gV = new Uint8Array(SV.buffer, SV.byteOffset, SV.byteLength),
          jV = tV % IV * fV;
        if (jV + fV > gV.length) return null;
        const ZV = new Uint8Array(PV * PV);
        let cV = !1;
        for (let bV = 0; bV < ZV.length; bV++) ZV[bV] = gV[jV + 4 * bV + 3], cV ||= ZV[bV] < eZ;
        return cV ? {
          alpha: ZV,
          width: PV
        } : null
      }(VV.sT(pV)), PV.set(pV, fV)), fV
    }));
    if (fV.every((VV => null === VV))) return AP;
    const IV = YZ(Math.max(...fV.map((VV => {
        var XV;
        return null !== (XV = null === VV || void 0 === VV ? void 0 : VV.width) && void 0 !== XV ? XV : 1
      })))),
      SV = new Uint32Array(Vt(IV)).fill(4294967295),
      gV = fV.map((VV => null === VV ? SV : sZ(VV.alpha, VV.width, VV.width, IV)));
    return {
      kind: "cutout",
      key: `cutout:${IV}:${gV.map((VV=>VV.join(","))).join("|")}`,
      size: IV,
      faces: gV
    }
  }
  allocate(VV) {
    if (this.nextCaster >= Xt) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const XV = this.nextCaster++;
    if (this.writeCaster(XV, yP, 0, 0, 0), "shape" === VV.kind) {
      const PV = this.allocateMask(VV.mask.length);
      PV >= 0 && (this.sink(PV, VV.mask), this.writeCaster(XV, xP, PV, 0, 8))
    } else if ("cutout" === VV.kind) {
      const PV = Vt(VV.size),
        tV = this.allocateMask(6 * PV);
      if (tV >= 0) {
        const pV = new Uint32Array(6 * PV);
        VV.faces.forEach(((VV, XV) => {
          pV.set(VV, XV * PV)
        })), this.sink(tV, pV), this.writeCaster(XV, mP, tV, 0, VV.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(XV, VV.planes).finally((() => {
      this.planesLoading--
    })));
    return XV
  }
  async loadPlanes(VV, XV) {
    const PV = await Promise.all(XV.map((VV => this.texture(VV.texture))));
    if (PV.some((VV => null === VV))) return;
    const tV = PV,
      pV = YZ(Math.max(...tV.map((VV => Math.min(VV.width, VV.height))))),
      fV = Vt(pV),
      IV = this.allocateMask(XV.length * (4 + fV));
    if (IV < 0) return;
    const SV = new Uint32Array(XV.length * (4 + fV)),
      gV = 4 * XV.length;
    XV.forEach(((VV, XV) => {
      const PV = IV + gV + XV * fV;
      SV.set(function(VV, XV) {
        const [PV, tV] = VV.tangent, pV = Math.hypot(PV, tV) || 1, fV = PV / pV, IV = tV / pV, SV = VV.centre[0] * IV - VV.centre[1] * fV, gV = new Uint32Array(4);
        return new Float32Array(gV.buffer, 0, 3).set([fV, IV, SV]), gV[3] = XV, gV
      }(VV, PV), 4 * XV), SV.set(sZ(tV[XV].alpha, tV[XV].width, tV[XV].height, pV), gV + XV * fV)
    })), this.sink(IV, SV), this.writeCaster(VV, HP, IV, XV.length, pV)
  }
  texture(VV) {
    let XV = this.textures.get(VV);
    return XV || (XV = this.loadTexture(VV).catch((XV => (this.warn(`Sun shadows: no mask for ${VV}: ${XV instanceof Error?XV.message:String(XV)}`), null))), this.textures.set(VV, XV)), XV
  }
  allocateMask(VV) {
    if (this.nextMaskWord + VV > Pt) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const XV = 32768 + this.nextMaskWord;
    return this.nextMaskWord += VV, XV
  }
  writeCaster(VV, XV, PV, tV, pV) {
    this.sink(0 + 4 * VV, Uint32Array.of(XV, PV, tV, pV))
  }
  warnOnce(VV) {
    this.warned.has(VV) || (this.warned.add(VV), this.warn(VV))
  }
}
var CZ = PV(4476);

function lZ(VV) {
  return !VV.CT && !VV.NK && !VV.VT
}

function EZ() {
  return {
    bricks: new Uint32Array(oP),
    cells: new Uint16Array(32768),
    special: new Uint8Array(BP)
  }
}
class OZ {
  constructor(VV, XV, PV) {
    let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = VV, this.writeVoxels = XV, this.writePool = PV, this.warn = tV, this.eyeChunk = null, this.slotChunk = new Array(aP).fill(null), this.slotVersion = new Float64Array(aP).fill(-1), this.slotPool = new Array(aP).fill(null), this.starved = new Uint8Array(aP), this.queue = [], this.queued = new Uint8Array(aP), this.queueSorted = !0, this.freePool = new Uint32Array(tt), this.freeCount = tt, this.casterTable = null, this.warnedPool = !1, this.scratch = EZ(), this.victimScratch = EZ(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * aP), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let pV = 0; pV < tt; pV++) this.freePool[pV] = 65535 - pV
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return tt - this.freeCount
  }
  chunkAdded(VV) {
    if (null === this.eyeChunk || !this.inRadius(VV.i, VV.j, VV.k)) return;
    const XV = NP(VV.i, VV.j, VV.k);
    this.slotChunk[XV] = VV, this.slotVersion[XV] = -1, this.enqueue(XV)
  }
  update(VV, XV, PV) {
    const tV = this.casters.blockCaster;
    if (tV !== this.casterTable) {
      this.casterTable = tV;
      for (let VV = 0; VV < aP; VV++) this.slotVersion[VV] = -1, this.slotChunk[VV] && this.enqueue(VV)
    }
    const pV = Math.floor(VV[0] / 32),
      fV = Math.floor(VV[1] / 32),
      IV = Math.floor(VV[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== pV || this.eyeChunk[1] !== fV || this.eyeChunk[2] !== IV) && (this.eyeChunk = [pV, fV, IV], this.follow(XV), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let SV = 0; SV < aP; SV++) {
      const VV = this.slotChunk[SV];
      VV && (VV.WK || VV.tT !== this.slotVersion[SV]) && this.enqueue(SV)
    }
    this.drain(PV), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(VV, XV) {
    this.records.set(XV, 4 * VV), this.windowTopStale = !0, this.writeVoxels(4 * VV, XV)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const VV = this.records;
    let XV = -1 / 0;
    for (let tV = 0; tV < VV.length; tV += 4) {
      const PV = 255 & VV[tV + 3];
      PV !== uP && PV !== vP || !this.inRadius(VV[tV], VV[tV + 1], VV[tV + 2]) || (XV = Math.max(XV, VV[tV + 1] * rP + (VV[tV + 3] >>> 8)))
    }
    const PV = XV === -1 / 0 ? 1 : XV + qP;
    PV !== this.windowTop[0] && (this.windowTop[0] = PV, this.writeVoxels(hP, this.windowTop))
  }
  follow(VV) {
    const XV = this.eyeChunk,
      [PV, tV, pV] = WP;
    for (let IV = -pV; IV <= pV; IV++)
      for (let pV = -tV; pV <= tV; pV++)
        for (let tV = -PV; tV <= PV; tV++) {
          var fV;
          const PV = XV[0] + tV,
            SV = XV[1] + pV,
            gV = XV[2] + IV,
            jV = NP(PV, SV, gV),
            ZV = this.slotChunk[jV];
          if (ZV && !ZV.WK && ZV.i === PV && ZV.j === SV && ZV.k === gV) continue;
          const cV = null !== (fV = VV(PV, SV, gV)) && void 0 !== fV ? fV : null;
          ZV && (ZV.i !== PV || ZV.j !== SV || ZV.k !== gV) && this.slotPool[jV] && (this.release(jV), this.record.fill(0), this.writeRecord(jV, this.record)), this.slotChunk[jV] = cV, this.slotVersion[jV] = -1, (cV || ZV) && this.enqueue(jV)
        }
  }
  requeueStarved() {
    for (let VV = 0; VV < aP; VV++) this.starved[VV] && this.slotChunk[VV] && this.enqueue(VV)
  }
  enqueue(VV) {
    this.queued[VV] || (this.queued[VV] = 1, this.queue.push(VV), this.queueSorted = !1)
  }
  drain(VV) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const VV = new Map;
      for (const XV of this.queue) VV.set(XV, this.slotDistance(XV));
      this.queue.sort(((XV, PV) => VV.get(PV) - VV.get(XV))), this.queueSorted = !0
    }
    const XV = performance.now();
    let PV = 0;
    const tV = [];
    for (; this.queue.length > 0 && (0 === PV || performance.now() - XV < VV);) {
      const VV = this.queue.pop(),
        XV = this.slotChunk[VV];
      !XV || XV.WK || lZ(XV) ? (this.queued[VV] = 0, this.encodeSlot(VV), PV++) : tV.push(VV)
    }
    for (let pV = tV.length - 1; pV >= 0; pV--) this.queue.push(tV[pV])
  }
  slotDistance(VV) {
    const XV = this.slotChunk[VV],
      PV = this.eyeChunk;
    return XV ? Math.max(Math.abs(XV.i - PV[0]), Math.abs(XV.j - PV[1]), Math.abs(XV.k - PV[2])) : 0
  }
  inRadius(VV, XV, PV) {
    const tV = this.eyeChunk,
      [pV, fV, IV] = WP;
    return Math.abs(VV - tV[0]) <= pV && Math.abs(XV - tV[1]) <= fV && Math.abs(PV - tV[2]) <= IV
  }
  release(VV) {
    const XV = this.slotPool[VV];
    if (XV) {
      for (let VV = XV.length - 1; VV >= 0; VV--) this.freePool[this.freeCount++] = XV[VV];
      this.slotPool[VV] = null
    }
  }
  encodeSlot(VV) {
    var XV, PV, tV, pV, fV;
    let IV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      SV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const gV = null !== (XV = null === (PV = this.slotPool[VV]) || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : 0;
    this.release(VV), this.starved[VV] = 0;
    const jV = this.slotChunk[VV],
      ZV = this.record;
    if (!jV || jV.WK || !jV.Hb) return this.slotChunk[VV] = null, this.slotVersion[VV] = -1, ZV.fill(0), this.writeRecord(VV, ZV), void(gV > 0 && this.requeueStarved());
    this.slotVersion[VV] = jV.tT;
    const cV = this.encodeBricks(jV, VV, IV, SV);
    ZV[0] = jV.i, ZV[1] = jV.j, ZV[2] = jV.k, ZV[3] = cV, this.writeRecord(VV, ZV), null === (tV = this.encoded) || void 0 === tV || tV.call(this, jV), SV && (null !== (pV = null === (fV = this.slotPool[VV]) || void 0 === fV ? void 0 : fV.length) && void 0 !== pV ? pV : 0) < gV && this.requeueStarved()
  }
  encodeBricks(VV, XV, PV, tV) {
    if (VV.EL) return zP;
    const pV = this.casters.blockCaster,
      {
        data: fV,
        stride: IV,
        offset: SV
      } = VV.Hb,
      [gV, jV, ZV] = IV,
      cV = rP,
      {
        bricks: bV,
        cells: kV,
        special: LV
      } = PV;
    bV.fill(0), LV.fill(0);
    let TV = 0,
      wV = 0,
      nV = 0;
    for (let eV = 0; eV < cV; eV++) {
      const XV = eV >> 2,
        PV = 3 & eV,
        tV = VV.Hk[eV],
        IV = tV === CZ.i ? -1 : tV < pV.length ? pV[tV] : 0;
      if (0 !== IV)
        for (let VV = 0; VV < cV; VV++) {
          const tV = VV >> 2,
            sV = 3 & VV;
          let YV = SV + VV * gV + eV * jV;
          for (let VV = 0; VV < cV; VV++, YV += ZV) {
            let SV = IV;
            if (SV < 0) {
              const VV = fV[YV];
              if (SV = VV < pV.length ? pV[VV] : 0, 0 === SV) continue
            }
            const gV = RP(tV, XV, VV >> 2),
              jV = MP(sV, PV, 3 & VV);
            bV[3 * gV + (jV >>> 5)] |= 1 << (31 & jV), kV[gV * DP + jV] = SV, TV++, nV = eV, SV === AP ? wV++ : LV[gV] = 1
          }
        }
    }
    return 0 === TV ? zP : 32768 === wV ? uP | nV << 8 : (this.writePoolEntries(XV, PV, tV), this.writeVoxels(QP + XV * oP, bV), vP | nV << 8)
  }
  writePoolEntries(VV, XV, PV) {
    const {
      bricks: tV,
      cells: pV,
      special: fV
    } = XV, IV = this.entry;
    let SV = 0;
    for (let ZV = 0; ZV < BP; ZV++) SV += fV[ZV];
    if (0 === SV) return;
    PV && this.freeCount < SV && this.evictBeyond(VV, SV);
    const gV = new Uint32Array(PV ? Math.min(SV, this.freeCount) : 0);
    let jV = 0;
    for (let ZV = 0; ZV < BP; ZV++) {
      if (!fV[ZV]) continue;
      const PV = 3 * ZV;
      if (jV === gV.length) {
        this.dropSpecials(XV, ZV), this.starved[VV] = 1;
        continue
      }
      const SV = this.freePool[--this.freeCount];
      gV[jV++] = SV;
      for (let VV = 0; VV < DP; VV++) {
        const XV = tV[PV + (VV >>> 5)] >>> (31 & VV) & 1 ? pV[ZV * DP + VV] : 0;
        1 & VV ? IV[VV >> 1] |= XV << 16 : IV[VV >> 1] = XV
      }
      tV[PV + 2] = SV + 1, this.writePool(pt + 32 * SV, IV)
    }
    gV.length > 0 && (this.slotPool[VV] = gV)
  }
  evictBeyond(VV, XV) {
    const PV = this.slotDistance(VV),
      tV = [];
    for (let pV = 0; pV < aP; pV++) pV !== VV && this.slotPool[pV] && this.slotDistance(pV) > PV && tV.push(pV);
    tV.sort(((VV, XV) => this.slotDistance(XV) - this.slotDistance(VV)));
    for (const pV of tV) {
      if (this.freeCount >= XV) return;
      const VV = this.slotChunk[pV];
      VV && !VV.WK && VV.Hb && (VV.tT === this.slotVersion[pV] || lZ(VV)) && this.encodeSlot(pV, this.victimScratch, !1)
    }
  }
  dropSpecials(VV, XV) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const PV = 3 * XV;
    for (let tV = 0; tV < DP; tV++) VV.cells[XV * DP + tV] !== AP && (VV.bricks[PV + (tV >>> 5)] &= ~(1 << (31 & tV)))
  }
}
class FZ {
  constructor(VV) {
    this.device = VV, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Tt, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.uc = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = VV.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = VV.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(VV, XV, PV) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: tV
    } = this;
    tV.sc(VV, XV), PV.forEachSunShadowCaster((VV => {
      this.add(VV)
    })), tV.finish();
    const pV = 0 === tV.parts;
    if (pV && this.uploadedEmpty) return;
    this.uploadedEmpty = pV;
    const {
      queue: fV
    } = this.device, {
      words: IV
    } = tV;
    fV.writeBuffer(this.frameBuffer, 0, IV, 0, 16385), tV.refs > 0 && fV.writeBuffer(this.frameBuffer, 65540, IV, gt, tV.refs), pV || fV.writeBuffer(this.frameBuffer, 327684, IV, jt, tV.parts * St)
  }
  add(VV) {
    const XV = this.gridFor(VV);
    if (!XV) return;
    const {
      frame: PV
    } = this, {
      uc: tV,
      worldAt: pV,
      instances: fV,
      instanceCount: IV,
      thin: SV
    } = VV;
    if (fV)
      for (let gV = 0; gV < IV; gV++) SV ? (nt(fV, 16 * gV, tV, pV, this.uc), PV.add(XV, this.uc)) : PV.add(XV, fV, 16 * gV);
    else PV.add(XV, tV, pV)
  }
  gridFor(VV) {
    let {
      geometry: XV,
      indexed: PV,
      first: tV,
      count: pV,
      skip: fV
    } = VV, IV = this.grids.get(XV);
    IV || (IV = new Map, this.grids.set(XV, IV));
    const SV = `${PV?tV:-1-tV}:${pV}:${null!==fV&&void 0!==fV?fV:""}`;
    let gV = IV.get(SV);
    if (void 0 !== gV || this.gridsFull) return gV;
    const jV = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = jV + 2;
    else if (jV > this.bakeDeadline) return;
    return gV = this.bake(XV, PV, tV, pV, fV), void 0 !== gV && IV.set(SV, gV), gV
  }
  bake(VV, XV, PV, tV, pV) {
    const fV = VV.vertexAttributes.find((VV => "position" === VV.kind)),
      IV = fV ? function(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const fV = VV => XV ? XV[PV + VV] : PV + VV,
          IV = VV => null !== pV && [0, 1, 2].some((XV => {
            const PV = fV(VV + XV);
            return PV >= pV[0] && PV < pV[1]
          })),
          SV = [1 / 0, 1 / 0, 1 / 0],
          gV = [-1 / 0, -1 / 0, -1 / 0];
        for (let eV = 0; eV + 2 < tV; eV += 3)
          if (!IV(eV))
            for (let XV = 0; XV < 3; XV++) {
              const PV = fV(eV + XV);
              for (let XV = 0; XV < 3; XV++) SV[XV] = Math.min(SV[XV], VV[3 * PV + XV]), gV[XV] = Math.max(gV[XV], VV[3 * PV + XV])
            }
        const jV = Math.max(gV[0] - SV[0], gV[1] - SV[1], gV[2] - SV[2]);
        if (!(jV > 0)) return null;
        const ZV = jV / 64,
          cV = [0, 0, 0],
          bV = [0, 0, 0],
          kV = [0, 0, 0];
        for (let eV = 0; eV < 3; eV++) cV[eV] = Math.min(65, Math.ceil((gV[eV] - SV[eV]) / ZV) + 1), bV[eV] = SV[eV] - ZV / 2, kV[eV] = bV[eV] + cV[eV] * ZV;
        const LV = new Uint32Array(Math.ceil(cV[0] * cV[1] * cV[2] / 32)),
          TV = new Float64Array(9),
          wV = [0, 0, 0],
          nV = [0, 0, 0];
        for (let eV = 0; eV + 2 < tV; eV += 3)
          if (!IV(eV)) {
            for (let XV = 0; XV < 3; XV++) {
              const PV = fV(eV + XV);
              for (let tV = 0; tV < 3; tV++) TV[3 * XV + tV] = VV[3 * PV + tV]
            }
            for (let VV = 0; VV < 3; VV++) {
              const XV = Math.min(TV[VV], TV[3 + VV], TV[6 + VV]),
                PV = Math.max(TV[VV], TV[3 + VV], TV[6 + VV]);
              wV[VV] = Math.max(0, Math.floor((XV - bV[VV]) / ZV - 1e-6)), nV[VV] = Math.min(cV[VV] - 1, Math.floor((PV - bV[VV]) / ZV + 1e-6))
            }
            for (let VV = wV[2]; VV <= nV[2]; VV++)
              for (let XV = wV[1]; XV <= nV[1]; XV++)
                for (let PV = wV[0]; PV <= nV[0]; PV++)
                  if (et(TV, bV[0] + (PV + .5) * ZV, bV[1] + (XV + .5) * ZV, bV[2] + (VV + .5) * ZV, ZV / 2)) {
                    const tV = PV + cV[0] * (XV + cV[1] * VV);
                    LV[tV >>> 5] |= 1 << (31 & tV)
                  }
          } return {
          words: LV,
          lo: bV,
          hi: kV,
          cell: ZV,
          dims: cV
        }
      }((0, VS.g)(fV, VV.vertexCount), XV ? VV.indexData : null, PV, tV, pV) : null;
    if (!IV) return null;
    const {
      words: SV,
      ...gV
    } = IV;
    if (this.gridTop + SV.length > ct) return void(this.gridsFull = !0);
    const jV = this.gridTop;
    return this.gridTop += SV.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * jV, SV), {
      ...gV,
      at: jV
    }
  }
}
const KZ = Math.cos(1 * Math.PI / 180);

function rZ(VV, XV) {
  return VV[0] * XV[0] + VV[1] * XV[1] + VV[2] * XV[2] < KZ
}
async function WZ(VV) {
  const {
    pixels: XV,
    width: PV,
    height: tV
  } = await VX(VV), pV = new Uint8Array(PV * tV);
  for (let fV = 0; fV < pV.length; fV++) pV[fV] = XV[4 * fV + 3];
  return {
    width: PV,
    height: tV,
    alpha: pV
  }
}
class dZ {
  constructor(VV, XV) {
    this.device = VV, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(Yt.n), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = VV.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = VV.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * GP,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = VV.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [PV, tV, pV] = Yt.r;
    this.volume = VV.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: PV,
        height: tV,
        depthOrArrayLayers: pV
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = VV.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = VV.createBuffer({
      label: "sun-shadow-volume-work",
      size: Yt.n,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = XV ? new FZ(VV) : null, this.entityStandIn = XV ? null : VV.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var VV;
    null === (VV = this.stopWindow) || void 0 === VV || VV.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var VV, XV;
    const PV = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || PV.push("Lite sun shadow volume pipeline compiling");
    const tV = null !== (VV = null === (XV = this.casters) || void 0 === XV ? void 0 : XV.planesLoading) && void 0 !== VV ? VV : 0;
    return tV > 0 && PV.push(`${tV} Lite sun shadow plane casters loading their textures`), PV
  }
  entries() {
    var VV, XV, PV, tV;
    const pV = zX.v;
    return [{
      binding: pV.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: pV.Hb,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: pV.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: pV.volume,
      resource: this.volumeView
    }, {
      binding: pV.sampler,
      resource: this.volumeSampler
    }, {
      binding: pV.entities,
      resource: {
        buffer: null !== (VV = null === (XV = this.entities) || void 0 === XV ? void 0 : XV.frameBuffer) && void 0 !== VV ? VV : this.entityStandIn
      }
    }, {
      binding: pV.entityGrids,
      resource: {
        buffer: null !== (PV = null === (tV = this.entities) || void 0 === tV ? void 0 : tV.gridBuffer) && void 0 !== PV ? PV : this.entityStandIn
      }
    }]
  }
  prepare(VV, XV, PV) {
    var tV;
    this.entitiesThisFrame = !1;
    const pV = null !== (tV = null === PV || void 0 === PV ? void 0 : PV.sunShadowReach()) && void 0 !== tV ? tV : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!PV || !pV.sunShadow && !pV.airShadow) return void(this.volumeHolds = null);
    if (VV.uc.nc !== rP) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${VV.uc.nc}; everything is lit.`)));
    const fV = this.start(VV);
    this.casters.update(VV.Zc, VV.Zc.zk.length);
    const IV = VV.Mb;
    for (let bV = 0; bV < 3; bV++) this.eye[bV] = XV[bV] + IV[bV];
    const SV = (0, Yt.x)(this.eye);
    this.staleNear = SV;
    const gV = VV.uc.ET;
    fV.update(this.eye, ((VV, XV, PV) => gV.OT(VV, XV, PV)), 1);
    const jV = (0, Yt.t)(PV.sunDirection()),
      ZV = fV.eyeChunk,
      cV = this.uniformInts;
    for (let bV = 0; bV < 3; bV++) cV[bV] = ZV[bV], cV[4 + bV] = SV[bV];
    this.entitiesThisFrame = null !== this.entities && pV.sunShadow, this.entitiesThisFrame && Lt(this.uniformFloats, 8, XV, jV), null !== this.volumeHolds && (this.castersWritten || rZ(jV, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(SV, jV, ZV)
  }
  markStale(VV) {
    const XV = this.staleNear,
      PV = rP,
      tV = [VV.i * PV, VV.j * PV, VV.k * PV];
    for (let fV = 0; fV < 3; fV++)
      if (tV[fV] + PV <= XV[fV] - PV || tV[fV] >= XV[fV] + Yt.r[fV] + PV) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const pV = this.stale;
    for (let fV = 0; fV < pV.length; fV += 4)
      if (pV[fV] === VV.i && pV[fV + 1] === VV.j && pV[fV + 2] === VV.k) return void(pV[fV + 3] = this.swept);
    if (16 === pV.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    pV.push(VV.i, VV.j, VV.k, this.swept)
  }
  writeStale() {
    const VV = this.swept,
      XV = this.stale;
    this.staleAll && VV - this.staleAllSwept >= Yt.j && (this.staleAll = !1, XV.length = 0);
    let PV = 0;
    for (let pV = 0; pV < XV.length; pV += 4)
      if (VV - XV[pV + 3] < Yt.j) {
        for (let VV = 0; VV < 4; VV++) XV[PV + VV] = XV[pV + VV];
        PV += 4
      } XV.length = PV;
    const tV = this.uniformInts;
    tV[3] = this.staleAll ? 5 : PV / 4;
    for (let pV = 0; pV < 4; pV++)
      for (let VV = 0; VV < 3; VV++) tV[16 + 4 * pV + VV] = 4 * pV < PV ? XV[4 * pV + VV] * rP : 0
  }
  writeUniform() {
    const VV = this.uniformInts;
    let XV = this.uniformWritten;
    if (XV) {
      let PV = !0;
      for (let tV = 0; tV < VV.length && PV; tV++) PV = VV[tV] === XV[tV];
      if (PV) return
    }
    XV ??= this.uniformWritten = new Int32Array(VV.length), XV.set(VV), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(VV) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, VV)
  }
  computeVolume(VV, XV, PV) {
    const tV = this.buildVolumePass();
    if (!tV) return void(this.volumeHolds = null);
    const pV = (0, Yt.u)(this.volumeHolds, VV);
    this.volumeHolds = VV;
    const fV = 1 === pV.length && pV[0].size.every(((VV, XV) => VV === Yt.r[XV])),
      IV = this.sweptChunk,
      SV = this.sweptLight,
      gV = XV[0] !== SV[0] || XV[1] !== SV[1] || XV[2] !== SV[2],
      jV = PV[0] !== IV[0] || PV[1] !== IV[1] || PV[2] !== IV[2],
      ZV = gV && rZ(XV, SV);
    if ((fV || this.written || jV || ZV) && (this.fastLeft = Yt.j), fV || this.written || gV || jV) {
      this.written = !1;
      for (let VV = 0; VV < 3; VV++) IV[VV] = PV[VV], SV[VV] = XV[VV];
      this.sweepLeft = fV ? 0 : Yt.j
    }
    if (fV ? this.swept += Yt.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, pV.push(...(0, Yt.A)(VV, this.slice)), this.slice = (this.slice + 1) % Yt.j, this.swept++), 0 === pV.length) return;
    const cV = (0, Yt.C)(this.workData, XV, pV);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const bV = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      kV = bV.beginComputePass({
        label: "sun-shadow-volume"
      });
    kV.setPipeline(tV.pipeline), kV.setBindGroup(lt.group, tV.bindGroup), kV.dispatchWorkgroups(Math.ceil(cV / Yt.l)), kV.end(), this.device.queue.submit([bV.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const VV = lt,
      XV = GPUShaderStage.COMPUTE,
      PV = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: VV.uniform,
          visibility: XV,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: VV.Hb,
          visibility: XV,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: VV.special,
          visibility: XV,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: VV.work,
          visibility: XV,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: VV.volume,
          visibility: XV,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      tV = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: PV,
        entries: [{
          binding: VV.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: VV.Hb,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: VV.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: VV.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: VV.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [PV]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: Et()
        }),
        entryPoint: "main"
      }
    }).then((VV => {
      this.volumePass = {
        pipeline: VV,
        bindGroup: tV
      }
    }), (VV => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(VV)}`)
    })), null
  }
  start(VV) {
    if (this.window) return this.window;
    const XV = (VV, XV) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * VV, XV)
    };
    this.casters = new UZ(((VV, PV) => {
      this.castersWritten = !0, XV(VV, PV)
    }), WZ);
    const PV = new OZ(this.casters, ((VV, XV) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * VV, XV)
    }), XV);
    PV.encoded = VV => {
      this.markStale(VV)
    };
    const tV = VV => {
      PV.chunkAdded(VV)
    };
    return VV.uc.on("chunkAdded", tV), this.stopWindow = () => {
      VV.uc.removeListener("chunkAdded", tV)
    }, this.window = PV, PV
  }
}
var aZ = PV(41687),
  iZ = PV(41695);
const zZ = 0,
  uZ = 3,
  vZ = 4,
  DZ = 5;

function BZ(VV, XV, PV, tV) {
  VV.drawOffset(XV, tV + zZ), XV[tV + uZ] = VV.drawTime(), PV[tV + vZ] = VV.ring.drawStart(), PV[tV + DZ] = VV.ring.drawCount()
}
const QZ = `\n${Cp}\n\nconst MAX_STOPS = ${iZ.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${iZ.c/4}>,\n\tcolor1: array<vec4f, ${iZ.c}>,\n\tcolor2: array<vec4f, ${iZ.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${iZ.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${iZ.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var oZ = PV(55393);
class hZ {
  constructor(VV, XV, PV, tV) {
    this.device = VV, this.system = XV, this.frameIndex = PV, this.bindings = tV, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, oZ.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (VV, XV) => {
      this.device.queue.writeBuffer(this.ring, VV * iZ.d * 4, this.system.ring.records, VV * iZ.d, (XV - VV) * iZ.d)
    };
    const {
      name: pV
    } = XV;
    this.ring = VV.createBuffer({
      label: `particles-${pV}`,
      size: XV.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = VV.createBuffer({
      label: `particles-uniforms-${pV}`,
      size: 4 * iZ.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(VV) {
    const XV = (0, oZ.d)(this.system, this.uniformBits, VV);
    XV && (this.uniformBits = XV, this.device.queue.writeBuffer(this.uniforms, 0, XV))
  }
  bind() {
    const {
      system: VV
    } = this, XV = this.texture;
    (0, oZ.m)(VV, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${VV.name}`,
      size: [iZ.i, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * iZ.i
    }, [iZ.i, 1]));
    const PV = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === XV.view && this.boundSampler === XV.sampler && this.boundRamp === PV || (this.boundView = XV.view, this.boundSampler = XV.sampler, this.boundRamp = PV, this.bindGroup = this.device.createBindGroup({
      label: `particles-${VV.name}`,
      layout: this.bindings.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.uniforms
        }
      }, {
        binding: 1,
        resource: {
          buffer: this.ring
        }
      }, {
        binding: 2,
        resource: XV.sampler
      }, {
        binding: 3,
        resource: XV.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: PV
      }]
    }))
  }
  destroy() {
    var VV;
    this.ring.destroy(), this.uniforms.destroy(), null === (VV = this.ramp) || void 0 === VV || VV.destroy()
  }
}
class qZ {
  constructor(VV, XV) {
    this.device = VV, this.resources = XV, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, aX.c)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (VV, XV) => (this.bindTarget(XV), {
        renderable: this.renderable,
        pipeline: rX(this.device, XV),
        draw: VV => XV === this.preparedTarget ? this.draw(VV) : 0
      })
    }
  }
  rebind(VV) {
    this.device = VV, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [XV, PV] of this.systems) {
      const tV = new hZ(VV, XV, PV.frameIndex, this.bindings),
        pV = XV.ring.drawCount();
      pV > 0 && tV.upload(0, pV), this.systems.set(XV, tV)
    }
  }
  build() {
    const {
      device: VV
    } = this, XV = VV.createBindGroupLayout({
      label: "particles-system",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: 1,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "read-only-storage"
        }
      }, {
        binding: 2,
        visibility: GPUShaderStage.FRAGMENT,
        sampler: {
          type: "filtering"
        }
      }, {
        binding: 3,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: 4,
        visibility: GPUShaderStage.FRAGMENT,
        sampler: {
          type: "filtering"
        }
      }, {
        binding: 5,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "float"
        }
      }]
    });
    this.frameLayout = VV.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = VV.createPipelineLayout({
      bindGroupLayouts: [lX(VV), XV, this.frameLayout]
    }), this.module = VV.createShaderModule({
      label: "particles",
      code: QZ
    });
    const PV = VV.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    VV.queue.writeTexture({
      texture: PV
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: XV,
      rampSampler: VV.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: PV.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get ygV() {
    return this.systems.size
  }
  reset() {
    for (const VV of this.systems.keys()) VV.reset()
  }
  describePendingWork() {
    return (0, aZ.g)(this.systems.keys(), "Lite")
  }
  gR(VV, XV) {
    const PV = new aZ.c(VV, XV, this);
    return this.systems.set(PV, new hZ(this.device, PV, this.allocateFrameIndex(), this.bindings)), PV
  }
  fPV(VV, XV) {
    for (const PV of this.systems.keys()) PV.fPV(VV, XV)
  }
  canDraw(VV) {
    const XV = this.systems.get(VV),
      PV = VV.texture ? this.resources.boundTexture(VV.texture) : null;
    if (!XV || !PV || !this.targetPipelines) return !1;
    if (XV.texture = PV, XV.pipelines.length = 0, !pX(VV.blendMode)) return this.warnOnce(`blend:${VV.blendMode}`, `particle blend mode ${VV.blendMode} is not drawn (${VV.name})`), !0;
    const tV = (0, NV.m)(VV.blendMode);
    for (const pV of tV) {
      const VV = this.pipelineFor(pV);
      if (!1 === VV) return XV.pipelines.length = 0, !0;
      VV && XV.pipelines.push(VV)
    }
    return XV.pipelines.length === tV.length
  }
  disposeStopped(VV) {
    VV.dispose()
  }
  remove(VV) {
    const XV = this.systems.get(VV);
    XV && (this.systems.delete(VV), XV.destroy(), this.freeFrameIndices.push(XV.frameIndex))
  }
  prepare(VV) {
    const XV = VV.animationRatio || 1;
    WX(this.renderable._worldCenter, VV, OX), this.preparedTarget = this.target, this.draws.length = 0;
    let PV = 0;
    for (const tV of this.systems.values()) {
      const VV = tV.system;
      if (!VV.animateIfActive(XV)) continue;
      if (VV.ring.takeUploads(tV.upload), !VV.hasLiveParticles() || 0 === tV.pipelines.length) continue;
      tV.writeUniforms(this.warnOnce), tV.bind();
      const pV = 64 * tV.frameIndex;
      tV.count = VV.ring.drawCount(), BZ(VV, this.frameData, this.frameBits, pV), PV = Math.max(PV, pV + 64), this.draws.push(tV)
    }
    PV > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, PV)
  }
  draw(VV) {
    let XV = 0,
      PV = null;
    for (const tV of this.draws) {
      VV.setBindGroup(1, tV.bindGroup), VV.setBindGroup(2, this.frameBindGroup, [256 * tV.frameIndex]);
      for (const pV of tV.pipelines) pV !== PV && (VV.setPipeline(pV), PV = pV), VV.draw(4, tV.count), XV++
    }
    return XV
  }
  bindTarget(VV) {
    this.target = VV;
    const XV = `${VV._colorFormat}|${VV._depthStencilFormat}|${VV._depthCompare}|${VV._sampleCount}`;
    let PV = this.pipelines.get(XV);
    PV || (PV = new Map, this.pipelines.set(XV, PV)), this.targetPipelines = PV
  }
  pipelineFor(VV) {
    var XV;
    const PV = this.targetPipelines,
      tV = PV.get(VV);
    if (void 0 !== tV) return tV;
    PV.set(VV, null);
    const pV = this.target,
      fV = VV === NV.b,
      IV = null !== (XV = pV._depthCompare) && void 0 !== XV ? XV : EX,
      {
        device: SV
      } = this;
    return SV.createRenderPipelineAsync({
      label: `particles-${VV}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: eX({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: fV ? 1 : 0
        }
      }, pV, fX((0, NV.j)(VV))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: pV._depthStencilFormat ? {
        format: pV._depthStencilFormat,
        depthCompare: IV,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: pV._sampleCount
      }
    }).then((XV => {
      PV.set(VV, XV)
    }), (XV => {
      PV.set(VV, !1), console.error("Lite particle pipeline failed", XV), ZX(SV, "particles", `blend-${VV}`, XV)
    })), null
  }
  allocateFrameIndex() {
    const VV = this.freeFrameIndices.pop();
    if (void 0 !== VV) return VV;
    const XV = this.nextFrameIndex++;
    if (64 * (XV + 1) > this.frameData.length) {
      const VV = new Float32Array(2 * this.frameData.length);
      VV.set(this.frameData), this.frameData = VV, this.frameBits = new Uint32Array(VV.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return XV
  }
  createFrameBuffer() {
    return this.device.createBuffer({
      label: "particles-frames",
      size: this.frameData.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  createFrameBindGroup() {
    return this.device.createBindGroup({
      label: "particles-frames",
      layout: this.frameLayout,
      entries: [{
        binding: 0,
        resource: {
          buffer: this.frameBuffer,
          size: 32
        }
      }]
    })
  }
}
class GZ {
  constructor(VV, XV, PV, tV, pV) {
    this.lite = VV, this.canvas = XV, this.info = PV, this.resources = pV, this.UfV = !1, this.needPOTTextures = !1, this.gXV = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = XV.width, this.renderHeight = XV.height, this.caps = {
      maxTextureSize: tV.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: tV.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(VV) {
    this.lite = VV, (0, oV.t)(VV, this.renderWidth, this.renderHeight)
  }
  getRenderWidth() {
    return this.renderWidth
  }
  getRenderHeight() {
    return this.renderHeight
  }
  getHardwareScalingLevel() {
    return 1
  }
  setSize(VV, XV) {
    if (this.renderWidth === VV && this.renderHeight === XV) return !1;
    const PV = this.renderWidth,
      tV = this.renderHeight;
    this.renderWidth = VV, this.renderHeight = XV;
    const pV = this.lite;
    if (null === pV) return !0;
    try {
      (0, oV.t)(pV, VV, XV)
    } catch (fV) {
      if (fV instanceof DOMException && "InvalidStateError" === fV.name) {
        this.renderWidth = PV, this.renderHeight = tV;
        try {
          (0, oV.t)(pV, PV, tV)
        } catch {
          this.canvas.width = PV, this.canvas.height = tV
        }
        return console.warn("WebGPU could not allocate render targets for resize", VV, XV, fV.message), !1
      }
      throw fV
    }
    return !0
  }
  resize() {}
  getRenderingCanvas() {
    return this.canvas
  }
  getInfo() {
    return this.info
  }
  LO() {
    const VV = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : VV - this.lastFrameTime, this.lastFrameTime = VV
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(VV, XV) {
    const PV = document.createElement("canvas");
    return PV.width = VV, PV.height = XV, PV
  }
  cXV(VV, XV) {
    var PV;
    return null !== (PV = this.resources.cXV.get(VV)) && void 0 !== PV ? PV : new bX(this.resources, VV, XV)
  }
  atlasArrays(VV) {
    return this.resources.atlasArrays(VV)
  }
}
class JZ {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(VV) {
    this.fov = VV.fov, this.nearPlane = VV.near, this.farPlane = VV.far;
    const XV = VV.worldMatrix;
    for (let PV = 0; PV < 16; PV++)
      if (this.worldMatrix[PV] !== XV[PV]) return this.worldMatrix.set(XV), void this.worldMatrixVersion++
  }
}
class NZ {
  constructor(VV, XV, PV, tV) {
    this.canvas = XV, this.options = PV, this.MtV = void 0, this.backendName = "WebGPU (Lite)", this.rXV = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new JZ, this.lastFrameTime = 0, this.engine = void 0, this.RT = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Fc = null, this.firstTerrain = null, this.trialFrames = 0, this.install(VV);
    const {
      resources: pV,
      meshes: fV
    } = VV;
    this.resources = pV, this.particles = VV.particles, this.MtV = new GZ(VV.engine, XV, tV, VV.device.limits, pV), (0, KV.C)({
      Zg: VV => {
        aV(VV) && pV.textureSlot(VV)
      },
      loaded: VV => aV(VV) ? pV.textureLoaded(VV) : null,
      canvasUpdated: (VV, XV, PV) => {
        aV(VV) && pV.canvasUpdated(VV, XV, PV)
      }
    }), this.rXV = fV.rXV, this.modelMeshes = fV.modelMeshes
  }
  get gpuDevice() {
    return this.device
  }
  get deviceLost() {
    return this.refusals.deviceLost
  }
  get terrain() {
    return this.liteTerrain
  }
  install(VV) {
    this.engine = VV.engine, this.RT = VV.RT, this.sceneTask = VV.sceneTask, this.device = VV.device, this.liteTerrain = VV.terrain, this.meshes = VV.meshes, this.sunShadow = VV.sunShadow, this.shaderPackSky = VV.shaderPackSky;
    const XV = new GV(VV.device.lost);
    this.refusals = XV, XV.deviceLost.then((() => {
      var XV;
      XV = VV.device, gX.add(XV)
    })), VV.RT.camera = this.camera
  }
  async rebuild() {
    var VV, XV, PV, tV, pV;
    const fV = await yZ();
    this.halted = !0, this.liteTerrain.retire(), null === (VV = this.sunShadow) || void 0 === VV || VV.dispose(), this.MtV.detach();
    try {
      (0, hV.d)(this.engine)
    } catch (ZV) {
      console.warn("Lite: disposing the lost device's engine threw", ZV)
    }
    const IV = {
        width: this.MtV.renderWidth,
        height: this.MtV.renderHeight
      },
      SV = await xZ(this.canvas, this.options, IV, fV),
      gV = YX(SV),
      jV = HZ(gV);
    try {
      this.resources.rebind(SV, gV), this.particles.rebind(gV), this.rXV.dropSteady();
      const VV = {
          resources: this.resources,
          particles: this.particles,
          rXV: this.rXV,
          modelMeshes: this.modelMeshes
        },
        XV = await mZ(SV, gV, this.options, VV),
        PV = jV();
      if (null !== PV) throw new Error(`WebGPU device lost while Lite was rebuilding (${PV.reason}): ${PV.message}`);
      const {
        r: tV,
        g: pV,
        b: fV
      } = this.RT.clearColor;
      this.install(XV), this.setClearColour(tV, pV, fV), this.MtV.rebind(SV)
    } catch (ZV) {
      throw gV.destroy(), ZV
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (XV = this.Fc) || void 0 === XV || XV.resize(), null === (PV = this.Fc) || void 0 === PV || null === (tV = PV.rb) || void 0 === tV || null === (pV = tV.HO) || void 0 === pV || pV.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((VV, XV) => {
      this.firstTerrain = {
        drawn: VV,
        failed: XV
      }
    }))
  }
  get castsEntitySunShadows() {
    var VV, XV;
    return null !== (VV = null === (XV = this.sunShadow) || void 0 === XV ? void 0 : XV.tracesEntities) && void 0 !== VV && VV
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(VV) {
    this.Fc = VV, this.modelMeshes.attach(VV.model, VV.sceneMirror);
    const XV = VV.RT;
    this.setClearColour(XV.clearColor.r, XV.clearColor.g, XV.clearColor.b), XV.draw = () => {
      this.drawFrame(VV, XV)
    }
  }
  get Cc() {
    return !this.refusals.lost && !this.halted
  }
  render(VV) {
    if (this.Cc) {
      try {
        this.MtV.LO(), VV.RT.render()
      } catch (XV) {
        throw this.refusals.frameFailed(XV), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(XV), this.firstTerrain = null), XV
      }
      this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
    }
  }
  lastFrameDrawCalls() {
    return this.engine.drawCallCount
  }
  skyProgramName() {
    return this.meshes.earthSkyDraws.skyProgramName()
  }
  describePendingWork() {
    var VV, XV, PV, tV;
    const pV = [...this.particles.describePendingWork(), ...null !== (VV = null === (XV = this.sunShadow) || void 0 === XV ? void 0 : XV.describePendingWork()) && void 0 !== VV ? VV : []],
      fV = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (PV = this.terrain.sceneDepth) && void 0 !== PV && PV.compiling ? 1 : 0) + (null !== (tV = this.terrain.shadowMask) && void 0 !== tV && tV.compiling ? 1 : 0);
    fV > 0 && pV.push(`${fV} Lite pipelines compiling`);
    const IV = this.terrain.buffersAwaitingVerdict;
    IV > 0 && pV.push(`${IV} Lite terrain buffers awaiting their out-of-memory verdict`);
    const SV = this.resources.texturesLoading;
    return SV > 0 && pV.push(`${SV} Lite textures loading`), pV
  }
  prepareTexture(VV) {
    return null !== this.resources.boundTexture(VV) || this.resources.textureFailed(VV)
  }
  drawFrame(VV, XV) {
    var PV, tV, pV, fV, IV, SV, gV;
    const jV = aj(VV);
    this.camera.copyFromView(jV), this.setClearColour(jV.clearColour[0], jV.clearColour[1], jV.clearColour[2]), null === (PV = this.sunShadow) || void 0 === PV || PV.prepare(VV.rb, jV.eye, null !== (tV = VV.rb.sL) && void 0 !== tV ? tV : null), this.shaderPackSky.prepare(jV, VV.model.earthSky, VV.model.skyCube, null !== (pV = VV.rb.sL) && void 0 !== pV ? pV : null), this.terrain.prepare(VV, jV), null === (fV = this.terrain.sceneDepth) || void 0 === fV || fV.setPlanes(jV.near, jV.far), null === (IV = this.terrain.shadowMask) || void 0 === IV || IV.prepare(jV), Lj(this.sceneTask), this.meshes.prepare(XV, jV, VV.model.earthSky, null !== (SV = VV.rb.sL) && void 0 !== SV ? SV : null), this.particles.prepare(jV);
    const ZV = performance.now();
    this.resources.flushUploads(), null === (gV = this.sunShadow) || void 0 === gV || gV.traceEntities(this.meshes);
    try {
      (0, oV.q)(this.engine, this.lastFrameTime > 0 ? ZV - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = ZV, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(ZV), this.firstTerrain = null)
  }
  setClearColour(VV, XV, PV) {
    const tV = this.RT.clearColor;
    tV.r = VV, tV.g = XV, tV.b = PV, tV.a = 1
  }
}

function RZ(VV) {
  const XV = {};
  for (const PV in VV.limits) {
    const tV = VV.limits[PV];
    "number" === typeof tV && (XV[PV] = tV)
  }
  return XV
}
const MZ = "WebGPU device lost while Lite was starting";
async function AZ(VV, XV) {
  const PV = await yZ(),
    tV = PV.info,
    pV = {
      vendor: (null === tV || void 0 === tV ? void 0 : tV.vendor) || "unknown vendor",
      renderer: (null === tV || void 0 === tV ? void 0 : tV.architecture) || "unknown renderer",
      version: (null === tV || void 0 === tV ? void 0 : tV.description) || "unknown version"
    };
  VV.style.background = "black";
  const fV = await xZ(VV, XV, XV.bufferSize, PV),
    IV = YX(fV),
    SV = HZ(IV);
  try {
    const PV = new NZ(await mZ(fV, IV, XV, null), VV, XV, pV),
      tV = SV();
    if (null !== tV) {
      const {
        reason: VV,
        message: XV
      } = tV;
      throw Object.assign(new Error(`${MZ} (${VV}): ${XV}`), {
        fallbackReason: MZ
      })
    }
    return PV
  } catch (gV) {
    throw IV.destroy(), null === SV() ? gV : (0, kj.f)(gV, "device")
  }
}
async function yZ() {
  const VV = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!VV) throw (0, kj.f)(new Error("No WebGPU adapter"), "no_adapter");
  return VV
}
async function xZ(VV, XV, PV, tV) {
  let pV;
  try {
    pV = await (0, oV.e)(VV, {
      msaaSamples: XV.eJ ? 4 : 1,
      requiredLimits: RZ(tV),
      alphaMode: "premultiplied"
    })
  } catch (IV) {
    throw (0, kj.f)(IV, "#47" === (null === (fV = IV) || void 0 === fV ? void 0 : fV.message) ? "no_adapter" : "device")
  }
  var fV;
  return null !== PV && (0, oV.t)(pV, PV.width, PV.height), pV
}

function HZ(VV) {
  let XV = null;
  return VV.lost.then((VV => {
    XV = VV, console.error(`WebGPU device lost (${VV.reason}): ${VV.message}`)
  })), () => XV
}
async function mZ(VV, XV, PV, tV) {
  var pV, fV;
  let {
    sceneDepth: IV,
    sunShadow: SV
  } = PV;
  const gV = (0, qV.d)(VV),
    jV = null !== (pV = null === tV || void 0 === tV ? void 0 : tV.resources) && void 0 !== pV ? pV : new Zj(VV, XV),
    ZV = new kZ(XV),
    cV = new Rg(XV, jV, (VV => function(VV, XV) {
      for (const tV of UX(VV)) {
        var PV;
        if (tV._targetSignature === XV) return null !== (PV = tV._sceneBG) && void 0 !== PV ? PV : null
      }
      return null
    }(gV, VV)), null === tV || void 0 === tV ? void 0 : tV.rXV, null === tV || void 0 === tV ? void 0 : tV.modelMeshes),
    bV = null !== (fV = null === tV || void 0 === tV ? void 0 : tV.particles) && void 0 !== fV ? fV : new qZ(XV, jV);
  for (const wV of function(VV, XV, PV) {
      return [XV.opaqueRenderable, VV.opaqueRenderable, VV.skyLastRenderable, PV.renderable, XV.transparentRenderable, VV.transparentRenderable, VV.frontRenderable]
    }(cV, ZV, bV)) sX(gV, wV);
  ! function(VV, XV) {
    VV._prePasses.push({
      execute: VV => (XV(VV), 0)
    })
  }(gV, (VV => {
    cV.encodeEarthSkyLut(VV)
  }));
  const kV = function(VV) {
    for (const XV of UX(VV))
      if ("RT" === XV.name) return XV;
    throw new Error("Lite: the scene has no render task named scene")
  }(gV);
  IV && ZV.installSceneDepth(kV, VV);
  const LV = SV ? new dZ(XV, SV.entities) : null;
  ZV.sunShadow = LV, LV && null !== SV && void 0 !== SV && SV.entities && (ZV.shadowMask = new Rj(XV, kV, VV, ZV)), cV.sunShadow = LV;
  const TV = new eS(XV, jV);
  return ZV.shaderPackSky = TV, cV.shaderPackSky = TV, await (0, qV.f)(gV), {
    engine: VV,
    RT: gV,
    sceneTask: kV,
    device: XV,
    terrain: ZV,
    meshes: cV,
    sunShadow: LV,
    shaderPackSky: TV,
    resources: jV,
    particles: bV
  }
}
}, 39081: (VV, XV, PV) => {
  PV.d(XV, {
    C: () => IV,
    F: () => sV,
    I: () => wV,
    M: () => nV,
    P: () => eV,
    d: () => pV,
    g: () => tV,
    h: () => TV,
    j: () => kV,
    l: () => YV,
    n: () => ZV,
    q: () => cV,
    r: () => fV,
    u: () => jV,
    v: () => SV,
    z: () => gV
  });
  const tV = 3,
    pV = 0,
    fV = 1,
    IV = 2,
    SV = {
      uniform: 3,
      Hb: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    gV = 10,
    jV = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    ZV = {
      texture: 14,
      sampler: 15
    },
    cV = 256,
    bV = "BloxdPackInputs",
    kV = "bloxdPackInputs",
    LV = [{
      name: "seconds",
      type: "f32",
      offset: 0
    }, {
      name: "lit",
      type: "u32",
      offset: 4
    }, {
      name: "renderOffset",
      type: "vec3i",
      offset: 16
    }, {
      name: "sunDirection",
      type: "vec3f",
      offset: 32
    }, {
      name: "eyePosition",
      type: "vec3f",
      offset: 48
    }, {
      name: "shadowDirection",
      type: "vec3f",
      offset: 64
    }],
    TV = 80;

  function wV() {
    const VV = LV.map((VV => {
        let {
          name: XV,
          type: PV
        } = VV;
        return `    ${XV}: ${PV},\n`
      })).join(""),
      XV = `@group(${tV})`,
      PV = ZV;
    return `struct ${bV} {\n${VV}}\n${XV} @binding(${pV}) var<uniform> ${kV}: ${bV};\n${XV} @binding(${PV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${XV} @binding(${PV.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function nV() {
    const VV = new Uint8Array(cV * cV * 4);
    for (let XV = 0; XV < VV.length; XV++) {
      let PV = XV ^ XV >>> 16;
      PV = Math.imul(PV, 2146121005), PV ^= PV >>> 15, PV = Math.imul(PV, 2221713035), VV[XV] = (PV ^ PV >>> 16) >>> 24
    }
    return VV
  }

  function eV(VV, XV) {
    const PV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, TV),
      [tV, pV, fV, IV, SV, gV] = LV;
    PV.setFloat32(tV.offset, XV.seconds, !0), PV.setUint32(pV.offset, XV.lit ? 1 : 0, !0);
    for (let jV = 0; jV < 3; jV++) PV.setInt32(fV.offset + 4 * jV, XV.renderOffset[jV], !0), PV.setFloat32(IV.offset + 4 * jV, XV.sunDirection[jV], !0), PV.setFloat32(SV.offset + 4 * jV, XV.eyePosition[jV], !0), PV.setFloat32(gV.offset + 4 * jV, XV.shadowDirection[jV], !0)
  }

  function sV(VV) {
    const XV = new Uint32Array(Math.max(1, VV.length));
    return VV.forEach(((VV, PV) => {
      let {
        id: tV,
        rotation: pV
      } = VV;
      XV[PV] = 65535 & tV | (3 & pV) << 16
    })), XV
  }
  const YV = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);