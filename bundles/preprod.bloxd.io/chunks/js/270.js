export const id = 270;
export const ids = [270];
export const modules = {
  56688: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      f: () => nU,
      j: () => pU,
      k: () => dU
    });
    var tU = FU(40512),
      aU = FU(42080),
      gU = FU(42078);

    function pU(UU, uU, FU, tU) {
      const aU = gU.w;
      uU.fill(0), UU.gravity.toArray(uU, aU.gravity), UU.colorDead.toArray(uU, aU.colorDead), FU[aU.ramp] = UU.useRampGradients ? 1 : 0;
      const pU = UU.getColorGradients(),
        nU = WU(UU, pU, "colour", tU);
      FU[aU.colorCount] = nU;
      for (let gU = 0; gU < nU; gU++) {
        var NU;
        const UU = pU[KU(pU, gU)];
        uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
      }
      const dU = UU.getVelocityGradients(),
        AU = WU(UU, dU, "Re", tU);
      FU[aU.velocityCount] = AU;
      for (let gU = 0; gU < AU; gU++) qU(uU, aU.Re + 4 * gU, dU[KU(dU, gU)]);
      const oU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
        xU = WU(UU, oU, "colour remap", tU);
      FU[aU.remapCount] = xU;
      for (let gU = 0; gU < xU; gU++) qU(uU, aU.remap + 4 * gU, oU[KU(oU, gU)])
    }

    function nU() {
      return {
        key: [],
        texels: new Uint8Array(4 * gU.k)
      }
    }
    const NU = [];

    function dU(UU, uU) {
      return AU(UU, NU), !bU(NU, uU.key) && (uU.key.length = 0, uU.key.push(...NU), uU.key.length > 0 && function(UU, uU) {
        for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
          tU.Color3.LerpToRef(UU.color, uU.color, FU, oU)
        })), uU[4 * FU] = 255 * oU.r, uU[4 * FU + 1] = 255 * oU.g, uU[4 * FU + 2] = 255 * oU.b, uU[4 * FU + 3] = 255
      }(UU.getRampGradients(), uU.texels), !0)
    }

    function AU(UU, uU) {
      uU.length = 0;
      const FU = UU.useRampGradients ? UU.getRampGradients() : null;
      if (null !== FU && void 0 !== FU && FU.length) {
        uU.push(FU.length);
        for (const UU of FU) uU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
      }
    }
    const oU = new tU.Color3;

    function WU(UU, uU, FU, tU) {
      return uU ? uU.length > gU.e ? (tU(`particleStops:${FU}`, `GPU particles use the first 2 and last ${gU.e-2} of more than ${gU.e} ${FU} gradient stops (${UU.name})`), gU.e) : uU.length : 0
    }

    function KU(UU, uU) {
      return uU < 2 || UU.length <= gU.e ? uU : UU.length - gU.e + uU
    }
    const xU = new Float32Array(gU.o),
      LU = new Uint32Array(xU.buffer);

    function eU(UU, uU, FU) {
      return pU(UU, xU, LU, FU), uU && bU(LU, uU) ? null : LU.slice()
    }

    function bU(UU, uU) {
      if (UU.length !== uU.length) return !1;
      for (let FU = 0; FU < UU.length; FU++)
        if (UU[FU] !== uU[FU]) return !1;
      return !0
    }

    function qU(UU, uU, FU) {
      var tU;
      UU[uU] = FU.gradient, UU[uU + 1] = FU.factor1, UU[uU + 2] = null !== (tU = FU.factor2) && void 0 !== tU ? tU : FU.factor1
    }
  },
  44905: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = uU * uU * 4,
        aU = UU[0].layers,
        gU = aU * (UU.length - 1) + UU[UU.length - 1].layers,
        pU = new Uint8Array(gU * tU);
      UU.forEach(((uU, FU) => {
        const gU = FU + 1 < UU.length ? Math.min(uU.layers, aU) : uU.layers;
        pU.set(new Uint8Array(uU.pixels.buffer, uU.pixels.byteOffset, gU * tU), FU * aU * tU)
      }));
      const nU = Math.max(1, Math.min(gU, FU || gU));
      if (nU === gU) return [{
        pixels: pU,
        layers: gU
      }];
      const NU = [];
      for (let dU = 0; dU < gU; dU += nU) {
        const UU = Math.min(gU, dU + nU);
        NU.push({
          pixels: pU.slice(dU * tU, UU * tU),
          layers: UU - dU
        })
      }
      return NU
    }
    FU.d(uU, {
      c: () => tU,
      d: () => gU
    });
    const aU = new WeakMap;

    function gU(UU, uU, FU) {
      var tU, gU;
      const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
      aU.set(UU, pU);
      const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
      pU.set(uU[0], nU);
      const NU = nU.find((UU => UU.urls.length === uU.length && UU.urls.every(((UU, FU) => UU === uU[FU]))));
      if (NU) return NU.built;
      const dU = {
        urls: [...uU],
        built: FU()
      };
      return nU.push(dU), dU.built.catch((() => {
        nU.splice(nU.indexOf(dU), 1)
      })), dU.built
    }
  },
  56686: (UU, uU, FU) => {
    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const uU = new Set;
      return (FU, tU) => {
        uU.has(FU) || (uU.add(FU), console.warn(UU + tU))
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  56737: (UU, uU, FU) => {
    FU.d(uU, {
      createLiteRendererAsync: () => VA,
      liteBabylonBackend: () => BU,
      setPipelineFailureHook: () => nu
    });
    var tU = FU(40512),
      aU = FU(40837),
      gU = FU(41226),
      pU = FU(40574),
      nU = FU(41240);
    class NU extends nU.b {
      constructor() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        super(...uU), this.color = new tU.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: uU[0].vY().getUniqueId(),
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
          needAlphaBlendingForMesh: UU => UU.visibility < 1 || UU.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const dU = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      AU = UU => 1 << dU.indexOf(UU),
      oU = AU("VERTEXCOLOR"),
      WU = AU("INSTANCES"),
      KU = AU("THIN_INSTANCES"),
      xU = AU("INSTANCESCOLOR"),
      LU = AU("FOG"),
      eU = AU("LITE_FRONT_LAYER");

    function bU(UU, uU, FU, tU) {
      let aU = 0;
      return UU.isVerticesDataPresent("color") && (aU |= oU), "none" !== uU && (aU |= WU), "thin" === uU && (aU |= KU, UU.isVerticesDataPresent("instanceColor") && (aU |= xU)), tU.fogEnabled && UU.applyFog && 0 !== tU.fogMode && (aU |= LU), FU >= 1 && (aU |= eU), aU
    }

    function qU(UU, uU) {
      UU.updateColor4("color", uU.color, uU.alpha)
    }
    var CU = FU(41163),
      vU = FU(40655);
    var iU = FU(40584),
      sU = FU(40530),
      GU = FU(41146),
      PU = FU(41154),
      hU = FU(40563),
      EU = FU(40570),
      yU = FU(40577);
    const cU = sU.c.GLSL;
    class zU {
      constructor(UU, uU) {
        this.name = UU, this.de = uU, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.EY = {
          addOnce: UU => {
            this.disposers.push(UU)
          }
        }, this.uniqueId = uU.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      vY() {
        return this.de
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
      needAlphaBlendingForMesh(UU) {
        return (0, hU.X)(this.model, UU.visibility, UU.hasVertexAlpha)
      }
      needAlphaTestingForMesh(UU) {
        return (0, hU.$)(this.model, UU.visibility, UU.hasVertexAlpha)
      }
      dispose() {
        (0, vU.i)(this);
        for (const UU of this.disposers.splice(0)) UU()
      }
      get model() {
        return (0, hU.jb)(this)
      }
    }
    const JU = new WeakSet;

    function SU(UU) {
      return JU.has(UU)
    }

    function ZU(UU) {
      JU.add(UU)
    }
    const jU = {
      create: (UU, uU) => ((0, iU.n)(UU, new zU(UU.name, uU)), EU.d.defines()),
      write: () => {},
      addFeature: (UU, uU) => {
        const FU = UU.mirror;
        uU.feature === PU.f && uU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, hU.hb)(UU)), "BLOXD_LIGHTING" in uU.defines && (0, vU.f)(FU), uU.feature === GU.j && ((0, CU.n)(uU.state, cU), function(UU, uU) {
          const FU = UU.vY().uL();
          setTimeout((() => {
            FU.atlasArrays(uU.sources).then((FU => {
              (0, CU.e)(UU, uU, FU.map((UU => ({
                atlas: UU,
                layers: UU.layers
              }))), FU[0].layerWidth, cU)
            })).catch((UU => {
              console.error("Failed to build the atlas's texture arrays", UU)
            }))
          }))
        }(FU, uU.state))
      },
      texture: (UU, uU, FU) => {
        let {
          data: tU,
          sets: aU
        } = FU;
        var gU;
        (ZU(UU), tU) && (UU.uvSet = null !== (gU = null === aU || void 0 === aU ? void 0 : aU.coordinatesIndex) && void 0 !== gU ? gU : 0, (0, iU.X)(UU.matrix, null !== aU && void 0 !== aU ? aU : {}))
      },
      cube: ZU,
      canvas: (UU, uU, FU) => {
        let {
          width: tU,
          height: aU,
          mipmaps: gU,
          samplingMode: pU = yU.j.trilinear,
          hasAlpha: nU = !1,
          wrap: NU = yU.e.clamp
        } = FU;
        const dU = function(UU) {
            return UU.getContext("2d", {
              willReadFrequently: !0
            }), UU
          }(UU.uL().createCanvas(tU, aU)),
          AU = new yU.m("2d", {
            kind: "canvas",
            width: tU,
            height: aU,
            canvas: dU
          }, {
            samplingMode: pU,
            wrapU: NU,
            wrapV: NU,
            noMipmap: !gU,
            invertY: !0
          });
        return AU.hasAlpha = nU, ZU(AU), AU
      }
    };
    var QU = FU(40676),
      rU = FU(40427);
    class IU {
      constructor(UU, uU, FU) {
        this.engine = UU, this.clearColor = uU, this.ambientColor = FU, this.onBeforeRenderObservable = new rU.c, this.onBeforeCameraRenderObservable = new rU.c, this.onAfterRenderObservable = new rU.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.bJ = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      uL() {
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
      addPendingData(UU) {
        this.pending.push(UU)
      }
      removePendingData(UU) {
        const uU = this.pending.indexOf(UU); - 1 !== uU && this.pending.splice(uU, 1)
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

    function kU() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const BU = {
      egU: kU,
      PdU: (UU, uU) => {
        const FU = new IU(UU.engine, tU.d.FromArray(uU.clearColor), tU.Color3.FromArray(uU.ambientColor));
        (0, pU.b)(jU, FU), UU.de = FU,
          function(UU, uU) {
            const FU = Object.assign((0, QU.h)(UU, "camera"), {
              layerMask: 268435455
            });
            UU.model.nodes.setWorldSource(FU.row, UU.model.view.worldMatrix), UU.camera = uU.activeCamera = FU
          }(UU, FU), (0, aU.j)(UU, ((UU, uU, FU) => (0, gU.i)(UU, uU, FU, nU.b)))
      },
      vdU: () => {},
      setBabylonFog: () => {},
      EdU: kU,
      SdU: () => {},
      linesFromArrays: (UU, uU, FU) => (0, gU.i)(UU, uU, FU, NU),
      Ae: () => {},
      JdU: kU
    };
    var MU = FU(56789),
      XU = FU(56795),
      RU = FU(56807);
    class fU {
      constructor(UU) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const uU = new Promise((UU => {
          this.refused = UU
        }));
        this.deviceLost = Promise.race([UU, uU]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(UU) {
        (function(UU) {
          const {
            name: uU,
            message: FU
          } = null !== UU && void 0 !== UU ? UU : {};
          return "InvalidStateError" === uU && "string" === typeof FU && FU.startsWith("GPUDevice.")
        })(UU) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: UU.message,
          framesRefused: !0
        }))
      }
    }
    var lU = FU(44905),
      OU = FU(42094);

    function TU(UU) {
      return Math.max(4, 4 * Math.ceil(UU / 4))
    }

    function HU(UU, uU, FU, tU) {
      const aU = UU.createBuffer({
        label: tU,
        size: TU(uU.byteLength),
        usage: FU,
        mappedAtCreation: !0
      });
      return new Uint8Array(aU.getMappedRange(), 0, uU.byteLength).set(new Uint8Array(uU.buffer, uU.byteOffset, uU.byteLength)), aU.unmap(), aU
    }

    function mU(UU, uU) {
      return Math.floor(Math.log2(Math.max(UU, uU))) + 1
    }

    function wU(UU, uU, FU, tU, aU, gU) {
      const pU = UU.createTexture({
          label: gU,
          size: {
            width: FU,
            height: tU,
            depthOrArrayLayers: aU
          },
          format: "rgba8unorm",
          mipLevelCount: mU(FU, tU),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        nU = (uU, FU, tU, gU) => {
          UU.queue.writeTexture({
            texture: pU,
            mipLevel: FU
          }, uU, {
            bytesPerRow: 4 * tU,
            rowsPerImage: gU
          }, {
            width: tU,
            height: gU,
            depthOrArrayLayers: aU
          })
        };
      nU(uU, 0, FU, tU);
      let NU = 1;
      for (const dU of function*(UU, uU, FU, tU) {
          let aU = UU,
            gU = uU,
            pU = FU;
          for (; gU > 1 || pU > 1;) {
            const UU = Math.max(1, gU >> 1),
              uU = Math.max(1, pU >> 1),
              FU = new Uint8Array(UU * uU * tU * 4),
              nU = 4 * gU;
            let NU = 0;
            for (let dU = 0; dU < tU; dU++) {
              const tU = dU * nU * pU;
              for (let dU = 0; dU < uU; dU++) {
                const uU = tU + Math.min(2 * dU, pU - 1) * nU,
                  AU = tU + Math.min(2 * dU + 1, pU - 1) * nU;
                for (let tU = 0; tU < UU; tU++) {
                  const UU = 4 * Math.min(2 * tU, gU - 1),
                    pU = 4 * Math.min(2 * tU + 1, gU - 1);
                  for (let tU = 0; tU < 4; tU++) FU[NU++] = aU[uU + UU + tU] + aU[uU + pU + tU] + aU[AU + UU + tU] + aU[AU + pU + tU] + 2 >> 2
                }
              }
            }
            yield {
              data: FU,
              width: UU,
              height: uU
            }, aU = FU, gU = UU, pU = uU
          }
        }(uU, FU, tU, aU)) nU(dU.data, NU++, dU.width, dU.height);
      return pU
    }
    const YU = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function VU(UU) {
      if (UU.startsWith("data:")) {
        const uU = UU.search(/[;,]/);
        return `data:${uU>5?UU.slice(5,uU):""} URL of ${UU.length} characters`
      }
      return UU.length > 80 ? `${UU.slice(0,80)}...` : UU
    }
    async function DU(UU) {
      const uU = await fetch(UU);
      if (!uU.ok) throw new Error(`${VU(UU)}: ${uU.status} ${uU.statusText}`);
      return createImageBitmap(await uU.blob(), YU)
    }
    async function Uu(UU) {
      const uU = await DU(UU),
        FU = new OffscreenCanvas(uU.width, uU.height),
        tU = FU.getContext("2d", {
          willReadFrequently: !0
        });
      if (!tU) throw new Error("No 2D context to decode an image");
      tU.drawImage(uU, 0, 0);
      const {
        data: aU
      } = tU.getImageData(0, 0, uU.width, uU.height);
      return uU.close(), {
        pixels: new Uint8Array(aU.buffer, aU.byteOffset, aU.byteLength),
        width: FU.width,
        height: FU.height
      }
    }

    function uu(UU, uU) {
      return (0, lU.d)(UU, uU.urls, (async () => {
        const FU = await Promise.all(uU.urls.map((async (UU, FU) => {
            var tU, aU, gU, pU, nU;
            return null !== (pU = null !== (aU = null === (gU = uU.pixels) || void 0 === gU ? void 0 : gU[FU]) && void 0 !== aU ? aU : null, nU = uU.layerWidth, tU = null !== pU && void 0 !== pU && pU.byteLength && nU && pU.byteLength % (nU * nU * 4) === 0 ? {
              pixels: pU,
              layerWidth: nU,
              layers: pU.byteLength / (nU * nU * 4)
            } : null) && void 0 !== tU ? tU : await async function(UU) {
              const {
                pixels: uU,
                width: FU
              } = await Uu(UU);
              return {
                pixels: uU,
                layerWidth: FU,
                layers: uU.byteLength / (FU * FU * 4)
              }
            }(UU)
          }))),
          tU = FU[0].layerWidth;
        return (0, lU.c)(FU, tU, UU.limits.maxTextureArrayLayers).map(((FU, aU) => {
          let {
            pixels: gU,
            layers: pU
          } = FU;
          return {
            texture: wU(UU, gU, tU, tU, pU, `atlas-${aU}-${VU(uU.urls[0])}`),
            layerWidth: tU,
            layers: pU
          }
        }))
      }))
    }
    const Fu = new Map([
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
      tu = new Map([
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

    function au(UU) {
      for (const uU of (0, OU.h)(UU))
        if (!tu.has((0, OU.f)(uU))) return !1;
      return !0
    }

    function gu(UU) {
      const uU = tu.get(UU);
      if (!uU) return null;
      const [FU, tU, aU] = uU;
      return {
        srcFactor: Fu.get(FU),
        dstFactor: Fu.get(tU),
        operation: aU
      }
    }
    let pu = null;

    function nu(UU) {
      pu = UU
    }
    const Nu = new WeakSet;

    function du(UU) {
      return Nu.has(UU)
    }

    function Au(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var gU;
      du(UU) || (null === (gU = pu) || void 0 === gU || gU(uU, FU, tU, aU))
    }
    class ou {
      constructor(UU) {
        this.resources = UU, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let uU = 0; uU < 4; uU++) this.inputs[`world${uU}`] = new xu(this.matrixKey, 16 * uU, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(UU, uU) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, UU, !0), uU && this.resources.vertexBufferCreated(this.attributesKey, uU, !0)
      }
    }
    class Wu extends ou {
      constructor(UU, uU, FU) {
        super(UU), this.mesh = uU, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const tU = this.inputs;
        let aU = 0;
        for (const {
            size: pU
          }
          of FU) aU += pU;
        for (const {
            name: pU,
            offset: nU,
            size: NU,
            type: dU
          }
          of FU) tU[pU] = new xu(this.attributesKey, 4 * nU, 4 * aU, NU, !0, dU);
        this.rowStride = aU, UU.VuU.set(uU, this);
        const gU = uU.isVerticesDataPresent;
        uU.isVerticesDataPresent = (UU, FU) => UU in tU || gU.call(uU, UU, FU)
      }
      attach(UU, uU) {
        this.matrices = UU, this.attributes = uU, this.bind(UU, uU), this.mirror(UU, UU.length, UU.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      zFU(UU) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, UU ? 64 * UU : void 0)
      }
      JFU() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(UU, uU) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * UU, 16 * uU)
      }
      attributeRows(UU, uU) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, UU * this.rowStride, uU * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(UU, uU, FU) {
        const tU = this.mesh._thinInstanceDataStorage;
        tU.matrixData = UU, tU.matrixBufferSize = uU, tU.worldMatrices = null, tU.instancesCount = FU
      }
    }
    class Ku extends ou {
      constructor(UU, uU, FU) {
        var tU, aU, gU, pU;
        super(UU), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (tU = null === FU || void 0 === FU ? void 0 : FU.interleavedKinds) && void 0 !== tU ? tU : null, this.offsets = null !== (aU = null === FU || void 0 === FU ? void 0 : FU.interleavedOffsets) && void 0 !== aU ? aU : [], this.rowStride = null !== (gU = null === FU || void 0 === FU ? void 0 : FU.interleavedRowStride) && void 0 !== gU ? gU : 0, null === (pU = this.layout) || void 0 === pU || pU.forEach(((UU, uU) => {
          this.inputs[UU] = new xu(this.attributesKey, 4 * this.offsets[uU], 4 * this.rowStride, FU.strides[UU])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), UU.batchUploads.set(uU, this), uU.EY.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(UU) {
        const uU = this.packedBatch;
        return uU.renderSelf ? 0 === UU ? this.packedSource : uU.instances[UU - 1] : uU.instances[UU]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(UU, uU, FU, tU) {
        const aU = (uU.renderSelf ? 1 : 0) + uU.rows.length;
        if (this.frame = tU, this.count = aU, this.packedSource = UU, this.packedBatch = uU, 0 === aU) return;
        if (UU.getWorldMatrix(), 16 * aU > this.matrices.length) {
          let UU = this.matrices.length / 16;
          for (; UU < aU;) UU *= 2;
          this.matrices = new Float32Array(16 * UU), this.attributes &&= new Float32Array(UU * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let gU = 0;
        uU.renderSelf && this.packRow(gU++, UU, uU.row, FU);
        for (let pU = 0; pU < uU.rows.length; pU++) this.packRow(gU++, uU.instances[pU], uU.rows[pU], FU);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * aU), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, aU * this.rowStride)
      }
      packRow(UU, uU, FU, tU) {
        const aU = this.matrices;
        if (FU < 0) aU.set(uU.getWorldMatrix().m, 16 * UU);
        else
          for (let dU = 0; dU < 16; dU++) aU[16 * UU + dU] = tU[16 * FU + dU];
        const gU = this.attributes;
        if (!gU) return;
        const pU = uU.pD,
          nU = this.layout;
        for (let dU = 0; dU < nU.length; dU++) {
          var NU;
          const uU = null !== (NU = pU[nU[dU]]) && void 0 !== NU ? NU : 0,
            FU = UU * this.rowStride + this.offsets[dU];
          uU.toArray ? uU.toArray(gU, FU) : uU.copyToArray ? uU.copyToArray(gU, FU) : gU[FU] = uU
        }
      }
    }
    class xu {
      constructor(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = UU, this.byteOffset = uU, this.byteStride = FU, this.size = tU, this.instanced = aU, this.type = gU, this.normalized = pU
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
    const Lu = "CANVAS_ALPHA_ONE",
      eu = `override ${Lu}: bool = false;`,
      bu = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function qu(UU, uU, FU) {
      var tU;
      let aU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bu;
      const pU = null !== (tU = uU._colorFormat) && void 0 !== tU ? tU : "bgra8unorm",
        nU = aU ? 15 : 0;
      return FU ? {
        ...UU,
        targets: [{
          format: pU,
          blend: {
            color: FU,
            alpha: gU
          },
          writeMask: nU
        }]
      } : {
        ...UU,
        constants: {
          ...UU.constants,
          [Lu]: 1
        },
        targets: [{
          format: pU,
          writeMask: nU
        }]
      }
    }

    function Cu(UU, uU) {
      UU._renderables.push(uU)
    }

    function vu(UU) {
      return UU._device
    }

    function iu(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = UU._frameGraph) || void 0 === FU ? void 0 : FU._tasks) && void 0 !== uU ? uU : []
    }

    function su(UU) {
      return UU._currentEncoder
    }

    function Gu(UU) {
      return UU.createBindGroupLayout({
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
    const Pu = "greater-equal",
      hu = 2e5,
      Eu = 1e5,
      yu = new WeakMap;

    function cu(UU, uU) {
      let FU = yu.get(UU);
      if (!FU) {
        FU = {
          module: UU.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, yu.set(UU, FU)
      }
      const tU = `${uU._colorFormat}|${uU._depthStencilFormat}|${uU._sampleCount}`;
      let aU = FU.pipelines.get(tU);
      if (!aU) {
        var gU;
        const {
          module: pU
        } = FU;
        aU = UU.createRenderPipeline({
          label: `placeholder ${tU}`,
          layout: UU.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: pU,
            entryPoint: "v"
          },
          fragment: {
            module: pU,
            entryPoint: "f",
            targets: [{
              format: null !== (gU = uU._colorFormat) && void 0 !== gU ? gU : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: uU._depthStencilFormat ? {
            format: uU._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: uU._sampleCount
          }
        }), FU.pipelines.set(tU, aU)
      }
      return aU
    }

    function zu(UU, uU, FU) {
      const tU = uU.eye,
        aU = uU.viewMatrix;
      UU[0] = tU[0] + aU[2] * FU, UU[1] = tU[1] + aU[6] * FU, UU[2] = tU[2] + aU[10] * FU
    }
    var Ju = FU(41289),
      Su = FU(56686),
      Zu = FU(40546),
      ju = FU(39408),
      Qu = FU(42126);
    const ru = Math.PI,
      Iu = ru / 1.95,
      ku = [5e-4 / 94, 125e-7, 5e-4 / 18],
      Bu = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((UU => {
        let [uU, FU] = UU;
        return .434 * ru * Math.pow(2 * ru / uU, 2) * FU
      }));

    function Mu(UU, uU, FU) {
      const {
        up: tU,
        mieDirectionalG: aU
      } = UU, gU = 1 - fu(1 - Math.exp(uU[1] / 45e4), 0, 1), pU = UU.rayleigh - (1 - gU), nU = Math.hypot(uU[0], uU[1], uU[2]), NU = nU > 0 ? 1 / nU : 0, dU = FU.sunDir;
      for (let KU = 0; KU < 3; KU++) dU[KU] = uU[KU] * NU;
      const AU = dU[0] * tU[0] + dU[1] * tU[1] + dU[2] * tU[2],
        oU = 1e3 * Math.max(0, 1 - Math.exp(-(Iu - Math.acos(fu(AU, -1, 1))) / 1.5));
      FU.sunE = oU;
      const WU = .2 * UU.turbidity * 1e-17 * UU.mieCoefficient;
      for (let KU = 0; KU < 3; KU++) {
        const UU = ku[KU] * pU,
          uU = Bu[KU] * WU,
          tU = oU / (UU + uU);
        FU.inScatterR[KU] = UU * tU, FU.inScatterM[KU] = uU * tU, FU.extinctionBeta[KU] = 8400 * UU + 1250 * uU
      }
      return FU.sunsetMix = fu(Math.pow(1 - AU, 5), 0, 1), FU.sunDiscE = 19e3 * oU, FU.mieScale = (1 - aU * aU) / (4 * ru), FU.mieBase = 1 + aU * aU, FU.mieSlope = 2 * aU, FU
    }
    const Xu = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Ru = 1 / function(UU) {
      const {
        A: uU,
        B: FU,
        C: tU,
        D: aU,
        E: gU,
        F: pU
      } = Xu;
      return (UU * (uU * UU + tU * FU) + aU * gU) / (UU * (uU * UU + FU) + aU * pU) - gU / pU
    }(1e3);

    function fu(UU, uU, FU) {
      return Math.min(Math.max(UU, uU), FU)
    }
    const lu = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      Ou = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${lu};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      Tu = Ou.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function Hu(UU, uU) {
      return uU ? `${uU}${UU[0].toUpperCase()}${UU.slice(1)}` : UU
    }

    function mu(UU) {
      return Ou.replace(new RegExp(`\\b(${Tu.join("|")})\\b`, "g"), (uU => Hu(uU, UU)))
    }

    function wu(UU, uU, FU) {
      return {
        position: uU,
        exposure: `${UU}.exposure`,
        turbidity: `${UU}.turbidity`,
        rayleigh: `${UU}.rayleigh`,
        zenithOffset: `${UU}.zenithOffset`,
        tint: FU
      }
    }
    const Yu = [128, 64],
      Vu = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function Du(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !tU;
      const gU = UU => Hu(UU, tU),
        {
          position: pU,
          exposure: nU,
          turbidity: NU,
          rayleigh: dU,
          zenithOffset: AU,
          tint: oU
        } = uU,
        WU = `let radiance = ${gU("earthSkyRadiance")}(${gU("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${AU}), ${UU}.sun, ${UU}.up, ${NU}, ${dU}, ${UU}.mieStrength, ${UU}.mieFocus));`;
      if (!aU) return `\tlet toSky = ${pU} - ${UU}.viewFrom;\n\t${WU}\n\t${FU} = ${gU("earthSkyColour")}(radiance, ${nU}) * ${oU};\n`;
      const [KU, xU] = Yu, {
        texture: LU,
        sampler: eU
      } = !0 === aU ? Vu : aU;
      return `\tlet toSky = ${pU} - ${UU}.viewFrom;\n\tlet cosTheta = dot(toSky, ${UU}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${AU};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${UU}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${LU}, ${eU}, (uv * vec2f(${KU-1}.0, ${xU-1}.0) + 0.5) / vec2f(${KU}.0, ${xU}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${gU("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${WU}\n\t\tlutColour = ${gU("earthSkyColour")}(radiance, ${nU});\n\t}\n\t${FU} = lutColour * ${oU};\n`
    }

    function UF(UU, uU) {
      return `fn ${UU}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${uU}.y;\n\tlet fogEnd = ${uU}.z;\n\tlet fogDensity = ${uU}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${uU}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${uU}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${uU}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var uF = FU(8310);
    const FF = new Map([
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

    function tF(UU, uU) {
      const FU = new Map;
      let tU = 0;
      const aU = [],
        gU = [],
        pU = [];
      for (const dU of uU) {
        var nU, NU;
        const uU = null !== (nU = dU.type.trim().split(/\s+/).pop()) && void 0 !== nU ? nU : dU.type,
          AU = FF.get(uU);
        if (!AU) throw new Error(`Lite: no uniform layout for ${dU.name}: ${dU.type}`);
        const oU = null !== (NU = dU.arraySize) && void 0 !== NU ? NU : 0,
          WU = oU ? 4 : AU.align;
        tU = Math.ceil(tU / WU) * WU;
        const KU = oU ? 4 * Math.ceil(AU.floats / 4) : AU.floats;
        if (FU.set(dU.name, {
            offset: tU,
            floats: AU.floats,
            arraySize: oU,
            stride: KU
          }), oU && AU.floats <= 2) {
          const uU = `${UU}_${pU.length}_strided`;
          gU.push(`struct ${uU} {\n\t@size(16) el: ${AU.wgsl},\n}`), pU.push(dU.name), aU.push(`\t@align(16) ${dU.name}: array<${uU}, ${oU}>,`)
        } else oU ? aU.push(`\t@align(16) ${dU.name}: array<${AU.wgsl}, ${oU}>,`) : aU.push(`\t${dU.name}: ${AU.wgsl},`);
        tU += oU ? KU * oU : AU.floats
      }
      return {
        slots: FU,
        floats: Math.max(4, 4 * Math.ceil(tU / 4)),
        wgsl: `${gU.join("\n")}\nstruct ${UU} {\n${aU.join("\n")}\n}\n`,
        stridedArrays: pU
      }
    }
    const aF = [{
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
      gF = "BloxdSpSkyUniforms",
      pF = [{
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
      }, ...aF],
      nF = tF(gF, [...pF, {
        name: "sunDir",
        type: "vec3"
      }]),
      NF = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      dF = 0,
      AF = 1,
      oF = 2,
      WF = "bloxdSpSky",
      KF = "bloxdSpScatter",
      xF = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function LF(UU, uU) {
      const FU = `${ju.l}.lit != 0u`,
        tU = {
          ...uU,
          luminance: `${UU}.exposure`,
          turbidity: `${UU}.turbidity`,
          rayleigh: `${UU}.rayleigh`,
          yCameraOffset: `${UU}.zenithOffset.y`,
          fogColour: `${UU}.fogColour`,
          sunOpacity: `${UU}.sunOpacity`,
          moonOpacity: `${UU}.moonOpacity`,
          starOpacity: `${UU}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${UU}.skyLightColour, ${FU})`,
          ambientLightColour: `select(vec3f(1.0), ${UU}.ambientLightColour, ${FU})`
        };
      return `BloxdSkyIn(${xF.map((UU=>tU[UU])).join(", ")})`
    }

    function eF(UU, uU, FU) {
      const tU = function(UU, uU) {
          return {
            position: `${UU}.position`,
            exposure: `${UU}.luminance`,
            turbidity: `${UU}.turbidity`,
            rayleigh: `${UU}.rayleigh`,
            zenithOffset: `vec3f(${uU}.zenithOffset.x, ${UU}.yCameraOffset, ${uU}.zenithOffset.z)`,
            tint: `${UU}.tint`
          }
        }("bloxdSpIn", UU),
        aU = wu(UU, tU.position, tU.tint),
        gU = Object.keys(tU).filter((UU => tU[UU] !== aU[UU])).map((UU => `all(vec3f(${tU[UU]}) == vec3f(${aU[UU]}))`)),
        pU = Du(UU, aU, "let bloxdSpPlain", !0 === FU ? "" : uU, FU);
      return `fn ${uF.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${gU.join(" && ")}) {\n${pU.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Du(UU,tU,"let bloxdSpColour",uU)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const bF = "bloxdSpSkyPixel";

    function qF(UU, uU) {
      return UU ? `\n\t${bF} = ${uU};\n` : ""
    }
    const CF = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${WF}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${WF}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${WF}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${WF}.cubeLevel;\n`;

    function vF(UU, uU) {
      if (!UU) return "";
      const FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!uU) return `fn ${uF.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${uF.f}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${FU}`;
      const tU = ju.f,
        aU = ju.B,
        gU = WF;
      return `${nF.wgsl}@group(${tU}) @binding(${aU.lookup}) var ${NF.texture}: texture_2d<f32>;\n@group(${tU}) @binding(${aU.lookupSampler}) var ${NF.sampler}: sampler;\n@group(${tU}) @binding(${aU.uniform}) var<uniform> ${gU}: ${gF};\n@group(${tU}) @binding(${aU.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${tU}) @binding(${aU.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${bF}: vec2f;\n${mu(KF)}${UF("bloxdSpSkyFog",`${gU}.fogInfos`)}\n${eF(WF,KF,NF)}${FU}fn ${uF.f}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${gU}.kind == ${AF}.0) {\n${function(UU){return`\t\tlet bloxdSpFrom = ${WF}.viewFrom - ${WF}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${WF}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${WF}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${LF(WF,{position:`${WF}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:bF,tint:`${WF}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${UU}(bloxdSpIn).colour;\n`}(UU)}\t}\n\tif (${gU}.kind == ${oF}.0) {\n${CF}\t}\n\treturn ${gU}.clear;\n}\n`
    }
    const iF = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function sF(UU, uU) {
      const FU = new Map(uU),
        tU = [],
        aU = [],
        gU = () => 0 === aU.length || aU[aU.length - 1].active;
      let pU = null;
      const nU = () => {
        const UU = [...FU].filter((UU => {
            let [, uU] = UU;
            return !0 !== uU
          })),
          uU = UU.map((UU => {
            let [uU] = UU;
            return uU
          })).join("|");
        pU = UU.length ? new RegExp(`\\b(${uU})\\b`, "g") : null
      };
      nU();
      for (const NU of UU.split("\n")) {
        const UU = iF.exec(NU);
        if (!UU) {
          gU() && tU.push(pU ? GF(NU, pU, FU) : NU);
          continue
        }
        const uU = UU[1],
          dU = UU[2].trim();
        if ("ifdef" === uU || "ifndef" === uU || "if" === uU) {
          const UU = gU(),
            tU = "if" === uU ? PF(dU, FU) : FU.has(dU) === ("ifdef" === uU);
          aU.push({
            active: UU && tU,
            parentActive: UU,
            taken: tU
          })
        } else if ("elif" === uU || "else" === uU) {
          const UU = aU[aU.length - 1];
          if (!UU) throw new Error(`#${uU} without #if`);
          const tU = !UU.taken && ("else" === uU || PF(dU, FU));
          UU.active = UU.parentActive && tU, UU.taken = UU.taken || tU
        } else if ("endif" === uU) {
          if (!aU.pop()) throw new Error("#endif without #if")
        } else if (gU()) {
          const [UU, ...tU] = dU.split(/\s+/);
          "undef" === uU ? FU.delete(UU) : FU.set(UU, !tU.length || tU.join(" ")), nU()
        }
      }
      if (aU.length) throw new Error("Unterminated #if");
      return tU.join("\n")
    }

    function GF(UU, uU, FU) {
      return UU.replace(uU, (UU => {
        const uU = FU.get(UU);
        return "string" === typeof uU ? uU : UU
      }))
    }

    function PF(UU, uU) {
      var FU;
      const tU = null !== (FU = UU.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== FU ? FU : [];
      let aU = 0;
      const gU = () => tU[aU],
        pU = () => tU[aU++],
        nU = UU => {
          const FU = /^\d/.test(UU) ? UU : uU.get(UU);
          return "string" === typeof FU ? parseInt(FU) : Number.NaN
        },
        NU = () => {
          const UU = pU();
          if ("!" === UU) return !NU();
          if ("(" === UU) {
            const UU = AU();
            return pU(), UU
          }
          if ("defined" === UU) {
            const UU = "(" === gU();
            UU && pU();
            const FU = pU();
            return UU && pU(), uU.has(FU)
          }
          const FU = gU();
          if ("==" === FU || "!=" === FU || ">" === FU || "<" === FU || ">=" === FU || "<=" === FU) {
            pU();
            const uU = nU(UU),
              tU = nU(pU());
            if (Number.isNaN(uU) || Number.isNaN(tU)) return !1;
            switch (FU) {
              case "==":
                return uU === tU;
              case "!=":
                return uU !== tU;
              case ">":
                return uU > tU;
              case "<":
                return uU < tU;
              case ">=":
                return uU >= tU;
              default:
                return uU <= tU
            }
          }
          return uU.has(UU)
        },
        dU = () => {
          let UU = NU();
          for (;
            "&&" === gU();) {
            pU();
            const uU = NU();
            UU = UU && uU
          }
          return UU
        },
        AU = () => {
          let UU = dU();
          for (;
            "||" === gU();) {
            pU();
            const uU = dU();
            UU = UU || uU
          }
          return UU
        },
        oU = AU();
      if (aU !== tU.length) throw new Error(`Cannot evaluate #if ${UU}`);
      return oU
    }
    var hF = FU(40642),
      EF = FU(40742),
      yF = FU(40747);
    const cF = 32,
      zF = [10, 3, 10],
      JF = [21, 7, 21],
      SF = JF[0] * JF[1] * JF[2],
      ZF = 0,
      jF = 1,
      QF = 2,
      rF = 3,
      IF = 64,
      kF = 512,
      BF = 4 * SF,
      MF = 1536,
      XF = BF + SF * MF,
      RF = 1073741824,
      fF = XF + 1;

    function lF(UU, uU) {
      const FU = UU % uU;
      return FU < 0 ? FU + uU : FU
    }

    function OF(UU, uU, FU) {
      return tU = lF(UU, JF[0]), aU = lF(uU, JF[1]), gU = lF(FU, JF[2]), tU + JF[0] * (aU + JF[1] * gU);
      var tU, aU, gU
    }

    function TF(UU, uU, FU) {
      return UU + 8 * (uU + 8 * FU)
    }

    function HF(UU, uU, FU) {
      return UU + 4 * (uU + 4 * FU)
    }
    const mF = 65535,
      wF = 0,
      YF = 1,
      VF = 2,
      DF = 3;

    function Ut(UU) {
      return Math.ceil(UU * UU / 32)
    }
    const ut = 8192,
      Ft = 1 << 18,
      tt = 65536,
      gt = 294912,
      pt = 128,
      nt = 4096,
      Nt = 16,
      dt = 16385,
      At = 81921,
      ot = 147457,
      Wt = 4194304;
    const Kt = [0, 0, 0],
      xt = [0, 0, 0];

    function Lt(UU, uU, FU, tU) {
      ! function(UU, uU, FU) {
        const [tU, aU, gU] = [UU[0], UU[1], UU[2]];
        let pU, nU, NU;
        Math.abs(aU) < .99 ? (pU = gU, nU = 0, NU = -tU) : (pU = -aU, nU = tU, NU = 0);
        const dU = Math.hypot(pU, nU, NU);
        uU[0] = pU / dU, uU[1] = nU / dU, uU[2] = NU / dU, FU[0] = aU * uU[2] - gU * uU[1], FU[1] = gU * uU[0] - tU * uU[2], FU[2] = tU * uU[1] - aU * uU[0]
      }(tU, Kt, xt);
      const aU = 1 / 32;
      for (const [gU, pU] of [
          [0, Kt],
          [4, xt]
        ]) {
        for (let FU = 0; FU < 3; FU++) UU[uU + gU + FU] = pU[FU] * aU;
        UU[uU + gU + 3] = -(pU[0] * FU[0] + pU[1] * FU[1] + pU[2] * FU[2]) * aU
      }
    }
    class et {
      constructor() {
        this.words = new Uint32Array(ot), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      co(UU, uU) {
        this.parts = 0, this.refs = 0, this.view = UU, this.viewAt = uU;
        const FU = UU[uU + 1] * UU[uU + 6] - UU[uU + 2] * UU[uU + 5],
          tU = UU[uU + 2] * UU[uU + 4] - UU[uU] * UU[uU + 6],
          aU = UU[uU] * UU[uU + 5] - UU[uU + 1] * UU[uU + 4],
          gU = Math.hypot(FU, tU, aU) || 1;
        this.light[0] = FU / gU, this.light[1] = tU / gU, this.light[2] = aU / gU
      }
      add(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= nt || ! function(UU, uU, FU) {
            const tU = UU[uU],
              aU = UU[uU + 1],
              gU = UU[uU + 2],
              pU = UU[uU + 3],
              nU = UU[uU + 4],
              NU = UU[uU + 5],
              dU = UU[uU + 6],
              AU = UU[uU + 7],
              oU = UU[uU + 8],
              WU = UU[uU + 9],
              KU = UU[uU + 10],
              xU = UU[uU + 11],
              LU = UU[uU + 12],
              eU = UU[uU + 13],
              bU = UU[uU + 14],
              qU = UU[uU + 15],
              CU = tU * NU - aU * nU,
              vU = tU * dU - gU * nU,
              iU = tU * AU - pU * nU,
              sU = aU * dU - gU * NU,
              GU = aU * AU - pU * NU,
              PU = gU * AU - pU * dU,
              hU = oU * eU - WU * LU,
              EU = oU * bU - KU * LU,
              yU = oU * qU - xU * LU,
              cU = WU * bU - KU * eU,
              zU = WU * qU - xU * eU,
              JU = KU * qU - xU * bU,
              SU = CU * JU - vU * zU + iU * cU + sU * yU - GU * EU + PU * hU;
            if (!(Math.abs(SU) > 1e-12)) return !1;
            const ZU = 1 / SU;
            return FU[0] = (NU * JU - dU * zU + AU * cU) * ZU, FU[1] = (gU * zU - aU * JU - pU * cU) * ZU, FU[2] = (eU * PU - bU * GU + qU * sU) * ZU, FU[3] = (KU * GU - WU * PU - xU * sU) * ZU, FU[4] = (dU * yU - nU * JU - AU * EU) * ZU, FU[5] = (tU * JU - gU * yU + pU * EU) * ZU, FU[6] = (bU * iU - LU * PU - qU * vU) * ZU, FU[7] = (oU * PU - KU * iU + xU * vU) * ZU, FU[8] = (nU * zU - NU * yU + AU * hU) * ZU, FU[9] = (aU * yU - tU * zU - pU * hU) * ZU, FU[10] = (LU * GU - eU * iU + qU * CU) * ZU, FU[11] = (WU * iU - oU * GU - xU * CU) * ZU, FU[12] = (NU * EU - nU * cU - dU * hU) * ZU, FU[13] = (tU * cU - aU * EU + gU * hU) * ZU, FU[14] = (eU * vU - LU * sU - bU * CU) * ZU, FU[15] = (oU * sU - WU * vU + KU * CU) * ZU, !0
          }(uU, FU, this.inverse)) return;
        const {
          view: tU,
          viewAt: aU
        } = this, gU = FU;
        let pU = 1 / 0,
          nU = 1 / 0,
          NU = -1 / 0,
          dU = -1 / 0,
          AU = -1 / 0;
        const [oU, WU, KU] = this.light;
        for (let iU = 0; iU < 8; iU++) {
          const FU = 1 & iU ? UU.hi[0] : UU.lo[0],
            xU = 2 & iU ? UU.hi[1] : UU.lo[1],
            LU = 4 & iU ? UU.hi[2] : UU.lo[2],
            eU = FU * uU[gU] + xU * uU[gU + 4] + LU * uU[gU + 8] + uU[gU + 12],
            bU = FU * uU[gU + 1] + xU * uU[gU + 5] + LU * uU[gU + 9] + uU[gU + 13],
            qU = FU * uU[gU + 2] + xU * uU[gU + 6] + LU * uU[gU + 10] + uU[gU + 14],
            CU = tU[aU] * eU + tU[aU + 1] * bU + tU[aU + 2] * qU + tU[aU + 3],
            vU = tU[aU + 4] * eU + tU[aU + 5] * bU + tU[aU + 6] * qU + tU[aU + 7];
          pU = Math.min(pU, CU), nU = Math.min(nU, vU), NU = Math.max(NU, CU), dU = Math.max(dU, vU), AU = Math.max(AU, oU * eU + WU * bU + KU * qU)
        }
        if (NU < -1 || dU < -1 || pU >= 1 || nU >= 1) return;
        const xU = this.parts++,
          LU = this.rects;
        LU[4 * xU] = bt(pU), LU[4 * xU + 1] = bt(nU), LU[4 * xU + 2] = bt(NU), LU[4 * xU + 3] = bt(dU);
        const eU = this.inverse,
          {
            cell: bU,
            dims: qU,
            lo: CU
          } = UU,
          vU = At + xU * Nt;
        for (let iU = 0; iU < 3; iU++) this.floats[vU + 4 * iU] = eU[iU] / bU, this.floats[vU + 4 * iU + 1] = eU[4 + iU] / bU, this.floats[vU + 4 * iU + 2] = eU[8 + iU] / bU, this.floats[vU + 4 * iU + 3] = (eU[12 + iU] - CU[iU]) / bU;
        this.words[vU + 12] = UU.at, this.floats[vU + 13] = AU + .001 * (1 + Math.abs(AU)), this.words[vU + 14] = qU[0] | qU[1] << 8 | qU[2] << 16
      }
      finish() {
        const UU = pt,
          {
            counts: uU,
            rects: FU,
            words: tU
          } = this;
        uU.fill(0);
        let aU = 0,
          gU = 0;
        for (; gU < this.parts; gU++) {
          const tU = 4 * gU,
            pU = (FU[tU + 2] - FU[tU] + 1) * (FU[tU + 3] - FU[tU + 1] + 1);
          if (aU + pU > 65536) break;
          aU += pU;
          for (let aU = FU[tU + 1]; aU <= FU[tU + 3]; aU++)
            for (let gU = FU[tU]; gU <= FU[tU + 2]; gU++) uU[aU * UU + gU]++
        }
        let pU = 0;
        for (let NU = 0; NU < 16384; NU++) tU[NU] = pU, pU += uU[NU], uU[NU] = tU[NU];
        tU[16384] = pU;
        for (let NU = 0; NU < gU; NU++) {
          const aU = 4 * NU;
          for (let gU = FU[aU + 1]; gU <= FU[aU + 3]; gU++)
            for (let pU = FU[aU]; pU <= FU[aU + 2]; pU++) tU[dt + uU[gU * UU + pU]++] = NU
        }
        const nU = this.floats;
        for (let NU = 0; NU < 16384; NU++) {
          const UU = dt + tU[NU],
            uU = UU + Math.min(tU[NU + 1] - tU[NU], 64);
          for (let FU = UU + 1; FU < uU; FU++) {
            const uU = tU[FU],
              aU = nU[81934 + uU * Nt];
            let gU = FU - 1;
            for (; gU >= UU && nU[81934 + tU[gU] * Nt] < aU; gU--) tU[gU + 1] = tU[gU];
            tU[gU + 1] = uU
          }
        }
        this.refs = aU
      }
    }

    function bt(UU) {
      return Math.min(127, Math.max(0, Math.floor((.5 * UU + .5) * pt)))
    }

    function qt(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 4; gU++)
        for (let pU = 0; pU < 4; pU++) aU[4 * gU + pU] = UU[uU + 4 * gU] * FU[tU + pU] + UU[uU + 4 * gU + 1] * FU[tU + 4 + pU] + UU[uU + 4 * gU + 2] * FU[tU + 8 + pU] + UU[uU + 4 * gU + 3] * FU[tU + 12 + pU]
    }

    function Ct(UU, uU, FU, tU, aU) {
      const gU = UU[0] - uU,
        pU = UU[1] - FU,
        nU = UU[2] - tU,
        NU = UU[3] - uU,
        dU = UU[4] - FU,
        AU = UU[5] - tU,
        oU = UU[6] - uU,
        WU = UU[7] - FU,
        KU = UU[8] - tU;
      if (Math.min(gU, NU, oU) > aU || Math.max(gU, NU, oU) < -aU) return !1;
      if (Math.min(pU, dU, WU) > aU || Math.max(pU, dU, WU) < -aU) return !1;
      if (Math.min(nU, AU, KU) > aU || Math.max(nU, AU, KU) < -aU) return !1;
      const xU = NU - gU,
        LU = dU - pU,
        eU = AU - nU,
        bU = oU - NU,
        qU = WU - dU,
        CU = KU - AU,
        vU = LU * CU - eU * qU,
        iU = eU * bU - xU * CU,
        sU = xU * qU - LU * bU;
      if (Math.abs(vU * gU + iU * pU + sU * nU) > aU * (Math.abs(vU) + Math.abs(iU) + Math.abs(sU))) return !1;
      const GU = [xU, LU, eU, bU, qU, CU, gU - oU, pU - WU, nU - KU];
      for (let PU = 0; PU < 3; PU++) {
        const UU = GU[3 * PU],
          uU = GU[3 * PU + 1],
          FU = GU[3 * PU + 2];
        for (let tU = 0; tU < 3; tU++) {
          const xU = 0 === tU ? 0 : 1 === tU ? FU : -uU,
            LU = 0 === tU ? -FU : 1 === tU ? 0 : UU,
            eU = 0 === tU ? uU : 1 === tU ? -UU : 0,
            bU = xU * gU + LU * pU + eU * nU,
            qU = xU * NU + LU * dU + eU * AU,
            CU = xU * oU + LU * WU + eU * KU,
            vU = aU * (Math.abs(xU) + Math.abs(LU) + Math.abs(eU));
          if (Math.min(bU, qU, CU) > vU || Math.max(bU, qU, CU) < -vU) return !1
        }
      }
      return !0
    }
    const vt = new Float32Array(1);
    new Uint32Array(vt.buffer);
    var it = FU(42134);

    function st(UU) {
      const [uU, FU, tU] = it.n;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${UU.group}) @binding(${UU.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${uU-1}, ${FU-1}, ${tU-1});\n}\n`
    }

    function Gt(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [aU, gU, pU] = JF, [nU, NU, dU] = zF, AU = Math.log2(cF), oU = tU ? "var<private> bloxdSpCrossed: bool;\n" : "", WU = tU ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${UU.group}) @binding(${UU.NK}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${UU.group}) @binding(${UU.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${FU?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${oU}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${YF}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${VF}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${FU?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${DF}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${aU}, ${gU}, ${pU});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${aU} * (s.y + ${gU} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${nU}, ${NU}, ${dU}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${AU}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${rF}u) {\n\t\treturn named && state == ${QF}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${BF}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${XF}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${uU?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${uU?`\t\tif (exits && step > 0 && step % ${Et} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${AU}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${ZF}u || kind == ${jF}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${QF}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${BF}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${WU}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const Pt = {
      group: 0,
      uniform: 0,
      NK: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function ht() {
      const UU = Pt;
      return `${st(UU)}${Gt(UU,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${it.c}>,\n}\n@group(${UU.group}) @binding(${UU.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${UU.group}) @binding(${UU.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${it.i})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${it.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${it.e}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Et = 2;
    const yt = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function ct(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const tU = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${uU.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        aU = "trace" === FU || "lit" === FU,
        gU = "maskEdge" === FU ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        pU = aU ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${uU.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${uU.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===FU?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${gU};\n`,
        nU = UU.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${aU?function(){const[UU,uU,FU]=it.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${UU}.0, ${uU}.0, ${FU}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${pU}}\n` : "",
        NU = UU.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${uU.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${uU.renderOffset});\n}\n${function(UU){const[uU,FU,tU]=it.n;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${uU}.0, ${FU}.0, ${tU}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${UU.eyePosition} - vec3f(bloxdSpLo - ${UU.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${UU.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(uU)}` : "";
      return `${tU}${nU}${NU}`
    }
    const zt = "bloxdSpOwnTexture";

    function Jt(UU) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${UU.texture}) - 1u)))`
    }
    const St = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((UU => {
        const uU = (UU, uU) => 0 === UU ? `-bloxdSpStep.${uU}` : 1 === UU ? "0.0" : `bloxdSpStep.${uU}`;
        return `vec2f(${uU(UU%3,"x")}, ${uU(Math.floor(UU/3),"y")})`
      })),
      Zt = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const jt = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Ju.h.map((UU=>{let[uU,FU]=UU;return`\tbloxdSpOut.${uU} = (bloxdSpWord & ${FU}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Qt(UU) {
      return `bloxdSpFlags(${UU})`
    }
    const rt = `${ju.l}.eyePosition`;

    function It(UU, uU, FU, tU, aU) {
      const gU = UU.indexOf(uU);
      if (gU < 0 || UU.indexOf(uU, gU + 1) >= 0) throw new Error(`Lite's ${aU} program changed at the shader pack ${tU} hook: ${gU<0?"no":"more than one"} anchor (lite/${aU}ShaderPack.ts)`);
      return UU.slice(0, gU) + FU + UU.slice(gU + uU.length)
    }

    function kt(UU) {
      return UU.sunShadow || UU.airShadow
    }

    function Bt(UU, uU) {
      return uU && kt(UU)
    }
    const Mt = {
      group: ju.f,
      ...ju.D
    };

    function Xt(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!kt(UU)) return "";
      if (uU) {
        const uU = Mt,
          aU = "trace" === FU || "lit" === FU;
        let gU = "";
        UU.sunShadow && (gU = aU ? `${Gt(uU,!0,"lit"===FU)}${tU=uU,`@group(${tU.group}) @binding(${tU.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${tU.group}) @binding(${tU.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(UU, uU, FU) {
          const tU = `@group(${UU}) @binding(${uU}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return FU ? `${tU}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${yt}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((UU=>`\t{\n\t\tlet o = vec2i(${UU});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : tU
        }(uU.group, ju.F, "maskEdge" === FU));
        const pU = {
          shadowDirection: `${ju.l}.shadowDirection`,
          renderOffset: `${ju.l}.renderOffset`,
          eyePosition: `${ju.l}.eyePosition`
        };
        return `${st(uU)}${gU}${function(UU){const[uU,FU,tU]=it.n;return`@group(${UU.group}) @binding(${UU.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${UU.group}) @binding(${UU.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${uU}.0, ${FU}.0, ${tU}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(uU)}${ct(UU,pU,FU)}`
      }
      var tU;
      return `${UU.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${UU.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Rt(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!uU) return "";
      const gU = (pU = "fragmentInputs.vPositionW", nU = UU.sunShadow ? {
        normal: FU,
        flags: tU
      } : null, `\n\tbloxdSpShadowPosition = ${pU};\n${nU?`\tbloxdSpShadowNormal = normalize(${nU.normal});\n\tbloxdSpShadowEmissive = (${nU.flags} & ${Ju.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${nU.flags} & ${Ju.l}u) != 0u;\n`:""}`);
      var pU, nU;
      return UU.sunShadow && ("mask" === aU || "maskEdge" === aU) ? `${gU}${NU="fragmentInputs.position",dU="maskEdge"===aU,`\n\tbloxdSpShadowPixel = vec2i(${NU}.xy);\n${dU?`\tbloxdSpShadowZ = ${NU}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${NU}.z), dpdy(${NU}.z));\n`:""}`}` : gU;
      var NU, dU
    }
    const ft = "bloxdSpTextureRotation",
      lt = "bloxdSpTextureLayers",
      Ot = "bloxdSpOwnLayer",
      Tt = `@group(${ju.f}) @binding(${ju.H}) var<storage, read> ${lt}: array<u32>;\n`;

    function Ht(UU) {
      const uU = "vertexOutputs.vPackTexture";
      return `\t${uU} = ${lt}[min(u32(${UU}), arrayLength(&${lt}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${uU} |= select(0u, 0x80000000u, (${uU} & 0xffffu) == u32(${UU}) + 1u);\n`:""}`
    }

    function mt(UU) {
      return void 0 !== UU.uv
    }

    function wt(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const FU = function(UU) {
        if (!UU) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (mt(UU)) return function(UU) {
          const {
            texture: uU,
            cells: FU,
            layers: tU
          } = UU, aU = `textureDimensions(${uU}, bloxdSpLevel)`, gU = FU ? `max(vec2u(vec2f(${aU}) / ${FU}), vec2u(1u))` : aU, pU = FU ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${gU};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${FU}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${FU}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${uU}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${aU} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${gU};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${uU}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let nU;
          if (FU)
            if (1 === tU.length) nU = `\treturn bloxdSpOwnTexel(${tU[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const UU = tU.length - 1;
              nU = `\tvar bloxdSpColour = bloxdSpOwnTexel(${tU[UU]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let uU = UU - 1; uU >= 0; uU--) nU += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${tU[uU]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              nU += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else nU = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${UU.id?`var<private> ${zt}: u32;\n`:""}${pU}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Jt(UU)};\n\treturn ${gU};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${UU.id?zt:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Jt(UU)};\n${nU}}\n`
        }(UU);
        const uU = UU,
          FU = UU => {
            const FU = UU > 0 ? `bloxdSpLayer - ${uU.layers*UU}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${UU}, ${uU.sampler}, bloxdSpTurned, ${FU}, round(bloxdSpMipLevel));`
          };
        let tU = "";
        for (let gU = 0; gU < uU.count - 1; gU++) tU += `\tif (bloxdSpLayer < ${uU.layers*(gU+1)}u) {\n\t\t${FU(gU)}\n\t}\n`;
        const aU = uU.ownLayer ? `var<private> ${zt}: u32;\nvar<private> ${Ot}: f32;\n` : "";
        return `var<private> ${ft}: u32;\n${aU}${Tt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${ft} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${ft} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${ft} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${Yt(uU)}${tU}\t${FU(uU.count-1)}\n}\n`
      }(UU);
      return uU.includes("bloxdTexelNeighbourhood") ? `${FU}${UU&&!mt(UU)?function(UU,uU,FU){const tU=St.map(((UU,uU)=>`\tlet bloxdSpTurned${uU} = bloxdSpTurn(bloxdSpUv + ${UU});\n`)),aU=(uU,FU)=>{const tU=uU>0?`bloxdSpLayer - ${UU.layers*uU}u`:"bloxdSpLayer",aU=St.map(((aU,gU)=>`${FU}\ttextureSampleLevel(textureAtlas${uU}, ${UU.sampler}, bloxdSpTurned${gU}, ${tU}, bloxdSpLevel),\n`));return`${FU}return array<vec4f, 9>(\n${aU.join("")}${FU});\n`};let gU="";for(let pU=0;pU<UU.count-1;pU++)gU+=`\
      tif(bloxdSpLayer < $ {
          UU.layers * (pU + 1)
        }
        u) {
        \
        n$ {
          aU(pU, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          FU
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Zt
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        tU.join("")
      }
      $ {
        uU
      }
      $ {
        gU
      }
      $ {
        aU(UU.count - 1, "\t")
      }
    }\
    n`}(UU,Yt(UU),ft):function(){const UU=St.map((UU=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      UU
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Zt
    }\
    treturn array < vec4f, 9 > (\n$ {
        UU.join("")
      }\
      t);\
    n
  }\
  n`}()}`: FU
}

function Yt(UU) {
  if (!UU.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const uU = UU.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return UU.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${Ot}));\n\tif (bloxdSpTextureId != ${zt}) {${uU.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${uU}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function Vt(UU, uU, FU) {
  return !!UU.surface && "bloxdDefaultSurface" !== UU.surface && function(UU, uU) {
    return "liquid" === uU || !UU
  }(uU, FU)
}

function Dt(UU, uU) {
  return UU.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${uU.vertexLocalPosition}, ${Qt(uU.vertexFlags)});\n\t\tlet bloxdSpVertex = ${UU.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Ua(UU, uU, FU, tU, aU) {
  if (!UU.surface) return "";
  const gU = (UU, uU) => `\n\tlet bloxdSpTexelUV = ${UU};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${uU}) - 1u));`;
  let pU = "",
    nU = "0u, 0u, vec2f(0.0), 0.0";
  const NU = tU && mt(tU) ? tU : null,
    dU = tU && !mt(tU) ? tU : null;
  if (NU) {
    pU = `${NU.id?`\n\tlet bloxdSpTexture = ${NU.id};\n\t${zt} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${NU.uv};${gU(function(UU,uU){var FU;return`${null!==(FU=UU.levelUv)&&void 0!==FU?FU:UU.cells?`${uU} / ${UU.cells}`:uU} * vec2f(textureDimensions(${UU.texture}))`}(NU,"bloxdSpUv"),NU.texture)}`, nU = (NU.id ? `${zt}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (dU) {
    pU = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${dU.ownLayer?`\n\t${ft} = (bloxdSpTexture >> 16u) & 3u;\n\t${zt} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${Ot} = ${dU.ownLayer};`:`\n\t${ft} = bloxdSpTexture >> 16u;`}${gU(`fragmentInputs.vMainUV1 * ${(0,hF.ub)(dU.width)}`,"textureAtlas0")}`, nU = `bloxdSpTexture & 0xffffu, ${ft}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const AU = aU.overlayColour,
    oU = AU ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    WU = "bloxdDefaultSurface" !== UU.surface || AU ? `\n\tbaseColor = vec4f(${oU}, baseColor.a);` : "",
    KU = Vt(UU, uU, FU) ? `\n\t${aU.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${pU}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${aU.alpha}, ${aU.enchantTier}, ${aU.enchantColour}, ${aU.enchantSpeed}, ${null!==AU&&void 0!==AU?AU:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${aU.normal}, ${aU.localPosition}, ${Qt(aU.flags)}, ${nU});\n\tlet bloxdSpSurface = ${UU.surface}(bloxdSpSurfaceIn);${WU}${KU}\n`
}
const ua = "bloxdSpLightIn";

function Fa(UU, uU, FU, tU) {
  if (!UU.light) return "";
  const {
    lambert: aU,
    diffuse: gU,
    emissive: pU,
    ambient: nU,
    fogColour: NU,
    fogAlpha: dU,
    normal: AU,
    glow: oU
  } = tU, WU = [`${hF.i}.rgb`, `${hF.i}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", hF.h], KU = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function xU(UU, uU) {
    return null === oU ? UU : `mix(${UU}, ${uU}, ${oU})`
  }
  const LU = (uU ? WU.map(((UU, uU) => xU(UU, KU[uU]))) : KU).join(", "),
    eU = FU ? xU(aU, "0.0") : "0.0";
  return `\tvar ${ua} = BloxdLightIn(vec3f(0.0), ${eU}, ${gU}, ${xU(pU,"vec3f(1.0)")}, ${nU}, ${LU}, ${NU}, ${dU}, fragmentInputs.vPositionW, ${AU}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${ua}.litColour = bloxdLitColour(bloxdSpSurface, ${ua});\n`
}

function ta(UU) {
  return UU.light ? `\n\t{\n\t\tlet bloxdSpLight = ${UU.light}(bloxdSpSurface, ${ua});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const aa = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  ga = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  pa = "\treturn color;\n}",
  na = {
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
const Na = Object.freeze({});

function da(UU) {
  var uU;
  return !(null === (uU = (0, Qu.h)(UU)) || void 0 === uU || !uU.sceneDepth)
}

function Aa(UU) {
  const uU = (0, Qu.h)(UU);
  return !!uU && Vt(uU.hooks, uU.strict, uU.program)
}

function oa(UU) {
  return UU.animated && Wa(UU).texel
}

function Wa(UU) {
  return (0, Qu.d)(UU.packVariant, UU.liquid ? "liquid" : "terrain")
}

function Ka(UU, uU, FU, tU) {
  return It(UU, uU, FU, tU, "terrain")
}

function xa(UU, uU, FU) {
  let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const gU = Wa(UU),
    {
      hooks: pU
    } = gU,
    nU = Bt(gU, tU),
    NU = "edge" === aU ? "maskEdge" : "plain" === aU ? "mask" : "trace",
    dU = Dt(pU, na);
  dU && (uU = Ka(uU, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${dU}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const AU = "atlas" === UU.texture ? {
      count: UU.atlasCount,
      layers: UU.atlasLayers,
      width: UU.zuU,
      sampler: "atlasSampler",
      frame: UU.animated ? FU : null,
      ownLayer: oa(UU) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    oU = `${qF(gU.sky,"fragmentInputs.position.xy")}${gU.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Rt(gU,nU,na.normal,na.flags,NU)}${Ua(pU,gU.strict,gU.program,AU,na)}`;
  oU && (uU = Ka(uU, aa, `${aa.slice(0,-1)}${oU}`, "surface"));
  const WU = ta(pU);
  WU && (uU = Ka(uU, ga, `${Fa(pU,UU.lighting,UU.dirLightCount>0,na)}${ga}`, "light input"), uU = Ka(uU, pa, `${WU.slice(1)}${pa}`, "light"));
  const KU = `${gU.sceneDepth?`@group(${ju.f}) @binding(${ju.z}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${rt};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Xt(gU,nU,NU)}${vF(gU.sky,!0,gU.stars)}${wt(AU,gU.code)}`;
  return `${(0,ju.P)()}${KU}${jt}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${gU.code}${uU}`
}
const La = sU.c.WGSL;

function ea(UU) {
  return void 0 !== UU.packVariant
}
const ba = {
    ZdU: 0,
    jdU: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  qa = ba.aoLevels + 4,
  Ca = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  va = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  ia = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  sa = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Ga = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Pa = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  ha = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Ea = 0,
  ya = 3,
  ca = 4,
  za = 5,
  Ja = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${EF.b}, ${EF.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${EF.b}, ${EF.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Sa = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((UU=>yF.c>>UU&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Za = {
  Bo: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: UU => `animDataPerTex[${UU}]`
};

function ja(UU, uU) {
  let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Za;
  return `\n\tlet atlasIdxIn = ${UU};\n\tlet animTick = ${FU.Bo};\n\tlet animTickStride = ${FU.stride};\n\tlet numAnimTextures = ${FU.count};\n\t${(0,GU.h)(sU.c.WGSL,FU.perTexture)}\n\t${uU}animLayer;\n`
}

function Qa(UU) {
  const uU = (uU, FU) => {
    const tU = uU > 0 ? `fragmentInputs.texAtlasIndex - ${UU.atlasLayers.toFixed(1)} * ${uU.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${FU?"textureSampleLevel":"textureSample"}(textureAtlas${uU}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${tU}))${FU?", atlasLod":""})`
  };
  if (1 === UU.atlasCount) return `baseColor = ${uU(0,!1)};`;
  let FU = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,hF.ub)(UU.zuU)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let tU = 0; tU < UU.atlasCount; tU++) {
    const aU = UU.atlasLayers * (tU + 1) - .5;
    FU += `${tU>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,hF.ub)(aU)}) {\n\t\tbaseColor = ${uU(tU,!0)};\n\t}`
  }
  return FU
}

function ra(UU) {
  return `terrain-${UU.texture}${"atlas"===UU.texture?UU.atlasCount:""}${UU.animated?"-anim":""}${UU.alphaTest?"-test":""}${UU.lighting?"-lit":""}-dir${UU.dirLightCount}${UU.packed?"-packed":""}${ea(UU)?`-sp${UU.packVariant}`:""}${UU.liquid?"-liquid":""}${UU.resting?"-rest":""}`
}

function Ia(UU) {
  let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const tU = function(UU) {
    let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const FU = "none" !== UU.texture,
      tU = "atlas" === UU.texture,
      aU = UU.dirLightCount > 0,
      gU = ea(UU);
    if (UU.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${UU.dirLightCount}`);
    let pU = 1,
      nU = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (tU) {
      UU.animated && (nU += `@group(2) @binding(${pU++}) var<storage, read> animDataPerTex: array<f32>;\n`), nU += `@group(2) @binding(${pU++}) var atlasSampler: sampler;\n`;
      for (let uU = 0; uU < UU.atlasCount; uU++) nU += `@group(2) @binding(${pU++}) var textureAtlas${uU}: texture_2d_array<f32>;\n`
    } else "single" === UU.texture && (nU += `@group(2) @binding(${pU++}) var diffuseSamplerSampler: sampler;\n`, nU += `@group(2) @binding(${pU++}) var diffuseSampler: texture_2d<f32>;\n`);
    const NU = function(UU) {
        const uU = ha,
          FU = "none" !== UU.texture,
          tU = "atlas" === UU.texture,
          aU = ea(UU),
          gU = UU.dirLightCount > 0;
        return UU.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${FU?"uv: vec2f,":""}\n\t${tU?"texAtlasIndices: f32,":""}\n\t${UU.lighting?"aPackedLightLevels: f32,":""}\n\t${aU?"blockFlagWords: vec2u,":""}\n}\n${Ja}\n${Sa}\n${"single"===UU.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${FU?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===UU.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${tU?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${UU.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${aU?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${gU?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${uU.position}) position: vec3f,\n\t@location(${uU.normal}) normal: vec4f,\n\t@location(${uU.color}) color: vec4f,\n\t${FU?`@location(${uU.uv}) uv: vec2f,`:""}\n\t${UU.lighting?`@location(${uU.packedLight}) aPackedLightLevels: f32,`:""}\n\t${aU?`@location(${uU.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: gU ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(UU),
      dU = `\n${sa}\n${va}\n${ia}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${nU}\n${eu}\n${NU.declarations}\nstruct Varyings {\n\t${"none"===uU?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${UU.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${aU?"@location(5) vTerrainLambert: f32,":""}\n\t${FU?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${tU?"@location(7) texAtlasIndex: f32,":""}\n\t${UU.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${gU?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${gU&&tU?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${UU.resting?"":(0,hF.u)(La)}\n${Pa}\n\n@vertex\nfn mainVertex(${NU.parameter}) -> Varyings {\n\t${NU.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${gU?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${Ju.e.placed}u;`:""}\n\t${gU&&tU?function(UU){return Ht("vertexInputs.texAtlasIndices",oa(UU)).trim()}(UU):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${UU.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${FU?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${tU?function(UU){return UU?ja("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(UU.animated):""}\n\t${"single"===UU.texture&&UU.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,hF.kb)(La)}\n\t${(0,hF.K)(La,UU.dirLightCount)}\n\t${aU?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${UU.resting?"":Ga}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${tU?Qa(UU):""}\n\t${"single"===UU.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${FU?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${UU.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${aU?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${Lu}));\n\t${ea(UU)?(0,hF.sb)(sU.c.WGSL):(0,hF.Y)(La)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      AU = new Set;
    UU.lighting && AU.add("BLOXD_LIGHTING");
    aU && AU.add("BLOXD_TERRAIN_DIRECTIONAL");
    return sF(dU, new Map([...AU].map((UU => [UU, !0]))))
  }(UU, FU);
  if (!ea(UU)) return tU;
  const aU = xa(UU, tU, ja, uU, FU);
  return "none" === FU ? aU : `${aU}${function(UU){const uU="none"!==UU.texture&&UU.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${UU.resting?"":Ga}\n\t${UU.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${uU&&"atlas"===UU.texture?Qa(UU):""}\n\t${uU&&"single"===UU.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${uU?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${Ju.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(UU)}`
}
const ka = [{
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
  Ba = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Ma = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Xa(UU, uU) {
  return `#if defined(${UU}) && ${UU}DIRECTUV == 0\nvarying v${uU}UV: vec2f;\n#endif`
}

function Ra(UU, uU, FU) {
  return `#if defined(${UU}) && ${UU}DIRECTUV == 0\nif (uniforms.v${uU}Infos.x==0.)\n{vertexOutputs.v${uU}UV= (uniforms.${FU}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${uU}UV= (uniforms.${FU}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function fa(UU, uU, FU) {
  return `#ifdef ${UU}\n#if ${UU}DIRECTUV == 1\n#define v${uU}UV vMainUV1\n#elif ${UU}DIRECTUV == 2\n#define v${uU}UV vMainUV2\n#else\nvarying v${uU}UV: vec2f;\n#endif\nvar ${FU}SamplerSampler: sampler;\nvar ${FU}Sampler: texture_2d<f32>;\n#endif`
}
const la = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Oa = 256,
  Ta = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  Ha = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  ma = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  wa = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  Ya = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  Va = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  Da = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  Ug = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ha}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Xa("OPACITY","Opacity")}\n${Xa("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Da}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${ma}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Ra("OPACITY","Opacity","opacity")}\n${Ra("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${wa}\n#define CUSTOM_VERTEX_MAIN_END\n${Ya}\n}\n`;
const ug = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${fa("OPACITY","Opacity","opacity")}\n${fa("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Da}\n${Va}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((UU,uU)=>function(UU){const uU=`
frame.lights[LITE_LIGHT$ {
    UU
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  UU
}\
nvar diffuse$ {
  UU
}: vec4f = $ {
  uU
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  UU
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  uU
}.vLightData, diffuse$ {
  UU
}.rgb, $ {
  uU
}.vLightSpecular.rgb, diffuse$ {
  UU
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(uU))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, Fg = /^([gimus]+)!/, tg = new Set;

function ag(UU) {
  tg.has(UU) || (tg.add(UU), console.warn(`Lite: no place for plugin code at ${UU} in the standard shader: it is left out`))
}

function gg(UU, uU) {
  let FU = UU;
  const tU = new Map;
  for (const [gU, pU] of uU) {
    var aU;
    tU.set(gU, `${null!==(aU=tU.get(gU))&&void 0!==aU?aU:""}${pU}\n`)
  }
  for (const [gU, pU] of tU) {
    if (!gU.startsWith("!")) {
      const UU = `#define ${gU}`;
      if (!FU.includes(UU)) {
        ag(gU);
        continue
      }
      FU = FU.replace(UU, (() => `\n${pU}\n${UU}`));
      continue
    }
    let UU = gU.substring(1),
      uU = "g";
    if (UU.startsWith("!")) uU = "", UU = UU.substring(1);
    else {
      const FU = Fg.exec(UU);
      FU && (uU = FU[1], UU = UU.substring(uU.length + 1))
    }
    const tU = new RegExp(UU, uU.includes("g") ? uU : `${uU}g`);
    let aU = tU.exec(FU);
    for (aU || ag(gU); aU;) {
      const UU = aU,
        uU = pU.replace(/\$(\d+)/g, ((uU, FU) => Number(FU) < UU.length ? UU[Number(FU)] : ""));
      FU = FU.substring(0, UU.index) + uU + FU.substring(UU.index + UU[0].length), tU.lastIndex = UU.index + uU.length, aU = tU.exec(FU)
    }
  }
  return FU
}
const pg = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  ng = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  Ng = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function dg(UU) {
  const uU = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let FU = UU.replace(pg, ((UU, FU, tU, aU, gU, pU) => ("attribute" === FU ? uU.attributes.push({
    name: gU,
    type: pU
  }) : void 0 === FU ? uU.varyings.push({
    name: gU,
    type: pU,
    interpolation: og(pU, tU, aU)
  }) : uU.uniforms.push({
    name: gU,
    type: Ag(pU)
  }), "")));
  return FU = FU.replace(ng, ((UU, FU) => (uU.samplers.add(FU), ""))), FU = FU.replace(Ng, ((UU, FU, tU) => (uU.textures.push({
    name: FU,
    type: tU
  }), ""))), uU.body = FU, uU
}

function Ag(UU) {
  const uU = UU.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    FU = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(uU);
  if (!FU) throw new Error(`Lite: unsupported uniform type ${UU}`);
  return FU
}

function og(UU, uU, FU) {
  return void 0 === uU && void 0 === FU ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(UU.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === uU ? "@interpolate(flat) " : `@interpolate(${null!==uU&&void 0!==uU?uU:"perspective"}, ${null!==FU&&void 0!==FU?FU:"center"}) `
}

function Wg(UU) {
  return eg({
    defines: UU.defines,
    vertex: gg(Ug, UU.vertexCode),
    fragment: gg(ug, UU.fragmentCode),
    members: [...ka, ...UU.defines.has("OPACITY") ? Ba : [], ...UU.defines.has("EMISSIVE") ? Ma : [], ...UU.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function Kg(UU) {
  const uU = UU.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (uU === UU) throw new Error("Lite: fragment main has no return");
  return uU
}
const xg = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ha}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${ma}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${wa}\n${Ya}\n}\n`,
  Lg = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${Va}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function eg(UU) {
  const uU = UU.defines,
    FU = dg(sF(UU.vertex, uU)),
    tU = dg(sF(UU.fragment, uU)),
    aU = new Map;
  for (const CU of [...FU.varyings, ...tU.varyings]) aU.has(CU.name) || aU.set(CU.name, CU);
  const gU = [...aU.values()].map(((UU, uU) => `\t@location(${uU}) ${UU.interpolation}${UU.name}: ${UU.type},`)),
    pU = [...UU.members];
  for (const CU of [...FU.uniforms, ...tU.uniforms]) pU.some((UU => UU.name === CU.name)) || pU.push(CU);
  const nU = tF(UU.structName, pU),
    NU = [],
    dU = [];
  let AU = 1;
  const oU = new Set;
  for (const CU of [...FU.textures, ...tU.textures]) {
    if (oU.has(CU.name)) continue;
    oU.add(CU.name);
    const UU = `${CU.name}Sampler`,
      uU = AU++,
      FU = AU++,
      tU = CU.type.startsWith("texture_2d_array") ? "2d-array" : CU.type.startsWith("texture_cube") ? "cube" : "2d";
    NU.push({
      name: CU.name,
      binding: uU,
      samplerBinding: FU,
      dimension: tU
    }), dU.push(`@group(2) @binding(${uU}) var ${CU.name}: ${CU.type};`), dU.push(`@group(2) @binding(${FU}) var ${UU}: sampler;`)
  }
  for (const CU of [...FU.samplers, ...tU.samplers])
    if (!oU.has(CU.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${CU} has no texture`);
  const WU = [sa, Ta, nU.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${UU.structName};`, ...dU].join("\n"),
    KU = FU.attributes,
    xU = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...FU.attributes.map(((UU, uU) => `\t@location(${uU}) ${UU.name}: ${UU.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    LU = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...gU, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    eU = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...tU.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...gU, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", eu, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${Lu}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    bU = UU => {
      for (const uU of nU.stridedArrays) UU = UU.replace(new RegExp(`\\b${uU}\\s*\\[(.*?)\\]`, "g"), `${uU}[$1].el`);
      return UU
    };
  return {
    vertex: `${WU}\n${xU}\n${LU}\n${bU(FU.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${WU}\n${eU}\n${Kg((qU=bU(tU.body),qU.includes("fragmentInputs.position")?qU.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):qU))}`,
    attributes: KU,
    material: nU,
    textures: NU
  };
  var qU
}
const bg = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  qg = UU => ({
    name: UU,
    type: "vec3"
  }),
  Cg = UU => ({
    name: UU,
    type: "float"
  }),
  vg = [qg("viewFrom"), Cg("exposureScale"), qg("zenithOffset"), Cg("fogOn"), qg("up"), Cg("ditherOn"), qg("sun"), Cg("turbidity"), qg("tint"), Cg("rayleigh"), qg("sunDir"), Cg("mieStrength"), qg("inScatterR"), Cg("mieFocus"), qg("inScatterM"), Cg("sunE"), qg("extinctionBeta"), Cg("sunsetMix"), Cg("mieScale"), Cg("mieBase"), Cg("mieSlope"), Cg("sunDiscE"), Cg("exposure")],
  ig = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  sg = tF("EarthSkyUniforms", [...vg, Cg("stars")]),
  Gg = tF("EarthSkyUniforms", [...vg, ...aF]),
  Pg = "starsCovered",
  hg = "EARTH_SKY_GATE_OPEN",
  Eg = tF("EarthSkyUniforms", [...vg, Cg(Pg), ...aF]),
  yg = "cone",
  cg = {
    name: yg,
    type: "vec4",
    arraySize: 2
  },
  zg = tF("EarthSkyUniforms", [...vg, Cg(Pg), ...aF, cg]),
  Jg = tF("EarthSkyUniforms", [...vg, Cg("stars"), cg]),
  [Sg, Zg, jg, Qg] = ["input.position.x", "input.position.y", `sky.${yg}[0]`, `sky.${yg}[1]`],
  rg = `dot(${Qg}.yzw, vec3f(${Sg}, ${Zg}, 1.0))`,
  Ig = `${rg} * abs(${rg}) > ${Sg} * (${jg}.x * ${Sg} + ${jg}.y * ${Zg} + ${jg}.w) + ${Zg} * (${jg}.z * ${Zg} + ${Qg}.x) + 1.0`;

function kg(UU) {
  return `${sa}\n${Ta}\n${UU.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const Bg = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${bg.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Mg = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  Xg = Object.entries(Xu).map((UU => {
    let [uU, FU] = UU;
    return `const TONE_${uU}: f32 = ${FU};`
  })).join(" "),
  Rg = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  fg = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  lg = `@group(2) @binding(${fg.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${fg.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function Og(UU, uU) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${lu};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${UU};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${uU};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function Tg() {
  const [UU, uU] = Yu;
  return `${sg.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Mg}\n${Xg}\n${Rg}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${Og("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${UU-1}.0, ${uU-1}.0))) * ${Ru}, 1.0);\n}\n`
}
const Hg = `@group(2) @binding(${ig.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${ig.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  mg = `override ${hg}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function wg(UU, uU) {
  let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${eu}\n${uU?Hg:""}${Mg}\n${lg}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Xg}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${Rg}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${Og("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Ru};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${UF("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${UU}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===uU?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${Lu}) { colour.a = ${FU}; }\n\treturn colour;\n}\n`
}

function Yg(UU) {
  return `earthSky-sp${UU}`
}

function Vg(UU) {
  let {
    stars: uU = !0,
    cover: FU = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === UU) {
    const UU = kg(sg),
      FU = Du("sky", wu("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      tU = [fg, ig];
    return {
      vertex: UU + Bg,
      fragment: UU + wg(FU, uU ? "add" : "read"),
      attributes: [],
      material: sg,
      textures: tU
    }
  }
  const tU = (0, Qu.d)(UU, "sky"),
    aU = FU ? zg : tU.stars ? Eg : Gg,
    gU = kg(aU),
    pU = LF("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    nU = `\tlet skyColour = ${tU.hooks.light}(${pU}).colour;\n`,
    {
      scattering: NU,
      defaultLight: dU
    } = {
      scattering: mu(KF),
      defaultLight: eF("sky", KF, !0)
    },
    AU = tU.stars ? mg : "",
    oU = `${hg} && sky.${Pg} != 0.0`,
    WU = FU ? `(${oU}) || ${Ig}` : oU,
    KU = tU.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${WU})` : "1.0";
  return {
    vertex: gU + Bg,
    fragment: `${(0,ju.P)()}${NU}${dU}${AU}${tU.code}${gU}${wg(nU,null,KU)}`,
    attributes: [],
    material: aU,
    textures: [fg]
  }
}

function Dg() {
  let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const uU = UU ? Jg : sg,
    FU = kg(uU);
  return {
    vertex: FU + Bg,
    fragment: FU + `${Hg}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${UU?`select(1.0, 0.0, ${Ig})`:"1.0"});\n}\n`,
    attributes: [],
    material: uU,
    textures: [ig]
  }
}
const Up = {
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
class Fp {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(UU, uU, FU, tU, aU) {
    FU !== this.pipeline && (UU.setPipeline(FU), this.pipeline = FU), UU.setBindGroup(1, tU, [aU]);
    const gU = uU.material.bindGroup;
    gU !== this.materialGroup && (UU.setBindGroup(2, gU), this.materialGroup = gU);
    const pU = uU.program.packGroup;
    pU && pU !== this.packGroup && (UU.setBindGroup(ju.f, pU), this.packGroup = pU);
    const {
      vertexBuffers: nU,
      vertexOffsets: NU
    } = this;
    for (let dU = 0; dU < uU.vertexBuffers.length; dU++) nU[dU] === uU.vertexBuffers[dU] && NU[dU] === uU.vertexOffsets[dU] || (UU.setVertexBuffer(dU, uU.vertexBuffers[dU], uU.vertexOffsets[dU]), nU[dU] = uU.vertexBuffers[dU], NU[dU] = uU.vertexOffsets[dU]);
    uU.indexBuffer && uU.indexBuffer !== this.indexBuffer && (UU.setIndexBuffer(uU.indexBuffer, uU.indexFormat), this.indexBuffer = uU.indexBuffer)
  }
}
class tp {
  constructor(UU, uU, FU, tU) {
    this.modelMeshes = UU, this.LFU = uU, this.maker = FU, this.warnOnce = tU, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (UU, uU) => {
      (uU < -1 || uU > 1) && this.warnOnce(`group:${uU}`, `rendering group ${uU} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(UU) {
    this.collectGroup(UU, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(UU, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(UU, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.LFU.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(ap), this.transparentDraws.sort(gp)
  }
  collectGroup(UU, uU, FU, tU, aU) {
    const gU = this.modelMeshes.group(uU),
      pU = this.LFU.group(uU),
      nU = 0 === uU ? null === pU || void 0 === pU ? void 0 : pU.opaque : void 0;
    this.collectList(UU, null === gU || void 0 === gU ? void 0 : gU.opaque, nU || null === pU || void 0 === pU ? void 0 : pU.opaque, uU, !1, FU, aU), nU && (this.LFU.drawn += this.maker.bundleDraws(UU, nU, uU)), this.collectList(UU, null === gU || void 0 === gU ? void 0 : gU.alphaTest, void 0, uU, !1, FU, aU), this.collectList(UU, null === gU || void 0 === gU ? void 0 : gU.transparent, null === pU || void 0 === pU ? void 0 : pU.transparent, uU, !0, tU, aU)
  }
  collectList(UU, uU, FU, tU, aU, gU, pU) {
    var nU;
    const NU = gU.length;
    uU && this.maker.pushDraws(UU, uU.units, uU.units.length, tU, aU, gU, uU.rows), FU && (this.LFU.drawn += this.maker.pushDraws(UU, FU, FU.length, tU, aU, gU));
    const dU = aU ? null === (nU = this.modelMeshes.group(tU)) || void 0 === nU ? void 0 : nU.text : void 0;
    dU && this.maker.pushDraws(UU, dU.units, dU.units.length, tU, !0, gU, dU.rows), pU && pp(gU, NU)
  }
}

function ap(UU, uU) {
  return UU.program.id - uU.program.id || UU.material.owner.uniqueId - uU.material.owner.uniqueId
}

function gp(UU, uU) {
  return UU.material.owner.uniqueId - uU.material.owner.uniqueId
}

function pp(UU, uU) {
  for (let FU = uU + 1; FU < UU.length; FU++) {
    const tU = UU[FU];
    let aU = FU - 1;
    for (; aU >= uU && gp(UU[aU], tU) > 0; aU--) UU[aU + 1] = UU[aU];
    UU[aU + 1] = tU
  }
}
const np = {};

function Np(UU) {
  return UU.hasThinInstances ? "thin" : UU.QdU || UU._userInstancedBuffersStorage ? "instanced" : "none"
}

function dp(UU, uU, FU) {
  return UU ? (FU._needUVs = !0, UU.optimizeUVAllocation && (0, yU.K)(UU.matrix) ? (FU[`${uU}DIRECTUV`] = UU.uvSet + 1, FU[`MAINUV${UU.uvSet+1}`] = !0) : FU[`${uU}DIRECTUV`] = 0, !0) : (FU[`${uU}DIRECTUV`] = 0, !1)
}

function Ap(UU) {
  const uU = new Map;
  for (const FU in UU) {
    if (95 === FU.charCodeAt(0)) continue;
    const tU = UU[FU],
      aU = typeof tU;
    "number" === aU || "string" === aU ? uU.set(FU, String(tU)) : tU && "function" !== aU && uU.set(FU, !0)
  }
  return uU
}

function op(UU) {
  let uU = "";
  for (const [FU, tU] of UU) uU += !0 === tU ? `${FU};` : `${FU}=${tU};`;
  return uU
}

function Wp(UU) {
  const uU = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: FU
    }
    of UU.features)
    for (const UU in FU) uU[UU] = FU[UU];
  return uU
}

function Kp(UU) {
  const uU = UU.parts.geometry;
  return null !== uU && void 0 !== uU && uU.live ? uU : null
}

function xp(UU) {
  var uU;
  return null !== (uU = Kp(UU)) && void 0 !== uU ? uU : np
}
class Lp {
  constructor(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = UU, this.warnOnce = uU, this.programWithModel = FU, this.packFailed = tU, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(UU, uU, FU, tU, aU) {
    const gU = uU.owner;
    let pU = this.drawStates.get(uU);
    if (!pU) {
      const UU = uU.parts.materials[uU.range];
      if (!UU) return this.warnOnce("model", `${FU.name} on ${gU.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      pU = {
        defines: Wp(UU),
        model: UU,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: aU,
        groupId: tU,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(uU, pU)
    }
    if (this.programCurrent(pU, uU, aU, tU)) return pU.program;
    const {
      model: nU
    } = pU, NU = xp(uU), dU = this.instanceLayout(gU, aU), AU = this.definesBits(gU);
    if (!this.prepareModelDefines(UU, gU, nU, pU.defines, tU, aU)) return null;
    pU.instancing = aU, pU.groupId = tU, pU.modelVersion = nU.version, pU.geometry = NU, pU.instanceLayout = dU, pU.definesBits = AU;
    const oU = op(Ap(pU.defines));
    return oU === pU.definesKey && pU.packVariant === this.modelPackVariant && pU.program && !this.packFailed(pU.program) || (pU.definesKey = oU, pU.packVariant = this.modelPackVariant, pU.program = this.programWithModel(nU, pU.defines, oU)), pU.program
  }
  programCurrent(UU, uU, FU, tU) {
    return null !== UU.program && !this.packFailed(UU.program) && UU.instancing === FU && UU.groupId === tU && this.definesHold(UU, uU, FU)
  }
  definesHold(UU, uU, FU) {
    return UU.modelVersion === UU.model.version && UU.geometry === xp(uU) && UU.instanceLayout === this.instanceLayout(uU.owner, FU) && UU.definesBits === this.definesBits(uU.owner) && UU.packVariant === this.modelPackVariant
  }
  modelPackKind(UU) {
    var uU;
    return 0 === this.modelPackVariant ? null : null !== (uU = (0, hU.y)(UU, PU.f.name)) && void 0 !== uU && uU.active ? "placed" : UU.item ? "item" : UU.lifeform ? "lifeform" : UU.box ? "box" : null
  }
  instanceLayout(UU, uU) {
    var FU, tU, aU;
    return "thin" === uU ? null !== (aU = this.resources.VuU.get(UU)) && void 0 !== aU ? aU : null : "instanced" === uU && null !== (FU = null === (tU = UU._userInstancedBuffersStorage) || void 0 === tU ? void 0 : tU.interleavedKinds) && void 0 !== FU ? FU : null
  }
  definesBits(UU) {
    const uU = this.view;
    return (UU.visibility < 1 ? 1 : 0) | (UU.hasVertexAlpha ? 2 : 0) | (UU.applyFog ? 4 : 0) | (UU.useVertexColors ? 8 : 0) | (UU.nonUniformScaling ? 16 : 0) | (uU.fogEnabled && 0 !== uU.fogMode ? 32 : 0) | (uU.lightsEnabled ? 64 : 0) | uU.lightCount << 7
  }
  prepareLightDefines(UU, uU, FU) {
    let tU = 0;
    if (this.view.lightsEnabled && !uU) {
      const uU = Math.min(FU, 4);
      for (; tU < this.view.lightCount && (UU[`LIGHT${tU}`] = !0, UU[`LITE_LIGHT${tU}_SLOT`] = tU, tU++, UU._needNormals = !0, tU !== uU););
    }
    for (let aU = tU; aU < 4; aU++) UU[`LIGHT${aU}`] = !1, UU[`LITE_LIGHT${aU}_SLOT`] = void 0
  }
  prepareModelDefines(UU, uU, FU, tU, aU, gU) {
    const {
      features: pU
    } = FU;
    tU._needNormals = !1, tU._needUVs = !1;
    const nU = this.view;
    this.prepareLightDefines(tU, FU.disableLighting, FU.maxSimultaneousLights), tU.MAINUV1 = !1, tU.MAINUV2 = !1;
    const NU = FU.diffuseTexture;
    NU ? (tU._needUVs = !0, tU.DIFFUSE = !0, NU.optimizeUVAllocation && (0, yU.K)(NU.matrix) ? (tU.DIFFUSEDIRECTUV = NU.uvSet + 1, tU[`MAINUV${NU.uvSet+1}`] = !0) : tU.DIFFUSEDIRECTUV = 0, NU.uvSet > 1 && this.warnOnce(`uvset:${FU.name}`, `${FU.name} samples UV set ${NU.uvSet+1}, which is not supported`)) : (tU.DIFFUSE = !1, tU.DIFFUSEDIRECTUV = 0);
    const dU = FU.opacityTexture,
      AU = FU.emissiveTexture;
    tU.OPACITY = dp(dU, "OPACITY", tU), tU.OPACITYRGB = null !== dU && dU.getAlphaFromRGB, tU.EMISSIVE = dp(AU, "EMISSIVE", tU), (dU && dU.uvSet > 1 || AU && AU.uvSet > 1) && this.warnOnce(`uvset:${FU.name}`, `${FU.name} samples a UV set past 2, which is not supported`);
    const oU = FU.reflectionTexture,
      WU = null !== oU;
    if (WU) {
      if (!this.resources.boundTexture(oU)) return !1;
      tU._needNormals = !0
    }
    tU.REFLECTION = WU, tU.REFLECTIONMAP_3D = WU, tU.REFLECTIONMAP_SKYBOX = WU, tU.REFLECTIONMAP_OPPOSITEZ = WU && (UU.useRightHandedSystem ? !oU.invertZ : oU.invertZ), tU.ROUGHNESS = WU && FU.roughness > 0, tU.REFLECTIONOVERALPHA = WU && FU.useReflectionOverAlpha, tU.LITE_REFLECTION_LUMINANCE = WU && "cube" === oU.source.kind && oU.source.luminance, (uU.skeleton || uU.morphTargetManager) && this.warnOnce(`skin:${uU.name}`, `${uU.name} has bones or morph targets, which are not supported`), tU.FOG = FU.fogEnabled && uU.applyFog && nU.fogEnabled && 0 !== nU.fogMode, tU.NONUNIFORMSCALING = uU.nonUniformScaling;
    const {
      visibility: KU,
      hasVertexAlpha: xU
    } = uU;
    tU.ALPHATEST = (0, hU.$)(FU, KU, xU), tU.ALPHAFROMDIFFUSE = (0, hU.qb)(FU), tU.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== FU.transparencyMode, tU.ALPHABLEND = null === FU.transparencyMode || (0, hU.X)(FU, KU, xU), tU.PREMULTIPLYALPHA = 7 === FU.alphaMode || 8 === FU.alphaMode, tU.EMISSIVEASILLUMINATION = FU.useEmissiveAsIllumination, tU.LINKEMISSIVEWITHDIFFUSE = FU.linkEmissiveWithDiffuse, tU.TWOSIDEDLIGHTING = !FU.backFaceCulling && FU.twoSidedLighting, tU.INSTANCES = "none" !== gU, tU.THIN_INSTANCES = "thin" === gU, tU.LITE_FRONT_LAYER = aU >= 1;
    for (const {
        feature: GU,
        state: PU,
        active: hU
      }
      of pU) {
      var LU, eU;
      if (hU) null === (LU = (eU = (0, Zu.f)(GU)).prepareDefinesBeforeAttributes) || void 0 === LU || LU.call(eU, PU, tU, UU, uU)
    }
    this.modelPackKind(FU) && (tU._needNormals = !0), tU.NORMAL = tU._needNormals && uU.isVerticesDataPresent("normal"), tU.UV1 = tU._needUVs && uU.isVerticesDataPresent("uv"), tU.UV2 = tU._needUVs && uU.isVerticesDataPresent("uv2");
    const bU = uU.useVertexColors && uU.isVerticesDataPresent("color");
    tU.VERTEXCOLOR = bU, tU.VERTEXALPHA = uU.hasVertexAlpha && bU, tU.INSTANCESCOLOR = "none" !== gU && uU.isVerticesDataPresent("instanceColor");
    for (const {
        feature: GU,
        state: PU,
        active: hU
      }
      of pU) {
      var qU, CU;
      if (hU) null === (qU = (CU = (0, Zu.f)(GU)).prepareDefines) || void 0 === qU || qU.call(CU, PU, tU, UU, uU, FU)
    }
    const vU = UU.uL();
    for (const {
        feature: GU,
        state: PU,
        active: hU
      }
      of pU) {
      var iU, sU;
      if (hU && !1 === (null === (iU = (sU = (0, Zu.f)(GU)).isReadyForSubMesh) || void 0 === iU ? void 0 : iU.call(sU, PU, tU, UU, vU))) return !1
    }
    return !0
  }
}

function ep(UU, uU, FU) {
  return UU.codeVersion !== uU.version && function(UU, uU) {
    const FU = [],
      tU = [];
    for (const {
        feature: WU,
        state: KU,
        active: xU
      }
      of uU.features) {
      var aU, gU, pU, nU;
      if (xU) bp(null === (aU = (gU = (0, Zu.f)(WU)).getCustomCode) || void 0 === aU ? void 0 : aU.call(gU, KU, "vertex", sU.c.WGSL), FU), bp(null === (pU = (nU = (0, Zu.f)(WU)).getCustomCode) || void 0 === pU ? void 0 : pU.call(nU, KU, "fragment", sU.c.WGSL), tU)
    }
    const NU = [];
    for (const {
        feature: WU,
        state: KU
      }
      of uU.features) {
      var dU, AU;
      const UU = null === (dU = (AU = (0, Zu.f)(WU)).getUniforms) || void 0 === dU ? void 0 : dU.call(AU, KU, sU.c.WGSL);
      for (const uU of null !== (oU = null === UU || void 0 === UU ? void 0 : UU.ubo) && void 0 !== oU ? oU : []) {
        var oU;
        uU.size && uU.type && NU.push({
          name: uU.name,
          type: uU.type,
          arraySize: uU.arraySize
        })
      }
    }
    UU.vertexCode = FU, UU.fragmentCode = tU, UU.pluginUniforms = NU, UU.codeKey = JSON.stringify([FU, tU, NU]), UU.codeVersion = uU.version
  }(UU, uU), `${FU}#${UU.codeKey}`
}

function bp(UU, uU) {
  if (UU)
    for (const FU in UU) UU[FU] && uU.push([FU, UU[FU]])
}
const qp = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class Cp {
  constructor(UU) {
    this.warnOnce = UU, this.states = new Map
  }
  renderState(UU, uU, FU, tU) {
    var aU;
    let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      pU = null !== (aU = UU.sideOrientation) && void 0 !== aU ? aU : uU.sideOrientation;
    uU._getWorldMatrixDeterminant() < 0 && (pU = 0 === pU ? 1 : 0);
    const nU = "triangle-list" === gU,
      NU = FU ? UU.alphaMode : 0,
      dU = (!FU || (0 === NU || UU.forceDepthWrite)) && !UU.disableDepthWrite,
      AU = nU && UU.backFaceCulling ? UU.cullBackFaces ? "back" : "front" : "none",
      oU = nU && 0 !== pU ? "ccw" : "cw",
      WU = UU.depthFunction,
      KU = nU ? UU.zOffset : 0,
      xU = nU ? UU.zOffsetUnits : 0,
      LU = !UU.disableColorWrite;
    return tU && tU.alphaMode === NU && tU.depthWrite === dU && tU.depthFunction === WU && tU.cullMode === AU && tU.frontFace === oU && tU.zOffset === KU && tU.zOffsetUnits === xU && tU.colourWrite === LU && tU.topology === gU ? tU : this.stateFor(NU, dU, WU, AU, oU, KU, xU, LU, gU)
  }
  stateFor(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
    const dU = `${UU}|${uU}|${FU}|${tU}|${aU}|${gU}|${pU}|${nU}|${NU}`;
    let AU = this.states.get(dU);
    if (!AU) {
      var oU;
      const WU = UU ? gu(UU) : null;
      UU && !WU && this.warnOnce(`alpha:${UU}`, `alpha mode ${UU} is not supported`), AU = {
        key: dU,
        alphaMode: UU,
        depthFunction: FU,
        zOffset: gU,
        zOffsetUnits: pU,
        topology: NU,
        blend: WU,
        depthWrite: uU,
        depthCompare: FU && null !== (oU = qp.get(FU)) && void 0 !== oU ? oU : null,
        cullMode: tU,
        frontFace: aU,
        depthBias: -pU,
        depthBiasSlopeScale: -gU,
        colourWrite: nU
      }, this.states.set(dU, AU)
    }
    return AU
  }
}
var vp = FU(40667);

function ip(UU) {
  if (!UU.frozen) return -1;
  let uU = UU.version;
  for (const {
      feature: FU,
      state: tU,
      active: aU
    }
    of UU.features) {
    if (!aU || !FU.bind) continue;
    const UU = (0, Zu.f)(FU).uniformsVersion;
    if (!UU) return -1;
    uU += UU(tU)
  }
  return uU
}
class sp {
  constructor(UU, uU, FU) {
    this.slots = UU, this.data = uU, this.textures = FU, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(UU, uU) {
    this.write4(UU, uU, 0, 0, 0, 1)
  }
  updateFloat2(UU, uU, FU) {
    this.write4(UU, uU, FU, 0, 0, 2)
  }
  updateFloat3(UU, uU, FU, tU) {
    this.write4(UU, uU, FU, tU, 0, 3)
  }
  updateFloat4(UU, uU, FU, tU, aU) {
    this.write4(UU, uU, FU, tU, aU, 4)
  }
  updateVector3(UU, uU) {
    this.write4(UU, uU.x, uU.y, uU.z, 0, 3)
  }
  updateVector4(UU, uU) {
    this.write4(UU, uU.x, uU.y, uU.z, uU.w, 4)
  }
  updateColor3(UU, uU) {
    this.write4(UU, uU.r, uU.g, uU.b, 0, 3)
  }
  updateColor4(UU, uU, FU) {
    this.write4(UU, uU.r, uU.g, uU.b, FU, 4)
  }
  updateFloatsFrom(UU, uU, FU, tU) {
    const aU = this.slots.get(UU);
    if (!aU) return;
    const gU = this.data,
      pU = aU.offset;
    for (let nU = 0; nU < tU; nU++) gU[pU + nU] = uU[FU + nU]
  }
  updateFloat3TimesFloats(UU, uU, FU, tU) {
    const aU = this.slots.get(UU);
    if (!aU) return;
    const gU = this.data,
      pU = aU.offset;
    gU[pU] = uU[FU] * tU[0], gU[pU + 1] = uU[FU + 1] * tU[1], gU[pU + 2] = uU[FU + 2] * tU[2]
  }
  cFU(UU, uU) {
    const FU = this.slots.get(UU);
    FU && this.data.set(uU.m, FU.offset)
  }
  updateMatrixFloats(UU, uU) {
    const FU = this.slots.get(UU);
    FU && this.data.set(uU, FU.offset)
  }
  updateFloatArray(UU, uU) {
    const FU = this.slots.get(UU);
    if (!FU) return;
    if (!FU.arraySize || FU.stride === FU.floats) return void this.data.set(uU, FU.offset);
    const tU = Math.min(uU.length, FU.floats * FU.arraySize);
    for (let aU = 0; aU < tU; aU++) this.data[FU.offset + Math.floor(aU / FU.floats) * FU.stride + aU % FU.floats] = uU[aU]
  }
  updateArray(UU, uU) {
    this.updateFloatArray(UU, uU)
  }
  setTexture(UU, uU) {
    this.textures.set(UU, uU), this.expected.delete(UU)
  }
  expectTexture(UU) {
    this.textures.set(UU, null), this.expected.add(UU)
  }
  write4(UU, uU, FU, tU, aU, gU) {
    const pU = this.slots.get(UU);
    if (!pU) return;
    const nU = this.data,
      NU = pU.offset;
    nU[NU] = uU, gU > 1 && (nU[NU + 1] = FU), gU > 2 && (nU[NU + 2] = tU), gU > 3 && (nU[NU + 3] = aU)
  }
}

function Gp(UU, uU) {
  const FU = la,
    tU = vp.l,
    aU = UU.lights,
    gU = Math.min(UU.lightCount, 8);
  for (let pU = 0; pU < gU; pU++) {
    const UU = FU.lights + pU * FU.lightStride,
      gU = pU * vp.d;
    uU[UU] = aU[gU + tU.vector], uU[UU + 1] = aU[gU + tU.vector + 1], uU[UU + 2] = aU[gU + tU.vector + 2], uU[UU + 3] = aU[gU + tU.kind] === vp.h.directional ? 1 : 0, uU[UU + 4] = aU[gU + tU.diffuse], uU[UU + 5] = aU[gU + tU.diffuse + 1], uU[UU + 6] = aU[gU + tU.diffuse + 2], uU[UU + 7] = aU[gU + tU.range], uU[UU + 8] = aU[gU + tU.specular], uU[UU + 9] = aU[gU + tU.specular + 1], uU[UU + 10] = aU[gU + tU.specular + 2], uU[UU + 11] = aU[gU + tU.range]
  }
  uU[FU.fogInfos] = UU.fogMode, uU[FU.fogInfos + 1] = UU.fogStart, uU[FU.fogInfos + 2] = UU.fogEnd, uU[FU.fogInfos + 3] = UU.fogDensity, uU[FU.fogColour] = UU.fogColour[0], uU[FU.fogColour + 1] = UU.fogColour[1], uU[FU.fogColour + 2] = UU.fogColour[2], uU[FU.outputHeight] = UU.renderHeight, uU[FU.animTick] = UU.animTick, uU[FU.timeMs] = UU.timeMs
}
class Pp {
  constructor(UU) {
    this.instancesOf = UU
  }
  refreshModelUniforms(UU, uU, FU, tU) {
    const aU = ip(FU);
    if (aU >= 0 && aU === uU.heldVersion && uU.textures.get("diffuseSampler") === FU.diffuseTexture && uU.textures.get("reflectionCubeSampler") === FU.reflectionTexture && uU.textures.get("opacitySampler") === FU.opacityTexture && uU.textures.get("emissiveSampler") === FU.emissiveTexture) return !0;
    if (aU < 0)
      for (const gU of this.instancesOf(FU)) gU.heldVersion = -1;
    return this.writeModelUniforms(UU, uU, FU, tU), uU.heldVersion = aU, !1
  }
  writeModelUniforms(UU, uU, FU, tU) {
    const {
      ubo: aU
    } = uU, gU = FU.diffuseTexture, pU = FU.diffuseColor;
    aU.updateFloat4("vDiffuseColor", pU[0], pU[1], pU[2], FU.alpha), gU && (aU.updateFloat2("vDiffuseInfos", gU.uvSet, gU.level), aU.updateMatrixFloats("diffuseMatrix", gU.matrix)), aU.updateFloat("alphaCutOff", FU.alphaCutOff), aU.updateFloatsFrom("vEmissiveColor", FU.emissiveColor, 0, 3), aU.updateFloat3TimesFloats("vAmbientColor", tU.ambientColour, 0, FU.ambientColor);
    const nU = FU.specularColor;
    aU.updateFloat4("vSpecularColor", nU[0], nU[1], nU[2], FU.specularPower), aU.setTexture("diffuseSampler", gU);
    const NU = FU.opacityTexture;
    NU && (aU.updateFloat2("vOpacityInfos", NU.uvSet, NU.level), aU.updateMatrixFloats("opacityMatrix", NU.matrix)), aU.setTexture("opacitySampler", NU);
    const dU = FU.emissiveTexture;
    dU && (aU.updateFloat2("vEmissiveInfos", dU.uvSet, dU.level), aU.updateMatrixFloats("emissiveMatrix", dU.matrix)), aU.setTexture("emissiveSampler", dU);
    const AU = FU.reflectionTexture;
    AU && aU.updateMatrixFloats("reflectionMatrix", AU.matrix), aU.updateFloat2("vReflectionInfos", AU ? AU.level * UU.iblIntensity : 0, FU.roughness), aU.setTexture("reflectionCubeSampler", AU);
    const oU = UU.uL();
    for (const {
        feature: xU,
        state: LU,
        active: eU
      }
      of FU.features) {
      var WU, KU;
      if (eU) null === (WU = (KU = (0, Zu.f)(xU)).bind) || void 0 === WU || WU.call(KU, LU, aU, UU, oU)
    }
  }
}

function hp(UU) {
  const uU = UU.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(uU) ? "u32" : /i32|^vec\di$/.test(uU) ? "i32" : "f32"
}

function Ep(UU, uU) {
  const FU = UU.getSize(),
    tU = hp(uU),
    aU = UU => 4 === FU ? `${UU}x4` : 2 === FU ? `${UU}x2` : null;
  if ("f32" === tU) {
    if (5126 === UU.type) return 1 === FU ? "float32" : FU >= 2 && FU <= 4 ? `float32x${FU}` : null;
    if (!UU.normalized) return null;
    switch (UU.type) {
      case 5121:
        return aU("unorm8");
      case 5120:
        return aU("snorm8");
      case 5123:
        return aU("unorm16");
      case 5122:
        return aU("snorm16")
    }
    return null
  }
  const gU = "u32" === tU ? "uint" : "sint";
  switch (UU.type) {
    case 5125:
    case 5124:
      return 1 === FU ? `${gU}32` : FU <= 4 ? `${gU}32x${FU}` : null;
    case 5121:
    case 5120:
      return aU(`${gU}8`);
    case 5123:
    case 5122:
      return aU(`${gU}16`)
  }
  return null
}

function yp(UU) {
  var uU;
  const FU = /(8|16|32)(?:x(\d))?$/.exec(UU);
  return FU ? Number(FU[1]) / 8 * Number(null !== (uU = FU[2]) && void 0 !== uU ? uU : 1) : 4
}
class cp {
  constructor(UU, uU, FU) {
    this.resources = UU, this.limits = uU, this.warnOnce = FU, this.layouts = new Map
  }
  resolveInputs(UU, uU, FU, tU) {
    const aU = [],
      gU = FU.program.attributes,
      pU = [];
    for (let AU = 0; AU < gU.length; AU++) {
      const FU = gU[AU],
        nU = FU.optional ? null : this.resources.vertexInput(UU, FU.name, tU);
      if (!nU) {
        const UU = hp(FU.type),
          uU = "u32" === UU ? "uint32x4" : "i32" === UU ? "sint32x4" : "float32x4";
        pU.push(null);
        const tU = aU.find((UU => null === UU.data));
        tU ? tU.attributes.push({
          shaderLocation: AU,
          offset: 0,
          format: uU
        }) : aU.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: AU,
            offset: 0,
            format: uU
          }]
        });
        continue
      }
      const NU = nU.getBuffer();
      pU.push(nU);
      const dU = Ep(nU, FU.type);
      if (!dU) return this.warnOnce(`format:${uU}:${FU.name}`, `${uU}'s ${FU.name} (type ${nU.type}, size ${nU.getSize()}) has no WebGPU vertex format`), null;
      const oU = nU.getIsInstanced() ? "instance" : "vertex",
        WU = nU.byteStride,
        KU = yp(dU),
        xU = aU.find((UU => UU.data === NU && UU.stride === WU && UU.step === oU && nU.byteOffset >= UU.base && nU.byteOffset - UU.base + KU <= WU));
      xU ? xU.attributes.push({
        shaderLocation: AU,
        offset: nU.byteOffset - xU.base,
        format: dU
      }) : aU.push({
        data: NU,
        base: nU.byteOffset,
        stride: WU,
        step: oU,
        attributes: [{
          shaderLocation: AU,
          offset: 0,
          format: dU
        }]
      })
    }
    if (aU.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${uU}`, `${uU} needs ${aU.length} vertex buffers`), null;
    let nU = "";
    for (const AU of aU) {
      nU += `${AU.stride}${"instance"===AU.step?"i":"v"}`;
      for (const UU of AU.attributes) nU += `,${UU.shaderLocation}:${UU.offset}:${UU.format}`;
      nU += ";"
    }
    let NU = this.layouts.get(nU);
    NU || (NU = {
      key: nU,
      buffers: aU.map((UU => ({
        arrayStride: UU.stride,
        stepMode: UU.step,
        attributes: UU.attributes
      }))),
      instanceEnds: aU.map((UU => {
        let uU = -1;
        if ("instance" === UU.step)
          for (const FU of UU.attributes) uU = Math.max(uU, FU.offset + yp(FU.format));
        return uU
      }))
    }, this.layouts.set(nU, NU));
    const dU = aU.map((UU => UU.base));
    return {
      program: FU,
      sources: pU,
      layout: NU,
      slotData: aU.map((UU => UU.data)),
      qFU: dU,
      buffers: [],
      offsets: dU,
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

function zp(UU, uU, FU, tU) {
  const aU = uU.program.program.attributes;
  for (let gU = 0; gU < aU.length; gU++) {
    if ((aU[gU].optional ? null : FU.vertexInput(UU, aU[gU].name, tU)) !== uU.sources[gU]) return !1
  }
  return !0
}
var Jp = FU(40392);
const Sp = new Jp.tL,
  Zp = new Jp.tL,
  jp = new Jp.Quaternion,
  Qp = new Float64Array(3),
  rp = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  Ip = new WeakMap,
  kp = new Float64Array(16);

function Bp(UU, uU, FU) {
  var tU;
  const aU = FU.worldMatrix;
  UU.updateFloat3("viewFrom", aU[12], aU[13], aU[14]), UU.updateFloatsFrom("zenithOffset", uU.cameraOffset, 0, 3), UU.updateFloatsFrom("up", uU.up, 0, 3), uU.luminance > 0 && Ip.set(uU, uU.luminance);
  const gU = null !== (tU = Ip.get(uU)) && void 0 !== tU ? tU : 0;
  var pU;
  UU.updateFloat("exposure", gU), UU.updateFloat("exposureScale", gU > 0 ? (pU = gU, Math.log2(2 / Math.pow(pU, 4))) : 0), UU.updateFloat("turbidity", uU.turbidity), UU.updateFloat("rayleigh", uU.rayleigh), UU.updateFloat("mieStrength", uU.mieCoefficient), UU.updateFloat("mieFocus", uU.mieDirectionalG), UU.updateFloatsFrom("tint", uU.tint, 0, 3), UU.updateFloat("fogOn", uU.fog && FU.fogEnabled && 0 !== FU.fogMode ? 1 : 0), UU.updateFloat("ditherOn", uU.dithering ? 1 : 0);
  const nU = uU.sunPosition;
  if (Sp.set(nU[0], nU[1], nU[2]), !uU.useSunPosition) {
    const UU = Math.PI * (uU.inclination - .5),
      FU = 2 * Math.PI * (uU.azimuth - .5);
    Sp.set(uU.distance * Math.cos(FU) * Math.cos(UU), uU.distance * Math.sin(-UU), uU.distance * Math.sin(FU) * Math.cos(UU)), Jp.Quaternion.FromUnitVectorsToRef(Jp.tL.UpReadOnly, Zp.set(uU.up[0], uU.up[1], uU.up[2]), jp), Sp.rotateByQuaternionToRef(jp, Sp)
  }
  UU.updateVector3("sun", Sp), Qp[0] = Sp.x, Qp[1] = Sp.y, Qp[2] = Sp.z;
  const NU = Mu(uU, Qp, rp);
  UU.updateFloatsFrom("sunDir", NU.sunDir, 0, 3), UU.updateFloat("sunE", NU.sunE), UU.updateFloatsFrom("inScatterR", NU.inScatterR, 0, 3), UU.updateFloatsFrom("inScatterM", NU.inScatterM, 0, 3), UU.updateFloatsFrom("extinctionBeta", NU.extinctionBeta, 0, 3), UU.updateFloat("sunsetMix", NU.sunsetMix), UU.updateFloat("sunDiscE", NU.sunDiscE), UU.updateFloat("mieScale", NU.mieScale), UU.updateFloat("mieBase", NU.mieBase), UU.updateFloat("mieSlope", NU.mieSlope)
}

function Mp(UU, uU) {
  const FU = uU.fogEnabled && 0 !== uU.fogMode ? 1 : 0,
    tU = uU.fogColour;
  UU.updateFloat3("fogColour", tU[0] * FU, tU[1] * FU, tU[2] * FU), UU.updateFloatsFrom("skyLightColour", uU.skyLightColour, 0, 3), UU.updateFloatsFrom("ambientLightColour", uU.ambientLightColour, 0, 3);
  const aU = uU.waU;
  UU.updateFloat("sunOpacity", aU[0]), UU.updateFloat("moonOpacity", aU[1]), UU.updateFloat("starOpacity", aU[2])
}

function Xp(UU, uU) {
  const FU = kp;
  FU[0] = uU.far, FU[5] = uU.far, FU[10] = uU.far, FU[15] = 1;
  const tU = UU.infiniteDistance;
  for (let aU = 0; aU < 3; aU++) FU[12 + aU] = UU.position[aU] + (tU ? uU.worldMatrix[12 + aU] : 0);
  return kp
}
var Rp;
const fp = "earth-sky-lut",
  lp = new WeakMap;

function Op(UU) {
  let uU = lp.get(UU);
  if (!uU) {
    const FU = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    uU = {
      view: UU.createTexture({
        label: fp,
        size: [...Yu],
        format: "rgba16float",
        usage: FU
      }).createView(),
      sampler: UU.createSampler({
        label: fp,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, lp.set(UU, uU)
  }
  return uU
}

function Tp() {
  const {
    lookup: UU,
    lookupSampler: uU
  } = ju.B, FU = GPUShaderStage.FRAGMENT;
  return [{
    binding: UU,
    visibility: FU,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: uU,
    visibility: FU,
    sampler: {
      type: "filtering"
    }
  }]
}

function Hp(UU) {
  const {
    view: uU,
    sampler: FU
  } = Op(UU), {
    lookup: tU,
    lookupSampler: aU
  } = ju.B;
  return [{
    binding: tU,
    resource: uU
  }, {
    binding: aU,
    resource: FU
  }]
}
const mp = [...new Set((null !== (Rp = Tg().match(/\bsky\.\w+/g)) && void 0 !== Rp ? Rp : []).map((UU => UU.slice(4))))].map((UU => sg.slots.get(UU)));
class wp {
  constructor(UU, uU) {
    this.device = UU, this.handle = {}, this.drawn = new Float32Array(sg.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const FU = Op(UU);
    this.target = FU.view, uU.bindEngineTexture(this.handle, FU), this.layout = UU.createBindGroupLayout({
      label: fp,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(UU, uU) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: FU
    } = this;
    if (mp.every((uU => {
        let {
          offset: tU,
          floats: aU
        } = uU;
        for (let gU = tU; gU < tU + aU; gU++)
          if (UU[gU] !== FU[gU]) return !1;
        return !0
      }))) return;
    let tU = this.groups.get(uU);
    tU || (tU = this.device.createBindGroup({
      label: fp,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: uU
        }
      }]
    }), this.groups.set(uU, tU)), this.pending = {
      data: UU,
      group: tU
    }
  }
  encode(UU) {
    const {
      pending: uU,
      pipeline: FU
    } = this;
    if (!uU || !FU) return;
    this.pending = null, this.drawn.set(uU.data.subarray(0, this.drawn.length));
    const tU = UU.beginRenderPass({
      label: fp,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    tU.setPipeline(FU), tU.setBindGroup(0, uU.group), tU.draw(3), tU.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const UU = this.device.createShaderModule({
      label: fp,
      code: Tg()
    });
    this.device.createRenderPipelineAsync({
      label: fp,
      layout: this.device.createPipelineLayout({
        label: fp,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: UU,
        entryPoint: "vs"
      },
      fragment: {
        module: UU,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((UU => {
      this.pipeline = UU
    }), (UU => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", UU), Au(this.device, "mesh", fp, UU)
    }))
  }
}
var Yp = FU(40841),
  Vp = FU(40704);
const Dp = new Float64Array(9),
  Un = new Float64Array(3),
  un = new Float64Array(4);

function Fn(UU, uU) {
  return Dp[3 * UU] * Dp[3 * uU] + Dp[3 * UU + 1] * Dp[3 * uU + 1] + Dp[3 * UU + 2] * Dp[3 * uU + 2]
}

function tn(UU, uU, FU) {
  return Un[UU] * Un[uU] - Fn(UU, uU) / FU
}

function an(UU, uU, FU, tU, aU) {
  const gU = Math.sqrt(uU * uU - UU * FU),
    pU = Math.floor((uU - gU) / FU) - 2,
    nU = Math.ceil((uU + gU) / FU) + 2,
    NU = FU > 0 && pU <= nU;
  un[aU] = NU ? Math.min(Math.max(pU, 0), tU) : 0, un[aU + 1] = NU ? Math.min(Math.max(nU, 0), tU) : tU
}

function gn(UU, uU, FU, tU, aU, gU) {
  UU[4 * uU] = FU, UU[4 * uU + 1] = tU, UU[4 * uU + 2] = aU, UU[4 * uU + 3] = gU
}

function pn(UU, uU, FU, tU, aU) {
  const gU = uU;
  if (gU[1] || gU[3] || gU[4] || gU[7] || gU[12] || gU[13] || gU[15] || !(gU[0] && gU[5] && gU[11] && tU > 0 && aU > 0)) return !1;
  const pU = 1 / gU[11],
    nU = 2 / (gU[0] * tU),
    NU = -2 / (gU[5] * aU),
    dU = -(1 + gU[8] * pU) / gU[0],
    AU = (1 - gU[9] * pU) / gU[5];
  for (let LU = 0; LU < 3; LU++) Dp[LU] = FU[LU] * nU, Dp[3 + LU] = FU[4 + LU] * NU, Dp[6 + LU] = FU[LU] * dU + FU[4 + LU] * AU + FU[8 + LU] * pU;
  const oU = Fn(2, 2),
    WU = Math.cos(UU.angle) * Math.sqrt(oU);
  if (!(WU > 0)) return !1;
  const KU = UU.uniform,
    xU = UU.screen;
  xU[0] = Fn(0, 0) / oU, xU[1] = 2 * Fn(0, 1) / oU, xU[2] = Fn(1, 1) / oU, xU[3] = 2 * Fn(0, 2) / oU, xU[4] = 2 * Fn(1, 2) / oU;
  for (let LU = 0; LU < 3; LU++) Un[LU] = (Dp[3 * LU] * KU[0] + Dp[3 * LU + 1] * KU[1] + Dp[3 * LU + 2] * KU[2]) / WU, xU[5 + LU] = Un[LU];
  return function(UU, uU, FU, tU) {
    const aU = tn(0, 0, UU),
      gU = tn(0, 1, UU),
      pU = tn(1, 1, UU),
      nU = tn(0, 2, UU),
      NU = tn(1, 2, UU),
      dU = tn(2, 2, UU),
      AU = aU * pU - gU ** 2;
    an(pU * dU - NU ** 2, gU * NU - nU * pU, AU, uU, 0), an(aU * dU - nU ** 2, gU * nU - aU * NU, AU, FU, 2);
    const oU = un[0],
      WU = un[1],
      KU = un[2],
      xU = un[3];
    gn(tU, 0, 0, 0, uU, KU), gn(tU, 1, 0, xU, uU, FU - xU), gn(tU, 2, 0, KU, oU, xU - KU), gn(tU, 3, WU, KU, uU - WU, xU - KU), gn(tU, 4, oU, KU, WU - oU, xU - KU)
  }(oU, tU, aU, UU.cut), UU.width = tU, UU.height = aU, !0
}
class nn {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function Nn(UU, uU, FU, tU, aU) {
  const gU = UU[uU + 12] - FU[0],
    pU = UU[uU + 13] - FU[1],
    nU = UU[uU + 14] - FU[2],
    NU = Math.hypot(gU, pU, nU),
    dU = Math.hypot(UU[uU], UU[uU + 1], UU[uU + 2]),
    AU = Math.hypot(UU[uU + 4], UU[uU + 5], UU[uU + 6]);
  return NU > 0 && dU > 0 && AU > 0 && (aU.angle = Math.atan(Math.hypot(dU, AU) / (2 * NU)) + tU, aU.pad = tU, aU.ringTan = 1.6 * Math.min(dU, AU) / (2 * NU), aU.uniform[0] = gU / NU, aU.uniform[1] = pU / NU, aU.uniform[2] = nU / NU, aU.uniform[3] = Math.cos(aU.angle), !0)
}

function dn(UU, uU, FU) {
  const tU = Math.min(Math.abs(UU[0]) * uU, Math.abs(UU[5]) * FU) / 2;
  return tU > 0 ? Math.atan(1 / tU) : Math.PI / 2
}

function An(UU, uU) {
  const FU = UU.angle + uU;
  return uU <= UU.pad && FU < Math.PI / 2 && Math.tan(FU) <= UU.ringTan
}

function Wn(UU, uU) {
  const FU = UU.uniform,
    tU = -Math.sin(UU.angle);
  for (let aU = 8; aU < 24; aU += 4)
    if (uU[aU] * FU[0] + uU[aU + 1] * FU[1] + uU[aU + 2] * FU[2] < tU) return !1;
  return !0
}
const Kn = (UU, uU) => ({
    srcFactor: UU,
    dstFactor: uU,
    operation: "add"
  }),
  xn = new WeakMap,
  Ln = {
    color: Up.color,
    alpha: Kn("one", "one-minus-src-alpha")
  };
class en {
  constructor() {
    this.geometry = (0, Vp.l)(function() {
      const UU = (0, Yp.j)({
          width: 1,
          height: 1
        }),
        {
          positions: uU,
          normals: FU,
          uvs: tU,
          indices: aU
        } = UU,
        gU = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const pU of [1, 1.6])
        for (let aU = 0; aU < 4; aU++) uU.push(UU.positions[3 * aU] * pU, UU.positions[3 * aU + 1] * pU, 0), FU.push(0, 0, -1), tU.push((UU.uvs[2 * aU] - .5) * pU + .5, (UU.uvs[2 * aU + 1] - .5) * pU + .5), gU.push(1, 1, 1, 0);
      for (let pU = 0; pU < 4; pU++) {
        const UU = (pU + 1) % 4;
        aU.push(4 + pU, 8 + pU, 8 + UU, 4 + pU, 8 + UU, 4 + UU)
      }
      return {
        positions: uU,
        normals: FU,
        uvs: tU,
        indices: aU,
        named: {
          color: gU
        }
      }
    }()), this.cone = new nn, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new nn, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  hK(UU, uU, FU) {
    this.projection.set(FU.projectionMatrix);
    const tU = dn(FU.projectionMatrix, FU.renderWidth, FU.renderHeight),
      aU = this.eye;
    for (let pU = 0; pU < 3; pU++) aU[pU] = FU.worldMatrix[12 + pU];
    this.width = FU.renderWidth, this.height = FU.renderHeight, this.sighted = null;
    let gU = null;
    for (const pU of UU) {
      const UU = pU.material.model,
        nU = pU.slotOffset / 4,
        NU = this.spare;
      if (null !== UU && void 0 !== UU && UU.skyBody && UU.alpha * uU[nU + 16] > 0 && (this.sighted ??= pU, Nn(uU, nU, aU, tU, NU) && Wn(NU, FU.frustum) && An(NU, tU))) {
        if (gU) return null;
        gU = pU, this.spare = this.cone, this.cone = NU, this.opaque = UU.alpha * uU[nU + 16] >= 1
      }
    }
    return gU && pn(this.cone, FU.projectionMatrix, FU.worldMatrix, FU.renderWidth, FU.renderHeight) ? gU : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(UU, uU, FU) {
    const tU = this.madeOf;
    return tU[0] === UU && tU[1] === uU && tU[2] === FU.program && tU[3] === FU.state || (tU.splice(0, 4, UU, uU, FU.program, FU.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(UU, uU) {
    (this.building ? uU && this.complete : this.warmOn.has(UU)) ? this.warmOn.add(UU): (this.warmOn.delete(UU), this.cold = !0)
  }
  secondKey(UU) {
    let uU = this.secondKeys.get(UU);
    return uU || (uU = {}, this.secondKeys.set(UU, uU)), uU
  }
  warm(UU) {
    for (const uU of UU) this.warmDraw(uU)
  }
  warmDraw(UU) {
    let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    UU ? uU.push(UU) : this.complete = !1
  }
  set(UU, uU, FU, tU, aU, gU, pU) {
    for (const nU of UU) nU === aU ? this.list.push(gU, pU) : this.list.push(nU === UU[0] ? uU : nU === FU ? tU : nU);
    this.twins.set(uU, UU[0]), this.needs.push(uU, UU[0]), tU && (this.twins.set(tU, FU), this.needs.push(tU, FU)), this.needs.push(gU, pU)
  }
  setNight(UU, uU, FU, tU) {
    this.list.push(UU[0], tU, uU);
    for (const aU of UU) aU !== UU[0] && aU !== uU && aU !== FU && this.list.push(aU);
    this.needs.push(UU[0], uU, tU)
  }
  draw(UU, uU) {
    if (0 === this.twins.size) return uU(this.list);
    const {
      cut: FU,
      width: tU,
      height: aU
    } = this.cone, gU = this.one;
    let pU = 0;
    for (const nU of this.list) {
      const NU = this.twins.get(nU);
      if (gU[0] = nU, NU) {
        for (let tU = 0; tU < FU.length; tU += 4) FU[tU + 2] > 0 && FU[tU + 3] > 0 && (UU.setScissorRect(FU[tU], FU[tU + 1], FU[tU + 2], FU[tU + 3]), gU[0] = tU < 16 ? NU : nU, pU += uU(gU));
        UU.setScissorRect(0, 0, tU, aU)
      } else pU += uU(gU)
    }
    return pU
  }
  fits(UU) {
    const {
      targetWidth: uU,
      targetHeight: FU
    } = UU;
    return uU === this.cone.width && FU === this.cone.height && An(this.cone, dn(this.projection, uU, FU))
  }
  aheadOn(UU) {
    return this.ahead && UU.targetWidth === this.width && UU.targetHeight === this.height
  }
}
class bn {
  constructor(UU, uU) {
    this.device = UU, this.resources = uU, this.version = 0, this.data = new Float32Array(nF.floats), this.ubo = new sp(nF.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(UU, uU, FU, tU) {
    var aU;
    if (! function(UU) {
        return !!UU && uF.e.some((uU => {
          var FU;
          return !(null === (FU = (0, Qu.h)(UU.defineFor(uU))) || void 0 === FU || !FU.sky)
        }))
      }(tU)) return;
    const gU = this.ubo;
    let pU = dF;
    uU && (Bp(gU, uU, UU), Mp(gU, UU), gU.updateFloat4("fogInfos", UU.fogMode, UU.fogStart, UU.fogEnd, UU.fogDensity), gU.updateFloatsFrom("boxCentre", Xp(uU, UU), 12, 3), gU.updateFloat("boxHalf", UU.far / 2), pU = AF);
    let nU = null;
    !uU && FU && (nU = this.resources.boundTexture(FU), nU && (gU.updateMatrixFloats("cubeMatrix", FU.matrix), gU.updateFloat("cubeLevel", FU.level), gU.updateFloat("cubeOppositeZ", FU.invertZ ? 1 : 0), gU.updateFloat("cubeLuminance", "cube" === FU.source.kind && FU.source.luminance ? 1 : 0), pU = oF)), gU.updateFloatsFrom("clear", UU.clearColour, 0, 3), gU.updateFloat("kind", pU), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (aU = nU) && void 0 !== aU ? aU : this.standInCube())
  }
  entries() {
    var UU;
    const uU = ju.B,
      FU = null !== (UU = this.cube) && void 0 !== UU ? UU : this.standInCube();
    return [{
      binding: uU.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: uU.cube,
      resource: FU.view
    }, {
      binding: uU.sampler,
      resource: FU.sampler
    }, ...Hp(this.device)]
  }
  bindCube(UU) {
    var uU;
    (null === (uU = this.cube) || void 0 === uU ? void 0 : uU.view) === UU.view && this.cube.sampler === UU.sampler || (this.cube = UU, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * nF.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const UU = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: UU.createView({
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
var qn = FU(42129);
const Cn = new WeakMap,
  vn = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  sn = new WeakMap;

function Gn(UU) {
  let uU = sn.get(UU);
  if (!uU) {
    const FU = ju.v,
      tU = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      aU = UU.createTexture({
        label: "shader-pack-noise",
        size: [FU, FU],
        format: "rgba8unorm",
        usage: tU
      });
    UU.queue.writeTexture({
      texture: aU
    }, (0, ju.T)(), {
      bytesPerRow: 4 * FU
    }, [FU, FU]);
    const gU = UU.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    uU = {
      view: aU.createView(),
      sampler: gU
    }, sn.set(UU, uU)
  }
  return uU
}
const Pn = {
  tile: new WeakMap,
  reach: new WeakMap
};

function hn(UU, uU) {
  let FU = Pn[uU].get(UU);
  if (!FU) {
    const tU = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [aU, gU] = "tile" === uU ? ["sky-cells", "r32float"] : ["sky-cell-reach", qn.f.reach.format];
    FU = UU.createTexture({
      label: aU,
      size: [qn.f.size, qn.f.size],
      format: gU,
      usage: tU
    }).createView(), Pn[uU].set(UU, FU)
  }
  return FU
}

function En(UU) {
  return hn(UU, "tile")
}

function yn(UU) {
  return hn(UU, "reach")
}

function cn(UU) {
  return `${UU.depth?"-depth":""}${UU.sunShadow?"-shadow":""}${UU.shadowMask?"-mask":""}${UU.sky?"-sky":""}${UU.noise?"-noise":""}${UU.cells?"-cells":""}${"reach"===UU.cells?"-reach":""}`
}

function zn(UU) {
  let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${UU.depth||uU&&UU.shadowMask?"terrain-":""}shader-pack-inputs${cn(UU)}`
}

function Jn(UU, uU) {
  let FU = Cn.get(UU);
  FU || (FU = new Map, Cn.set(UU, FU));
  const tU = cn(uU);
  let aU = FU.get(tU);
  if (!aU) {
    const gU = [{
      binding: ju.d,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: ju.i
      }
    }, {
      binding: ju.H,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (uU.depth && gU.push({
        binding: ju.z,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), uU.sunShadow && gU.push(... function() {
        const UU = GPUShaderStage.FRAGMENT,
          uU = ju.D;
        return [{
          binding: uU.uniform,
          visibility: UU,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: uU.NK,
          visibility: UU,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: uU.special,
          visibility: UU,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: uU.volume,
          visibility: UU,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: uU.sampler,
          visibility: UU,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: uU.entities,
          visibility: UU,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: uU.entityGrids,
          visibility: UU,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), uU.shadowMask && gU.push({
        binding: ju.F,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), uU.sky && gU.push(... function() {
        const UU = GPUShaderStage.FRAGMENT,
          uU = ju.B;
        return [{
          binding: uU.uniform,
          visibility: UU,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * nF.floats
          }
        }, {
          binding: uU.cube,
          visibility: UU,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: uU.sampler,
          visibility: UU,
          sampler: {
            type: "filtering"
          }
        }, ...Tp()]
      }()), uU.noise && gU.push(... function() {
        const UU = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: ju.r.texture,
          visibility: UU,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: ju.r.sampler,
          visibility: UU,
          sampler: {
            type: "filtering"
          }
        }]
      }()), uU.cells) {
      const UU = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      gU.push({
        binding: qn.f.texture,
        visibility: UU,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === uU.cells && gU.push({
        binding: qn.f.reach.texture,
        visibility: UU,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    aU = UU.createBindGroupLayout({
      label: zn(uU),
      entries: gU
    }), FU.set(tU, aU)
  }
  return aU
}

function Sn(UU) {
  return Jn(UU, vn)
}

function Zn(UU, uU) {
  if (!uU) return !1;
  const FU = (0, Qu.h)(UU);
  return !!FU && Bt(FU, uU)
}

function jn(UU) {
  var uU;
  return !(null === (uU = (0, Qu.h)(UU)) || void 0 === uU || !uU.sky)
}

function Qn(UU) {
  var uU;
  return !(null === (uU = (0, Qu.h)(UU)) || void 0 === uU || !uU.noise)
}

function rn(UU) {
  const uU = (0, Qu.h)(UU);
  return null !== uU && void 0 !== uU && uU.skyCellReach ? "reach" : !(null === uU || void 0 === uU || !uU.skyCells) && "tile"
}

function In(UU, uU) {
  let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!ea(uU)) return [];
  return [Jn(UU, {
    depth: da(uU.packVariant),
    sunShadow: Zn(uU.packVariant, FU),
    shadowMask: tU,
    sky: jn(uU.packVariant),
    noise: Qn(uU.packVariant),
    cells: rn(uU.packVariant)
  })]
}
class kn {
  constructor(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = UU, this.sunShadow = FU, this.sky = tU, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(ju.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = UU.createBuffer({
      label: "shader-pack-inputs",
      size: ju.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const aU = (0, ju.L)(uU);
    this.textures = UU.createBuffer({
      label: "shader-pack-textures",
      size: aU.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), UU.queue.writeBuffer(this.textures, 0, aU), this.bindGroup = UU.createBindGroup({
      label: "shader-pack-inputs",
      layout: Sn(UU),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: ju.d,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: ju.H,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(UU, uU, FU) {
    (0, ju.U)(this.data, {
      seconds: UU.seconds(),
      lit: FU,
      renderOffset: UU.renderOffset(),
      sunDirection: UU.sunDirection(),
      eyePosition: uU,
      shadowDirection: UU.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(UU, uU) {
    var FU;
    let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const nU = uU ? this.sunShadow : null;
    if ((uU || tU) && !nU) throw new Error("A shader pack program binds sun shadows on a page without them");
    const NU = aU ? this.sky : null;
    if (aU && !NU) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!UU && !nU && !NU && !gU && !pU) return this.bindGroup;
    UU && this.depthView !== UU && (this.depthView = UU, this.forgetGroups((UU => UU.depth))), tU && this.maskView !== tU && (this.maskView = tU, this.forgetGroups((UU => !!UU.shadowMask))), NU && this.skyVersion !== NU.version && (this.skyVersion = NU.version, this.forgetGroups((UU => !!UU.sky)));
    const dU = (UU ? 1 : 0) | (nU ? 2 : 0) | (tU ? 4 : 0) | (NU ? 8 : 0) | (gU ? 16 : 0) | (pU ? 32 : 0) | ("reach" === pU ? 64 : 0);
    let AU = null === (FU = this.partsBindGroups[dU]) || void 0 === FU ? void 0 : FU.group;
    if (!AU) {
      const uU = {
          depth: !!UU,
          sunShadow: !!nU,
          shadowMask: !!tU,
          sky: aU,
          noise: gU,
          cells: pU
        },
        FU = this.entries();
      if (UU && FU.push({
          binding: ju.z,
          resource: UU
        }), nU && FU.push(...nU.entries()), tU && FU.push({
          binding: ju.F,
          resource: tU
        }), NU && FU.push(...NU.entries()), gU) {
        const {
          view: UU,
          sampler: uU
        } = Gn(this.device);
        FU.push({
          binding: ju.r.texture,
          resource: UU
        }, {
          binding: ju.r.sampler,
          resource: uU
        })
      }
      pU && FU.push({
        binding: qn.f.texture,
        resource: En(this.device)
      }), "reach" === pU && FU.push({
        binding: qn.f.reach.texture,
        resource: yn(this.device)
      }), AU = this.device.createBindGroup({
        label: zn(uU, !0),
        layout: Jn(this.device, uU),
        entries: FU
      }), this.partsBindGroups[dU] = {
        parts: uU,
        group: AU
      }
    }
    return AU
  }
  forgetGroups(UU) {
    for (const [uU, FU] of this.partsBindGroups.entries()) FU && UU(FU.parts) && (this.partsBindGroups[uU] = void 0)
  }
  bind(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    UU.setBindGroup(ju.f, this.bindGroupFor(uU, FU, tU, aU, gU, pU))
  }
}
const Bn = {
  name: "earthSky",
  uniqueId: -1
};
class Mn {
  constructor(UU, uU, FU) {
    this.meshes = UU, this.device = uU, this.resources = FU, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new en, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const UU = this.skyPackVariant,
      uU = Yg(UU),
      FU = this.meshes.programOnce(uU, uU, {
        ...vn,
        noise: Qn(UU),
        cells: rn(UU)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => Vg(UU)));
    return FU && !FU.failed ? FU : this.plainEarthSky(!1)
  }
  plainEarthSky(UU) {
    return UU ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", Vg(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", Vg(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const UU = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(Yg(this.skyPackVariant));
    return UU && !UU.failed ? UU.key : "earthSky"
  }
  pushEarthSky(UU, uU) {
    this.earthSkyLut ??= new wp(this.device, this.resources);
    const FU = this.meshes.lists.skyDraws[0],
      tU = FU && function(UU) {
        var uU;
        const FU = UU.material.model,
          tU = null === FU || void 0 === FU ? void 0 : FU.reflectionTexture,
          aU = null === (uU = UU.unit) || void 0 === uU ? void 0 : uU.owner;
        if (null === FU || void 0 === FU || !FU.stars || !tU || "cube" !== tU.source.kind || !tU.source.luminance || tU.invertZ || !aU) return !1;
        return function(UU) {
          for (let uU = 0; uU < 16; uU++)
            if (UU[uU] !== (uU % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(tU.matrix) && aU.infiniteDistance && function(UU) {
          const uU = UU[0];
          return uU > 0 && UU[5] === uU && UU[10] === uU && 0 === UU[1] && 0 === UU[2] && 0 === UU[4] && 0 === UU[6] && 0 === UU[8] && 0 === UU[9]
        }(aU.getWorldMatrix().m) && !(FU.fogEnabled && aU.applyFog)
      }(FU) ? FU : null;
    let aU = null;
    if (tU) {
      const UU = tU.material.model.reflectionTexture;
      aU = this.starsAt ??= {
        cube: UU,
        brightness: 0
      }, aU.cube = UU, aU.brightness = function(UU, uU) {
        var FU, tU;
        const aU = UU.material.model;
        return aU.reflectionTexture.level * uU * aU.alpha * (null !== (FU = null === (tU = UU.unit) || void 0 === tU ? void 0 : tU.owner.visibility) && void 0 !== FU ? FU : 1)
      }(tU, uU)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(UU, tU, aU);
    const gU = !!aU && aU.brightness > 0,
      pU = this.earthSkyDraw(this.plainEarthSky(gU), UU, aU);
    if (!pU) return;
    this.placeEarthSky(pU, UU);
    const nU = this.meshes.compiling > 0 || !pU.inputs.pipeline;
    !gU && nU ? this.standIn(pU, this.plainEarthSky(!0), UU, aU) : nU && this.earthSkyStarless && this.standIn(pU, this.earthSkyStarless, UU, null), tU && this.meshes.lists.skyDraws.shift(), pU.warms = tU, this.meshes.lists.skyDraws.unshift(pU)
  }
  pushPackSky(UU, uU, FU) {
    const tU = this.packSkyProgram(),
      aU = tU.program.material.slots.has(Pg),
      gU = uU && FU.brightness > 0 && aU ? this.starsProgram(!1) : null,
      pU = gU && this.earthSkyDraw(gU, UU, FU),
      nU = this.earthSkyDraw(tU, UU, null);
    if (!nU) return;
    this.placeEarthSky(nU, UU);
    const NU = pU && this.earthSkyDraw(tU, UU, null, !0);
    NU && (NU.slotOffset = pU.slotOffset = nU.slotOffset, NU.whileCompiling = nU, NU.needs = pU, pU.whileCompiling = uU, pU.needs = NU, this.meshes.lists.skyDraws[0] = pU), this.meshes.lists.skyDraws.unshift(NU || nU), aU && this.pushSkyBodyCover(UU, tU, NU ? pU : null, FU)
  }
  pushSkyBodyCover(UU, uU, FU, tU) {
    const aU = this.skyBodyCover,
      gU = this.meshes.lists.skyDraws,
      pU = aU.hK(gU, this.meshes.meshSlots.data, this.meshes.view),
      nU = aU.sighted;
    if (!nU && !tU) return;
    if (this.coverProgram(uU), !pU) {
      if (nU && (aU.ahead = !0, aU.warming("ahead", uU, nU))) {
        if (aU.warmDraw(this.bodyCoverDraw(nU, nU.program, 2)), this.ringedProgram(nU)) {
          const gU = this.coverDraws(UU, uU, FU, tU, nU);
          aU.warm(FU ? gU : [gU[0], gU[2], gU[3]]), this.warmCoverGate(UU, uU, FU)
        }
        FU || this.warmDusk(UU, uU)
      }
      return
    }
    const NU = null !== FU && aU.opaque,
      dU = aU.warming(NU ? "once" : FU ? "pass" : "day", uU, pU);
    if (NU) {
      const nU = this.bodyCoverDraw(pU, pU.program, 2);
      return void(nU && (nU.count = 6, aU.setNight(gU, FU, pU, nU), dU && this.ringedProgram(pU) && (aU.warm(this.coverDraws(UU, uU, FU, tU, pU)), this.warmCoverGate(UU, uU, FU))))
    }
    const AU = this.coverDraws(UU, uU, FU, tU, pU),
      oU = AU[0],
      WU = AU[1],
      KU = AU[2],
      xU = AU[3];
    oU && KU && xU && (WU || !FU) && (oU.slotOffset = gU[0].slotOffset, WU && (WU.slotOffset = oU.slotOffset), aU.set(gU, oU, FU, WU, pU, KU, xU), dU && (aU.warmDraw(this.bodyCoverDraw(pU, pU.program, 2)), this.warmCoverGate(UU, uU, FU))), dU && !FU && (aU.ahead ||= !this.ringedProgram(pU), this.warmDusk(UU, uU))
  }
  warmCoverGate(UU, uU, FU) {
    const tU = this.coverProgram(uU);
    this.skyBodyCover.warmDraw(tU && this.earthSkyDraw(tU, UU, null, null === FU, this.skyBodyCover.cone.screen))
  }
  warmDusk(UU, uU) {
    const FU = this.skyBodyCover;
    FU.warmDraw(this.earthSkyDraw(this.starsProgram(!1), UU, null), FU.dusk), FU.warmDraw(this.earthSkyDraw(this.starsProgram(!0), UU, null, !1, FU.cone.screen), FU.dusk), FU.warmDraw(this.earthSkyDraw(uU, UU, null, !0), FU.dusk)
  }
  coverDraws(UU, uU, FU, tU, aU) {
    const gU = this.coverProgram(uU),
      pU = this.skyBodyCover.cone.screen,
      nU = this.coverMade;
    nU[0] = gU && this.earthSkyDraw(gU, UU, null, null !== FU, pU), nU[1] = FU && this.earthSkyDraw(this.starsProgram(!0), UU, tU, !1, pU);
    const NU = this.ringedProgram(aU);
    return nU[2] = NU && this.bodyCoverDraw(aU, NU, 0), nU[3] = NU && nU[2] && this.bodyCoverDraw(aU, NU, 1), nU
  }
  coverProgram(UU) {
    var uU;
    if ((null === (uU = this.covered) || void 0 === uU ? void 0 : uU[0]) !== UU) {
      const uU = this.meshes.programOnce(`${UU.key}-cover`, `${UU.key}-cover`, UU.packParts, "the sky's cover of the sun and moon", (() => Vg(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [UU, uU], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(UU) {
    return UU ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Dg(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Dg(), "earthSky")
  }
  ringedProgram(UU) {
    const uU = this.ringedPrograms.get(UU.program);
    if (void 0 !== uU) return uU;
    const FU = this.meshes.drawDefines.drawStates.get(UU.unit);
    if (!FU) return null;
    const tU = FU.defines,
      aU = {
        ...tU,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      gU = tU.ALPHABLEND && !(tU.ALPHATEST || tU.VERTEXCOLOR || tU.INSTANCES || tU.PREMULTIPLYALPHA) ? this.meshes.programWithModel(FU.model, aU, op(Ap(aU))) : null;
    return this.ringedPrograms.set(UU.program, gU), gU
  }
  bodyCoverDraw(UU, uU, FU) {
    const tU = this.skyBodyCover.geometry,
      aU = UU.material.model,
      gU = this.meshes.modelInstance(aU, uU),
      pU = gU.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(UU.unit.owner.vY(), gU, aU, this.meshes.view),
      nU = 1 === FU ? this.skyBodyCover.secondKey(gU) : gU,
      NU = this.meshes.bindMaterial(gU, pU) && this.meshes.vertexInputs(nU, tU, "skyBodyCover", uU, tU),
      dU = this.resources.modelIndex(tU),
      AU = this.resources.gpuBuffer(dU);
    if (!NU || !AU) return null;
    const oU = this.meshes.makeDraw(uU, NU, function(UU) {
      let uU = xn.get(UU);
      if (!uU) {
        const FU = Kn("dst-alpha", "one-minus-dst-alpha");
        uU = [{
          ...UU,
          key: `${UU.key}|cover-body1`,
          blend: Kn("zero", "one"),
          blendAlpha: Kn("zero", "src-alpha")
        }, {
          ...UU,
          key: `${UU.key}|cover-body2`,
          blend: FU,
          blendAlpha: Kn("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...UU,
          key: `${UU.key}|cover-night`,
          blend: FU,
          blendAlpha: Kn("zero", "zero"),
          canvasAlphaOne: !0
        }], xn.set(UU, uU)
      }
      return uU
    }(UU.state)[FU], gU, 1);
    return oU.indexBuffer = AU, oU.indexFormat = this.resources.indexFormat(dU), oU.count = 30, oU.slotOffset = UU.slotOffset, oU
  }
  placeEarthSky(UU, uU) {
    this.earthSkyLut.update(UU.material.data, UU.material.buffer);
    const FU = Xp(uU, this.meshes.view);
    UU.slotOffset = this.meshes.writeMeshSlot(FU, 1), UU.whileCompiling = null, UU.warms = null
  }
  standIn(UU, uU, FU, tU) {
    const aU = uU === UU.program ? null : this.earthSkyDraw(uU, FU, tU);
    aU && (aU.slotOffset = UU.slotOffset, aU.whileCompiling = aU.needs = aU.warms = null, UU.whileCompiling = aU)
  }
  earthSkyDraw(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const gU = tU ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let pU = gU.get(UU);
    pU || (pU = this.meshes.newMaterialInstance(Bn, null, UU), pU.ubo.setTexture(fg.name, this.earthSkyLut.handle), gU.set(UU, pU)), Bp(pU.ubo, uU, this.meshes.view), aU && pU.ubo.updateFloatsFrom(yg, aU, 0, 8), "earthSky" === UU.kind ? (pU.ubo.updateFloat("stars", FU ? FU.brightness : 0), pU.ubo.setTexture(ig.name, FU ? FU.cube : this.noStarsCube())) : (Mp(pU.ubo, this.meshes.view), pU.ubo.updateFloat(Pg, tU ? 1 : 0));
    const nU = this.meshes.vertexInputs(pU, Bn, "earthSky", UU, null);
    if (UU.failed || !nU || !this.meshes.bindMaterial(pU, !1)) return null;
    let NU = nU.state;
    if (!NU)
      if (NU = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), UU === this.earthSkyStarsOnly || UU === this.earthSkyStarsCover) {
        const {
          color: uU,
          alpha: FU
        } = UU === this.earthSkyStarsOnly ? Up : Ln;
        NU = {
          ...NU,
          key: `${NU.key}|stars`,
          blend: uU,
          blendAlpha: FU
        }
      } else tU && (NU = {
        ...NU,
        key: `${NU.key}|open`,
        gateOpen: !0
      });
    const dU = this.meshes.makeDraw(UU, nU, NU, pU, 1);
    return dU.count = bg.length, dU
  }
  noStarsCube() {
    if (!this.noStars) {
      const UU = "earth-sky-no-stars",
        uU = this.device.createTexture({
          label: UU,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: uU.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: UU
        })
      })
    }
    return this.noStars
  }
}
const Xn = "sky-cells",
  Rn = new WeakMap;

function fn(UU, uU) {
  return UU.createBindGroupLayout({
    label: Xn,
    entries: uU
  })
}
class On {
  constructor(UU) {
    this.device = UU, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const uU = GPUShaderStage.COMPUTE,
      {
        out: FU
      } = qn.f.bindings,
      tU = fn(UU, [{
        binding: FU,
        visibility: uU,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      aU = fn(UU, [{
        binding: ju.d,
        visibility: uU,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: ju.r.texture,
        visibility: uU,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: ju.r.sampler,
        visibility: uU,
        sampler: {
          type: "filtering"
        }
      }]),
      gU = fn(UU, []);
    this.layout = UU.createPipelineLayout({
      label: Xn,
      bindGroupLayouts: [tU, gU, gU, aU]
    });
    const pU = UU.createBuffer({
        label: Xn,
        size: ju.i,
        usage: GPUBufferUsage.UNIFORM
      }),
      nU = Gn(UU);
    this.groups = {
      own: UU.createBindGroup({
        label: Xn,
        layout: tU,
        entries: [{
          binding: FU,
          resource: En(UU)
        }]
      }),
      empty: UU.createBindGroup({
        label: Xn,
        layout: gU,
        entries: []
      }),
      pack: UU.createBindGroup({
        label: Xn,
        layout: aU,
        entries: [{
          binding: ju.d,
          resource: {
            buffer: pU
          }
        }, {
          binding: ju.r.texture,
          resource: nU.view
        }, {
          binding: ju.r.sampler,
          resource: nU.sampler
        }]
      })
    }
  }
  update(UU) {
    var uU, FU;
    const tU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.skyCellsCodeId()) && void 0 !== uU ? uU : 0;
    this.readsReach = 0 !== tU && !0 === (null === UU || void 0 === UU ? void 0 : UU.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), tU !== this.codeId && (this.codeId = tU, this.pipeline = null, this.failed = !1, 0 === tU || this.baked || this.build(tU));
    const aU = this.baked ? null : this.pipeline;
    (aU || (this.baked || this.failed) && this.reachDue && null !== (FU = this.reach) && void 0 !== FU && FU.pipeline) && this.submit(aU), Rn.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var UU;
    return this.readsReach && this.reached !== this.tile && !(null !== (UU = this.reach) && void 0 !== UU && UU.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(UU) {
    var uU;
    const {
      own: FU,
      empty: tU,
      pack: aU
    } = this.groups, gU = this.device.createCommandEncoder({
      label: Xn
    }), pU = gU.beginComputePass({
      label: Xn
    });
    UU && (pU.setPipeline(UU), pU.setBindGroup(0, FU), pU.setBindGroup(1, tU), pU.setBindGroup(2, tU), pU.setBindGroup(ju.f, aU), pU.dispatchWorkgroups(qn.f.workgroups, qn.f.workgroups), this.tile = this.codeId);
    const nU = this.reachDue ? null === (uU = this.reach) || void 0 === uU ? void 0 : uU.pipeline : null;
    nU && (pU.setPipeline(nU), pU.setBindGroup(0, this.reach.group), pU.dispatchWorkgroups(qn.f.reach.workgroups, qn.f.reach.workgroups), this.reached = this.tile), pU.end(), this.device.queue.submit([gU.finish()])
  }
  build(UU) {
    const uU = (0, Qu.h)(UU).code,
      FU = this.device.createShaderModule({
        label: Xn,
        code: (0, ju.P)() + uU + qn.d
      }),
      tU = qn.f.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Xn}-${tU}`,
      layout: this.layout,
      compute: {
        module: FU,
        entryPoint: tU
      }
    }).then((uU => {
      this.codeId === UU && (this.pipeline = uU)
    }), (uU => {
      this.codeId === UU && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", uU), Au(this.device, "mesh", Xn, uU))
    }))
  }
  buildReach() {
    const {
      bindings: UU,
      entry: uU
    } = qn.f.reach, FU = GPUShaderStage.COMPUTE, tU = fn(this.device, [{
      binding: UU.values,
      visibility: FU,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: UU.out,
      visibility: FU,
      storageTexture: {
        access: "write-only",
        format: qn.f.reach.format
      }
    }]), aU = [{
      binding: UU.values,
      resource: En(this.device)
    }, {
      binding: UU.out,
      resource: yn(this.device)
    }], gU = {
      group: this.device.createBindGroup({
        label: Xn,
        layout: tU,
        entries: aU
      }),
      pipeline: null,
      failed: !1
    }, pU = this.device.createShaderModule({
      label: `${Xn}-reach`,
      code: qn.e
    }), nU = this.device.createPipelineLayout({
      label: `${Xn}-reach`,
      bindGroupLayouts: [tU]
    });
    return this.device.createComputePipelineAsync({
      label: `${Xn}-${uU}`,
      layout: nU,
      compute: {
        module: pU,
        entryPoint: uU
      }
    }).then((UU => {
      gU.pipeline = UU
    }), (UU => {
      gU.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", UU), Au(this.device, "mesh", `${Xn}-reach`, UU)
    })), gU
  }
}
const Tn = 64;
class Hn {
  constructor(UU, uU, FU, tU) {
    this.device = UU, this.layout = uU, this.frameBuffer = FU, this.label = tU, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(UU) {
    if (UU * Tn <= this.data.length) return !1;
    let uU = 2 * this.data.length;
    for (; UU * Tn > uU;) uU *= 2;
    const FU = new Float32Array(uU);
    return FU.set(this.data), this.data = FU, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const aU = this.data,
      gU = UU * Tn;
    let pU = aU[gU + 16] !== FU;
    for (let nU = 0; nU < 16 && !pU; nU++) pU = aU[gU + nU] !== uU[tU + nU];
    if (pU) {
      for (let UU = 0; UU < 16; UU++) aU[gU + UU] = uU[tU + UU];
      aU[gU + 16] = FU
    }
    return pU
  }
  upload(UU, uU) {
    this.device.queue.writeBuffer(this.buffer, UU * Oa, this.data, UU * Tn, (uU - UU) * Tn)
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

function mn(UU) {
  return UU.gpu[yU.f.lite] ??= UU.materials.map(((uU, FU) => ({
    parts: UU,
    range: FU,
    owner: UU.owner
  })))
}

function wn(UU) {
  var uU, FU, tU;
  return null !== (uU = null !== (FU = null === (tU = UU.parts.materials[UU.range]) || void 0 === tU ? void 0 : tU.mirror) && void 0 !== FU ? FU : UU.owner.material) && void 0 !== uU ? uU : null
}
const Yn = ["opaque", "alphaTest", "transparent", "text"];

function Vn(UU) {
  for (const uU of Yn) UU[uU].units.length = 0, UU[uU].rows.length = 0
}
class Dn {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Su.e)("Lite: ")
  }
  attach(UU, uU) {
    this.model = UU, this.mirror = uU
  }
  get worlds() {
    return this.model.nodes.fo
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(UU) {
    return this.groups.get(UU)
  }
  forEachGroup(UU) {
    this.groups.forEach(UU)
  }
  forEachSelected(UU) {
    for (const [uU, FU] of this.groups)
      for (const tU of Yn)
        for (const aU of FU[tU].units) UU(aU.owner, "text" === tU ? "transparent" : tU, uU)
  }
  select(UU, uU) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(Vn);
    const {
      model: FU,
      mirror: tU
    } = this;
    if (!FU || !tU || !UU) return;
    this.rows.length < FU.nodes.capacity && (this.rows = new Int32Array(FU.nodes.capacity));
    const aU = this.rows,
      gU = FU.meshes;
    for (let nU = 0; nU < gU.looseCount; nU++) {
      const UU = gU.loose[nU],
        FU = tU.nodes[UU];
      FU && !FU.isBlocked && FU.isEnabled() && !FU.Qo.hasAZeroComponent && gU.selects(UU, uU.frustum) && (this.activate(FU, UU), this.selectedCount++)
    }
    const pU = gU.selectTextPlanes(uU.frustum, aU);
    for (let nU = 0; nU < pU; nU++) {
      const uU = aU[nU],
        gU = tU.nodes[uU],
        pU = FU.meshes.parts[uU];
      if (!gU.isVisible || !(gU.visibility > 0) || 0 === (gU.layerMask & UU.layerMask) || !pU) continue;
      const NU = this.groupOf(FU.meshes.layer[uU]).text;
      for (const UU of mn(pU)) NU.units.push(UU), NU.rows.push(uU);
      this.selectedCount++
    }
  }
  instanceBatch(UU) {
    const uU = this.batchOf(UU);
    return uU.dispatched || (uU.dispatched = uU.renderSelf = !0, uU.row = this.rowOf(UU)), uU
  }
  rowOf(UU) {
    return UU.row
  }
  activate(UU, uU) {
    if (!UU.JY) {
      const FU = UU;
      if (FU.QdU) {
        const UU = this.batchOf(FU);
        UU.dispatched = !0, UU.renderSelf = !0, UU.row = uU
      }
      return void this.dispatch(FU, uU, uU)
    }
    const FU = UU,
      tU = FU.rdU;
    if (tU._getWorldMatrixDeterminant() >= 0 !== FU._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${tU.name}`, `A mirrored InstancedMesh of ${tU.name} is not drawn yet`);
    const aU = this.batchOf(tU);
    aU.instances.push(FU), aU.rows.push(uU), aU.dispatched || (aU.dispatched = !0, this.dispatch(tU, uU, this.rowOf(tU)))
  }
  batchOf(UU) {
    let uU = this.batches.get(UU);
    return uU || (uU = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(UU, uU)), uU.frame !== this.frame && (uU.frame = this.frame, uU.dispatched = !1, uU.renderSelf = !1, uU.instances.length = 0, uU.rows.length = 0), uU
  }
  dispatch(UU, uU, FU) {
    const {
      layer: tU,
      parts: aU
    } = this.model.meshes;
    if (!aU[uU]) return;
    const gU = this.groupOf(tU[uU]),
      pU = UU;
    for (const nU of mn(aU[uU])) {
      const UU = wn(nU);
      if (!UU) continue;
      const uU = UU.needAlphaBlendingForMesh(pU) ? gU.transparent : UU.needAlphaTestingForMesh(pU) ? gU.alphaTest : gU.opaque;
      uU.units.push(nU), uU.rows.push(FU)
    }
  }
  groupOf(UU) {
    let uU = this.groups.get(UU);
    return uU || (uU = {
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
    }, this.groups.set(UU, uU)), uU
  }
}

function UN(UU) {
  UU.opaque.length = 0, UU.transparent.length = 0
}
class uN {
  constructor() {
    this.ld = new Map, this.enabled = [], this.groups = new Map, this.oo = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(UU) {
    if (this.ld.has(UU)) return;
    const uU = {
      mesh: UU,
      observer: UU.onEffectiveEnabledStateChangedObservable.add((UU => {
        this.QG(uU, UU)
      })),
      index: -1,
      steady: null
    };
    this.ld.set(UU, uU), this.QG(uU, UU.isEnabled())
  }
  remove(UU) {
    const uU = this.ld.get(UU);
    uU && (uU.observer.remove(!0), this.QG(uU, !1), this.ld.delete(UU))
  }
  dropSteady() {
    for (const UU of this.ld.values()) UU.steady = null
  }
  base(UU) {
    return this.ld.get(UU)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      ld: this.ld.size
    }
  }
  forEachSelected(UU) {
    for (const [uU, FU] of this.groups) {
      for (const tU of FU.opaque) UU(tU.owner, "opaque", uU);
      for (const tU of FU.transparent) UU(tU.owner, "transparent", uU)
    }
    for (const uU of this.oo) UU(uU.mesh, "opaque", 0)
  }
  group(UU) {
    return this.groups.get(UU)
  }
  forEachGroup(UU) {
    this.groups.forEach(UU)
  }
  select(UU, uU) {
    if (this.drawn = 0, this.selected = 0, this.oo.length = 0, this.groups.forEach(UN), !UU) return;
    const FU = this.enabled;
    for (let tU = 0; tU < FU.length; tU++) {
      const aU = FU[tU];
      if (aU.steady && uU(aU, UU)) {
        this.selected++, this.oo.push(aU);
        continue
      }
      const gU = aU.mesh;
      if (gU.isBlocked || gU.Qo.hasAZeroComponent) continue;
      if (!gU.isVisible || gU.visibility <= 0 || 0 === (gU.layerMask & UU.layerMask)) continue;
      if (gU.QdU) {
        this.warned.has(gU.name) || (this.warned.add(gU.name), console.warn(`Lite: thin instance base ${gU.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: pU
      } = gU;
      if (!pU) continue;
      gU.computeWorldMatrix(), this.selected++;
      const nU = this.listsFor(gU.renderingGroupId);
      for (const UU of mn(pU)) {
        const uU = wn(UU);
        uU && (uU.needAlphaBlendingForMesh(gU) ? nU.transparent.push(UU) : nU.opaque.push(UU))
      }
    }
  }
  QG(UU, uU) {
    if (uU === UU.index >= 0) return;
    UU.steady = null;
    const FU = this.enabled;
    if (uU) UU.index = FU.length, FU.push(UU);
    else {
      const uU = FU.pop();
      uU !== UU && (FU[UU.index] = uU, uU.index = UU.index), UU.index = -1
    }
  }
  listsFor(UU) {
    let uU = this.groups.get(UU);
    return uU || (uU = {
      opaque: [],
      transparent: []
    }, this.groups.set(UU, uU)), uU
  }
}
var FN = FU(43170);
class tN {
  constructor() {
    this.bundle = null, this.stale = !0, this.ld = new Set
  }
}
class aN {
  constructor(UU, uU, FU) {
    this.device = UU, this.slots = uU, this.host = FU, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new tN, this.XT = new tN, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Fp, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = UU => {
      UU.seen !== this.frame && (UU.draw && (UU.draw = null, this.args[5 * UU.slot + 1] = 0, this.argsDirty = !0, this.XT.stale ||= UU.XT), this.frame - UU.seen > 120 && (this.records.delete(UU.unit), this.freeSlots.push(UU.slot), UU.recorded && (this.bundleOf(UU).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(UU) {
      var uU, FU;
      let tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (uU = null === (FU = globalThis.navigator) || void 0 === FU ? void 0 : FU.userAgent) && void 0 !== uU ? uU : "";
      const aU = UU.adapterInfo;
      return "intel" === (null === aU || void 0 === aU ? void 0 : aU.vendor) && "gen-12lp" === aU.architecture && tU.includes("Windows")
    }(UU), (0, FN.N)(this.direct)
  }
  gJ() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, FN.N)(this.directThisFrame)
  }
  add(UU, uU, FU, tU) {
    let aU = this.records.get(UU);
    return aU || (aU = this.createRecord(UU), this.records.set(UU, aU)), aU.recorded && pN(aU, uU) || (this.bundleOf(aU).stale = !0), this.place(aU, uU, FU, tU), aU
  }
  bundleOf(UU) {
    return UU.XT ? this.XT : this.main
  }
  addAgain(UU, uU, FU, tU) {
    UU.recorded || (this.bundleOf(UU).stale = !0), this.place(UU, uU, FU, tU)
  }
  place(UU, uU, FU, tU) {
    UU.seen = this.frame, UU.XT && null === UU.draw && (this.XT.stale = !0), UU.draw = uU, this.drawn++, FU && this.slots.write(UU.slot, FU, tU) && (this.slotsFrom = Math.min(this.slotsFrom, UU.slot), this.slotsTo = Math.max(this.slotsTo, UU.slot));
    const aU = this.args,
      gU = 5 * UU.slot;
    aU[gU] === uU.count && aU[gU + 1] === uU.instances && aU[gU + 2] === uU.first || (aU[gU] = uU.count, aU[gU + 1] = uU.instances, aU[gU + 2] = uU.first, this.argsDirty = !0, this.XT.stale ||= UU.XT)
  }
  jo() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(UU) {
    for (const uU of this.records.values()) uU.draw && uU.seen === this.frame && !uU.XT && UU(uU.draw, this.slots.data, uU.slot * Oa / 4)
  }
  resourceDestroyed(UU) {
    this.main.stale ||= this.main.ld.has(UU), this.XT.stale ||= this.XT.ld.has(UU)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.XT.stale = !0
  }
  execute(UU, uU, FU) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(UU, uU, FU, "direct"), this.drawn;
    const tU = this.host.sceneGroup(uU);
    if (!tU) return this.main.bundle = null, this.XT.bundle = null, this.recordedSceneGroup = null, this.encode(UU, uU, FU, "direct"), this.drawn;
    this.recordedTarget === FU && this.recordedSceneGroup === tU || (this.recordedTarget = FU, this.recordedSceneGroup = tU, this.main.stale = !0, this.XT.stale = !0);
    const aU = this.main,
      gU = this.XT;
    let pU = !1;
    !aU.stale && aU.bundle || (aU.bundle = this.record(uU, FU, tU, "indirect"), pU = !0);
    const nU = (0, FN.l)();
    return (gU.stale || this.rangedEpoch !== nU) && (this.rangedEpoch = nU, gU.bundle = this.drawsRanged() ? this.record(uU, FU, tU, "XT") : this.noRangedBundle(), pU = !0), pU && (this.bundles = gU.bundle ? [aU.bundle, gU.bundle] : [aU.bundle]), UU.executeBundles(this.bundles), UU.setBindGroup(0, tU), this.drawn
  }
  record(UU, uU, FU, tU) {
    const aU = this.device.createRenderBundleEncoder({
      label: "XT" === tU ? "thin-bases-ranged" : "thin-bases",
      colorFormats: UU._colorFormat ? [UU._colorFormat] : [],
      depthStencilFormat: UU._depthStencilFormat,
      sampleCount: UU._sampleCount
    });
    return aU.setBindGroup(0, FU), this.encode(aU, UU, uU, tU), aU.finish()
  }
  noRangedBundle() {
    for (const UU of this.records.values()) UU.XT && (UU.recorded = !1);
    return this.XT.ld.clear(), this.XT.stale = !1, null
  }
  drawsRanged() {
    for (const UU of this.records.values())
      if (UU.XT && UU.draw) return !0;
    return !1
  }
  encode(UU, uU, FU, tU) {
    const aU = [];
    for (const NU of this.records.values()) "direct" !== tU && NU.XT !== ("XT" === tU) || (NU.recorded = !1, NU.draw && aU.push(NU));
    aU.sort(nN);
    const gU = "direct" === tU ? null : "XT" === tU ? this.XT : this.main;
    null === gU || void 0 === gU || gU.ld.clear(), this.binder.reset();
    let pU = !1;
    for (const NU of aU) {
      var nU;
      const aU = NU.draw,
        dU = this.host.pipelineFor(aU, uU, FU);
      if (!dU) {
        this.host.pipelineCompiling(aU, FU) ? pU = !0 : gU && this.keep(NU, aU, gU.ld);
        continue
      }
      let AU;
      if (NU.XT && "indirect" !== tU) {
        const UU = NU.unit.owner;
        AU = "direct" === tU && (0, FN.w)(UU) || (0, FN.m)(UU) || void 0
      }
      if (gU && this.keep(NU, aU, gU.ld), 0 === (null === (nU = AU) || void 0 === nU ? void 0 : nU.count)) continue;
      this.binder.bind(UU, aU, dU, this.slots.bindGroup, NU.slot * Oa);
      const oU = 5 * NU.slot;
      if ("indirect" === tU) {
        aU.indexBuffer ? UU.drawIndexedIndirect(this.argsBuffer, 4 * oU) : UU.drawIndirect(this.argsBuffer, 4 * oU);
        continue
      }
      const WU = this.args;
      AU ? gN(UU, null !== aU.indexBuffer, WU, oU, AU) : aU.indexBuffer ? UU.drawIndexed(WU[oU], WU[oU + 1], WU[oU + 2], 0, 0) : UU.draw(WU[oU], WU[oU + 1], WU[oU + 2], 0)
    }
    gU && (gU.stale = pU)
  }
  keep(UU, uU, FU) {
    UU.recorded = !0, UU.pipelineKey = uU.pipelineKey, UU.materialGroup = uU.material.bindGroup, UU.vertexBuffers.length = 0, UU.vertexBuffers.push(...uU.vertexBuffers), UU.vertexOffsets = uU.vertexOffsets, UU.indexBuffer = uU.indexBuffer, UU.indexFormat = uU.indexFormat;
    for (const tU of uU.vertexBuffers) FU.add(tU);
    uU.indexBuffer && FU.add(uU.indexBuffer), FU.add(uU.material.buffer);
    for (const tU of uU.material.bound) tU && FU.add(tU)
  }
  createRecord(UU) {
    let uU = this.freeSlots.pop();
    return void 0 === uU && (uU = this.slotCount++, this.grow()), {
      unit: UU,
      slot: uU,
      XT: void 0 !== (0, FN.m)(UU.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.XT.stale = !0), 5 * this.slotCount > this.args.length) {
      const UU = new Uint32Array(2 * this.args.length);
      UU.set(this.args), this.args = UU, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function gN(UU, uU, FU, tU, aU) {
  const gU = FU[tU + 1],
    pU = aU.data;
  for (let nU = 0; nU < aU.count; nU++) {
    const aU = Math.min(pU[2 * nU], gU),
      NU = Math.min(pU[2 * nU + 1], gU - aU);
    0 !== NU && (uU ? UU.drawIndexed(FU[tU], NU, FU[tU + 2], 0, aU) : UU.draw(FU[tU], NU, FU[tU + 2], aU))
  }
}

function pN(UU, uU) {
  if (UU.pipelineKey !== uU.pipelineKey || UU.materialGroup !== uU.material.bindGroup || UU.indexBuffer !== uU.indexBuffer || UU.indexFormat !== uU.indexFormat || UU.vertexOffsets !== uU.vertexOffsets || UU.vertexBuffers.length !== uU.vertexBuffers.length) return !1;
  for (let FU = 0; FU < UU.vertexBuffers.length; FU++)
    if (UU.vertexBuffers[FU] !== uU.vertexBuffers[FU]) return !1;
  return !0
}

function nN(UU, uU) {
  return ap(UU.draw, uU.draw)
}

function NN(UU, uU, FU) {
  if (UU.gpuVersion === uU.gpuBuffersVersion) return !0;
  let tU;
  do {
    if (tU = uU.gpuBuffersVersion, !dN(UU, uU, FU)) return !1
  } while (uU.gpuBuffersVersion !== tU);
  return UU.gpuVersion = tU, UU.fitInstances = 0, !0
}

function dN(UU, uU, FU) {
  let tU = null;
  for (let gU = 0; gU < UU.slotData.length; gU++) {
    var aU;
    const pU = UU.slotData[gU],
      nU = pU ? uU.gpuBuffer(pU) : FU;
    if (!nU) return !1;
    pU && UU.layout.instanceEnds[gU] < 0 && uU.cover(pU, Number.POSITIVE_INFINITY), UU.buffers[gU] = nU;
    const NU = UU.qFU[gU] + (pU ? uU.gpuOffset(pU) : 0);
    NU !== (null !== (aU = tU) && void 0 !== aU ? aU : UU.offsets)[gU] && (tU ??= UU.offsets.slice(), tU[gU] = NU), UU.ends[gU] = pU ? uU.gpuEnd(pU) : nU.size
  }
  return tU && (UU.offsets = tU), !0
}

function AN(UU, uU, FU, tU) {
  if (uU <= UU.fitInstances) return null;
  const {
    layout: aU,
    ends: gU,
    offsets: pU,
    slotData: nU,
    qFU: NU
  } = UU;
  let dU = !1;
  for (let AU = 0; AU < aU.buffers.length; AU++) {
    const UU = aU.instanceEnds[AU];
    if (UU < 0) continue;
    const tU = (uU - 1) * aU.buffers[AU].arrayStride + UU;
    if (gU[AU] - pU[AU] < tU) return {
      index: AU,
      needed: tU
    };
    const oU = nU[AU];
    oU && FU.cover(oU, NU[AU] + tU) && (dU = !0)
  }
  return dU && NN(UU, FU, tU), UU.fitInstances = uU, null
}
var oN = FU(41143),
  WN = FU(41168);
const KN = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  xN = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  LN = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  eN = "atlasIdxIn",
  bN = `((vertexInputs.aPackedLightLevels >> 16u) | ${Ju.e.placed}u)`,
  qN = "u32(vertexInputs.aShaderPackItem.x)",
  CN = `${Ju.e.lifeform}u`;

function vN(UU) {
  return "item" === UU.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const iN = "bloxdSpEnchant",
  sN = "floor(finalWorld[3].xyz)";

function GN(UU, uU, FU) {
  return "placed" === uU.kind && UU.reads[FU].includes("bloxdFragmentBlockPosition")
}

function PN(UU, uU) {
  let [FU, tU] = UU;
  return FU === uU.point && tU === uU.code
}

function hN(UU, uU) {
  var FU;
  return null === (FU = UU.find((UU => UU[uU]))) || void 0 === FU ? void 0 : FU[uU]
}

function EN(UU, uU) {
  const FU = hN(UU, "texture"),
    tU = hN(UU, "enchantTier"),
    aU = hN(UU, "glow"),
    gU = hN(UU, "overlay"),
    pU = gU ? uU.filter((UU => PN(UU, gU))).length : 0;
  return gU && 1 === pU ? {
    texture: FU,
    overlay: gU,
    enchantTier: tU,
    glow: aU
  } : {
    texture: FU,
    enchantTier: tU,
    glow: aU
  }
}

function yN(UU) {
  if ("item" === UU.kind) {
    return {
      vertexFlags: `(${qN} & 0xffffu)`,
      varying: "vPackItem",
      value: qN,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return UU.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: bN,
    varying: "vPackFlags",
    value: bN,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function cN(UU) {
  return "lifeform" === UU.kind ? CN : "0u"
}

function zN(UU) {
  return !!UU.BLOXD_PLUGIN_ENCHANTMENT
}

function JN(UU, uU) {
  const {
    enchantTier: FU
  } = uU;
  return FU && zN(uU.defines) && "lifeform" === uU.kind && IN(UU, "enchantTier") ? FU : null
}

function SN(UU, uU) {
  return zN(uU.defines) && IN(UU, "enchantSpeed")
}

function ZN(UU) {
  const {
    overlay: uU,
    defines: FU
  } = UU;
  if (!uU || !FU.DIFFUSE) return null;
  const tU = FU.VERTEXCOLOR || FU.INSTANCESCOLOR && FU.INSTANCES;
  return `vec4f(${uU.colour}.rgb * uniforms.vDiffuseInfos.y${tU?" * fragmentInputs.vColor.rgb":""}, ${uU.colour}.a)`
}
const jN = "fragmentInputs.vPackTexture";

function QN(UU) {
  const {
    atlas: uU,
    defines: FU,
    texture: tU
  } = UU;
  if (uU || !FU.DIFFUSE) return null;
  if (tU) return {
    texture: "diffuseSampler",
    ...tU
  };
  const aU = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===FU.DIFFUSEDIRECTUV?"vMainUV1":2===FU.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== UU.kind) return aU;
  if (!FU.BLOXD_PLUGIN_ANIMATED) return {
    ...aU,
    id: jN
  };
  const gU = sU.c.WGSL,
    pU = (0, sU.zb)(gU, "uAnimStatesNum"),
    nU = (0, sU.db)(gU, (0, oN.f)(gU), pU),
    NU = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${pU})`,
    layers: [nU],
    uv: `vec2f(${NU}.x, ${NU}.y * ${pU} - ${nU})`,
    levelUv: NU,
    id: jN
  }
}

function rN(UU, uU) {
  return "box" === uU.kind && !!UU.hooks.surface && null !== QN(uU)
}

function IN(UU, uU) {
  return UU.reads.fragment.includes(uU)
}

function kN(UU) {
  return !!UU.BLOXD_LIGHTING && !UU.BLOXD_UNLIT
}

function BN(UU, uU, FU, tU) {
  const aU = UU.filter((UU => {
    let [FU, tU] = UU;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === FU && tU === uU
  }));
  if (1 !== aU.length) throw new Error(`A model program for shader packs has ${0===aU.length?"no":"more than one"} ${tU} code before fog (lite/modelShaderPack.ts)`);
  return UU.map((UU => UU === aU[0] ? [UU[0], FU] : UU))
}

function MN(UU, uU, FU, tU) {
  const {
    hooks: aU
  } = UU, {
    kind: gU,
    defines: pU
  } = uU, nU = [...FU];
  var NU;
  uU.atlas && aU.surface && nU.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Ht(eN)]), "item" === gU && nU.push(["CUSTOM_VERTEX_DEFINITIONS", (0, sU.f)(sU.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), rN(UU, uU) && nU.push(["CUSTOM_VERTEX_DEFINITIONS", (0, sU.f)(sU.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (NU = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${lt}[min(u32(${NU}) - 1u, arrayLength(&${lt}) - 1u)], ${NU} > 0.5);\n`)]);
  const dU = yN(uU);
  dU && (aU.surface || aU.light) && nU.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${dU.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${dU.varying} = ${dU.value};`]);
  let AU = tU;
  if (GN(UU, uU, "fragment") && (nU.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${sN});`]), AU = [...AU, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), IN(UU, "localPosition") && nU.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${vN(uU)};`]), zN(pU) && aU.surface) {
    SN(UU, uU) && nU.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const FU = JN(UU, uU);
    FU && nU.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${FU});`]);
    const tU = (0, sU.qb)(sU.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    AU = [...BN(AU, (0, WN.f)(sU.c.WGSL), tU, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, WN.c)(iN)]]
  }
  const {
    overlay: oU
  } = uU;
  oU && ZN(uU) && aU.surface && (AU = AU.filter((UU => !PN(UU, oU))));
  const WU = aU.light ? function(UU) {
    return "placed" === UU.kind ? {
      name: "terrain",
      engine: (0, hF.Y)(sU.c.WGSL),
      pack: (0, hF.sb)(sU.c.WGSL)
    } : UU.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, hF.N)(sU.c.WGSL),
      pack: (0, hF.ob)(sU.c.WGSL)
    } : null
  }(uU) : null;
  if (WU && (AU = BN(AU, WU.engine, WU.pack, `${WU.name} light`), "placed" !== gU && kN(pU))) {
    const UU = pU.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, sU.zb)(sU.c.WGSL, "uEntityLightLevels") : (0, sU.Fb)(sU.c.WGSL, "aLightLevels");
    nU.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${hF.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, hF.pb)(sU.c.WGSL, UU)])
  }
  return {
    vertexCode: nU,
    fragmentCode: AU
  }
}

function XN(UU, uU, FU, tU) {
  return It(UU, uU, FU, tU, "model")
}
const RN = "\t@builtin(position) position: vec4f,\n";

function fN(UU, uU) {
  const FU = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(UU)[0];
  return `${FU}${uU}${UU.slice(FU.length)}`
}

function lN(UU, uU, FU) {
  let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: aU
  } = uU, gU = Bt(uU, tU), {
    kind: pU,
    defines: nU
  } = FU, NU = function(UU, uU) {
    var FU, tU, aU, gU;
    const {
      defines: pU
    } = uU, nU = yN(uU), NU = !!pU.FOG, dU = zN(pU), AU = null !== (FU = null === nU || void 0 === nU ? void 0 : nU.enchantTier) && void 0 !== FU ? FU : JN(UU, uU) ? "fragmentInputs.vPackEnchantTier" : "0u", oU = "lifeform" === uU.kind && !pU.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (tU = null === nU || void 0 === nU ? void 0 : nU.vertexFlags) && void 0 !== tU ? tU : cN(uU),
      vertexLocalPosition: vN(uU),
      flags: null !== (aU = null === nU || void 0 === nU ? void 0 : nU.flags) && void 0 !== aU ? aU : cN(uU),
      normal: "normalW",
      alpha: oU ? "alpha * baseColor.a" : "alpha",
      alphaOut: oU ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: NU ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: NU ? "1.0 - fog" : "0.0",
      enchantTier: AU,
      enchantColour: dU ? `${iN}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: SN(UU, uU) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: IN(UU, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: ZN(uU),
      glow: null !== (gU = uU.glow) && void 0 !== gU ? gU : null
    }
  }(uU, FU), dU = UU.material.slots.has("uAnimDataPerTex"), AU = UU.textures.filter((UU => /^textureAtlas\d+$/.test(UU.name))).length, oU = FU.atlas && AU > 0 ? {
    count: AU,
    layers: FU.atlas.layers,
    width: FU.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: dU ? (uU, FU) => ja(uU, FU, function(UU) {
      const uU = UU.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        Bo: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: UU => `uniforms.uAnimDataPerTex[${UU}]${uU}`
      }
    }(UU)) : null,
    ownLayer: dU && uU.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, WU = "placed" === pU ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", KU = null !== oU && void 0 !== oU ? oU : QN(FU), xU = function(UU, FU, tU) {
    let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const gU = `${Xt(uU,FU)}${vF(uU.sky,tU,uU.stars)}${aU}${wt(UU,uU.code)}`;
    return `${(0,ju.P)()}${gU}${jt}${WU}${uU.code}`
  };
  let {
    vertex: LU,
    fragment: eU
  } = UU;
  null !== oU && void 0 !== oU && oU.ownLayer && (LU = XN(LU, Ht(eN).trim(), Ht(eN, !0).trim(), "texture word"));
  const bU = Dt(aU, NU);
  if (bU) {
    const UU = GN(uU, FU, "vertex") ? `\tbloxdSpCell = ${sN};\n` : "";
    LU = XN(LU, KN, `${UU}${bU.slice(1)}${KN}`, "vertex")
  }
  const qU = `${qF(uU.sky,"input.position.xy")}${Rt(uU,gU,function(UU,uU){return uU.TWOSIDEDLIGHTING?UU:`select(-(${UU}), ${UU}, fragmentInputs.frontFacing)`}(NU.normal,nU),NU.flags)}${Ua(aU,uU.strict,uU.program,KU,NU)}`;
  qU && (eU = XN(eU, xN, `${qU.slice(1)}${xN}`, "surface")), gU && uU.sunShadow && !nU.TWOSIDEDLIGHTING && (eU = XN(eU, RN, `${RN}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const CU = ta(aU);
  if (CU) {
    const UU = Fa(aU, kN(nU), !0, NU);
    eU = XN(eU, LN, `${UU}${CU.slice(1)}${LN}`, "light")
  }
  const vU = rN(uU, FU) ? Tt : "";
  return {
    ...UU,
    vertex: fN(LU, xU(oU, !1, !1, vU)),
    fragment: fN(eU, xU(KU, gU, !0))
  }
}
class ON {
  constructor(UU, uU) {
    this.resources = UU, this.epoch = uU, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const UU of this.instances.values()) UU.released = !0, this.resources.destroyBuffer(UU.buffer);
    this.instances.clear()
  }
}

function TN(UU) {
  return UU.failed && null !== UU.packGroup
}
class HN {
  constructor(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uN,
      aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Dn;
    this.device = UU, this.resources = uU, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.LFU = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Fp, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new Pp((UU => this.modelSlot(UU).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Su.e)("Lite: "), this.renderStates = new Cp(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (UU, uU) => this.keepSteady(UU, uU), this.lists = void 0, this.slotCount = 0, this.LFU = tU, this.modelMeshes = aU, this.lists = new tp(aU, tU, this, this.warnOnce), this.earthSkyDraws = new Mn(this, UU, uU), this.drawDefines = new Lp(uU, this.warnOnce, ((UU, uU, FU) => this.programWithModel(UU, uU, FU)), TN), this.vertexLayouts = new cp(uU, UU.limits, this.warnOnce), this.sceneLayout = Gu(UU), this.frameLayout = UU.createBindGroupLayout({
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
    }), this.frameBuffer = UU.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new Hn(UU, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = UU.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new aN(UU, new Hn(UU, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (UU, uU, FU) => this.pipelineFor(UU, uU, FU),
      pipelineCompiling: (UU, uU) => !UU.program.failed && !1 !== this.pipelines.get(`${UU.pipelineKey}|${uU}`),
      sceneGroup: UU => {
        const uU = FU(UU);
        return uU || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), uU
      }
    }), uU.onDestroy = UU => {
      this.thinBundle.resourceDestroyed(UU)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const aU = {
      order: UU,
      isTransparent: uU,
      _direct: !uU,
      bind: (UU, uU) => this.createBinding(aU, uU, FU, tU)
    };
    return aU
  }
  get pipelinesCompiling() {
    var UU;
    return this.compiling + (null !== (UU = this.skyCells) && void 0 !== UU && UU.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(UU) {
    var uU;
    null === (uU = this.earthSkyDraws.earthSkyLut) || void 0 === uU || uU.encode(UU)
  }
  prepare(UU, uU, FU) {
    var tU, aU, gU;
    let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = uU, this.drawDefines.view = uU, this.thinBundle.gJ(), this.writeFrameUniforms();
    const nU = null !== (tU = null === pU || void 0 === pU ? void 0 : pU.defineFor("model")) && void 0 !== tU ? tU : 0;
    this.drawDefines.modelPackVariant = nU, this.earthSkyDraws.skyPackVariant = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.defineFor("sky")) && void 0 !== aU ? aU : 0, !pU || 0 === nU && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new kn(this.device, pU.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(pU, uU.eye, pU.te()), this.refreshSkyPackGroups()), (0 !== (null !== (gU = null === pU || void 0 === pU ? void 0 : pU.skyCellsCodeId()) && void 0 !== gU ? gU : 0) || this.skyCells) && (this.skyCells ??= new On(this.device), this.skyCells.update(pU)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const NU = UU.activeCamera;
    this.LFU.select(NU, this.keepSteadyBase), this.modelMeshes.select(NU, uU), this.lists.collect(UU), FU && this.earthSkyDraws.pushEarthSky(FU, UU.iblIntensity), this.thinBundle.jo(), this.uploadMeshSlots()
  }
  pushDraws(UU, uU, FU, tU, aU, gU) {
    let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const nU = gU.length;
    for (let NU = 0; NU < FU; NU++) {
      const FU = uU[NU];
      let nU = this.retainedDraw(UU, FU, tU, aU);
      if (void 0 === nU && (nU = this.drawFor(UU, FU, tU, aU), this.retain(FU, nU)), nU) {
        const UU = FU.owner,
          uU = pU ? pU[NU] : -1;
        nU.slotOffset = uU < 0 ? this.writeMeshSlot(UU.getWorldMatrix().m, UU.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[uU], 16 * uU), gU.push(nU)
      }
    }
    return gU.length - nU
  }
  bundleDraws(UU, uU, FU) {
    let tU = 0;
    for (const aU of uU) {
      let uU = this.retainedDraw(UU, aU, FU, !1);
      const gU = void 0 !== uU;
      if (void 0 === uU && (uU = this.drawFor(UU, aU, FU, !1), this.retain(aU, uU)), uU) {
        const UU = aU.owner,
          FU = this.thinBundle.add(aU, uU, UU.getWorldMatrix().m, UU.visibility);
        gU && this.steadyFrom(aU, uU, FU), tU++
      }
    }
    return tU
  }
  steadyFrom(UU, uU, FU) {
    const tU = UU.owner,
      aU = this.LFU.base(tU),
      gU = tU.material,
      {
        drawState: pU,
        instance: nU
      } = uU.inputs.retained;
    if (!aU || !gU || 1 !== UU.parts.materials.length || wn(UU) !== gU) return;
    const NU = aU.steady ??= {
      unit: UU,
      material: gU,
      visibility: 1,
      draw: uU,
      record: FU,
      drawState: pU,
      instance: nU,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    NU.unit = UU, NU.material = gU, NU.visibility = tU.visibility, NU.draw = uU, NU.record = FU, NU.drawState = pU, NU.instance = nU, NU.bindGroup = nU.bindGroup, NU.gpuVersion = this.resources.gpuBuffersVersion, NU.fitInstances = uU.inputs.fitInstances, NU.worldFlag = tU.getWorldMatrix().updateFlag, NU.handedFrame = this.frame
  }
  keepSteady(UU, uU) {
    const FU = UU.steady;
    if (FU.handedFrame !== this.frame - 1 || (this.frame + FU.phase) % 8 === 0) return !1;
    const tU = UU.mesh,
      {
        unit: aU,
        draw: gU,
        instance: pU,
        drawState: nU
      } = FU,
      NU = tU.forcedInstanceCount || tU.iFU;
    if (!tU.isVisible || tU.QdU || tU.visibility !== FU.visibility || 0 === (tU.layerMask & uU.layerMask) || tU.material !== FU.material || 0 !== tU.renderingGroupId || tU.hasVertexAlpha || !this.drawDefines.definesHold(nU, aU, nU.instancing) || FU.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(gU.inputs, aU, nU.instancing, gU.program) || gU.program.failed || pU.released || NU <= 0 || NU > FU.fitInstances) return !1;
    if (pU.frame !== this.frame && this.bindMaterial(pU, this.modelUniforms.refreshModelUniforms(tU.vY(), pU, pU.model, this.view)), !pU.bindable || pU.bindGroup !== FU.bindGroup) return !1;
    const dU = tU.computeWorldMatrix(),
      AU = dU.updateFlag !== FU.worldFlag;
    return FU.worldFlag = dU.updateFlag, gU.instances = NU, this.thinBundle.addAgain(FU.record, gU, AU ? dU.m : null, FU.visibility), FU.handedFrame = this.frame, this.LFU.drawn++, !0
  }
  retainedDraw(UU, uU, FU, tU) {
    const aU = this.inputs.get(uU),
      gU = null === aU || void 0 === aU ? void 0 : aU.retained;
    if (!aU || !gU) return;
    const {
      drawState: pU,
      program: nU,
      instance: NU,
      instancing: dU
    } = gU, AU = uU.owner;
    if (Np(AU) !== dU) return;
    const oU = this.instanceCount(AU, dU);
    if (oU <= 0) return null;
    if (NU.released || nU.failed || pU.program !== nU || !this.drawDefines.programCurrent(pU, uU, dU, FU) || !this.inputsStamped(aU, uU, dU, nU) || AU.isUnIndexed !== gU.unIndexed || this.indexKey(uU) !== gU.indexData) return;
    if (gU.indexBuffer && gU.gpuVersion !== this.resources.gpuBuffersVersion) {
      const UU = this.resources.gpuBuffer(gU.indexData);
      if (!UU) return;
      gU.indexBuffer = UU, gU.gpuVersion = this.resources.gpuBuffersVersion
    }
    let WU = !1;
    if (NU.frame !== this.frame && (WU = this.modelUniforms.refreshModelUniforms(UU, NU, NU.model, this.view)), !this.bindMaterial(NU, WU) || !this.withGpuBuffers(aU) || !this.instanceBuffersFit(AU.name, aU, oU)) return null;
    const KU = this.makeDraw(nU, aU, this.renderStates.renderState(pU.model, AU, tU, aU.state), NU, oU);
    return this.setRange(KU, uU, gU.indexBuffer, gU.indexData), KU
  }
  retain(UU, uU) {
    const FU = this.drawDefines.drawStates.get(UU);
    if (!uU || !FU || FU.program !== uU.program) {
      const uU = this.inputs.get(UU);
      return void(uU && (uU.retained = null))
    }
    const tU = UU.owner,
      aU = FU.instancing,
      gU = this.indexKey(UU),
      pU = uU.inputs.retained;
    pU ? (pU.drawState = FU, pU.instancing = aU, pU.program = uU.program, pU.instance = uU.material, pU.indexData = gU, pU.unIndexed = tU.isUnIndexed, pU.indexBuffer = uU.indexBuffer, pU.gpuVersion = this.resources.gpuBuffersVersion) : uU.inputs.retained = {
      drawState: FU,
      instancing: aU,
      program: uU.program,
      instance: uU.material,
      indexData: gU,
      unIndexed: tU.isUnIndexed,
      indexBuffer: uU.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(UU, uU, FU, tU) {
    const aU = uU.owner,
      gU = wn(uU);
    if (!gU) return null;
    const pU = gU.getClassName();
    let nU = null;
    if (function(UU) {
        return "LinesMesh" === UU.getClassName()
      }(aU)) {
      if (! function(UU) {
          return "ShaderMaterial" === UU.getClassName() && "color" === UU.shaderPath
        }(gU)) return this.warnOnce(`lines:${pU}`, `A LinesMesh with a ${pU} is not drawn yet (${gU.name})`), null;
      nU = aU
    } else if ("StandardMaterial" !== pU && "LiteMaterial" !== pU) return this.warnOnce(`class:${pU}`, `${pU} is not drawn yet (${gU.name})`), null;
    const NU = Np(aU),
      dU = this.instanceCount(aU, NU);
    if (dU <= 0) return null;
    const AU = nU ? this.lineProgramFor(aU, FU, NU) : this.drawDefines.programFor(UU, uU, gU, FU, NU);
    if (!AU || AU.failed) return null;
    const oU = nU ? null : this.drawDefines.drawStates.get(uU).model,
      WU = oU ? this.modelInstance(oU, AU) : this.materialInstance(aU, AU);
    let KU = !1;
    if (WU.frame !== this.frame && (nU ? qU(WU.ubo, nU) : KU = this.modelUniforms.refreshModelUniforms(UU, WU, WU.model, this.view)), !this.bindMaterial(WU, KU)) return null;
    const xU = this.meshInputs(uU, AU, NU);
    if (!xU || !this.instanceBuffersFit(aU.name, xU, dU)) return null;
    const LU = this.indexKey(uU);
    let eU = null;
    if (LU && !aU.isUnIndexed && (eU = this.resources.gpuBuffer(LU), !eU)) return null;
    const bU = this.renderStates.renderState(null !== oU && void 0 !== oU ? oU : gU, aU, tU, xU.state, nU ? "line-list" : "triangle-list"),
      CU = this.makeDraw(AU, xU, bU, WU, dU);
    return this.setRange(CU, uU, eU, LU), CU
  }
  indexKey(UU) {
    const uU = Kp(UU);
    return uU ? this.resources.modelIndex(uU) : null
  }
  setRange(UU, uU, FU, tU) {
    FU && (UU.indexBuffer = FU, UU.indexFormat = this.resources.indexFormat(tU));
    const aU = 4 * uU.range + (FU ? 0 : 2);
    UU.unit = uU, UU.first = uU.parts.Ie[aU], UU.count = uU.parts.Ie[aU + 1]
  }
  makeDraw(UU, uU, FU, tU, aU) {
    uU.state !== FU && (uU.state = FU, uU.pipelineKey = `${UU.id}|${uU.layout.key}|${FU.key}`, uU.pipeline = null);
    const gU = uU.draw ??= {
      program: UU,
      inputs: uU,
      pipelineKey: "",
      layout: uU.layout,
      state: FU,
      material: tU,
      slotOffset: 0,
      vertexBuffers: uU.buffers,
      vertexOffsets: uU.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: aU,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return gU.program = UU, gU.pipelineKey = uU.pipelineKey, gU.state = FU, gU.material = tU, gU.vertexOffsets = uU.offsets, gU.indexBuffer = null, gU.instances = aU, gU
  }
  instanceCount(UU, uU) {
    switch (uU) {
      case "thin":
        return UU.forcedInstanceCount || UU.iFU;
      case "instanced":
        return this.prepareInstances(UU);
      case "none":
        return 1
    }
  }
  prepareInstances(UU) {
    const uU = function(UU, uU) {
      const FU = uU._userInstancedBuffersStorage,
        tU = UU.batchUploads.get(uU);
      if (tU) {
        var aU;
        if (tU.layout === (null !== (aU = null === FU || void 0 === FU ? void 0 : FU.interleavedKinds) && void 0 !== aU ? aU : null)) return tU;
        tU.release()
      }
      return new Ku(UU, uU, FU)
    }(this.resources, UU);
    return uU.frame !== this.frame && uU.pack(UU, this.modelMeshes.instanceBatch(UU), this.modelMeshes.worlds, this.frame), uU.count
  }
  programWithModel(UU, uU, FU) {
    const tU = this.modelSlot(UU),
      aU = ep(tU, UU, FU),
      gU = this.drawDefines.modelPackKind(UU),
      pU = gU ? function(UU, uU, FU, tU) {
        const aU = (0, hU.y)(UU, GU.j.name),
          gU = [];
        for (const {
            feature: NU,
            state: dU,
            active: AU
          }
          of UU.features) {
          var pU, nU;
          const UU = AU ? null === (pU = (nU = (0, Zu.f)(NU)).Zx) || void 0 === pU ? void 0 : pU.call(nU, dU) : void 0;
          UU && gU.push(UU)
        }
        return {
          kind: uU,
          atlas: null !== aU && void 0 !== aU && aU.active ? (0, GU.e)(aU.state) : null,
          defines: FU,
          ...EN(gU, tU)
        }
      }(UU, gU, uU, tU.fragmentCode) : null;
    if (pU && function(UU) {
        const uU = UU.defines;
        return (null === UU.atlas || !!uU.DIFFUSE && 1 === uU.DIFFUSEDIRECTUV) && !!uU.NORMAL && !uU.REFLECTION && !uU.EMISSIVEASILLUMINATION && !uU.LINKEMISSIVEWITHDIFFUSE
      }(pU)) {
      const FU = this.modelPackProgram(UU, uU, `${aU}#${gU}#sp${this.drawDefines.modelPackVariant}`, tU, pU);
      if (FU && !FU.failed) return FU
    }
    return this.programOnce(aU, "standard", null, `a program for ${UU.name}`, (() => Wg({
      defines: Ap(uU),
      vertexCode: tU.vertexCode,
      fragmentCode: tU.fragmentCode,
      pluginUniforms: tU.pluginUniforms
    })))
  }
  programOnce(UU, uU, FU, tU, aU) {
    const gU = this.programs.get(UU);
    if (gU || this.unbuildable.has(UU)) return null !== gU && void 0 !== gU ? gU : null;
    let pU;
    try {
      pU = aU()
    } catch (nU) {
      return this.unbuildable.add(UU), this.warnOnce(`build:${UU}`, `could not build ${tU}: ${String(nU)}`), null
    }
    return this.createProgram(UU, pU, uU, FU)
  }
  refreshSkyPackGroups() {
    const UU = this.shaderPackSky;
    if (!UU || UU.version === this.packSkyVersion) return;
    this.packSkyVersion = UU.version;
    let uU = !1;
    for (const FU of this.programs.values()) {
      const UU = FU.packParts;
      null !== UU && void 0 !== UU && UU.sky && (FU.packGroup = this.packInputs.bindGroupFor(null, UU.sunShadow, null, UU.sky, UU.noise, UU.cells), uU = !0)
    }
    uU && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(UU, uU, FU, tU, aU) {
    const gU = this.drawDefines.modelPackVariant,
      pU = {
        depth: !1,
        sunShadow: Zn(gU, !!this.sunShadow),
        sky: jn(gU),
        noise: Qn(gU),
        cells: rn(gU)
      };
    return this.programOnce(FU, `standard-sp${gU}`, pU, `a shader pack program for ${UU.name}, which draws without the pack`, (() => {
      const UU = function(UU) {
          return (0, Qu.d)(UU, "model")
        }(gU),
        FU = MN(UU, aU, tU.vertexCode, tU.fragmentCode);
      return lN(Wg({
        defines: Ap(uU),
        ...FU,
        pluginUniforms: tU.pluginUniforms
      }), UU, aU, !!this.sunShadow)
    }))
  }
  lineProgramFor(UU, uU, FU) {
    const tU = bU(UU, FU, uU, this.view);
    let aU = this.linePrograms.get(tU);
    var gU;
    return aU || (aU = this.createProgram(`lines#${tU}`, (gU = function(UU) {
      const uU = new Map;
      for (let FU = 0; FU < dU.length; FU++) UU & 1 << FU && uU.set(dU[FU], !0);
      return uU
    }(tU), eg({
      defines: gU,
      vertex: xg,
      fragment: Lg,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(tU, aU)), aU
  }
  createProgram(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const aU = this.nextProgramId++,
      gU = `${FU}-${aU}`,
      pU = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      nU = [{
        binding: 0,
        visibility: pU,
        buffer: {
          type: "uniform"
        }
      }];
    for (const AU of uU.textures) nU.push({
      binding: AU.binding,
      visibility: pU,
      texture: {
        viewDimension: AU.dimension
      }
    }), nU.push({
      binding: AU.samplerBinding,
      visibility: pU,
      sampler: {}
    });
    const NU = this.device.createBindGroupLayout({
        label: gU,
        entries: nU
      }),
      dU = {
        key: UU,
        id: aU,
        kind: FU,
        program: uU,
        vertex: this.device.createShaderModule({
          label: `${gU}-vertex`,
          code: uU.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${gU}-fragment`,
          code: uU.fragment
        }),
        materialLayout: NU,
        pipelineLayout: this.device.createPipelineLayout({
          label: gU,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, NU, ...tU ? [Jn(this.device, tU)] : []]
        }),
        packGroup: tU ? this.packInputs.bindGroupFor(null, tU.sunShadow, null, tU.sky, tU.noise, tU.cells) : null,
        packParts: tU,
        failed: !1
      };
    return this.programs.set(UU, dU), dU
  }
  writeFrameUniforms() {
    const UU = this.frameUniforms;
    Gp(this.view, UU), this.device.queue.writeBuffer(this.frameBuffer, 0, UU)
  }
  materialInstance(UU, uU) {
    let FU = this.materials.get(UU);
    if (!FU) {
      const uU = new Map;
      this.materials.set(UU, uU);
      const {
        resources: tU,
        materials: aU
      } = this;
      UU.EY.addOnce((() => {
        for (const UU of uU.values()) UU.released = !0, tU.destroyBuffer(UU.buffer);
        aU.delete(UU)
      })), FU = uU
    }
    let tU = FU.get(uU.key);
    return tU || (tU = this.newMaterialInstance(UU, null, uU), FU.set(uU.key, tU)), tU
  }
  modelInstance(UU, uU) {
    const FU = this.modelSlot(UU);
    let tU = FU.instances.get(uU.key);
    return tU || (tU = this.newMaterialInstance(UU, UU, uU), FU.instances.set(uU.key, tU)), tU
  }
  modelSlot(UU) {
    var uU;
    let FU = UU.gpu[yU.f.lite];
    return (null === (uU = FU) || void 0 === uU ? void 0 : uU.epoch) !== this.resources.epoch && (FU = new ON(this.resources, this.resources.epoch), UU.gpu[yU.f.lite] = FU), FU
  }
  newMaterialInstance(UU, uU, FU) {
    const tU = FU.program.material.floats,
      aU = new Float32Array(tU),
      gU = new Map;
    return {
      owner: UU,
      model: uU,
      program: FU,
      data: aU,
      uploaded: new Float32Array(tU).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${UU.name}-uniforms`,
        size: Math.max(16, 4 * tU),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: gU,
      ubo: new sp(FU.program.material.slots, aU, gU),
      bindGroup: null,
      bound: new Array(2 * FU.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(UU) {
    const {
      data: uU,
      uploaded: FU
    } = UU;
    for (let tU = 0; tU < uU.length; tU++)
      if (uU[tU] !== FU[tU]) return FU.set(uU), void this.device.queue.writeBuffer(UU.buffer, 0, uU)
  }
  bindMaterial(UU, uU) {
    return UU.frame !== this.frame && (UU.frame = this.frame, uU || this.uploadIfChanged(UU), UU.bindable = this.bindTextures(UU)), UU.bindable
  }
  bindTextures(UU) {
    const {
      program: uU,
      bound: FU
    } = UU, tU = uU.program.textures;
    let aU = !UU.bindGroup,
      gU = !0;
    for (let pU = 0; pU < tU.length; pU++) {
      const uU = UU.textures.get(tU[pU].name),
        nU = uU ? this.resources.boundTexture(uU) : null;
      nU ? FU[2 * pU] === nU.view && FU[2 * pU + 1] === nU.sampler || (FU[2 * pU] = nU.view, FU[2 * pU + 1] = nU.sampler, aU = !0) : (uU || UU.ubo.expected.has(tU[pU].name) || this.warnOnce(`texture:${UU.owner.name}:${tU[pU].name}`, `${UU.owner.name} has no ${tU[pU].name}`), gU = !1)
    }
    if (!gU) return aU && (UU.bindGroup = null), !1;
    if (aU) {
      const aU = [{
        binding: 0,
        resource: {
          buffer: UU.buffer
        }
      }];
      for (let UU = 0; UU < tU.length; UU++) aU.push({
        binding: tU[UU].binding,
        resource: FU[2 * UU]
      }), aU.push({
        binding: tU[UU].samplerBinding,
        resource: FU[2 * UU + 1]
      });
      UU.bindGroup = this.device.createBindGroup({
        label: `${UU.owner.name}-material`,
        layout: uU.materialLayout,
        entries: aU
      })
    }
    return !0
  }
  writeMeshSlot(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, UU, uU, FU), this.slotCount++ * Oa
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(UU, uU, FU, tU, aU) {
    let gU = this.inputs.get(UU);
    if (!gU || gU.program !== tU || !zp(uU, gU, this.resources, aU)) {
      var pU;
      if (gU = null !== (pU = this.vertexLayouts.resolveInputs(uU, FU, tU, aU)) && void 0 !== pU ? pU : void 0, !gU) return null;
      this.inputs.set(UU, gU)
    }
    return this.withGpuBuffers(gU)
  }
  meshInputs(UU, uU, FU) {
    const tU = this.inputs.get(UU);
    if (tU && this.inputsStamped(tU, UU, FU, uU)) return this.withGpuBuffers(tU);
    const aU = UU.owner,
      gU = Kp(UU),
      pU = this.vertexInputs(UU, aU, aU.name, uU, gU);
    return pU && (pU.geometry = xp(UU), pU.instanceLayout = this.drawDefines.instanceLayout(aU, FU)), pU
  }
  inputsStamped(UU, uU, FU, tU) {
    return function(UU, uU, FU, tU) {
      return UU.program === FU && UU.geometry === xp(uU) && UU.instanceLayout === tU
    }(UU, uU, tU, this.drawDefines.instanceLayout(uU.owner, FU))
  }
  withGpuBuffers(UU) {
    return NN(UU, this.resources, this.zeroBuffer) ? UU : null
  }
  instanceBuffersFit(UU, uU, FU) {
    const tU = AN(uU, FU, this.resources, this.zeroBuffer);
    if (tU) {
      const aU = uU.ends[tU.index] - uU.offsets[tU.index] + uU.qFU[tU.index];
      return this.warnOnce(`overrun:${UU}`, `${UU} draws ${FU} instances from a ${aU}-byte buffer (${tU.needed} needed)`), !1
    }
    return !0
  }
  createBinding(UU, uU, FU, tU) {
    const aU = `${uU._colorFormat}|${uU._depthStencilFormat}|${uU._depthCompare}|${uU._sampleCount}`,
      gU = cu(this.device, uU);
    if (UU === this.skyLastRenderable) {
      let FU = null;
      return {
        renderable: UU,
        pipeline: gU,
        draw: UU => FU ? this.drawSky(UU, uU, aU, FU) : 0,
        update: UU => {
          FU = UU
        }
      }
    }
    return {
      renderable: UU,
      pipeline: gU,
      draw: UU => (tU ? tU.execute(UU, uU, aU) : 0) + this.drawList(UU, uU, aU, FU)
    }
  }
  drawSky(UU, uU, FU, tU) {
    const aU = this.skyCovered(uU, FU, tU),
      gU = aU ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      pU = gU.length > 0;
    if (pU) {
      var nU;
      const FU = (null !== (nU = uU._depthCompare) && void 0 !== nU ? nU : Pu).startsWith("greater") ? 0 : 1;
      UU.setViewport(0, 0, tU.targetWidth, tU.targetHeight, FU, FU)
    }
    const NU = aU ? this.earthSkyDraws.skyBodyCover.draw(UU, (tU => this.drawList(UU, uU, FU, tU))) : this.drawList(UU, uU, FU, gU);
    return pU && UU.setViewport(0, 0, tU.targetWidth, tU.targetHeight, 0, 1), NU
  }
  skyCovered(UU, uU, FU) {
    const tU = this.earthSkyDraws.skyBodyCover,
      aU = tU.needs.length > 0 && tU.fits(FU);
    if (!aU && !tU.aheadOn(FU)) return !1;
    for (const nU of this.lists.skyDraws) this.readyDraw(nU, UU, uU);
    let gU = aU;
    for (const nU of tU.needs) gU = null !== this.pipelineFor(nU, UU, uU) && gU;
    let pU = !0;
    for (const nU of tU.warms) pU = this.settledOn(nU, UU, uU) && pU;
    for (const nU of tU.dusk) pU = this.settledOn(nU, UU, uU) && pU;
    return tU.warmedOn(uU, pU), gU
  }
  settledOn(UU, uU, FU) {
    return null !== this.pipelineFor(UU, uU, FU) || UU.program.failed || !1 === this.pipelines.get(`${UU.pipelineKey}|${FU}`)
  }
  drawList(UU, uU, FU, tU) {
    let aU = 0;
    const gU = this.binder;
    gU.reset();
    for (const pU of tU) {
      const tU = this.readyDraw(pU, uU, FU);
      tU && (gU.bind(UU, tU, tU.inputs.pipeline, this.meshSlots.bindGroup, tU.slotOffset), tU.indexBuffer ? UU.drawIndexed(tU.count, tU.instances, tU.first, 0, 0) : UU.draw(tU.count, tU.instances, tU.first, 0), aU++)
    }
    return aU
  }
  awaitsCells(UU) {
    var uU;
    return !(null === (uU = UU.packParts) || void 0 === uU || !uU.cells) && ! function(UU) {
      var uU;
      return null !== (uU = Rn.get(UU)) && void 0 !== uU && uU
    }(this.device)
  }
  readyDraw(UU, uU, FU) {
    const tU = UU.whileCompiling && this.readyDraw(UU.whileCompiling, uU, FU),
      aU = !!this.pipelineFor(UU, uU, FU) && (!UU.needs || !!this.pipelineFor(UU.needs, uU, FU));
    return UU.warms && this.pipelineFor(UU.warms, uU, FU), aU ? UU : tU
  }
  pipelineFor(UU, uU, FU) {
    var tU, aU;
    if (UU.program.failed) return null;
    const gU = this.awaitsCells(UU.program),
      pU = UU.inputs;
    if (pU.pipeline && pU.pipelineTarget === FU) return gU ? null : pU.pipeline;
    const nU = `${UU.pipelineKey}|${FU}`,
      NU = this.pipelines.get(nU);
    if (void 0 !== NU) return NU && (pU.pipeline = NU, pU.pipelineTarget = FU), gU ? null : NU || null;
    this.pipelines.set(nU, null);
    const {
      program: dU,
      layout: AU,
      state: oU
    } = UU;
    let WU;
    oU.canvasAlphaOne && (WU = {
      [Lu]: 1
    }), oU.gateOpen && (WU = {
      ...WU,
      [hg]: 1
    });
    const KU = {
      label: `standard-${dU.id}`,
      layout: dU.pipelineLayout,
      vertex: {
        module: dU.vertex,
        entryPoint: "main",
        buffers: AU.buffers
      },
      fragment: qu({
        module: dU.fragment,
        entryPoint: "main",
        constants: WU
      }, uU, oU.blend, oU.colourWrite, oU.blendAlpha),
      depthStencil: uU._depthStencilFormat ? {
        format: uU._depthStencilFormat,
        depthCompare: null !== (tU = null !== (aU = oU.depthCompare) && void 0 !== aU ? aU : uU._depthCompare) && void 0 !== tU ? tU : Pu,
        depthWriteEnabled: oU.depthWrite,
        depthBias: oU.depthBias,
        depthBiasSlopeScale: oU.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: uU._sampleCount
      },
      primitive: {
        topology: oU.topology,
        frontFace: oU.frontFace,
        cullMode: oU.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(KU).then((UU => {
      this.compiling--, this.pipelines.set(nU, UU)
    }), (UU => {
      this.compiling--, this.reportFailure(dU, nU, UU)
    })), null
  }
  forEachSunShadowCaster(UU) {
    const uU = this.caster,
      FU = (FU, tU, aU) => {
        const gU = FU.unit && function(UU) {
          const uU = UU.material.model;
          return null !== uU && (uU.lifeform || uU.item) && uU.castsSunShadow && "triangle-list" === UU.state.topology
        }(FU) ? Kp(FU.unit) : null;
        if (!gU) return;
        const pU = FU.unit.owner;
        switch (uU.geometry = gU, uU.skip = pU.noSunShadowVertices, uU.indexed = null !== FU.indexBuffer, uU.first = FU.first, uU.count = FU.count, uU.fo = tU, uU.worldAt = aU, uU.instances = null, uU.instanceCount = 1, uU.thin = !1, Np(pU)) {
          case "thin": {
            const UU = pU._thinInstanceDataStorage.matrixData;
            if (!UU) return;
            uU.instances = UU, uU.instanceCount = Math.min(FU.instances, UU.length / 16), uU.thin = !0;
            break
          }
          case "instanced": {
            const UU = this.resources.batchUploads.get(pU);
            if (!UU || UU.frame !== this.frame || !this.writeBatchCasters(UU)) return;
            break
          }
        }
        UU(uU)
      };
    for (const tU of this.lists.opaqueDraws) FU(tU, this.meshSlots.data, tU.slotOffset / 4);
    this.thinBundle.forEachDrawn(FU)
  }
  writeBatchCasters(UU) {
    const {
      caster: uU
    } = this, FU = UU.packedMatrices, tU = UU.count;
    uU.instances = FU, uU.instanceCount = tU;
    let aU = -1;
    for (let gU = 0; gU < tU; gU++) {
      const uU = mN(UU.packedRowMesh(gU));
      uU && aU < 0 ? (this.casterWorlds.length < 16 * tU && (this.casterWorlds = new Float32Array(FU.length)), this.casterWorlds.set(FU.subarray(0, 16 * gU)), aU = gU) : !uU && aU >= 0 && (this.casterWorlds.set(FU.subarray(16 * gU, 16 * gU + 16), 16 * aU), aU++)
    }
    return aU >= 0 && (uU.instances = this.casterWorlds, uU.instanceCount = aU), uU.instanceCount > 0
  }
  async reportFailure(UU, uU, FU) {
    const tU = [];
    let aU = !0;
    for (const [gU, pU] of [
        ["vertex", UU.vertex],
        ["fragment", UU.fragment]
      ]) {
      const UU = await pU.getCompilationInfo();
      for (const uU of UU.messages) aU &&= "error" !== uU.type, tU.push(`${gU}:${uU.lineNum}:${uU.linePos} ${uU.type}: ${uU.message}`)
    }
    if (aU && !UU.packGroup) return this.pipelines.set(uU, !1), console.error(`Lite: pipeline ${uU} failed`, FU), void Au(this.device, "mesh", UU.kind, FU);
    UU.failed || (UU.failed = !0, console.error(`Lite: program ${UU.id} failed`, FU, tU.join("\n"), {
      program: UU.program,
      key: UU.key
    }), Au(this.device, "mesh", UU.kind, FU, aU ? null : tU[0]))
  }
}

function mN(UU) {
  var uU, FU;
  const tU = null === (uU = UU.pD) || void 0 === uU || null === (FU = uU.aShaderPackItem) || void 0 === FU ? void 0 : FU.x;
  return void 0 !== tU && 0 !== (tU & Ju.l)
}
var wN = FU(56776),
  YN = FU(56778),
  VN = FU(56785),
  DN = FU(56746);
const Ud = [0, 3, 1, 4, 2, 5];

function ud(UU, uU, FU, tU, aU) {
  const gU = FU[0].width;
  try {
    return aU ? function(UU, uU, FU) {
      const tU = (0, DN.c)(UU, FU, FU, 6);
      for (let aU = 0; aU < 6; aU++)(0, DN.f)(UU, tU, aU, uU[Ud[aU]], {
        invertY: !1
      });
      return tU.texture
    }(UU, FU, gU) : function(UU, uU, FU, tU) {
      const aU = UU.createTexture({
        label: "sink-cube",
        size: {
          width: FU,
          height: FU,
          depthOrArrayLayers: 6
        },
        format: tU,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let gU = 0; gU < 6; gU++) UU.queue.copyExternalImageToTexture({
        source: uU[Ud[gU]]
      }, {
        texture: aU,
        origin: {
          x: 0,
          y: 0,
          z: gU
        }
      }, {
        width: FU,
        height: FU
      });
      return aU
    }(uU, FU, gU, 1 === tU ? "r8unorm" : "rgba8unorm")
  } finally {
    Fd(FU)
  }
}

function Fd(UU) {
  for (const uU of null !== UU && void 0 !== UU ? UU : []) null === uU || void 0 === uU || uU.close()
}
async function td(UU) {
  const uU = [],
    FU = [];
  if (await Promise.all(UU.map(((UU, tU) => (uU[tU] = null, UU.then((UU => {
      uU[tU] = UU
    }), (UU => {
      FU.push(UU)
    })))))), FU.length > 0) throw Fd(uU), FU[0];
  return uU
}
class gd {
  constructor(UU) {
    this.capacity = UU, this.starts = [], this.lengths = [], this.used = 0, UU > 0 && (this.starts.push(0), this.lengths.push(UU))
  }
  allocate(UU) {
    let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: FU,
      lengths: tU
    } = this;
    for (let aU = 0; aU < FU.length && FU[aU] + UU <= uU; aU++) {
      if (tU[aU] < UU) continue;
      const uU = FU[aU];
      return tU[aU] === UU ? (FU.splice(aU, 1), tU.splice(aU, 1)) : (FU[aU] += UU, tU[aU] -= UU), this.used += UU, uU
    }
    return -1
  }
  free(UU, uU) {
    this.used -= uU;
    const FU = Math.min(UU + uU, this.capacity);
    FU > UU && this.release(UU, FU - UU)
  }
  take(UU, uU) {
    const {
      starts: FU,
      lengths: tU
    } = this;
    let aU = FU.length - 1;
    for (; aU >= 0 && FU[aU] > UU;) aU--;
    if (aU < 0 || UU + uU > FU[aU] + tU[aU]) throw new Error(`RangeAllocator: [${UU}, ${UU+uU}) is not free`);
    const gU = FU[aU] + tU[aU];
    FU[aU] === UU ? gU === UU + uU ? (FU.splice(aU, 1), tU.splice(aU, 1)) : (FU[aU] = UU + uU, tU[aU] = gU - UU - uU) : (tU[aU] = UU - FU[aU], gU > UU + uU && (FU.splice(aU + 1, 0, UU + uU), tU.splice(aU + 1, 0, gU - UU - uU))), this.used += uU
  }
  grow(UU) {
    const uU = this.capacity;
    this.capacity = UU, this.release(uU, UU - uU)
  }
  truncate(UU) {
    const {
      starts: uU,
      lengths: FU
    } = this;
    for (let tU = uU.length - 1; tU >= 0 && uU[tU] + FU[tU] > UU; tU--) uU[tU] >= UU ? (uU.splice(tU, 1), FU.splice(tU, 1)) : FU[tU] = UU - uU[tU];
    this.capacity = UU
  }
  release(UU, uU) {
    const {
      starts: FU,
      lengths: tU
    } = this;
    let aU = 0,
      gU = FU.length;
    for (; aU < gU;) {
      const uU = aU + gU >> 1;
      FU[uU] < UU ? aU = uU + 1 : gU = uU
    }
    const pU = aU,
      nU = pU > 0 && FU[pU - 1] + tU[pU - 1] === UU,
      NU = pU < FU.length && UU + uU === FU[pU];
    nU && NU ? (tU[pU - 1] += uU + tU[pU], FU.splice(pU, 1), tU.splice(pU, 1)) : nU ? tU[pU - 1] += uU : NU ? (FU[pU] = UU, tU[pU] += uU) : (FU.splice(pU, 0, UU), tU.splice(pU, 0, uU))
  }
}
const pd = 256;
class nd {
  constructor(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = UU, this.onReplaced = uU, this.mergeGap = FU, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Ie = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const aU = Math.max(pd, Math.ceil(tU / pd) * pd);
    this.bytes = new Uint8Array(aU), this.words = new Uint32Array(this.bytes.buffer), this.Ie = new gd(aU / pd)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(UU) {
    return Math.max(1, Math.ceil(UU / pd)) * pd
  }
  allocate(UU) {
    let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU;
    const tU = nd.slotBytes(UU),
      aU = tU / pd;
    let gU = this.Ie.allocate(aU);
    gU < 0 && (this.grow(this.Ie.capacity + aU), gU = this.Ie.allocate(aU));
    const pU = gU * pd;
    return this.growTo(pU + Math.max(FU, tU)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, pU, pU + tU), uU && this.bytes.set(new Uint8Array(uU.buffer, uU.byteOffset, Math.min(uU.byteLength, tU)), pU), this.markDirty(pU, pU + tU), pU
  }
  growTo(UU) {
    const uU = Math.ceil(UU / pd);
    uU > this.Ie.capacity && this.grow(uU)
  }
  free(UU, uU) {
    this.freed.push(UU, uU)
  }
  write(UU, uU, FU, tU) {
    let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (tU <= 0) return;
    tU <= 1024 && 0 === (3 & (UU | FU | tU)) ? this.copyWords(UU >> 2, uU.buffer, FU >> 2, tU >> 2) : this.bytes.set(new Uint8Array(uU.buffer, FU, tU), UU);
    let gU = UU + tU;
    if (aU) {
      const uU = UU + 4 * Math.ceil(tU / 4);
      this.bytes.fill(0, gU, uU), gU = uU
    }
    this.markDirty(UU, gU)
  }
  copyWords(UU, uU, FU, tU) {
    let aU = this.sourceWords.get(uU);
    aU || (aU = new Uint32Array(uU, 0, uU.byteLength >> 2), this.sourceWords.set(uU, aU));
    const gU = this.words;
    for (let pU = 0; pU < tU; pU++) gU[UU + pU] = aU[FU + pU]
  }
  move(UU, uU, FU) {
    this.bytes.copyWithin(uU, UU, UU + FU), this.markDirty(uU, uU + FU)
  }
  flush() {
    for (const uU of this.retired) this.onReplaced(uU), uU.destroy();
    this.retired.length = 0;
    const UU = this.dirtyStarts.length;
    if (UU > 0) {
      const {
        dirtyStarts: uU,
        dirtyEnds: FU,
        order: tU
      } = this;
      tU.length = UU;
      for (let nU = 0; nU < UU; nU++) tU[nU] = nU;
      UU > 1 && tU.sort(((UU, FU) => uU[UU] - uU[FU]));
      const aU = this.mergeGap;
      let gU = uU[tU[0]],
        pU = FU[tU[0]];
      for (let nU = 1; nU < UU; nU++) {
        const UU = tU[nU];
        uU[UU] - pU <= aU ? pU = Math.max(pU, FU[UU]) : (this.send(gU, pU), gU = uU[UU], pU = FU[UU])
      }
      this.send(gU, pU), uU.length = 0, FU.length = 0
    }
    this.holding = !1
  }
  jo() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const UU = this.freed;
    for (let uU = 0; uU < UU.length; uU += 2) this.Ie.free(UU[uU] / pd, UU[uU + 1] / pd);
    UU.length = 0
  }
  send(UU, uU) {
    this.device.queue.writeBuffer(this.gpu, UU, this.bytes.buffer, UU, uU - UU);
    for (const FU of this.replaced) {
      const tU = Math.min(uU, FU.size);
      tU > UU && this.device.queue.writeBuffer(FU, UU, this.bytes.buffer, UU, tU - UU)
    }
  }
  markDirty(UU, uU) {
    UU &= -4, uU = uU + 3 & -4, this.holding ? (this.dirtyStarts.push(UU), this.dirtyEnds.push(uU)) : this.send(UU, uU)
  }
  grow(UU) {
    const uU = this.Ie.capacity,
      FU = Math.max(2 * uU, UU),
      tU = new Uint8Array(FU * pd);
    tU.set(this.bytes);
    const aU = this.gpu;
    this.gpu = this.createGpu(tU.byteLength), this.bytes = tU, this.words = new Uint32Array(tU.buffer), this.Ie.grow(FU), aU && (this.replaced.push(aU), this.onReplaced(aU)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, uU * pd)
  }
  createGpu(UU) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: UU,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Nd(UU) {
  return Array.isArray(UU) ? new Float32Array(UU) : UU
}

function dd(UU, uU, FU, tU, aU) {
  const gU = TU(aU),
    pU = Math.min(aU, tU.byteLength);
  if (gU === pU && tU.byteOffset % 4 === 0) return void UU.queue.writeBuffer(uU, FU, tU.buffer, tU.byteOffset, gU);
  const nU = new Uint8Array(gU);
  nU.set(new Uint8Array(tU.buffer, tU.byteOffset, pU)), UU.queue.writeBuffer(uU, FU, nU)
}

function Ad(UU, uU, FU) {
  const tU = "linear",
    aU = "nearest";
  let gU = aU,
    pU = aU,
    nU = "nearest",
    NU = !uU;
  switch (UU) {
    case 11:
      gU = tU, pU = tU;
      break;
    case 3:
      gU = tU, pU = tU, nU = uU ? "linear" : "nearest";
      break;
    case 8:
      nU = uU ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      pU = tU;
      break;
    case 6:
      pU = tU, nU = uU ? "linear" : "nearest";
      break;
    case 7:
      pU = tU, NU = !0;
      break;
    case 9:
      gU = tU;
      break;
    case 10:
      gU = tU, nU = uU ? "linear" : "nearest";
      break;
    case 2:
      gU = tU, pU = tU, FU > 1 ? (nU = "linear", NU = !1) : NU = !0;
      break;
    case 12:
      gU = tU, NU = !0;
      break;
    default:
      NU = !0
  }
  return FU > 1 && !NU ? {
    magFilter: tU,
    minFilter: tU,
    mipmapFilter: "linear",
    maxAnisotropy: FU
  } : {
    magFilter: gU,
    minFilter: pU,
    mipmapFilter: nU,
    ...NU ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function od(UU) {
  return 0 === UU ? "clamp-to-edge" : 2 === UU ? "mirror-repeat" : "repeat"
}
class Wd {
  constructor(UU, uU) {
    let {
      vertexArena: FU = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = UU, this.device = uU, this.buffers = new WeakMap, this.VuU = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = FU ? this.createArena() : null
  }
  createArena() {
    return new nd(this.device, (UU => {
      var uU;
      null === (uU = this.onDestroy) || void 0 === uU || uU.call(this, UU), this.gpuBuffersVersion++
    }))
  }
  rebind(UU, uU) {
    this.engine = UU, this.device = uU, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const FU of this.liveUploads) FU.rebind();
    for (const FU of this.rebindWaiters.splice(0)) FU()
  }
  flushUploads() {
    var UU;
    null === (UU = this.arena) || void 0 === UU || UU.flush()
  }
  endUploadFrame() {
    var UU;
    null === (UU = this.arena) || void 0 === UU || UU.jo()
  }
  vertexBufferCreated(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FU ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(UU);
    const aU = Nd(uU);
    UU.capacity = aU.byteLength, this.buffers.set(UU, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: FU && null !== this.arena,
      pending: aU,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: tU
    })
  }
  vertexBufferUpdated(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      tU = arguments.length > 3 ? arguments[3] : void 0;
    const aU = this.buffers.get(UU);
    if (!aU) return;
    const gU = Nd(uU),
      pU = void 0 === tU ? gU.byteLength : Math.min(tU, gU.byteLength);
    this.update(aU, gU, FU, pU)
  }
  vertexBufferFloatsUpdated(UU, uU, FU, tU) {
    const aU = this.buffers.get(UU);
    if (!aU) return;
    const gU = FU * Float32Array.BYTES_PER_ELEMENT,
      pU = (tU - FU) * Float32Array.BYTES_PER_ELEMENT;
    aU.slot >= 0 && pU > 0 && gU + pU <= aU.size ? this.writeSlot(aU, gU, uU, uU.byteOffset + gU, pU, !1) : aU.gpu && pU > 0 && gU + pU <= aU.gpu.size ? this.device.queue.writeBuffer(aU.gpu, gU, uU.buffer, uU.byteOffset + gU, pU) : this.update(aU, uU.subarray(FU, tU), gU, pU)
  }
  indexBufferCreated(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(UU);
    const tU = function(UU) {
      if (UU instanceof Uint16Array || UU instanceof Uint32Array) return UU;
      for (let uU = 0; uU < UU.length; uU++)
        if (UU[uU] >= 65535) return new Uint32Array(UU);
      return new Uint16Array(UU)
    }(uU);
    UU.is32Bits = 4 === tU.BYTES_PER_ELEMENT, UU.capacity = tU.byteLength, this.buffers.set(UU, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: tU,
      ownsPending: tU !== uU,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: FU
    })
  }
  bufferDeleted(UU) {
    const uU = this.buffers.get(UU);
    null !== uU && void 0 !== uU && uU.gpu ? (this.destroyBuffer(uU.gpu), this.gpuBuffersVersion++) : uU && uU.slot >= 0 && (this.arena.free(uU.slot, uU.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(UU)
  }
  update(UU, uU, FU, tU) {
    if (UU.slot >= 0) this.updateSlot(UU, uU, FU, tU);
    else if (UU.gpu) {
      if (FU + TU(tU) > UU.gpu.size) {
        const uU = this.device.createBuffer({
            label: UU.label,
            size: TU(Math.max(2 * UU.gpu.size, FU + tU)),
            usage: UU.usage | GPUBufferUsage.COPY_SRC
          }),
          aU = this.device.createCommandEncoder();
        aU.copyBufferToBuffer(UU.gpu, 0, uU, 0, UU.gpu.size), this.device.queue.submit([aU.finish()]), this.destroyBuffer(UU.gpu), this.gpuBuffersVersion++, UU.gpu = uU
      }
      dd(this.device, UU.gpu, FU, uU, tU)
    } else {
      const gU = new Uint8Array(uU.buffer, uU.byteOffset, tU),
        pU = UU.pending;
      if (pU && UU.ownsPending && FU + tU <= pU.byteLength) new Uint8Array(pU.buffer, pU.byteOffset, pU.byteLength).set(gU, FU);
      else if (pU && 0 === FU && tU === pU.byteLength && uU.byteLength === tU) UU.pending = uU, UU.ownsPending = !1;
      else {
        var aU;
        const uU = new Uint8Array(Math.max(null !== (aU = null === pU || void 0 === pU ? void 0 : pU.byteLength) && void 0 !== aU ? aU : 0, FU + tU));
        pU && uU.set(new Uint8Array(pU.buffer, pU.byteOffset, pU.byteLength)), uU.set(gU, FU), UU.pending = uU, UU.ownsPending = !0
      }
    }
  }
  updateSlot(UU, uU, FU, tU) {
    const aU = this.arena;
    FU + TU(tU) > UU.size && (UU.size = TU(Math.max(2 * UU.size, FU + tU)), aU.growTo(UU.slot + UU.size), this.gpuBuffersVersion++), 0 === tU ? this.writeSlot(UU, FU, xd, 0, 4, !1) : this.writeSlot(UU, FU, uU, uU.byteOffset, tU, !0)
  }
  writeSlot(UU, uU, FU, tU, aU, gU) {
    const pU = uU + (gU ? TU(aU) : aU);
    pU > UU.slotBytes && this.moveSlot(UU, pU), this.arena.write(UU.slot + uU, FU, tU, aU, gU)
  }
  moveSlot(UU, uU) {
    const FU = this.arena,
      tU = nd.slotBytes(Math.max(uU, Math.min(2 * UU.slotBytes, UU.size))),
      aU = FU.allocate(tU, null, UU.size);
    FU.move(UU.slot, aU, UU.slotBytes), FU.free(UU.slot, UU.slotBytes), UU.slot = aU, UU.slotBytes = tU, this.gpuBuffersVersion++
  }
  cover(UU, uU) {
    const FU = this.buffers.get(UU);
    if (!FU || FU.slot < 0) return !1;
    const tU = Math.min(uU, FU.size);
    return !(tU <= FU.slotBytes) && (this.moveSlot(FU, tU), !0)
  }
  destroyBuffer(UU) {
    var uU;
    null === (uU = this.onDestroy) || void 0 === uU || uU.call(this, UU), UU.destroy()
  }
  gpuBuffer(UU) {
    const uU = this.buffers.get(UU);
    if (!uU) return null;
    if (uU.slot >= 0) return this.arena.buffer;
    if (uU.arena && uU.pending) {
      const UU = uU.pending,
        FU = this.arena;
      return uU.size = TU(UU.byteLength), uU.slotBytes = nd.slotBytes(function(UU) {
        const uU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength);
        let FU = uU.length;
        if (UU.byteOffset % 4 === 0) {
          for (; FU % 4 !== 0 && 0 === uU[FU - 1];) FU--;
          if (FU % 4 === 0) {
            const uU = new Uint32Array(UU.buffer, UU.byteOffset, FU / 4);
            let tU = uU.length;
            for (; tU > 0 && 0 === uU[tU - 1];) tU--;
            FU = 4 * tU
          }
        }
        for (; FU > 0 && 0 === uU[FU - 1];) FU--;
        return FU
      }(UU)), uU.slot = FU.allocate(uU.slotBytes, UU, uU.size), uU.pending = null, FU.buffer
    }
    if (!uU.gpu && uU.pending) {
      const UU = uU.pending;
      uU.gpu = this.device.createBuffer({
        label: uU.label,
        size: TU(UU.byteLength),
        usage: uU.usage
      }), dd(this.device, uU.gpu, 0, UU, UU.byteLength), uU.pending = null
    }
    return uU.gpu
  }
  gpuOffset(UU) {
    var uU, FU;
    const tU = null !== (uU = null === (FU = this.buffers.get(UU)) || void 0 === FU ? void 0 : FU.slot) && void 0 !== uU ? uU : -1;
    return tU < 0 ? 0 : tU
  }
  gpuEnd(UU) {
    var uU, FU;
    const tU = this.buffers.get(UU);
    return tU ? tU.slot >= 0 ? tU.slot + tU.size : null !== (uU = null === (FU = tU.gpu) || void 0 === FU ? void 0 : FU.size) && void 0 !== uU ? uU : 0 : 0
  }
  vertexInput(UU, uU, FU) {
    var tU, aU, gU, pU;
    return null !== (tU = null !== (aU = FU && this.modelInput(FU, uU)) && void 0 !== aU ? aU : null === (gU = null !== (pU = this.VuU.get(UU)) && void 0 !== pU ? pU : this.batchUploads.get(UU)) || void 0 === gU ? void 0 : gU.inputs[uU]) && void 0 !== tU ? tU : null
  }
  modelInput(UU, uU) {
    const FU = this.geometrySlot(UU);
    let tU = FU.inputs.get(uU);
    if (void 0 === tU) {
      const aU = UU.vertexAttributes.find((UU => UU.kind === uU));
      tU = aU ? new xu(this.modelKey(FU, aU.data, !1), aU.offset, aU.stride, aU.components, !1, aU.glType, aU.isNormalized) : null, FU.inputs.set(uU, tU)
    }
    return tU
  }
  modelIndex(UU) {
    return UU.indexData && this.modelKey(this.geometrySlot(UU), UU.indexData, !0)
  }
  geometrySlot(UU) {
    var uU;
    let FU = UU.gpu[yU.f.lite];
    if ((null === (uU = FU) || void 0 === uU ? void 0 : uU.epoch) !== this.epoch) {
      const uU = new Map,
        tU = () => {
          for (const UU of uU.values()) this.bufferDeleted(UU)
        },
        aU = UU => {
          const FU = uU.get(UU);
          FU && this.vertexBufferUpdated(FU, UU)
        };
      FU = {
        keys: uU,
        inputs: new Map,
        release: tU,
        updated: aU,
        epoch: this.epoch
      }, UU.gpu[yU.f.lite] = FU
    }
    return FU
  }
  modelKey(UU, uU, FU) {
    let tU = UU.keys.get(uU);
    if (!tU) {
      if (FU) {
        const UU = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(UU, uU, "model-indices"), tU = UU
      } else tU = {
        capacity: 0
      }, this.vertexBufferCreated(tU, uU, !1, "model-vertices");
      UU.keys.set(uU, tU)
    }
    return tU
  }
  indexFormat(UU) {
    return UU.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(UU, uU) {
    --UU.refs > 0 || (this.releaseTexture(UU), Fd(UU.images), null !== uU && this.textures.delete(uU))
  }
  load(UU, uU) {
    const {
      epoch: FU
    } = this, tU = uU.decoded = async function(UU) {
      if ("cube" === UU.kind) return async function(UU) {
        if (6 !== UU.length) throw new Error(`${UU.length} files where six faces were expected`);
        const uU = await td(UU.map((UU => DU(UU)))),
          FU = uU[0].width;
        return td(uU.map((async UU => {
          if (UU.width === FU && UU.height === FU) return UU;
          try {
            return await createImageBitmap(UU, {
              ...YU,
              resizeWidth: FU,
              resizeHeight: FU
            })
          } finally {
            UU.close()
          }
        })))
      }(UU.files);
      if ("data" === UU.kind && UU.data) return [await createImageBitmap(new Blob([UU.data]), YU)];
      return [await DU(Kd(UU))]
    }(UU.source).then((UU => {
      0 === uU.refs || FU !== this.epoch ? Fd(UU) : uU.images = UU
    }));
    this.track(uU, Kd(UU.source), tU, (() => {
      uU.wanted && !uU.failed && uU.refs > 0 && this.upload(UU, uU)
    }))
  }
  canvasUpdated(UU, uU, FU) {
    const {
      state: tU
    } = this.textureSlot(UU);
    tU.dynamicSource = {
      invertY: uU,
      premultiplied: FU
    }, tU.dynamic && this.pushDynamic(UU.source, tU)
  }
  bindEngineTexture(UU, uU) {
    this.handleBindings.set(UU, uU)
  }
  async atlasArrays(UU) {
    const {
      device: uU,
      epoch: FU
    } = this;
    let tU;
    try {
      tU = await uu(uU, UU)
    } catch (gU) {
      if (FU === this.epoch) {
        if (!du(uU)) throw gU;
        await new Promise((UU => {
          this.rebindWaiters.push(UU)
        }))
      }
      return this.atlasArrays(UU)
    }
    if (tU.forEach(((uU, FU) => {
        this.atlasSources.has(uU) || this.atlasSources.set(uU, {
          sources: UU,
          index: FU,
          stride: tU[0].layers
        })
      })), FU !== this.epoch) return tU;
    const aU = (0, wN.c)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const pU of tU) this.handleBindings.has(pU) || this.handleBindings.set(pU, {
      view: pU.texture.createView({
        dimension: "2d-array"
      }),
      sampler: aU
    });
    return tU
  }
  boundTexture(UU) {
    const uU = this.handleBindings.get(UU);
    if (uU) return uU;
    const FU = this.atlasSources.get(UU);
    if (FU) return this.rebuildAtlas(UU, FU), null;
    const tU = UU;
    if (tU.released) return null;
    const aU = this.textureSlot(tU, !0),
      {
        state: gU
      } = aU;
    if (!gU.view && (gU.wanted = !0, gU.loading || gU.failed || this.upload(tU, gU), !gU.view)) return null;
    const pU = this.chosenSampler(tU, aU),
      nU = aU.bound;
    return nU && nU.view === gU.view && nU.sampler === pU ? nU : (aU.bound = {
      view: gU.view,
      sampler: pU
    }, aU.bound)
  }
  rebuildAtlas(UU, uU) {
    let {
      sources: FU,
      index: tU,
      stride: aU
    } = uU;
    if (this.atlasRebuilds.has(UU)) return;
    this.atlasRebuilds.add(UU);
    const {
      epoch: gU
    } = this;
    this.atlasArrays(FU).then((uU => {
      uU[0].layers === aU && uU[tU] ? gU === this.epoch && this.handleBindings.set(UU, this.handleBindings.get(uU[tU])) : console.error(`Lite: the new device splits the atlas ${VU(FU.urls[0])} into other arrays than its materials read`)
    }), (UU => {
      console.error(`Lite: could not build the atlas ${VU(FU.urls[0])} again on a new device`, UU)
    }))
  }
  textureLoaded(UU) {
    var uU, FU;
    return null !== (uU = null === (FU = this.heldSlot(UU)) || void 0 === FU ? void 0 : FU.state.decoded) && void 0 !== uU ? uU : null
  }
  textureFailed(UU) {
    var uU;
    return !0 === (null === (uU = this.heldSlot(UU)) || void 0 === uU ? void 0 : uU.state.failed)
  }
  heldSlot(UU) {
    const uU = UU.gpu[yU.f.lite];
    return (null === uU || void 0 === uU ? void 0 : uU.epoch) === this.epoch ? uU : void 0
  }
  chosenSampler(UU, uU) {
    const {
      samplingMode: FU,
      wrapU: tU,
      wrapV: aU
    } = UU.sampler, gU = uU.state.hasMips, pU = function(UU, uU) {
      const {
        bilinear: FU,
        trilinear: tU
      } = yU.j;
      return !uU && UU !== FU || 11 !== UU && UU !== tU && UU !== FU ? 1 : 4
    }(FU, gU), nU = uU.sampler;
    if (nU && nU.samplingMode === FU && nU.hasMips === gU && nU.anisotropy === pU && nU.wrapU === tU && nU.wrapV === aU) return nU.sampler;
    const NU = this.samplerFor(FU, gU, pU, tU, aU);
    return uU.sampler = {
      samplingMode: FU,
      hasMips: gU,
      anisotropy: pU,
      wrapU: tU,
      wrapV: aU,
      sampler: NU
    }, NU
  }
  releaseTexture(UU) {
    var uU, FU;
    UU.view && (null === (FU = this.onDestroy) || void 0 === FU || FU.call(this, UU.view));
    null === (uU = UU.destroy) || void 0 === uU || uU.call(UU)
  }
  textureSlot(UU) {
    let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const FU = UU.gpu[yU.f.lite];
    if ((null === FU || void 0 === FU ? void 0 : FU.epoch) === this.epoch) return FU;
    const tU = function(UU) {
      let {
        source: uU,
        sampler: FU
      } = UU;
      return "canvas" === uU.kind ? null : `${uU.kind}|${Kd(uU)}|${FU.noMipmap}|${FU.samplingMode}|${FU.invertY}`
    }(UU);
    let aU = null === tU ? void 0 : this.textures.get(tU);
    var gU;
    aU || (aU = {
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
      dynamicSource: null !== (gU = null === FU || void 0 === FU ? void 0 : FU.state.dynamicSource) && void 0 !== gU ? gU : null
    }, null !== tU && (this.textures.set(tU, aU), this.load(UU, aU), uU && !FU && this.firstBindDecodes++));
    aU.refs++;
    const pU = aU,
      {
        epoch: nU
      } = this,
      NU = {
        state: aU,
        bound: null,
        sampler: null,
        release: () => {
          nU === this.epoch && this.releaseSlot(pU, tU)
        },
        epoch: nU
      };
    return UU.gpu[yU.f.lite] = NU, NU
  }
  samplerFor(UU, uU, FU, tU, aU) {
    const gU = `${UU}|${uU}|${FU}|${tU}|${aU}`;
    let pU = this.samplers.get(gU);
    if (!pU) {
      const nU = {
        ...Ad(UU, uU, FU),
        addressModeU: od(tU),
        addressModeV: od(aU)
      };
      pU = (0, wN.c)(this.engine, nU), this.samplers.set(gU, pU)
    }
    return pU
  }
  upload(UU, uU) {
    const {
      source: FU,
      sampler: tU
    } = UU;
    uU.hasMips = !tU.noMipmap, "canvas" === FU.kind ? this.createDynamic(FU, uU) : "cube" === FU.kind ? this.uploadCube(uU, FU.luminance) : this.uploadImage(uU, !0 === tU.invertY, FU.url)
  }
  uploadImage(UU, uU, FU) {
    const [tU] = UU.images;
    UU.images = null;
    const {
      epoch: aU
    } = this, gU = (0, YN.b)(this.engine, tU, {
      mipMaps: UU.hasMips,
      invertY: uU,
      srgb: !1
    }).then((uU => {
      tU.close(), 0 !== UU.refs && aU === this.epoch ? (UU.view = uU.view, UU.destroy = uU.texture.destroy.bind(uU.texture)) : uU.texture.destroy()
    }));
    this.track(UU, FU, gU)
  }
  track(UU, uU, FU, tU) {
    const {
      epoch: aU
    } = this;
    UU.loading = !0, this.pending++, FU.catch((FU => {
      aU === this.epoch && (UU.failed = !0, console.warn(`Lite: could not load texture ${VU(uU)}`, FU))
    })).finally((() => {
      aU === this.epoch && (UU.loading = !1, this.pending--, null === tU || void 0 === tU || tU())
    }))
  }
  uploadCube(UU, uU) {
    const FU = UU.images;
    UU.images = null;
    const tU = ud(this.engine, this.device, FU, (0, yU.B)(uU), UU.hasMips);
    UU.view = tU.createView({
      dimension: "cube"
    }), UU.destroy = () => {
      tU.destroy()
    }
  }
  createDynamic(UU, uU) {
    const {
      canvas: FU
    } = UU, tU = (0, VN.d)(this.engine, Math.max(1, FU.width), Math.max(1, FU.height), {
      mipMaps: uU.hasMips,
      srgb: !1
    });
    uU.dynamic = tU, uU.view = tU.view, uU.destroy = () => {
      tU.texture.destroy()
    }, this.pushDynamic(UU, uU)
  }
  pushDynamic(UU, uU) {
    const FU = uU.dynamicSource,
      tU = uU.dynamic,
      {
        canvas: aU
      } = UU;
    if (FU && tU && 0 !== aU.width && 0 !== aU.height) return aU.width !== tU.width || aU.height !== tU.height ? (this.releaseTexture(uU), uU.dynamic = null, uU.view = null, void this.createDynamic(UU, uU)) : void(0, VN.f)(this.engine, tU, aU, {
      invertY: FU.invertY,
      premultiplyAlpha: FU.premultiplied
    })
  }
}

function Kd(UU) {
  return "cube" === UU.kind ? UU.rootUrl : "canvas" === UU.kind ? "canvas" : UU.url
}
const xd = new Uint8Array(4);
var Ld = FU(42122);

function ed(UU) {
  const uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  UU._colorAttachment.storeOp = UU._targetSignature._sampleCount > 1 ? uU : "store";
  const FU = UU._renderPassDescriptor.depthStencilAttachment;
  FU && (FU.depthStoreOp = uU, FU.stencilStoreOp && (FU.stencilStoreOp = uU))
}
var bd = FU(41083),
  qd = FU(40623),
  Cd = FU(40664),
  vd = FU(40699),
  sd = FU(43173);
const Gd = new Float64Array([1, 1, 1]),
  Pd = new Float64Array([0, 1, 0]),
  hd = new Float64Array(4),
  Ed = new Float32Array(16),
  yd = new Float64Array(3),
  cd = new Float64Array(4);

function zd(UU, uU, FU) {
  UU.fov = uU.fov, UU.near = uU.near, UU.far = uU.far, UU.renderWidth = FU.renderWidth, UU.renderHeight = FU.renderHeight, (0, vd.v)(uU.holderRotation, 0, hd, 0), (0, vd.d)(Gd, 0, hd, 0, uU.holderPosition, 0, Ed);
  const tU = uU.nuU;
  yd[0] = tU[0], yd[1] = tU[1], yd[2] = tU[2] + 1;
  const aU = UU.viewMatrix;
  (0, vd.n)(tU, yd, Pd, aU), (0, vd.j)(aU, 0, aU), (0, vd.q)(aU, Ed, 0, aU), (0, vd.j)(aU, 0, aU);
  const gU = UU.worldMatrix;
  (0, vd.j)(aU, 0, gU), UU.eye[0] = gU[12], UU.eye[1] = gU[13], UU.eye[2] = gU[14], cd[0] = UU.fov, cd[1] = UU.renderWidth / UU.renderHeight, cd[2] = UU.near, cd[3] = UU.far, (0, vd.s)(cd, UU.projectionMatrix), (0, vd.q)(aU, UU.projectionMatrix, 0, UU.viewProjectionMatrix), (0, sd.f)(UU.viewProjectionMatrix, UU.frustum)
}

function Jd(UU, uU) {
  let FU = UU.frustumPlanes;
  FU || (FU = UU.frustumPlanes = Array.from({
    length: 6
  }, (() => new bd.b(0, 0, 0, 0))));
  for (let tU = 0; tU < 6; tU++) {
    const UU = FU[tU].normal;
    UU._x = uU[4 * tU], UU._y = uU[4 * tU + 1], UU._z = uU[4 * tU + 2], UU._isDirty = !0, FU[tU].d = uU[4 * tU + 3]
  }
}

function Sd(UU, uU) {
  const FU = uU.clearColor;
  UU.clearColour[0] = FU.r, UU.clearColour[1] = FU.g, UU.clearColour[2] = FU.b, UU.clearColour[3] = FU.a;
  const tU = uU.ambientColor;
  UU.ambientColour[0] = tU.r, UU.ambientColour[1] = tU.g, UU.ambientColour[2] = tU.b, UU.animationRatio = uU.animationRatio, UU.frameId = uU.frameId, UU.version++
}

function Zd(UU, uU) {
  (0, Cd.F)(uU, UU.skyLightColour, 0, UU.ambientLightColour, 0), UU.waU.set(uU.waU)
}

function jd(UU) {
  const uU = UU.model.view;
  return uU.animTick = (0, qd.g)(), uU.timeMs = performance.now(), Sd(uU, UU.de), UU.XW.Zx && Zd(uU, UU), UU.model.update(uU.frameId), uU
}

function Qd(UU) {
  const uU = UU.de,
    {
      view: FU,
      puU: tU
    } = UU.model;
  return zd(FU, tU, uU.uL()), uU.onBeforeRenderObservable.notifyObservers(uU), Jd(uU, FU.frustum), uU.onBeforeCameraRenderObservable.notifyObservers(uU.activeCamera), jd(UU)
}
var rd = FU(40766),
  Id = FU(41141);

function kd(UU) {
  var uU, FU;
  const tU = (0, hU.jb)(UU);
  if (!tU || tU.diffuseTexture && (0, Id.i)(UU)) return null;
  const aU = null === (uU = (0, hU.y)(tU, GU.j.name)) || void 0 === uU ? void 0 : uU.state,
    gU = null === (FU = (0, hU.y)(tU, oN.c.name)) || void 0 === FU ? void 0 : FU.state,
    pU = new Float32Array(16);
  return function(UU, uU, FU, tU, aU) {
    var gU, pU;
    const nU = Ca;
    aU.set(UU.diffuseColor, nU.diffuse), aU[nU.diffuse + 3] = UU.alpha, aU.set(UU.ambientColor, nU.ambientAndCutoff), aU[nU.ambientAndCutoff + 3] = UU.alphaCutOff, aU.set(UU.emissiveColor, nU.emissiveAndLevel), aU[nU.emissiveAndLevel + 3] = null !== (gU = null === (pU = UU.diffuseTexture) || void 0 === pU ? void 0 : pU.level) && void 0 !== gU ? gU : 1, aU[nU.anim + 3] = tU ? 1 : 0, null !== uU && void 0 !== uU && uU.animDataPerTex ? (aU[nU.anim + 1] = qd.d, aU[nU.anim + 2] = uU.animDataPerTex.length / 3 - 1) : FU && (aU[nU.anim + 1] = FU.numAnimStates, aU[nU.anim + 2] = FU.ticksPerAnimState)
  }(tU, aU, gU, (0, Id.n)(UU), pU), {
    model: tU,
    atlas: aU,
    texture: aU ? "atlas" : tU.diffuseTexture ? "single" : "none",
    animated: aU ? !!aU.animDataPerTex : !!gU,
    liquid: (0, Id.m)(UU),
    customRenderMat: (0, Id.i)(UU),
    uniformData: pU
  }
}
var Bd = FU(4721);
class Md {
  constructor(UU) {
    this.units = UU, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var UU;
    this.buffer.destroy(), null === (UU = this.twin) || void 0 === UU || UU.destroy()
  }
}
class Xd {
  constructor(UU, uU) {
    this.arena = UU, this.Ie = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Ie = new gd(uU);
    const FU = new Md(uU);
    FU.buffer = this.createBuffer(FU, !1), this.backings.push(FU), this.refresh()
  }
  get capacity() {
    return this.Ie.capacity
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
    let UU = 0;
    for (const uU of this.backings) UU += uU.units * (this.arena.unitBytes + (uU.twin ? this.arena.twinUnitBytes : 0));
    return UU
  }
  holds(UU) {
    return UU.start + UU.length <= this.usable
  }
  bindable(UU) {
    return !UU || !!this.twin
  }
  draws(UU, uU) {
    return this.holds(UU) && this.bindable(uU)
  }
  lost(UU) {
    return this.dropped || UU.start + UU.length > this.capacity
  }
  write(UU, uU) {
    const {
      device: FU,
      unitBytes: tU
    } = this.arena;
    for (const aU of this.backings) {
      const gU = (aU.units - UU.start) * tU;
      gU > 0 && FU.queue.writeBuffer(aU.buffer, UU.start * tU, uU, 0, Math.min(uU.byteLength, gU))
    }
  }
  writeLight(UU, uU) {
    const {
      device: FU,
      twinUnitBytes: tU,
      verticesPerUnit: aU
    } = this.arena, {
      light: gU,
      count: pU
    } = this.arena.twinLight(uU, Math.min(uU.length, UU.length * aU));
    for (const nU of this.backings) {
      nU.twin || (nU.twin = this.createBuffer(nU, !0));
      const uU = (nU.units - UU.start) * aU;
      uU > 0 && FU.queue.writeBuffer(nU.twin, UU.start * tU, gU, 0, Math.min(pU, uU))
    }
  }
  grow(UU) {
    this.arena.assertNotDrawing();
    const {
      device: uU,
      unitBytes: FU,
      label: tU
    } = this.arena, aU = this.backings[this.backings.length - 1], gU = new Md(UU), pU = uU.createCommandEncoder({
      label: `${tU}-grow`
    });
    gU.buffer = this.createBuffer(gU, !1), pU.copyBufferToBuffer(aU.buffer, 0, gU.buffer, 0, aU.units * FU), aU.twin && (gU.twin = this.createBuffer(gU, !0), pU.copyBufferToBuffer(aU.twin, 0, gU.twin, 0, aU.units * this.arena.twinUnitBytes)), uU.queue.submit([pU.finish()]), this.backings.push(gU), this.Ie.grow(UU)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const UU of this.backings) UU.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(UU, uU) {
    const {
      device: FU,
      unitBytes: tU,
      twinUnitBytes: aU,
      usage: gU,
      label: pU
    } = this.arena;
    FU.pushErrorScope("out-of-memory");
    const nU = FU.createBuffer({
      label: uU ? `${pU}-light` : pU,
      size: UU.units * (uU ? aU : tU),
      usage: (uU ? this.arena.twinUsage : gU) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, FU.popErrorScope().then((FU => {
      this.arena.awaitingVerdict--, this.settle(UU, uU, !FU, !0)
    }), (FU => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${pU} buffer, taken as failed: ${String(FU)}`), this.settle(UU, uU, !1, !1)
    })), nU
  }
  settle(UU, uU, FU, tU) {
    const aU = this.backings.indexOf(UU);
    if (!(this.dropped || aU < 0)) {
      if (!FU) {
        if (tU && this.arena.ranOutOfMemory(UU.units, UU.units * (uU ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === aU) return void this.drop();
        for (const UU of this.backings.splice(aU)) UU.destroy();
        return this.Ie.truncate(this.backings[aU - 1].units), this.growable = !1, void this.promote()
      }
      uU ? UU.twinReady = !0 : (UU.bufferReady = !0, this.arena.allocatedBuffer(UU.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: UU
    } = this;
    let uU = 0;
    for (; uU + 1 < UU.length && UU[uU].ready && UU[uU + 1].ready;) uU++;
    for (const FU of UU.splice(0, uU)) FU.destroy();
    this.refresh()
  }
  refresh() {
    const UU = this.backings[0];
    this.buffer = UU.buffer, this.twin = UU.twinReady ? UU.twin : null, this.usable = !this.dropped && UU.bufferReady ? UU.units : 0
  }
}
class Rd {
  constructor(UU, uU, FU, tU) {
    let {
      verticesPerUnit: aU = 1,
      twinUsage: gU = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = UU, this.unitBytes = uU, this.usage = FU, this.label = tU, this.pages = [], this.Zo = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Su.e)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), uU % 4 !== 0) throw new Error(`${tU}: ${uU}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = aU, this.twinUsage = gU, this.twinValueBytes = aU > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * aU
  }
  twinLight(UU, uU) {
    if (4 === this.twinValueBytes) return this.widened.length < uU && (this.widened = new Float32Array(Math.max(uU, 2 * this.widened.length))), this.widened.set(UU.subarray(0, uU)), {
      light: this.widened,
      count: uU
    };
    const FU = uU % this.verticesPerUnit;
    if (0 === FU) return {
      light: UU,
      count: uU
    };
    const tU = uU - FU + this.verticesPerUnit;
    return this.padded.length < tU && (this.padded = new Uint16Array(Math.max(tU, 2 * this.padded.length))), this.padded.set(UU.subarray(0, uU)), this.padded.fill(0, uU, tU), {
      light: this.padded,
      count: tU
    }
  }
  allocate(UU) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), UU > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const aU of this.pages) {
      const uU = aU.Ie.allocate(UU);
      if (uU >= 0) return {
        page: aU,
        start: uU,
        length: UU
      }
    }
    const uU = this.pages[this.pages.length - 1];
    if (null !== uU && void 0 !== uU && uU.canGrow) {
      const FU = Math.min(this.ceiling, Math.max(2 * uU.capacity, uU.capacity + UU));
      if (FU - uU.capacity >= UU) return uU.grow(FU), {
        page: uU,
        start: uU.Ie.allocate(UU),
        length: UU
      }
    }
    uU && uU !== this.pages[0] && 0 === uU.Ie.used && uU.drop();
    const FU = Math.floor(1048576 / this.unitBytes),
      tU = new Xd(this, Math.max(UU, Math.min(this.ceiling, FU)));
    return this.pages.push(tU), {
      page: tU,
      start: tU.Ie.allocate(UU),
      length: UU
    }
  }
  free(UU) {
    this.assertNotDrawing(), UU.page.Ie.free(UU.start, UU.length), this.dropIfEmpty(UU.page)
  }
  reallocate(UU, uU, FU) {
    if (this.assertNotDrawing(), !UU.page.draws(UU, FU)) {
      this.free(UU);
      const FU = this.allocate(uU);
      return FU && {
        range: FU,
        oo: !1
      }
    }
    if (UU.page.Ie.free(UU.start, UU.length), uU <= this.limit)
      for (const aU of this.pages) {
        const tU = aU.bindable(FU) ? aU.Ie.allocate(uU, aU.usable) : -1;
        if (tU >= 0) return this.dropIfEmpty(UU.page), {
          range: {
            page: aU,
            start: tU,
            length: uU
          },
          oo: !1
        }
      }
    UU.page.Ie.take(UU.start, UU.length);
    const tU = this.allocate(uU);
    return !tU || tU.page.draws(tU, FU) ? (this.free(UU), tU && {
      range: tU,
      oo: !1
    }) : {
      range: tU,
      oo: !0
    }
  }
  dropIfEmpty(UU) {
    0 === UU.Ie.used && UU !== this.pages[0] && UU !== this.pages[this.pages.length - 1] && UU.drop()
  }
  retire() {
    for (const UU of this.pages) UU.retire()
  }
  remove(UU) {
    const uU = this.pages.indexOf(UU);
    uU >= 0 && this.pages.splice(uU, 1)
  }
  ranOutOfMemory(UU, uU) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${uU}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, UU), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, UU) / 2));
    const FU = performance.now();
    FU >= this.shortageUntil && (this.forgetFailedAt = FU + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = FU + 1e3)
  }
  allocatedBuffer(UU) {
    UU >= this.failed && (this.failed = 1 / 0);
    const uU = Math.min(2 * UU, Math.floor((UU + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, uU))
  }
  stats() {
    let UU = 0,
      uU = 0,
      FU = 0,
      tU = 0;
    for (const aU of this.pages) UU += aU.capacity, uU += aU.Ie.used, FU += aU.hasTwin ? aU.capacity * this.twinUnitBytes : 0, tU += aU.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: UU * this.unitBytes,
      usedBytes: uU * this.unitBytes,
      twinBytes: FU,
      allocatedBytes: tU
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: UU,
      maxStorageBufferBindingSize: uU
    } = this.device.limits;
    let FU = Math.floor(Math.min(67108864, UU) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (FU = Math.min(FU, Math.floor(uU / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (FU = Math.min(FU, Math.floor(uU / this.twinUnitBytes))), FU
  }
}
const fd = 16383;

function ld(UU, uU, FU, tU, aU) {
  let gU = 0;
  for (let pU = FU; pU < tU; pU += fd) UU.drawIndexed(6 * Math.min(fd, tU - pU), 1, 0, uU + 4 * pU, aU), gU++;
  return gU
}
class Od {
  constructor(UU, uU) {
    this.recordsGroup = uU, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const FU = EF.c.strideWithoutAtlas;
    this.vertexArena = new Rd(UU, FU, GPUBufferUsage.VERTEX, `terrain-vertices-${FU}`), this.quadArena = new Rd(UU, rd.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const tU = (0, yF.e)(new Uint16Array(98298), fd);
    this.quadPattern = UU.createBuffer({
      label: "terrain-quad-pattern",
      size: tU.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), UU.queue.writeBuffer(this.quadPattern, 0, tU)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(UU, uU, FU, tU, aU) {
    const gU = uU.packedVertices,
      pU = gU ? this.quadArena : this.vertexArena,
      nU = gU ? FU : tU,
      NU = UU.vertices;
    let dU;
    if (NU && NU.page.arena === pU) dU = pU.reallocate(NU, nU, aU);
    else {
      const UU = pU.allocate(nU),
        uU = !!UU && !!NU && NU.page.draws(NU, aU) && !UU.page.draws(UU, aU);
      !uU && NU && NU.page.arena.free(NU), dU = UU && {
        range: UU,
        oo: uU
      }
    }
    if (!dU) return UU.vertices = null, UU.lit = !1, "tooBig";
    const {
      range: AU
    } = dU, oU = gU ? new Uint8Array(gU.buffer, gU.byteOffset, gU.byteLength) : new Uint8Array(uU.vertices);
    return AU.page.write(AU, oU), dU.oo ? AU : (UU.vertices = AU, UU.lit = !1, "placed")
  }
  setLight(UU, uU) {
    const {
      vertices: FU
    } = UU;
    FU && 0 !== uU.length && FU.page.live && (uU.length < UU.vertexCount ? FU.page.arena.warnOnce("shortLight", `a part's ${uU.length} light values are fewer than its ${UU.vertexCount} vertices, so its light is left as it was`) : (FU.page.writeLight(FU, uU), UU.lit = !0))
  }
  lightFullSky(UU, uU) {
    this.fullSky.length < uU && (this.fullSky = new Uint16Array(Math.max(uU, 4096)).fill(Bd.k));
    for (const FU of UU) {
      const UU = FU.vertices;
      UU.page.live && (UU.page.writeLight(UU, this.fullSky), FU.lit = !0)
    }
  }
  backed(UU) {
    const {
      vertices: uU
    } = UU;
    return !!uU && uU.page.holds(uU)
  }
  lost(UU) {
    const {
      vertices: uU
    } = UU;
    return !!uU && uU.page.lost(uU)
  }
  release(UU) {
    UU.vertices && UU.vertices.page.arena.free(UU.vertices), UU.vertices = null, UU.lit = !1
  }
  setDrawing(UU) {
    this.forgetBound()
  }
  draw(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uU.faceCount;
    const gU = uU.vertices,
      pU = gU.page,
      nU = FU ? pU.twin : null;
    if (!pU.holds(gU) || FU && !nU) return 0;
    const {
      verticesPerUnit: NU
    } = pU.arena;
    let dU = gU.start * NU;
    this.boundPattern || (UU.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const AU = tU + aU;
    if (NU > 1) return pU.buffer === this.boundRecords && nU === this.boundRecordsLight || (UU.setBindGroup(1, this.recordsGroup(pU.buffer, nU)), this.boundRecords = pU.buffer, this.boundRecordsLight = nU), ld(UU, dU, tU, AU, uU.slot);
    pU.buffer !== this.boundVertices && (UU.setVertexBuffer(0, pU.buffer), this.boundVertices = pU.buffer), nU && nU !== this.boundLight && (UU.setVertexBuffer(1, nU), this.boundLight = nU);
    const oU = uU.faceCount;
    return AU <= oU ? ld(UU, dU, tU, AU, uU.slot) : ld(UU, dU, tU, oU, uU.slot) + ld(UU, dU, Math.max(tU, oU) - oU, AU - oU, uU.slot)
  }
  get buffersAwaitingVerdict() {
    let UU = 0;
    for (const uU of this.arenas()) UU += uU.awaitingVerdict;
    return UU
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Td {
  constructor(UU, uU, FU, tU) {
    this.device = UU, this.splitBefore = uU, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = UU.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const aU = UU.createShaderModule({
      label: "scene-depth-copy",
      code: (gU = FU._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${gU?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var gU;
    UU.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: aU,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: aU,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((UU => {
      this.pipeline = UU, this.building = !1
    }), (UU => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", UU)
    })), FU._executeWithTransmission = () => this.execute(FU, tU)
  }
  get compiling() {
    return this.building
  }
  setWanted(UU) {
    this.wanted = UU
  }
  setPlanes(UU, uU) {
    UU === this.near && uU === this.far || (this.near = UU, this.far = uU, this.unproject[0] = UU / (uU - UU), this.unproject[1] = uU * UU / (uU - UU), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var UU, uU;
    return null !== (UU = null === (uU = this.copy) || void 0 === uU ? void 0 : uU.view) && void 0 !== UU ? UU : null
  }
  execute(UU, uU) {
    var FU;
    null === (FU = this.retired) || void 0 === FU || FU.destroy(), this.retired = null;
    const tU = su(uU),
      aU = UU._transparentBindings,
      gU = this.wanted && this.pipeline ? this.splitIndex(aU) : -1,
      pU = UU._colorAttachment,
      nU = pU.resolveTarget;
    gU >= 0 && (pU.resolveTarget = void 0, ed(UU, !0));
    let NU = tU.beginRenderPass(UU._renderPassDescriptor);
    NU.setBindGroup(0, UU._sceneBG);
    let dU = this.drawList(NU, uU, UU._opaqueBindings, 0, UU._opaqueBindings.length);
    if (dU += this.drawList(NU, uU, UU._directBindings, 0, UU._directBindings.length), dU += this.drawList(NU, uU, aU, 0, gU >= 0 ? gU : aU.length), NU.end(), gU < 0) return dU;
    ed(UU);
    const AU = UU._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: oU,
        stencilLoadOp: WU
      } = AU,
      KU = pU.loadOp;
    pU.resolveTarget = nU;
    try {
      this.copyDepth(tU, UU), pU.loadOp = "load", AU.depthLoadOp = "load", WU && (AU.stencilLoadOp = "load"), NU = tU.beginRenderPass(UU._renderPassDescriptor), NU.setBindGroup(0, UU._sceneBG), dU += this.drawList(NU, uU, aU, gU, aU.length), NU.end()
    } finally {
      pU.loadOp = KU, AU.depthLoadOp = oU, AU.stencilLoadOp = WU
    }
    return dU
  }
  splitIndex(UU) {
    for (let uU = 0; uU < UU.length; uU++)
      if (UU[uU].renderable === this.splitBefore) return uU;
    return -1
  }
  drawList(UU, uU, FU, tU, aU) {
    let gU = null,
      pU = 0;
    for (let nU = tU; nU < aU; nU++) {
      const tU = FU[nU],
        aU = tU.renderable.mesh;
      aU && !1 === aU.visible || (tU.pipeline !== gU && (UU.setPipeline(tU.pipeline), gU = tU.pipeline), pU += tU.draw(UU, uU))
    }
    return pU
  }
  copyDepth(UU, uU) {
    var FU, tU;
    const aU = (null !== (FU = uU._config.depth) && void 0 !== FU ? FU : uU._config.rt)._depthTexture,
      gU = (null === (tU = this.copy) || void 0 === tU ? void 0 : tU.source) === aU ? this.copy : this.remakeCopy(aU),
      pU = UU.beginRenderPass(gU.pass);
    pU.setPipeline(this.pipeline), pU.setBindGroup(0, gU.bindGroup), pU.draw(3), pU.end()
  }
  remakeCopy(UU) {
    var uU, FU;
    this.retired = null !== (uU = null === (FU = this.copy) || void 0 === FU ? void 0 : FU.texture) && void 0 !== uU ? uU : null;
    const tU = this.device.createTexture({
        label: "scene-depth",
        size: [UU.width, UU.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      aU = tU.createView(),
      gU = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: UU.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      pU = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: aU,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: UU,
      texture: tU,
      view: aU,
      bindGroup: gU,
      pass: pU
    }, this.copy
  }
}
const Hd = "rgba8unorm";

function md(UU) {
  return UU ? 15 : 1
}
class wd {
  constructor(UU, uU, FU, tU) {
    this.device = UU, this.terrain = tU, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = uU._targetSignature._sampleCount > 1, this.cameraBuffer = UU.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = UU.createBindGroupLayout({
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
    const aU = UU.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = UU.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: aU,
      entries: []
    });
    const gU = UU.createShaderModule({
      label: "sun-shadow-mask",
      code: (pU = this.edge, `${(0,ju.P)()}${Xt({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${pU?yt:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${md(pU)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${pU?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var pU;
    UU.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: UU.createPipelineLayout({
        bindGroupLayouts: [this.layout, aU, aU, Jn(UU, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: gU,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: gU,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((UU => {
      this.pipeline = UU, this.building = !1
    }), (UU => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", UU)
    }));
    const nU = uU._executeWithTransmission;
    uU._executeWithTransmission = UU => this.execute(uU, FU, (() => nU ? nU(UU) : function(UU, uU) {
      const FU = su(uU).beginRenderPass(UU._renderPassDescriptor);
      FU.setBindGroup(0, UU._sceneBG);
      let tU = Yd(FU, uU, UU._opaqueBindings);
      return tU += Yd(FU, uU, UU._directBindings), tU += Yd(FU, uU, UU._transparentBindings), FU.end(), tU
    }(uU, FU)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var UU, uU;
    return null !== (UU = null === (uU = this.targets) || void 0 === uU ? void 0 : uU.maskView) && void 0 !== UU ? UU : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(UU) {
    ! function(UU, uU) {
      const FU = UU.worldMatrix,
        tU = UU.projectionMatrix,
        aU = 1 / tU[0],
        gU = 1 / tU[5],
        pU = UU.far * UU.near / (UU.far - UU.near);
      uU[0] = UU.eye[0], uU[1] = UU.eye[1], uU[2] = UU.eye[2], uU[3] = 2 ** -23 / pU, uU[4] = FU[0] * aU, uU[5] = FU[1] * aU, uU[6] = FU[2] * aU, uU[7] = pU, uU[8] = FU[4] * gU, uU[9] = FU[5] * gU, uU[10] = FU[6] * gU, uU[11] = UU.near / (UU.far - UU.near), uU[12] = FU[8], uU[13] = FU[9], uU[14] = FU[10], uU[15] = 0
    }(UU, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(UU, uU, FU) {
    if (this.retire(), !this.terrain.readsMask) return FU();
    const tU = this.targetsFor(UU),
      aU = su(uU),
      gU = UU._renderPassDescriptor.depthStencilAttachment;
    this.edge || (tU.prepass.depthStencilAttachment.view = gU.view);
    const pU = this.terrain.drawPrepass(aU, tU.prepass, UU._sceneBG);
    if (0 === pU) return FU();
    if (this.trace(aU, tU), this.edge) return pU + 1 + FU();
    const {
      depthLoadOp: nU,
      stencilLoadOp: NU
    } = gU;
    gU.depthLoadOp = "load", NU && (gU.stencilLoadOp = "load");
    try {
      return pU + 1 + FU()
    } finally {
      gU.depthLoadOp = nU, gU.stencilLoadOp = NU
    }
  }
  trace(UU, uU) {
    const FU = this.terrain.sunShadowGroup(),
      tU = UU.beginRenderPass(uU.trace);
    this.pipeline && FU && (tU.setPipeline(this.pipeline), tU.setBindGroup(0, uU.bindGroup), tU.setBindGroup(1, this.empty), tU.setBindGroup(2, this.empty), tU.setBindGroup(3, FU), tU.draw(3)), tU.end()
  }
  retire() {
    const UU = this.retired;
    var uU;
    UU && (UU.mask.destroy(), UU.normals.destroy(), null === (uU = UU.depth) || void 0 === uU || uU.destroy(), this.retired = null)
  }
  targetsFor(UU) {
    var uU, FU;
    const tU = (null !== (uU = UU._config.depth) && void 0 !== uU ? uU : UU._config.rt)._depthTexture;
    return (null === (FU = this.targets) || void 0 === FU ? void 0 : FU.source) === tU ? this.targets : this.remake(UU, tU)
  }
  remake(UU, uU) {
    var FU;
    this.retired = this.targets;
    const tU = [uU.width, uU.height],
      aU = this.device.createTexture({
        label: "sun-shadow-mask",
        size: tU,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      gU = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: tU,
        format: Hd,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      pU = null !== (FU = UU._targetSignature._depthStencilFormat) && void 0 !== FU ? FU : uU.format,
      nU = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: tU,
        format: pU,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      NU = UU._renderPassDescriptor.depthStencilAttachment,
      dU = pU.includes("stencil"),
      AU = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: gU.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: nU ? nU.createView() : NU.view,
          depthClearValue: NU.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...dU ? {
            stencilClearValue: NU.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      oU = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== nU && void 0 !== nU ? nU : uU).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: gU.createView()
        }]
      }),
      WU = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: aU.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [md(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: uU,
      mask: aU,
      maskView: aU.createView(),
      normals: gU,
      depth: nU,
      bindGroup: oU,
      prepass: AU,
      trace: WU
    }, this.targets
  }
}

function Yd(UU, uU, FU) {
  let tU = null,
    aU = 0;
  for (const gU of FU) {
    const FU = gU.renderable.mesh;
    FU && !1 === FU.visible || (gU.pipeline !== tU && (UU.setPipeline(gU.pipeline), tU = gU.pipeline), aU += gU.draw(UU, uU))
  }
  return aU
}
const Vd = 6e4,
  Dd = {
    status: "ok"
  },
  UA = {
    status: "skipped"
  };
async function uA(UU, uU) {
  const {
    isCancelled: FU
  } = UU;
  if (FU()) return {
    status: "oU"
  };
  const {
    target: tU
  } = uU;
  if (!tU) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const aU = [],
    gU = Promise.all(Array.from(new Set(UU.materials), (async FU => {
      aU.push(await async function(UU, uU, FU, tU) {
        const aU = {
          lighting: UU.lighting,
          dirLightCount: Math.min(UU.dirLightCount, 4),
          Zx: UU.runtime
        };
        try {
          const gU = uU.material(tU);
          return gU && ea(uU.programKey(gU, !1, aU)) ? (await gU.ready, UU.isCancelled() ? Dd : gU.bindGroupLayout ? await async function(UU, uU, FU, tU) {
            const {
              device: aU
            } = UU;
            let gU, pU;
            aU.pushErrorScope("validation");
            try {
              gU = UU.pipelineBuild(uU, FU, tU)
            } finally {
              pU = aU.popErrorScope().catch((() => null))
            }
            const [nU, NU] = await Promise.all([pU, gU.built.then((() => null), (UU => null !== UU && void 0 !== UU ? UU : new Error("pipeline failed")))]);
            if (!nU && !NU) return Dd;
            const dU = await FA(gU.module),
              AU = dU.length > 0 ? dU.map((UU => `${gU.name} ${UU.lineNum}:${UU.linePos}: ${UU.message}`)).join("\n") : `${gU.name}: ${tA(null!==NU&&void 0!==NU?NU:nU)}`;
            return {
              status: "failed",
              material: uU.model.name,
              message: AU
            }
          }(uU, gU, uU.programKey(gU, "none" !== gU.texture, aU), FU): (console.warn(`Shader pack: skipped the compile check for "${tU.name}", whose textures failed to load`), UA)) : Dd
        } catch (gU) {
          return {
            status: "failed",
            material: tU.name,
            message: tA(gU)
          }
        }
      }(UU, uU, tU, FU))
    }))),
    pU = function(UU, uU) {
      let FU, tU, aU = !1;
      const gU = new Promise((gU => {
        var pU;
        FU = setTimeout((() => {
          gU("timeout")
        }), null !== (pU = uU.timeoutMs) && void 0 !== pU ? pU : Vd), tU = setInterval((() => {
          uU.isCancelled() && gU("oU")
        }), 50), UU.lost.then((() => {
          aU = !0, gU("lost")
        }))
      }));
      return {
        signal: gU,
        lost: () => aU,
        dispose: () => {
          clearTimeout(FU), clearInterval(tU)
        }
      }
    }(uU.device, UU);
  let nU;
  try {
    nU = await Promise.race([gU.then((() => "done")), pU.signal])
  } finally {
    pU.dispose()
  }
  if ("oU" === nU || FU()) return {
    status: "oU"
  };
  const NU = aU.find((UU => "failed" === UU.status));
  return NU && "lost" !== nU && !pU.lost() && await new Promise((UU => {
    setTimeout(UU, 0)
  })), "lost" === nU || pU.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : NU ? {
    status: "failed",
    failure: {
      material: NU.material,
      message: NU.message
    }
  } : "timeout" === nU ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(dU=UU.timeoutMs)&&void 0!==dU?dU:Vd)/1e3} s`), {
    status: "skipped"
  }) : aU.some((UU => "skipped" === UU.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var dU
}
async function FA(UU) {
  if (!UU) return [];
  try {
    return (await UU.getCompilationInfo()).messages.filter((UU => "error" === UU.type))
  } catch {
    return []
  }
}

function tA(UU) {
  var uU;
  return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.message) && void 0 !== uU ? uU : String(UU)
}

function aA(UU, uU, FU, tU, aU) {
  ea(uU) ? FA(tU).then((uU => {
    const [tU] = uU;
    Au(UU, "terrain", FU, aU, tU ? `${tU.lineNum}:${tU.linePos} error: ${tU.message}` : null)
  })) : Au(UU, "terrain", FU, aU)
}
var gA = FU(40769),
  pA = FU(40783),
  nA = FU(40795),
  NA = FU(4703);

function dA(UU, uU, FU, tU, aU) {
  const gU = Math.hypot(FU[0], FU[1], FU[2]);
  if (!(gU > 0)) return;
  const pU = [FU[0] / gU, FU[1] / gU, FU[2] / gU],
    nU = [Math.floor(uU[0]), Math.floor(uU[1]), Math.floor(uU[2])],
    NU = [0, 0, 0],
    dU = [1 / 0, 1 / 0, 1 / 0],
    AU = [1 / 0, 1 / 0, 1 / 0];
  for (let KU = 0; KU < 3; KU++) pU[KU] > 0 ? (NU[KU] = 1, dU[KU] = (nU[KU] + 1 - uU[KU]) / pU[KU], AU[KU] = 1 / pU[KU]) : pU[KU] < 0 && (NU[KU] = -1, dU[KU] = (nU[KU] - uU[KU]) / pU[KU], AU[KU] = -1 / pU[KU]);
  const {
    Eo: oU
  } = UU;
  let WU = UU.aUU(nU[0], nU[1], nU[2]);
  for (;;) {
    const uU = dU[0] < dU[1] ? dU[0] < dU[2] ? 0 : 2 : dU[1] < dU[2] ? 1 : 2;
    if (dU[uU] > tU) return;
    const FU = NU[uU] > 0 ? nU[uU] + 1 : nU[uU];
    nU[uU] += NU[uU], dU[uU] += AU[uU];
    const gU = UU.aUU(nU[0], nU[1], nU[2]),
      pU = gU !== WU && !(UU.opaque[WU] && UU.opaque[gU]);
    if (pU) {
      const tU = [nU[0], nU[1], nU[2]];
      tU[uU] = FU;
      const gU = Math.floor(tU[0] / oU),
        pU = Math.floor(tU[1] / oU),
        NU = Math.floor(tU[2] / oU);
      !UU.isDrawn(gU, pU, NU) && UU.hasParts(gU, pU, NU) && aU.add(`${gU},${pU},${NU}`)
    }
    if (pU && UU.occluders[gU]) return;
    WU = gU
  }
}

function AA(UU, uU) {
  return UU.group - uU.group || UU.nearest - uU.nearest
}
class oA {
  constructor(UU, uU) {
    this.device = UU, this.eC = uU, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var UU;
    const uU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.next++;
    if (8 * uU >= this.data.length) {
      const UU = new Float32Array(2 * this.data.length);
      UU.set(this.data), this.data = UU, this.words = new Uint32Array(UU.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.eC()
    }
    return uU
  }
  release(UU) {
    this.free.push(UU)
  }
  set(UU, uU, FU, tU, aU) {
    const gU = 8 * UU + Ea;
    this.data[gU] = uU, this.data[gU + 1] = FU, this.data[gU + 2] = tU, this.setVisibility(UU, aU)
  }
  setVisibility(UU, uU) {
    this.data[8 * UU + ya] = uU, this.markDirty(UU, UU)
  }
  setFaces(UU, uU, FU) {
    const tU = 8 * UU;
    this.words[tU + ca] = uU, this.words[tU + za] = FU, this.markDirty(UU, UU)
  }
  markDirty(UU, uU) {
    this.dirtyMin = Math.min(this.dirtyMin, UU), this.dirtyMax = Math.max(this.dirtyMax, uU)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const WA = ha,
  KA = !0;
const xA = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: WA.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  LA = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class eA {
  constructor(UU) {
    this.device = UU, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(qa), this.dirLightUniforms = this.frameUniforms.subarray(ba.dirLights, ba.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Su.e)(), this.faceGroups = !0, this.visibilityGraph = KA, this.visCull = KA, this.visCheck = !1, this.visCullMinDistance = nA.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new vA, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.Zx = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Od(UU, ((UU, uU) => this.recordsGroup(UU, uU))), this.slots = new oA(UU, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = Gu(UU), this.frameLayout = UU.createBindGroupLayout({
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
    }), this.frameBuffer = UU.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = UU.createSampler({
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
      bind: (UU, uU) => this.createBinding(this.opaqueRenderable, uU, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (UU, uU) => this.createBinding(this.transparentRenderable, uU, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(UU, uU) {
    this.sceneDepth = new Td(this.device, this.transparentRenderable, UU, uU)
  }
  createFrameBindGroup() {
    let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== UU && void 0 !== UU ? UU : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== uU && void 0 !== uU ? uU : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(UU, uU) {
    const FU = null !== uU && void 0 !== uU ? uU : UU;
    let tU = this.recordsGroups.get(FU);
    return tU || (tU = this.createFrameBindGroup(UU, uU), this.recordsGroups.set(FU, tU)), tU
  }
  setChunkMesh(UU, uU, FU) {
    var tU;
    let aU = this.chunks.get(UU);
    aU ? (this.dropPending(aU), this.remeshOwed.delete(aU)) : (aU = {
      mesh: UU,
      slot: this.slots.allocate(),
      origin: [FU[0], FU[1], FU[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: UU.visibility,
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
    }, this.chunks.set(UU, aU), this.writeSlot(aU));
    const gU = (0, rd.f)(uU),
      pU = {
        material: UU.material ? this.materialFor(UU.material) : null,
        packed: !!uU.packedVertices,
        vertexCount: gU,
        faceCount: gU / 4,
        faceGroups: null !== (tU = uU.faceGroups) && void 0 !== tU ? tU : null
      };
    if (0 === pU.faceCount) return this.geometry.release(aU), void this.setShape(aU, pU);
    const nU = this.geometry.replace(aU, uU, pU.faceCount, gU, this.lighting);
    if ("tooBig" === nU) return this.setShape(aU, pU), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${aU.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === nU ? (aU.pendingLosses = 0, this.setShape(aU, pU), this.setFaces(aU)) : this.pending.set(aU, {
      ...pU,
      slot: aU.slot,
      vertices: nU,
      lit: !1
    }), uU.Ix && this.setChunkMeshLight(UU, uU.Ix)
  }
  setChunkMeshLight(UU, uU) {
    const FU = this.chunks.get(UU);
    var tU;
    FU && this.geometry.setLight(null !== (tU = this.pending.get(FU)) && void 0 !== tU ? tU : FU, uU)
  }
  setShape(UU, uU) {
    UU.material = uU.material, UU.packed = uU.packed, UU.vertexCount = uU.vertexCount, UU.faceCount = uU.faceCount;
    const {
      faceGroups: FU
    } = uU;
    if (UU.faceGroups = FU, FU) {
      const uU = gA.m;
      UU.planePX = FU[uU], UU.planeNX = FU[uU + 1], UU.planePY = FU[uU + 2], UU.planeNY = FU[uU + 3], UU.planePZ = FU[uU + 4], UU.planeNZ = FU[uU + 5]
    }
    this.drawWhole(UU)
  }
  setFaces(UU) {
    UU.packed && this.slots.setFaces(UU.slot, UU.vertices.start + UU.faceCount, UU.faceCount)
  }
  dropPending(UU) {
    const uU = this.pending.get(UU);
    uU && (this.geometry.release(uU), this.pending.delete(UU))
  }
  settlePending(UU, uU) {
    const FU = uU.vertices,
      {
        page: tU
      } = FU;
    tU.lost(FU) ? (this.dropPending(UU), this.remeshOwed.add(UU)) : tU.draws(FU, this.lighting) ? (UU.pendingLosses = 0, this.geometry.release(UU), this.pending.delete(UU), this.setShape(UU, uU), UU.vertices = FU, UU.lit = uU.lit, this.setFaces(UU)) : this.lighting && !uU.lit && this.geometry.lightFullSky([uU], uU.vertexCount)
  }
  drawStats() {
    let UU = this.transparent.length;
    for (const uU of this.opaqueBatches) UU += uU.meshes.length;
    return {
      drawn: UU,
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
  removeChunkMesh(UU) {
    const uU = this.chunks.get(UU);
    uU && (this.dropPending(uU), this.remeshOwed.delete(uU), this.geometry.release(uU), this.slots.release(uU.slot), this.chunks.delete(UU))
  }
  remeshLost(UU, uU) {
    this.geometry.release(uU), this.remesh(UU, uU, uU.lostRemeshes++)
  }
  remesh(UU, uU, FU) {
    uU.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** FU);
    const tU = UU.fo,
      [aU, gU, pU] = tU.RgU(uU.origin[0], uU.origin[1], uU.origin[2]),
      nU = tU.ML.XL(aU, gU, pU);
    nU && (nU.kL = !0, nU.fL = !0, tU.BL(nU, !1))
  }
  chooseFaceRanges(UU, uU, FU) {
    const tU = this.faceRanges;
    UU.faceMask = FU, UU.rangeCount = (0, pA.m)(uU, FU, tU), UU.first0 = tU[0], UU.count0 = tU[1], UU.first1 = tU[2], UU.count1 = tU[3]
  }
  drawWhole(UU) {
    UU.faceMask = -1, UU.faceEpoch = -1, UU.rangeCount = 1, UU.first0 = 0, UU.count0 = UU.faceCount
  }
  writeSlot(UU) {
    const [uU, FU, tU] = this.originOffset;
    this.slots.set(UU.slot, UU.origin[0] - uU, UU.origin[1] - FU, UU.origin[2] - tU, UU.visibility)
  }
  materialFor(UU) {
    const uU = this.materials.get(UU);
    if (uU) return uU;
    const FU = kd(UU);
    if (!FU) return this.warnOnce(`material:${UU.name}`, `Lite terrain cannot draw material "${UU.name}"; its chunks are skipped.`), null;
    const {
      model: tU,
      atlas: aU,
      texture: gU,
      animated: pU,
      uniformData: nU
    } = FU, NU = {
      id: this.materials.size,
      model: tU,
      texture: gU,
      animated: pU,
      uniformData: nU,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${UU.name}`,
        size: nU.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: FU.liquid,
      customRenderMat: FU.customRenderMat,
      atlasCount: 0,
      zuU: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(UU, NU), this.device.queue.writeBuffer(NU.uniformBuffer, 0, nU), NU.ready = this.createMaterialBindGroup(NU, aU).catch((uU => {
      console.error(`Lite terrain failed to load the textures of material "${UU.name}"`, uU)
    })), NU
  }
  materialLayout(UU) {
    const uU = function(UU) {
        const uU = ["uniforms"];
        if ("atlas" === UU.texture) {
          UU.animated && uU.push("animData"), uU.push("sampler");
          for (let FU = 0; FU < UU.atlasCount; FU++) uU.push("textureArray")
        } else "single" === UU.texture && uU.push("sampler", "texture");
        return uU
      }(UU),
      FU = uU.join(",");
    let tU = this.materialLayouts.get(FU);
    if (!tU) {
      const UU = GPUShaderStage.FRAGMENT;
      tU = this.device.createBindGroupLayout({
        label: `terrain-material-${FU}`,
        entries: uU.map(((uU, FU) => {
          switch (uU) {
            case "uniforms":
              return {
                binding: FU, visibility: GPUShaderStage.VERTEX | UU, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: FU, visibility: GPUShaderStage.VERTEX | UU, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: FU, visibility: UU, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: FU, visibility: UU, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: FU, visibility: UU, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(FU, tU)
    }
    return tU
  }
  async createMaterialBindGroup(UU, uU) {
    const FU = [{
      buffer: UU.uniformBuffer
    }];
    if (uU) {
      const tU = await uu(this.device, uU.sources);
      UU.atlasCount = tU.length, UU.zuU = tU[0].layerWidth, UU.atlasLayers = tU[0].layers, uU.animDataPerTex && FU.push({
        buffer: HU(this.device, Float32Array.from(uU.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), FU.push(this.sampler);
      for (const UU of tU) FU.push(UU.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === UU.texture) {
      const {
        url: uU
      } = UU.model.diffuseTexture.source, {
        pixels: tU,
        width: aU,
        height: gU
      } = await Uu(uU);
      FU.push(this.sampler), FU.push(wU(this.device, tU, aU, gU, 1, `terrain-${uU}`).createView({
        dimension: "2d"
      }))
    }
    const tU = this.materialLayout(this.programKey(UU, !1));
    UU.bindGroupLayout = tU, UU.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${UU.model.name}`,
      layout: tU,
      entries: FU.map(((UU, uU) => ({
        binding: uU,
        resource: UU
      })))
    })
  }
  programKey(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const tU = FU ? FU.lighting : this.lighting,
      aU = FU ? FU.Zx : this.Zx,
      gU = {
        texture: UU.texture,
        atlasCount: UU.atlasCount,
        zuU: UU.zuU,
        atlasLayers: UU.atlasLayers,
        animated: UU.animated,
        alphaTest: UU.model.transparencyMode === hU.p.alphaTest,
        lighting: tU,
        dirLightCount: FU ? FU.dirLightCount : this.dirLightCount,
        packed: uU
      };
    if (!aU) return gU;
    const pU = this.shaderPackFields(UU, aU),
      nU = "atlas" === UU.texture && UU.model.transparencyMode === hU.p.opaque && Aa(pU.packVariant);
    return {
      ...gU,
      ...pU,
      alphaTest: gU.alphaTest || nU
    }
  }
  shaderPackFields(UU, uU) {
    const FU = this.packVariant(UU, uU);
    return void 0 === FU ? Na : {
      packVariant: FU,
      liquid: UU.liquid
    }
  }
  packVariant(UU, uU) {
    return UU.customRenderMat ? void 0 : function(UU, uU) {
      const FU = UU ? UU.defineFor(uU ? "liquid" : "terrain") : 0;
      return 0 === FU ? void 0 : FU
    }(uU, UU.liquid)
  }
  isBlended(UU) {
    return UU.model.transparencyMode === hU.p.alphaBlend
  }
  shaderModule(UU, uU) {
    let FU = this.modules.get(UU);
    return FU || (FU = this.device.createShaderModule({
      label: uU,
      code: UU
    }), this.modules.set(UU, FU)), FU
  }
  pipelineFor(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!UU.bindGroupLayout) return null;
    if (!tU) return this.pipelineOf(UU, uU, FU);
    const aU = this.pipelineIdNow(UU, uU, !0, FU),
      gU = this.pipelines.get(aU);
    if (gU) return gU;
    const pU = this.pipelineOf(UU, uU, FU);
    return pU && void 0 === gU && this.startPipeline(aU, UU, {
      ...this.programKey(UU, uU),
      resting: tU
    }, FU), pU
  }
  pipelineOf(UU, uU, FU) {
    const tU = this.pipelineIdNow(UU, uU, !1, FU),
      aU = this.pipelines.get(tU);
    return void 0 !== aU ? aU : (this.startPipeline(tU, UU, this.programKey(UU, uU), FU), null)
  }
  pipelineIdNow(UU, uU, FU, tU) {
    const {
      lighting: aU,
      dirLightCount: gU
    } = this, {
      transparencyMode: pU,
      backFaceCulling: nU
    } = UU.model, NU = this.packVariant(UU, this.Zx), dU = (uU ? 2 : 0) + (FU ? 1 : 0), AU = UU.pipelineIds[dU];
    if (null !== AU && AU.lighting === aU && AU.dirLightCount === gU && AU.packVariant === NU && AU.transparencyMode === pU && AU.cull === nU && AU.atlasCount === UU.atlasCount && AU.zuU === UU.zuU && AU.atlasLayers === UU.atlasLayers && AU.colorFormat === tU._colorFormat && AU.depthStencilFormat === tU._depthStencilFormat && AU.sampleCount === tU._sampleCount) return AU.id;
    const oU = this.programKey(UU, uU),
      WU = this.pipelineId(UU, FU ? {
        ...oU,
        resting: FU
      } : oU, tU);
    return UU.pipelineIds[dU] = {
      id: WU,
      lighting: aU,
      dirLightCount: gU,
      packVariant: NU,
      transparencyMode: pU,
      cull: nU,
      atlasCount: UU.atlasCount,
      zuU: UU.zuU,
      atlasLayers: UU.atlasLayers,
      colorFormat: tU._colorFormat,
      depthStencilFormat: tU._depthStencilFormat,
      sampleCount: tU._sampleCount
    }, WU
  }
  pipelineId(UU, uU, FU) {
    return bA(uU, this.isBlended(UU), UU.model.backFaceCulling, FU)
  }
  pipelineBuild(UU, uU, FU) {
    var tU;
    const aU = this.pipelineId(UU, uU, FU);
    return null !== (tU = this.builds.get(aU)) && void 0 !== tU ? tU : this.startPipeline(aU, UU, uU, FU)
  }
  startPipeline(UU, uU, FU, tU) {
    var aU;
    this.pipelines.set(UU, null);
    const gU = ra(FU),
      pU = this.isBlended(uU),
      nU = this.shadowMask && tU._depthStencilFormat ? function(UU, uU, FU, tU) {
        if (void 0 === UU.packVariant || UU.liquid || uU) return "none";
        const aU = (0, Qu.h)(UU.packVariant);
        return null === aU || void 0 === aU || !aU.sunShadow || !Bt(aU, FU) || aU.discards || UU.alphaTest && Aa(UU.packVariant) ? "none" : tU ? "edge" : "plain"
      }(FU, pU, !!this.sunShadow, tU._sampleCount > 1) : "none";
    let NU;
    try {
      NU = Ia(FU, !!this.sunShadow, nU)
    } catch (eU) {
      if (!ea(FU)) throw eU;
      return this.failedPackBuild(UU, FU, gU, eU)
    }
    const dU = this.shaderModule(NU, gU),
      AU = [];
    FU.packed || (AU.push(function(UU, uU) {
      const FU = [{
        shaderLocation: WA.position,
        offset: EF.c.mU,
        format: "float32x3"
      }, {
        shaderLocation: WA.normal,
        offset: EF.c.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: WA.color,
        offset: EF.c.colorOffset,
        format: "unorm8x4"
      }];
      return UU && FU.push({
        shaderLocation: WA.uv,
        offset: EF.c.uvOffset,
        format: "float32x2"
      }), uU && FU.push({
        shaderLocation: WA.blockFlagWords,
        offset: EF.c.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: EF.c.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: FU
      }
    }("none" !== FU.texture, ea(FU))), FU.lighting && AU.push(xA));
    const oU = uU.model.backFaceCulling,
      WU = {
        label: gU,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, uU.bindGroupLayout, ...In(this.device, FU, !!this.sunShadow, "none" !== nU)]
        }),
        vertex: {
          module: dU,
          entryPoint: "mainVertex",
          buffers: AU
        },
        fragment: qu({
          module: dU,
          entryPoint: "mainFragment"
        }, tU, pU ? LA : null),
        depthStencil: tU._depthStencilFormat ? {
          format: tU._depthStencilFormat,
          depthCompare: null !== (aU = tU._depthCompare) && void 0 !== aU ? aU : Pu,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: tU._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: oU ? "back" : "none"
        }
      },
      KU = FU.resting ? 0 : 1;
    this.compiling += KU;
    const xU = "none" === nU ? this.device.createRenderPipelineAsync(WU) : this.startMaskPipelines(dU, WU, "edge" === nU);
    xU.then((uU => {
      this.compiling -= KU, this.pipelines.set(UU, uU)
    }), (UU => {
      this.compiling -= KU, console.error(`Lite terrain pipeline ${gU} failed`, UU), aA(this.device, FU, gU, dU, UU)
    }));
    const LU = {
      name: gU,
      module: dU,
      built: xU
    };
    return this.builds.set(UU, LU), LU
  }
  startMaskPipelines(UU, uU, FU) {
    const tU = uU.depthStencil,
      aU = this.device.createRenderPipelineAsync(FU ? uU : {
        ...uU,
        depthStencil: {
          ...tU,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      gU = this.device.createRenderPipelineAsync({
        ...uU,
        label: `${uU.label}-prepass`,
        fragment: {
          module: UU,
          entryPoint: "prepassFragment",
          targets: [{
            format: Hd
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([aU, gU]).then((UU => {
      let [uU, FU] = UU;
      return this.prepassOf.set(uU, FU), this.maskPipelines++, uU
    }))
  }
  failedPackBuild(UU, uU, FU, tU) {
    console.error(`Lite terrain pipeline ${FU} failed`, tU), aA(this.device, uU, FU, null, tU);
    const aU = Promise.reject(tU);
    aU.catch((() => {}));
    const gU = {
      name: FU,
      module: null,
      built: aU
    };
    return this.builds.set(UU, gU), gU
  }
  checkShaderPack(UU) {
    return uA(UU, {
      device: this.device,
      target: this.target,
      material: UU => this.materialFor(UU),
      programKey: (UU, uU, FU) => this.programKey(UU, uU, FU),
      pipelineBuild: (UU, uU, FU) => this.pipelineBuild(UU, uU, FU)
    })
  }
  createBinding(UU, uU, FU) {
    return this.target = uU, {
      renderable: UU,
      pipeline: cu(this.device, uU),
      draw: UU => {
        this.geometry.setDrawing(!0);
        try {
          return FU ? this.drawTransparent(UU, uU) : this.drawOpaque(UU, uU)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(UU, uU) {
    var FU, tU, aU, gU;
    const {
      XW: pU
    } = UU;
    this.lighting = UU.te;
    const nU = (0, Cd.B)(uU);
    this.dirLightCount = Math.min(nU, 4), this.Zx = null !== (FU = pU.Zx) && void 0 !== FU ? FU : null, nU > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(UU, uU), this.animateMaterials(uU.animTick);
    const NU = pU.aK,
      dU = NU[0] !== this.originOffset[0] || NU[1] !== this.originOffset[1] || NU[2] !== this.originOffset[2];
    dU && (this.originOffset[0] = NU[0], this.originOffset[1] = NU[1], this.originOffset[2] = NU[2]);
    const AU = uU.eye;
    this.eye[0] = AU[0], this.eye[1] = AU[1], this.eye[2] = AU[2], this.writeShaderPackInputs();
    const oU = uU.projectionMatrix,
      WU = 0 === oU[15];
    let KU = 0;
    (dU || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: xU
    } = this;
    zu(this.transparentRenderable._worldCenter, uU, Eu), this.resetBatches(WU), this.transparent.length = 0, this.unlit.length = 0;
    const LU = pU.fo.yo,
      eU = LU / 2 * Math.sqrt(3);
    let bU = 0;
    const qU = !!this.Zx && da(this.Zx.defineFor("liquid"));
    let CU = !1;
    const vU = null !== (tU = null === (aU = pU.dJ) || void 0 === aU ? void 0 : aU.visibility) && void 0 !== tU ? tU : null,
      iU = this.visCull && WU && 0 === this.compiling && null !== vU && pU.fo.VNU[0] >= this.visCullMinDistance ? this.target : null,
      sU = this.visPassable,
      GU = this.visCandidates,
      PU = this.visCandidateBatches;
    sU.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let hU = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let EU = 0;
    const yU = (UU, FU) => {
      if (!FU) return this.transparent.push(UU), void(EU += 2 * UU.faceCount);
      if (null !== UU.faceGroups && FU.faceCull) {
        if (0 === KU && (KU = (0, pA.e)(oU, uU.renderWidth, uU.renderHeight), KU !== this.faceFocalPx && (this.faceFocalPx = KU, xU = ++this.faceEpoch)), UU.faceEpoch !== xU) {
          UU.faceEpoch = xU;
          const uU = Math.sqrt(UU.distance) + eU,
            FU = (0, pA.k)(UU.planePX, UU.planeNX, UU.planePY, UU.planeNY, UU.planePZ, UU.planeNZ, this.eye[0] - (UU.origin[0] - this.originOffset[0]), this.eye[1] - (UU.origin[1] - this.originOffset[1]), this.eye[2] - (UU.origin[2] - this.originOffset[2]), (0, pA.g)(uU, KU));
          FU !== UU.faceMask && this.chooseFaceRanges(UU, UU.faceGroups, FU)
        }
        if (0 === UU.rangeCount) return
      } else - 1 !== UU.faceMask && this.drawWhole(UU);
      FU.meshes.push(UU), EU += 2 * ((UU.rangeCount > 0 ? UU.count0 : 0) + (UU.rangeCount > 1 ? UU.count1 : 0))
    };
    for (const [zU, JU] of this.pending) this.settlePending(zU, JU);
    for (const zU of this.remeshOwed) performance.now() >= zU.lostRetryAt && (this.remeshOwed.delete(zU), this.remesh(pU, zU, zU.pendingLosses++));
    for (const zU of this.chunks.values()) {
      dU && this.writeSlot(zU);
      const UU = zU.mesh.visibility;
      UU !== zU.visibility && (zU.visibility = UU, this.slots.setVisibility(zU.slot, UU));
      const {
        material: FU
      } = zU;
      this.geometry.lost(zU) && performance.now() >= zU.lostRetryAt && this.remeshLost(pU, zU);
      const tU = !(null === FU || void 0 === FU || !FU.bindGroup) && this.geometry.backed(zU),
        aU = tU && this.lighting && !zU.vertices.page.twin;
      if (iU && (Number.isNaN(zU.key) && (zU.ci = Math.floor(zU.origin[0] / LU), zU.cj = Math.floor(zU.origin[1] / LU), zU.ck = Math.floor(zU.origin[2] / LU), zU.key = (0, NA.k)(zU.ci, zU.cj, zU.ck)), (!tU || UU < 1 || aU || !this.batchDraws(FU, zU.packed, iU)) && this.visSeeThrough(zU, iU) && sU.add(zU.key)), !tU) continue;
      aU || (zU.lostRemeshes = 0);
      const gU = zU.origin[0] - this.originOffset[0],
        nU = zU.origin[1] - this.originOffset[1],
        NU = zU.origin[2] - this.originOffset[2];
      if (!(0, sd.d)(uU.frustum, gU, nU, NU, LU)) continue;
      const AU = gU + LU / 2 - this.eye[0],
        oU = nU + LU / 2 - this.eye[1],
        KU = NU + LU / 2 - this.eye[2];
      if (zU.distance = AU * AU + oU * oU + KU * KU, this.lighting && !zU.lit && (bU = Math.max(bU, zU.vertexCount), this.unlit.push(zU)), aU) continue;
      const xU = this.isBlended(FU) ? null : this.batchFor(FU, zU.packed, zU.vertices.page, 1 === UU, WU);
      iU ? (GU[hU] = zU, PU[hU++] = xU) : yU(zU, xU)
    }
    const cU = iU ? this.sweepVisibility(UU, uU, vU) : null;
    null === (gU = (0, FN.z)(pU)) || void 0 === gU || gU.update(uU.frustum, this.originOffset, LU, cU);
    for (let zU = 0; zU < hU; zU++) {
      const UU = GU[zU];
      !cU || cU.isDrawn(UU.ci, UU.cj, UU.ck) ? yU(UU, PU[zU]) : (this.visCulledParts++, this.visCulledTriangles += 2 * UU.faceCount)
    }
    for (const zU of this.transparent) CU ||= qU && zU.material.liquid && !zU.material.customRenderMat;
    this.submittedTriangles = EU, cU && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(UU, uU, cU)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(CU) : CU && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && bU > 0 && this.geometry.lightFullSky(this.unlit, bU);
    for (const zU of this.opaqueBatches) this.chunkSorter.sort(zU.meshes, 1) || zU.meshes.sort(qA);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(CA)
  }
  sweepVisibility(UU, uU, FU) {
    const {
      fo: tU
    } = UU.XW, aU = tU.yo, gU = this.visPassable, pU = this.eye[0] + this.originOffset[0], nU = this.eye[1] + this.originOffset[1], NU = this.eye[2] + this.originOffset[2];
    if (!FU.eyeClear(pU, nU, NU, uU.near, uU.projectionMatrix, tU)) return null;
    const [dU, AU] = tU.VNU, oU = FU.update(pU, nU, NU, aU, dU, AU, gU);
    return this.visSweeps = FU.sweeps, oU ? FU : null
  }
  visSeeThrough(UU, uU) {
    const {
      material: FU
    } = UU;
    return (!FU || !this.isBlended(FU)) && (UU.mesh.visibility < 1 || !(null !== FU && void 0 !== FU && FU.bindGroup) || UU.faceCount > 0 && (!this.geometry.backed(UU) || this.lighting && !UU.vertices.page.twin) || !this.batchDraws(FU, UU.packed, uU))
  }
  batchDraws(UU, uU, FU) {
    var tU;
    const aU = uU ? 2 : 0;
    if (UU === this.visDrawsMaterial && function(UU, uU) {
        return 0 !== (UU & 1 << uU)
      }(this.visDrawsBits, aU)) return 0 !== (this.visDrawsBits & 2 << aU);
    let gU = null !== (tU = this.visBatchDraws.get(UU)) && void 0 !== tU ? tU : 0;
    if (!(gU & 1 << aU)) {
      gU |= 1 << aU | (!!UU.bindGroupLayout && this.canDraw(UU, uU) && !!this.pipelines.get(this.pipelineIdNow(UU, uU, !1, FU)) ? 2 << aU : 0), this.visBatchDraws.set(UU, gU)
    }
    return this.visDrawsMaterial = UU, this.visDrawsBits = gU, 0 !== (gU & 2 << aU)
  }
  runVisCheck(UU, uU, FU) {
    const {
      XW: tU
    } = UU, {
      fo: aU
    } = tU, gU = aU.yo, pU = new Set;
    for (const KU of this.chunks.values()) pU.add(KU.key);
    const nU = Jp.Matrix.FromArray(uU.viewProjectionMatrix).invert(),
      [NU, dU, AU] = this.originOffset,
      oU = new Jp.tL,
      WU = function(UU, uU, FU, tU) {
        const aU = new Set;
        for (let gU = 0; gU < 27; gU++)
          for (let pU = 0; pU < 48; pU++) {
            const nU = FU((pU + .5) / 48 * 2 - 1, (gU + .5) / 27 * 2 - 1);
            dA(UU, uU, [nU[0] - uU[0], nU[1] - uU[1], nU[2] - uU[2]], tU, aU)
          }
        return aU
      }({
        aUU: (UU, uU, FU) => aU.aUU(UU, uU, FU),
        occluders: FU.occluders,
        opaque: FU.opaque,
        Eo: gU,
        isDrawn: (UU, uU, tU) => FU.isDrawn(UU, uU, tU),
        hasParts: (UU, uU, FU) => pU.has((0, NA.k)(UU, uU, FU))
      }, [this.eye[0] + NU, this.eye[1] + dU, this.eye[2] + AU], ((UU, uU) => (Jp.tL.TransformCoordinatesFromFloatsToRef(UU, uU, .5, nU, oU), [oU.x + NU, oU.y + dU, oU.z + AU])), (aU.VNU[0] + 1) * gU);
    this.visViolations = WU.size;
    for (const KU of WU) this.warnOnce(`vis:${KU}`, `Lite terrain cave culling skipped chunk ${KU}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const UU = this.Zx;
    !UU || 0 === UU.defineFor("terrain") && 0 === UU.defineFor("liquid") || (this.shaderPackInputs ??= new kn(this.device, UU.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(UU, this.eye, this.lighting))
  }
  bindShaderPackInputs(UU, uU, FU) {
    var tU, aU, gU, pU;
    let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const NU = this.packVariant(uU, FU);
    if (void 0 === NU) return;
    this.shaderPackInputs || (this.shaderPackInputs = new kn(this.device, FU.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(FU, this.eye, this.lighting));
    const dU = da(NU) ? null !== (tU = null === (aU = this.sceneDepth) || void 0 === aU ? void 0 : aU.view) && void 0 !== tU ? tU : this.standIn() : null,
      AU = nU ? null !== (gU = null === (pU = this.shadowMask) || void 0 === pU ? void 0 : pU.view) && void 0 !== gU ? gU : this.standIn() : null;
    this.shaderPackInputs.bind(UU, dU, Zn(NU, !!this.sunShadow), AU, jn(NU), Qn(NU), rn(NU))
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
    var UU, uU;
    return null !== (UU = null === (uU = this.shaderPackInputs) || void 0 === uU ? void 0 : uU.bindGroupFor(null, !0)) && void 0 !== UU ? UU : null
  }
  resetBatches(UU) {
    const uU = this.opaqueBatches;
    let FU = 0;
    for (const tU of uU) tU.meshes.length > 0 && (tU.meshes.length = 0, tU.faceCull = this.batchFaceCull(tU.material, UU), uU[FU++] = tU);
    uU.length = FU
  }
  orderBatches() {
    const UU = this.opaqueBatches;
    for (let uU = 0; uU < UU.length; uU++) {
      const FU = UU[uU];
      FU.group = uU;
      for (let tU = 0; tU < uU; tU++) {
        const uU = UU[tU];
        if (uU.material === FU.material && uU.packed === FU.packed) {
          FU.group = uU.group;
          break
        }
      }
      FU.nearest = FU.meshes.length > 0 ? FU.meshes[0].distance : 1 / 0
    }
    UU.sort(AA)
  }
  batchFor(UU, uU, FU, tU, aU) {
    for (const pU of this.opaqueBatches)
      if (pU.material === UU && pU.packed === uU && pU.page === FU && pU.resting === tU) return pU;
    const gU = {
      material: UU,
      packed: uU,
      page: FU,
      resting: tU,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(UU, aU)
    };
    return this.opaqueBatches.push(gU), gU
  }
  batchFaceCull(UU, uU) {
    return !(!uU || !(0, gA.t)(UU.model)) && (!this.Zx || ! function(UU) {
      var uU;
      return !(null === (uU = (0, Qu.h)(UU)) || void 0 === uU || !uU.movesVertices)
    }(this.packVariant(UU, this.Zx)))
  }
  writeFrameUniforms(UU, uU) {
    const FU = this.frameUniforms,
      tU = ba;
    if ((0, Cd.C)(UU, FU), FU[tU.fogInfos] = uU.fogEnabled ? uU.fogMode : 0, FU[tU.fogInfos + 1] = uU.fogStart, FU[tU.fogInfos + 2] = uU.fogEnd, FU[tU.fogInfos + 3] = uU.fogDensity, FU.set(uU.fogColour, tU.fogColour), FU[tU.outputHeight] = uU.renderHeight, FU.set(uU.ambientColour, tU.sceneAmbient), (0, Cd.v)(uU, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const uU = (0, rd.j)(UU.sL, UU.Yx, UU.Vx);
      for (let UU = 0; UU < 4; UU++) FU[tU.aoLevels + UU] = uU[UU] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, FU)
  }
  animateMaterials(UU) {
    const uU = Ca.anim;
    for (const FU of this.materials.values()) FU.animated && (FU.uniformData[uU] = UU, this.device.queue.writeBuffer(FU.uniformBuffer, 4 * uU, FU.uniformData, uU, 1))
  }
  canDraw(UU, uU) {
    return !("atlas" === UU.texture && !uU) || (this.warnOnce(`stride:${UU.id}`, `Lite terrain: material "${UU.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(UU, uU) {
    let FU = 0;
    UU.setBindGroup(1, this.frameBindGroup);
    for (const tU of this.opaqueBatches) {
      if (!tU.meshes.length || !this.canDraw(tU.material, tU.packed)) continue;
      const aU = this.pipelineFor(tU.material, tU.packed, uU, tU.resting);
      aU && (UU.setPipeline(aU), UU.setBindGroup(2, tU.material.bindGroup), this.Zx && this.bindShaderPackInputs(UU, tU.material, this.Zx, this.prepassOf.has(aU)), FU += this.drawBatch(UU, tU))
    }
    return FU
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(UU, uU, FU) {
    const tU = this.target,
      aU = this.Zx;
    if (!tU || !aU || 0 === this.maskPipelines) return 0;
    let gU = 0,
      pU = null;
    this.geometry.setDrawing(!0);
    try {
      for (const nU of this.opaqueBatches) {
        if (!nU.meshes.length || !this.canDraw(nU.material, nU.packed)) continue;
        const NU = this.pipelineFor(nU.material, nU.packed, tU, nU.resting),
          dU = NU && this.prepassOf.get(NU);
        dU && (pU || (pU = UU.beginRenderPass(uU), pU.setBindGroup(0, FU), pU.setBindGroup(1, this.frameBindGroup)), pU.setPipeline(dU), pU.setBindGroup(2, nU.material.bindGroup), this.bindShaderPackInputs(pU, nU.material, aU, !0), gU += this.drawBatch(pU, nU))
      }
    } finally {
      var nU;
      null === (nU = pU) || void 0 === nU || nU.end(), this.geometry.setDrawing(!1)
    }
    return gU
  }
  drawBatch(UU, uU) {
    let FU = 0;
    for (const tU of uU.meshes) {
      const {
        rangeCount: uU
      } = tU;
      uU > 0 && (FU += this.geometry.draw(UU, tU, this.lighting, tU.first0, tU.count0), uU > 1 && (FU += this.geometry.draw(UU, tU, this.lighting, tU.first1, tU.count1)))
    }
    return FU
  }
  drawTransparent(UU, uU) {
    let FU = 0,
      tU = null,
      aU = null;
    UU.setBindGroup(1, this.frameBindGroup);
    for (const gU of this.transparent) {
      const pU = gU.material;
      if (!this.canDraw(pU, gU.packed)) continue;
      const nU = this.pipelineFor(pU, gU.packed, uU);
      nU && (nU !== tU && (UU.setPipeline(nU), tU = nU, this.Zx && this.bindShaderPackInputs(UU, pU, this.Zx)), pU !== aU && (UU.setBindGroup(2, pU.bindGroup), aU = pU), FU += this.geometry.draw(UU, gU, this.lighting))
    }
    return FU
  }
}

function bA(UU, uU, FU, tU) {
  return `${ra(UU)}|${UU.atlasLayers}|${UU.zuU}|${uU}|${FU}|${tU._colorFormat}|${tU._depthStencilFormat}|${tU._sampleCount}`
}

function qA(UU, uU) {
  return UU.distance - uU.distance
}

function CA(UU, uU) {
  return uU.distance - UU.distance
}
class vA {
  constructor() {
    this.left = []
  }
  sort(UU, uU) {
    for (let FU = 0; FU < UU.length; FU++) {
      const uU = UU[FU].distance;
      if (uU - uU !== 0) return !1
    }
    return this.sortRange(UU, 0, UU.length, uU), !0
  }
  sortRange(UU, uU, FU, tU) {
    if (FU - uU <= 16) {
      for (let aU = uU + 1; aU < FU; aU++) {
        const FU = UU[aU],
          gU = tU * FU.distance;
        let pU = aU - 1;
        for (; pU >= uU && tU * UU[pU].distance > gU; pU--) UU[pU + 1] = UU[pU];
        UU[pU + 1] = FU
      }
      return
    }
    const aU = uU + FU >>> 1;
    if (this.sortRange(UU, uU, aU, tU), this.sortRange(UU, aU, FU, tU), tU * UU[aU - 1].distance <= tU * UU[aU].distance) return;
    const {
      left: gU
    } = this, pU = aU - uU;
    for (let AU = 0; AU < pU; AU++) gU[AU] = UU[uU + AU];
    let nU = 0,
      NU = aU,
      dU = uU;
    for (; nU < pU && NU < FU;) UU[dU++] = tU * UU[NU].distance < tU * gU[nU].distance ? UU[NU++] : gU[nU++];
    for (; nU < pU;) UU[dU++] = gU[nU++]
  }
}
const iA = Math.ceil(102);

function sA(UU, uU, FU, tU) {
  let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uU;
  const gU = Math.min(uU, FU),
    pU = new Uint32Array(Ut(tU));
  for (let nU = 0; nU < tU; nU++) {
    const uU = Math.floor(nU * gU / tU),
      FU = Math.max(uU + 1, Math.floor((nU + 1) * gU / tU));
    for (let NU = 0; NU < tU; NU++) {
      const dU = Math.floor(NU * gU / tU),
        AU = Math.max(dU + 1, Math.floor((NU + 1) * gU / tU));
      let oU = 0;
      for (let tU = uU; tU < FU; tU++)
        for (let uU = dU; uU < AU; uU++) UU[tU * aU + uU] >= iA && oU++;
      if (2 * oU >= (FU - uU) * (AU - dU)) {
        const UU = NU + tU * nU;
        pU[UU >>> 5] |= 1 << (31 & UU)
      }
    }
  }
  return pU
}

function GA(UU) {
  return Math.max(1, Math.min(16, UU))
}
class PA {
  constructor(UU, uU) {
    let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = UU, this.loadTexture = uU, this.warn = FU, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(UU, uU) {
    return (UU.I5 !== this.builtVersion || this.blockCaster.length !== uU) && (this.build(UU, uU), !0)
  }
  build(UU, uU) {
    this.builtVersion = UU.I5;
    const FU = new Uint16Array(uU),
      tU = new Map;
    for (let aU = 1; aU < uU; aU++) {
      const uU = this.classify(UU, aU, tU);
      if (null === uU || uU === mF) {
        FU[aU] = null === uU ? 0 : mF;
        continue
      }
      let gU = this.byKey.get(uU.key);
      void 0 === gU && (gU = this.allocate(uU), this.byKey.set(uU.key, gU)), FU[aU] = gU
    }
    this.blockCaster = FU, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(UU, uU) {
    const FU = UU.luU[uU];
    if ("function" !== typeof FU) return FU;
    try {
      return FU()
    } catch (tU) {
      return this.warnOnce(`Sun shadows: no caster option for block ${uU}: ${tU instanceof Error?tU.message:String(tU)}`), null
    }
  }
  classify(UU, uU, FU) {
    const tU = this.option(UU, uU);
    if ("none" === tU) return null;
    if (tU && tU.planes.length > 0) {
      const UU = tU.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(UU)}`,
        planes: UU
      }
    }
    if (UU.kK[uU]) return null;
    const aU = UU.BK[uU] ? UU.Y5(uU) : null;
    if (aU && aU.length >= 6) {
      const UU = function(UU) {
        const uU = new Uint32Array(16);
        for (let FU = 0; FU + 6 <= UU.length; FU += 6) {
          const tU = [0, 1, 2].map((uU => Math.max(0, Math.ceil(8 * UU[FU + uU] - .5)))),
            aU = [0, 1, 2].map((uU => Math.min(7, Math.floor(8 * UU[FU + uU + 3] - .5))));
          for (let UU = tU[2]; UU <= aU[2]; UU++)
            for (let FU = tU[1]; FU <= aU[1]; FU++)
              for (let gU = tU[0]; gU <= aU[0]; gU++) {
                const tU = gU + 8 * (FU + 8 * UU);
                uU[tU >>> 5] |= 1 << (31 & tU)
              }
        }
        return uU
      }(aU);
      return function(UU) {
        return UU.every((UU => 4294967295 === UU))
      }(UU) ? mF : UU.every((UU => 0 === UU)) ? null : {
        kind: "shape",
        key: `shape:${UU.join(",")}`,
        mask: UU
      }
    }
    if (UU.Fk[uU] || !UU.PL[uU]) return null;
    const gU = [0, 1, 2, 3, 4, 5].map((tU => {
      const aU = UU.hL[6 * uU + tU];
      let gU = FU.get(aU);
      return void 0 === gU && (gU = function(UU) {
        if (!UU || UU.rL) return null;
        const {
          cuU: uU,
          zuU: FU,
          yuU: tU
        } = UU;
        if (!uU || !FU || !(FU > 0) || void 0 === tU || !(tU >= 0)) return null;
        const aU = uU[0],
          gU = FU * FU * 4;
        if (!aU || aU.byteLength < gU) return null;
        const pU = Math.floor(aU.byteLength / gU),
          nU = uU[Math.floor(tU / pU)];
        if (!nU) return null;
        const NU = new Uint8Array(nU.buffer, nU.byteOffset, nU.byteLength),
          dU = tU % pU * gU;
        if (dU + gU > NU.length) return null;
        const AU = new Uint8Array(FU * FU);
        let oU = !1;
        for (let WU = 0; WU < AU.length; WU++) AU[WU] = NU[dU + 4 * WU + 3], oU ||= AU[WU] < iA;
        return oU ? {
          alpha: AU,
          width: FU
        } : null
      }(UU.QL(aU)), FU.set(aU, gU)), gU
    }));
    if (gU.every((UU => null === UU))) return mF;
    const pU = GA(Math.max(...gU.map((UU => {
        var uU;
        return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.width) && void 0 !== uU ? uU : 1
      })))),
      nU = new Uint32Array(Ut(pU)).fill(4294967295),
      NU = gU.map((UU => null === UU ? nU : sA(UU.alpha, UU.width, UU.width, pU)));
    return {
      kind: "cutout",
      key: `cutout:${pU}:${NU.map((UU=>UU.join(","))).join("|")}`,
      size: pU,
      faces: NU
    }
  }
  allocate(UU) {
    if (this.nextCaster >= ut) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const uU = this.nextCaster++;
    if (this.writeCaster(uU, wF, 0, 0, 0), "shape" === UU.kind) {
      const FU = this.allocateMask(UU.mask.length);
      FU >= 0 && (this.sink(FU, UU.mask), this.writeCaster(uU, YF, FU, 0, 8))
    } else if ("cutout" === UU.kind) {
      const FU = Ut(UU.size),
        tU = this.allocateMask(6 * FU);
      if (tU >= 0) {
        const aU = new Uint32Array(6 * FU);
        UU.faces.forEach(((UU, uU) => {
          aU.set(UU, uU * FU)
        })), this.sink(tU, aU), this.writeCaster(uU, DF, tU, 0, UU.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(uU, UU.planes).finally((() => {
      this.planesLoading--
    })));
    return uU
  }
  async loadPlanes(UU, uU) {
    const FU = await Promise.all(uU.map((UU => this.texture(UU.texture))));
    if (FU.some((UU => null === UU))) return;
    const tU = FU,
      aU = GA(Math.max(...tU.map((UU => Math.min(UU.width, UU.height))))),
      gU = Ut(aU),
      pU = this.allocateMask(uU.length * (4 + gU));
    if (pU < 0) return;
    const nU = new Uint32Array(uU.length * (4 + gU)),
      NU = 4 * uU.length;
    uU.forEach(((UU, uU) => {
      const FU = pU + NU + uU * gU;
      nU.set(function(UU, uU) {
        const [FU, tU] = UU.tangent, aU = Math.hypot(FU, tU) || 1, gU = FU / aU, pU = tU / aU, nU = UU.centre[0] * pU - UU.centre[1] * gU, NU = new Uint32Array(4);
        return new Float32Array(NU.buffer, 0, 3).set([gU, pU, nU]), NU[3] = uU, NU
      }(UU, FU), 4 * uU), nU.set(sA(tU[uU].alpha, tU[uU].width, tU[uU].height, aU), NU + uU * gU)
    })), this.sink(pU, nU), this.writeCaster(UU, VF, pU, uU.length, aU)
  }
  texture(UU) {
    let uU = this.textures.get(UU);
    return uU || (uU = this.loadTexture(UU).catch((uU => (this.warn(`Sun shadows: no mask for ${UU}: ${uU instanceof Error?uU.message:String(uU)}`), null))), this.textures.set(UU, uU)), uU
  }
  allocateMask(UU) {
    if (this.nextMaskWord + UU > Ft) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const uU = 32768 + this.nextMaskWord;
    return this.nextMaskWord += UU, uU
  }
  writeCaster(UU, uU, FU, tU, aU) {
    this.sink(0 + 4 * UU, Uint32Array.of(uU, FU, tU, aU))
  }
  warnOnce(UU) {
    this.warned.has(UU) || (this.warned.add(UU), this.warn(UU))
  }
}
var hA = FU(4682);

function EA(UU) {
  return !UU.kL && !UU.bZ && !UU.xL
}

function yA() {
  return {
    bricks: new Uint32Array(MF),
    cells: new Uint16Array(32768),
    special: new Uint8Array(kF)
  }
}
class cA {
  constructor(UU, uU, FU) {
    let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = UU, this.writeVoxels = uU, this.writePool = FU, this.warn = tU, this.eyeChunk = null, this.slotChunk = new Array(SF).fill(null), this.slotVersion = new Float64Array(SF).fill(-1), this.slotPool = new Array(SF).fill(null), this.starved = new Uint8Array(SF), this.queue = [], this.queued = new Uint8Array(SF), this.queueSorted = !0, this.freePool = new Uint32Array(tt), this.freeCount = tt, this.casterTable = null, this.warnedPool = !1, this.scratch = yA(), this.victimScratch = yA(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * SF), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let aU = 0; aU < tt; aU++) this.freePool[aU] = 65535 - aU
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return tt - this.freeCount
  }
  chunkAdded(UU) {
    if (null === this.eyeChunk || !this.inRadius(UU.i, UU.j, UU.k)) return;
    const uU = OF(UU.i, UU.j, UU.k);
    this.slotChunk[uU] = UU, this.slotVersion[uU] = -1, this.enqueue(uU)
  }
  update(UU, uU, FU) {
    const tU = this.casters.blockCaster;
    if (tU !== this.casterTable) {
      this.casterTable = tU;
      for (let UU = 0; UU < SF; UU++) this.slotVersion[UU] = -1, this.slotChunk[UU] && this.enqueue(UU)
    }
    const aU = Math.floor(UU[0] / 32),
      gU = Math.floor(UU[1] / 32),
      pU = Math.floor(UU[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== aU || this.eyeChunk[1] !== gU || this.eyeChunk[2] !== pU) && (this.eyeChunk = [aU, gU, pU], this.follow(uU), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let nU = 0; nU < SF; nU++) {
      const UU = this.slotChunk[nU];
      UU && (UU.uZ || UU.bL !== this.slotVersion[nU]) && this.enqueue(nU)
    }
    this.drain(FU), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(UU, uU) {
    this.records.set(uU, 4 * UU), this.windowTopStale = !0, this.writeVoxels(4 * UU, uU)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const UU = this.records;
    let uU = -1 / 0;
    for (let tU = 0; tU < UU.length; tU += 4) {
      const FU = 255 & UU[tU + 3];
      FU !== QF && FU !== rF || !this.inRadius(UU[tU], UU[tU + 1], UU[tU + 2]) || (uU = Math.max(uU, UU[tU + 1] * cF + (UU[tU + 3] >>> 8)))
    }
    const FU = uU === -1 / 0 ? 1 : uU + RF;
    FU !== this.windowTop[0] && (this.windowTop[0] = FU, this.writeVoxels(XF, this.windowTop))
  }
  follow(UU) {
    const uU = this.eyeChunk,
      [FU, tU, aU] = zF;
    for (let pU = -aU; pU <= aU; pU++)
      for (let aU = -tU; aU <= tU; aU++)
        for (let tU = -FU; tU <= FU; tU++) {
          var gU;
          const FU = uU[0] + tU,
            nU = uU[1] + aU,
            NU = uU[2] + pU,
            dU = OF(FU, nU, NU),
            AU = this.slotChunk[dU];
          if (AU && !AU.uZ && AU.i === FU && AU.j === nU && AU.k === NU) continue;
          const oU = null !== (gU = UU(FU, nU, NU)) && void 0 !== gU ? gU : null;
          AU && (AU.i !== FU || AU.j !== nU || AU.k !== NU) && this.slotPool[dU] && (this.release(dU), this.record.fill(0), this.writeRecord(dU, this.record)), this.slotChunk[dU] = oU, this.slotVersion[dU] = -1, (oU || AU) && this.enqueue(dU)
        }
  }
  requeueStarved() {
    for (let UU = 0; UU < SF; UU++) this.starved[UU] && this.slotChunk[UU] && this.enqueue(UU)
  }
  enqueue(UU) {
    this.queued[UU] || (this.queued[UU] = 1, this.queue.push(UU), this.queueSorted = !1)
  }
  drain(UU) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const UU = new Map;
      for (const uU of this.queue) UU.set(uU, this.slotDistance(uU));
      this.queue.sort(((uU, FU) => UU.get(FU) - UU.get(uU))), this.queueSorted = !0
    }
    const uU = performance.now();
    let FU = 0;
    const tU = [];
    for (; this.queue.length > 0 && (0 === FU || performance.now() - uU < UU);) {
      const UU = this.queue.pop(),
        uU = this.slotChunk[UU];
      !uU || uU.uZ || EA(uU) ? (this.queued[UU] = 0, this.encodeSlot(UU), FU++) : tU.push(UU)
    }
    for (let aU = tU.length - 1; aU >= 0; aU--) this.queue.push(tU[aU])
  }
  slotDistance(UU) {
    const uU = this.slotChunk[UU],
      FU = this.eyeChunk;
    return uU ? Math.max(Math.abs(uU.i - FU[0]), Math.abs(uU.j - FU[1]), Math.abs(uU.k - FU[2])) : 0
  }
  inRadius(UU, uU, FU) {
    const tU = this.eyeChunk,
      [aU, gU, pU] = zF;
    return Math.abs(UU - tU[0]) <= aU && Math.abs(uU - tU[1]) <= gU && Math.abs(FU - tU[2]) <= pU
  }
  release(UU) {
    const uU = this.slotPool[UU];
    if (uU) {
      for (let UU = uU.length - 1; UU >= 0; UU--) this.freePool[this.freeCount++] = uU[UU];
      this.slotPool[UU] = null
    }
  }
  encodeSlot(UU) {
    var uU, FU, tU, aU, gU;
    let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      nU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const NU = null !== (uU = null === (FU = this.slotPool[UU]) || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0;
    this.release(UU), this.starved[UU] = 0;
    const dU = this.slotChunk[UU],
      AU = this.record;
    if (!dU || dU.uZ || !dU.NK) return this.slotChunk[UU] = null, this.slotVersion[UU] = -1, AU.fill(0), this.writeRecord(UU, AU), void(NU > 0 && this.requeueStarved());
    this.slotVersion[UU] = dU.bL;
    const oU = this.encodeBricks(dU, UU, pU, nU);
    AU[0] = dU.i, AU[1] = dU.j, AU[2] = dU.k, AU[3] = oU, this.writeRecord(UU, AU), null === (tU = this.encoded) || void 0 === tU || tU.call(this, dU), nU && (null !== (aU = null === (gU = this.slotPool[UU]) || void 0 === gU ? void 0 : gU.length) && void 0 !== aU ? aU : 0) < NU && this.requeueStarved()
  }
  encodeBricks(UU, uU, FU, tU) {
    if (UU.Bx) return jF;
    const aU = this.casters.blockCaster,
      {
        data: gU,
        stride: pU,
        offset: nU
      } = UU.NK,
      [NU, dU, AU] = pU,
      oU = cF,
      {
        bricks: WU,
        cells: KU,
        special: xU
      } = FU;
    WU.fill(0), xU.fill(0);
    let LU = 0,
      eU = 0,
      bU = 0;
    for (let qU = 0; qU < oU; qU++) {
      const uU = qU >> 2,
        FU = 3 & qU,
        tU = UU.gx[qU],
        pU = tU === hA.g ? -1 : tU < aU.length ? aU[tU] : 0;
      if (0 !== pU)
        for (let UU = 0; UU < oU; UU++) {
          const tU = UU >> 2,
            CU = 3 & UU;
          let vU = nU + UU * NU + qU * dU;
          for (let UU = 0; UU < oU; UU++, vU += AU) {
            let nU = pU;
            if (nU < 0) {
              const UU = gU[vU];
              if (nU = UU < aU.length ? aU[UU] : 0, 0 === nU) continue
            }
            const NU = TF(tU, uU, UU >> 2),
              dU = HF(CU, FU, 3 & UU);
            WU[3 * NU + (dU >>> 5)] |= 1 << (31 & dU), KU[NU * IF + dU] = nU, LU++, bU = qU, nU === mF ? eU++ : xU[NU] = 1
          }
        }
    }
    return 0 === LU ? jF : 32768 === eU ? QF | bU << 8 : (this.writePoolEntries(uU, FU, tU), this.writeVoxels(BF + uU * MF, WU), rF | bU << 8)
  }
  writePoolEntries(UU, uU, FU) {
    const {
      bricks: tU,
      cells: aU,
      special: gU
    } = uU, pU = this.entry;
    let nU = 0;
    for (let AU = 0; AU < kF; AU++) nU += gU[AU];
    if (0 === nU) return;
    FU && this.freeCount < nU && this.evictBeyond(UU, nU);
    const NU = new Uint32Array(FU ? Math.min(nU, this.freeCount) : 0);
    let dU = 0;
    for (let AU = 0; AU < kF; AU++) {
      if (!gU[AU]) continue;
      const FU = 3 * AU;
      if (dU === NU.length) {
        this.dropSpecials(uU, AU), this.starved[UU] = 1;
        continue
      }
      const nU = this.freePool[--this.freeCount];
      NU[dU++] = nU;
      for (let UU = 0; UU < IF; UU++) {
        const uU = tU[FU + (UU >>> 5)] >>> (31 & UU) & 1 ? aU[AU * IF + UU] : 0;
        1 & UU ? pU[UU >> 1] |= uU << 16 : pU[UU >> 1] = uU
      }
      tU[FU + 2] = nU + 1, this.writePool(gt + 32 * nU, pU)
    }
    NU.length > 0 && (this.slotPool[UU] = NU)
  }
  evictBeyond(UU, uU) {
    const FU = this.slotDistance(UU),
      tU = [];
    for (let aU = 0; aU < SF; aU++) aU !== UU && this.slotPool[aU] && this.slotDistance(aU) > FU && tU.push(aU);
    tU.sort(((UU, uU) => this.slotDistance(uU) - this.slotDistance(UU)));
    for (const aU of tU) {
      if (this.freeCount >= uU) return;
      const UU = this.slotChunk[aU];
      UU && !UU.uZ && UU.NK && (UU.bL === this.slotVersion[aU] || EA(UU)) && this.encodeSlot(aU, this.victimScratch, !1)
    }
  }
  dropSpecials(UU, uU) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const FU = 3 * uU;
    for (let tU = 0; tU < IF; tU++) UU.cells[uU * IF + tU] !== mF && (UU.bricks[FU + (tU >>> 5)] &= ~(1 << (31 & tU)))
  }
}
class zA {
  constructor(UU) {
    this.device = UU, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new et, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.fo = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = UU.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = UU.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(UU, uU, FU) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: tU
    } = this;
    tU.co(UU, uU), FU.forEachSunShadowCaster((UU => {
      this.add(UU)
    })), tU.finish();
    const aU = 0 === tU.parts;
    if (aU && this.uploadedEmpty) return;
    this.uploadedEmpty = aU;
    const {
      queue: gU
    } = this.device, {
      words: pU
    } = tU;
    gU.writeBuffer(this.frameBuffer, 0, pU, 0, 16385), tU.refs > 0 && gU.writeBuffer(this.frameBuffer, 65540, pU, dt, tU.refs), aU || gU.writeBuffer(this.frameBuffer, 327684, pU, At, tU.parts * Nt)
  }
  add(UU) {
    const uU = this.gridFor(UU);
    if (!uU) return;
    const {
      frame: FU
    } = this, {
      fo: tU,
      worldAt: aU,
      instances: gU,
      instanceCount: pU,
      thin: nU
    } = UU;
    if (gU)
      for (let NU = 0; NU < pU; NU++) nU ? (qt(gU, 16 * NU, tU, aU, this.fo), FU.add(uU, this.fo)) : FU.add(uU, gU, 16 * NU);
    else FU.add(uU, tU, aU)
  }
  gridFor(UU) {
    let {
      geometry: uU,
      indexed: FU,
      first: tU,
      count: aU,
      skip: gU
    } = UU, pU = this.grids.get(uU);
    pU || (pU = new Map, this.grids.set(uU, pU));
    const nU = `${FU?tU:-1-tU}:${aU}:${null!==gU&&void 0!==gU?gU:""}`;
    let NU = pU.get(nU);
    if (void 0 !== NU || this.gridsFull) return NU;
    const dU = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = dU + 2;
    else if (dU > this.bakeDeadline) return;
    return NU = this.bake(uU, FU, tU, aU, gU), void 0 !== NU && pU.set(nU, NU), NU
  }
  bake(UU, uU, FU, tU, aU) {
    const gU = UU.vertexAttributes.find((UU => "position" === UU.kind)),
      pU = gU ? function(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const gU = UU => uU ? uU[FU + UU] : FU + UU,
          pU = UU => null !== aU && [0, 1, 2].some((uU => {
            const FU = gU(UU + uU);
            return FU >= aU[0] && FU < aU[1]
          })),
          nU = [1 / 0, 1 / 0, 1 / 0],
          NU = [-1 / 0, -1 / 0, -1 / 0];
        for (let qU = 0; qU + 2 < tU; qU += 3)
          if (!pU(qU))
            for (let uU = 0; uU < 3; uU++) {
              const FU = gU(qU + uU);
              for (let uU = 0; uU < 3; uU++) nU[uU] = Math.min(nU[uU], UU[3 * FU + uU]), NU[uU] = Math.max(NU[uU], UU[3 * FU + uU])
            }
        const dU = Math.max(NU[0] - nU[0], NU[1] - nU[1], NU[2] - nU[2]);
        if (!(dU > 0)) return null;
        const AU = dU / 64,
          oU = [0, 0, 0],
          WU = [0, 0, 0],
          KU = [0, 0, 0];
        for (let qU = 0; qU < 3; qU++) oU[qU] = Math.min(65, Math.ceil((NU[qU] - nU[qU]) / AU) + 1), WU[qU] = nU[qU] - AU / 2, KU[qU] = WU[qU] + oU[qU] * AU;
        const xU = new Uint32Array(Math.ceil(oU[0] * oU[1] * oU[2] / 32)),
          LU = new Float64Array(9),
          eU = [0, 0, 0],
          bU = [0, 0, 0];
        for (let qU = 0; qU + 2 < tU; qU += 3)
          if (!pU(qU)) {
            for (let uU = 0; uU < 3; uU++) {
              const FU = gU(qU + uU);
              for (let tU = 0; tU < 3; tU++) LU[3 * uU + tU] = UU[3 * FU + tU]
            }
            for (let UU = 0; UU < 3; UU++) {
              const uU = Math.min(LU[UU], LU[3 + UU], LU[6 + UU]),
                FU = Math.max(LU[UU], LU[3 + UU], LU[6 + UU]);
              eU[UU] = Math.max(0, Math.floor((uU - WU[UU]) / AU - 1e-6)), bU[UU] = Math.min(oU[UU] - 1, Math.floor((FU - WU[UU]) / AU + 1e-6))
            }
            for (let UU = eU[2]; UU <= bU[2]; UU++)
              for (let uU = eU[1]; uU <= bU[1]; uU++)
                for (let FU = eU[0]; FU <= bU[0]; FU++)
                  if (Ct(LU, WU[0] + (FU + .5) * AU, WU[1] + (uU + .5) * AU, WU[2] + (UU + .5) * AU, AU / 2)) {
                    const tU = FU + oU[0] * (uU + oU[1] * UU);
                    xU[tU >>> 5] |= 1 << (31 & tU)
                  }
          } return {
          words: xU,
          lo: WU,
          hi: KU,
          cell: AU,
          dims: oU
        }
      }((0, Vp.j)(gU, UU.vertexCount), uU ? UU.indexData : null, FU, tU, aU) : null;
    if (!pU) return null;
    const {
      words: nU,
      ...NU
    } = pU;
    if (this.gridTop + nU.length > Wt) return void(this.gridsFull = !0);
    const dU = this.gridTop;
    return this.gridTop += nU.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * dU, nU), {
      ...NU,
      at: dU
    }
  }
}
const JA = Math.cos(1 * Math.PI / 180);

function SA(UU, uU) {
  return UU[0] * uU[0] + UU[1] * uU[1] + UU[2] * uU[2] < JA
}
async function ZA(UU) {
  const {
    pixels: uU,
    width: FU,
    height: tU
  } = await Uu(UU), aU = new Uint8Array(FU * tU);
  for (let gU = 0; gU < aU.length; gU++) aU[gU] = uU[4 * gU + 3];
  return {
    width: FU,
    height: tU,
    alpha: aU
  }
}
class jA {
  constructor(UU, uU) {
    this.device = UU, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(it.k), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = UU.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = UU.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * fF,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = UU.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [FU, tU, aU] = it.n;
    this.volume = UU.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: FU,
        height: tU,
        depthOrArrayLayers: aU
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = UU.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = UU.createBuffer({
      label: "sun-shadow-volume-work",
      size: it.k,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = uU ? new zA(UU) : null, this.entityStandIn = uU ? null : UU.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var UU;
    null === (UU = this.stopWindow) || void 0 === UU || UU.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var UU, uU;
    const FU = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || FU.push("Lite sun shadow volume pipeline compiling");
    const tU = null !== (UU = null === (uU = this.casters) || void 0 === uU ? void 0 : uU.planesLoading) && void 0 !== UU ? UU : 0;
    return tU > 0 && FU.push(`${tU} Lite sun shadow plane casters loading their textures`), FU
  }
  entries() {
    var UU, uU, FU, tU;
    const aU = ju.D;
    return [{
      binding: aU.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: aU.NK,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: aU.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: aU.volume,
      resource: this.volumeView
    }, {
      binding: aU.sampler,
      resource: this.volumeSampler
    }, {
      binding: aU.entities,
      resource: {
        buffer: null !== (UU = null === (uU = this.entities) || void 0 === uU ? void 0 : uU.frameBuffer) && void 0 !== UU ? UU : this.entityStandIn
      }
    }, {
      binding: aU.entityGrids,
      resource: {
        buffer: null !== (FU = null === (tU = this.entities) || void 0 === tU ? void 0 : tU.gridBuffer) && void 0 !== FU ? FU : this.entityStandIn
      }
    }]
  }
  prepare(UU, uU, FU) {
    var tU;
    this.entitiesThisFrame = !1;
    const aU = null !== (tU = null === FU || void 0 === FU ? void 0 : FU.sunShadowReach()) && void 0 !== tU ? tU : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!FU || !aU.sunShadow && !aU.airShadow) return void(this.volumeHolds = null);
    if (UU.fo.yo !== cF) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${UU.fo.yo}; everything is lit.`)));
    const gU = this.start(UU);
    this.casters.update(UU.Co, UU.Co.BK.length);
    const pU = UU.aK;
    for (let WU = 0; WU < 3; WU++) this.eye[WU] = uU[WU] + pU[WU];
    const nU = (0, it.z)(this.eye);
    this.staleNear = nU;
    const NU = UU.fo.ML;
    gU.update(this.eye, ((UU, uU, FU) => NU.XL(UU, uU, FU)), 1);
    const dU = (0, it.r)(FU.sunDirection()),
      AU = gU.eyeChunk,
      oU = this.uniformInts;
    for (let WU = 0; WU < 3; WU++) oU[WU] = AU[WU], oU[4 + WU] = nU[WU];
    this.entitiesThisFrame = null !== this.entities && aU.sunShadow, this.entitiesThisFrame && Lt(this.uniformFloats, 8, uU, dU), null !== this.volumeHolds && (this.castersWritten || SA(dU, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(nU, dU, AU)
  }
  markStale(UU) {
    const uU = this.staleNear,
      FU = cF,
      tU = [UU.i * FU, UU.j * FU, UU.k * FU];
    for (let gU = 0; gU < 3; gU++)
      if (tU[gU] + FU <= uU[gU] - FU || tU[gU] >= uU[gU] + it.n[gU] + FU) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const aU = this.stale;
    for (let gU = 0; gU < aU.length; gU += 4)
      if (aU[gU] === UU.i && aU[gU + 1] === UU.j && aU[gU + 2] === UU.k) return void(aU[gU + 3] = this.swept);
    if (16 === aU.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    aU.push(UU.i, UU.j, UU.k, this.swept)
  }
  writeStale() {
    const UU = this.swept,
      uU = this.stale;
    this.staleAll && UU - this.staleAllSwept >= it.g && (this.staleAll = !1, uU.length = 0);
    let FU = 0;
    for (let aU = 0; aU < uU.length; aU += 4)
      if (UU - uU[aU + 3] < it.g) {
        for (let UU = 0; UU < 4; UU++) uU[FU + UU] = uU[aU + UU];
        FU += 4
      } uU.length = FU;
    const tU = this.uniformInts;
    tU[3] = this.staleAll ? 5 : FU / 4;
    for (let aU = 0; aU < 4; aU++)
      for (let UU = 0; UU < 3; UU++) tU[16 + 4 * aU + UU] = 4 * aU < FU ? uU[4 * aU + UU] * cF : 0
  }
  writeUniform() {
    const UU = this.uniformInts;
    let uU = this.uniformWritten;
    if (uU) {
      let FU = !0;
      for (let tU = 0; tU < UU.length && FU; tU++) FU = UU[tU] === uU[tU];
      if (FU) return
    }
    uU ??= this.uniformWritten = new Int32Array(UU.length), uU.set(UU), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(UU) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, UU)
  }
  computeVolume(UU, uU, FU) {
    const tU = this.buildVolumePass();
    if (!tU) return void(this.volumeHolds = null);
    const aU = (0, it.v)(this.volumeHolds, UU);
    this.volumeHolds = UU;
    const gU = 1 === aU.length && aU[0].size.every(((UU, uU) => UU === it.n[uU])),
      pU = this.sweptChunk,
      nU = this.sweptLight,
      NU = uU[0] !== nU[0] || uU[1] !== nU[1] || uU[2] !== nU[2],
      dU = FU[0] !== pU[0] || FU[1] !== pU[1] || FU[2] !== pU[2],
      AU = NU && SA(uU, nU);
    if ((gU || this.written || dU || AU) && (this.fastLeft = it.g), gU || this.written || NU || dU) {
      this.written = !1;
      for (let UU = 0; UU < 3; UU++) pU[UU] = FU[UU], nU[UU] = uU[UU];
      this.sweepLeft = gU ? 0 : it.g
    }
    if (gU ? this.swept += it.g : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, aU.push(...(0, it.D)(UU, this.slice)), this.slice = (this.slice + 1) % it.g, this.swept++), 0 === aU.length) return;
    const oU = (0, it.E)(this.workData, uU, aU);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const WU = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      KU = WU.beginComputePass({
        label: "sun-shadow-volume"
      });
    KU.setPipeline(tU.pipeline), KU.setBindGroup(Pt.group, tU.bindGroup), KU.dispatchWorkgroups(Math.ceil(oU / it.i)), KU.end(), this.device.queue.submit([WU.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const UU = Pt,
      uU = GPUShaderStage.COMPUTE,
      FU = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: UU.uniform,
          visibility: uU,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: UU.NK,
          visibility: uU,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: UU.special,
          visibility: uU,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: UU.work,
          visibility: uU,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: UU.volume,
          visibility: uU,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      tU = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: FU,
        entries: [{
          binding: UU.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: UU.NK,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: UU.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: UU.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: UU.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [FU]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: ht()
        }),
        entryPoint: "main"
      }
    }).then((UU => {
      this.volumePass = {
        pipeline: UU,
        bindGroup: tU
      }
    }), (UU => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(UU)}`)
    })), null
  }
  start(UU) {
    if (this.window) return this.window;
    const uU = (UU, uU) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * UU, uU)
    };
    this.casters = new PA(((UU, FU) => {
      this.castersWritten = !0, uU(UU, FU)
    }), ZA);
    const FU = new cA(this.casters, ((UU, uU) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * UU, uU)
    }), uU);
    FU.encoded = UU => {
      this.markStale(UU)
    };
    const tU = UU => {
      FU.chunkAdded(UU)
    };
    return UU.fo.on("chunkAdded", tU), this.stopWindow = () => {
      UU.fo.removeListener("chunkAdded", tU)
    }, this.window = FU, FU
  }
}
var QA = FU(42070),
  rA = FU(42078);
const IA = 0,
  kA = 3,
  BA = 4,
  MA = 5;

function XA(UU, uU, FU, tU) {
  UU.drawOffset(uU, tU + IA), uU[tU + kA] = UU.drawTime(), FU[tU + BA] = UU.ring.drawStart(), FU[tU + MA] = UU.ring.drawCount()
}
const RA = `\n${sa}\n\nconst MAX_STOPS = ${rA.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${rA.e/4}>,\n\tcolor1: array<vec4f, ${rA.e}>,\n\tcolor2: array<vec4f, ${rA.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${rA.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${rA.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var fA = FU(56688);
class lA {
  constructor(UU, uU, FU, tU) {
    this.device = UU, this.system = uU, this.frameIndex = FU, this.bindings = tU, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, fA.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (UU, uU) => {
      this.device.queue.writeBuffer(this.ring, UU * rA.i * 4, this.system.ring.records, UU * rA.i, (uU - UU) * rA.i)
    };
    const {
      name: aU
    } = uU;
    this.ring = UU.createBuffer({
      label: `particles-${aU}`,
      size: uU.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = UU.createBuffer({
      label: `particles-uniforms-${aU}`,
      size: 4 * rA.o,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(UU) {
    const uU = (0, fA.d)(this.system, this.uniformBits, UU);
    uU && (this.uniformBits = uU, this.device.queue.writeBuffer(this.uniforms, 0, uU))
  }
  bind() {
    const {
      system: UU
    } = this, uU = this.texture;
    (0, fA.k)(UU, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${UU.name}`,
      size: [rA.k, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * rA.k
    }, [rA.k, 1]));
    const FU = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === uU.view && this.boundSampler === uU.sampler && this.boundRamp === FU || (this.boundView = uU.view, this.boundSampler = uU.sampler, this.boundRamp = FU, this.bindGroup = this.device.createBindGroup({
      label: `particles-${UU.name}`,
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
        resource: uU.sampler
      }, {
        binding: 3,
        resource: uU.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: FU
      }]
    }))
  }
  destroy() {
    var UU;
    this.ring.destroy(), this.uniforms.destroy(), null === (UU = this.ramp) || void 0 === UU || UU.destroy()
  }
}
class OA {
  constructor(UU, uU) {
    this.device = UU, this.resources = uU, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Su.e)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (UU, uU) => (this.bindTarget(uU), {
        renderable: this.renderable,
        pipeline: cu(this.device, uU),
        draw: UU => uU === this.preparedTarget ? this.draw(UU) : 0
      })
    }
  }
  rebind(UU) {
    this.device = UU, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [uU, FU] of this.systems) {
      const tU = new lA(UU, uU, FU.frameIndex, this.bindings),
        aU = uU.ring.drawCount();
      aU > 0 && tU.upload(0, aU), this.systems.set(uU, tU)
    }
  }
  build() {
    const {
      device: UU
    } = this, uU = UU.createBindGroupLayout({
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
    this.frameLayout = UU.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = UU.createPipelineLayout({
      bindGroupLayouts: [Gu(UU), uU, this.frameLayout]
    }), this.module = UU.createShaderModule({
      label: "particles",
      code: RA
    });
    const FU = UU.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    UU.queue.writeTexture({
      texture: FU
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: uU,
      rampSampler: UU.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: FU.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get kdU() {
    return this.systems.size
  }
  reset() {
    for (const UU of this.systems.keys()) UU.reset()
  }
  describePendingWork() {
    return (0, QA.f)(this.systems.keys(), "Lite")
  }
  lV(UU, uU) {
    const FU = new QA.c(UU, uU, this);
    return this.systems.set(FU, new lA(this.device, FU, this.allocateFrameIndex(), this.bindings)), FU
  }
  fFU(UU, uU) {
    for (const FU of this.systems.keys()) FU.fFU(UU, uU)
  }
  canDraw(UU) {
    const uU = this.systems.get(UU),
      FU = UU.texture ? this.resources.boundTexture(UU.texture) : null;
    if (!uU || !FU || !this.targetPipelines) return !1;
    if (uU.texture = FU, uU.pipelines.length = 0, !au(UU.blendMode)) return this.warnOnce(`blend:${UU.blendMode}`, `particle blend mode ${UU.blendMode} is not drawn (${UU.name})`), !0;
    const tU = (0, OU.h)(UU.blendMode);
    for (const aU of tU) {
      const UU = this.pipelineFor(aU);
      if (!1 === UU) return uU.pipelines.length = 0, !0;
      UU && uU.pipelines.push(UU)
    }
    return uU.pipelines.length === tU.length
  }
  disposeStopped(UU) {
    UU.dispose()
  }
  remove(UU) {
    const uU = this.systems.get(UU);
    uU && (this.systems.delete(UU), uU.destroy(), this.freeFrameIndices.push(uU.frameIndex))
  }
  prepare(UU) {
    const uU = UU.animationRatio || 1;
    zu(this.renderable._worldCenter, UU, hu), this.preparedTarget = this.target, this.draws.length = 0;
    let FU = 0;
    for (const tU of this.systems.values()) {
      const UU = tU.system;
      if (!UU.animateIfActive(uU)) continue;
      if (UU.ring.takeUploads(tU.upload), !UU.hasLiveParticles() || 0 === tU.pipelines.length) continue;
      tU.writeUniforms(this.warnOnce), tU.bind();
      const aU = 64 * tU.frameIndex;
      tU.count = UU.ring.drawCount(), XA(UU, this.frameData, this.frameBits, aU), FU = Math.max(FU, aU + 64), this.draws.push(tU)
    }
    FU > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, FU)
  }
  draw(UU) {
    let uU = 0,
      FU = null;
    for (const tU of this.draws) {
      UU.setBindGroup(1, tU.bindGroup), UU.setBindGroup(2, this.frameBindGroup, [256 * tU.frameIndex]);
      for (const aU of tU.pipelines) aU !== FU && (UU.setPipeline(aU), FU = aU), UU.draw(4, tU.count), uU++
    }
    return uU
  }
  bindTarget(UU) {
    this.target = UU;
    const uU = `${UU._colorFormat}|${UU._depthStencilFormat}|${UU._depthCompare}|${UU._sampleCount}`;
    let FU = this.pipelines.get(uU);
    FU || (FU = new Map, this.pipelines.set(uU, FU)), this.targetPipelines = FU
  }
  pipelineFor(UU) {
    var uU;
    const FU = this.targetPipelines,
      tU = FU.get(UU);
    if (void 0 !== tU) return tU;
    FU.set(UU, null);
    const aU = this.target,
      gU = UU === OU.c,
      pU = null !== (uU = aU._depthCompare) && void 0 !== uU ? uU : Pu,
      {
        device: nU
      } = this;
    return nU.createRenderPipelineAsync({
      label: `particles-${UU}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: qu({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: gU ? 1 : 0
        }
      }, aU, gu((0, OU.f)(UU))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: aU._depthStencilFormat ? {
        format: aU._depthStencilFormat,
        depthCompare: pU,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: aU._sampleCount
      }
    }).then((uU => {
      FU.set(UU, uU)
    }), (uU => {
      FU.set(UU, !1), console.error("Lite particle pipeline failed", uU), Au(nU, "particles", `blend-${UU}`, uU)
    })), null
  }
  allocateFrameIndex() {
    const UU = this.freeFrameIndices.pop();
    if (void 0 !== UU) return UU;
    const uU = this.nextFrameIndex++;
    if (64 * (uU + 1) > this.frameData.length) {
      const UU = new Float32Array(2 * this.frameData.length);
      UU.set(this.frameData), this.frameData = UU, this.frameBits = new Uint32Array(UU.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return uU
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
class TA {
  constructor(UU, uU, FU, tU, aU) {
    this.lite = UU, this.canvas = uU, this.info = FU, this.resources = aU, this.NpU = !1, this.needPOTTextures = !1, this.muU = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = uU.width, this.renderHeight = uU.height, this.caps = {
      maxTextureSize: tU.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: tU.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(UU) {
    this.lite = UU, (0, MU.p)(UU, this.renderWidth, this.renderHeight)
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
  setSize(UU, uU) {
    if (this.renderWidth === UU && this.renderHeight === uU) return !1;
    const FU = this.renderWidth,
      tU = this.renderHeight;
    this.renderWidth = UU, this.renderHeight = uU;
    const aU = this.lite;
    if (null === aU) return !0;
    try {
      (0, MU.p)(aU, UU, uU)
    } catch (gU) {
      if (gU instanceof DOMException && "InvalidStateError" === gU.name) {
        this.renderWidth = FU, this.renderHeight = tU;
        try {
          (0, MU.p)(aU, FU, tU)
        } catch {
          this.canvas.width = FU, this.canvas.height = tU
        }
        return console.warn("WebGPU could not allocate render targets for resize", UU, uU, gU.message), !1
      }
      throw gU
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
  gJ() {
    const UU = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : UU - this.lastFrameTime, this.lastFrameTime = UU
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(UU, uU) {
    const FU = document.createElement("canvas");
    return FU.width = UU, FU.height = uU, FU
  }
  VuU(UU, uU) {
    var FU;
    return null !== (FU = this.resources.VuU.get(UU)) && void 0 !== FU ? FU : new Wu(this.resources, UU, uU)
  }
  atlasArrays(UU) {
    return this.resources.atlasArrays(UU)
  }
}
class HA {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(UU) {
    this.fov = UU.fov, this.nearPlane = UU.near, this.farPlane = UU.far;
    const uU = UU.worldMatrix;
    for (let FU = 0; FU < 16; FU++)
      if (this.worldMatrix[FU] !== uU[FU]) return this.worldMatrix.set(uU), void this.worldMatrixVersion++
  }
}
class mA {
  constructor(UU, uU, FU, tU) {
    this.canvas = uU, this.options = FU, this.jaU = void 0, this.backendName = "WebGPU (Lite)", this.LFU = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new HA, this.lastFrameTime = 0, this.engine = void 0, this.de = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Io = null, this.firstTerrain = null, this.trialFrames = 0, this.install(UU);
    const {
      resources: aU,
      meshes: gU
    } = UU;
    this.resources = aU, this.particles = UU.particles, this.jaU = new TA(UU.engine, uU, tU, UU.device.limits, aU), (0, yU.I)({
      ld: UU => {
        SU(UU) && aU.textureSlot(UU)
      },
      loaded: UU => SU(UU) ? aU.textureLoaded(UU) : null,
      canvasUpdated: (UU, uU, FU) => {
        SU(UU) && aU.canvasUpdated(UU, uU, FU)
      }
    }), this.LFU = gU.LFU, this.modelMeshes = gU.modelMeshes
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
  install(UU) {
    this.engine = UU.engine, this.de = UU.de, this.sceneTask = UU.sceneTask, this.device = UU.device, this.liteTerrain = UU.terrain, this.meshes = UU.meshes, this.sunShadow = UU.sunShadow, this.shaderPackSky = UU.shaderPackSky;
    const uU = new fU(UU.device.lost);
    this.refusals = uU, uU.deviceLost.then((() => {
      var uU;
      uU = UU.device, Nu.add(uU)
    })), UU.de.camera = this.camera
  }
  async rebuild() {
    var UU, uU, FU, tU, aU;
    const gU = await DA();
    this.halted = !0, this.liteTerrain.retire(), null === (UU = this.sunShadow) || void 0 === UU || UU.dispose(), this.jaU.detach();
    try {
      (0, XU.d)(this.engine)
    } catch (AU) {
      console.warn("Lite: disposing the lost device's engine threw", AU)
    }
    const pU = {
        width: this.jaU.renderWidth,
        height: this.jaU.renderHeight
      },
      nU = await Uo(this.canvas, this.options, pU, gU),
      NU = vu(nU),
      dU = uo(NU);
    try {
      this.resources.rebind(nU, NU), this.particles.rebind(NU), this.LFU.dropSteady();
      const UU = {
          resources: this.resources,
          particles: this.particles,
          LFU: this.LFU,
          modelMeshes: this.modelMeshes
        },
        uU = await Fo(nU, NU, this.options, UU),
        FU = dU();
      if (null !== FU) throw new Error(`WebGPU device lost while Lite was rebuilding (${FU.reason}): ${FU.message}`);
      const {
        r: tU,
        g: aU,
        b: gU
      } = this.de.clearColor;
      this.install(uU), this.setClearColour(tU, aU, gU), this.jaU.rebind(nU)
    } catch (AU) {
      throw NU.destroy(), AU
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (uU = this.Io) || void 0 === uU || uU.resize(), null === (FU = this.Io) || void 0 === FU || null === (tU = FU.XW) || void 0 === tU || null === (aU = tU.dJ) || void 0 === aU || aU.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((UU, uU) => {
      this.firstTerrain = {
        drawn: UU,
        failed: uU
      }
    }))
  }
  get castsEntitySunShadows() {
    var UU, uU;
    return null !== (UU = null === (uU = this.sunShadow) || void 0 === uU ? void 0 : uU.tracesEntities) && void 0 !== UU && UU
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(UU) {
    this.Io = UU, this.modelMeshes.attach(UU.model, UU.sceneMirror);
    const uU = UU.de;
    this.setClearColour(uU.clearColor.r, uU.clearColor.g, uU.clearColor.b), uU.draw = () => {
      this.drawFrame(UU, uU)
    }
  }
  get Zo() {
    return !this.refusals.lost && !this.halted
  }
  render(UU) {
    if (this.Zo) {
      try {
        this.jaU.gJ(), UU.de.render()
      } catch (uU) {
        throw this.refusals.frameFailed(uU), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(uU), this.firstTerrain = null), uU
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
    var UU, uU, FU, tU;
    const aU = [...this.particles.describePendingWork(), ...null !== (UU = null === (uU = this.sunShadow) || void 0 === uU ? void 0 : uU.describePendingWork()) && void 0 !== UU ? UU : []],
      gU = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (FU = this.terrain.sceneDepth) && void 0 !== FU && FU.compiling ? 1 : 0) + (null !== (tU = this.terrain.shadowMask) && void 0 !== tU && tU.compiling ? 1 : 0);
    gU > 0 && aU.push(`${gU} Lite pipelines compiling`);
    const pU = this.terrain.buffersAwaitingVerdict;
    pU > 0 && aU.push(`${pU} Lite terrain buffers awaiting their out-of-memory verdict`);
    const nU = this.resources.texturesLoading;
    return nU > 0 && aU.push(`${nU} Lite textures loading`), aU
  }
  prepareTexture(UU) {
    return null !== this.resources.boundTexture(UU) || this.resources.textureFailed(UU)
  }
  drawFrame(UU, uU) {
    var FU, tU, aU, gU, pU, nU, NU;
    const dU = Qd(UU);
    this.camera.copyFromView(dU), this.setClearColour(dU.clearColour[0], dU.clearColour[1], dU.clearColour[2]), null === (FU = this.sunShadow) || void 0 === FU || FU.prepare(UU.XW, dU.eye, null !== (tU = UU.XW.Zx) && void 0 !== tU ? tU : null), this.shaderPackSky.prepare(dU, UU.model.earthSky, UU.model.skyCube, null !== (aU = UU.XW.Zx) && void 0 !== aU ? aU : null), this.terrain.prepare(UU, dU), null === (gU = this.terrain.sceneDepth) || void 0 === gU || gU.setPlanes(dU.near, dU.far), null === (pU = this.terrain.shadowMask) || void 0 === pU || pU.prepare(dU), ed(this.sceneTask), this.meshes.prepare(uU, dU, UU.model.earthSky, null !== (nU = UU.XW.Zx) && void 0 !== nU ? nU : null), this.particles.prepare(dU);
    const AU = performance.now();
    this.resources.flushUploads(), null === (NU = this.sunShadow) || void 0 === NU || NU.traceEntities(this.meshes);
    try {
      (0, MU.m)(this.engine, this.lastFrameTime > 0 ? AU - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = AU, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(AU), this.firstTerrain = null)
  }
  setClearColour(UU, uU, FU) {
    const tU = this.de.clearColor;
    tU.r = UU, tU.g = uU, tU.b = FU, tU.a = 1
  }
}

function wA(UU) {
  const uU = {};
  for (const FU in UU.limits) {
    const tU = UU.limits[FU];
    "number" === typeof tU && (uU[FU] = tU)
  }
  return uU
}
const YA = "WebGPU device lost while Lite was starting";
async function VA(UU, uU) {
  const FU = await DA(),
    tU = FU.info,
    aU = {
      vendor: (null === tU || void 0 === tU ? void 0 : tU.vendor) || "unknown vendor",
      renderer: (null === tU || void 0 === tU ? void 0 : tU.architecture) || "unknown renderer",
      version: (null === tU || void 0 === tU ? void 0 : tU.description) || "unknown version"
    };
  UU.style.background = "black";
  const gU = await Uo(UU, uU, uU.bufferSize, FU),
    pU = vu(gU),
    nU = uo(pU);
  try {
    const FU = new mA(await Fo(gU, pU, uU, null), UU, uU, aU),
      tU = nU();
    if (null !== tU) {
      const {
        reason: UU,
        message: uU
      } = tU;
      throw Object.assign(new Error(`${YA} (${UU}): ${uU}`), {
        fallbackReason: YA
      })
    }
    return FU
  } catch (NU) {
    throw pU.destroy(), null === nU() ? NU : (0, Ld.d)(NU, "device")
  }
}
async function DA() {
  const UU = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!UU) throw (0, Ld.d)(new Error("No WebGPU adapter"), "no_adapter");
  return UU
}
async function Uo(UU, uU, FU, tU) {
  let aU;
  try {
    aU = await (0, MU.d)(UU, {
      msaaSamples: uU.Qm ? 4 : 1,
      requiredLimits: wA(tU),
      alphaMode: "premultiplied"
    })
  } catch (pU) {
    throw (0, Ld.d)(pU, "#47" === (null === (gU = pU) || void 0 === gU ? void 0 : gU.message) ? "no_adapter" : "device")
  }
  var gU;
  return null !== FU && (0, MU.p)(aU, FU.width, FU.height), aU
}

function uo(UU) {
  let uU = null;
  return UU.lost.then((UU => {
    uU = UU, console.error(`WebGPU device lost (${UU.reason}): ${UU.message}`)
  })), () => uU
}
async function Fo(UU, uU, FU, tU) {
  var aU, gU;
  let {
    sceneDepth: pU,
    sunShadow: nU
  } = FU;
  const NU = (0, RU.d)(UU),
    dU = null !== (aU = null === tU || void 0 === tU ? void 0 : tU.resources) && void 0 !== aU ? aU : new Wd(UU, uU),
    AU = new eA(uU),
    oU = new HN(uU, dU, (UU => function(UU, uU) {
      for (const tU of iu(UU)) {
        var FU;
        if (tU._targetSignature === uU) return null !== (FU = tU._sceneBG) && void 0 !== FU ? FU : null
      }
      return null
    }(NU, UU)), null === tU || void 0 === tU ? void 0 : tU.LFU, null === tU || void 0 === tU ? void 0 : tU.modelMeshes),
    WU = null !== (gU = null === tU || void 0 === tU ? void 0 : tU.particles) && void 0 !== gU ? gU : new OA(uU, dU);
  for (const eU of function(UU, uU, FU) {
      return [uU.opaqueRenderable, UU.opaqueRenderable, UU.skyLastRenderable, FU.renderable, uU.transparentRenderable, UU.transparentRenderable, UU.frontRenderable]
    }(oU, AU, WU)) Cu(NU, eU);
  ! function(UU, uU) {
    UU._prePasses.push({
      execute: UU => (uU(UU), 0)
    })
  }(NU, (UU => {
    oU.encodeEarthSkyLut(UU)
  }));
  const KU = function(UU) {
    for (const uU of iu(UU))
      if ("de" === uU.name) return uU;
    throw new Error("Lite: the scene has no render task named scene")
  }(NU);
  pU && AU.installSceneDepth(KU, UU);
  const xU = nU ? new jA(uU, nU.entities) : null;
  AU.sunShadow = xU, xU && null !== nU && void 0 !== nU && nU.entities && (AU.shadowMask = new wd(uU, KU, UU, AU)), oU.sunShadow = xU;
  const LU = new bn(uU, dU);
  return AU.shaderPackSky = LU, oU.shaderPackSky = LU, await (0, RU.h)(NU), {
    engine: UU,
    de: NU,
    sceneTask: KU,
    device: uU,
    terrain: AU,
    meshes: oU,
    sunShadow: xU,
    shaderPackSky: LU,
    resources: dU,
    particles: WU
  }
}
}, 39408: (UU, uU, FU) => {
  FU.d(uU, {
    B: () => dU,
    D: () => nU,
    F: () => NU,
    H: () => pU,
    L: () => CU,
    P: () => eU,
    T: () => bU,
    U: () => qU,
    d: () => aU,
    f: () => tU,
    i: () => LU,
    l: () => KU,
    o: () => vU,
    r: () => AU,
    v: () => oU,
    z: () => gU
  });
  const tU = 3,
    aU = 0,
    gU = 1,
    pU = 2,
    nU = {
      uniform: 3,
      NK: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    NU = 10,
    dU = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    AU = {
      texture: 14,
      sampler: 15
    },
    oU = 256,
    WU = "BloxdPackInputs",
    KU = "bloxdPackInputs",
    xU = [{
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
    LU = 80;

  function eU() {
    const UU = xU.map((UU => {
        let {
          name: uU,
          type: FU
        } = UU;
        return `    ${uU}: ${FU},\n`
      })).join(""),
      uU = `@group(${tU})`,
      FU = AU;
    return `struct ${WU} {\n${UU}}\n${uU} @binding(${aU}) var<uniform> ${KU}: ${WU};\n${uU} @binding(${FU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${uU} @binding(${FU.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function bU() {
    const UU = new Uint8Array(oU * oU * 4);
    for (let uU = 0; uU < UU.length; uU++) {
      let FU = uU ^ uU >>> 16;
      FU = Math.imul(FU, 2146121005), FU ^= FU >>> 15, FU = Math.imul(FU, 2221713035), UU[uU] = (FU ^ FU >>> 16) >>> 24
    }
    return UU
  }

  function qU(UU, uU) {
    const FU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, LU),
      [tU, aU, gU, pU, nU, NU] = xU;
    FU.setFloat32(tU.offset, uU.seconds, !0), FU.setUint32(aU.offset, uU.lit ? 1 : 0, !0);
    for (let dU = 0; dU < 3; dU++) FU.setInt32(gU.offset + 4 * dU, uU.renderOffset[dU], !0), FU.setFloat32(pU.offset + 4 * dU, uU.sunDirection[dU], !0), FU.setFloat32(nU.offset + 4 * dU, uU.eyePosition[dU], !0), FU.setFloat32(NU.offset + 4 * dU, uU.shadowDirection[dU], !0)
  }

  function CU(UU) {
    const uU = new Uint32Array(Math.max(1, UU.length));
    return UU.forEach(((UU, FU) => {
      let {
        id: tU,
        rotation: aU
      } = UU;
      uU[FU] = 65535 & tU | (3 & aU) << 16
    })), uU
  }
  const vU = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);