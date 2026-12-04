export const id = 270;
export const ids = [270];
export const modules = {
  56438: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      g: () => iF,
      i: () => uF,
      l: () => oF
    });
    var KF = IF(40175),
      sF = IF(41742),
      AF = IF(41739);

    function uF(FF, cF, IF, KF) {
      const sF = AF.s;
      cF.fill(0), FF.gravity.toArray(cF, sF.gravity), FF.colorDead.toArray(cF, sF.colorDead), IF[sF.ramp] = FF.useRampGradients ? 1 : 0;
      const uF = FF.getColorGradients(),
        iF = kF(FF, uF, "colour", KF);
      IF[sF.colorCount] = iF;
      for (let AF = 0; AF < iF; AF++) {
        var bF;
        const FF = uF[QF(uF, AF)];
        cF[sF.colorPositions + AF] = FF.gradient, FF.color1.toArray(cF, sF.color1 + 4 * AF), (null !== (bF = FF.color2) && void 0 !== bF ? bF : FF.color1).toArray(cF, sF.color2 + 4 * AF)
      }
      const oF = FF.getVelocityGradients(),
        rF = kF(FF, oF, "TB", KF);
      IF[sF.velocityCount] = rF;
      for (let AF = 0; AF < rF; AF++) SF(cF, sF.TB + 4 * AF, oF[QF(oF, AF)]);
      const GF = FF.useRampGradients ? FF.getColorRemapGradients() : null,
        YF = kF(FF, GF, "colour remap", KF);
      IF[sF.remapCount] = YF;
      for (let AF = 0; AF < YF; AF++) SF(cF, sF.remap + 4 * AF, GF[QF(GF, AF)])
    }

    function iF() {
      return {
        key: [],
        texels: new Uint8Array(4 * AF.j)
      }
    }
    const bF = [];

    function oF(FF, cF) {
      return rF(FF, bF), !JF(bF, cF.key) && (cF.key.length = 0, cF.key.push(...bF), cF.key.length > 0 && function(FF, cF) {
        for (let IF = 0; IF < AF.j; IF++) sF.m.GetCurrentGradient(IF / AF.j, FF, ((FF, cF, IF) => {
          KF.Color3.LerpToRef(FF.color, cF.color, IF, GF)
        })), cF[4 * IF] = 255 * GF.r, cF[4 * IF + 1] = 255 * GF.g, cF[4 * IF + 2] = 255 * GF.b, cF[4 * IF + 3] = 255
      }(FF.getRampGradients(), cF.texels), !0)
    }

    function rF(FF, cF) {
      cF.length = 0;
      const IF = FF.useRampGradients ? FF.getRampGradients() : null;
      if (null !== IF && void 0 !== IF && IF.length) {
        cF.push(IF.length);
        for (const FF of IF) cF.push(FF.gradient, FF.color.r, FF.color.g, FF.color.b)
      }
    }
    const GF = new KF.Color3;

    function kF(FF, cF, IF, KF) {
      return cF ? cF.length > AF.c ? (KF(`particleStops:${IF}`, `GPU particles use the first 2 and last ${AF.c-2} of more than ${AF.c} ${IF} gradient stops (${FF.name})`), AF.c) : cF.length : 0
    }

    function QF(FF, cF) {
      return cF < 2 || FF.length <= AF.c ? cF : FF.length - AF.c + cF
    }
    const YF = new Float32Array(AF.p),
      zF = new Uint32Array(YF.buffer);

    function BF(FF, cF, IF) {
      return uF(FF, YF, zF, IF), cF && JF(zF, cF) ? null : zF.slice()
    }

    function JF(FF, cF) {
      if (FF.length !== cF.length) return !1;
      for (let IF = 0; IF < FF.length; IF++)
        if (FF[IF] !== cF[IF]) return !1;
      return !0
    }

    function SF(FF, cF, IF) {
      var KF;
      FF[cF] = IF.gradient, FF[cF + 1] = IF.factor1, FF[cF + 2] = null !== (KF = IF.factor2) && void 0 !== KF ? KF : IF.factor1
    }
  },
  44522: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = cF * cF * 4,
        sF = FF[0].layers,
        AF = sF * (FF.length - 1) + FF[FF.length - 1].layers,
        uF = new Uint8Array(AF * KF);
      FF.forEach(((cF, IF) => {
        const AF = IF + 1 < FF.length ? Math.min(cF.layers, sF) : cF.layers;
        uF.set(new Uint8Array(cF.pixels.buffer, cF.pixels.byteOffset, AF * KF), IF * sF * KF)
      }));
      const iF = Math.max(1, Math.min(AF, IF || AF));
      if (iF === AF) return [{
        pixels: uF,
        layers: AF
      }];
      const bF = [];
      for (let oF = 0; oF < AF; oF += iF) {
        const FF = Math.min(AF, oF + iF);
        bF.push({
          pixels: uF.slice(oF * KF, FF * KF),
          layers: FF - oF
        })
      }
      return bF
    }
    IF.d(cF, {
      e: () => KF,
      h: () => AF
    });
    const sF = new WeakMap;

    function AF(FF, cF, IF) {
      var KF, AF;
      const uF = null !== (KF = sF.get(FF)) && void 0 !== KF ? KF : new Map;
      sF.set(FF, uF);
      const iF = null !== (AF = uF.get(cF[0])) && void 0 !== AF ? AF : [];
      uF.set(cF[0], iF);
      const bF = iF.find((FF => FF.urls.length === cF.length && FF.urls.every(((FF, IF) => FF === cF[IF]))));
      if (bF) return bF.built;
      const oF = {
        urls: [...cF],
        built: IF()
      };
      return iF.push(oF), oF.built.catch((() => {
        iF.splice(iF.indexOf(oF), 1)
      })), oF.built
    }
  },
  56433: (FF, cF, IF) => {
    function KF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const cF = new Set;
      return (IF, KF) => {
        cF.has(IF) || (cF.add(IF), console.warn(FF + KF))
      }
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  56468: (FF, cF, IF) => {
    IF.d(cF, {
      createLiteRendererAsync: () => gr,
      liteBabylonBackend: () => HF,
      setPipelineFailureHook: () => ic
    });
    var KF = IF(40175),
      sF = IF(40513),
      AF = IF(40889),
      uF = IF(40249),
      iF = IF(40900);
    class bF extends iF.b {
      constructor() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        super(...cF), this.color = new KF.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: cF[0].vN().getUniqueId(),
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
          needAlphaBlendingForMesh: FF => FF.visibility < 1 || FF.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const oF = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      rF = FF => 1 << oF.indexOf(FF),
      GF = rF("VERTEXCOLOR"),
      kF = rF("INSTANCES"),
      QF = rF("THIN_INSTANCES"),
      YF = rF("INSTANCESCOLOR"),
      zF = rF("FOG"),
      BF = rF("LITE_FRONT_LAYER");

    function JF(FF, cF, IF, KF) {
      let sF = 0;
      return FF.isVerticesDataPresent("color") && (sF |= GF), "none" !== cF && (sF |= kF), "thin" === cF && (sF |= QF, FF.isVerticesDataPresent("instanceColor") && (sF |= YF)), KF.fogEnabled && FF.applyFog && 0 !== KF.fogMode && (sF |= zF), IF >= 1 && (sF |= BF), sF
    }

    function SF(FF, cF) {
      FF.updateColor4("color", cF.color, cF.alpha)
    }
    var VF = IF(40827),
      tF = IF(40341);
    var RF = IF(40261),
      pF = IF(40205),
      fF = IF(40816),
      MF = IF(40825),
      eF = IF(40239),
      DF = IF(40243),
      LF = IF(40253);
    const CF = pF.e.GLSL;
    class xF {
      constructor(FF, cF) {
        this.name = FF, this.bB = cF, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.Iw = {
          addOnce: FF => {
            this.disposers.push(FF)
          }
        }, this.uniqueId = cF.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      vN() {
        return this.bB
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
      needAlphaBlendingForMesh(FF) {
        return (0, eF.Z)(this.model, FF.visibility, FF.hasVertexAlpha)
      }
      needAlphaTestingForMesh(FF) {
        return (0, eF.$)(this.model, FF.visibility, FF.hasVertexAlpha)
      }
      dispose() {
        (0, tF.p)(this);
        for (const FF of this.disposers.splice(0)) FF()
      }
      get model() {
        return (0, eF.gb)(this)
      }
    }
    const aF = new WeakSet;

    function qF(FF) {
      return aF.has(FF)
    }

    function PF(FF) {
      aF.add(FF)
    }
    const TF = {
      create: (FF, cF) => ((0, RF.v)(FF, new xF(FF.name, cF)), DF.d.defines()),
      write: () => {},
      addFeature: (FF, cF) => {
        const IF = FF.mirror;
        cF.feature === MF.i && cF.state.dirLightCount > 0 && (FF.disableLighting = !0, (0, eF.fb)(FF)), "BLOXD_LIGHTING" in cF.defines && (0, tF.l)(IF), cF.feature === fF.h && ((0, VF.h)(cF.state, CF), function(FF, cF) {
          const IF = FF.vN().gY();
          setTimeout((() => {
            IF.atlasArrays(cF.sources).then((IF => {
              (0, VF.b)(FF, cF, IF.map((FF => ({
                atlas: FF,
                layers: FF.layers
              }))), IF[0].layerWidth, CF)
            })).catch((FF => {
              console.error("Failed to build the atlas's texture arrays", FF)
            }))
          }))
        }(IF, cF.state))
      },
      texture: (FF, cF, IF) => {
        let {
          data: KF,
          sets: sF
        } = IF;
        var AF;
        (PF(FF), KF) && (FF.uvSet = null !== (AF = null === sF || void 0 === sF ? void 0 : sF.coordinatesIndex) && void 0 !== AF ? AF : 0, (0, RF.ab)(FF.matrix, null !== sF && void 0 !== sF ? sF : {}))
      },
      cube: PF,
      canvas: (FF, cF, IF) => {
        let {
          width: KF,
          height: sF,
          mipmaps: AF,
          samplingMode: uF = LF.j.trilinear,
          hasAlpha: iF = !1,
          wrap: bF = LF.d.clamp
        } = IF;
        const oF = function(FF) {
            return FF.getContext("2d", {
              willReadFrequently: !0
            }), FF
          }(FF.gY().createCanvas(KF, sF)),
          rF = new LF.l("2d", {
            kind: "canvas",
            width: KF,
            height: sF,
            canvas: oF
          }, {
            samplingMode: uF,
            wrapU: bF,
            wrapV: bF,
            noMipmap: !AF,
            invertY: !0
          });
        return rF.hasAlpha = iF, PF(rF), rF
      }
    };
    var dF = IF(40358),
      XF = IF(40097);
    class yF {
      constructor(FF, cF, IF) {
        this.engine = FF, this.clearColor = cF, this.ambientColor = IF, this.onBeforeRenderObservable = new XF.c, this.onBeforeCameraRenderObservable = new XF.c, this.onAfterRenderObservable = new XF.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.uC = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      gY() {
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
      addPendingData(FF) {
        this.pending.push(FF)
      }
      removePendingData(FF) {
        const cF = this.pending.indexOf(FF); - 1 !== cF && this.pending.splice(cF, 1)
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

    function lF() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const HF = {
      MAF: lF,
      ToF: (FF, cF) => {
        const IF = new yF(FF.engine, KF.c.FromArray(cF.clearColor), KF.Color3.FromArray(cF.ambientColor));
        (0, uF.e)(TF, IF), FF.bB = IF,
          function(FF, cF) {
            const IF = Object.assign((0, dF.h)(FF, "camera"), {
              layerMask: 268435455
            });
            FF.model.nodes.setWorldSource(IF.row, FF.model.view.worldMatrix), FF.camera = cF.activeCamera = IF
          }(FF, IF), (0, sF.k)(FF, ((FF, cF, IF) => (0, AF.h)(FF, cF, IF, iF.b)))
      },
      xoF: () => {},
      setBabylonFog: () => {},
      XoF: lF,
      UoF: () => {},
      linesFromArrays: (FF, cF, IF) => (0, AF.h)(FF, cF, IF, bF),
      oB: () => {},
      HoF: lF
    };
    var OF = IF(56535),
      UF = IF(56545),
      hF = IF(56555);
    class mF {
      constructor(FF) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const cF = new Promise((FF => {
          this.refused = FF
        }));
        this.deviceLost = Promise.race([FF, cF]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(FF) {
        (function(FF) {
          const {
            name: cF,
            message: IF
          } = null !== FF && void 0 !== FF ? FF : {};
          return "InvalidStateError" === cF && "string" === typeof IF && IF.startsWith("GPUDevice.")
        })(FF) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: FF.message,
          framesRefused: !0
        }))
      }
    }
    var nF = IF(44522),
      ZF = IF(41758);

    function jF(FF) {
      return Math.max(4, 4 * Math.ceil(FF / 4))
    }

    function NF(FF, cF, IF, KF) {
      const sF = FF.createBuffer({
        label: KF,
        size: jF(cF.byteLength),
        usage: IF,
        mappedAtCreation: !0
      });
      return new Uint8Array(sF.getMappedRange(), 0, cF.byteLength).set(new Uint8Array(cF.buffer, cF.byteOffset, cF.byteLength)), sF.unmap(), sF
    }

    function wF(FF, cF) {
      return Math.floor(Math.log2(Math.max(FF, cF))) + 1
    }

    function EF(FF, cF, IF, KF, sF, AF) {
      const uF = FF.createTexture({
          label: AF,
          size: {
            width: IF,
            height: KF,
            depthOrArrayLayers: sF
          },
          format: "rgba8unorm",
          mipLevelCount: wF(IF, KF),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        iF = (cF, IF, KF, AF) => {
          FF.queue.writeTexture({
            texture: uF,
            mipLevel: IF
          }, cF, {
            bytesPerRow: 4 * KF,
            rowsPerImage: AF
          }, {
            width: KF,
            height: AF,
            depthOrArrayLayers: sF
          })
        };
      iF(cF, 0, IF, KF);
      let bF = 1;
      for (const oF of function*(FF, cF, IF, KF) {
          let sF = FF,
            AF = cF,
            uF = IF;
          for (; AF > 1 || uF > 1;) {
            const FF = Math.max(1, AF >> 1),
              cF = Math.max(1, uF >> 1),
              IF = new Uint8Array(FF * cF * KF * 4),
              iF = 4 * AF;
            let bF = 0;
            for (let oF = 0; oF < KF; oF++) {
              const KF = oF * iF * uF;
              for (let oF = 0; oF < cF; oF++) {
                const cF = KF + Math.min(2 * oF, uF - 1) * iF,
                  rF = KF + Math.min(2 * oF + 1, uF - 1) * iF;
                for (let KF = 0; KF < FF; KF++) {
                  const FF = 4 * Math.min(2 * KF, AF - 1),
                    uF = 4 * Math.min(2 * KF + 1, AF - 1);
                  for (let KF = 0; KF < 4; KF++) IF[bF++] = sF[cF + FF + KF] + sF[cF + uF + KF] + sF[rF + FF + KF] + sF[rF + uF + KF] + 2 >> 2
                }
              }
            }
            yield {
              data: IF,
              width: FF,
              height: cF
            }, sF = IF, AF = FF, uF = cF
          }
        }(cF, IF, KF, sF)) iF(oF.data, bF++, oF.width, oF.height);
      return uF
    }
    const gF = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function WF(FF) {
      if (FF.startsWith("data:")) {
        const cF = FF.search(/[;,]/);
        return `data:${cF>5?FF.slice(5,cF):""} URL of ${FF.length} characters`
      }
      return FF.length > 80 ? `${FF.slice(0,80)}...` : FF
    }
    async function vF(FF) {
      const cF = await fetch(FF);
      if (!cF.ok) throw new Error(`${WF(FF)}: ${cF.status} ${cF.statusText}`);
      return createImageBitmap(await cF.blob(), gF)
    }
    async function Fc(FF) {
      const cF = await vF(FF),
        IF = new OffscreenCanvas(cF.width, cF.height),
        KF = IF.getContext("2d", {
          willReadFrequently: !0
        });
      if (!KF) throw new Error("No 2D context to decode an image");
      KF.drawImage(cF, 0, 0);
      const {
        data: sF
      } = KF.getImageData(0, 0, cF.width, cF.height);
      return cF.close(), {
        pixels: new Uint8Array(sF.buffer, sF.byteOffset, sF.byteLength),
        width: IF.width,
        height: IF.height
      }
    }

    function cc(FF, cF) {
      return (0, nF.h)(FF, cF.urls, (async () => {
        const IF = await Promise.all(cF.urls.map((async (FF, IF) => {
            var KF, sF, AF, uF, iF;
            return null !== (uF = null !== (sF = null === (AF = cF.pixels) || void 0 === AF ? void 0 : AF[IF]) && void 0 !== sF ? sF : null, iF = cF.layerWidth, KF = null !== uF && void 0 !== uF && uF.byteLength && iF && uF.byteLength % (iF * iF * 4) === 0 ? {
              pixels: uF,
              layerWidth: iF,
              layers: uF.byteLength / (iF * iF * 4)
            } : null) && void 0 !== KF ? KF : await async function(FF) {
              const {
                pixels: cF,
                width: IF
              } = await Fc(FF);
              return {
                pixels: cF,
                layerWidth: IF,
                layers: cF.byteLength / (IF * IF * 4)
              }
            }(FF)
          }))),
          KF = IF[0].layerWidth;
        return (0, nF.e)(IF, KF, FF.limits.maxTextureArrayLayers).map(((IF, sF) => {
          let {
            pixels: AF,
            layers: uF
          } = IF;
          return {
            texture: EF(FF, AF, KF, KF, uF, `atlas-${sF}-${WF(cF.urls[0])}`),
            layerWidth: KF,
            layers: uF
          }
        }))
      }))
    }
    const Ic = new Map([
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
      Kc = new Map([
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

    function sc(FF) {
      for (const cF of (0, ZF.j)(FF))
        if (!Kc.has((0, ZF.g)(cF))) return !1;
      return !0
    }

    function Ac(FF) {
      const cF = Kc.get(FF);
      if (!cF) return null;
      const [IF, KF, sF] = cF;
      return {
        srcFactor: Ic.get(IF),
        dstFactor: Ic.get(KF),
        operation: sF
      }
    }
    let uc = null;

    function ic(FF) {
      uc = FF
    }
    const bc = new WeakSet;

    function oc(FF) {
      return bc.has(FF)
    }

    function rc(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var AF;
      oc(FF) || (null === (AF = uc) || void 0 === AF || AF(cF, IF, KF, sF))
    }
    class Gc {
      constructor(FF) {
        this.resources = FF, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let cF = 0; cF < 4; cF++) this.inputs[`world${cF}`] = new Yc(this.matrixKey, 16 * cF, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(FF, cF) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, FF, !0), cF && this.resources.vertexBufferCreated(this.attributesKey, cF, !0)
      }
    }
    class kc extends Gc {
      constructor(FF, cF, IF) {
        super(FF), this.mesh = cF, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const KF = this.inputs;
        let sF = 0;
        for (const {
            size: uF
          }
          of IF) sF += uF;
        for (const {
            name: uF,
            offset: iF,
            size: bF,
            type: oF
          }
          of IF) KF[uF] = new Yc(this.attributesKey, 4 * iF, 4 * sF, bF, !0, oF);
        this.rowStride = sF, FF.IIF.set(cF, this);
        const AF = cF.isVerticesDataPresent;
        cF.isVerticesDataPresent = (FF, IF) => FF in KF || AF.call(cF, FF, IF)
      }
      attach(FF, cF) {
        this.matrices = FF, this.attributes = cF, this.bind(FF, cF), this.mirror(FF, FF.length, FF.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      XIF(FF) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, FF ? 64 * FF : void 0)
      }
      yIF() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(FF, cF) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * FF, 16 * cF)
      }
      attributeRows(FF, cF) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, FF * this.rowStride, cF * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(FF, cF, IF) {
        const KF = this.mesh._thinInstanceDataStorage;
        KF.matrixData = FF, KF.matrixBufferSize = cF, KF.worldMatrices = null, KF.instancesCount = IF
      }
    }
    class Qc extends Gc {
      constructor(FF, cF, IF) {
        var KF, sF, AF, uF;
        super(FF), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (KF = null === IF || void 0 === IF ? void 0 : IF.interleavedKinds) && void 0 !== KF ? KF : null, this.offsets = null !== (sF = null === IF || void 0 === IF ? void 0 : IF.interleavedOffsets) && void 0 !== sF ? sF : [], this.rowStride = null !== (AF = null === IF || void 0 === IF ? void 0 : IF.interleavedRowStride) && void 0 !== AF ? AF : 0, null === (uF = this.layout) || void 0 === uF || uF.forEach(((FF, cF) => {
          this.inputs[FF] = new Yc(this.attributesKey, 4 * this.offsets[cF], 4 * this.rowStride, IF.strides[FF])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), FF.batchUploads.set(cF, this), cF.Iw.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(FF) {
        const cF = this.packedBatch;
        return cF.renderSelf ? 0 === FF ? this.packedSource : cF.instances[FF - 1] : cF.instances[FF]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(FF, cF, IF, KF) {
        const sF = (cF.renderSelf ? 1 : 0) + cF.rows.length;
        if (this.frame = KF, this.count = sF, this.packedSource = FF, this.packedBatch = cF, 0 === sF) return;
        if (FF.getWorldMatrix(), 16 * sF > this.matrices.length) {
          let FF = this.matrices.length / 16;
          for (; FF < sF;) FF *= 2;
          this.matrices = new Float32Array(16 * FF), this.attributes &&= new Float32Array(FF * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let AF = 0;
        cF.renderSelf && this.packRow(AF++, FF, cF.row, IF);
        for (let uF = 0; uF < cF.rows.length; uF++) this.packRow(AF++, cF.instances[uF], cF.rows[uF], IF);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * sF), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, sF * this.rowStride)
      }
      packRow(FF, cF, IF, KF) {
        const sF = this.matrices;
        if (IF < 0) sF.set(cF.getWorldMatrix().m, 16 * FF);
        else
          for (let oF = 0; oF < 16; oF++) sF[16 * FF + oF] = KF[16 * IF + oF];
        const AF = this.attributes;
        if (!AF) return;
        const uF = cF.cW,
          iF = this.layout;
        for (let oF = 0; oF < iF.length; oF++) {
          var bF;
          const cF = null !== (bF = uF[iF[oF]]) && void 0 !== bF ? bF : 0,
            IF = FF * this.rowStride + this.offsets[oF];
          cF.toArray ? cF.toArray(AF, IF) : cF.copyToArray ? cF.copyToArray(AF, IF) : AF[IF] = cF
        }
      }
    }
    class Yc {
      constructor(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = FF, this.byteOffset = cF, this.byteStride = IF, this.size = KF, this.instanced = sF, this.type = AF, this.normalized = uF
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
    const zc = "CANVAS_ALPHA_ONE",
      Bc = `override ${zc}: bool = false;`,
      Jc = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function Sc(FF, cF, IF) {
      var KF;
      let sF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Jc;
      const uF = null !== (KF = cF._colorFormat) && void 0 !== KF ? KF : "bgra8unorm",
        iF = sF ? 15 : 0;
      return IF ? {
        ...FF,
        targets: [{
          format: uF,
          blend: {
            color: IF,
            alpha: AF
          },
          writeMask: iF
        }]
      } : {
        ...FF,
        constants: {
          ...FF.constants,
          [zc]: 1
        },
        targets: [{
          format: uF,
          writeMask: iF
        }]
      }
    }

    function Vc(FF, cF) {
      FF._renderables.push(cF)
    }

    function tc(FF) {
      return FF._device
    }

    function Rc(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = FF._frameGraph) || void 0 === IF ? void 0 : IF._tasks) && void 0 !== cF ? cF : []
    }

    function pc(FF) {
      return FF._currentEncoder
    }

    function fc(FF) {
      return FF.createBindGroupLayout({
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
    const Mc = "greater-equal",
      ec = 2e5,
      Dc = 1e5,
      Lc = new WeakMap;

    function Cc(FF, cF) {
      let IF = Lc.get(FF);
      if (!IF) {
        IF = {
          module: FF.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, Lc.set(FF, IF)
      }
      const KF = `${cF._colorFormat}|${cF._depthStencilFormat}|${cF._sampleCount}`;
      let sF = IF.pipelines.get(KF);
      if (!sF) {
        var AF;
        const {
          module: uF
        } = IF;
        sF = FF.createRenderPipeline({
          label: `placeholder ${KF}`,
          layout: FF.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: uF,
            entryPoint: "v"
          },
          fragment: {
            module: uF,
            entryPoint: "f",
            targets: [{
              format: null !== (AF = cF._colorFormat) && void 0 !== AF ? AF : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: cF._depthStencilFormat ? {
            format: cF._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: cF._sampleCount
          }
        }), IF.pipelines.set(KF, sF)
      }
      return sF
    }

    function xc(FF, cF, IF) {
      const KF = cF.eye,
        sF = cF.viewMatrix;
      FF[0] = KF[0] + sF[2] * IF, FF[1] = KF[1] + sF[6] * IF, FF[2] = KF[2] + sF[10] * IF
    }
    var ac = IF(40936),
      qc = IF(56433),
      Pc = IF(40220),
      Tc = IF(39128),
      dc = IF(41790);
    const Xc = Math.PI,
      yc = Xc / 1.95,
      lc = [5e-4 / 94, 125e-7, 5e-4 / 18],
      Hc = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((FF => {
        let [cF, IF] = FF;
        return .434 * Xc * Math.pow(2 * Xc / cF, 2) * IF
      }));

    function Oc(FF, cF, IF) {
      const {
        up: KF,
        mieDirectionalG: sF
      } = FF, AF = 1 - mc(1 - Math.exp(cF[1] / 45e4), 0, 1), uF = FF.rayleigh - (1 - AF), iF = Math.hypot(cF[0], cF[1], cF[2]), bF = iF > 0 ? 1 / iF : 0, oF = IF.sunDir;
      for (let QF = 0; QF < 3; QF++) oF[QF] = cF[QF] * bF;
      const rF = oF[0] * KF[0] + oF[1] * KF[1] + oF[2] * KF[2],
        GF = 1e3 * Math.max(0, 1 - Math.exp(-(yc - Math.acos(mc(rF, -1, 1))) / 1.5));
      IF.sunE = GF;
      const kF = .2 * FF.turbidity * 1e-17 * FF.mieCoefficient;
      for (let QF = 0; QF < 3; QF++) {
        const FF = lc[QF] * uF,
          cF = Hc[QF] * kF,
          KF = GF / (FF + cF);
        IF.inScatterR[QF] = FF * KF, IF.inScatterM[QF] = cF * KF, IF.extinctionBeta[QF] = 8400 * FF + 1250 * cF
      }
      return IF.sunsetMix = mc(Math.pow(1 - rF, 5), 0, 1), IF.sunDiscE = 19e3 * GF, IF.mieScale = (1 - sF * sF) / (4 * Xc), IF.mieBase = 1 + sF * sF, IF.mieSlope = 2 * sF, IF
    }
    const Uc = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const hc = 1 / function(FF) {
      const {
        A: cF,
        B: IF,
        C: KF,
        D: sF,
        E: AF,
        F: uF
      } = Uc;
      return (FF * (cF * FF + KF * IF) + sF * AF) / (FF * (cF * FF + IF) + sF * uF) - AF / uF
    }(1e3);

    function mc(FF, cF, IF) {
      return Math.min(Math.max(FF, cF), IF)
    }
    const nc = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      Zc = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${nc};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      jc = Zc.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function Nc(FF, cF) {
      return cF ? `${cF}${FF[0].toUpperCase()}${FF.slice(1)}` : FF
    }

    function wc(FF) {
      return Zc.replace(new RegExp(`\\b(${jc.join("|")})\\b`, "g"), (cF => Nc(cF, FF)))
    }

    function Ec(FF, cF, IF) {
      return {
        position: cF,
        exposure: `${FF}.exposure`,
        turbidity: `${FF}.turbidity`,
        rayleigh: `${FF}.rayleigh`,
        zenithOffset: `${FF}.zenithOffset`,
        tint: IF
      }
    }
    const gc = [128, 64],
      Wc = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function vc(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !KF;
      const AF = FF => Nc(FF, KF),
        {
          position: uF,
          exposure: iF,
          turbidity: bF,
          rayleigh: oF,
          zenithOffset: rF,
          tint: GF
        } = cF,
        kF = `let radiance = ${AF("earthSkyRadiance")}(${AF("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${rF}), ${FF}.sun, ${FF}.up, ${bF}, ${oF}, ${FF}.mieStrength, ${FF}.mieFocus));`;
      if (!sF) return `\tlet toSky = ${uF} - ${FF}.viewFrom;\n\t${kF}\n\t${IF} = ${AF("earthSkyColour")}(radiance, ${iF}) * ${GF};\n`;
      const [QF, YF] = gc, {
        texture: zF,
        sampler: BF
      } = !0 === sF ? Wc : sF;
      return `\tlet toSky = ${uF} - ${FF}.viewFrom;\n\tlet cosTheta = dot(toSky, ${FF}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${rF};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${FF}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${zF}, ${BF}, (uv * vec2f(${QF-1}.0, ${YF-1}.0) + 0.5) / vec2f(${QF}.0, ${YF}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${AF("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${kF}\n\t\tlutColour = ${AF("earthSkyColour")}(radiance, ${iF});\n\t}\n\t${IF} = lutColour * ${GF};\n`
    }

    function FI(FF, cF) {
      return `fn ${FF}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${cF}.y;\n\tlet fogEnd = ${cF}.z;\n\tlet fogDensity = ${cF}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${cF}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${cF}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${cF}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var cI = IF(8443);
    const II = new Map([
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

    function KI(FF, cF) {
      const IF = new Map;
      let KF = 0;
      const sF = [],
        AF = [],
        uF = [];
      for (const oF of cF) {
        var iF, bF;
        const cF = null !== (iF = oF.type.trim().split(/\s+/).pop()) && void 0 !== iF ? iF : oF.type,
          rF = II.get(cF);
        if (!rF) throw new Error(`Lite: no uniform layout for ${oF.name}: ${oF.type}`);
        const GF = null !== (bF = oF.arraySize) && void 0 !== bF ? bF : 0,
          kF = GF ? 4 : rF.align;
        KF = Math.ceil(KF / kF) * kF;
        const QF = GF ? 4 * Math.ceil(rF.floats / 4) : rF.floats;
        if (IF.set(oF.name, {
            offset: KF,
            floats: rF.floats,
            arraySize: GF,
            stride: QF
          }), GF && rF.floats <= 2) {
          const cF = `${FF}_${uF.length}_strided`;
          AF.push(`struct ${cF} {\n\t@size(16) el: ${rF.wgsl},\n}`), uF.push(oF.name), sF.push(`\t@align(16) ${oF.name}: array<${cF}, ${GF}>,`)
        } else GF ? sF.push(`\t@align(16) ${oF.name}: array<${rF.wgsl}, ${GF}>,`) : sF.push(`\t${oF.name}: ${rF.wgsl},`);
        KF += GF ? QF * GF : rF.floats
      }
      return {
        slots: IF,
        floats: Math.max(4, 4 * Math.ceil(KF / 4)),
        wgsl: `${AF.join("\n")}\nstruct ${FF} {\n${sF.join("\n")}\n}\n`,
        stridedArrays: uF
      }
    }
    const sI = [{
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
      AI = "BloxdSpSkyUniforms",
      uI = [{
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
      }, ...sI],
      iI = KI(AI, [...uI, {
        name: "sunDir",
        type: "vec3"
      }]),
      bI = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      oI = 0,
      rI = 1,
      GI = 2,
      kI = "bloxdSpSky",
      QI = "bloxdSpScatter",
      YI = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function zI(FF, cF) {
      const IF = `${Tc.l}.lit != 0u`,
        KF = {
          ...cF,
          luminance: `${FF}.exposure`,
          turbidity: `${FF}.turbidity`,
          rayleigh: `${FF}.rayleigh`,
          yCameraOffset: `${FF}.zenithOffset.y`,
          fogColour: `${FF}.fogColour`,
          sunOpacity: `${FF}.sunOpacity`,
          moonOpacity: `${FF}.moonOpacity`,
          starOpacity: `${FF}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${FF}.skyLightColour, ${IF})`,
          ambientLightColour: `select(vec3f(1.0), ${FF}.ambientLightColour, ${IF})`
        };
      return `BloxdSkyIn(${YI.map((FF=>KF[FF])).join(", ")})`
    }

    function BI(FF, cF, IF) {
      const KF = function(FF, cF) {
          return {
            position: `${FF}.position`,
            exposure: `${FF}.luminance`,
            turbidity: `${FF}.turbidity`,
            rayleigh: `${FF}.rayleigh`,
            zenithOffset: `vec3f(${cF}.zenithOffset.x, ${FF}.yCameraOffset, ${cF}.zenithOffset.z)`,
            tint: `${FF}.tint`
          }
        }("bloxdSpIn", FF),
        sF = Ec(FF, KF.position, KF.tint),
        AF = Object.keys(KF).filter((FF => KF[FF] !== sF[FF])).map((FF => `all(vec3f(${KF[FF]}) == vec3f(${sF[FF]}))`)),
        uF = vc(FF, sF, "let bloxdSpPlain", !0 === IF ? "" : cF, IF);
      return `fn ${cI.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${AF.join(" && ")}) {\n${uF.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${vc(FF,KF,"let bloxdSpColour",cF)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const JI = "bloxdSpSkyPixel";

    function SI(FF, cF) {
      return FF ? `\n\t${JI} = ${cF};\n` : ""
    }
    const VI = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${kI}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${kI}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${kI}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${kI}.cubeLevel;\n`;

    function tI(FF, cF) {
      if (!FF) return "";
      const IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!cF) return `fn ${cI.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${cI.f}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${IF}`;
      const KF = Tc.h,
        sF = Tc.z,
        AF = kI;
      return `${iI.wgsl}@group(${KF}) @binding(${sF.lookup}) var ${bI.texture}: texture_2d<f32>;\n@group(${KF}) @binding(${sF.lookupSampler}) var ${bI.sampler}: sampler;\n@group(${KF}) @binding(${sF.uniform}) var<uniform> ${AF}: ${AI};\n@group(${KF}) @binding(${sF.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${KF}) @binding(${sF.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${JI}: vec2f;\n${wc(QI)}${FI("bloxdSpSkyFog",`${AF}.fogInfos`)}\n${BI(kI,QI,bI)}${IF}fn ${cI.f}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${AF}.kind == ${rI}.0) {\n${function(FF){return`\t\tlet bloxdSpFrom = ${kI}.viewFrom - ${kI}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${kI}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${kI}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${zI(kI,{position:`${kI}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:JI,tint:`${kI}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${FF}(bloxdSpIn).colour;\n`}(FF)}\t}\n\tif (${AF}.kind == ${GI}.0) {\n${VI}\t}\n\treturn ${AF}.clear;\n}\n`
    }
    const RI = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function pI(FF, cF) {
      const IF = new Map(cF),
        KF = [],
        sF = [],
        AF = () => 0 === sF.length || sF[sF.length - 1].active;
      let uF = null;
      const iF = () => {
        const FF = [...IF].filter((FF => {
            let [, cF] = FF;
            return !0 !== cF
          })),
          cF = FF.map((FF => {
            let [cF] = FF;
            return cF
          })).join("|");
        uF = FF.length ? new RegExp(`\\b(${cF})\\b`, "g") : null
      };
      iF();
      for (const bF of FF.split("\n")) {
        const FF = RI.exec(bF);
        if (!FF) {
          AF() && KF.push(uF ? fI(bF, uF, IF) : bF);
          continue
        }
        const cF = FF[1],
          oF = FF[2].trim();
        if ("ifdef" === cF || "ifndef" === cF || "if" === cF) {
          const FF = AF(),
            KF = "if" === cF ? MI(oF, IF) : IF.has(oF) === ("ifdef" === cF);
          sF.push({
            active: FF && KF,
            parentActive: FF,
            taken: KF
          })
        } else if ("elif" === cF || "else" === cF) {
          const FF = sF[sF.length - 1];
          if (!FF) throw new Error(`#${cF} without #if`);
          const KF = !FF.taken && ("else" === cF || MI(oF, IF));
          FF.active = FF.parentActive && KF, FF.taken = FF.taken || KF
        } else if ("endif" === cF) {
          if (!sF.pop()) throw new Error("#endif without #if")
        } else if (AF()) {
          const [FF, ...KF] = oF.split(/\s+/);
          "undef" === cF ? IF.delete(FF) : IF.set(FF, !KF.length || KF.join(" ")), iF()
        }
      }
      if (sF.length) throw new Error("Unterminated #if");
      return KF.join("\n")
    }

    function fI(FF, cF, IF) {
      return FF.replace(cF, (FF => {
        const cF = IF.get(FF);
        return "string" === typeof cF ? cF : FF
      }))
    }

    function MI(FF, cF) {
      var IF;
      const KF = null !== (IF = FF.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== IF ? IF : [];
      let sF = 0;
      const AF = () => KF[sF],
        uF = () => KF[sF++],
        iF = FF => {
          const IF = /^\d/.test(FF) ? FF : cF.get(FF);
          return "string" === typeof IF ? parseInt(IF) : Number.NaN
        },
        bF = () => {
          const FF = uF();
          if ("!" === FF) return !bF();
          if ("(" === FF) {
            const FF = rF();
            return uF(), FF
          }
          if ("defined" === FF) {
            const FF = "(" === AF();
            FF && uF();
            const IF = uF();
            return FF && uF(), cF.has(IF)
          }
          const IF = AF();
          if ("==" === IF || "!=" === IF || ">" === IF || "<" === IF || ">=" === IF || "<=" === IF) {
            uF();
            const cF = iF(FF),
              KF = iF(uF());
            if (Number.isNaN(cF) || Number.isNaN(KF)) return !1;
            switch (IF) {
              case "==":
                return cF === KF;
              case "!=":
                return cF !== KF;
              case ">":
                return cF > KF;
              case "<":
                return cF < KF;
              case ">=":
                return cF >= KF;
              default:
                return cF <= KF
            }
          }
          return cF.has(FF)
        },
        oF = () => {
          let FF = bF();
          for (;
            "&&" === AF();) {
            uF();
            const cF = bF();
            FF = FF && cF
          }
          return FF
        },
        rF = () => {
          let FF = oF();
          for (;
            "||" === AF();) {
            uF();
            const cF = oF();
            FF = FF || cF
          }
          return FF
        },
        GF = rF();
      if (sF !== KF.length) throw new Error(`Cannot evaluate #if ${FF}`);
      return GF
    }
    var eI = IF(40324),
      DI = IF(40420),
      LI = IF(40422);
    const CI = 32,
      xI = [10, 3, 10],
      aI = [21, 7, 21],
      qI = aI[0] * aI[1] * aI[2],
      PI = 0,
      TI = 1,
      dI = 2,
      XI = 3,
      yI = 64,
      lI = 512,
      HI = 4 * qI,
      OI = 1536,
      UI = HI + qI * OI,
      hI = 1073741824,
      mI = UI + 1;

    function nI(FF, cF) {
      const IF = FF % cF;
      return IF < 0 ? IF + cF : IF
    }

    function ZI(FF, cF, IF) {
      return KF = nI(FF, aI[0]), sF = nI(cF, aI[1]), AF = nI(IF, aI[2]), KF + aI[0] * (sF + aI[1] * AF);
      var KF, sF, AF
    }

    function jI(FF, cF, IF) {
      return FF + 8 * (cF + 8 * IF)
    }

    function NI(FF, cF, IF) {
      return FF + 4 * (cF + 4 * IF)
    }
    const wI = 65535,
      EI = 0,
      gI = 1,
      WI = 2,
      vI = 3;

    function FK(FF) {
      return Math.ceil(FF * FF / 32)
    }
    const cK = 8192,
      IK = 1 << 18,
      KK = 65536,
      sK = 294912,
      AK = 128,
      uK = 4096,
      iK = 16,
      bK = 16385,
      oK = 81921,
      rK = 147457,
      GK = 4194304;
    const kK = [0, 0, 0],
      QK = [0, 0, 0];

    function YK(FF, cF, IF, KF) {
      ! function(FF, cF, IF) {
        const [KF, sF, AF] = [FF[0], FF[1], FF[2]];
        let uF, iF, bF;
        Math.abs(sF) < .99 ? (uF = AF, iF = 0, bF = -KF) : (uF = -sF, iF = KF, bF = 0);
        const oF = Math.hypot(uF, iF, bF);
        cF[0] = uF / oF, cF[1] = iF / oF, cF[2] = bF / oF, IF[0] = sF * cF[2] - AF * cF[1], IF[1] = AF * cF[0] - KF * cF[2], IF[2] = KF * cF[1] - sF * cF[0]
      }(KF, kK, QK);
      const sF = 1 / 32;
      for (const [AF, uF] of [
          [0, kK],
          [4, QK]
        ]) {
        for (let IF = 0; IF < 3; IF++) FF[cF + AF + IF] = uF[IF] * sF;
        FF[cF + AF + 3] = -(uF[0] * IF[0] + uF[1] * IF[1] + uF[2] * IF[2]) * sF
      }
    }
    class zK {
      constructor() {
        this.words = new Uint32Array(rK), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      TG(FF, cF) {
        this.parts = 0, this.refs = 0, this.view = FF, this.viewAt = cF;
        const IF = FF[cF + 1] * FF[cF + 6] - FF[cF + 2] * FF[cF + 5],
          KF = FF[cF + 2] * FF[cF + 4] - FF[cF] * FF[cF + 6],
          sF = FF[cF] * FF[cF + 5] - FF[cF + 1] * FF[cF + 4],
          AF = Math.hypot(IF, KF, sF) || 1;
        this.light[0] = IF / AF, this.light[1] = KF / AF, this.light[2] = sF / AF
      }
      add(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= uK || ! function(FF, cF, IF) {
            const KF = FF[cF],
              sF = FF[cF + 1],
              AF = FF[cF + 2],
              uF = FF[cF + 3],
              iF = FF[cF + 4],
              bF = FF[cF + 5],
              oF = FF[cF + 6],
              rF = FF[cF + 7],
              GF = FF[cF + 8],
              kF = FF[cF + 9],
              QF = FF[cF + 10],
              YF = FF[cF + 11],
              zF = FF[cF + 12],
              BF = FF[cF + 13],
              JF = FF[cF + 14],
              SF = FF[cF + 15],
              VF = KF * bF - sF * iF,
              tF = KF * oF - AF * iF,
              RF = KF * rF - uF * iF,
              pF = sF * oF - AF * bF,
              fF = sF * rF - uF * bF,
              MF = AF * rF - uF * oF,
              eF = GF * BF - kF * zF,
              DF = GF * JF - QF * zF,
              LF = GF * SF - YF * zF,
              CF = kF * JF - QF * BF,
              xF = kF * SF - YF * BF,
              aF = QF * SF - YF * JF,
              qF = VF * aF - tF * xF + RF * CF + pF * LF - fF * DF + MF * eF;
            if (!(Math.abs(qF) > 1e-12)) return !1;
            const PF = 1 / qF;
            return IF[0] = (bF * aF - oF * xF + rF * CF) * PF, IF[1] = (AF * xF - sF * aF - uF * CF) * PF, IF[2] = (BF * MF - JF * fF + SF * pF) * PF, IF[3] = (QF * fF - kF * MF - YF * pF) * PF, IF[4] = (oF * LF - iF * aF - rF * DF) * PF, IF[5] = (KF * aF - AF * LF + uF * DF) * PF, IF[6] = (JF * RF - zF * MF - SF * tF) * PF, IF[7] = (GF * MF - QF * RF + YF * tF) * PF, IF[8] = (iF * xF - bF * LF + rF * eF) * PF, IF[9] = (sF * LF - KF * xF - uF * eF) * PF, IF[10] = (zF * fF - BF * RF + SF * VF) * PF, IF[11] = (kF * RF - GF * fF - YF * VF) * PF, IF[12] = (bF * DF - iF * CF - oF * eF) * PF, IF[13] = (KF * CF - sF * DF + AF * eF) * PF, IF[14] = (BF * tF - zF * pF - JF * VF) * PF, IF[15] = (GF * pF - kF * tF + QF * VF) * PF, !0
          }(cF, IF, this.inverse)) return;
        const {
          view: KF,
          viewAt: sF
        } = this, AF = IF;
        let uF = 1 / 0,
          iF = 1 / 0,
          bF = -1 / 0,
          oF = -1 / 0,
          rF = -1 / 0;
        const [GF, kF, QF] = this.light;
        for (let RF = 0; RF < 8; RF++) {
          const IF = 1 & RF ? FF.hi[0] : FF.lo[0],
            YF = 2 & RF ? FF.hi[1] : FF.lo[1],
            zF = 4 & RF ? FF.hi[2] : FF.lo[2],
            BF = IF * cF[AF] + YF * cF[AF + 4] + zF * cF[AF + 8] + cF[AF + 12],
            JF = IF * cF[AF + 1] + YF * cF[AF + 5] + zF * cF[AF + 9] + cF[AF + 13],
            SF = IF * cF[AF + 2] + YF * cF[AF + 6] + zF * cF[AF + 10] + cF[AF + 14],
            VF = KF[sF] * BF + KF[sF + 1] * JF + KF[sF + 2] * SF + KF[sF + 3],
            tF = KF[sF + 4] * BF + KF[sF + 5] * JF + KF[sF + 6] * SF + KF[sF + 7];
          uF = Math.min(uF, VF), iF = Math.min(iF, tF), bF = Math.max(bF, VF), oF = Math.max(oF, tF), rF = Math.max(rF, GF * BF + kF * JF + QF * SF)
        }
        if (bF < -1 || oF < -1 || uF >= 1 || iF >= 1) return;
        const YF = this.parts++,
          zF = this.rects;
        zF[4 * YF] = BK(uF), zF[4 * YF + 1] = BK(iF), zF[4 * YF + 2] = BK(bF), zF[4 * YF + 3] = BK(oF);
        const BF = this.inverse,
          {
            cell: JF,
            dims: SF,
            lo: VF
          } = FF,
          tF = oK + YF * iK;
        for (let RF = 0; RF < 3; RF++) this.floats[tF + 4 * RF] = BF[RF] / JF, this.floats[tF + 4 * RF + 1] = BF[4 + RF] / JF, this.floats[tF + 4 * RF + 2] = BF[8 + RF] / JF, this.floats[tF + 4 * RF + 3] = (BF[12 + RF] - VF[RF]) / JF;
        this.words[tF + 12] = FF.at, this.floats[tF + 13] = rF + .001 * (1 + Math.abs(rF)), this.words[tF + 14] = SF[0] | SF[1] << 8 | SF[2] << 16
      }
      finish() {
        const FF = AK,
          {
            counts: cF,
            rects: IF,
            words: KF
          } = this;
        cF.fill(0);
        let sF = 0,
          AF = 0;
        for (; AF < this.parts; AF++) {
          const KF = 4 * AF,
            uF = (IF[KF + 2] - IF[KF] + 1) * (IF[KF + 3] - IF[KF + 1] + 1);
          if (sF + uF > 65536) break;
          sF += uF;
          for (let sF = IF[KF + 1]; sF <= IF[KF + 3]; sF++)
            for (let AF = IF[KF]; AF <= IF[KF + 2]; AF++) cF[sF * FF + AF]++
        }
        let uF = 0;
        for (let bF = 0; bF < 16384; bF++) KF[bF] = uF, uF += cF[bF], cF[bF] = KF[bF];
        KF[16384] = uF;
        for (let bF = 0; bF < AF; bF++) {
          const sF = 4 * bF;
          for (let AF = IF[sF + 1]; AF <= IF[sF + 3]; AF++)
            for (let uF = IF[sF]; uF <= IF[sF + 2]; uF++) KF[bK + cF[AF * FF + uF]++] = bF
        }
        const iF = this.floats;
        for (let bF = 0; bF < 16384; bF++) {
          const FF = bK + KF[bF],
            cF = FF + Math.min(KF[bF + 1] - KF[bF], 64);
          for (let IF = FF + 1; IF < cF; IF++) {
            const cF = KF[IF],
              sF = iF[81934 + cF * iK];
            let AF = IF - 1;
            for (; AF >= FF && iF[81934 + KF[AF] * iK] < sF; AF--) KF[AF + 1] = KF[AF];
            KF[AF + 1] = cF
          }
        }
        this.refs = sF
      }
    }

    function BK(FF) {
      return Math.min(127, Math.max(0, Math.floor((.5 * FF + .5) * AK)))
    }

    function JK(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < 4; AF++)
        for (let uF = 0; uF < 4; uF++) sF[4 * AF + uF] = FF[cF + 4 * AF] * IF[KF + uF] + FF[cF + 4 * AF + 1] * IF[KF + 4 + uF] + FF[cF + 4 * AF + 2] * IF[KF + 8 + uF] + FF[cF + 4 * AF + 3] * IF[KF + 12 + uF]
    }

    function SK(FF, cF, IF, KF, sF) {
      const AF = FF[0] - cF,
        uF = FF[1] - IF,
        iF = FF[2] - KF,
        bF = FF[3] - cF,
        oF = FF[4] - IF,
        rF = FF[5] - KF,
        GF = FF[6] - cF,
        kF = FF[7] - IF,
        QF = FF[8] - KF;
      if (Math.min(AF, bF, GF) > sF || Math.max(AF, bF, GF) < -sF) return !1;
      if (Math.min(uF, oF, kF) > sF || Math.max(uF, oF, kF) < -sF) return !1;
      if (Math.min(iF, rF, QF) > sF || Math.max(iF, rF, QF) < -sF) return !1;
      const YF = bF - AF,
        zF = oF - uF,
        BF = rF - iF,
        JF = GF - bF,
        SF = kF - oF,
        VF = QF - rF,
        tF = zF * VF - BF * SF,
        RF = BF * JF - YF * VF,
        pF = YF * SF - zF * JF;
      if (Math.abs(tF * AF + RF * uF + pF * iF) > sF * (Math.abs(tF) + Math.abs(RF) + Math.abs(pF))) return !1;
      const fF = [YF, zF, BF, JF, SF, VF, AF - GF, uF - kF, iF - QF];
      for (let MF = 0; MF < 3; MF++) {
        const FF = fF[3 * MF],
          cF = fF[3 * MF + 1],
          IF = fF[3 * MF + 2];
        for (let KF = 0; KF < 3; KF++) {
          const YF = 0 === KF ? 0 : 1 === KF ? IF : -cF,
            zF = 0 === KF ? -IF : 1 === KF ? 0 : FF,
            BF = 0 === KF ? cF : 1 === KF ? -FF : 0,
            JF = YF * AF + zF * uF + BF * iF,
            SF = YF * bF + zF * oF + BF * rF,
            VF = YF * GF + zF * kF + BF * QF,
            tF = sF * (Math.abs(YF) + Math.abs(zF) + Math.abs(BF));
          if (Math.min(JF, SF, VF) > tF || Math.max(JF, SF, VF) < -tF) return !1
        }
      }
      return !0
    }
    const VK = new Float32Array(1);
    new Uint32Array(VK.buffer);
    var tK = IF(41806);

    function RK(FF) {
      const [cF, IF, KF] = tK.n;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${FF.group}) @binding(${FF.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${cF-1}, ${IF-1}, ${KF-1});\n}\n`
    }

    function pK(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [sF, AF, uF] = aI, [iF, bF, oF] = xI, rF = Math.log2(CI), GF = KF ? "var<private> bloxdSpCrossed: bool;\n" : "", kF = KF ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${FF.group}) @binding(${FF.YQ}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${FF.group}) @binding(${FF.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${IF?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${GF}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${gI}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${WI}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${IF?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${vI}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${sF}, ${AF}, ${uF});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${sF} * (s.y + ${AF} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${iF}, ${bF}, ${oF}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${rF}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${XI}u) {\n\t\treturn named && state == ${dI}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${HI}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${UI}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${cF?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${cF?`\t\tif (exits && step > 0 && step % ${eK} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${rF}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${PI}u || kind == ${TI}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${dI}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${HI}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${kF}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const fK = {
      group: 0,
      uniform: 0,
      YQ: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function MK() {
      const FF = fK;
      return `${RK(FF)}${pK(FF,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${tK.d}>,\n}\n@group(${FF.group}) @binding(${FF.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${FF.group}) @binding(${FF.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${tK.j})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${tK.d}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${tK.e}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const eK = 2;
    const DK = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function LK(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const KF = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${cF.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        sF = "trace" === IF || "lit" === IF,
        AF = "maskEdge" === IF ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        uF = sF ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${cF.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${cF.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===IF?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${AF};\n`,
        iF = FF.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${sF?function(){const[FF,cF,IF]=tK.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${FF}.0, ${cF}.0, ${IF}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${uF}}\n` : "",
        bF = FF.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${cF.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${cF.renderOffset});\n}\n${function(FF){const[cF,IF,KF]=tK.n;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${cF}.0, ${IF}.0, ${KF}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${FF.eyePosition} - vec3f(bloxdSpLo - ${FF.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${FF.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(cF)}` : "";
      return `${KF}${iF}${bF}`
    }
    const CK = "bloxdSpOwnTexture";

    function xK(FF) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${FF.texture}) - 1u)))`
    }
    const aK = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((FF => {
        const cF = (FF, cF) => 0 === FF ? `-bloxdSpStep.${cF}` : 1 === FF ? "0.0" : `bloxdSpStep.${cF}`;
        return `vec2f(${cF(FF%3,"x")}, ${cF(Math.floor(FF/3),"y")})`
      })),
      qK = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const PK = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${ac.g.map((FF=>{let[cF,IF]=FF;return`\tbloxdSpOut.${cF} = (bloxdSpWord & ${IF}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function TK(FF) {
      return `bloxdSpFlags(${FF})`
    }
    const dK = `${Tc.l}.eyePosition`;

    function XK(FF, cF, IF, KF, sF) {
      const AF = FF.indexOf(cF);
      if (AF < 0 || FF.indexOf(cF, AF + 1) >= 0) throw new Error(`Lite's ${sF} program changed at the shader pack ${KF} hook: ${AF<0?"no":"more than one"} anchor (lite/${sF}ShaderPack.ts)`);
      return FF.slice(0, AF) + IF + FF.slice(AF + cF.length)
    }

    function yK(FF) {
      return FF.sunShadow || FF.airShadow
    }

    function lK(FF, cF) {
      return cF && yK(FF)
    }
    const HK = {
      group: Tc.h,
      ...Tc.C
    };

    function OK(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!yK(FF)) return "";
      if (cF) {
        const cF = HK,
          sF = "trace" === IF || "lit" === IF;
        let AF = "";
        FF.sunShadow && (AF = sF ? `${pK(cF,!0,"lit"===IF)}${KF=cF,`@group(${KF.group}) @binding(${KF.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${KF.group}) @binding(${KF.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(FF, cF, IF) {
          const KF = `@group(${FF}) @binding(${cF}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return IF ? `${KF}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${DK}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((FF=>`\t{\n\t\tlet o = vec2i(${FF});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : KF
        }(cF.group, Tc.D, "maskEdge" === IF));
        const uF = {
          shadowDirection: `${Tc.l}.shadowDirection`,
          renderOffset: `${Tc.l}.renderOffset`,
          eyePosition: `${Tc.l}.eyePosition`
        };
        return `${RK(cF)}${AF}${function(FF){const[cF,IF,KF]=tK.n;return`@group(${FF.group}) @binding(${FF.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${FF.group}) @binding(${FF.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${cF}.0, ${IF}.0, ${KF}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(cF)}${LK(FF,uF,IF)}`
      }
      var KF;
      return `${FF.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${FF.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function UK(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!cF) return "";
      const AF = (uF = "fragmentInputs.vPositionW", iF = FF.sunShadow ? {
        normal: IF,
        flags: KF
      } : null, `\n\tbloxdSpShadowPosition = ${uF};\n${iF?`\tbloxdSpShadowNormal = normalize(${iF.normal});\n\tbloxdSpShadowEmissive = (${iF.flags} & ${ac.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${iF.flags} & ${ac.j}u) != 0u;\n`:""}`);
      var uF, iF;
      return FF.sunShadow && ("mask" === sF || "maskEdge" === sF) ? `${AF}${bF="fragmentInputs.position",oF="maskEdge"===sF,`\n\tbloxdSpShadowPixel = vec2i(${bF}.xy);\n${oF?`\tbloxdSpShadowZ = ${bF}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${bF}.z), dpdy(${bF}.z));\n`:""}`}` : AF;
      var bF, oF
    }
    const hK = "bloxdSpTextureRotation",
      mK = "bloxdSpTextureLayers",
      nK = "bloxdSpOwnLayer",
      ZK = `@group(${Tc.h}) @binding(${Tc.F}) var<storage, read> ${mK}: array<u32>;\n`;

    function jK(FF) {
      const cF = "vertexOutputs.vPackTexture";
      return `\t${cF} = ${mK}[min(u32(${FF}), arrayLength(&${mK}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${cF} |= select(0u, 0x80000000u, (${cF} & 0xffffu) == u32(${FF}) + 1u);\n`:""}`
    }

    function NK(FF) {
      return void 0 !== FF.uv
    }

    function wK(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const IF = function(FF) {
        if (!FF) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (NK(FF)) return function(FF) {
          const {
            texture: cF,
            cells: IF,
            layers: KF
          } = FF, sF = `textureDimensions(${cF}, bloxdSpLevel)`, AF = IF ? `max(vec2u(vec2f(${sF}) / ${IF}), vec2u(1u))` : sF, uF = IF ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${AF};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${IF}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${IF}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${cF}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${sF} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${AF};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${cF}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let iF;
          if (IF)
            if (1 === KF.length) iF = `\treturn bloxdSpOwnTexel(${KF[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const FF = KF.length - 1;
              iF = `\tvar bloxdSpColour = bloxdSpOwnTexel(${KF[FF]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let cF = FF - 1; cF >= 0; cF--) iF += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${KF[cF]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              iF += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else iF = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${FF.id?`var<private> ${CK}: u32;\n`:""}${uF}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${xK(FF)};\n\treturn ${AF};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${FF.id?CK:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${xK(FF)};\n${iF}}\n`
        }(FF);
        const cF = FF,
          IF = FF => {
            const IF = FF > 0 ? `bloxdSpLayer - ${cF.layers*FF}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${FF}, ${cF.sampler}, bloxdSpTurned, ${IF}, round(bloxdSpMipLevel));`
          };
        let KF = "";
        for (let AF = 0; AF < cF.count - 1; AF++) KF += `\tif (bloxdSpLayer < ${cF.layers*(AF+1)}u) {\n\t\t${IF(AF)}\n\t}\n`;
        const sF = cF.ownLayer ? `var<private> ${CK}: u32;\nvar<private> ${nK}: f32;\n` : "";
        return `var<private> ${hK}: u32;\n${sF}${ZK}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${hK} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${hK} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${hK} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${EK(cF)}${KF}\t${IF(cF.count-1)}\n}\n`
      }(FF);
      return cF.includes("bloxdTexelNeighbourhood") ? `${IF}${FF&&!NK(FF)?function(FF,cF,IF){const KF=aK.map(((FF,cF)=>`\tlet bloxdSpTurned${cF} = bloxdSpTurn(bloxdSpUv + ${FF});\n`)),sF=(cF,IF)=>{const KF=cF>0?`bloxdSpLayer - ${FF.layers*cF}u`:"bloxdSpLayer",sF=aK.map(((sF,AF)=>`${IF}\ttextureSampleLevel(textureAtlas${cF}, ${FF.sampler}, bloxdSpTurned${AF}, ${KF}, bloxdSpLevel),\n`));return`${IF}return array<vec4f, 9>(\n${sF.join("")}${IF});\n`};let AF="";for(let uF=0;uF<FF.count-1;uF++)AF+=`\
      tif(bloxdSpLayer < $ {
          FF.layers * (uF + 1)
        }
        u) {
        \
        n$ {
          sF(uF, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          IF
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        qK
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        KF.join("")
      }
      $ {
        cF
      }
      $ {
        AF
      }
      $ {
        sF(FF.count - 1, "\t")
      }
    }\
    n`}(FF,EK(FF),hK):function(){const FF=aK.map((FF=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      FF
    }, bloxdSpMipLevel), \n`));return`
    $ {
      qK
    }\
    treturn array < vec4f, 9 > (\n$ {
        FF.join("")
      }\
      t);\
    n
  }\
  n`}()}`: IF
}

function EK(FF) {
  if (!FF.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const cF = FF.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return FF.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${nK}));\n\tif (bloxdSpTextureId != ${CK}) {${cF.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${cF}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function gK(FF, cF, IF) {
  return !!FF.surface && "bloxdDefaultSurface" !== FF.surface && function(FF, cF) {
    return "liquid" === cF || !FF
  }(cF, IF)
}

function WK(FF, cF) {
  return FF.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${cF.vertexLocalPosition}, ${TK(cF.vertexFlags)});\n\t\tlet bloxdSpVertex = ${FF.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function vK(FF, cF, IF, KF, sF) {
  if (!FF.surface) return "";
  const AF = (FF, cF) => `\n\tlet bloxdSpTexelUV = ${FF};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${cF}) - 1u));`;
  let uF = "",
    iF = "0u, 0u, vec2f(0.0), 0.0";
  const bF = KF && NK(KF) ? KF : null,
    oF = KF && !NK(KF) ? KF : null;
  if (bF) {
    uF = `${bF.id?`\n\tlet bloxdSpTexture = ${bF.id};\n\t${CK} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${bF.uv};${AF(function(FF,cF){var IF;return`${null!==(IF=FF.levelUv)&&void 0!==IF?IF:FF.cells?`${cF} / ${FF.cells}`:cF} * vec2f(textureDimensions(${FF.texture}))`}(bF,"bloxdSpUv"),bF.texture)}`, iF = (bF.id ? `${CK}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (oF) {
    uF = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${oF.ownLayer?`\n\t${hK} = (bloxdSpTexture >> 16u) & 3u;\n\t${CK} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${nK} = ${oF.ownLayer};`:`\n\t${hK} = bloxdSpTexture >> 16u;`}${AF(`fragmentInputs.vMainUV1 * ${(0,eI.sb)(oF.width)}`,"textureAtlas0")}`, iF = `bloxdSpTexture & 0xffffu, ${hK}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const rF = sF.overlayColour,
    GF = rF ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    kF = "bloxdDefaultSurface" !== FF.surface || rF ? `\n\tbaseColor = vec4f(${GF}, baseColor.a);` : "",
    QF = gK(FF, cF, IF) ? `\n\t${sF.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${uF}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${sF.alpha}, ${sF.enchantTier}, ${sF.enchantColour}, ${sF.enchantSpeed}, ${null!==rF&&void 0!==rF?rF:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${sF.normal}, ${sF.localPosition}, ${TK(sF.flags)}, ${iF});\n\tlet bloxdSpSurface = ${FF.surface}(bloxdSpSurfaceIn);${kF}${QF}\n`
}
const Fs = "bloxdSpLightIn";

function cs(FF, cF, IF, KF) {
  if (!FF.light) return "";
  const {
    lambert: sF,
    diffuse: AF,
    emissive: uF,
    ambient: iF,
    fogColour: bF,
    fogAlpha: oF,
    normal: rF,
    glow: GF
  } = KF, kF = [`${eI.i}.rgb`, `${eI.i}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", eI.g], QF = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function YF(FF, cF) {
    return null === GF ? FF : `mix(${FF}, ${cF}, ${GF})`
  }
  const zF = (cF ? kF.map(((FF, cF) => YF(FF, QF[cF]))) : QF).join(", "),
    BF = IF ? YF(sF, "0.0") : "0.0";
  return `\tvar ${Fs} = BloxdLightIn(vec3f(0.0), ${BF}, ${AF}, ${YF(uF,"vec3f(1.0)")}, ${iF}, ${zF}, ${bF}, ${oF}, fragmentInputs.vPositionW, ${rF}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${Fs}.litColour = bloxdLitColour(bloxdSpSurface, ${Fs});\n`
}

function Is(FF) {
  return FF.light ? `\n\t{\n\t\tlet bloxdSpLight = ${FF.light}(bloxdSpSurface, ${Fs});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Ks = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  ss = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  As = "\treturn color;\n}",
  us = {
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
const is = Object.freeze({});

function bs(FF) {
  var cF;
  return !(null === (cF = (0, dc.e)(FF)) || void 0 === cF || !cF.sceneDepth)
}

function os(FF) {
  const cF = (0, dc.e)(FF);
  return !!cF && gK(cF.hooks, cF.strict, cF.program)
}

function rs(FF) {
  return FF.animated && Gs(FF).texel
}

function Gs(FF) {
  return (0, dc.d)(FF.packVariant, FF.liquid ? "liquid" : "terrain")
}

function ks(FF, cF, IF, KF) {
  return XK(FF, cF, IF, KF, "terrain")
}

function Qs(FF, cF, IF) {
  let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const AF = Gs(FF),
    {
      hooks: uF
    } = AF,
    iF = lK(AF, KF),
    bF = "edge" === sF ? "maskEdge" : "plain" === sF ? "mask" : "trace",
    oF = WK(uF, us);
  oF && (cF = ks(cF, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${oF}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const rF = "atlas" === FF.texture ? {
      count: FF.atlasCount,
      layers: FF.atlasLayers,
      width: FF.TcF,
      sampler: "atlasSampler",
      frame: FF.animated ? IF : null,
      ownLayer: rs(FF) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    GF = `${SI(AF.sky,"fragmentInputs.position.xy")}${AF.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${UK(AF,iF,us.normal,us.flags,bF)}${vK(uF,AF.strict,AF.program,rF,us)}`;
  GF && (cF = ks(cF, Ks, `${Ks.slice(0,-1)}${GF}`, "surface"));
  const kF = Is(uF);
  kF && (cF = ks(cF, ss, `${cs(uF,FF.lighting,FF.dirLightCount>0,us)}${ss}`, "light input"), cF = ks(cF, As, `${kF.slice(1)}${As}`, "light"));
  const QF = `${AF.sceneDepth?`@group(${Tc.h}) @binding(${Tc.v}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${dK};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${OK(AF,iF,bF)}${tI(AF.sky,!0,AF.stars)}${wK(rF,AF.code)}`;
  return `${(0,Tc.K)()}${QF}${PK}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${AF.code}${cF}`
}
const Ys = pF.e.WGSL;

function zs(FF) {
  return void 0 !== FF.packVariant
}
const Bs = {
    hoF: 0,
    moF: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  Ss = Bs.aoLevels + 4,
  Vs = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  ts = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Rs = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  ps = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  fs = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Ms = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  es = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Ds = 0,
  Ls = 3,
  Cs = 4,
  xs = 5,
  as = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${DI.d}, ${DI.d}, corner == 0u || corner == 3u);\n\tlet dv = select(-${DI.d}, ${DI.d}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  qs = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((FF=>LI.d>>FF&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Ps = {
  mG: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: FF => `animDataPerTex[${FF}]`
};

function Ts(FF, cF) {
  let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
  return `\n\tlet atlasIdxIn = ${FF};\n\tlet animTick = ${IF.mG};\n\tlet animTickStride = ${IF.stride};\n\tlet numAnimTextures = ${IF.count};\n\t${(0,fF.f)(pF.e.WGSL,IF.perTexture)}\n\t${cF}animLayer;\n`
}

function ds(FF) {
  const cF = (cF, IF) => {
    const KF = cF > 0 ? `fragmentInputs.texAtlasIndex - ${FF.atlasLayers.toFixed(1)} * ${cF.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${IF?"textureSampleLevel":"textureSample"}(textureAtlas${cF}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${KF}))${IF?", atlasLod":""})`
  };
  if (1 === FF.atlasCount) return `baseColor = ${cF(0,!1)};`;
  let IF = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,eI.sb)(FF.TcF)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let KF = 0; KF < FF.atlasCount; KF++) {
    const sF = FF.atlasLayers * (KF + 1) - .5;
    IF += `${KF>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,eI.sb)(sF)}) {\n\t\tbaseColor = ${cF(KF,!0)};\n\t}`
  }
  return IF
}

function Xs(FF) {
  return `terrain-${FF.texture}${"atlas"===FF.texture?FF.atlasCount:""}${FF.animated?"-anim":""}${FF.alphaTest?"-test":""}${FF.lighting?"-lit":""}-dir${FF.dirLightCount}${FF.packed?"-packed":""}${zs(FF)?`-sp${FF.packVariant}`:""}${FF.liquid?"-liquid":""}${FF.resting?"-rest":""}`
}

function ys(FF) {
  let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const KF = function(FF) {
    let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const IF = "none" !== FF.texture,
      KF = "atlas" === FF.texture,
      sF = FF.dirLightCount > 0,
      AF = zs(FF);
    if (FF.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${FF.dirLightCount}`);
    let uF = 1,
      iF = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (KF) {
      FF.animated && (iF += `@group(2) @binding(${uF++}) var<storage, read> animDataPerTex: array<f32>;\n`), iF += `@group(2) @binding(${uF++}) var atlasSampler: sampler;\n`;
      for (let cF = 0; cF < FF.atlasCount; cF++) iF += `@group(2) @binding(${uF++}) var textureAtlas${cF}: texture_2d_array<f32>;\n`
    } else "single" === FF.texture && (iF += `@group(2) @binding(${uF++}) var diffuseSamplerSampler: sampler;\n`, iF += `@group(2) @binding(${uF++}) var diffuseSampler: texture_2d<f32>;\n`);
    const bF = function(FF) {
        const cF = es,
          IF = "none" !== FF.texture,
          KF = "atlas" === FF.texture,
          sF = zs(FF),
          AF = FF.dirLightCount > 0;
        return FF.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${IF?"uv: vec2f,":""}\n\t${KF?"texAtlasIndices: f32,":""}\n\t${FF.lighting?"aPackedLightLevels: f32,":""}\n\t${sF?"blockFlagWords: vec2u,":""}\n}\n${as}\n${qs}\n${"single"===FF.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${IF?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===FF.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${KF?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${FF.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${sF?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${AF?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${cF.position}) position: vec3f,\n\t@location(${cF.normal}) normal: vec4f,\n\t@location(${cF.color}) color: vec4f,\n\t${IF?`@location(${cF.uv}) uv: vec2f,`:""}\n\t${FF.lighting?`@location(${cF.packedLight}) aPackedLightLevels: f32,`:""}\n\t${sF?`@location(${cF.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: AF ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(FF),
      oF = `\n${ps}\n${ts}\n${Rs}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${iF}\n${Bc}\n${bF.declarations}\nstruct Varyings {\n\t${"none"===cF?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${FF.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${sF?"@location(5) vTerrainLambert: f32,":""}\n\t${IF?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${KF?"@location(7) texAtlasIndex: f32,":""}\n\t${FF.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${AF?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${AF&&KF?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${FF.resting?"":(0,eI.s)(Ys)}\n${Ms}\n\n@vertex\nfn mainVertex(${bF.parameter}) -> Varyings {\n\t${bF.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${AF?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${ac.e.placed}u;`:""}\n\t${AF&&KF?function(FF){return jK("vertexInputs.texAtlasIndices",rs(FF)).trim()}(FF):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${FF.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${IF?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${KF?function(FF){return FF?Ts("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(FF.animated):""}\n\t${"single"===FF.texture&&FF.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,eI.eb)(Ys)}\n\t${(0,eI.J)(Ys,FF.dirLightCount)}\n\t${sF?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${FF.resting?"":fs}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${KF?ds(FF):""}\n\t${"single"===FF.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${IF?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${FF.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${sF?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${zc}));\n\t${zs(FF)?(0,eI.ob)(pF.e.WGSL):(0,eI.W)(Ys)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      rF = new Set;
    FF.lighting && rF.add("BLOXD_LIGHTING");
    sF && rF.add("BLOXD_TERRAIN_DIRECTIONAL");
    return pI(oF, new Map([...rF].map((FF => [FF, !0]))))
  }(FF, IF);
  if (!zs(FF)) return KF;
  const sF = Qs(FF, KF, Ts, cF, IF);
  return "none" === IF ? sF : `${sF}${function(FF){const cF="none"!==FF.texture&&FF.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${FF.resting?"":fs}\n\t${FF.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${cF&&"atlas"===FF.texture?ds(FF):""}\n\t${cF&&"single"===FF.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${cF?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${ac.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(FF)}`
}
const ls = [{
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
  Hs = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Os = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Us(FF, cF) {
  return `#if defined(${FF}) && ${FF}DIRECTUV == 0\nvarying v${cF}UV: vec2f;\n#endif`
}

function hs(FF, cF, IF) {
  return `#if defined(${FF}) && ${FF}DIRECTUV == 0\nif (uniforms.v${cF}Infos.x==0.)\n{vertexOutputs.v${cF}UV= (uniforms.${IF}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${cF}UV= (uniforms.${IF}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function ms(FF, cF, IF) {
  return `#ifdef ${FF}\n#if ${FF}DIRECTUV == 1\n#define v${cF}UV vMainUV1\n#elif ${FF}DIRECTUV == 2\n#define v${cF}UV vMainUV2\n#else\nvarying v${cF}UV: vec2f;\n#endif\nvar ${IF}SamplerSampler: sampler;\nvar ${IF}Sampler: texture_2d<f32>;\n#endif`
}
const ns = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Zs = 256,
  Ns = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  ws = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  Es = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  gs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  Ws = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  vs = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  FA = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  cA = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ws}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Us("OPACITY","Opacity")}\n${Us("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${FA}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Es}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${hs("OPACITY","Opacity","opacity")}\n${hs("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${gs}\n#define CUSTOM_VERTEX_MAIN_END\n${Ws}\n}\n`;
const IA = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${ms("OPACITY","Opacity","opacity")}\n${ms("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${FA}\n${vs}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((FF,cF)=>function(FF){const cF=`
frame.lights[LITE_LIGHT$ {
    FF
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  FF
}\
nvar diffuse$ {
  FF
}: vec4f = $ {
  cF
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  FF
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  cF
}.vLightData, diffuse$ {
  FF
}.rgb, $ {
  cF
}.vLightSpecular.rgb, diffuse$ {
  FF
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(cF))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, KA = /^([gimus]+)!/, sA = new Set;

function AA(FF) {
  sA.has(FF) || (sA.add(FF), console.warn(`Lite: no place for plugin code at ${FF} in the standard shader: it is left out`))
}

function uA(FF, cF) {
  let IF = FF;
  const KF = new Map;
  for (const [AF, uF] of cF) {
    var sF;
    KF.set(AF, `${null!==(sF=KF.get(AF))&&void 0!==sF?sF:""}${uF}\n`)
  }
  for (const [AF, uF] of KF) {
    if (!AF.startsWith("!")) {
      const FF = `#define ${AF}`;
      if (!IF.includes(FF)) {
        AA(AF);
        continue
      }
      IF = IF.replace(FF, (() => `\n${uF}\n${FF}`));
      continue
    }
    let FF = AF.substring(1),
      cF = "g";
    if (FF.startsWith("!")) cF = "", FF = FF.substring(1);
    else {
      const IF = KA.exec(FF);
      IF && (cF = IF[1], FF = FF.substring(cF.length + 1))
    }
    const KF = new RegExp(FF, cF.includes("g") ? cF : `${cF}g`);
    let sF = KF.exec(IF);
    for (sF || AA(AF); sF;) {
      const FF = sF,
        cF = uF.replace(/\$(\d+)/g, ((cF, IF) => Number(IF) < FF.length ? FF[Number(IF)] : ""));
      IF = IF.substring(0, FF.index) + cF + IF.substring(FF.index + FF[0].length), KF.lastIndex = FF.index + cF.length, sF = KF.exec(IF)
    }
  }
  return IF
}
const iA = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  bA = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  oA = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function rA(FF) {
  const cF = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let IF = FF.replace(iA, ((FF, IF, KF, sF, AF, uF) => ("attribute" === IF ? cF.attributes.push({
    name: AF,
    type: uF
  }) : void 0 === IF ? cF.varyings.push({
    name: AF,
    type: uF,
    interpolation: kA(uF, KF, sF)
  }) : cF.uniforms.push({
    name: AF,
    type: GA(uF)
  }), "")));
  return IF = IF.replace(bA, ((FF, IF) => (cF.samplers.add(IF), ""))), IF = IF.replace(oA, ((FF, IF, KF) => (cF.textures.push({
    name: IF,
    type: KF
  }), ""))), cF.body = IF, cF
}

function GA(FF) {
  const cF = FF.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    IF = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(cF);
  if (!IF) throw new Error(`Lite: unsupported uniform type ${FF}`);
  return IF
}

function kA(FF, cF, IF) {
  return void 0 === cF && void 0 === IF ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(FF.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === cF ? "@interpolate(flat) " : `@interpolate(${null!==cF&&void 0!==cF?cF:"perspective"}, ${null!==IF&&void 0!==IF?IF:"center"}) `
}

function QA(FF) {
  return JA({
    defines: FF.defines,
    vertex: uA(cA, FF.vertexCode),
    fragment: uA(IA, FF.fragmentCode),
    members: [...ls, ...FF.defines.has("OPACITY") ? Hs : [], ...FF.defines.has("EMISSIVE") ? Os : [], ...FF.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function YA(FF) {
  const cF = FF.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (cF === FF) throw new Error("Lite: fragment main has no return");
  return cF
}
const zA = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ws}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Es}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${gs}\n${Ws}\n}\n`,
  BA = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${vs}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function JA(FF) {
  const cF = FF.defines,
    IF = rA(pI(FF.vertex, cF)),
    KF = rA(pI(FF.fragment, cF)),
    sF = new Map;
  for (const VF of [...IF.varyings, ...KF.varyings]) sF.has(VF.name) || sF.set(VF.name, VF);
  const AF = [...sF.values()].map(((FF, cF) => `\t@location(${cF}) ${FF.interpolation}${FF.name}: ${FF.type},`)),
    uF = [...FF.members];
  for (const VF of [...IF.uniforms, ...KF.uniforms]) uF.some((FF => FF.name === VF.name)) || uF.push(VF);
  const iF = KI(FF.structName, uF),
    bF = [],
    oF = [];
  let rF = 1;
  const GF = new Set;
  for (const VF of [...IF.textures, ...KF.textures]) {
    if (GF.has(VF.name)) continue;
    GF.add(VF.name);
    const FF = `${VF.name}Sampler`,
      cF = rF++,
      IF = rF++,
      KF = VF.type.startsWith("texture_2d_array") ? "2d-array" : VF.type.startsWith("texture_cube") ? "cube" : "2d";
    bF.push({
      name: VF.name,
      binding: cF,
      samplerBinding: IF,
      dimension: KF
    }), oF.push(`@group(2) @binding(${cF}) var ${VF.name}: ${VF.type};`), oF.push(`@group(2) @binding(${IF}) var ${FF}: sampler;`)
  }
  for (const VF of [...IF.samplers, ...KF.samplers])
    if (!GF.has(VF.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${VF} has no texture`);
  const kF = [ps, Ns, iF.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${FF.structName};`, ...oF].join("\n"),
    QF = IF.attributes,
    YF = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...IF.attributes.map(((FF, cF) => `\t@location(${cF}) ${FF.name}: ${FF.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    zF = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...AF, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    BF = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...KF.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...AF, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Bc, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${zc}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    JF = FF => {
      for (const cF of iF.stridedArrays) FF = FF.replace(new RegExp(`\\b${cF}\\s*\\[(.*?)\\]`, "g"), `${cF}[$1].el`);
      return FF
    };
  return {
    vertex: `${kF}\n${YF}\n${zF}\n${JF(IF.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${kF}\n${BF}\n${YA((SF=JF(KF.body),SF.includes("fragmentInputs.position")?SF.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):SF))}`,
    attributes: QF,
    material: iF,
    textures: bF
  };
  var SF
}
const SA = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  VA = FF => ({
    name: FF,
    type: "vec3"
  }),
  tA = FF => ({
    name: FF,
    type: "float"
  }),
  RA = [VA("viewFrom"), tA("exposureScale"), VA("zenithOffset"), tA("fogOn"), VA("up"), tA("ditherOn"), VA("sun"), tA("turbidity"), VA("tint"), tA("rayleigh"), VA("sunDir"), tA("mieStrength"), VA("inScatterR"), tA("mieFocus"), VA("inScatterM"), tA("sunE"), VA("extinctionBeta"), tA("sunsetMix"), tA("mieScale"), tA("mieBase"), tA("mieSlope"), tA("sunDiscE"), tA("exposure")],
  pA = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  fA = KI("EarthSkyUniforms", [...RA, tA("stars")]),
  MA = KI("EarthSkyUniforms", [...RA, ...sI]),
  eA = "starsCovered",
  DA = "EARTH_SKY_GATE_OPEN",
  LA = KI("EarthSkyUniforms", [...RA, tA(eA), ...sI]),
  CA = "cone",
  xA = {
    name: CA,
    type: "vec4",
    arraySize: 2
  },
  aA = KI("EarthSkyUniforms", [...RA, tA(eA), ...sI, xA]),
  qA = KI("EarthSkyUniforms", [...RA, tA("stars"), xA]),
  [PA, TA, dA, XA] = ["input.position.x", "input.position.y", `sky.${CA}[0]`, `sky.${CA}[1]`],
  yA = `dot(${XA}.yzw, vec3f(${PA}, ${TA}, 1.0))`,
  lA = `${yA} * abs(${yA}) > ${PA} * (${dA}.x * ${PA} + ${dA}.y * ${TA} + ${dA}.w) + ${TA} * (${dA}.z * ${TA} + ${XA}.x) + 1.0`;

function HA(FF) {
  return `${ps}\n${Ns}\n${FF.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const OA = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${SA.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  UA = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  hA = Object.entries(Uc).map((FF => {
    let [cF, IF] = FF;
    return `const TONE_${cF}: f32 = ${IF};`
  })).join(" "),
  mA = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  nA = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  ZA = `@group(2) @binding(${nA.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${nA.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function jA(FF, cF) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${nc};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${FF};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${cF};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function NA() {
  const [FF, cF] = gc;
  return `${fA.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${UA}\n${hA}\n${mA}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${jA("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${FF-1}.0, ${cF-1}.0))) * ${hc}, 1.0);\n}\n`
}
const wA = `@group(2) @binding(${pA.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${pA.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  EA = `override ${DA}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function gA(FF, cF) {
  let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Bc}\n${cF?wA:""}${UA}\n${ZA}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${hA}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${mA}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${jA("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${hc};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${FI("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${FF}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===cF?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${zc}) { colour.a = ${IF}; }\n\treturn colour;\n}\n`
}

function WA(FF) {
  return `earthSky-sp${FF}`
}

function vA(FF) {
  let {
    stars: cF = !0,
    cover: IF = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === FF) {
    const FF = HA(fA),
      IF = vc("sky", Ec("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      KF = [nA, pA];
    return {
      vertex: FF + OA,
      fragment: FF + gA(IF, cF ? "add" : "read"),
      attributes: [],
      material: fA,
      textures: KF
    }
  }
  const KF = (0, dc.d)(FF, "sky"),
    sF = IF ? aA : KF.stars ? LA : MA,
    AF = HA(sF),
    uF = zI("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    iF = `\tlet skyColour = ${KF.hooks.light}(${uF}).colour;\n`,
    {
      scattering: bF,
      defaultLight: oF
    } = {
      scattering: wc(QI),
      defaultLight: BI("sky", QI, !0)
    },
    rF = KF.stars ? EA : "",
    GF = `${DA} && sky.${eA} != 0.0`,
    kF = IF ? `(${GF}) || ${lA}` : GF,
    QF = KF.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${kF})` : "1.0";
  return {
    vertex: AF + OA,
    fragment: `${(0,Tc.K)()}${bF}${oF}${rF}${KF.code}${AF}${gA(iF,null,QF)}`,
    attributes: [],
    material: sF,
    textures: [nA]
  }
}

function Fu() {
  let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const cF = FF ? qA : fA,
    IF = HA(cF);
  return {
    vertex: IF + OA,
    fragment: IF + `${wA}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${FF?`select(1.0, 0.0, ${lA})`:"1.0"});\n}\n`,
    attributes: [],
    material: cF,
    textures: [pA]
  }
}
const cu = {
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
class Iu {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(FF, cF, IF, KF, sF) {
    IF !== this.pipeline && (FF.setPipeline(IF), this.pipeline = IF), FF.setBindGroup(1, KF, [sF]);
    const AF = cF.material.bindGroup;
    AF !== this.materialGroup && (FF.setBindGroup(2, AF), this.materialGroup = AF);
    const uF = cF.program.packGroup;
    uF && uF !== this.packGroup && (FF.setBindGroup(Tc.h, uF), this.packGroup = uF);
    const {
      vertexBuffers: iF,
      vertexOffsets: bF
    } = this;
    for (let oF = 0; oF < cF.vertexBuffers.length; oF++) iF[oF] === cF.vertexBuffers[oF] && bF[oF] === cF.vertexOffsets[oF] || (FF.setVertexBuffer(oF, cF.vertexBuffers[oF], cF.vertexOffsets[oF]), iF[oF] = cF.vertexBuffers[oF], bF[oF] = cF.vertexOffsets[oF]);
    cF.indexBuffer && cF.indexBuffer !== this.indexBuffer && (FF.setIndexBuffer(cF.indexBuffer, cF.indexFormat), this.indexBuffer = cF.indexBuffer)
  }
}
class Ku {
  constructor(FF, cF, IF, KF) {
    this.modelMeshes = FF, this.pIF = cF, this.maker = IF, this.warnOnce = KF, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (FF, cF) => {
      (cF < -1 || cF > 1) && this.warnOnce(`group:${cF}`, `rendering group ${cF} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(FF) {
    this.collectGroup(FF, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(FF, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(FF, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.pIF.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(su), this.transparentDraws.sort(Au)
  }
  collectGroup(FF, cF, IF, KF, sF) {
    const AF = this.modelMeshes.group(cF),
      uF = this.pIF.group(cF),
      iF = 0 === cF ? null === uF || void 0 === uF ? void 0 : uF.opaque : void 0;
    this.collectList(FF, null === AF || void 0 === AF ? void 0 : AF.opaque, iF || null === uF || void 0 === uF ? void 0 : uF.opaque, cF, !1, IF, sF), iF && (this.pIF.drawn += this.maker.bundleDraws(FF, iF, cF)), this.collectList(FF, null === AF || void 0 === AF ? void 0 : AF.alphaTest, void 0, cF, !1, IF, sF), this.collectList(FF, null === AF || void 0 === AF ? void 0 : AF.transparent, null === uF || void 0 === uF ? void 0 : uF.transparent, cF, !0, KF, sF)
  }
  collectList(FF, cF, IF, KF, sF, AF, uF) {
    var iF;
    const bF = AF.length;
    cF && this.maker.pushDraws(FF, cF.units, cF.units.length, KF, sF, AF, cF.rows), IF && (this.pIF.drawn += this.maker.pushDraws(FF, IF, IF.length, KF, sF, AF));
    const oF = sF ? null === (iF = this.modelMeshes.group(KF)) || void 0 === iF ? void 0 : iF.text : void 0;
    oF && this.maker.pushDraws(FF, oF.units, oF.units.length, KF, !0, AF, oF.rows), uF && uu(AF, bF)
  }
}

function su(FF, cF) {
  return FF.program.id - cF.program.id || FF.material.owner.uniqueId - cF.material.owner.uniqueId
}

function Au(FF, cF) {
  return FF.material.owner.uniqueId - cF.material.owner.uniqueId
}

function uu(FF, cF) {
  for (let IF = cF + 1; IF < FF.length; IF++) {
    const KF = FF[IF];
    let sF = IF - 1;
    for (; sF >= cF && Au(FF[sF], KF) > 0; sF--) FF[sF + 1] = FF[sF];
    FF[sF + 1] = KF
  }
}
const iu = {};

function bu(FF) {
  return FF.hasThinInstances ? "thin" : FF.noF || FF._userInstancedBuffersStorage ? "instanced" : "none"
}

function ou(FF, cF, IF) {
  return FF ? (IF._needUVs = !0, FF.optimizeUVAllocation && (0, LF.H)(FF.matrix) ? (IF[`${cF}DIRECTUV`] = FF.uvSet + 1, IF[`MAINUV${FF.uvSet+1}`] = !0) : IF[`${cF}DIRECTUV`] = 0, !0) : (IF[`${cF}DIRECTUV`] = 0, !1)
}

function ru(FF) {
  const cF = new Map;
  for (const IF in FF) {
    if (95 === IF.charCodeAt(0)) continue;
    const KF = FF[IF],
      sF = typeof KF;
    "number" === sF || "string" === sF ? cF.set(IF, String(KF)) : KF && "function" !== sF && cF.set(IF, !0)
  }
  return cF
}

function Gu(FF) {
  let cF = "";
  for (const [IF, KF] of FF) cF += !0 === KF ? `${IF};` : `${IF}=${KF};`;
  return cF
}

function ku(FF) {
  const cF = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: IF
    }
    of FF.features)
    for (const FF in IF) cF[FF] = IF[FF];
  return cF
}

function Qu(FF) {
  const cF = FF.parts.geometry;
  return null !== cF && void 0 !== cF && cF.live ? cF : null
}

function Yu(FF) {
  var cF;
  return null !== (cF = Qu(FF)) && void 0 !== cF ? cF : iu
}
class zu {
  constructor(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = FF, this.warnOnce = cF, this.programWithModel = IF, this.packFailed = KF, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(FF, cF, IF, KF, sF) {
    const AF = cF.owner;
    let uF = this.drawStates.get(cF);
    if (!uF) {
      const FF = cF.parts.materials[cF.range];
      if (!FF) return this.warnOnce("model", `${IF.name} on ${AF.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      uF = {
        defines: ku(FF),
        model: FF,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: sF,
        groupId: KF,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(cF, uF)
    }
    if (this.programCurrent(uF, cF, sF, KF)) return uF.program;
    const {
      model: iF
    } = uF, bF = Yu(cF), oF = this.instanceLayout(AF, sF), rF = this.definesBits(AF);
    if (!this.prepareModelDefines(FF, AF, iF, uF.defines, KF, sF)) return null;
    uF.instancing = sF, uF.groupId = KF, uF.modelVersion = iF.version, uF.geometry = bF, uF.instanceLayout = oF, uF.definesBits = rF;
    const GF = Gu(ru(uF.defines));
    return GF === uF.definesKey && uF.packVariant === this.modelPackVariant && uF.program && !this.packFailed(uF.program) || (uF.definesKey = GF, uF.packVariant = this.modelPackVariant, uF.program = this.programWithModel(iF, uF.defines, GF)), uF.program
  }
  programCurrent(FF, cF, IF, KF) {
    return null !== FF.program && !this.packFailed(FF.program) && FF.instancing === IF && FF.groupId === KF && this.definesHold(FF, cF, IF)
  }
  definesHold(FF, cF, IF) {
    return FF.modelVersion === FF.model.version && FF.geometry === Yu(cF) && FF.instanceLayout === this.instanceLayout(cF.owner, IF) && FF.definesBits === this.definesBits(cF.owner) && FF.packVariant === this.modelPackVariant
  }
  modelPackKind(FF) {
    var cF;
    return 0 === this.modelPackVariant ? null : null !== (cF = (0, eF.C)(FF, MF.i.name)) && void 0 !== cF && cF.active ? "placed" : FF.item ? "item" : FF.lifeform ? "lifeform" : FF.box ? "box" : null
  }
  instanceLayout(FF, cF) {
    var IF, KF, sF;
    return "thin" === cF ? null !== (sF = this.resources.IIF.get(FF)) && void 0 !== sF ? sF : null : "instanced" === cF && null !== (IF = null === (KF = FF._userInstancedBuffersStorage) || void 0 === KF ? void 0 : KF.interleavedKinds) && void 0 !== IF ? IF : null
  }
  definesBits(FF) {
    const cF = this.view;
    return (FF.visibility < 1 ? 1 : 0) | (FF.hasVertexAlpha ? 2 : 0) | (FF.applyFog ? 4 : 0) | (FF.useVertexColors ? 8 : 0) | (FF.nonUniformScaling ? 16 : 0) | (cF.fogEnabled && 0 !== cF.fogMode ? 32 : 0) | (cF.lightsEnabled ? 64 : 0) | cF.lightCount << 7
  }
  prepareLightDefines(FF, cF, IF) {
    let KF = 0;
    if (this.view.lightsEnabled && !cF) {
      const cF = Math.min(IF, 4);
      for (; KF < this.view.lightCount && (FF[`LIGHT${KF}`] = !0, FF[`LITE_LIGHT${KF}_SLOT`] = KF, KF++, FF._needNormals = !0, KF !== cF););
    }
    for (let sF = KF; sF < 4; sF++) FF[`LIGHT${sF}`] = !1, FF[`LITE_LIGHT${sF}_SLOT`] = void 0
  }
  prepareModelDefines(FF, cF, IF, KF, sF, AF) {
    const {
      features: uF
    } = IF;
    KF._needNormals = !1, KF._needUVs = !1;
    const iF = this.view;
    this.prepareLightDefines(KF, IF.disableLighting, IF.maxSimultaneousLights), KF.MAINUV1 = !1, KF.MAINUV2 = !1;
    const bF = IF.diffuseTexture;
    bF ? (KF._needUVs = !0, KF.DIFFUSE = !0, bF.optimizeUVAllocation && (0, LF.H)(bF.matrix) ? (KF.DIFFUSEDIRECTUV = bF.uvSet + 1, KF[`MAINUV${bF.uvSet+1}`] = !0) : KF.DIFFUSEDIRECTUV = 0, bF.uvSet > 1 && this.warnOnce(`uvset:${IF.name}`, `${IF.name} samples UV set ${bF.uvSet+1}, which is not supported`)) : (KF.DIFFUSE = !1, KF.DIFFUSEDIRECTUV = 0);
    const oF = IF.opacityTexture,
      rF = IF.emissiveTexture;
    KF.OPACITY = ou(oF, "OPACITY", KF), KF.OPACITYRGB = null !== oF && oF.getAlphaFromRGB, KF.EMISSIVE = ou(rF, "EMISSIVE", KF), (oF && oF.uvSet > 1 || rF && rF.uvSet > 1) && this.warnOnce(`uvset:${IF.name}`, `${IF.name} samples a UV set past 2, which is not supported`);
    const GF = IF.reflectionTexture,
      kF = null !== GF;
    if (kF) {
      if (!this.resources.boundTexture(GF)) return !1;
      KF._needNormals = !0
    }
    KF.REFLECTION = kF, KF.REFLECTIONMAP_3D = kF, KF.REFLECTIONMAP_SKYBOX = kF, KF.REFLECTIONMAP_OPPOSITEZ = kF && (FF.useRightHandedSystem ? !GF.invertZ : GF.invertZ), KF.ROUGHNESS = kF && IF.roughness > 0, KF.REFLECTIONOVERALPHA = kF && IF.useReflectionOverAlpha, KF.LITE_REFLECTION_LUMINANCE = kF && "cube" === GF.source.kind && GF.source.luminance, (cF.skeleton || cF.morphTargetManager) && this.warnOnce(`skin:${cF.name}`, `${cF.name} has bones or morph targets, which are not supported`), KF.FOG = IF.fogEnabled && cF.applyFog && iF.fogEnabled && 0 !== iF.fogMode, KF.NONUNIFORMSCALING = cF.nonUniformScaling;
    const {
      visibility: QF,
      hasVertexAlpha: YF
    } = cF;
    KF.ALPHATEST = (0, eF.$)(IF, QF, YF), KF.ALPHAFROMDIFFUSE = (0, eF.lb)(IF), KF.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== IF.transparencyMode, KF.ALPHABLEND = null === IF.transparencyMode || (0, eF.Z)(IF, QF, YF), KF.PREMULTIPLYALPHA = 7 === IF.alphaMode || 8 === IF.alphaMode, KF.EMISSIVEASILLUMINATION = IF.useEmissiveAsIllumination, KF.LINKEMISSIVEWITHDIFFUSE = IF.linkEmissiveWithDiffuse, KF.TWOSIDEDLIGHTING = !IF.backFaceCulling && IF.twoSidedLighting, KF.INSTANCES = "none" !== AF, KF.THIN_INSTANCES = "thin" === AF, KF.LITE_FRONT_LAYER = sF >= 1;
    for (const {
        feature: fF,
        state: MF,
        active: eF
      }
      of uF) {
      var zF, BF;
      if (eF) null === (zF = (BF = (0, Pc.j)(fF)).prepareDefinesBeforeAttributes) || void 0 === zF || zF.call(BF, MF, KF, FF, cF)
    }
    this.modelPackKind(IF) && (KF._needNormals = !0), KF.NORMAL = KF._needNormals && cF.isVerticesDataPresent("normal"), KF.UV1 = KF._needUVs && cF.isVerticesDataPresent("uv"), KF.UV2 = KF._needUVs && cF.isVerticesDataPresent("uv2");
    const JF = cF.useVertexColors && cF.isVerticesDataPresent("color");
    KF.VERTEXCOLOR = JF, KF.VERTEXALPHA = cF.hasVertexAlpha && JF, KF.INSTANCESCOLOR = "none" !== AF && cF.isVerticesDataPresent("instanceColor");
    for (const {
        feature: fF,
        state: MF,
        active: eF
      }
      of uF) {
      var SF, VF;
      if (eF) null === (SF = (VF = (0, Pc.j)(fF)).prepareDefines) || void 0 === SF || SF.call(VF, MF, KF, FF, cF, IF)
    }
    const tF = FF.gY();
    for (const {
        feature: fF,
        state: MF,
        active: eF
      }
      of uF) {
      var RF, pF;
      if (eF && !1 === (null === (RF = (pF = (0, Pc.j)(fF)).isReadyForSubMesh) || void 0 === RF ? void 0 : RF.call(pF, MF, KF, FF, tF))) return !1
    }
    return !0
  }
}

function Bu(FF, cF, IF) {
  return FF.codeVersion !== cF.version && function(FF, cF) {
    const IF = [],
      KF = [];
    for (const {
        feature: kF,
        state: QF,
        active: YF
      }
      of cF.features) {
      var sF, AF, uF, iF;
      if (YF) Ju(null === (sF = (AF = (0, Pc.j)(kF)).getCustomCode) || void 0 === sF ? void 0 : sF.call(AF, QF, "vertex", pF.e.WGSL), IF), Ju(null === (uF = (iF = (0, Pc.j)(kF)).getCustomCode) || void 0 === uF ? void 0 : uF.call(iF, QF, "fragment", pF.e.WGSL), KF)
    }
    const bF = [];
    for (const {
        feature: kF,
        state: QF
      }
      of cF.features) {
      var oF, rF;
      const FF = null === (oF = (rF = (0, Pc.j)(kF)).getUniforms) || void 0 === oF ? void 0 : oF.call(rF, QF, pF.e.WGSL);
      for (const cF of null !== (GF = null === FF || void 0 === FF ? void 0 : FF.ubo) && void 0 !== GF ? GF : []) {
        var GF;
        cF.size && cF.type && bF.push({
          name: cF.name,
          type: cF.type,
          arraySize: cF.arraySize
        })
      }
    }
    FF.vertexCode = IF, FF.fragmentCode = KF, FF.pluginUniforms = bF, FF.codeKey = JSON.stringify([IF, KF, bF]), FF.codeVersion = cF.version
  }(FF, cF), `${IF}#${FF.codeKey}`
}

function Ju(FF, cF) {
  if (FF)
    for (const IF in FF) FF[IF] && cF.push([IF, FF[IF]])
}
const Su = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class Vu {
  constructor(FF) {
    this.warnOnce = FF, this.states = new Map
  }
  renderState(FF, cF, IF, KF) {
    var sF;
    let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      uF = null !== (sF = FF.sideOrientation) && void 0 !== sF ? sF : cF.sideOrientation;
    cF._getWorldMatrixDeterminant() < 0 && (uF = 0 === uF ? 1 : 0);
    const iF = "triangle-list" === AF,
      bF = IF ? FF.alphaMode : 0,
      oF = (!IF || (0 === bF || FF.forceDepthWrite)) && !FF.disableDepthWrite,
      rF = iF && FF.backFaceCulling ? FF.cullBackFaces ? "back" : "front" : "none",
      GF = iF && 0 !== uF ? "ccw" : "cw",
      kF = FF.depthFunction,
      QF = iF ? FF.zOffset : 0,
      YF = iF ? FF.zOffsetUnits : 0,
      zF = !FF.disableColorWrite;
    return KF && KF.alphaMode === bF && KF.depthWrite === oF && KF.depthFunction === kF && KF.cullMode === rF && KF.frontFace === GF && KF.zOffset === QF && KF.zOffsetUnits === YF && KF.colourWrite === zF && KF.topology === AF ? KF : this.stateFor(bF, oF, kF, rF, GF, QF, YF, zF, AF)
  }
  stateFor(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
    const oF = `${FF}|${cF}|${IF}|${KF}|${sF}|${AF}|${uF}|${iF}|${bF}`;
    let rF = this.states.get(oF);
    if (!rF) {
      var GF;
      const kF = FF ? Ac(FF) : null;
      FF && !kF && this.warnOnce(`alpha:${FF}`, `alpha mode ${FF} is not supported`), rF = {
        key: oF,
        alphaMode: FF,
        depthFunction: IF,
        zOffset: AF,
        zOffsetUnits: uF,
        topology: bF,
        blend: kF,
        depthWrite: cF,
        depthCompare: IF && null !== (GF = Su.get(IF)) && void 0 !== GF ? GF : null,
        cullMode: KF,
        frontFace: sF,
        depthBias: -uF,
        depthBiasSlopeScale: -AF,
        colourWrite: iF
      }, this.states.set(oF, rF)
    }
    return rF
  }
}
var tu = IF(40352);

function Ru(FF) {
  if (!FF.frozen) return -1;
  let cF = FF.version;
  for (const {
      feature: IF,
      state: KF,
      active: sF
    }
    of FF.features) {
    if (!sF || !IF.bind) continue;
    const FF = (0, Pc.j)(IF).uniformsVersion;
    if (!FF) return -1;
    cF += FF(KF)
  }
  return cF
}
class pu {
  constructor(FF, cF, IF) {
    this.slots = FF, this.data = cF, this.textures = IF, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(FF, cF) {
    this.write4(FF, cF, 0, 0, 0, 1)
  }
  updateFloat2(FF, cF, IF) {
    this.write4(FF, cF, IF, 0, 0, 2)
  }
  updateFloat3(FF, cF, IF, KF) {
    this.write4(FF, cF, IF, KF, 0, 3)
  }
  updateFloat4(FF, cF, IF, KF, sF) {
    this.write4(FF, cF, IF, KF, sF, 4)
  }
  updateVector3(FF, cF) {
    this.write4(FF, cF.x, cF.y, cF.z, 0, 3)
  }
  updateVector4(FF, cF) {
    this.write4(FF, cF.x, cF.y, cF.z, cF.w, 4)
  }
  updateColor3(FF, cF) {
    this.write4(FF, cF.r, cF.g, cF.b, 0, 3)
  }
  updateColor4(FF, cF, IF) {
    this.write4(FF, cF.r, cF.g, cF.b, IF, 4)
  }
  updateFloatsFrom(FF, cF, IF, KF) {
    const sF = this.slots.get(FF);
    if (!sF) return;
    const AF = this.data,
      uF = sF.offset;
    for (let iF = 0; iF < KF; iF++) AF[uF + iF] = cF[IF + iF]
  }
  updateFloat3TimesFloats(FF, cF, IF, KF) {
    const sF = this.slots.get(FF);
    if (!sF) return;
    const AF = this.data,
      uF = sF.offset;
    AF[uF] = cF[IF] * KF[0], AF[uF + 1] = cF[IF + 1] * KF[1], AF[uF + 2] = cF[IF + 2] * KF[2]
  }
  dIF(FF, cF) {
    const IF = this.slots.get(FF);
    IF && this.data.set(cF.m, IF.offset)
  }
  updateMatrixFloats(FF, cF) {
    const IF = this.slots.get(FF);
    IF && this.data.set(cF, IF.offset)
  }
  updateFloatArray(FF, cF) {
    const IF = this.slots.get(FF);
    if (!IF) return;
    if (!IF.arraySize || IF.stride === IF.floats) return void this.data.set(cF, IF.offset);
    const KF = Math.min(cF.length, IF.floats * IF.arraySize);
    for (let sF = 0; sF < KF; sF++) this.data[IF.offset + Math.floor(sF / IF.floats) * IF.stride + sF % IF.floats] = cF[sF]
  }
  updateArray(FF, cF) {
    this.updateFloatArray(FF, cF)
  }
  setTexture(FF, cF) {
    this.textures.set(FF, cF), this.expected.delete(FF)
  }
  expectTexture(FF) {
    this.textures.set(FF, null), this.expected.add(FF)
  }
  write4(FF, cF, IF, KF, sF, AF) {
    const uF = this.slots.get(FF);
    if (!uF) return;
    const iF = this.data,
      bF = uF.offset;
    iF[bF] = cF, AF > 1 && (iF[bF + 1] = IF), AF > 2 && (iF[bF + 2] = KF), AF > 3 && (iF[bF + 3] = sF)
  }
}

function fu(FF, cF) {
  const IF = ns,
    KF = tu.f,
    sF = FF.lights,
    AF = Math.min(FF.lightCount, 8);
  for (let uF = 0; uF < AF; uF++) {
    const FF = IF.lights + uF * IF.lightStride,
      AF = uF * tu.c;
    cF[FF] = sF[AF + KF.vector], cF[FF + 1] = sF[AF + KF.vector + 1], cF[FF + 2] = sF[AF + KF.vector + 2], cF[FF + 3] = sF[AF + KF.kind] === tu.d.directional ? 1 : 0, cF[FF + 4] = sF[AF + KF.diffuse], cF[FF + 5] = sF[AF + KF.diffuse + 1], cF[FF + 6] = sF[AF + KF.diffuse + 2], cF[FF + 7] = sF[AF + KF.range], cF[FF + 8] = sF[AF + KF.specular], cF[FF + 9] = sF[AF + KF.specular + 1], cF[FF + 10] = sF[AF + KF.specular + 2], cF[FF + 11] = sF[AF + KF.range]
  }
  cF[IF.fogInfos] = FF.fogMode, cF[IF.fogInfos + 1] = FF.fogStart, cF[IF.fogInfos + 2] = FF.fogEnd, cF[IF.fogInfos + 3] = FF.fogDensity, cF[IF.fogColour] = FF.fogColour[0], cF[IF.fogColour + 1] = FF.fogColour[1], cF[IF.fogColour + 2] = FF.fogColour[2], cF[IF.outputHeight] = FF.renderHeight, cF[IF.animTick] = FF.animTick, cF[IF.timeMs] = FF.timeMs
}
class Mu {
  constructor(FF) {
    this.instancesOf = FF
  }
  refreshModelUniforms(FF, cF, IF, KF) {
    const sF = Ru(IF);
    if (sF >= 0 && sF === cF.heldVersion && cF.textures.get("diffuseSampler") === IF.diffuseTexture && cF.textures.get("reflectionCubeSampler") === IF.reflectionTexture && cF.textures.get("opacitySampler") === IF.opacityTexture && cF.textures.get("emissiveSampler") === IF.emissiveTexture) return !0;
    if (sF < 0)
      for (const AF of this.instancesOf(IF)) AF.heldVersion = -1;
    return this.writeModelUniforms(FF, cF, IF, KF), cF.heldVersion = sF, !1
  }
  writeModelUniforms(FF, cF, IF, KF) {
    const {
      ubo: sF
    } = cF, AF = IF.diffuseTexture, uF = IF.diffuseColor;
    sF.updateFloat4("vDiffuseColor", uF[0], uF[1], uF[2], IF.alpha), AF && (sF.updateFloat2("vDiffuseInfos", AF.uvSet, AF.level), sF.updateMatrixFloats("diffuseMatrix", AF.matrix)), sF.updateFloat("alphaCutOff", IF.alphaCutOff), sF.updateFloatsFrom("vEmissiveColor", IF.emissiveColor, 0, 3), sF.updateFloat3TimesFloats("vAmbientColor", KF.ambientColour, 0, IF.ambientColor);
    const iF = IF.specularColor;
    sF.updateFloat4("vSpecularColor", iF[0], iF[1], iF[2], IF.specularPower), sF.setTexture("diffuseSampler", AF);
    const bF = IF.opacityTexture;
    bF && (sF.updateFloat2("vOpacityInfos", bF.uvSet, bF.level), sF.updateMatrixFloats("opacityMatrix", bF.matrix)), sF.setTexture("opacitySampler", bF);
    const oF = IF.emissiveTexture;
    oF && (sF.updateFloat2("vEmissiveInfos", oF.uvSet, oF.level), sF.updateMatrixFloats("emissiveMatrix", oF.matrix)), sF.setTexture("emissiveSampler", oF);
    const rF = IF.reflectionTexture;
    rF && sF.updateMatrixFloats("reflectionMatrix", rF.matrix), sF.updateFloat2("vReflectionInfos", rF ? rF.level * FF.iblIntensity : 0, IF.roughness), sF.setTexture("reflectionCubeSampler", rF);
    const GF = FF.gY();
    for (const {
        feature: YF,
        state: zF,
        active: BF
      }
      of IF.features) {
      var kF, QF;
      if (BF) null === (kF = (QF = (0, Pc.j)(YF)).bind) || void 0 === kF || kF.call(QF, zF, sF, FF, GF)
    }
  }
}

function eu(FF) {
  const cF = FF.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(cF) ? "u32" : /i32|^vec\di$/.test(cF) ? "i32" : "f32"
}

function Du(FF, cF) {
  const IF = FF.getSize(),
    KF = eu(cF),
    sF = FF => 4 === IF ? `${FF}x4` : 2 === IF ? `${FF}x2` : null;
  if ("f32" === KF) {
    if (5126 === FF.type) return 1 === IF ? "float32" : IF >= 2 && IF <= 4 ? `float32x${IF}` : null;
    if (!FF.normalized) return null;
    switch (FF.type) {
      case 5121:
        return sF("unorm8");
      case 5120:
        return sF("snorm8");
      case 5123:
        return sF("unorm16");
      case 5122:
        return sF("snorm16")
    }
    return null
  }
  const AF = "u32" === KF ? "uint" : "sint";
  switch (FF.type) {
    case 5125:
    case 5124:
      return 1 === IF ? `${AF}32` : IF <= 4 ? `${AF}32x${IF}` : null;
    case 5121:
    case 5120:
      return sF(`${AF}8`);
    case 5123:
    case 5122:
      return sF(`${AF}16`)
  }
  return null
}

function Lu(FF) {
  var cF;
  const IF = /(8|16|32)(?:x(\d))?$/.exec(FF);
  return IF ? Number(IF[1]) / 8 * Number(null !== (cF = IF[2]) && void 0 !== cF ? cF : 1) : 4
}
class Cu {
  constructor(FF, cF, IF) {
    this.resources = FF, this.limits = cF, this.warnOnce = IF, this.layouts = new Map
  }
  resolveInputs(FF, cF, IF, KF) {
    const sF = [],
      AF = IF.program.attributes,
      uF = [];
    for (let rF = 0; rF < AF.length; rF++) {
      const IF = AF[rF],
        iF = IF.optional ? null : this.resources.vertexInput(FF, IF.name, KF);
      if (!iF) {
        const FF = eu(IF.type),
          cF = "u32" === FF ? "uint32x4" : "i32" === FF ? "sint32x4" : "float32x4";
        uF.push(null);
        const KF = sF.find((FF => null === FF.data));
        KF ? KF.attributes.push({
          shaderLocation: rF,
          offset: 0,
          format: cF
        }) : sF.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: rF,
            offset: 0,
            format: cF
          }]
        });
        continue
      }
      const bF = iF.getBuffer();
      uF.push(iF);
      const oF = Du(iF, IF.type);
      if (!oF) return this.warnOnce(`format:${cF}:${IF.name}`, `${cF}'s ${IF.name} (type ${iF.type}, size ${iF.getSize()}) has no WebGPU vertex format`), null;
      const GF = iF.getIsInstanced() ? "instance" : "vertex",
        kF = iF.byteStride,
        QF = Lu(oF),
        YF = sF.find((FF => FF.data === bF && FF.stride === kF && FF.step === GF && iF.byteOffset >= FF.base && iF.byteOffset - FF.base + QF <= kF));
      YF ? YF.attributes.push({
        shaderLocation: rF,
        offset: iF.byteOffset - YF.base,
        format: oF
      }) : sF.push({
        data: bF,
        base: iF.byteOffset,
        stride: kF,
        step: GF,
        attributes: [{
          shaderLocation: rF,
          offset: 0,
          format: oF
        }]
      })
    }
    if (sF.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${cF}`, `${cF} needs ${sF.length} vertex buffers`), null;
    let iF = "";
    for (const rF of sF) {
      iF += `${rF.stride}${"instance"===rF.step?"i":"v"}`;
      for (const FF of rF.attributes) iF += `,${FF.shaderLocation}:${FF.offset}:${FF.format}`;
      iF += ";"
    }
    let bF = this.layouts.get(iF);
    bF || (bF = {
      key: iF,
      buffers: sF.map((FF => ({
        arrayStride: FF.stride,
        stepMode: FF.step,
        attributes: FF.attributes
      }))),
      instanceEnds: sF.map((FF => {
        let cF = -1;
        if ("instance" === FF.step)
          for (const IF of FF.attributes) cF = Math.max(cF, IF.offset + Lu(IF.format));
        return cF
      }))
    }, this.layouts.set(iF, bF));
    const oF = sF.map((FF => FF.base));
    return {
      program: IF,
      sources: uF,
      layout: bF,
      slotData: sF.map((FF => FF.data)),
      PU: oF,
      buffers: [],
      offsets: oF,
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

function xu(FF, cF, IF, KF) {
  const sF = cF.program.program.attributes;
  for (let AF = 0; AF < sF.length; AF++) {
    if ((sF[AF].optional ? null : IF.vertexInput(FF, sF[AF].name, KF)) !== cF.sources[AF]) return !1
  }
  return !0
}
var au = IF(40068);
const qu = new au.vY,
  Pu = new au.vY,
  Tu = new au.Quaternion,
  du = new Float64Array(3),
  Xu = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  yu = new WeakMap,
  lu = new Float64Array(16);

function Hu(FF, cF, IF) {
  var KF;
  const sF = IF.worldMatrix;
  FF.updateFloat3("viewFrom", sF[12], sF[13], sF[14]), FF.updateFloatsFrom("zenithOffset", cF.cameraOffset, 0, 3), FF.updateFloatsFrom("up", cF.up, 0, 3), cF.luminance > 0 && yu.set(cF, cF.luminance);
  const AF = null !== (KF = yu.get(cF)) && void 0 !== KF ? KF : 0;
  var uF;
  FF.updateFloat("exposure", AF), FF.updateFloat("exposureScale", AF > 0 ? (uF = AF, Math.log2(2 / Math.pow(uF, 4))) : 0), FF.updateFloat("turbidity", cF.turbidity), FF.updateFloat("rayleigh", cF.rayleigh), FF.updateFloat("mieStrength", cF.mieCoefficient), FF.updateFloat("mieFocus", cF.mieDirectionalG), FF.updateFloatsFrom("tint", cF.tint, 0, 3), FF.updateFloat("fogOn", cF.fog && IF.fogEnabled && 0 !== IF.fogMode ? 1 : 0), FF.updateFloat("ditherOn", cF.dithering ? 1 : 0);
  const iF = cF.sunPosition;
  if (qu.set(iF[0], iF[1], iF[2]), !cF.useSunPosition) {
    const FF = Math.PI * (cF.inclination - .5),
      IF = 2 * Math.PI * (cF.azimuth - .5);
    qu.set(cF.distance * Math.cos(IF) * Math.cos(FF), cF.distance * Math.sin(-FF), cF.distance * Math.sin(IF) * Math.cos(FF)), au.Quaternion.FromUnitVectorsToRef(au.vY.UpReadOnly, Pu.set(cF.up[0], cF.up[1], cF.up[2]), Tu), qu.rotateByQuaternionToRef(Tu, qu)
  }
  FF.updateVector3("sun", qu), du[0] = qu.x, du[1] = qu.y, du[2] = qu.z;
  const bF = Oc(cF, du, Xu);
  FF.updateFloatsFrom("sunDir", bF.sunDir, 0, 3), FF.updateFloat("sunE", bF.sunE), FF.updateFloatsFrom("inScatterR", bF.inScatterR, 0, 3), FF.updateFloatsFrom("inScatterM", bF.inScatterM, 0, 3), FF.updateFloatsFrom("extinctionBeta", bF.extinctionBeta, 0, 3), FF.updateFloat("sunsetMix", bF.sunsetMix), FF.updateFloat("sunDiscE", bF.sunDiscE), FF.updateFloat("mieScale", bF.mieScale), FF.updateFloat("mieBase", bF.mieBase), FF.updateFloat("mieSlope", bF.mieSlope)
}

function Ou(FF, cF) {
  const IF = cF.fogEnabled && 0 !== cF.fogMode ? 1 : 0,
    KF = cF.fogColour;
  FF.updateFloat3("fogColour", KF[0] * IF, KF[1] * IF, KF[2] * IF), FF.updateFloatsFrom("skyLightColour", cF.skyLightColour, 0, 3), FF.updateFloatsFrom("ambientLightColour", cF.ambientLightColour, 0, 3);
  const sF = cF.cAF;
  FF.updateFloat("sunOpacity", sF[0]), FF.updateFloat("moonOpacity", sF[1]), FF.updateFloat("starOpacity", sF[2])
}

function Uu(FF, cF) {
  const IF = lu;
  IF[0] = cF.far, IF[5] = cF.far, IF[10] = cF.far, IF[15] = 1;
  const KF = FF.infiniteDistance;
  for (let sF = 0; sF < 3; sF++) IF[12 + sF] = FF.position[sF] + (KF ? cF.worldMatrix[12 + sF] : 0);
  return lu
}
var hu;
const mu = "earth-sky-lut",
  nu = new WeakMap;

function Zu(FF) {
  let cF = nu.get(FF);
  if (!cF) {
    const IF = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    cF = {
      view: FF.createTexture({
        label: mu,
        size: [...gc],
        format: "rgba16float",
        usage: IF
      }).createView(),
      sampler: FF.createSampler({
        label: mu,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, nu.set(FF, cF)
  }
  return cF
}

function ju() {
  const {
    lookup: FF,
    lookupSampler: cF
  } = Tc.z, IF = GPUShaderStage.FRAGMENT;
  return [{
    binding: FF,
    visibility: IF,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: cF,
    visibility: IF,
    sampler: {
      type: "filtering"
    }
  }]
}

function Nu(FF) {
  const {
    view: cF,
    sampler: IF
  } = Zu(FF), {
    lookup: KF,
    lookupSampler: sF
  } = Tc.z;
  return [{
    binding: KF,
    resource: cF
  }, {
    binding: sF,
    resource: IF
  }]
}
const wu = [...new Set((null !== (hu = NA().match(/\bsky\.\w+/g)) && void 0 !== hu ? hu : []).map((FF => FF.slice(4))))].map((FF => fA.slots.get(FF)));
class Eu {
  constructor(FF, cF) {
    this.device = FF, this.handle = {}, this.drawn = new Float32Array(fA.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const IF = Zu(FF);
    this.target = IF.view, cF.bindEngineTexture(this.handle, IF), this.layout = FF.createBindGroupLayout({
      label: mu,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(FF, cF) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: IF
    } = this;
    if (wu.every((cF => {
        let {
          offset: KF,
          floats: sF
        } = cF;
        for (let AF = KF; AF < KF + sF; AF++)
          if (FF[AF] !== IF[AF]) return !1;
        return !0
      }))) return;
    let KF = this.groups.get(cF);
    KF || (KF = this.device.createBindGroup({
      label: mu,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: cF
        }
      }]
    }), this.groups.set(cF, KF)), this.pending = {
      data: FF,
      group: KF
    }
  }
  encode(FF) {
    const {
      pending: cF,
      pipeline: IF
    } = this;
    if (!cF || !IF) return;
    this.pending = null, this.drawn.set(cF.data.subarray(0, this.drawn.length));
    const KF = FF.beginRenderPass({
      label: mu,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    KF.setPipeline(IF), KF.setBindGroup(0, cF.group), KF.draw(3), KF.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const FF = this.device.createShaderModule({
      label: mu,
      code: NA()
    });
    this.device.createRenderPipelineAsync({
      label: mu,
      layout: this.device.createPipelineLayout({
        label: mu,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: FF,
        entryPoint: "vs"
      },
      fragment: {
        module: FF,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((FF => {
      this.pipeline = FF
    }), (FF => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", FF), rc(this.device, "mesh", mu, FF)
    }))
  }
}
var gu = IF(40522),
  Wu = IF(40381);
const vu = new Float64Array(9),
  Fi = new Float64Array(3),
  ci = new Float64Array(4);

function Ii(FF, cF) {
  return vu[3 * FF] * vu[3 * cF] + vu[3 * FF + 1] * vu[3 * cF + 1] + vu[3 * FF + 2] * vu[3 * cF + 2]
}

function Ki(FF, cF, IF) {
  return Fi[FF] * Fi[cF] - Ii(FF, cF) / IF
}

function si(FF, cF, IF, KF, sF) {
  const AF = Math.sqrt(cF * cF - FF * IF),
    uF = Math.floor((cF - AF) / IF) - 2,
    iF = Math.ceil((cF + AF) / IF) + 2,
    bF = IF > 0 && uF <= iF;
  ci[sF] = bF ? Math.min(Math.max(uF, 0), KF) : 0, ci[sF + 1] = bF ? Math.min(Math.max(iF, 0), KF) : KF
}

function Ai(FF, cF, IF, KF, sF, AF) {
  FF[4 * cF] = IF, FF[4 * cF + 1] = KF, FF[4 * cF + 2] = sF, FF[4 * cF + 3] = AF
}

function ui(FF, cF, IF, KF, sF) {
  const AF = cF;
  if (AF[1] || AF[3] || AF[4] || AF[7] || AF[12] || AF[13] || AF[15] || !(AF[0] && AF[5] && AF[11] && KF > 0 && sF > 0)) return !1;
  const uF = 1 / AF[11],
    iF = 2 / (AF[0] * KF),
    bF = -2 / (AF[5] * sF),
    oF = -(1 + AF[8] * uF) / AF[0],
    rF = (1 - AF[9] * uF) / AF[5];
  for (let zF = 0; zF < 3; zF++) vu[zF] = IF[zF] * iF, vu[3 + zF] = IF[4 + zF] * bF, vu[6 + zF] = IF[zF] * oF + IF[4 + zF] * rF + IF[8 + zF] * uF;
  const GF = Ii(2, 2),
    kF = Math.cos(FF.angle) * Math.sqrt(GF);
  if (!(kF > 0)) return !1;
  const QF = FF.uniform,
    YF = FF.screen;
  YF[0] = Ii(0, 0) / GF, YF[1] = 2 * Ii(0, 1) / GF, YF[2] = Ii(1, 1) / GF, YF[3] = 2 * Ii(0, 2) / GF, YF[4] = 2 * Ii(1, 2) / GF;
  for (let zF = 0; zF < 3; zF++) Fi[zF] = (vu[3 * zF] * QF[0] + vu[3 * zF + 1] * QF[1] + vu[3 * zF + 2] * QF[2]) / kF, YF[5 + zF] = Fi[zF];
  return function(FF, cF, IF, KF) {
    const sF = Ki(0, 0, FF),
      AF = Ki(0, 1, FF),
      uF = Ki(1, 1, FF),
      iF = Ki(0, 2, FF),
      bF = Ki(1, 2, FF),
      oF = Ki(2, 2, FF),
      rF = sF * uF - AF ** 2;
    si(uF * oF - bF ** 2, AF * bF - iF * uF, rF, cF, 0), si(sF * oF - iF ** 2, AF * iF - sF * bF, rF, IF, 2);
    const GF = ci[0],
      kF = ci[1],
      QF = ci[2],
      YF = ci[3];
    Ai(KF, 0, 0, 0, cF, QF), Ai(KF, 1, 0, YF, cF, IF - YF), Ai(KF, 2, 0, QF, GF, YF - QF), Ai(KF, 3, kF, QF, cF - kF, YF - QF), Ai(KF, 4, GF, QF, kF - GF, YF - QF)
  }(GF, KF, sF, FF.cut), FF.width = KF, FF.height = sF, !0
}
class ii {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function bi(FF, cF, IF, KF, sF) {
  const AF = FF[cF + 12] - IF[0],
    uF = FF[cF + 13] - IF[1],
    iF = FF[cF + 14] - IF[2],
    bF = Math.hypot(AF, uF, iF),
    oF = Math.hypot(FF[cF], FF[cF + 1], FF[cF + 2]),
    rF = Math.hypot(FF[cF + 4], FF[cF + 5], FF[cF + 6]);
  return bF > 0 && oF > 0 && rF > 0 && (sF.angle = Math.atan(Math.hypot(oF, rF) / (2 * bF)) + KF, sF.pad = KF, sF.ringTan = 1.6 * Math.min(oF, rF) / (2 * bF), sF.uniform[0] = AF / bF, sF.uniform[1] = uF / bF, sF.uniform[2] = iF / bF, sF.uniform[3] = Math.cos(sF.angle), !0)
}

function oi(FF, cF, IF) {
  const KF = Math.min(Math.abs(FF[0]) * cF, Math.abs(FF[5]) * IF) / 2;
  return KF > 0 ? Math.atan(1 / KF) : Math.PI / 2
}

function ri(FF, cF) {
  const IF = FF.angle + cF;
  return cF <= FF.pad && IF < Math.PI / 2 && Math.tan(IF) <= FF.ringTan
}

function Gi(FF, cF) {
  const IF = FF.uniform,
    KF = -Math.sin(FF.angle);
  for (let sF = 8; sF < 24; sF += 4)
    if (cF[sF] * IF[0] + cF[sF + 1] * IF[1] + cF[sF + 2] * IF[2] < KF) return !1;
  return !0
}
const ki = (FF, cF) => ({
    srcFactor: FF,
    dstFactor: cF,
    operation: "add"
  }),
  Qi = new WeakMap,
  Yi = {
    color: cu.color,
    alpha: ki("one", "one-minus-src-alpha")
  };
class zi {
  constructor() {
    this.geometry = (0, Wu.i)(function() {
      const FF = (0, gu.h)({
          width: 1,
          height: 1
        }),
        {
          positions: cF,
          normals: IF,
          uvs: KF,
          indices: sF
        } = FF,
        AF = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const uF of [1, 1.6])
        for (let sF = 0; sF < 4; sF++) cF.push(FF.positions[3 * sF] * uF, FF.positions[3 * sF + 1] * uF, 0), IF.push(0, 0, -1), KF.push((FF.uvs[2 * sF] - .5) * uF + .5, (FF.uvs[2 * sF + 1] - .5) * uF + .5), AF.push(1, 1, 1, 0);
      for (let uF = 0; uF < 4; uF++) {
        const FF = (uF + 1) % 4;
        sF.push(4 + uF, 8 + uF, 8 + FF, 4 + uF, 8 + FF, 4 + FF)
      }
      return {
        positions: cF,
        normals: IF,
        uvs: KF,
        indices: sF,
        named: {
          color: AF
        }
      }
    }()), this.cone = new ii, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new ii, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  qQ(FF, cF, IF) {
    this.projection.set(IF.projectionMatrix);
    const KF = oi(IF.projectionMatrix, IF.renderWidth, IF.renderHeight),
      sF = this.eye;
    for (let uF = 0; uF < 3; uF++) sF[uF] = IF.worldMatrix[12 + uF];
    this.width = IF.renderWidth, this.height = IF.renderHeight, this.sighted = null;
    let AF = null;
    for (const uF of FF) {
      const FF = uF.material.model,
        iF = uF.slotOffset / 4,
        bF = this.spare;
      if (null !== FF && void 0 !== FF && FF.skyBody && FF.alpha * cF[iF + 16] > 0 && (this.sighted ??= uF, bi(cF, iF, sF, KF, bF) && Gi(bF, IF.frustum) && ri(bF, KF))) {
        if (AF) return null;
        AF = uF, this.spare = this.cone, this.cone = bF, this.opaque = FF.alpha * cF[iF + 16] >= 1
      }
    }
    return AF && ui(this.cone, IF.projectionMatrix, IF.worldMatrix, IF.renderWidth, IF.renderHeight) ? AF : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(FF, cF, IF) {
    const KF = this.madeOf;
    return KF[0] === FF && KF[1] === cF && KF[2] === IF.program && KF[3] === IF.state || (KF.splice(0, 4, FF, cF, IF.program, IF.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(FF, cF) {
    (this.building ? cF && this.complete : this.warmOn.has(FF)) ? this.warmOn.add(FF): (this.warmOn.delete(FF), this.cold = !0)
  }
  secondKey(FF) {
    let cF = this.secondKeys.get(FF);
    return cF || (cF = {}, this.secondKeys.set(FF, cF)), cF
  }
  warm(FF) {
    for (const cF of FF) this.warmDraw(cF)
  }
  warmDraw(FF) {
    let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    FF ? cF.push(FF) : this.complete = !1
  }
  set(FF, cF, IF, KF, sF, AF, uF) {
    for (const iF of FF) iF === sF ? this.list.push(AF, uF) : this.list.push(iF === FF[0] ? cF : iF === IF ? KF : iF);
    this.twins.set(cF, FF[0]), this.needs.push(cF, FF[0]), KF && (this.twins.set(KF, IF), this.needs.push(KF, IF)), this.needs.push(AF, uF)
  }
  setNight(FF, cF, IF, KF) {
    this.list.push(FF[0], KF, cF);
    for (const sF of FF) sF !== FF[0] && sF !== cF && sF !== IF && this.list.push(sF);
    this.needs.push(FF[0], cF, KF)
  }
  draw(FF, cF) {
    if (0 === this.twins.size) return cF(this.list);
    const {
      cut: IF,
      width: KF,
      height: sF
    } = this.cone, AF = this.one;
    let uF = 0;
    for (const iF of this.list) {
      const bF = this.twins.get(iF);
      if (AF[0] = iF, bF) {
        for (let KF = 0; KF < IF.length; KF += 4) IF[KF + 2] > 0 && IF[KF + 3] > 0 && (FF.setScissorRect(IF[KF], IF[KF + 1], IF[KF + 2], IF[KF + 3]), AF[0] = KF < 16 ? bF : iF, uF += cF(AF));
        FF.setScissorRect(0, 0, KF, sF)
      } else uF += cF(AF)
    }
    return uF
  }
  fits(FF) {
    const {
      targetWidth: cF,
      targetHeight: IF
    } = FF;
    return cF === this.cone.width && IF === this.cone.height && ri(this.cone, oi(this.projection, cF, IF))
  }
  aheadOn(FF) {
    return this.ahead && FF.targetWidth === this.width && FF.targetHeight === this.height
  }
}
class Bi {
  constructor(FF, cF) {
    this.device = FF, this.resources = cF, this.version = 0, this.data = new Float32Array(iI.floats), this.ubo = new pu(iI.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(FF, cF, IF, KF) {
    var sF;
    if (! function(FF) {
        return !!FF && cI.c.some((cF => {
          var IF;
          return !(null === (IF = (0, dc.e)(FF.defineFor(cF))) || void 0 === IF || !IF.sky)
        }))
      }(KF)) return;
    const AF = this.ubo;
    let uF = oI;
    cF && (Hu(AF, cF, FF), Ou(AF, FF), AF.updateFloat4("fogInfos", FF.fogMode, FF.fogStart, FF.fogEnd, FF.fogDensity), AF.updateFloatsFrom("boxCentre", Uu(cF, FF), 12, 3), AF.updateFloat("boxHalf", FF.far / 2), uF = rI);
    let iF = null;
    !cF && IF && (iF = this.resources.boundTexture(IF), iF && (AF.updateMatrixFloats("cubeMatrix", IF.matrix), AF.updateFloat("cubeLevel", IF.level), AF.updateFloat("cubeOppositeZ", IF.invertZ ? 1 : 0), AF.updateFloat("cubeLuminance", "cube" === IF.source.kind && IF.source.luminance ? 1 : 0), uF = GI)), AF.updateFloatsFrom("clear", FF.clearColour, 0, 3), AF.updateFloat("kind", uF), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (sF = iF) && void 0 !== sF ? sF : this.standInCube())
  }
  entries() {
    var FF;
    const cF = Tc.z,
      IF = null !== (FF = this.cube) && void 0 !== FF ? FF : this.standInCube();
    return [{
      binding: cF.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: cF.cube,
      resource: IF.view
    }, {
      binding: cF.sampler,
      resource: IF.sampler
    }, ...Nu(this.device)]
  }
  bindCube(FF) {
    var cF;
    (null === (cF = this.cube) || void 0 === cF ? void 0 : cF.view) === FF.view && this.cube.sampler === FF.sampler || (this.cube = FF, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * iI.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const FF = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: FF.createView({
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
var Ji = IF(41799);
const Si = new WeakMap,
  Vi = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  ti = new WeakMap;

function Ri(FF) {
  let cF = ti.get(FF);
  if (!cF) {
    const IF = Tc.t,
      KF = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      sF = FF.createTexture({
        label: "shader-pack-noise",
        size: [IF, IF],
        format: "rgba8unorm",
        usage: KF
      });
    FF.queue.writeTexture({
      texture: sF
    }, (0, Tc.O)(), {
      bytesPerRow: 4 * IF
    }, [IF, IF]);
    const AF = FF.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    cF = {
      view: sF.createView(),
      sampler: AF
    }, ti.set(FF, cF)
  }
  return cF
}
const fi = {
  tile: new WeakMap,
  reach: new WeakMap
};

function Mi(FF, cF) {
  let IF = fi[cF].get(FF);
  if (!IF) {
    const KF = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [sF, AF] = "tile" === cF ? ["sky-cells", "r32float"] : ["sky-cell-reach", Ji.j.reach.format];
    IF = FF.createTexture({
      label: sF,
      size: [Ji.j.size, Ji.j.size],
      format: AF,
      usage: KF
    }).createView(), fi[cF].set(FF, IF)
  }
  return IF
}

function ei(FF) {
  return Mi(FF, "tile")
}

function Di(FF) {
  return Mi(FF, "reach")
}

function Li(FF) {
  return `${FF.depth?"-depth":""}${FF.sunShadow?"-shadow":""}${FF.shadowMask?"-mask":""}${FF.sky?"-sky":""}${FF.noise?"-noise":""}${FF.cells?"-cells":""}${"reach"===FF.cells?"-reach":""}`
}

function Ci(FF) {
  let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${FF.depth||cF&&FF.shadowMask?"terrain-":""}shader-pack-inputs${Li(FF)}`
}

function xi(FF, cF) {
  let IF = Si.get(FF);
  IF || (IF = new Map, Si.set(FF, IF));
  const KF = Li(cF);
  let sF = IF.get(KF);
  if (!sF) {
    const AF = [{
      binding: Tc.e,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: Tc.i
      }
    }, {
      binding: Tc.F,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (cF.depth && AF.push({
        binding: Tc.v,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), cF.sunShadow && AF.push(... function() {
        const FF = GPUShaderStage.FRAGMENT,
          cF = Tc.C;
        return [{
          binding: cF.uniform,
          visibility: FF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: cF.YQ,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: cF.special,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: cF.volume,
          visibility: FF,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: cF.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: cF.entities,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: cF.entityGrids,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), cF.shadowMask && AF.push({
        binding: Tc.D,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), cF.sky && AF.push(... function() {
        const FF = GPUShaderStage.FRAGMENT,
          cF = Tc.z;
        return [{
          binding: cF.uniform,
          visibility: FF,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * iI.floats
          }
        }, {
          binding: cF.cube,
          visibility: FF,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: cF.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }, ...ju()]
      }()), cF.noise && AF.push(... function() {
        const FF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: Tc.p.texture,
          visibility: FF,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: Tc.p.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }]
      }()), cF.cells) {
      const FF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      AF.push({
        binding: Ji.j.texture,
        visibility: FF,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === cF.cells && AF.push({
        binding: Ji.j.reach.texture,
        visibility: FF,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    sF = FF.createBindGroupLayout({
      label: Ci(cF),
      entries: AF
    }), IF.set(KF, sF)
  }
  return sF
}

function ai(FF) {
  return xi(FF, Vi)
}

function qi(FF, cF) {
  if (!cF) return !1;
  const IF = (0, dc.e)(FF);
  return !!IF && lK(IF, cF)
}

function Pi(FF) {
  var cF;
  return !(null === (cF = (0, dc.e)(FF)) || void 0 === cF || !cF.sky)
}

function Ti(FF) {
  var cF;
  return !(null === (cF = (0, dc.e)(FF)) || void 0 === cF || !cF.noise)
}

function di(FF) {
  const cF = (0, dc.e)(FF);
  return null !== cF && void 0 !== cF && cF.skyCellReach ? "reach" : !(null === cF || void 0 === cF || !cF.skyCells) && "tile"
}

function Xi(FF, cF) {
  let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!zs(cF)) return [];
  return [xi(FF, {
    depth: bs(cF.packVariant),
    sunShadow: qi(cF.packVariant, IF),
    shadowMask: KF,
    sky: Pi(cF.packVariant),
    noise: Ti(cF.packVariant),
    cells: di(cF.packVariant)
  })]
}
class yi {
  constructor(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = FF, this.sunShadow = IF, this.sky = KF, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(Tc.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = FF.createBuffer({
      label: "shader-pack-inputs",
      size: Tc.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const sF = (0, Tc.G)(cF);
    this.textures = FF.createBuffer({
      label: "shader-pack-textures",
      size: sF.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), FF.queue.writeBuffer(this.textures, 0, sF), this.bindGroup = FF.createBindGroup({
      label: "shader-pack-inputs",
      layout: ai(FF),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: Tc.e,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: Tc.F,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(FF, cF, IF) {
    (0, Tc.Q)(this.data, {
      seconds: FF.seconds(),
      lit: IF,
      renderOffset: FF.renderOffset(),
      sunDirection: FF.sunDirection(),
      eyePosition: cF,
      shadowDirection: FF.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(FF, cF) {
    var IF;
    let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const iF = cF ? this.sunShadow : null;
    if ((cF || KF) && !iF) throw new Error("A shader pack program binds sun shadows on a page without them");
    const bF = sF ? this.sky : null;
    if (sF && !bF) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!FF && !iF && !bF && !AF && !uF) return this.bindGroup;
    FF && this.depthView !== FF && (this.depthView = FF, this.forgetGroups((FF => FF.depth))), KF && this.maskView !== KF && (this.maskView = KF, this.forgetGroups((FF => !!FF.shadowMask))), bF && this.skyVersion !== bF.version && (this.skyVersion = bF.version, this.forgetGroups((FF => !!FF.sky)));
    const oF = (FF ? 1 : 0) | (iF ? 2 : 0) | (KF ? 4 : 0) | (bF ? 8 : 0) | (AF ? 16 : 0) | (uF ? 32 : 0) | ("reach" === uF ? 64 : 0);
    let rF = null === (IF = this.partsBindGroups[oF]) || void 0 === IF ? void 0 : IF.group;
    if (!rF) {
      const cF = {
          depth: !!FF,
          sunShadow: !!iF,
          shadowMask: !!KF,
          sky: sF,
          noise: AF,
          cells: uF
        },
        IF = this.entries();
      if (FF && IF.push({
          binding: Tc.v,
          resource: FF
        }), iF && IF.push(...iF.entries()), KF && IF.push({
          binding: Tc.D,
          resource: KF
        }), bF && IF.push(...bF.entries()), AF) {
        const {
          view: FF,
          sampler: cF
        } = Ri(this.device);
        IF.push({
          binding: Tc.p.texture,
          resource: FF
        }, {
          binding: Tc.p.sampler,
          resource: cF
        })
      }
      uF && IF.push({
        binding: Ji.j.texture,
        resource: ei(this.device)
      }), "reach" === uF && IF.push({
        binding: Ji.j.reach.texture,
        resource: Di(this.device)
      }), rF = this.device.createBindGroup({
        label: Ci(cF, !0),
        layout: xi(this.device, cF),
        entries: IF
      }), this.partsBindGroups[oF] = {
        parts: cF,
        group: rF
      }
    }
    return rF
  }
  forgetGroups(FF) {
    for (const [cF, IF] of this.partsBindGroups.entries()) IF && FF(IF.parts) && (this.partsBindGroups[cF] = void 0)
  }
  bind(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    FF.setBindGroup(Tc.h, this.bindGroupFor(cF, IF, KF, sF, AF, uF))
  }
}
const li = {
  name: "earthSky",
  uniqueId: -1
};
class Hi {
  constructor(FF, cF, IF) {
    this.meshes = FF, this.device = cF, this.resources = IF, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new zi, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const FF = this.skyPackVariant,
      cF = WA(FF),
      IF = this.meshes.programOnce(cF, cF, {
        ...Vi,
        noise: Ti(FF),
        cells: di(FF)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => vA(FF)));
    return IF && !IF.failed ? IF : this.plainEarthSky(!1)
  }
  plainEarthSky(FF) {
    return FF ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", vA(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", vA(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const FF = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(WA(this.skyPackVariant));
    return FF && !FF.failed ? FF.key : "earthSky"
  }
  pushEarthSky(FF, cF) {
    this.earthSkyLut ??= new Eu(this.device, this.resources);
    const IF = this.meshes.lists.skyDraws[0],
      KF = IF && function(FF) {
        var cF;
        const IF = FF.material.model,
          KF = null === IF || void 0 === IF ? void 0 : IF.reflectionTexture,
          sF = null === (cF = FF.unit) || void 0 === cF ? void 0 : cF.owner;
        if (null === IF || void 0 === IF || !IF.stars || !KF || "cube" !== KF.source.kind || !KF.source.luminance || KF.invertZ || !sF) return !1;
        return function(FF) {
          for (let cF = 0; cF < 16; cF++)
            if (FF[cF] !== (cF % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(KF.matrix) && sF.infiniteDistance && function(FF) {
          const cF = FF[0];
          return cF > 0 && FF[5] === cF && FF[10] === cF && 0 === FF[1] && 0 === FF[2] && 0 === FF[4] && 0 === FF[6] && 0 === FF[8] && 0 === FF[9]
        }(sF.getWorldMatrix().m) && !(IF.fogEnabled && sF.applyFog)
      }(IF) ? IF : null;
    let sF = null;
    if (KF) {
      const FF = KF.material.model.reflectionTexture;
      sF = this.starsAt ??= {
        cube: FF,
        brightness: 0
      }, sF.cube = FF, sF.brightness = function(FF, cF) {
        var IF, KF;
        const sF = FF.material.model;
        return sF.reflectionTexture.level * cF * sF.alpha * (null !== (IF = null === (KF = FF.unit) || void 0 === KF ? void 0 : KF.owner.visibility) && void 0 !== IF ? IF : 1)
      }(KF, cF)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(FF, KF, sF);
    const AF = !!sF && sF.brightness > 0,
      uF = this.earthSkyDraw(this.plainEarthSky(AF), FF, sF);
    if (!uF) return;
    this.placeEarthSky(uF, FF);
    const iF = this.meshes.compiling > 0 || !uF.inputs.pipeline;
    !AF && iF ? this.standIn(uF, this.plainEarthSky(!0), FF, sF) : iF && this.earthSkyStarless && this.standIn(uF, this.earthSkyStarless, FF, null), KF && this.meshes.lists.skyDraws.shift(), uF.warms = KF, this.meshes.lists.skyDraws.unshift(uF)
  }
  pushPackSky(FF, cF, IF) {
    const KF = this.packSkyProgram(),
      sF = KF.program.material.slots.has(eA),
      AF = cF && IF.brightness > 0 && sF ? this.starsProgram(!1) : null,
      uF = AF && this.earthSkyDraw(AF, FF, IF),
      iF = this.earthSkyDraw(KF, FF, null);
    if (!iF) return;
    this.placeEarthSky(iF, FF);
    const bF = uF && this.earthSkyDraw(KF, FF, null, !0);
    bF && (bF.slotOffset = uF.slotOffset = iF.slotOffset, bF.whileCompiling = iF, bF.needs = uF, uF.whileCompiling = cF, uF.needs = bF, this.meshes.lists.skyDraws[0] = uF), this.meshes.lists.skyDraws.unshift(bF || iF), sF && this.pushSkyBodyCover(FF, KF, bF ? uF : null, IF)
  }
  pushSkyBodyCover(FF, cF, IF, KF) {
    const sF = this.skyBodyCover,
      AF = this.meshes.lists.skyDraws,
      uF = sF.qQ(AF, this.meshes.meshSlots.data, this.meshes.view),
      iF = sF.sighted;
    if (!iF && !KF) return;
    if (this.coverProgram(cF), !uF) {
      if (iF && (sF.ahead = !0, sF.warming("ahead", cF, iF))) {
        if (sF.warmDraw(this.bodyCoverDraw(iF, iF.program, 2)), this.ringedProgram(iF)) {
          const AF = this.coverDraws(FF, cF, IF, KF, iF);
          sF.warm(IF ? AF : [AF[0], AF[2], AF[3]]), this.warmCoverGate(FF, cF, IF)
        }
        IF || this.warmDusk(FF, cF)
      }
      return
    }
    const bF = null !== IF && sF.opaque,
      oF = sF.warming(bF ? "once" : IF ? "pass" : "day", cF, uF);
    if (bF) {
      const iF = this.bodyCoverDraw(uF, uF.program, 2);
      return void(iF && (iF.count = 6, sF.setNight(AF, IF, uF, iF), oF && this.ringedProgram(uF) && (sF.warm(this.coverDraws(FF, cF, IF, KF, uF)), this.warmCoverGate(FF, cF, IF))))
    }
    const rF = this.coverDraws(FF, cF, IF, KF, uF),
      GF = rF[0],
      kF = rF[1],
      QF = rF[2],
      YF = rF[3];
    GF && QF && YF && (kF || !IF) && (GF.slotOffset = AF[0].slotOffset, kF && (kF.slotOffset = GF.slotOffset), sF.set(AF, GF, IF, kF, uF, QF, YF), oF && (sF.warmDraw(this.bodyCoverDraw(uF, uF.program, 2)), this.warmCoverGate(FF, cF, IF))), oF && !IF && (sF.ahead ||= !this.ringedProgram(uF), this.warmDusk(FF, cF))
  }
  warmCoverGate(FF, cF, IF) {
    const KF = this.coverProgram(cF);
    this.skyBodyCover.warmDraw(KF && this.earthSkyDraw(KF, FF, null, null === IF, this.skyBodyCover.cone.screen))
  }
  warmDusk(FF, cF) {
    const IF = this.skyBodyCover;
    IF.warmDraw(this.earthSkyDraw(this.starsProgram(!1), FF, null), IF.dusk), IF.warmDraw(this.earthSkyDraw(this.starsProgram(!0), FF, null, !1, IF.cone.screen), IF.dusk), IF.warmDraw(this.earthSkyDraw(cF, FF, null, !0), IF.dusk)
  }
  coverDraws(FF, cF, IF, KF, sF) {
    const AF = this.coverProgram(cF),
      uF = this.skyBodyCover.cone.screen,
      iF = this.coverMade;
    iF[0] = AF && this.earthSkyDraw(AF, FF, null, null !== IF, uF), iF[1] = IF && this.earthSkyDraw(this.starsProgram(!0), FF, KF, !1, uF);
    const bF = this.ringedProgram(sF);
    return iF[2] = bF && this.bodyCoverDraw(sF, bF, 0), iF[3] = bF && iF[2] && this.bodyCoverDraw(sF, bF, 1), iF
  }
  coverProgram(FF) {
    var cF;
    if ((null === (cF = this.covered) || void 0 === cF ? void 0 : cF[0]) !== FF) {
      const cF = this.meshes.programOnce(`${FF.key}-cover`, `${FF.key}-cover`, FF.packParts, "the sky's cover of the sun and moon", (() => vA(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [FF, cF], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(FF) {
    return FF ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Fu(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Fu(), "earthSky")
  }
  ringedProgram(FF) {
    const cF = this.ringedPrograms.get(FF.program);
    if (void 0 !== cF) return cF;
    const IF = this.meshes.drawDefines.drawStates.get(FF.unit);
    if (!IF) return null;
    const KF = IF.defines,
      sF = {
        ...KF,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      AF = KF.ALPHABLEND && !(KF.ALPHATEST || KF.VERTEXCOLOR || KF.INSTANCES || KF.PREMULTIPLYALPHA) ? this.meshes.programWithModel(IF.model, sF, Gu(ru(sF))) : null;
    return this.ringedPrograms.set(FF.program, AF), AF
  }
  bodyCoverDraw(FF, cF, IF) {
    const KF = this.skyBodyCover.geometry,
      sF = FF.material.model,
      AF = this.meshes.modelInstance(sF, cF),
      uF = AF.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(FF.unit.owner.vN(), AF, sF, this.meshes.view),
      iF = 1 === IF ? this.skyBodyCover.secondKey(AF) : AF,
      bF = this.meshes.bindMaterial(AF, uF) && this.meshes.vertexInputs(iF, KF, "skyBodyCover", cF, KF),
      oF = this.resources.modelIndex(KF),
      rF = this.resources.gpuBuffer(oF);
    if (!bF || !rF) return null;
    const GF = this.meshes.makeDraw(cF, bF, function(FF) {
      let cF = Qi.get(FF);
      if (!cF) {
        const IF = ki("dst-alpha", "one-minus-dst-alpha");
        cF = [{
          ...FF,
          key: `${FF.key}|cover-body1`,
          blend: ki("zero", "one"),
          blendAlpha: ki("zero", "src-alpha")
        }, {
          ...FF,
          key: `${FF.key}|cover-body2`,
          blend: IF,
          blendAlpha: ki("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...FF,
          key: `${FF.key}|cover-night`,
          blend: IF,
          blendAlpha: ki("zero", "zero"),
          canvasAlphaOne: !0
        }], Qi.set(FF, cF)
      }
      return cF
    }(FF.state)[IF], AF, 1);
    return GF.indexBuffer = rF, GF.indexFormat = this.resources.indexFormat(oF), GF.count = 30, GF.slotOffset = FF.slotOffset, GF
  }
  placeEarthSky(FF, cF) {
    this.earthSkyLut.update(FF.material.data, FF.material.buffer);
    const IF = Uu(cF, this.meshes.view);
    FF.slotOffset = this.meshes.writeMeshSlot(IF, 1), FF.whileCompiling = null, FF.warms = null
  }
  standIn(FF, cF, IF, KF) {
    const sF = cF === FF.program ? null : this.earthSkyDraw(cF, IF, KF);
    sF && (sF.slotOffset = FF.slotOffset, sF.whileCompiling = sF.needs = sF.warms = null, FF.whileCompiling = sF)
  }
  earthSkyDraw(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const AF = KF ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let uF = AF.get(FF);
    uF || (uF = this.meshes.newMaterialInstance(li, null, FF), uF.ubo.setTexture(nA.name, this.earthSkyLut.handle), AF.set(FF, uF)), Hu(uF.ubo, cF, this.meshes.view), sF && uF.ubo.updateFloatsFrom(CA, sF, 0, 8), "earthSky" === FF.kind ? (uF.ubo.updateFloat("stars", IF ? IF.brightness : 0), uF.ubo.setTexture(pA.name, IF ? IF.cube : this.noStarsCube())) : (Ou(uF.ubo, this.meshes.view), uF.ubo.updateFloat(eA, KF ? 1 : 0));
    const iF = this.meshes.vertexInputs(uF, li, "earthSky", FF, null);
    if (FF.failed || !iF || !this.meshes.bindMaterial(uF, !1)) return null;
    let bF = iF.state;
    if (!bF)
      if (bF = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), FF === this.earthSkyStarsOnly || FF === this.earthSkyStarsCover) {
        const {
          color: cF,
          alpha: IF
        } = FF === this.earthSkyStarsOnly ? cu : Yi;
        bF = {
          ...bF,
          key: `${bF.key}|stars`,
          blend: cF,
          blendAlpha: IF
        }
      } else KF && (bF = {
        ...bF,
        key: `${bF.key}|open`,
        gateOpen: !0
      });
    const oF = this.meshes.makeDraw(FF, iF, bF, uF, 1);
    return oF.count = SA.length, oF
  }
  noStarsCube() {
    if (!this.noStars) {
      const FF = "earth-sky-no-stars",
        cF = this.device.createTexture({
          label: FF,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: cF.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: FF
        })
      })
    }
    return this.noStars
  }
}
const Oi = "sky-cells",
  Ui = new WeakMap;

function mi(FF, cF) {
  return FF.createBindGroupLayout({
    label: Oi,
    entries: cF
  })
}
class ni {
  constructor(FF) {
    this.device = FF, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const cF = GPUShaderStage.COMPUTE,
      {
        out: IF
      } = Ji.j.bindings,
      KF = mi(FF, [{
        binding: IF,
        visibility: cF,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      sF = mi(FF, [{
        binding: Tc.e,
        visibility: cF,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: Tc.p.texture,
        visibility: cF,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: Tc.p.sampler,
        visibility: cF,
        sampler: {
          type: "filtering"
        }
      }]),
      AF = mi(FF, []);
    this.layout = FF.createPipelineLayout({
      label: Oi,
      bindGroupLayouts: [KF, AF, AF, sF]
    });
    const uF = FF.createBuffer({
        label: Oi,
        size: Tc.i,
        usage: GPUBufferUsage.UNIFORM
      }),
      iF = Ri(FF);
    this.groups = {
      own: FF.createBindGroup({
        label: Oi,
        layout: KF,
        entries: [{
          binding: IF,
          resource: ei(FF)
        }]
      }),
      empty: FF.createBindGroup({
        label: Oi,
        layout: AF,
        entries: []
      }),
      pack: FF.createBindGroup({
        label: Oi,
        layout: sF,
        entries: [{
          binding: Tc.e,
          resource: {
            buffer: uF
          }
        }, {
          binding: Tc.p.texture,
          resource: iF.view
        }, {
          binding: Tc.p.sampler,
          resource: iF.sampler
        }]
      })
    }
  }
  update(FF) {
    var cF, IF;
    const KF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.skyCellsCodeId()) && void 0 !== cF ? cF : 0;
    this.readsReach = 0 !== KF && !0 === (null === FF || void 0 === FF ? void 0 : FF.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), KF !== this.codeId && (this.codeId = KF, this.pipeline = null, this.failed = !1, 0 === KF || this.baked || this.build(KF));
    const sF = this.baked ? null : this.pipeline;
    (sF || (this.baked || this.failed) && this.reachDue && null !== (IF = this.reach) && void 0 !== IF && IF.pipeline) && this.submit(sF), Ui.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var FF;
    return this.readsReach && this.reached !== this.tile && !(null !== (FF = this.reach) && void 0 !== FF && FF.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(FF) {
    var cF;
    const {
      own: IF,
      empty: KF,
      pack: sF
    } = this.groups, AF = this.device.createCommandEncoder({
      label: Oi
    }), uF = AF.beginComputePass({
      label: Oi
    });
    FF && (uF.setPipeline(FF), uF.setBindGroup(0, IF), uF.setBindGroup(1, KF), uF.setBindGroup(2, KF), uF.setBindGroup(Tc.h, sF), uF.dispatchWorkgroups(Ji.j.workgroups, Ji.j.workgroups), this.tile = this.codeId);
    const iF = this.reachDue ? null === (cF = this.reach) || void 0 === cF ? void 0 : cF.pipeline : null;
    iF && (uF.setPipeline(iF), uF.setBindGroup(0, this.reach.group), uF.dispatchWorkgroups(Ji.j.reach.workgroups, Ji.j.reach.workgroups), this.reached = this.tile), uF.end(), this.device.queue.submit([AF.finish()])
  }
  build(FF) {
    const cF = (0, dc.e)(FF).code,
      IF = this.device.createShaderModule({
        label: Oi,
        code: (0, Tc.K)() + cF + Ji.d
      }),
      KF = Ji.j.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Oi}-${KF}`,
      layout: this.layout,
      compute: {
        module: IF,
        entryPoint: KF
      }
    }).then((cF => {
      this.codeId === FF && (this.pipeline = cF)
    }), (cF => {
      this.codeId === FF && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", cF), rc(this.device, "mesh", Oi, cF))
    }))
  }
  buildReach() {
    const {
      bindings: FF,
      entry: cF
    } = Ji.j.reach, IF = GPUShaderStage.COMPUTE, KF = mi(this.device, [{
      binding: FF.values,
      visibility: IF,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: FF.out,
      visibility: IF,
      storageTexture: {
        access: "write-only",
        format: Ji.j.reach.format
      }
    }]), sF = [{
      binding: FF.values,
      resource: ei(this.device)
    }, {
      binding: FF.out,
      resource: Di(this.device)
    }], AF = {
      group: this.device.createBindGroup({
        label: Oi,
        layout: KF,
        entries: sF
      }),
      pipeline: null,
      failed: !1
    }, uF = this.device.createShaderModule({
      label: `${Oi}-reach`,
      code: Ji.g
    }), iF = this.device.createPipelineLayout({
      label: `${Oi}-reach`,
      bindGroupLayouts: [KF]
    });
    return this.device.createComputePipelineAsync({
      label: `${Oi}-${cF}`,
      layout: iF,
      compute: {
        module: uF,
        entryPoint: cF
      }
    }).then((FF => {
      AF.pipeline = FF
    }), (FF => {
      AF.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", FF), rc(this.device, "mesh", `${Oi}-reach`, FF)
    })), AF
  }
}
const Zi = 64;
class ji {
  constructor(FF, cF, IF, KF) {
    this.device = FF, this.layout = cF, this.frameBuffer = IF, this.label = KF, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(FF) {
    if (FF * Zi <= this.data.length) return !1;
    let cF = 2 * this.data.length;
    for (; FF * Zi > cF;) cF *= 2;
    const IF = new Float32Array(cF);
    return IF.set(this.data), this.data = IF, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const sF = this.data,
      AF = FF * Zi;
    let uF = sF[AF + 16] !== IF;
    for (let iF = 0; iF < 16 && !uF; iF++) uF = sF[AF + iF] !== cF[KF + iF];
    if (uF) {
      for (let FF = 0; FF < 16; FF++) sF[AF + FF] = cF[KF + FF];
      sF[AF + 16] = IF
    }
    return uF
  }
  upload(FF, cF) {
    this.device.queue.writeBuffer(this.buffer, FF * Zs, this.data, FF * Zi, (cF - FF) * Zi)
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

function Ni(FF) {
  return FF.gpu[LF.f.lite] ??= FF.materials.map(((cF, IF) => ({
    parts: FF,
    range: IF,
    owner: FF.owner
  })))
}

function wi(FF) {
  var cF, IF, KF;
  return null !== (cF = null !== (IF = null === (KF = FF.parts.materials[FF.range]) || void 0 === KF ? void 0 : KF.mirror) && void 0 !== IF ? IF : FF.owner.material) && void 0 !== cF ? cF : null
}
const Ei = ["opaque", "alphaTest", "transparent", "text"];

function gi(FF) {
  for (const cF of Ei) FF[cF].units.length = 0, FF[cF].rows.length = 0
}
class Wi {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, qc.b)("Lite: ")
  }
  attach(FF, cF) {
    this.model = FF, this.mirror = cF
  }
  get worlds() {
    return this.model.nodes.NG
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(FF) {
    return this.groups.get(FF)
  }
  forEachGroup(FF) {
    this.groups.forEach(FF)
  }
  forEachSelected(FF) {
    for (const [cF, IF] of this.groups)
      for (const KF of Ei)
        for (const sF of IF[KF].units) FF(sF.owner, "text" === KF ? "transparent" : KF, cF)
  }
  select(FF, cF) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(gi);
    const {
      model: IF,
      mirror: KF
    } = this;
    if (!IF || !KF || !FF) return;
    this.rows.length < IF.nodes.capacity && (this.rows = new Int32Array(IF.nodes.capacity));
    const sF = this.rows,
      AF = IF.meshes;
    for (let iF = 0; iF < AF.looseCount; iF++) {
      const FF = AF.loose[iF],
        IF = KF.nodes[FF];
      IF && !IF.isBlocked && IF.isEnabled() && !IF.HG.hasAZeroComponent && AF.selects(FF, cF.frustum) && (this.activate(IF, FF), this.selectedCount++)
    }
    const uF = AF.selectTextPlanes(cF.frustum, sF);
    for (let iF = 0; iF < uF; iF++) {
      const cF = sF[iF],
        AF = KF.nodes[cF],
        uF = IF.meshes.parts[cF];
      if (!AF.isVisible || !(AF.visibility > 0) || 0 === (AF.layerMask & FF.layerMask) || !uF) continue;
      const bF = this.groupOf(IF.meshes.layer[cF]).text;
      for (const FF of Ni(uF)) bF.units.push(FF), bF.rows.push(cF);
      this.selectedCount++
    }
  }
  instanceBatch(FF) {
    const cF = this.batchOf(FF);
    return cF.dispatched || (cF.dispatched = cF.renderSelf = !0, cF.row = this.rowOf(FF)), cF
  }
  rowOf(FF) {
    return FF.row
  }
  activate(FF, cF) {
    if (!FF.Gw) {
      const IF = FF;
      if (IF.noF) {
        const FF = this.batchOf(IF);
        FF.dispatched = !0, FF.renderSelf = !0, FF.row = cF
      }
      return void this.dispatch(IF, cF, cF)
    }
    const IF = FF,
      KF = IF.ZoF;
    if (KF._getWorldMatrixDeterminant() >= 0 !== IF._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${KF.name}`, `A mirrored InstancedMesh of ${KF.name} is not drawn yet`);
    const sF = this.batchOf(KF);
    sF.instances.push(IF), sF.rows.push(cF), sF.dispatched || (sF.dispatched = !0, this.dispatch(KF, cF, this.rowOf(KF)))
  }
  batchOf(FF) {
    let cF = this.batches.get(FF);
    return cF || (cF = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(FF, cF)), cF.frame !== this.frame && (cF.frame = this.frame, cF.dispatched = !1, cF.renderSelf = !1, cF.instances.length = 0, cF.rows.length = 0), cF
  }
  dispatch(FF, cF, IF) {
    const {
      layer: KF,
      parts: sF
    } = this.model.meshes;
    if (!sF[cF]) return;
    const AF = this.groupOf(KF[cF]),
      uF = FF;
    for (const iF of Ni(sF[cF])) {
      const FF = wi(iF);
      if (!FF) continue;
      const cF = FF.needAlphaBlendingForMesh(uF) ? AF.transparent : FF.needAlphaTestingForMesh(uF) ? AF.alphaTest : AF.opaque;
      cF.units.push(iF), cF.rows.push(IF)
    }
  }
  groupOf(FF) {
    let cF = this.groups.get(FF);
    return cF || (cF = {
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
    }, this.groups.set(FF, cF)), cF
  }
}

function vi(FF) {
  FF.opaque.length = 0, FF.transparent.length = 0
}
class Fb {
  constructor() {
    this.nu = new Map, this.enabled = [], this.groups = new Map, this.SG = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(FF) {
    if (this.nu.has(FF)) return;
    const cF = {
      mesh: FF,
      observer: FF.onEffectiveEnabledStateChangedObservable.add((FF => {
        this.pR(cF, FF)
      })),
      index: -1,
      steady: null
    };
    this.nu.set(FF, cF), this.pR(cF, FF.isEnabled())
  }
  remove(FF) {
    const cF = this.nu.get(FF);
    cF && (cF.observer.remove(!0), this.pR(cF, !1), this.nu.delete(FF))
  }
  dropSteady() {
    for (const FF of this.nu.values()) FF.steady = null
  }
  base(FF) {
    return this.nu.get(FF)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      nu: this.nu.size
    }
  }
  forEachSelected(FF) {
    for (const [cF, IF] of this.groups) {
      for (const KF of IF.opaque) FF(KF.owner, "opaque", cF);
      for (const KF of IF.transparent) FF(KF.owner, "transparent", cF)
    }
    for (const cF of this.SG) FF(cF.mesh, "opaque", 0)
  }
  group(FF) {
    return this.groups.get(FF)
  }
  forEachGroup(FF) {
    this.groups.forEach(FF)
  }
  select(FF, cF) {
    if (this.drawn = 0, this.selected = 0, this.SG.length = 0, this.groups.forEach(vi), !FF) return;
    const IF = this.enabled;
    for (let KF = 0; KF < IF.length; KF++) {
      const sF = IF[KF];
      if (sF.steady && cF(sF, FF)) {
        this.selected++, this.SG.push(sF);
        continue
      }
      const AF = sF.mesh;
      if (AF.isBlocked || AF.HG.hasAZeroComponent) continue;
      if (!AF.isVisible || AF.visibility <= 0 || 0 === (AF.layerMask & FF.layerMask)) continue;
      if (AF.noF) {
        this.warned.has(AF.name) || (this.warned.add(AF.name), console.warn(`Lite: thin instance base ${AF.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: uF
      } = AF;
      if (!uF) continue;
      AF.computeWorldMatrix(), this.selected++;
      const iF = this.listsFor(AF.renderingGroupId);
      for (const FF of Ni(uF)) {
        const cF = wi(FF);
        cF && (cF.needAlphaBlendingForMesh(AF) ? iF.transparent.push(FF) : iF.opaque.push(FF))
      }
    }
  }
  pR(FF, cF) {
    if (cF === FF.index >= 0) return;
    FF.steady = null;
    const IF = this.enabled;
    if (cF) FF.index = IF.length, IF.push(FF);
    else {
      const cF = IF.pop();
      cF !== FF && (IF[FF.index] = cF, cF.index = FF.index), FF.index = -1
    }
  }
  listsFor(FF) {
    let cF = this.groups.get(FF);
    return cF || (cF = {
      opaque: [],
      transparent: []
    }, this.groups.set(FF, cF)), cF
  }
}
var cb = IF(42812);
class Ib {
  constructor() {
    this.bundle = null, this.stale = !0, this.nu = new Set
  }
}
class Kb {
  constructor(FF, cF, IF) {
    this.device = FF, this.slots = cF, this.host = IF, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new Ib, this.WU = new Ib, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Iu, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = FF => {
      FF.seen !== this.frame && (FF.draw && (FF.draw = null, this.args[5 * FF.slot + 1] = 0, this.argsDirty = !0, this.WU.stale ||= FF.WU), this.frame - FF.seen > 120 && (this.records.delete(FF.unit), this.freeSlots.push(FF.slot), FF.recorded && (this.bundleOf(FF).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(FF) {
      var cF, IF;
      let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (cF = null === (IF = globalThis.navigator) || void 0 === IF ? void 0 : IF.userAgent) && void 0 !== cF ? cF : "";
      const sF = FF.adapterInfo;
      return "intel" === (null === sF || void 0 === sF ? void 0 : sF.vendor) && "gen-12lp" === sF.architecture && KF.includes("Windows")
    }(FF), (0, cb.C)(this.direct)
  }
  cL() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, cb.C)(this.directThisFrame)
  }
  add(FF, cF, IF, KF) {
    let sF = this.records.get(FF);
    return sF || (sF = this.createRecord(FF), this.records.set(FF, sF)), sF.recorded && Ab(sF, cF) || (this.bundleOf(sF).stale = !0), this.place(sF, cF, IF, KF), sF
  }
  bundleOf(FF) {
    return FF.WU ? this.WU : this.main
  }
  addAgain(FF, cF, IF, KF) {
    FF.recorded || (this.bundleOf(FF).stale = !0), this.place(FF, cF, IF, KF)
  }
  place(FF, cF, IF, KF) {
    FF.seen = this.frame, FF.WU && null === FF.draw && (this.WU.stale = !0), FF.draw = cF, this.drawn++, IF && this.slots.write(FF.slot, IF, KF) && (this.slotsFrom = Math.min(this.slotsFrom, FF.slot), this.slotsTo = Math.max(this.slotsTo, FF.slot));
    const sF = this.args,
      AF = 5 * FF.slot;
    sF[AF] === cF.count && sF[AF + 1] === cF.instances && sF[AF + 2] === cF.first || (sF[AF] = cF.count, sF[AF + 1] = cF.instances, sF[AF + 2] = cF.first, this.argsDirty = !0, this.WU.stale ||= FF.WU)
  }
  lG() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(FF) {
    for (const cF of this.records.values()) cF.draw && cF.seen === this.frame && !cF.WU && FF(cF.draw, this.slots.data, cF.slot * Zs / 4)
  }
  resourceDestroyed(FF) {
    this.main.stale ||= this.main.nu.has(FF), this.WU.stale ||= this.WU.nu.has(FF)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.WU.stale = !0
  }
  execute(FF, cF, IF) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(FF, cF, IF, "direct"), this.drawn;
    const KF = this.host.sceneGroup(cF);
    if (!KF) return this.main.bundle = null, this.WU.bundle = null, this.recordedSceneGroup = null, this.encode(FF, cF, IF, "direct"), this.drawn;
    this.recordedTarget === IF && this.recordedSceneGroup === KF || (this.recordedTarget = IF, this.recordedSceneGroup = KF, this.main.stale = !0, this.WU.stale = !0);
    const sF = this.main,
      AF = this.WU;
    let uF = !1;
    !sF.stale && sF.bundle || (sF.bundle = this.record(cF, IF, KF, "indirect"), uF = !0);
    const iF = (0, cb.j)();
    return (AF.stale || this.rangedEpoch !== iF) && (this.rangedEpoch = iF, AF.bundle = this.drawsRanged() ? this.record(cF, IF, KF, "WU") : this.noRangedBundle(), uF = !0), uF && (this.bundles = AF.bundle ? [sF.bundle, AF.bundle] : [sF.bundle]), FF.executeBundles(this.bundles), FF.setBindGroup(0, KF), this.drawn
  }
  record(FF, cF, IF, KF) {
    const sF = this.device.createRenderBundleEncoder({
      label: "WU" === KF ? "thin-bases-ranged" : "thin-bases",
      colorFormats: FF._colorFormat ? [FF._colorFormat] : [],
      depthStencilFormat: FF._depthStencilFormat,
      sampleCount: FF._sampleCount
    });
    return sF.setBindGroup(0, IF), this.encode(sF, FF, cF, KF), sF.finish()
  }
  noRangedBundle() {
    for (const FF of this.records.values()) FF.WU && (FF.recorded = !1);
    return this.WU.nu.clear(), this.WU.stale = !1, null
  }
  drawsRanged() {
    for (const FF of this.records.values())
      if (FF.WU && FF.draw) return !0;
    return !1
  }
  encode(FF, cF, IF, KF) {
    const sF = [];
    for (const bF of this.records.values()) "direct" !== KF && bF.WU !== ("WU" === KF) || (bF.recorded = !1, bF.draw && sF.push(bF));
    sF.sort(ub);
    const AF = "direct" === KF ? null : "WU" === KF ? this.WU : this.main;
    null === AF || void 0 === AF || AF.nu.clear(), this.binder.reset();
    let uF = !1;
    for (const bF of sF) {
      var iF;
      const sF = bF.draw,
        oF = this.host.pipelineFor(sF, cF, IF);
      if (!oF) {
        this.host.pipelineCompiling(sF, IF) ? uF = !0 : AF && this.keep(bF, sF, AF.nu);
        continue
      }
      let rF;
      if (bF.WU && "indirect" !== KF) {
        const FF = bF.unit.owner;
        rF = "direct" === KF && (0, cb.s)(FF) || (0, cb.l)(FF) || void 0
      }
      if (AF && this.keep(bF, sF, AF.nu), 0 === (null === (iF = rF) || void 0 === iF ? void 0 : iF.count)) continue;
      this.binder.bind(FF, sF, oF, this.slots.bindGroup, bF.slot * Zs);
      const GF = 5 * bF.slot;
      if ("indirect" === KF) {
        sF.indexBuffer ? FF.drawIndexedIndirect(this.argsBuffer, 4 * GF) : FF.drawIndirect(this.argsBuffer, 4 * GF);
        continue
      }
      const kF = this.args;
      rF ? sb(FF, null !== sF.indexBuffer, kF, GF, rF) : sF.indexBuffer ? FF.drawIndexed(kF[GF], kF[GF + 1], kF[GF + 2], 0, 0) : FF.draw(kF[GF], kF[GF + 1], kF[GF + 2], 0)
    }
    AF && (AF.stale = uF)
  }
  keep(FF, cF, IF) {
    FF.recorded = !0, FF.pipelineKey = cF.pipelineKey, FF.materialGroup = cF.material.bindGroup, FF.vertexBuffers.length = 0, FF.vertexBuffers.push(...cF.vertexBuffers), FF.vertexOffsets = cF.vertexOffsets, FF.indexBuffer = cF.indexBuffer, FF.indexFormat = cF.indexFormat;
    for (const KF of cF.vertexBuffers) IF.add(KF);
    cF.indexBuffer && IF.add(cF.indexBuffer), IF.add(cF.material.buffer);
    for (const KF of cF.material.bound) KF && IF.add(KF)
  }
  createRecord(FF) {
    let cF = this.freeSlots.pop();
    return void 0 === cF && (cF = this.slotCount++, this.grow()), {
      unit: FF,
      slot: cF,
      WU: void 0 !== (0, cb.l)(FF.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.WU.stale = !0), 5 * this.slotCount > this.args.length) {
      const FF = new Uint32Array(2 * this.args.length);
      FF.set(this.args), this.args = FF, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function sb(FF, cF, IF, KF, sF) {
  const AF = IF[KF + 1],
    uF = sF.data;
  for (let iF = 0; iF < sF.count; iF++) {
    const sF = Math.min(uF[2 * iF], AF),
      bF = Math.min(uF[2 * iF + 1], AF - sF);
    0 !== bF && (cF ? FF.drawIndexed(IF[KF], bF, IF[KF + 2], 0, sF) : FF.draw(IF[KF], bF, IF[KF + 2], sF))
  }
}

function Ab(FF, cF) {
  if (FF.pipelineKey !== cF.pipelineKey || FF.materialGroup !== cF.material.bindGroup || FF.indexBuffer !== cF.indexBuffer || FF.indexFormat !== cF.indexFormat || FF.vertexOffsets !== cF.vertexOffsets || FF.vertexBuffers.length !== cF.vertexBuffers.length) return !1;
  for (let IF = 0; IF < FF.vertexBuffers.length; IF++)
    if (FF.vertexBuffers[IF] !== cF.vertexBuffers[IF]) return !1;
  return !0
}

function ub(FF, cF) {
  return su(FF.draw, cF.draw)
}

function ib(FF, cF, IF) {
  if (FF.gpuVersion === cF.gpuBuffersVersion) return !0;
  let KF;
  do {
    if (KF = cF.gpuBuffersVersion, !bb(FF, cF, IF)) return !1
  } while (cF.gpuBuffersVersion !== KF);
  return FF.gpuVersion = KF, FF.fitInstances = 0, !0
}

function bb(FF, cF, IF) {
  let KF = null;
  for (let AF = 0; AF < FF.slotData.length; AF++) {
    var sF;
    const uF = FF.slotData[AF],
      iF = uF ? cF.gpuBuffer(uF) : IF;
    if (!iF) return !1;
    uF && FF.layout.instanceEnds[AF] < 0 && cF.cover(uF, Number.POSITIVE_INFINITY), FF.buffers[AF] = iF;
    const bF = FF.PU[AF] + (uF ? cF.gpuOffset(uF) : 0);
    bF !== (null !== (sF = KF) && void 0 !== sF ? sF : FF.offsets)[AF] && (KF ??= FF.offsets.slice(), KF[AF] = bF), FF.ends[AF] = uF ? cF.gpuEnd(uF) : iF.size
  }
  return KF && (FF.offsets = KF), !0
}

function ob(FF, cF, IF, KF) {
  if (cF <= FF.fitInstances) return null;
  const {
    layout: sF,
    ends: AF,
    offsets: uF,
    slotData: iF,
    PU: bF
  } = FF;
  let oF = !1;
  for (let rF = 0; rF < sF.buffers.length; rF++) {
    const FF = sF.instanceEnds[rF];
    if (FF < 0) continue;
    const KF = (cF - 1) * sF.buffers[rF].arrayStride + FF;
    if (AF[rF] - uF[rF] < KF) return {
      index: rF,
      needed: KF
    };
    const GF = iF[rF];
    GF && IF.cover(GF, bF[rF] + KF) && (oF = !0)
  }
  return oF && ib(FF, IF, KF), FF.fitInstances = cF, null
}
var rb = IF(40813),
  Gb = IF(40833);
const kb = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  Qb = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  Yb = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  zb = "atlasIdxIn",
  Bb = `((vertexInputs.aPackedLightLevels >> 16u) | ${ac.e.placed}u)`,
  Jb = "u32(vertexInputs.aShaderPackItem.x)",
  Sb = `${ac.e.lifeform}u`;

function Vb(FF) {
  return "item" === FF.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const tb = "bloxdSpEnchant",
  Rb = "floor(finalWorld[3].xyz)";

function pb(FF, cF, IF) {
  return "placed" === cF.kind && FF.reads[IF].includes("bloxdFragmentBlockPosition")
}

function fb(FF, cF) {
  let [IF, KF] = FF;
  return IF === cF.point && KF === cF.code
}

function Mb(FF, cF) {
  var IF;
  return null === (IF = FF.find((FF => FF[cF]))) || void 0 === IF ? void 0 : IF[cF]
}

function eb(FF, cF) {
  const IF = Mb(FF, "texture"),
    KF = Mb(FF, "enchantTier"),
    sF = Mb(FF, "glow"),
    AF = Mb(FF, "overlay"),
    uF = AF ? cF.filter((FF => fb(FF, AF))).length : 0;
  return AF && 1 === uF ? {
    texture: IF,
    overlay: AF,
    enchantTier: KF,
    glow: sF
  } : {
    texture: IF,
    enchantTier: KF,
    glow: sF
  }
}

function Db(FF) {
  if ("item" === FF.kind) {
    return {
      vertexFlags: `(${Jb} & 0xffffu)`,
      varying: "vPackItem",
      value: Jb,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return FF.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: Bb,
    varying: "vPackFlags",
    value: Bb,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Lb(FF) {
  return "lifeform" === FF.kind ? Sb : "0u"
}

function Cb(FF) {
  return !!FF.BLOXD_PLUGIN_ENCHANTMENT
}

function xb(FF, cF) {
  const {
    enchantTier: IF
  } = cF;
  return IF && Cb(cF.defines) && "lifeform" === cF.kind && Xb(FF, "enchantTier") ? IF : null
}

function ab(FF, cF) {
  return Cb(cF.defines) && Xb(FF, "enchantSpeed")
}

function qb(FF) {
  const {
    overlay: cF,
    defines: IF
  } = FF;
  if (!cF || !IF.DIFFUSE) return null;
  const KF = IF.VERTEXCOLOR || IF.INSTANCESCOLOR && IF.INSTANCES;
  return `vec4f(${cF.colour}.rgb * uniforms.vDiffuseInfos.y${KF?" * fragmentInputs.vColor.rgb":""}, ${cF.colour}.a)`
}
const Pb = "fragmentInputs.vPackTexture";

function Tb(FF) {
  const {
    atlas: cF,
    defines: IF,
    texture: KF
  } = FF;
  if (cF || !IF.DIFFUSE) return null;
  if (KF) return {
    texture: "diffuseSampler",
    ...KF
  };
  const sF = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===IF.DIFFUSEDIRECTUV?"vMainUV1":2===IF.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== FF.kind) return sF;
  if (!IF.BLOXD_PLUGIN_ANIMATED) return {
    ...sF,
    id: Pb
  };
  const AF = pF.e.WGSL,
    uF = (0, pF.Db)(AF, "uAnimStatesNum"),
    iF = (0, pF.cb)(AF, (0, rb.e)(AF), uF),
    bF = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${uF})`,
    layers: [iF],
    uv: `vec2f(${bF}.x, ${bF}.y * ${uF} - ${iF})`,
    levelUv: bF,
    id: Pb
  }
}

function db(FF, cF) {
  return "box" === cF.kind && !!FF.hooks.surface && null !== Tb(cF)
}

function Xb(FF, cF) {
  return FF.reads.fragment.includes(cF)
}

function yb(FF) {
  return !!FF.BLOXD_LIGHTING && !FF.BLOXD_UNLIT
}

function lb(FF, cF, IF, KF) {
  const sF = FF.filter((FF => {
    let [IF, KF] = FF;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === IF && KF === cF
  }));
  if (1 !== sF.length) throw new Error(`A model program for shader packs has ${0===sF.length?"no":"more than one"} ${KF} code before fog (lite/modelShaderPack.ts)`);
  return FF.map((FF => FF === sF[0] ? [FF[0], IF] : FF))
}

function Hb(FF, cF, IF, KF) {
  const {
    hooks: sF
  } = FF, {
    kind: AF,
    defines: uF
  } = cF, iF = [...IF];
  var bF;
  cF.atlas && sF.surface && iF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", jK(zb)]), "item" === AF && iF.push(["CUSTOM_VERTEX_DEFINITIONS", (0, pF.h)(pF.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), db(FF, cF) && iF.push(["CUSTOM_VERTEX_DEFINITIONS", (0, pF.h)(pF.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (bF = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${mK}[min(u32(${bF}) - 1u, arrayLength(&${mK}) - 1u)], ${bF} > 0.5);\n`)]);
  const oF = Db(cF);
  oF && (sF.surface || sF.light) && iF.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${oF.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${oF.varying} = ${oF.value};`]);
  let rF = KF;
  if (pb(FF, cF, "fragment") && (iF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${Rb});`]), rF = [...rF, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), Xb(FF, "localPosition") && iF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${Vb(cF)};`]), Cb(uF) && sF.surface) {
    ab(FF, cF) && iF.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const IF = xb(FF, cF);
    IF && iF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${IF});`]);
    const KF = (0, pF.rb)(pF.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    rF = [...lb(rF, (0, Gb.m)(pF.e.WGSL), KF, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, Gb.e)(tb)]]
  }
  const {
    overlay: GF
  } = cF;
  GF && qb(cF) && sF.surface && (rF = rF.filter((FF => !fb(FF, GF))));
  const kF = sF.light ? function(FF) {
    return "placed" === FF.kind ? {
      name: "terrain",
      engine: (0, eI.W)(pF.e.WGSL),
      pack: (0, eI.ob)(pF.e.WGSL)
    } : FF.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, eI.N)(pF.e.WGSL),
      pack: (0, eI.lb)(pF.e.WGSL)
    } : null
  }(cF) : null;
  if (kF && (rF = lb(rF, kF.engine, kF.pack, `${kF.name} light`), "placed" !== AF && yb(uF))) {
    const FF = uF.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, pF.Db)(pF.e.WGSL, "uEntityLightLevels") : (0, pF.Ib)(pF.e.WGSL, "aLightLevels");
    iF.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${eI.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, eI.mb)(pF.e.WGSL, FF)])
  }
  return {
    vertexCode: iF,
    fragmentCode: rF
  }
}

function Ob(FF, cF, IF, KF) {
  return XK(FF, cF, IF, KF, "model")
}
const Ub = "\t@builtin(position) position: vec4f,\n";

function hb(FF, cF) {
  const IF = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(FF)[0];
  return `${IF}${cF}${FF.slice(IF.length)}`
}

function mb(FF, cF, IF) {
  let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: sF
  } = cF, AF = lK(cF, KF), {
    kind: uF,
    defines: iF
  } = IF, bF = function(FF, cF) {
    var IF, KF, sF, AF;
    const {
      defines: uF
    } = cF, iF = Db(cF), bF = !!uF.FOG, oF = Cb(uF), rF = null !== (IF = null === iF || void 0 === iF ? void 0 : iF.enchantTier) && void 0 !== IF ? IF : xb(FF, cF) ? "fragmentInputs.vPackEnchantTier" : "0u", GF = "lifeform" === cF.kind && !uF.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (KF = null === iF || void 0 === iF ? void 0 : iF.vertexFlags) && void 0 !== KF ? KF : Lb(cF),
      vertexLocalPosition: Vb(cF),
      flags: null !== (sF = null === iF || void 0 === iF ? void 0 : iF.flags) && void 0 !== sF ? sF : Lb(cF),
      normal: "normalW",
      alpha: GF ? "alpha * baseColor.a" : "alpha",
      alphaOut: GF ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: bF ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: bF ? "1.0 - fog" : "0.0",
      enchantTier: rF,
      enchantColour: oF ? `${tb}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: ab(FF, cF) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: Xb(FF, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: qb(cF),
      glow: null !== (AF = cF.glow) && void 0 !== AF ? AF : null
    }
  }(cF, IF), oF = FF.material.slots.has("uAnimDataPerTex"), rF = FF.textures.filter((FF => /^textureAtlas\d+$/.test(FF.name))).length, GF = IF.atlas && rF > 0 ? {
    count: rF,
    layers: IF.atlas.layers,
    width: IF.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: oF ? (cF, IF) => Ts(cF, IF, function(FF) {
      const cF = FF.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        mG: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: FF => `uniforms.uAnimDataPerTex[${FF}]${cF}`
      }
    }(FF)) : null,
    ownLayer: oF && cF.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, kF = "placed" === uF ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", QF = null !== GF && void 0 !== GF ? GF : Tb(IF), YF = function(FF, IF, KF) {
    let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const AF = `${OK(cF,IF)}${tI(cF.sky,KF,cF.stars)}${sF}${wK(FF,cF.code)}`;
    return `${(0,Tc.K)()}${AF}${PK}${kF}${cF.code}`
  };
  let {
    vertex: zF,
    fragment: BF
  } = FF;
  null !== GF && void 0 !== GF && GF.ownLayer && (zF = Ob(zF, jK(zb).trim(), jK(zb, !0).trim(), "texture word"));
  const JF = WK(sF, bF);
  if (JF) {
    const FF = pb(cF, IF, "vertex") ? `\tbloxdSpCell = ${Rb};\n` : "";
    zF = Ob(zF, kb, `${FF}${JF.slice(1)}${kb}`, "vertex")
  }
  const SF = `${SI(cF.sky,"input.position.xy")}${UK(cF,AF,function(FF,cF){return cF.TWOSIDEDLIGHTING?FF:`select(-(${FF}), ${FF}, fragmentInputs.frontFacing)`}(bF.normal,iF),bF.flags)}${vK(sF,cF.strict,cF.program,QF,bF)}`;
  SF && (BF = Ob(BF, Qb, `${SF.slice(1)}${Qb}`, "surface")), AF && cF.sunShadow && !iF.TWOSIDEDLIGHTING && (BF = Ob(BF, Ub, `${Ub}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const VF = Is(sF);
  if (VF) {
    const FF = cs(sF, yb(iF), !0, bF);
    BF = Ob(BF, Yb, `${FF}${VF.slice(1)}${Yb}`, "light")
  }
  const tF = db(cF, IF) ? ZK : "";
  return {
    ...FF,
    vertex: hb(zF, YF(GF, !1, !1, tF)),
    fragment: hb(BF, YF(QF, AF, !0))
  }
}
class nb {
  constructor(FF, cF) {
    this.resources = FF, this.epoch = cF, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const FF of this.instances.values()) FF.released = !0, this.resources.destroyBuffer(FF.buffer);
    this.instances.clear()
  }
}

function Zb(FF) {
  return FF.failed && null !== FF.packGroup
}
class jb {
  constructor(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Fb,
      sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Wi;
    this.device = FF, this.resources = cF, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.pIF = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Iu, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new Mu((FF => this.modelSlot(FF).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, qc.b)("Lite: "), this.renderStates = new Vu(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (FF, cF) => this.keepSteady(FF, cF), this.lists = void 0, this.slotCount = 0, this.pIF = KF, this.modelMeshes = sF, this.lists = new Ku(sF, KF, this, this.warnOnce), this.earthSkyDraws = new Hi(this, FF, cF), this.drawDefines = new zu(cF, this.warnOnce, ((FF, cF, IF) => this.programWithModel(FF, cF, IF)), Zb), this.vertexLayouts = new Cu(cF, FF.limits, this.warnOnce), this.sceneLayout = fc(FF), this.frameLayout = FF.createBindGroupLayout({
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
    }), this.frameBuffer = FF.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new ji(FF, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = FF.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new Kb(FF, new ji(FF, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (FF, cF, IF) => this.pipelineFor(FF, cF, IF),
      pipelineCompiling: (FF, cF) => !FF.program.failed && !1 !== this.pipelines.get(`${FF.pipelineKey}|${cF}`),
      sceneGroup: FF => {
        const cF = IF(FF);
        return cF || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), cF
      }
    }), cF.onDestroy = FF => {
      this.thinBundle.resourceDestroyed(FF)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const sF = {
      order: FF,
      isTransparent: cF,
      _direct: !cF,
      bind: (FF, cF) => this.createBinding(sF, cF, IF, KF)
    };
    return sF
  }
  get pipelinesCompiling() {
    var FF;
    return this.compiling + (null !== (FF = this.skyCells) && void 0 !== FF && FF.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(FF) {
    var cF;
    null === (cF = this.earthSkyDraws.earthSkyLut) || void 0 === cF || cF.encode(FF)
  }
  prepare(FF, cF, IF) {
    var KF, sF, AF;
    let uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = cF, this.drawDefines.view = cF, this.thinBundle.cL(), this.writeFrameUniforms();
    const iF = null !== (KF = null === uF || void 0 === uF ? void 0 : uF.defineFor("model")) && void 0 !== KF ? KF : 0;
    this.drawDefines.modelPackVariant = iF, this.earthSkyDraws.skyPackVariant = null !== (sF = null === uF || void 0 === uF ? void 0 : uF.defineFor("sky")) && void 0 !== sF ? sF : 0, !uF || 0 === iF && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new yi(this.device, uF.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(uF, cF.eye, uF.IB()), this.refreshSkyPackGroups()), (0 !== (null !== (AF = null === uF || void 0 === uF ? void 0 : uF.skyCellsCodeId()) && void 0 !== AF ? AF : 0) || this.skyCells) && (this.skyCells ??= new ni(this.device), this.skyCells.update(uF)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const bF = FF.activeCamera;
    this.pIF.select(bF, this.keepSteadyBase), this.modelMeshes.select(bF, cF), this.lists.collect(FF), IF && this.earthSkyDraws.pushEarthSky(IF, FF.iblIntensity), this.thinBundle.lG(), this.uploadMeshSlots()
  }
  pushDraws(FF, cF, IF, KF, sF, AF) {
    let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const iF = AF.length;
    for (let bF = 0; bF < IF; bF++) {
      const IF = cF[bF];
      let iF = this.retainedDraw(FF, IF, KF, sF);
      if (void 0 === iF && (iF = this.drawFor(FF, IF, KF, sF), this.retain(IF, iF)), iF) {
        const FF = IF.owner,
          cF = uF ? uF[bF] : -1;
        iF.slotOffset = cF < 0 ? this.writeMeshSlot(FF.getWorldMatrix().m, FF.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[cF], 16 * cF), AF.push(iF)
      }
    }
    return AF.length - iF
  }
  bundleDraws(FF, cF, IF) {
    let KF = 0;
    for (const sF of cF) {
      let cF = this.retainedDraw(FF, sF, IF, !1);
      const AF = void 0 !== cF;
      if (void 0 === cF && (cF = this.drawFor(FF, sF, IF, !1), this.retain(sF, cF)), cF) {
        const FF = sF.owner,
          IF = this.thinBundle.add(sF, cF, FF.getWorldMatrix().m, FF.visibility);
        AF && this.steadyFrom(sF, cF, IF), KF++
      }
    }
    return KF
  }
  steadyFrom(FF, cF, IF) {
    const KF = FF.owner,
      sF = this.pIF.base(KF),
      AF = KF.material,
      {
        drawState: uF,
        instance: iF
      } = cF.inputs.retained;
    if (!sF || !AF || 1 !== FF.parts.materials.length || wi(FF) !== AF) return;
    const bF = sF.steady ??= {
      unit: FF,
      material: AF,
      visibility: 1,
      draw: cF,
      record: IF,
      drawState: uF,
      instance: iF,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    bF.unit = FF, bF.material = AF, bF.visibility = KF.visibility, bF.draw = cF, bF.record = IF, bF.drawState = uF, bF.instance = iF, bF.bindGroup = iF.bindGroup, bF.gpuVersion = this.resources.gpuBuffersVersion, bF.fitInstances = cF.inputs.fitInstances, bF.worldFlag = KF.getWorldMatrix().updateFlag, bF.handedFrame = this.frame
  }
  keepSteady(FF, cF) {
    const IF = FF.steady;
    if (IF.handedFrame !== this.frame - 1 || (this.frame + IF.phase) % 8 === 0) return !1;
    const KF = FF.mesh,
      {
        unit: sF,
        draw: AF,
        instance: uF,
        drawState: iF
      } = IF,
      bF = KF.forcedInstanceCount || KF.LIF;
    if (!KF.isVisible || KF.noF || KF.visibility !== IF.visibility || 0 === (KF.layerMask & cF.layerMask) || KF.material !== IF.material || 0 !== KF.renderingGroupId || KF.hasVertexAlpha || !this.drawDefines.definesHold(iF, sF, iF.instancing) || IF.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(AF.inputs, sF, iF.instancing, AF.program) || AF.program.failed || uF.released || bF <= 0 || bF > IF.fitInstances) return !1;
    if (uF.frame !== this.frame && this.bindMaterial(uF, this.modelUniforms.refreshModelUniforms(KF.vN(), uF, uF.model, this.view)), !uF.bindable || uF.bindGroup !== IF.bindGroup) return !1;
    const oF = KF.computeWorldMatrix(),
      rF = oF.updateFlag !== IF.worldFlag;
    return IF.worldFlag = oF.updateFlag, AF.instances = bF, this.thinBundle.addAgain(IF.record, AF, rF ? oF.m : null, IF.visibility), IF.handedFrame = this.frame, this.pIF.drawn++, !0
  }
  retainedDraw(FF, cF, IF, KF) {
    const sF = this.inputs.get(cF),
      AF = null === sF || void 0 === sF ? void 0 : sF.retained;
    if (!sF || !AF) return;
    const {
      drawState: uF,
      program: iF,
      instance: bF,
      instancing: oF
    } = AF, rF = cF.owner;
    if (bu(rF) !== oF) return;
    const GF = this.instanceCount(rF, oF);
    if (GF <= 0) return null;
    if (bF.released || iF.failed || uF.program !== iF || !this.drawDefines.programCurrent(uF, cF, oF, IF) || !this.inputsStamped(sF, cF, oF, iF) || rF.isUnIndexed !== AF.unIndexed || this.indexKey(cF) !== AF.indexData) return;
    if (AF.indexBuffer && AF.gpuVersion !== this.resources.gpuBuffersVersion) {
      const FF = this.resources.gpuBuffer(AF.indexData);
      if (!FF) return;
      AF.indexBuffer = FF, AF.gpuVersion = this.resources.gpuBuffersVersion
    }
    let kF = !1;
    if (bF.frame !== this.frame && (kF = this.modelUniforms.refreshModelUniforms(FF, bF, bF.model, this.view)), !this.bindMaterial(bF, kF) || !this.withGpuBuffers(sF) || !this.instanceBuffersFit(rF.name, sF, GF)) return null;
    const QF = this.makeDraw(iF, sF, this.renderStates.renderState(uF.model, rF, KF, sF.state), bF, GF);
    return this.setRange(QF, cF, AF.indexBuffer, AF.indexData), QF
  }
  retain(FF, cF) {
    const IF = this.drawDefines.drawStates.get(FF);
    if (!cF || !IF || IF.program !== cF.program) {
      const cF = this.inputs.get(FF);
      return void(cF && (cF.retained = null))
    }
    const KF = FF.owner,
      sF = IF.instancing,
      AF = this.indexKey(FF),
      uF = cF.inputs.retained;
    uF ? (uF.drawState = IF, uF.instancing = sF, uF.program = cF.program, uF.instance = cF.material, uF.indexData = AF, uF.unIndexed = KF.isUnIndexed, uF.indexBuffer = cF.indexBuffer, uF.gpuVersion = this.resources.gpuBuffersVersion) : cF.inputs.retained = {
      drawState: IF,
      instancing: sF,
      program: cF.program,
      instance: cF.material,
      indexData: AF,
      unIndexed: KF.isUnIndexed,
      indexBuffer: cF.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(FF, cF, IF, KF) {
    const sF = cF.owner,
      AF = wi(cF);
    if (!AF) return null;
    const uF = AF.getClassName();
    let iF = null;
    if (function(FF) {
        return "LinesMesh" === FF.getClassName()
      }(sF)) {
      if (! function(FF) {
          return "ShaderMaterial" === FF.getClassName() && "color" === FF.shaderPath
        }(AF)) return this.warnOnce(`lines:${uF}`, `A LinesMesh with a ${uF} is not drawn yet (${AF.name})`), null;
      iF = sF
    } else if ("StandardMaterial" !== uF && "LiteMaterial" !== uF) return this.warnOnce(`class:${uF}`, `${uF} is not drawn yet (${AF.name})`), null;
    const bF = bu(sF),
      oF = this.instanceCount(sF, bF);
    if (oF <= 0) return null;
    const rF = iF ? this.lineProgramFor(sF, IF, bF) : this.drawDefines.programFor(FF, cF, AF, IF, bF);
    if (!rF || rF.failed) return null;
    const GF = iF ? null : this.drawDefines.drawStates.get(cF).model,
      kF = GF ? this.modelInstance(GF, rF) : this.materialInstance(sF, rF);
    let QF = !1;
    if (kF.frame !== this.frame && (iF ? SF(kF.ubo, iF) : QF = this.modelUniforms.refreshModelUniforms(FF, kF, kF.model, this.view)), !this.bindMaterial(kF, QF)) return null;
    const YF = this.meshInputs(cF, rF, bF);
    if (!YF || !this.instanceBuffersFit(sF.name, YF, oF)) return null;
    const zF = this.indexKey(cF);
    let BF = null;
    if (zF && !sF.isUnIndexed && (BF = this.resources.gpuBuffer(zF), !BF)) return null;
    const JF = this.renderStates.renderState(null !== GF && void 0 !== GF ? GF : AF, sF, KF, YF.state, iF ? "line-list" : "triangle-list"),
      VF = this.makeDraw(rF, YF, JF, kF, oF);
    return this.setRange(VF, cF, BF, zF), VF
  }
  indexKey(FF) {
    const cF = Qu(FF);
    return cF ? this.resources.modelIndex(cF) : null
  }
  setRange(FF, cF, IF, KF) {
    IF && (FF.indexBuffer = IF, FF.indexFormat = this.resources.indexFormat(KF));
    const sF = 4 * cF.range + (IF ? 0 : 2);
    FF.unit = cF, FF.first = cF.parts.xB[sF], FF.count = cF.parts.xB[sF + 1]
  }
  makeDraw(FF, cF, IF, KF, sF) {
    cF.state !== IF && (cF.state = IF, cF.pipelineKey = `${FF.id}|${cF.layout.key}|${IF.key}`, cF.pipeline = null);
    const AF = cF.draw ??= {
      program: FF,
      inputs: cF,
      pipelineKey: "",
      layout: cF.layout,
      state: IF,
      material: KF,
      slotOffset: 0,
      vertexBuffers: cF.buffers,
      vertexOffsets: cF.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: sF,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return AF.program = FF, AF.pipelineKey = cF.pipelineKey, AF.state = IF, AF.material = KF, AF.vertexOffsets = cF.offsets, AF.indexBuffer = null, AF.instances = sF, AF
  }
  instanceCount(FF, cF) {
    switch (cF) {
      case "thin":
        return FF.forcedInstanceCount || FF.LIF;
      case "instanced":
        return this.prepareInstances(FF);
      case "none":
        return 1
    }
  }
  prepareInstances(FF) {
    const cF = function(FF, cF) {
      const IF = cF._userInstancedBuffersStorage,
        KF = FF.batchUploads.get(cF);
      if (KF) {
        var sF;
        if (KF.layout === (null !== (sF = null === IF || void 0 === IF ? void 0 : IF.interleavedKinds) && void 0 !== sF ? sF : null)) return KF;
        KF.release()
      }
      return new Qc(FF, cF, IF)
    }(this.resources, FF);
    return cF.frame !== this.frame && cF.pack(FF, this.modelMeshes.instanceBatch(FF), this.modelMeshes.worlds, this.frame), cF.count
  }
  programWithModel(FF, cF, IF) {
    const KF = this.modelSlot(FF),
      sF = Bu(KF, FF, IF),
      AF = this.drawDefines.modelPackKind(FF),
      uF = AF ? function(FF, cF, IF, KF) {
        const sF = (0, eF.C)(FF, fF.h.name),
          AF = [];
        for (const {
            feature: bF,
            state: oF,
            active: rF
          }
          of FF.features) {
          var uF, iF;
          const FF = rF ? null === (uF = (iF = (0, Pc.j)(bF)).xY) || void 0 === uF ? void 0 : uF.call(iF, oF) : void 0;
          FF && AF.push(FF)
        }
        return {
          kind: cF,
          atlas: null !== sF && void 0 !== sF && sF.active ? (0, fF.b)(sF.state) : null,
          defines: IF,
          ...eb(AF, KF)
        }
      }(FF, AF, cF, KF.fragmentCode) : null;
    if (uF && function(FF) {
        const cF = FF.defines;
        return (null === FF.atlas || !!cF.DIFFUSE && 1 === cF.DIFFUSEDIRECTUV) && !!cF.NORMAL && !cF.REFLECTION && !cF.EMISSIVEASILLUMINATION && !cF.LINKEMISSIVEWITHDIFFUSE
      }(uF)) {
      const IF = this.modelPackProgram(FF, cF, `${sF}#${AF}#sp${this.drawDefines.modelPackVariant}`, KF, uF);
      if (IF && !IF.failed) return IF
    }
    return this.programOnce(sF, "standard", null, `a program for ${FF.name}`, (() => QA({
      defines: ru(cF),
      vertexCode: KF.vertexCode,
      fragmentCode: KF.fragmentCode,
      pluginUniforms: KF.pluginUniforms
    })))
  }
  programOnce(FF, cF, IF, KF, sF) {
    const AF = this.programs.get(FF);
    if (AF || this.unbuildable.has(FF)) return null !== AF && void 0 !== AF ? AF : null;
    let uF;
    try {
      uF = sF()
    } catch (iF) {
      return this.unbuildable.add(FF), this.warnOnce(`build:${FF}`, `could not build ${KF}: ${String(iF)}`), null
    }
    return this.createProgram(FF, uF, cF, IF)
  }
  refreshSkyPackGroups() {
    const FF = this.shaderPackSky;
    if (!FF || FF.version === this.packSkyVersion) return;
    this.packSkyVersion = FF.version;
    let cF = !1;
    for (const IF of this.programs.values()) {
      const FF = IF.packParts;
      null !== FF && void 0 !== FF && FF.sky && (IF.packGroup = this.packInputs.bindGroupFor(null, FF.sunShadow, null, FF.sky, FF.noise, FF.cells), cF = !0)
    }
    cF && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(FF, cF, IF, KF, sF) {
    const AF = this.drawDefines.modelPackVariant,
      uF = {
        depth: !1,
        sunShadow: qi(AF, !!this.sunShadow),
        sky: Pi(AF),
        noise: Ti(AF),
        cells: di(AF)
      };
    return this.programOnce(IF, `standard-sp${AF}`, uF, `a shader pack program for ${FF.name}, which draws without the pack`, (() => {
      const FF = function(FF) {
          return (0, dc.d)(FF, "model")
        }(AF),
        IF = Hb(FF, sF, KF.vertexCode, KF.fragmentCode);
      return mb(QA({
        defines: ru(cF),
        ...IF,
        pluginUniforms: KF.pluginUniforms
      }), FF, sF, !!this.sunShadow)
    }))
  }
  lineProgramFor(FF, cF, IF) {
    const KF = JF(FF, IF, cF, this.view);
    let sF = this.linePrograms.get(KF);
    var AF;
    return sF || (sF = this.createProgram(`lines#${KF}`, (AF = function(FF) {
      const cF = new Map;
      for (let IF = 0; IF < oF.length; IF++) FF & 1 << IF && cF.set(oF[IF], !0);
      return cF
    }(KF), JA({
      defines: AF,
      vertex: zA,
      fragment: BA,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(KF, sF)), sF
  }
  createProgram(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const sF = this.nextProgramId++,
      AF = `${IF}-${sF}`,
      uF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      iF = [{
        binding: 0,
        visibility: uF,
        buffer: {
          type: "uniform"
        }
      }];
    for (const rF of cF.textures) iF.push({
      binding: rF.binding,
      visibility: uF,
      texture: {
        viewDimension: rF.dimension
      }
    }), iF.push({
      binding: rF.samplerBinding,
      visibility: uF,
      sampler: {}
    });
    const bF = this.device.createBindGroupLayout({
        label: AF,
        entries: iF
      }),
      oF = {
        key: FF,
        id: sF,
        kind: IF,
        program: cF,
        vertex: this.device.createShaderModule({
          label: `${AF}-vertex`,
          code: cF.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${AF}-fragment`,
          code: cF.fragment
        }),
        materialLayout: bF,
        pipelineLayout: this.device.createPipelineLayout({
          label: AF,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, bF, ...KF ? [xi(this.device, KF)] : []]
        }),
        packGroup: KF ? this.packInputs.bindGroupFor(null, KF.sunShadow, null, KF.sky, KF.noise, KF.cells) : null,
        packParts: KF,
        failed: !1
      };
    return this.programs.set(FF, oF), oF
  }
  writeFrameUniforms() {
    const FF = this.frameUniforms;
    fu(this.view, FF), this.device.queue.writeBuffer(this.frameBuffer, 0, FF)
  }
  materialInstance(FF, cF) {
    let IF = this.materials.get(FF);
    if (!IF) {
      const cF = new Map;
      this.materials.set(FF, cF);
      const {
        resources: KF,
        materials: sF
      } = this;
      FF.Iw.addOnce((() => {
        for (const FF of cF.values()) FF.released = !0, KF.destroyBuffer(FF.buffer);
        sF.delete(FF)
      })), IF = cF
    }
    let KF = IF.get(cF.key);
    return KF || (KF = this.newMaterialInstance(FF, null, cF), IF.set(cF.key, KF)), KF
  }
  modelInstance(FF, cF) {
    const IF = this.modelSlot(FF);
    let KF = IF.instances.get(cF.key);
    return KF || (KF = this.newMaterialInstance(FF, FF, cF), IF.instances.set(cF.key, KF)), KF
  }
  modelSlot(FF) {
    var cF;
    let IF = FF.gpu[LF.f.lite];
    return (null === (cF = IF) || void 0 === cF ? void 0 : cF.epoch) !== this.resources.epoch && (IF = new nb(this.resources, this.resources.epoch), FF.gpu[LF.f.lite] = IF), IF
  }
  newMaterialInstance(FF, cF, IF) {
    const KF = IF.program.material.floats,
      sF = new Float32Array(KF),
      AF = new Map;
    return {
      owner: FF,
      model: cF,
      program: IF,
      data: sF,
      uploaded: new Float32Array(KF).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${FF.name}-uniforms`,
        size: Math.max(16, 4 * KF),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: AF,
      ubo: new pu(IF.program.material.slots, sF, AF),
      bindGroup: null,
      bound: new Array(2 * IF.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(FF) {
    const {
      data: cF,
      uploaded: IF
    } = FF;
    for (let KF = 0; KF < cF.length; KF++)
      if (cF[KF] !== IF[KF]) return IF.set(cF), void this.device.queue.writeBuffer(FF.buffer, 0, cF)
  }
  bindMaterial(FF, cF) {
    return FF.frame !== this.frame && (FF.frame = this.frame, cF || this.uploadIfChanged(FF), FF.bindable = this.bindTextures(FF)), FF.bindable
  }
  bindTextures(FF) {
    const {
      program: cF,
      bound: IF
    } = FF, KF = cF.program.textures;
    let sF = !FF.bindGroup,
      AF = !0;
    for (let uF = 0; uF < KF.length; uF++) {
      const cF = FF.textures.get(KF[uF].name),
        iF = cF ? this.resources.boundTexture(cF) : null;
      iF ? IF[2 * uF] === iF.view && IF[2 * uF + 1] === iF.sampler || (IF[2 * uF] = iF.view, IF[2 * uF + 1] = iF.sampler, sF = !0) : (cF || FF.ubo.expected.has(KF[uF].name) || this.warnOnce(`texture:${FF.owner.name}:${KF[uF].name}`, `${FF.owner.name} has no ${KF[uF].name}`), AF = !1)
    }
    if (!AF) return sF && (FF.bindGroup = null), !1;
    if (sF) {
      const sF = [{
        binding: 0,
        resource: {
          buffer: FF.buffer
        }
      }];
      for (let FF = 0; FF < KF.length; FF++) sF.push({
        binding: KF[FF].binding,
        resource: IF[2 * FF]
      }), sF.push({
        binding: KF[FF].samplerBinding,
        resource: IF[2 * FF + 1]
      });
      FF.bindGroup = this.device.createBindGroup({
        label: `${FF.owner.name}-material`,
        layout: cF.materialLayout,
        entries: sF
      })
    }
    return !0
  }
  writeMeshSlot(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, FF, cF, IF), this.slotCount++ * Zs
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(FF, cF, IF, KF, sF) {
    let AF = this.inputs.get(FF);
    if (!AF || AF.program !== KF || !xu(cF, AF, this.resources, sF)) {
      var uF;
      if (AF = null !== (uF = this.vertexLayouts.resolveInputs(cF, IF, KF, sF)) && void 0 !== uF ? uF : void 0, !AF) return null;
      this.inputs.set(FF, AF)
    }
    return this.withGpuBuffers(AF)
  }
  meshInputs(FF, cF, IF) {
    const KF = this.inputs.get(FF);
    if (KF && this.inputsStamped(KF, FF, IF, cF)) return this.withGpuBuffers(KF);
    const sF = FF.owner,
      AF = Qu(FF),
      uF = this.vertexInputs(FF, sF, sF.name, cF, AF);
    return uF && (uF.geometry = Yu(FF), uF.instanceLayout = this.drawDefines.instanceLayout(sF, IF)), uF
  }
  inputsStamped(FF, cF, IF, KF) {
    return function(FF, cF, IF, KF) {
      return FF.program === IF && FF.geometry === Yu(cF) && FF.instanceLayout === KF
    }(FF, cF, KF, this.drawDefines.instanceLayout(cF.owner, IF))
  }
  withGpuBuffers(FF) {
    return ib(FF, this.resources, this.zeroBuffer) ? FF : null
  }
  instanceBuffersFit(FF, cF, IF) {
    const KF = ob(cF, IF, this.resources, this.zeroBuffer);
    if (KF) {
      const sF = cF.ends[KF.index] - cF.offsets[KF.index] + cF.PU[KF.index];
      return this.warnOnce(`overrun:${FF}`, `${FF} draws ${IF} instances from a ${sF}-byte buffer (${KF.needed} needed)`), !1
    }
    return !0
  }
  createBinding(FF, cF, IF, KF) {
    const sF = `${cF._colorFormat}|${cF._depthStencilFormat}|${cF._depthCompare}|${cF._sampleCount}`,
      AF = Cc(this.device, cF);
    if (FF === this.skyLastRenderable) {
      let IF = null;
      return {
        renderable: FF,
        pipeline: AF,
        draw: FF => IF ? this.drawSky(FF, cF, sF, IF) : 0,
        update: FF => {
          IF = FF
        }
      }
    }
    return {
      renderable: FF,
      pipeline: AF,
      draw: FF => (KF ? KF.execute(FF, cF, sF) : 0) + this.drawList(FF, cF, sF, IF)
    }
  }
  drawSky(FF, cF, IF, KF) {
    const sF = this.skyCovered(cF, IF, KF),
      AF = sF ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      uF = AF.length > 0;
    if (uF) {
      var iF;
      const IF = (null !== (iF = cF._depthCompare) && void 0 !== iF ? iF : Mc).startsWith("greater") ? 0 : 1;
      FF.setViewport(0, 0, KF.targetWidth, KF.targetHeight, IF, IF)
    }
    const bF = sF ? this.earthSkyDraws.skyBodyCover.draw(FF, (KF => this.drawList(FF, cF, IF, KF))) : this.drawList(FF, cF, IF, AF);
    return uF && FF.setViewport(0, 0, KF.targetWidth, KF.targetHeight, 0, 1), bF
  }
  skyCovered(FF, cF, IF) {
    const KF = this.earthSkyDraws.skyBodyCover,
      sF = KF.needs.length > 0 && KF.fits(IF);
    if (!sF && !KF.aheadOn(IF)) return !1;
    for (const iF of this.lists.skyDraws) this.readyDraw(iF, FF, cF);
    let AF = sF;
    for (const iF of KF.needs) AF = null !== this.pipelineFor(iF, FF, cF) && AF;
    let uF = !0;
    for (const iF of KF.warms) uF = this.settledOn(iF, FF, cF) && uF;
    for (const iF of KF.dusk) uF = this.settledOn(iF, FF, cF) && uF;
    return KF.warmedOn(cF, uF), AF
  }
  settledOn(FF, cF, IF) {
    return null !== this.pipelineFor(FF, cF, IF) || FF.program.failed || !1 === this.pipelines.get(`${FF.pipelineKey}|${IF}`)
  }
  drawList(FF, cF, IF, KF) {
    let sF = 0;
    const AF = this.binder;
    AF.reset();
    for (const uF of KF) {
      const KF = this.readyDraw(uF, cF, IF);
      KF && (AF.bind(FF, KF, KF.inputs.pipeline, this.meshSlots.bindGroup, KF.slotOffset), KF.indexBuffer ? FF.drawIndexed(KF.count, KF.instances, KF.first, 0, 0) : FF.draw(KF.count, KF.instances, KF.first, 0), sF++)
    }
    return sF
  }
  awaitsCells(FF) {
    var cF;
    return !(null === (cF = FF.packParts) || void 0 === cF || !cF.cells) && ! function(FF) {
      var cF;
      return null !== (cF = Ui.get(FF)) && void 0 !== cF && cF
    }(this.device)
  }
  readyDraw(FF, cF, IF) {
    const KF = FF.whileCompiling && this.readyDraw(FF.whileCompiling, cF, IF),
      sF = !!this.pipelineFor(FF, cF, IF) && (!FF.needs || !!this.pipelineFor(FF.needs, cF, IF));
    return FF.warms && this.pipelineFor(FF.warms, cF, IF), sF ? FF : KF
  }
  pipelineFor(FF, cF, IF) {
    var KF, sF;
    if (FF.program.failed) return null;
    const AF = this.awaitsCells(FF.program),
      uF = FF.inputs;
    if (uF.pipeline && uF.pipelineTarget === IF) return AF ? null : uF.pipeline;
    const iF = `${FF.pipelineKey}|${IF}`,
      bF = this.pipelines.get(iF);
    if (void 0 !== bF) return bF && (uF.pipeline = bF, uF.pipelineTarget = IF), AF ? null : bF || null;
    this.pipelines.set(iF, null);
    const {
      program: oF,
      layout: rF,
      state: GF
    } = FF;
    let kF;
    GF.canvasAlphaOne && (kF = {
      [zc]: 1
    }), GF.gateOpen && (kF = {
      ...kF,
      [DA]: 1
    });
    const QF = {
      label: `standard-${oF.id}`,
      layout: oF.pipelineLayout,
      vertex: {
        module: oF.vertex,
        entryPoint: "main",
        buffers: rF.buffers
      },
      fragment: Sc({
        module: oF.fragment,
        entryPoint: "main",
        constants: kF
      }, cF, GF.blend, GF.colourWrite, GF.blendAlpha),
      depthStencil: cF._depthStencilFormat ? {
        format: cF._depthStencilFormat,
        depthCompare: null !== (KF = null !== (sF = GF.depthCompare) && void 0 !== sF ? sF : cF._depthCompare) && void 0 !== KF ? KF : Mc,
        depthWriteEnabled: GF.depthWrite,
        depthBias: GF.depthBias,
        depthBiasSlopeScale: GF.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: cF._sampleCount
      },
      primitive: {
        topology: GF.topology,
        frontFace: GF.frontFace,
        cullMode: GF.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(QF).then((FF => {
      this.compiling--, this.pipelines.set(iF, FF)
    }), (FF => {
      this.compiling--, this.reportFailure(oF, iF, FF)
    })), null
  }
  forEachSunShadowCaster(FF) {
    const cF = this.caster,
      IF = (IF, KF, sF) => {
        const AF = IF.unit && function(FF) {
          const cF = FF.material.model;
          return null !== cF && (cF.lifeform || cF.item) && cF.castsSunShadow && "triangle-list" === FF.state.topology
        }(IF) ? Qu(IF.unit) : null;
        if (!AF) return;
        const uF = IF.unit.owner;
        switch (cF.geometry = AF, cF.skip = uF.noSunShadowVertices, cF.indexed = null !== IF.indexBuffer, cF.first = IF.first, cF.count = IF.count, cF.NG = KF, cF.worldAt = sF, cF.instances = null, cF.instanceCount = 1, cF.thin = !1, bu(uF)) {
          case "thin": {
            const FF = uF._thinInstanceDataStorage.matrixData;
            if (!FF) return;
            cF.instances = FF, cF.instanceCount = Math.min(IF.instances, FF.length / 16), cF.thin = !0;
            break
          }
          case "instanced": {
            const FF = this.resources.batchUploads.get(uF);
            if (!FF || FF.frame !== this.frame || !this.writeBatchCasters(FF)) return;
            break
          }
        }
        FF(cF)
      };
    for (const KF of this.lists.opaqueDraws) IF(KF, this.meshSlots.data, KF.slotOffset / 4);
    this.thinBundle.forEachDrawn(IF)
  }
  writeBatchCasters(FF) {
    const {
      caster: cF
    } = this, IF = FF.packedMatrices, KF = FF.count;
    cF.instances = IF, cF.instanceCount = KF;
    let sF = -1;
    for (let AF = 0; AF < KF; AF++) {
      const cF = Nb(FF.packedRowMesh(AF));
      cF && sF < 0 ? (this.casterWorlds.length < 16 * KF && (this.casterWorlds = new Float32Array(IF.length)), this.casterWorlds.set(IF.subarray(0, 16 * AF)), sF = AF) : !cF && sF >= 0 && (this.casterWorlds.set(IF.subarray(16 * AF, 16 * AF + 16), 16 * sF), sF++)
    }
    return sF >= 0 && (cF.instances = this.casterWorlds, cF.instanceCount = sF), cF.instanceCount > 0
  }
  async reportFailure(FF, cF, IF) {
    const KF = [];
    let sF = !0;
    for (const [AF, uF] of [
        ["vertex", FF.vertex],
        ["fragment", FF.fragment]
      ]) {
      const FF = await uF.getCompilationInfo();
      for (const cF of FF.messages) sF &&= "error" !== cF.type, KF.push(`${AF}:${cF.lineNum}:${cF.linePos} ${cF.type}: ${cF.message}`)
    }
    if (sF && !FF.packGroup) return this.pipelines.set(cF, !1), console.error(`Lite: pipeline ${cF} failed`, IF), void rc(this.device, "mesh", FF.kind, IF);
    FF.failed || (FF.failed = !0, console.error(`Lite: program ${FF.id} failed`, IF, KF.join("\n"), {
      program: FF.program,
      key: FF.key
    }), rc(this.device, "mesh", FF.kind, IF, sF ? null : KF[0]))
  }
}

function Nb(FF) {
  var cF, IF;
  const KF = null === (cF = FF.cW) || void 0 === cF || null === (IF = cF.aShaderPackItem) || void 0 === IF ? void 0 : IF.x;
  return void 0 !== KF && 0 !== (KF & ac.j)
}
var wb = IF(56512),
  Eb = IF(56519),
  gb = IF(56528),
  Wb = IF(56477);
const vb = [0, 3, 1, 4, 2, 5];

function Fo(FF, cF, IF, KF, sF) {
  const AF = IF[0].width;
  try {
    return sF ? function(FF, cF, IF) {
      const KF = (0, Wb.d)(FF, IF, IF, 6);
      for (let sF = 0; sF < 6; sF++)(0, Wb.g)(FF, KF, sF, cF[vb[sF]], {
        invertY: !1
      });
      return KF.texture
    }(FF, IF, AF) : function(FF, cF, IF, KF) {
      const sF = FF.createTexture({
        label: "sink-cube",
        size: {
          width: IF,
          height: IF,
          depthOrArrayLayers: 6
        },
        format: KF,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let AF = 0; AF < 6; AF++) FF.queue.copyExternalImageToTexture({
        source: cF[vb[AF]]
      }, {
        texture: sF,
        origin: {
          x: 0,
          y: 0,
          z: AF
        }
      }, {
        width: IF,
        height: IF
      });
      return sF
    }(cF, IF, AF, 1 === KF ? "r8unorm" : "rgba8unorm")
  } finally {
    co(IF)
  }
}

function co(FF) {
  for (const cF of null !== FF && void 0 !== FF ? FF : []) null === cF || void 0 === cF || cF.close()
}
async function Io(FF) {
  const cF = [],
    IF = [];
  if (await Promise.all(FF.map(((FF, KF) => (cF[KF] = null, FF.then((FF => {
      cF[KF] = FF
    }), (FF => {
      IF.push(FF)
    })))))), IF.length > 0) throw co(cF), IF[0];
  return cF
}
class Ko {
  constructor(FF) {
    this.capacity = FF, this.starts = [], this.lengths = [], this.used = 0, FF > 0 && (this.starts.push(0), this.lengths.push(FF))
  }
  allocate(FF) {
    let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: IF,
      lengths: KF
    } = this;
    for (let sF = 0; sF < IF.length && IF[sF] + FF <= cF; sF++) {
      if (KF[sF] < FF) continue;
      const cF = IF[sF];
      return KF[sF] === FF ? (IF.splice(sF, 1), KF.splice(sF, 1)) : (IF[sF] += FF, KF[sF] -= FF), this.used += FF, cF
    }
    return -1
  }
  free(FF, cF) {
    this.used -= cF;
    const IF = Math.min(FF + cF, this.capacity);
    IF > FF && this.release(FF, IF - FF)
  }
  take(FF, cF) {
    const {
      starts: IF,
      lengths: KF
    } = this;
    let sF = IF.length - 1;
    for (; sF >= 0 && IF[sF] > FF;) sF--;
    if (sF < 0 || FF + cF > IF[sF] + KF[sF]) throw new Error(`RangeAllocator: [${FF}, ${FF+cF}) is not free`);
    const AF = IF[sF] + KF[sF];
    IF[sF] === FF ? AF === FF + cF ? (IF.splice(sF, 1), KF.splice(sF, 1)) : (IF[sF] = FF + cF, KF[sF] = AF - FF - cF) : (KF[sF] = FF - IF[sF], AF > FF + cF && (IF.splice(sF + 1, 0, FF + cF), KF.splice(sF + 1, 0, AF - FF - cF))), this.used += cF
  }
  grow(FF) {
    const cF = this.capacity;
    this.capacity = FF, this.release(cF, FF - cF)
  }
  truncate(FF) {
    const {
      starts: cF,
      lengths: IF
    } = this;
    for (let KF = cF.length - 1; KF >= 0 && cF[KF] + IF[KF] > FF; KF--) cF[KF] >= FF ? (cF.splice(KF, 1), IF.splice(KF, 1)) : IF[KF] = FF - cF[KF];
    this.capacity = FF
  }
  release(FF, cF) {
    const {
      starts: IF,
      lengths: KF
    } = this;
    let sF = 0,
      AF = IF.length;
    for (; sF < AF;) {
      const cF = sF + AF >> 1;
      IF[cF] < FF ? sF = cF + 1 : AF = cF
    }
    const uF = sF,
      iF = uF > 0 && IF[uF - 1] + KF[uF - 1] === FF,
      bF = uF < IF.length && FF + cF === IF[uF];
    iF && bF ? (KF[uF - 1] += cF + KF[uF], IF.splice(uF, 1), KF.splice(uF, 1)) : iF ? KF[uF - 1] += cF : bF ? (IF[uF] = FF, KF[uF] += cF) : (IF.splice(uF, 0, FF), KF.splice(uF, 0, cF))
  }
}
const so = 256;
class Ao {
  constructor(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = FF, this.onReplaced = cF, this.mergeGap = IF, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.xB = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const sF = Math.max(so, Math.ceil(KF / so) * so);
    this.bytes = new Uint8Array(sF), this.words = new Uint32Array(this.bytes.buffer), this.xB = new Ko(sF / so)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(FF) {
    return Math.max(1, Math.ceil(FF / so)) * so
  }
  allocate(FF) {
    let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF;
    const KF = Ao.slotBytes(FF),
      sF = KF / so;
    let AF = this.xB.allocate(sF);
    AF < 0 && (this.grow(this.xB.capacity + sF), AF = this.xB.allocate(sF));
    const uF = AF * so;
    return this.growTo(uF + Math.max(IF, KF)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, uF, uF + KF), cF && this.bytes.set(new Uint8Array(cF.buffer, cF.byteOffset, Math.min(cF.byteLength, KF)), uF), this.markDirty(uF, uF + KF), uF
  }
  growTo(FF) {
    const cF = Math.ceil(FF / so);
    cF > this.xB.capacity && this.grow(cF)
  }
  free(FF, cF) {
    this.freed.push(FF, cF)
  }
  write(FF, cF, IF, KF) {
    let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (KF <= 0) return;
    KF <= 1024 && 0 === (3 & (FF | IF | KF)) ? this.copyWords(FF >> 2, cF.buffer, IF >> 2, KF >> 2) : this.bytes.set(new Uint8Array(cF.buffer, IF, KF), FF);
    let AF = FF + KF;
    if (sF) {
      const cF = FF + 4 * Math.ceil(KF / 4);
      this.bytes.fill(0, AF, cF), AF = cF
    }
    this.markDirty(FF, AF)
  }
  copyWords(FF, cF, IF, KF) {
    let sF = this.sourceWords.get(cF);
    sF || (sF = new Uint32Array(cF, 0, cF.byteLength >> 2), this.sourceWords.set(cF, sF));
    const AF = this.words;
    for (let uF = 0; uF < KF; uF++) AF[FF + uF] = sF[IF + uF]
  }
  move(FF, cF, IF) {
    this.bytes.copyWithin(cF, FF, FF + IF), this.markDirty(cF, cF + IF)
  }
  flush() {
    for (const cF of this.retired) this.onReplaced(cF), cF.destroy();
    this.retired.length = 0;
    const FF = this.dirtyStarts.length;
    if (FF > 0) {
      const {
        dirtyStarts: cF,
        dirtyEnds: IF,
        order: KF
      } = this;
      KF.length = FF;
      for (let iF = 0; iF < FF; iF++) KF[iF] = iF;
      FF > 1 && KF.sort(((FF, IF) => cF[FF] - cF[IF]));
      const sF = this.mergeGap;
      let AF = cF[KF[0]],
        uF = IF[KF[0]];
      for (let iF = 1; iF < FF; iF++) {
        const FF = KF[iF];
        cF[FF] - uF <= sF ? uF = Math.max(uF, IF[FF]) : (this.send(AF, uF), AF = cF[FF], uF = IF[FF])
      }
      this.send(AF, uF), cF.length = 0, IF.length = 0
    }
    this.holding = !1
  }
  lG() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const FF = this.freed;
    for (let cF = 0; cF < FF.length; cF += 2) this.xB.free(FF[cF] / so, FF[cF + 1] / so);
    FF.length = 0
  }
  send(FF, cF) {
    this.device.queue.writeBuffer(this.gpu, FF, this.bytes.buffer, FF, cF - FF);
    for (const IF of this.replaced) {
      const KF = Math.min(cF, IF.size);
      KF > FF && this.device.queue.writeBuffer(IF, FF, this.bytes.buffer, FF, KF - FF)
    }
  }
  markDirty(FF, cF) {
    FF &= -4, cF = cF + 3 & -4, this.holding ? (this.dirtyStarts.push(FF), this.dirtyEnds.push(cF)) : this.send(FF, cF)
  }
  grow(FF) {
    const cF = this.xB.capacity,
      IF = Math.max(2 * cF, FF),
      KF = new Uint8Array(IF * so);
    KF.set(this.bytes);
    const sF = this.gpu;
    this.gpu = this.createGpu(KF.byteLength), this.bytes = KF, this.words = new Uint32Array(KF.buffer), this.xB.grow(IF), sF && (this.replaced.push(sF), this.onReplaced(sF)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, cF * so)
  }
  createGpu(FF) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: FF,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function uo(FF) {
  return Array.isArray(FF) ? new Float32Array(FF) : FF
}

function io(FF, cF, IF, KF, sF) {
  const AF = jF(sF),
    uF = Math.min(sF, KF.byteLength);
  if (AF === uF && KF.byteOffset % 4 === 0) return void FF.queue.writeBuffer(cF, IF, KF.buffer, KF.byteOffset, AF);
  const iF = new Uint8Array(AF);
  iF.set(new Uint8Array(KF.buffer, KF.byteOffset, uF)), FF.queue.writeBuffer(cF, IF, iF)
}

function bo(FF, cF, IF) {
  const KF = "linear",
    sF = "nearest";
  let AF = sF,
    uF = sF,
    iF = "nearest",
    bF = !cF;
  switch (FF) {
    case 11:
      AF = KF, uF = KF;
      break;
    case 3:
      AF = KF, uF = KF, iF = cF ? "linear" : "nearest";
      break;
    case 8:
      iF = cF ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      uF = KF;
      break;
    case 6:
      uF = KF, iF = cF ? "linear" : "nearest";
      break;
    case 7:
      uF = KF, bF = !0;
      break;
    case 9:
      AF = KF;
      break;
    case 10:
      AF = KF, iF = cF ? "linear" : "nearest";
      break;
    case 2:
      AF = KF, uF = KF, IF > 1 ? (iF = "linear", bF = !1) : bF = !0;
      break;
    case 12:
      AF = KF, bF = !0;
      break;
    default:
      bF = !0
  }
  return IF > 1 && !bF ? {
    magFilter: KF,
    minFilter: KF,
    mipmapFilter: "linear",
    maxAnisotropy: IF
  } : {
    magFilter: AF,
    minFilter: uF,
    mipmapFilter: iF,
    ...bF ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function oo(FF) {
  return 0 === FF ? "clamp-to-edge" : 2 === FF ? "mirror-repeat" : "repeat"
}
class ro {
  constructor(FF, cF) {
    let {
      vertexArena: IF = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = FF, this.device = cF, this.buffers = new WeakMap, this.IIF = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = IF ? this.createArena() : null
  }
  createArena() {
    return new Ao(this.device, (FF => {
      var cF;
      null === (cF = this.onDestroy) || void 0 === cF || cF.call(this, FF), this.gpuBuffersVersion++
    }))
  }
  rebind(FF, cF) {
    this.engine = FF, this.device = cF, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const IF of this.liveUploads) IF.rebind();
    for (const IF of this.rebindWaiters.splice(0)) IF()
  }
  flushUploads() {
    var FF;
    null === (FF = this.arena) || void 0 === FF || FF.flush()
  }
  endUploadFrame() {
    var FF;
    null === (FF = this.arena) || void 0 === FF || FF.lG()
  }
  vertexBufferCreated(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IF ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(FF);
    const sF = uo(cF);
    FF.capacity = sF.byteLength, this.buffers.set(FF, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: IF && null !== this.arena,
      pending: sF,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: KF
    })
  }
  vertexBufferUpdated(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      KF = arguments.length > 3 ? arguments[3] : void 0;
    const sF = this.buffers.get(FF);
    if (!sF) return;
    const AF = uo(cF),
      uF = void 0 === KF ? AF.byteLength : Math.min(KF, AF.byteLength);
    this.update(sF, AF, IF, uF)
  }
  vertexBufferFloatsUpdated(FF, cF, IF, KF) {
    const sF = this.buffers.get(FF);
    if (!sF) return;
    const AF = IF * Float32Array.BYTES_PER_ELEMENT,
      uF = (KF - IF) * Float32Array.BYTES_PER_ELEMENT;
    sF.slot >= 0 && uF > 0 && AF + uF <= sF.size ? this.writeSlot(sF, AF, cF, cF.byteOffset + AF, uF, !1) : sF.gpu && uF > 0 && AF + uF <= sF.gpu.size ? this.device.queue.writeBuffer(sF.gpu, AF, cF.buffer, cF.byteOffset + AF, uF) : this.update(sF, cF.subarray(IF, KF), AF, uF)
  }
  indexBufferCreated(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(FF);
    const KF = function(FF) {
      if (FF instanceof Uint16Array || FF instanceof Uint32Array) return FF;
      for (let cF = 0; cF < FF.length; cF++)
        if (FF[cF] >= 65535) return new Uint32Array(FF);
      return new Uint16Array(FF)
    }(cF);
    FF.is32Bits = 4 === KF.BYTES_PER_ELEMENT, FF.capacity = KF.byteLength, this.buffers.set(FF, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: KF,
      ownsPending: KF !== cF,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: IF
    })
  }
  bufferDeleted(FF) {
    const cF = this.buffers.get(FF);
    null !== cF && void 0 !== cF && cF.gpu ? (this.destroyBuffer(cF.gpu), this.gpuBuffersVersion++) : cF && cF.slot >= 0 && (this.arena.free(cF.slot, cF.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(FF)
  }
  update(FF, cF, IF, KF) {
    if (FF.slot >= 0) this.updateSlot(FF, cF, IF, KF);
    else if (FF.gpu) {
      if (IF + jF(KF) > FF.gpu.size) {
        const cF = this.device.createBuffer({
            label: FF.label,
            size: jF(Math.max(2 * FF.gpu.size, IF + KF)),
            usage: FF.usage | GPUBufferUsage.COPY_SRC
          }),
          sF = this.device.createCommandEncoder();
        sF.copyBufferToBuffer(FF.gpu, 0, cF, 0, FF.gpu.size), this.device.queue.submit([sF.finish()]), this.destroyBuffer(FF.gpu), this.gpuBuffersVersion++, FF.gpu = cF
      }
      io(this.device, FF.gpu, IF, cF, KF)
    } else {
      const AF = new Uint8Array(cF.buffer, cF.byteOffset, KF),
        uF = FF.pending;
      if (uF && FF.ownsPending && IF + KF <= uF.byteLength) new Uint8Array(uF.buffer, uF.byteOffset, uF.byteLength).set(AF, IF);
      else if (uF && 0 === IF && KF === uF.byteLength && cF.byteLength === KF) FF.pending = cF, FF.ownsPending = !1;
      else {
        var sF;
        const cF = new Uint8Array(Math.max(null !== (sF = null === uF || void 0 === uF ? void 0 : uF.byteLength) && void 0 !== sF ? sF : 0, IF + KF));
        uF && cF.set(new Uint8Array(uF.buffer, uF.byteOffset, uF.byteLength)), cF.set(AF, IF), FF.pending = cF, FF.ownsPending = !0
      }
    }
  }
  updateSlot(FF, cF, IF, KF) {
    const sF = this.arena;
    IF + jF(KF) > FF.size && (FF.size = jF(Math.max(2 * FF.size, IF + KF)), sF.growTo(FF.slot + FF.size), this.gpuBuffersVersion++), 0 === KF ? this.writeSlot(FF, IF, ko, 0, 4, !1) : this.writeSlot(FF, IF, cF, cF.byteOffset, KF, !0)
  }
  writeSlot(FF, cF, IF, KF, sF, AF) {
    const uF = cF + (AF ? jF(sF) : sF);
    uF > FF.slotBytes && this.moveSlot(FF, uF), this.arena.write(FF.slot + cF, IF, KF, sF, AF)
  }
  moveSlot(FF, cF) {
    const IF = this.arena,
      KF = Ao.slotBytes(Math.max(cF, Math.min(2 * FF.slotBytes, FF.size))),
      sF = IF.allocate(KF, null, FF.size);
    IF.move(FF.slot, sF, FF.slotBytes), IF.free(FF.slot, FF.slotBytes), FF.slot = sF, FF.slotBytes = KF, this.gpuBuffersVersion++
  }
  cover(FF, cF) {
    const IF = this.buffers.get(FF);
    if (!IF || IF.slot < 0) return !1;
    const KF = Math.min(cF, IF.size);
    return !(KF <= IF.slotBytes) && (this.moveSlot(IF, KF), !0)
  }
  destroyBuffer(FF) {
    var cF;
    null === (cF = this.onDestroy) || void 0 === cF || cF.call(this, FF), FF.destroy()
  }
  gpuBuffer(FF) {
    const cF = this.buffers.get(FF);
    if (!cF) return null;
    if (cF.slot >= 0) return this.arena.buffer;
    if (cF.arena && cF.pending) {
      const FF = cF.pending,
        IF = this.arena;
      return cF.size = jF(FF.byteLength), cF.slotBytes = Ao.slotBytes(function(FF) {
        const cF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength);
        let IF = cF.length;
        if (FF.byteOffset % 4 === 0) {
          for (; IF % 4 !== 0 && 0 === cF[IF - 1];) IF--;
          if (IF % 4 === 0) {
            const cF = new Uint32Array(FF.buffer, FF.byteOffset, IF / 4);
            let KF = cF.length;
            for (; KF > 0 && 0 === cF[KF - 1];) KF--;
            IF = 4 * KF
          }
        }
        for (; IF > 0 && 0 === cF[IF - 1];) IF--;
        return IF
      }(FF)), cF.slot = IF.allocate(cF.slotBytes, FF, cF.size), cF.pending = null, IF.buffer
    }
    if (!cF.gpu && cF.pending) {
      const FF = cF.pending;
      cF.gpu = this.device.createBuffer({
        label: cF.label,
        size: jF(FF.byteLength),
        usage: cF.usage
      }), io(this.device, cF.gpu, 0, FF, FF.byteLength), cF.pending = null
    }
    return cF.gpu
  }
  gpuOffset(FF) {
    var cF, IF;
    const KF = null !== (cF = null === (IF = this.buffers.get(FF)) || void 0 === IF ? void 0 : IF.slot) && void 0 !== cF ? cF : -1;
    return KF < 0 ? 0 : KF
  }
  gpuEnd(FF) {
    var cF, IF;
    const KF = this.buffers.get(FF);
    return KF ? KF.slot >= 0 ? KF.slot + KF.size : null !== (cF = null === (IF = KF.gpu) || void 0 === IF ? void 0 : IF.size) && void 0 !== cF ? cF : 0 : 0
  }
  vertexInput(FF, cF, IF) {
    var KF, sF, AF, uF;
    return null !== (KF = null !== (sF = IF && this.modelInput(IF, cF)) && void 0 !== sF ? sF : null === (AF = null !== (uF = this.IIF.get(FF)) && void 0 !== uF ? uF : this.batchUploads.get(FF)) || void 0 === AF ? void 0 : AF.inputs[cF]) && void 0 !== KF ? KF : null
  }
  modelInput(FF, cF) {
    const IF = this.geometrySlot(FF);
    let KF = IF.inputs.get(cF);
    if (void 0 === KF) {
      const sF = FF.vertexAttributes.find((FF => FF.kind === cF));
      KF = sF ? new Yc(this.modelKey(IF, sF.data, !1), sF.offset, sF.stride, sF.components, !1, sF.glType, sF.isNormalized) : null, IF.inputs.set(cF, KF)
    }
    return KF
  }
  modelIndex(FF) {
    return FF.indexData && this.modelKey(this.geometrySlot(FF), FF.indexData, !0)
  }
  geometrySlot(FF) {
    var cF;
    let IF = FF.gpu[LF.f.lite];
    if ((null === (cF = IF) || void 0 === cF ? void 0 : cF.epoch) !== this.epoch) {
      const cF = new Map,
        KF = () => {
          for (const FF of cF.values()) this.bufferDeleted(FF)
        },
        sF = FF => {
          const IF = cF.get(FF);
          IF && this.vertexBufferUpdated(IF, FF)
        };
      IF = {
        keys: cF,
        inputs: new Map,
        release: KF,
        updated: sF,
        epoch: this.epoch
      }, FF.gpu[LF.f.lite] = IF
    }
    return IF
  }
  modelKey(FF, cF, IF) {
    let KF = FF.keys.get(cF);
    if (!KF) {
      if (IF) {
        const FF = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(FF, cF, "model-indices"), KF = FF
      } else KF = {
        capacity: 0
      }, this.vertexBufferCreated(KF, cF, !1, "model-vertices");
      FF.keys.set(cF, KF)
    }
    return KF
  }
  indexFormat(FF) {
    return FF.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(FF, cF) {
    --FF.refs > 0 || (this.releaseTexture(FF), co(FF.images), null !== cF && this.textures.delete(cF))
  }
  load(FF, cF) {
    const {
      epoch: IF
    } = this, KF = cF.decoded = async function(FF) {
      if ("cube" === FF.kind) return async function(FF) {
        if (6 !== FF.length) throw new Error(`${FF.length} files where six faces were expected`);
        const cF = await Io(FF.map((FF => vF(FF)))),
          IF = cF[0].width;
        return Io(cF.map((async FF => {
          if (FF.width === IF && FF.height === IF) return FF;
          try {
            return await createImageBitmap(FF, {
              ...gF,
              resizeWidth: IF,
              resizeHeight: IF
            })
          } finally {
            FF.close()
          }
        })))
      }(FF.files);
      if ("data" === FF.kind && FF.data) return [await createImageBitmap(new Blob([FF.data]), gF)];
      return [await vF(Go(FF))]
    }(FF.source).then((FF => {
      0 === cF.refs || IF !== this.epoch ? co(FF) : cF.images = FF
    }));
    this.track(cF, Go(FF.source), KF, (() => {
      cF.wanted && !cF.failed && cF.refs > 0 && this.upload(FF, cF)
    }))
  }
  canvasUpdated(FF, cF, IF) {
    const {
      state: KF
    } = this.textureSlot(FF);
    KF.dynamicSource = {
      invertY: cF,
      premultiplied: IF
    }, KF.dynamic && this.pushDynamic(FF.source, KF)
  }
  bindEngineTexture(FF, cF) {
    this.handleBindings.set(FF, cF)
  }
  async atlasArrays(FF) {
    const {
      device: cF,
      epoch: IF
    } = this;
    let KF;
    try {
      KF = await cc(cF, FF)
    } catch (AF) {
      if (IF === this.epoch) {
        if (!oc(cF)) throw AF;
        await new Promise((FF => {
          this.rebindWaiters.push(FF)
        }))
      }
      return this.atlasArrays(FF)
    }
    if (KF.forEach(((cF, IF) => {
        this.atlasSources.has(cF) || this.atlasSources.set(cF, {
          sources: FF,
          index: IF,
          stride: KF[0].layers
        })
      })), IF !== this.epoch) return KF;
    const sF = (0, wb.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const uF of KF) this.handleBindings.has(uF) || this.handleBindings.set(uF, {
      view: uF.texture.createView({
        dimension: "2d-array"
      }),
      sampler: sF
    });
    return KF
  }
  boundTexture(FF) {
    const cF = this.handleBindings.get(FF);
    if (cF) return cF;
    const IF = this.atlasSources.get(FF);
    if (IF) return this.rebuildAtlas(FF, IF), null;
    const KF = FF;
    if (KF.released) return null;
    const sF = this.textureSlot(KF, !0),
      {
        state: AF
      } = sF;
    if (!AF.view && (AF.wanted = !0, AF.loading || AF.failed || this.upload(KF, AF), !AF.view)) return null;
    const uF = this.chosenSampler(KF, sF),
      iF = sF.bound;
    return iF && iF.view === AF.view && iF.sampler === uF ? iF : (sF.bound = {
      view: AF.view,
      sampler: uF
    }, sF.bound)
  }
  rebuildAtlas(FF, cF) {
    let {
      sources: IF,
      index: KF,
      stride: sF
    } = cF;
    if (this.atlasRebuilds.has(FF)) return;
    this.atlasRebuilds.add(FF);
    const {
      epoch: AF
    } = this;
    this.atlasArrays(IF).then((cF => {
      cF[0].layers === sF && cF[KF] ? AF === this.epoch && this.handleBindings.set(FF, this.handleBindings.get(cF[KF])) : console.error(`Lite: the new device splits the atlas ${WF(IF.urls[0])} into other arrays than its materials read`)
    }), (FF => {
      console.error(`Lite: could not build the atlas ${WF(IF.urls[0])} again on a new device`, FF)
    }))
  }
  textureLoaded(FF) {
    var cF, IF;
    return null !== (cF = null === (IF = this.heldSlot(FF)) || void 0 === IF ? void 0 : IF.state.decoded) && void 0 !== cF ? cF : null
  }
  textureFailed(FF) {
    var cF;
    return !0 === (null === (cF = this.heldSlot(FF)) || void 0 === cF ? void 0 : cF.state.failed)
  }
  heldSlot(FF) {
    const cF = FF.gpu[LF.f.lite];
    return (null === cF || void 0 === cF ? void 0 : cF.epoch) === this.epoch ? cF : void 0
  }
  chosenSampler(FF, cF) {
    const {
      samplingMode: IF,
      wrapU: KF,
      wrapV: sF
    } = FF.sampler, AF = cF.state.hasMips, uF = function(FF, cF) {
      const {
        bilinear: IF,
        trilinear: KF
      } = LF.j;
      return !cF && FF !== IF || 11 !== FF && FF !== KF && FF !== IF ? 1 : 4
    }(IF, AF), iF = cF.sampler;
    if (iF && iF.samplingMode === IF && iF.hasMips === AF && iF.anisotropy === uF && iF.wrapU === KF && iF.wrapV === sF) return iF.sampler;
    const bF = this.samplerFor(IF, AF, uF, KF, sF);
    return cF.sampler = {
      samplingMode: IF,
      hasMips: AF,
      anisotropy: uF,
      wrapU: KF,
      wrapV: sF,
      sampler: bF
    }, bF
  }
  releaseTexture(FF) {
    var cF, IF;
    FF.view && (null === (IF = this.onDestroy) || void 0 === IF || IF.call(this, FF.view));
    null === (cF = FF.destroy) || void 0 === cF || cF.call(FF)
  }
  textureSlot(FF) {
    let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const IF = FF.gpu[LF.f.lite];
    if ((null === IF || void 0 === IF ? void 0 : IF.epoch) === this.epoch) return IF;
    const KF = function(FF) {
      let {
        source: cF,
        sampler: IF
      } = FF;
      return "canvas" === cF.kind ? null : `${cF.kind}|${Go(cF)}|${IF.noMipmap}|${IF.samplingMode}|${IF.invertY}`
    }(FF);
    let sF = null === KF ? void 0 : this.textures.get(KF);
    var AF;
    sF || (sF = {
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
      dynamicSource: null !== (AF = null === IF || void 0 === IF ? void 0 : IF.state.dynamicSource) && void 0 !== AF ? AF : null
    }, null !== KF && (this.textures.set(KF, sF), this.load(FF, sF), cF && !IF && this.firstBindDecodes++));
    sF.refs++;
    const uF = sF,
      {
        epoch: iF
      } = this,
      bF = {
        state: sF,
        bound: null,
        sampler: null,
        release: () => {
          iF === this.epoch && this.releaseSlot(uF, KF)
        },
        epoch: iF
      };
    return FF.gpu[LF.f.lite] = bF, bF
  }
  samplerFor(FF, cF, IF, KF, sF) {
    const AF = `${FF}|${cF}|${IF}|${KF}|${sF}`;
    let uF = this.samplers.get(AF);
    if (!uF) {
      const iF = {
        ...bo(FF, cF, IF),
        addressModeU: oo(KF),
        addressModeV: oo(sF)
      };
      uF = (0, wb.b)(this.engine, iF), this.samplers.set(AF, uF)
    }
    return uF
  }
  upload(FF, cF) {
    const {
      source: IF,
      sampler: KF
    } = FF;
    cF.hasMips = !KF.noMipmap, "canvas" === IF.kind ? this.createDynamic(IF, cF) : "cube" === IF.kind ? this.uploadCube(cF, IF.luminance) : this.uploadImage(cF, !0 === KF.invertY, IF.url)
  }
  uploadImage(FF, cF, IF) {
    const [KF] = FF.images;
    FF.images = null;
    const {
      epoch: sF
    } = this, AF = (0, Eb.e)(this.engine, KF, {
      mipMaps: FF.hasMips,
      invertY: cF,
      srgb: !1
    }).then((cF => {
      KF.close(), 0 !== FF.refs && sF === this.epoch ? (FF.view = cF.view, FF.destroy = cF.texture.destroy.bind(cF.texture)) : cF.texture.destroy()
    }));
    this.track(FF, IF, AF)
  }
  track(FF, cF, IF, KF) {
    const {
      epoch: sF
    } = this;
    FF.loading = !0, this.pending++, IF.catch((IF => {
      sF === this.epoch && (FF.failed = !0, console.warn(`Lite: could not load texture ${WF(cF)}`, IF))
    })).finally((() => {
      sF === this.epoch && (FF.loading = !1, this.pending--, null === KF || void 0 === KF || KF())
    }))
  }
  uploadCube(FF, cF) {
    const IF = FF.images;
    FF.images = null;
    const KF = Fo(this.engine, this.device, IF, (0, LF.A)(cF), FF.hasMips);
    FF.view = KF.createView({
      dimension: "cube"
    }), FF.destroy = () => {
      KF.destroy()
    }
  }
  createDynamic(FF, cF) {
    const {
      canvas: IF
    } = FF, KF = (0, gb.e)(this.engine, Math.max(1, IF.width), Math.max(1, IF.height), {
      mipMaps: cF.hasMips,
      srgb: !1
    });
    cF.dynamic = KF, cF.view = KF.view, cF.destroy = () => {
      KF.texture.destroy()
    }, this.pushDynamic(FF, cF)
  }
  pushDynamic(FF, cF) {
    const IF = cF.dynamicSource,
      KF = cF.dynamic,
      {
        canvas: sF
      } = FF;
    if (IF && KF && 0 !== sF.width && 0 !== sF.height) return sF.width !== KF.width || sF.height !== KF.height ? (this.releaseTexture(cF), cF.dynamic = null, cF.view = null, void this.createDynamic(FF, cF)) : void(0, gb.g)(this.engine, KF, sF, {
      invertY: IF.invertY,
      premultiplyAlpha: IF.premultiplied
    })
  }
}

function Go(FF) {
  return "cube" === FF.kind ? FF.rootUrl : "canvas" === FF.kind ? "canvas" : FF.url
}
const ko = new Uint8Array(4);
var Qo = IF(41787);

function Yo(FF) {
  const cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  FF._colorAttachment.storeOp = FF._targetSignature._sampleCount > 1 ? cF : "store";
  const IF = FF._renderPassDescriptor.depthStencilAttachment;
  IF && (IF.depthStoreOp = cF, IF.stencilStoreOp && (IF.stencilStoreOp = cF))
}
var zo = IF(40762),
  Bo = IF(40302),
  Jo = IF(40350),
  So = IF(40376),
  Vo = IF(42816);
const to = new Float64Array([1, 1, 1]),
  Ro = new Float64Array([0, 1, 0]),
  po = new Float64Array(4),
  fo = new Float32Array(16),
  Mo = new Float64Array(3),
  eo = new Float64Array(4);

function Do(FF, cF, IF) {
  FF.fov = cF.fov, FF.near = cF.near, FF.far = cF.far, FF.renderWidth = IF.renderWidth, FF.renderHeight = IF.renderHeight, (0, So.s)(cF.holderRotation, 0, po, 0), (0, So.b)(to, 0, po, 0, cF.holderPosition, 0, fo);
  const KF = cF.GcF;
  Mo[0] = KF[0], Mo[1] = KF[1], Mo[2] = KF[2] + 1;
  const sF = FF.viewMatrix;
  (0, So.k)(KF, Mo, Ro, sF), (0, So.g)(sF, 0, sF), (0, So.n)(sF, fo, 0, sF), (0, So.g)(sF, 0, sF);
  const AF = FF.worldMatrix;
  (0, So.g)(sF, 0, AF), FF.eye[0] = AF[12], FF.eye[1] = AF[13], FF.eye[2] = AF[14], eo[0] = FF.fov, eo[1] = FF.renderWidth / FF.renderHeight, eo[2] = FF.near, eo[3] = FF.far, (0, So.q)(eo, FF.projectionMatrix), (0, So.n)(sF, FF.projectionMatrix, 0, FF.viewProjectionMatrix), (0, Vo.f)(FF.viewProjectionMatrix, FF.frustum)
}

function Lo(FF, cF) {
  let IF = FF.frustumPlanes;
  IF || (IF = FF.frustumPlanes = Array.from({
    length: 6
  }, (() => new zo.d(0, 0, 0, 0))));
  for (let KF = 0; KF < 6; KF++) {
    const FF = IF[KF].normal;
    FF._x = cF[4 * KF], FF._y = cF[4 * KF + 1], FF._z = cF[4 * KF + 2], FF._isDirty = !0, IF[KF].d = cF[4 * KF + 3]
  }
}

function Co(FF, cF) {
  const IF = cF.clearColor;
  FF.clearColour[0] = IF.r, FF.clearColour[1] = IF.g, FF.clearColour[2] = IF.b, FF.clearColour[3] = IF.a;
  const KF = cF.ambientColor;
  FF.ambientColour[0] = KF.r, FF.ambientColour[1] = KF.g, FF.ambientColour[2] = KF.b, FF.animationRatio = cF.animationRatio, FF.frameId = cF.frameId, FF.version++
}

function xo(FF, cF) {
  (0, Jo.E)(cF, FF.skyLightColour, 0, FF.ambientLightColour, 0), FF.cAF.set(cF.cAF)
}

function ao(FF) {
  const cF = FF.model.view;
  return cF.animTick = (0, Bo.g)(), cF.timeMs = performance.now(), Co(cF, FF.bB), FF.Nk.xY && xo(cF, FF), FF.model.update(cF.frameId), cF
}

function qo(FF) {
  const cF = FF.bB,
    {
      view: IF,
      rcF: KF
    } = FF.model;
  return Do(IF, KF, cF.gY()), cF.onBeforeRenderObservable.notifyObservers(cF), Lo(cF, IF.frustum), cF.onBeforeCameraRenderObservable.notifyObservers(cF.activeCamera), ao(FF)
}
var Po = IF(40439),
  To = IF(40807);

function Xo(FF) {
  var cF, IF;
  const KF = (0, eF.gb)(FF);
  if (!KF || KF.diffuseTexture && (0, To.i)(FF)) return null;
  const sF = null === (cF = (0, eF.C)(KF, fF.h.name)) || void 0 === cF ? void 0 : cF.state,
    AF = null === (IF = (0, eF.C)(KF, rb.c.name)) || void 0 === IF ? void 0 : IF.state,
    uF = new Float32Array(16);
  return function(FF, cF, IF, KF, sF) {
    var AF, uF;
    const iF = Vs;
    sF.set(FF.diffuseColor, iF.diffuse), sF[iF.diffuse + 3] = FF.alpha, sF.set(FF.ambientColor, iF.ambientAndCutoff), sF[iF.ambientAndCutoff + 3] = FF.alphaCutOff, sF.set(FF.emissiveColor, iF.emissiveAndLevel), sF[iF.emissiveAndLevel + 3] = null !== (AF = null === (uF = FF.diffuseTexture) || void 0 === uF ? void 0 : uF.level) && void 0 !== AF ? AF : 1, sF[iF.anim + 3] = KF ? 1 : 0, null !== cF && void 0 !== cF && cF.animDataPerTex ? (sF[iF.anim + 1] = Bo.d, sF[iF.anim + 2] = cF.animDataPerTex.length / 3 - 1) : IF && (sF[iF.anim + 1] = IF.numAnimStates, sF[iF.anim + 2] = IF.ticksPerAnimState)
  }(KF, sF, AF, (0, To.l)(FF), uF), {
    model: KF,
    atlas: sF,
    texture: sF ? "atlas" : KF.diffuseTexture ? "single" : "none",
    animated: sF ? !!sF.animDataPerTex : !!AF,
    liquid: (0, To.j)(FF),
    customRenderMat: (0, To.i)(FF),
    uniformData: uF
  }
}
var yo = IF(4557);
class Ho {
  constructor(FF) {
    this.units = FF, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var FF;
    this.buffer.destroy(), null === (FF = this.twin) || void 0 === FF || FF.destroy()
  }
}
class Oo {
  constructor(FF, cF) {
    this.arena = FF, this.xB = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.xB = new Ko(cF);
    const IF = new Ho(cF);
    IF.buffer = this.createBuffer(IF, !1), this.backings.push(IF), this.refresh()
  }
  get capacity() {
    return this.xB.capacity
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
    let FF = 0;
    for (const cF of this.backings) FF += cF.units * (this.arena.unitBytes + (cF.twin ? this.arena.twinUnitBytes : 0));
    return FF
  }
  holds(FF) {
    return FF.start + FF.length <= this.usable
  }
  bindable(FF) {
    return !FF || !!this.twin
  }
  draws(FF, cF) {
    return this.holds(FF) && this.bindable(cF)
  }
  lost(FF) {
    return this.dropped || FF.start + FF.length > this.capacity
  }
  write(FF, cF) {
    const {
      device: IF,
      unitBytes: KF
    } = this.arena;
    for (const sF of this.backings) {
      const AF = (sF.units - FF.start) * KF;
      AF > 0 && IF.queue.writeBuffer(sF.buffer, FF.start * KF, cF, 0, Math.min(cF.byteLength, AF))
    }
  }
  writeLight(FF, cF) {
    const {
      device: IF,
      twinUnitBytes: KF,
      verticesPerUnit: sF
    } = this.arena, {
      light: AF,
      count: uF
    } = this.arena.twinLight(cF, Math.min(cF.length, FF.length * sF));
    for (const iF of this.backings) {
      iF.twin || (iF.twin = this.createBuffer(iF, !0));
      const cF = (iF.units - FF.start) * sF;
      cF > 0 && IF.queue.writeBuffer(iF.twin, FF.start * KF, AF, 0, Math.min(uF, cF))
    }
  }
  grow(FF) {
    this.arena.assertNotDrawing();
    const {
      device: cF,
      unitBytes: IF,
      label: KF
    } = this.arena, sF = this.backings[this.backings.length - 1], AF = new Ho(FF), uF = cF.createCommandEncoder({
      label: `${KF}-grow`
    });
    AF.buffer = this.createBuffer(AF, !1), uF.copyBufferToBuffer(sF.buffer, 0, AF.buffer, 0, sF.units * IF), sF.twin && (AF.twin = this.createBuffer(AF, !0), uF.copyBufferToBuffer(sF.twin, 0, AF.twin, 0, sF.units * this.arena.twinUnitBytes)), cF.queue.submit([uF.finish()]), this.backings.push(AF), this.xB.grow(FF)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const FF of this.backings) FF.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(FF, cF) {
    const {
      device: IF,
      unitBytes: KF,
      twinUnitBytes: sF,
      usage: AF,
      label: uF
    } = this.arena;
    IF.pushErrorScope("out-of-memory");
    const iF = IF.createBuffer({
      label: cF ? `${uF}-light` : uF,
      size: FF.units * (cF ? sF : KF),
      usage: (cF ? this.arena.twinUsage : AF) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, IF.popErrorScope().then((IF => {
      this.arena.awaitingVerdict--, this.settle(FF, cF, !IF, !0)
    }), (IF => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${uF} buffer, taken as failed: ${String(IF)}`), this.settle(FF, cF, !1, !1)
    })), iF
  }
  settle(FF, cF, IF, KF) {
    const sF = this.backings.indexOf(FF);
    if (!(this.dropped || sF < 0)) {
      if (!IF) {
        if (KF && this.arena.ranOutOfMemory(FF.units, FF.units * (cF ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === sF) return void this.drop();
        for (const FF of this.backings.splice(sF)) FF.destroy();
        return this.xB.truncate(this.backings[sF - 1].units), this.growable = !1, void this.promote()
      }
      cF ? FF.twinReady = !0 : (FF.bufferReady = !0, this.arena.allocatedBuffer(FF.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: FF
    } = this;
    let cF = 0;
    for (; cF + 1 < FF.length && FF[cF].ready && FF[cF + 1].ready;) cF++;
    for (const IF of FF.splice(0, cF)) IF.destroy();
    this.refresh()
  }
  refresh() {
    const FF = this.backings[0];
    this.buffer = FF.buffer, this.twin = FF.twinReady ? FF.twin : null, this.usable = !this.dropped && FF.bufferReady ? FF.units : 0
  }
}
class Uo {
  constructor(FF, cF, IF, KF) {
    let {
      verticesPerUnit: sF = 1,
      twinUsage: AF = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = FF, this.unitBytes = cF, this.usage = IF, this.label = KF, this.pages = [], this.yG = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, qc.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), cF % 4 !== 0) throw new Error(`${KF}: ${cF}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = sF, this.twinUsage = AF, this.twinValueBytes = sF > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * sF
  }
  twinLight(FF, cF) {
    if (4 === this.twinValueBytes) return this.widened.length < cF && (this.widened = new Float32Array(Math.max(cF, 2 * this.widened.length))), this.widened.set(FF.subarray(0, cF)), {
      light: this.widened,
      count: cF
    };
    const IF = cF % this.verticesPerUnit;
    if (0 === IF) return {
      light: FF,
      count: cF
    };
    const KF = cF - IF + this.verticesPerUnit;
    return this.padded.length < KF && (this.padded = new Uint16Array(Math.max(KF, 2 * this.padded.length))), this.padded.set(FF.subarray(0, cF)), this.padded.fill(0, cF, KF), {
      light: this.padded,
      count: KF
    }
  }
  allocate(FF) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), FF > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const sF of this.pages) {
      const cF = sF.xB.allocate(FF);
      if (cF >= 0) return {
        page: sF,
        start: cF,
        length: FF
      }
    }
    const cF = this.pages[this.pages.length - 1];
    if (null !== cF && void 0 !== cF && cF.canGrow) {
      const IF = Math.min(this.ceiling, Math.max(2 * cF.capacity, cF.capacity + FF));
      if (IF - cF.capacity >= FF) return cF.grow(IF), {
        page: cF,
        start: cF.xB.allocate(FF),
        length: FF
      }
    }
    cF && cF !== this.pages[0] && 0 === cF.xB.used && cF.drop();
    const IF = Math.floor(1048576 / this.unitBytes),
      KF = new Oo(this, Math.max(FF, Math.min(this.ceiling, IF)));
    return this.pages.push(KF), {
      page: KF,
      start: KF.xB.allocate(FF),
      length: FF
    }
  }
  free(FF) {
    this.assertNotDrawing(), FF.page.xB.free(FF.start, FF.length), this.dropIfEmpty(FF.page)
  }
  reallocate(FF, cF, IF) {
    if (this.assertNotDrawing(), !FF.page.draws(FF, IF)) {
      this.free(FF);
      const IF = this.allocate(cF);
      return IF && {
        range: IF,
        SG: !1
      }
    }
    if (FF.page.xB.free(FF.start, FF.length), cF <= this.limit)
      for (const sF of this.pages) {
        const KF = sF.bindable(IF) ? sF.xB.allocate(cF, sF.usable) : -1;
        if (KF >= 0) return this.dropIfEmpty(FF.page), {
          range: {
            page: sF,
            start: KF,
            length: cF
          },
          SG: !1
        }
      }
    FF.page.xB.take(FF.start, FF.length);
    const KF = this.allocate(cF);
    return !KF || KF.page.draws(KF, IF) ? (this.free(FF), KF && {
      range: KF,
      SG: !1
    }) : {
      range: KF,
      SG: !0
    }
  }
  dropIfEmpty(FF) {
    0 === FF.xB.used && FF !== this.pages[0] && FF !== this.pages[this.pages.length - 1] && FF.drop()
  }
  retire() {
    for (const FF of this.pages) FF.retire()
  }
  remove(FF) {
    const cF = this.pages.indexOf(FF);
    cF >= 0 && this.pages.splice(cF, 1)
  }
  ranOutOfMemory(FF, cF) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${cF}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, FF), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, FF) / 2));
    const IF = performance.now();
    IF >= this.shortageUntil && (this.forgetFailedAt = IF + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = IF + 1e3)
  }
  allocatedBuffer(FF) {
    FF >= this.failed && (this.failed = 1 / 0);
    const cF = Math.min(2 * FF, Math.floor((FF + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, cF))
  }
  stats() {
    let FF = 0,
      cF = 0,
      IF = 0,
      KF = 0;
    for (const sF of this.pages) FF += sF.capacity, cF += sF.xB.used, IF += sF.hasTwin ? sF.capacity * this.twinUnitBytes : 0, KF += sF.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: FF * this.unitBytes,
      usedBytes: cF * this.unitBytes,
      twinBytes: IF,
      allocatedBytes: KF
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: FF,
      maxStorageBufferBindingSize: cF
    } = this.device.limits;
    let IF = Math.floor(Math.min(67108864, FF) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (IF = Math.min(IF, Math.floor(cF / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (IF = Math.min(IF, Math.floor(cF / this.twinUnitBytes))), IF
  }
}
const ho = 16383;

function mo(FF, cF, IF, KF, sF) {
  let AF = 0;
  for (let uF = IF; uF < KF; uF += ho) FF.drawIndexed(6 * Math.min(ho, KF - uF), 1, 0, cF + 4 * uF, sF), AF++;
  return AF
}
class no {
  constructor(FF, cF) {
    this.recordsGroup = cF, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const IF = DI.f.strideWithoutAtlas;
    this.vertexArena = new Uo(FF, IF, GPUBufferUsage.VERTEX, `terrain-vertices-${IF}`), this.quadArena = new Uo(FF, Po.c, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const KF = (0, LI.f)(new Uint16Array(98298), ho);
    this.quadPattern = FF.createBuffer({
      label: "terrain-quad-pattern",
      size: KF.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), FF.queue.writeBuffer(this.quadPattern, 0, KF)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(FF, cF, IF, KF, sF) {
    const AF = cF.packedVertices,
      uF = AF ? this.quadArena : this.vertexArena,
      iF = AF ? IF : KF,
      bF = FF.vertices;
    let oF;
    if (bF && bF.page.arena === uF) oF = uF.reallocate(bF, iF, sF);
    else {
      const FF = uF.allocate(iF),
        cF = !!FF && !!bF && bF.page.draws(bF, sF) && !FF.page.draws(FF, sF);
      !cF && bF && bF.page.arena.free(bF), oF = FF && {
        range: FF,
        SG: cF
      }
    }
    if (!oF) return FF.vertices = null, FF.lit = !1, "tooBig";
    const {
      range: rF
    } = oF, GF = AF ? new Uint8Array(AF.buffer, AF.byteOffset, AF.byteLength) : new Uint8Array(cF.vertices);
    return rF.page.write(rF, GF), oF.SG ? rF : (FF.vertices = rF, FF.lit = !1, "placed")
  }
  setLight(FF, cF) {
    const {
      vertices: IF
    } = FF;
    IF && 0 !== cF.length && IF.page.live && (cF.length < FF.vertexCount ? IF.page.arena.warnOnce("shortLight", `a part's ${cF.length} light values are fewer than its ${FF.vertexCount} vertices, so its light is left as it was`) : (IF.page.writeLight(IF, cF), FF.lit = !0))
  }
  lightFullSky(FF, cF) {
    this.fullSky.length < cF && (this.fullSky = new Uint16Array(Math.max(cF, 4096)).fill(yo.g));
    for (const IF of FF) {
      const FF = IF.vertices;
      FF.page.live && (FF.page.writeLight(FF, this.fullSky), IF.lit = !0)
    }
  }
  backed(FF) {
    const {
      vertices: cF
    } = FF;
    return !!cF && cF.page.holds(cF)
  }
  lost(FF) {
    const {
      vertices: cF
    } = FF;
    return !!cF && cF.page.lost(cF)
  }
  release(FF) {
    FF.vertices && FF.vertices.page.arena.free(FF.vertices), FF.vertices = null, FF.lit = !1
  }
  setDrawing(FF) {
    this.forgetBound()
  }
  draw(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cF.faceCount;
    const AF = cF.vertices,
      uF = AF.page,
      iF = IF ? uF.twin : null;
    if (!uF.holds(AF) || IF && !iF) return 0;
    const {
      verticesPerUnit: bF
    } = uF.arena;
    let oF = AF.start * bF;
    this.boundPattern || (FF.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const rF = KF + sF;
    if (bF > 1) return uF.buffer === this.boundRecords && iF === this.boundRecordsLight || (FF.setBindGroup(1, this.recordsGroup(uF.buffer, iF)), this.boundRecords = uF.buffer, this.boundRecordsLight = iF), mo(FF, oF, KF, rF, cF.slot);
    uF.buffer !== this.boundVertices && (FF.setVertexBuffer(0, uF.buffer), this.boundVertices = uF.buffer), iF && iF !== this.boundLight && (FF.setVertexBuffer(1, iF), this.boundLight = iF);
    const GF = cF.faceCount;
    return rF <= GF ? mo(FF, oF, KF, rF, cF.slot) : mo(FF, oF, KF, GF, cF.slot) + mo(FF, oF, Math.max(KF, GF) - GF, rF - GF, cF.slot)
  }
  get buffersAwaitingVerdict() {
    let FF = 0;
    for (const cF of this.arenas()) FF += cF.awaitingVerdict;
    return FF
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Zo {
  constructor(FF, cF, IF, KF) {
    this.device = FF, this.splitBefore = cF, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = FF.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const sF = FF.createShaderModule({
      label: "scene-depth-copy",
      code: (AF = IF._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${AF?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var AF;
    FF.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: sF,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: sF,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((FF => {
      this.pipeline = FF, this.building = !1
    }), (FF => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", FF)
    })), IF._executeWithTransmission = () => this.execute(IF, KF)
  }
  get compiling() {
    return this.building
  }
  setWanted(FF) {
    this.wanted = FF
  }
  setPlanes(FF, cF) {
    FF === this.near && cF === this.far || (this.near = FF, this.far = cF, this.unproject[0] = FF / (cF - FF), this.unproject[1] = cF * FF / (cF - FF), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var FF, cF;
    return null !== (FF = null === (cF = this.copy) || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null
  }
  execute(FF, cF) {
    var IF;
    null === (IF = this.retired) || void 0 === IF || IF.destroy(), this.retired = null;
    const KF = pc(cF),
      sF = FF._transparentBindings,
      AF = this.wanted && this.pipeline ? this.splitIndex(sF) : -1,
      uF = FF._colorAttachment,
      iF = uF.resolveTarget;
    AF >= 0 && (uF.resolveTarget = void 0, Yo(FF, !0));
    let bF = KF.beginRenderPass(FF._renderPassDescriptor);
    bF.setBindGroup(0, FF._sceneBG);
    let oF = this.drawList(bF, cF, FF._opaqueBindings, 0, FF._opaqueBindings.length);
    if (oF += this.drawList(bF, cF, FF._directBindings, 0, FF._directBindings.length), oF += this.drawList(bF, cF, sF, 0, AF >= 0 ? AF : sF.length), bF.end(), AF < 0) return oF;
    Yo(FF);
    const rF = FF._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: GF,
        stencilLoadOp: kF
      } = rF,
      QF = uF.loadOp;
    uF.resolveTarget = iF;
    try {
      this.copyDepth(KF, FF), uF.loadOp = "load", rF.depthLoadOp = "load", kF && (rF.stencilLoadOp = "load"), bF = KF.beginRenderPass(FF._renderPassDescriptor), bF.setBindGroup(0, FF._sceneBG), oF += this.drawList(bF, cF, sF, AF, sF.length), bF.end()
    } finally {
      uF.loadOp = QF, rF.depthLoadOp = GF, rF.stencilLoadOp = kF
    }
    return oF
  }
  splitIndex(FF) {
    for (let cF = 0; cF < FF.length; cF++)
      if (FF[cF].renderable === this.splitBefore) return cF;
    return -1
  }
  drawList(FF, cF, IF, KF, sF) {
    let AF = null,
      uF = 0;
    for (let iF = KF; iF < sF; iF++) {
      const KF = IF[iF],
        sF = KF.renderable.mesh;
      sF && !1 === sF.visible || (KF.pipeline !== AF && (FF.setPipeline(KF.pipeline), AF = KF.pipeline), uF += KF.draw(FF, cF))
    }
    return uF
  }
  copyDepth(FF, cF) {
    var IF, KF;
    const sF = (null !== (IF = cF._config.depth) && void 0 !== IF ? IF : cF._config.rt)._depthTexture,
      AF = (null === (KF = this.copy) || void 0 === KF ? void 0 : KF.source) === sF ? this.copy : this.remakeCopy(sF),
      uF = FF.beginRenderPass(AF.pass);
    uF.setPipeline(this.pipeline), uF.setBindGroup(0, AF.bindGroup), uF.draw(3), uF.end()
  }
  remakeCopy(FF) {
    var cF, IF;
    this.retired = null !== (cF = null === (IF = this.copy) || void 0 === IF ? void 0 : IF.texture) && void 0 !== cF ? cF : null;
    const KF = this.device.createTexture({
        label: "scene-depth",
        size: [FF.width, FF.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      sF = KF.createView(),
      AF = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: FF.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      uF = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: sF,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: FF,
      texture: KF,
      view: sF,
      bindGroup: AF,
      pass: uF
    }, this.copy
  }
}
const jo = "rgba8unorm";

function No(FF) {
  return FF ? 15 : 1
}
class wo {
  constructor(FF, cF, IF, KF) {
    this.device = FF, this.terrain = KF, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = cF._targetSignature._sampleCount > 1, this.cameraBuffer = FF.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = FF.createBindGroupLayout({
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
    const sF = FF.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = FF.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: sF,
      entries: []
    });
    const AF = FF.createShaderModule({
      label: "sun-shadow-mask",
      code: (uF = this.edge, `${(0,Tc.K)()}${OK({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${uF?DK:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${No(uF)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${uF?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var uF;
    FF.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: FF.createPipelineLayout({
        bindGroupLayouts: [this.layout, sF, sF, xi(FF, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: AF,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: AF,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((FF => {
      this.pipeline = FF, this.building = !1
    }), (FF => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", FF)
    }));
    const iF = cF._executeWithTransmission;
    cF._executeWithTransmission = FF => this.execute(cF, IF, (() => iF ? iF(FF) : function(FF, cF) {
      const IF = pc(cF).beginRenderPass(FF._renderPassDescriptor);
      IF.setBindGroup(0, FF._sceneBG);
      let KF = Eo(IF, cF, FF._opaqueBindings);
      return KF += Eo(IF, cF, FF._directBindings), KF += Eo(IF, cF, FF._transparentBindings), IF.end(), KF
    }(cF, IF)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var FF, cF;
    return null !== (FF = null === (cF = this.targets) || void 0 === cF ? void 0 : cF.maskView) && void 0 !== FF ? FF : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(FF) {
    ! function(FF, cF) {
      const IF = FF.worldMatrix,
        KF = FF.projectionMatrix,
        sF = 1 / KF[0],
        AF = 1 / KF[5],
        uF = FF.far * FF.near / (FF.far - FF.near);
      cF[0] = FF.eye[0], cF[1] = FF.eye[1], cF[2] = FF.eye[2], cF[3] = 2 ** -23 / uF, cF[4] = IF[0] * sF, cF[5] = IF[1] * sF, cF[6] = IF[2] * sF, cF[7] = uF, cF[8] = IF[4] * AF, cF[9] = IF[5] * AF, cF[10] = IF[6] * AF, cF[11] = FF.near / (FF.far - FF.near), cF[12] = IF[8], cF[13] = IF[9], cF[14] = IF[10], cF[15] = 0
    }(FF, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(FF, cF, IF) {
    if (this.retire(), !this.terrain.readsMask) return IF();
    const KF = this.targetsFor(FF),
      sF = pc(cF),
      AF = FF._renderPassDescriptor.depthStencilAttachment;
    this.edge || (KF.prepass.depthStencilAttachment.view = AF.view);
    const uF = this.terrain.drawPrepass(sF, KF.prepass, FF._sceneBG);
    if (0 === uF) return IF();
    if (this.trace(sF, KF), this.edge) return uF + 1 + IF();
    const {
      depthLoadOp: iF,
      stencilLoadOp: bF
    } = AF;
    AF.depthLoadOp = "load", bF && (AF.stencilLoadOp = "load");
    try {
      return uF + 1 + IF()
    } finally {
      AF.depthLoadOp = iF, AF.stencilLoadOp = bF
    }
  }
  trace(FF, cF) {
    const IF = this.terrain.sunShadowGroup(),
      KF = FF.beginRenderPass(cF.trace);
    this.pipeline && IF && (KF.setPipeline(this.pipeline), KF.setBindGroup(0, cF.bindGroup), KF.setBindGroup(1, this.empty), KF.setBindGroup(2, this.empty), KF.setBindGroup(3, IF), KF.draw(3)), KF.end()
  }
  retire() {
    const FF = this.retired;
    var cF;
    FF && (FF.mask.destroy(), FF.normals.destroy(), null === (cF = FF.depth) || void 0 === cF || cF.destroy(), this.retired = null)
  }
  targetsFor(FF) {
    var cF, IF;
    const KF = (null !== (cF = FF._config.depth) && void 0 !== cF ? cF : FF._config.rt)._depthTexture;
    return (null === (IF = this.targets) || void 0 === IF ? void 0 : IF.source) === KF ? this.targets : this.remake(FF, KF)
  }
  remake(FF, cF) {
    var IF;
    this.retired = this.targets;
    const KF = [cF.width, cF.height],
      sF = this.device.createTexture({
        label: "sun-shadow-mask",
        size: KF,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      AF = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: KF,
        format: jo,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      uF = null !== (IF = FF._targetSignature._depthStencilFormat) && void 0 !== IF ? IF : cF.format,
      iF = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: KF,
        format: uF,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      bF = FF._renderPassDescriptor.depthStencilAttachment,
      oF = uF.includes("stencil"),
      rF = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: AF.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: iF ? iF.createView() : bF.view,
          depthClearValue: bF.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...oF ? {
            stencilClearValue: bF.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      GF = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== iF && void 0 !== iF ? iF : cF).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: AF.createView()
        }]
      }),
      kF = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: sF.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [No(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: cF,
      mask: sF,
      maskView: sF.createView(),
      normals: AF,
      depth: iF,
      bindGroup: GF,
      prepass: rF,
      trace: kF
    }, this.targets
  }
}

function Eo(FF, cF, IF) {
  let KF = null,
    sF = 0;
  for (const AF of IF) {
    const IF = AF.renderable.mesh;
    IF && !1 === IF.visible || (AF.pipeline !== KF && (FF.setPipeline(AF.pipeline), KF = AF.pipeline), sF += AF.draw(FF, cF))
  }
  return sF
}
const go = 6e4,
  Wo = {
    status: "ok"
  },
  vo = {
    status: "skipped"
  };
async function Fr(FF, cF) {
  const {
    isCancelled: IF
  } = FF;
  if (IF()) return {
    status: "NF"
  };
  const {
    target: KF
  } = cF;
  if (!KF) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const sF = [],
    AF = Promise.all(Array.from(new Set(FF.materials), (async IF => {
      sF.push(await async function(FF, cF, IF, KF) {
        const sF = {
          lighting: FF.lighting,
          dirLightCount: Math.min(FF.dirLightCount, 4),
          xY: FF.runtime
        };
        try {
          const AF = cF.material(KF);
          return AF && zs(cF.programKey(AF, !1, sF)) ? (await AF.ready, FF.isCancelled() ? Wo : AF.bindGroupLayout ? await async function(FF, cF, IF, KF) {
            const {
              device: sF
            } = FF;
            let AF, uF;
            sF.pushErrorScope("validation");
            try {
              AF = FF.pipelineBuild(cF, IF, KF)
            } finally {
              uF = sF.popErrorScope().catch((() => null))
            }
            const [iF, bF] = await Promise.all([uF, AF.built.then((() => null), (FF => null !== FF && void 0 !== FF ? FF : new Error("pipeline failed")))]);
            if (!iF && !bF) return Wo;
            const oF = await cr(AF.module),
              rF = oF.length > 0 ? oF.map((FF => `${AF.name} ${FF.lineNum}:${FF.linePos}: ${FF.message}`)).join("\n") : `${AF.name}: ${Ir(null!==bF&&void 0!==bF?bF:iF)}`;
            return {
              status: "failed",
              material: cF.model.name,
              message: rF
            }
          }(cF, AF, cF.programKey(AF, "none" !== AF.texture, sF), IF): (console.warn(`Shader pack: skipped the compile check for "${KF.name}", whose textures failed to load`), vo)) : Wo
        } catch (AF) {
          return {
            status: "failed",
            material: KF.name,
            message: Ir(AF)
          }
        }
      }(FF, cF, KF, IF))
    }))),
    uF = function(FF, cF) {
      let IF, KF, sF = !1;
      const AF = new Promise((AF => {
        var uF;
        IF = setTimeout((() => {
          AF("timeout")
        }), null !== (uF = cF.timeoutMs) && void 0 !== uF ? uF : go), KF = setInterval((() => {
          cF.isCancelled() && AF("NF")
        }), 50), FF.lost.then((() => {
          sF = !0, AF("lost")
        }))
      }));
      return {
        signal: AF,
        lost: () => sF,
        dispose: () => {
          clearTimeout(IF), clearInterval(KF)
        }
      }
    }(cF.device, FF);
  let iF;
  try {
    iF = await Promise.race([AF.then((() => "done")), uF.signal])
  } finally {
    uF.dispose()
  }
  if ("NF" === iF || IF()) return {
    status: "NF"
  };
  const bF = sF.find((FF => "failed" === FF.status));
  return bF && "lost" !== iF && !uF.lost() && await new Promise((FF => {
    setTimeout(FF, 0)
  })), "lost" === iF || uF.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : bF ? {
    status: "failed",
    failure: {
      material: bF.material,
      message: bF.message
    }
  } : "timeout" === iF ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(oF=FF.timeoutMs)&&void 0!==oF?oF:go)/1e3} s`), {
    status: "skipped"
  }) : sF.some((FF => "skipped" === FF.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var oF
}
async function cr(FF) {
  if (!FF) return [];
  try {
    return (await FF.getCompilationInfo()).messages.filter((FF => "error" === FF.type))
  } catch {
    return []
  }
}

function Ir(FF) {
  var cF;
  return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.message) && void 0 !== cF ? cF : String(FF)
}

function Kr(FF, cF, IF, KF, sF) {
  zs(cF) ? cr(KF).then((cF => {
    const [KF] = cF;
    rc(FF, "terrain", IF, sF, KF ? `${KF.lineNum}:${KF.linePos} error: ${KF.message}` : null)
  })) : rc(FF, "terrain", IF, sF)
}
var sr = IF(40443),
  Ar = IF(40456),
  ur = IF(40470),
  ir = IF(4547);

function br(FF, cF, IF, KF, sF) {
  const AF = Math.hypot(IF[0], IF[1], IF[2]);
  if (!(AF > 0)) return;
  const uF = [IF[0] / AF, IF[1] / AF, IF[2] / AF],
    iF = [Math.floor(cF[0]), Math.floor(cF[1]), Math.floor(cF[2])],
    bF = [0, 0, 0],
    oF = [1 / 0, 1 / 0, 1 / 0],
    rF = [1 / 0, 1 / 0, 1 / 0];
  for (let QF = 0; QF < 3; QF++) uF[QF] > 0 ? (bF[QF] = 1, oF[QF] = (iF[QF] + 1 - cF[QF]) / uF[QF], rF[QF] = 1 / uF[QF]) : uF[QF] < 0 && (bF[QF] = -1, oF[QF] = (iF[QF] - cF[QF]) / uF[QF], rF[QF] = -1 / uF[QF]);
  const {
    qG: GF
  } = FF;
  let kF = FF.AFF(iF[0], iF[1], iF[2]);
  for (;;) {
    const cF = oF[0] < oF[1] ? oF[0] < oF[2] ? 0 : 2 : oF[1] < oF[2] ? 1 : 2;
    if (oF[cF] > KF) return;
    const IF = bF[cF] > 0 ? iF[cF] + 1 : iF[cF];
    iF[cF] += bF[cF], oF[cF] += rF[cF];
    const AF = FF.AFF(iF[0], iF[1], iF[2]),
      uF = AF !== kF && !(FF.opaque[kF] && FF.opaque[AF]);
    if (uF) {
      const KF = [iF[0], iF[1], iF[2]];
      KF[cF] = IF;
      const AF = Math.floor(KF[0] / GF),
        uF = Math.floor(KF[1] / GF),
        bF = Math.floor(KF[2] / GF);
      !FF.isDrawn(AF, uF, bF) && FF.hasParts(AF, uF, bF) && sF.add(`${AF},${uF},${bF}`)
    }
    if (uF && FF.occluders[AF]) return;
    kF = AF
  }
}

function or(FF, cF) {
  return FF.group - cF.group || FF.nearest - cF.nearest
}
class rr {
  constructor(FF, cF) {
    this.device = FF, this.GV = cF, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var FF;
    const cF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.next++;
    if (8 * cF >= this.data.length) {
      const FF = new Float32Array(2 * this.data.length);
      FF.set(this.data), this.data = FF, this.words = new Uint32Array(FF.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.GV()
    }
    return cF
  }
  release(FF) {
    this.free.push(FF)
  }
  set(FF, cF, IF, KF, sF) {
    const AF = 8 * FF + Ds;
    this.data[AF] = cF, this.data[AF + 1] = IF, this.data[AF + 2] = KF, this.setVisibility(FF, sF)
  }
  setVisibility(FF, cF) {
    this.data[8 * FF + Ls] = cF, this.markDirty(FF, FF)
  }
  setFaces(FF, cF, IF) {
    const KF = 8 * FF;
    this.words[KF + Cs] = cF, this.words[KF + xs] = IF, this.markDirty(FF, FF)
  }
  markDirty(FF, cF) {
    this.dirtyMin = Math.min(this.dirtyMin, FF), this.dirtyMax = Math.max(this.dirtyMax, cF)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const Gr = es,
  kr = !0;
const Qr = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: Gr.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  Yr = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class zr {
  constructor(FF) {
    this.device = FF, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(Ss), this.dirLightUniforms = this.frameUniforms.subarray(Bs.dirLights, Bs.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, qc.b)(), this.faceGroups = !0, this.visibilityGraph = kr, this.visCull = kr, this.visCheck = !1, this.visCullMinDistance = ur.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Vr, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.xY = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new no(FF, ((FF, cF) => this.recordsGroup(FF, cF))), this.slots = new rr(FF, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = fc(FF), this.frameLayout = FF.createBindGroupLayout({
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
    }), this.frameBuffer = FF.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = FF.createSampler({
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
      bind: (FF, cF) => this.createBinding(this.opaqueRenderable, cF, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (FF, cF) => this.createBinding(this.transparentRenderable, cF, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(FF, cF) {
    this.sceneDepth = new Zo(this.device, this.transparentRenderable, FF, cF)
  }
  createFrameBindGroup() {
    let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== FF && void 0 !== FF ? FF : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== cF && void 0 !== cF ? cF : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(FF, cF) {
    const IF = null !== cF && void 0 !== cF ? cF : FF;
    let KF = this.recordsGroups.get(IF);
    return KF || (KF = this.createFrameBindGroup(FF, cF), this.recordsGroups.set(IF, KF)), KF
  }
  setChunkMesh(FF, cF, IF) {
    var KF;
    let sF = this.chunks.get(FF);
    sF ? (this.dropPending(sF), this.remeshOwed.delete(sF)) : (sF = {
      mesh: FF,
      slot: this.slots.allocate(),
      origin: [IF[0], IF[1], IF[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: FF.visibility,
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
    }, this.chunks.set(FF, sF), this.writeSlot(sF));
    const AF = (0, Po.e)(cF),
      uF = {
        material: FF.material ? this.materialFor(FF.material) : null,
        packed: !!cF.packedVertices,
        vertexCount: AF,
        faceCount: AF / 4,
        faceGroups: null !== (KF = cF.faceGroups) && void 0 !== KF ? KF : null
      };
    if (0 === uF.faceCount) return this.geometry.release(sF), void this.setShape(sF, uF);
    const iF = this.geometry.replace(sF, cF, uF.faceCount, AF, this.lighting);
    if ("tooBig" === iF) return this.setShape(sF, uF), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${sF.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === iF ? (sF.pendingLosses = 0, this.setShape(sF, uF), this.setFaces(sF)) : this.pending.set(sF, {
      ...uF,
      slot: sF.slot,
      vertices: iF,
      lit: !1
    }), cF.PY && this.setChunkMeshLight(FF, cF.PY)
  }
  setChunkMeshLight(FF, cF) {
    const IF = this.chunks.get(FF);
    var KF;
    IF && this.geometry.setLight(null !== (KF = this.pending.get(IF)) && void 0 !== KF ? KF : IF, cF)
  }
  setShape(FF, cF) {
    FF.material = cF.material, FF.packed = cF.packed, FF.vertexCount = cF.vertexCount, FF.faceCount = cF.faceCount;
    const {
      faceGroups: IF
    } = cF;
    if (FF.faceGroups = IF, IF) {
      const cF = sr.l;
      FF.planePX = IF[cF], FF.planeNX = IF[cF + 1], FF.planePY = IF[cF + 2], FF.planeNY = IF[cF + 3], FF.planePZ = IF[cF + 4], FF.planeNZ = IF[cF + 5]
    }
    this.drawWhole(FF)
  }
  setFaces(FF) {
    FF.packed && this.slots.setFaces(FF.slot, FF.vertices.start + FF.faceCount, FF.faceCount)
  }
  dropPending(FF) {
    const cF = this.pending.get(FF);
    cF && (this.geometry.release(cF), this.pending.delete(FF))
  }
  settlePending(FF, cF) {
    const IF = cF.vertices,
      {
        page: KF
      } = IF;
    KF.lost(IF) ? (this.dropPending(FF), this.remeshOwed.add(FF)) : KF.draws(IF, this.lighting) ? (FF.pendingLosses = 0, this.geometry.release(FF), this.pending.delete(FF), this.setShape(FF, cF), FF.vertices = IF, FF.lit = cF.lit, this.setFaces(FF)) : this.lighting && !cF.lit && this.geometry.lightFullSky([cF], cF.vertexCount)
  }
  drawStats() {
    let FF = this.transparent.length;
    for (const cF of this.opaqueBatches) FF += cF.meshes.length;
    return {
      drawn: FF,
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
  removeChunkMesh(FF) {
    const cF = this.chunks.get(FF);
    cF && (this.dropPending(cF), this.remeshOwed.delete(cF), this.geometry.release(cF), this.slots.release(cF.slot), this.chunks.delete(FF))
  }
  remeshLost(FF, cF) {
    this.geometry.release(cF), this.remesh(FF, cF, cF.lostRemeshes++)
  }
  remesh(FF, cF, IF) {
    cF.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** IF);
    const KF = FF.NG,
      [sF, AF, uF] = KF.IuF(cF.origin[0], cF.origin[1], cF.origin[2]),
      iF = KF.lz.Oz(sF, AF, uF);
    iF && (iF.Xz = !0, iF.hz = !0, KF.yz(iF, !1))
  }
  chooseFaceRanges(FF, cF, IF) {
    const KF = this.faceRanges;
    FF.faceMask = IF, FF.rangeCount = (0, Ar.h)(cF, IF, KF), FF.first0 = KF[0], FF.count0 = KF[1], FF.first1 = KF[2], FF.count1 = KF[3]
  }
  drawWhole(FF) {
    FF.faceMask = -1, FF.faceEpoch = -1, FF.rangeCount = 1, FF.first0 = 0, FF.count0 = FF.faceCount
  }
  writeSlot(FF) {
    const [cF, IF, KF] = this.originOffset;
    this.slots.set(FF.slot, FF.origin[0] - cF, FF.origin[1] - IF, FF.origin[2] - KF, FF.visibility)
  }
  materialFor(FF) {
    const cF = this.materials.get(FF);
    if (cF) return cF;
    const IF = Xo(FF);
    if (!IF) return this.warnOnce(`material:${FF.name}`, `Lite terrain cannot draw material "${FF.name}"; its chunks are skipped.`), null;
    const {
      model: KF,
      atlas: sF,
      texture: AF,
      animated: uF,
      uniformData: iF
    } = IF, bF = {
      id: this.materials.size,
      model: KF,
      texture: AF,
      animated: uF,
      uniformData: iF,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${FF.name}`,
        size: iF.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: IF.liquid,
      customRenderMat: IF.customRenderMat,
      atlasCount: 0,
      TcF: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(FF, bF), this.device.queue.writeBuffer(bF.uniformBuffer, 0, iF), bF.ready = this.createMaterialBindGroup(bF, sF).catch((cF => {
      console.error(`Lite terrain failed to load the textures of material "${FF.name}"`, cF)
    })), bF
  }
  materialLayout(FF) {
    const cF = function(FF) {
        const cF = ["uniforms"];
        if ("atlas" === FF.texture) {
          FF.animated && cF.push("animData"), cF.push("sampler");
          for (let IF = 0; IF < FF.atlasCount; IF++) cF.push("textureArray")
        } else "single" === FF.texture && cF.push("sampler", "texture");
        return cF
      }(FF),
      IF = cF.join(",");
    let KF = this.materialLayouts.get(IF);
    if (!KF) {
      const FF = GPUShaderStage.FRAGMENT;
      KF = this.device.createBindGroupLayout({
        label: `terrain-material-${IF}`,
        entries: cF.map(((cF, IF) => {
          switch (cF) {
            case "uniforms":
              return {
                binding: IF, visibility: GPUShaderStage.VERTEX | FF, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: IF, visibility: GPUShaderStage.VERTEX | FF, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: IF, visibility: FF, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: IF, visibility: FF, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: IF, visibility: FF, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(IF, KF)
    }
    return KF
  }
  async createMaterialBindGroup(FF, cF) {
    const IF = [{
      buffer: FF.uniformBuffer
    }];
    if (cF) {
      const KF = await cc(this.device, cF.sources);
      FF.atlasCount = KF.length, FF.TcF = KF[0].layerWidth, FF.atlasLayers = KF[0].layers, cF.animDataPerTex && IF.push({
        buffer: NF(this.device, Float32Array.from(cF.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), IF.push(this.sampler);
      for (const FF of KF) IF.push(FF.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === FF.texture) {
      const {
        url: cF
      } = FF.model.diffuseTexture.source, {
        pixels: KF,
        width: sF,
        height: AF
      } = await Fc(cF);
      IF.push(this.sampler), IF.push(EF(this.device, KF, sF, AF, 1, `terrain-${cF}`).createView({
        dimension: "2d"
      }))
    }
    const KF = this.materialLayout(this.programKey(FF, !1));
    FF.bindGroupLayout = KF, FF.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${FF.model.name}`,
      layout: KF,
      entries: IF.map(((FF, cF) => ({
        binding: cF,
        resource: FF
      })))
    })
  }
  programKey(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const KF = IF ? IF.lighting : this.lighting,
      sF = IF ? IF.xY : this.xY,
      AF = {
        texture: FF.texture,
        atlasCount: FF.atlasCount,
        TcF: FF.TcF,
        atlasLayers: FF.atlasLayers,
        animated: FF.animated,
        alphaTest: FF.model.transparencyMode === eF.r.alphaTest,
        lighting: KF,
        dirLightCount: IF ? IF.dirLightCount : this.dirLightCount,
        packed: cF
      };
    if (!sF) return AF;
    const uF = this.shaderPackFields(FF, sF),
      iF = "atlas" === FF.texture && FF.model.transparencyMode === eF.r.opaque && os(uF.packVariant);
    return {
      ...AF,
      ...uF,
      alphaTest: AF.alphaTest || iF
    }
  }
  shaderPackFields(FF, cF) {
    const IF = this.packVariant(FF, cF);
    return void 0 === IF ? is : {
      packVariant: IF,
      liquid: FF.liquid
    }
  }
  packVariant(FF, cF) {
    return FF.customRenderMat ? void 0 : function(FF, cF) {
      const IF = FF ? FF.defineFor(cF ? "liquid" : "terrain") : 0;
      return 0 === IF ? void 0 : IF
    }(cF, FF.liquid)
  }
  isBlended(FF) {
    return FF.model.transparencyMode === eF.r.alphaBlend
  }
  shaderModule(FF, cF) {
    let IF = this.modules.get(FF);
    return IF || (IF = this.device.createShaderModule({
      label: cF,
      code: FF
    }), this.modules.set(FF, IF)), IF
  }
  pipelineFor(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!FF.bindGroupLayout) return null;
    if (!KF) return this.pipelineOf(FF, cF, IF);
    const sF = this.pipelineIdNow(FF, cF, !0, IF),
      AF = this.pipelines.get(sF);
    if (AF) return AF;
    const uF = this.pipelineOf(FF, cF, IF);
    return uF && void 0 === AF && this.startPipeline(sF, FF, {
      ...this.programKey(FF, cF),
      resting: KF
    }, IF), uF
  }
  pipelineOf(FF, cF, IF) {
    const KF = this.pipelineIdNow(FF, cF, !1, IF),
      sF = this.pipelines.get(KF);
    return void 0 !== sF ? sF : (this.startPipeline(KF, FF, this.programKey(FF, cF), IF), null)
  }
  pipelineIdNow(FF, cF, IF, KF) {
    const {
      lighting: sF,
      dirLightCount: AF
    } = this, {
      transparencyMode: uF,
      backFaceCulling: iF
    } = FF.model, bF = this.packVariant(FF, this.xY), oF = (cF ? 2 : 0) + (IF ? 1 : 0), rF = FF.pipelineIds[oF];
    if (null !== rF && rF.lighting === sF && rF.dirLightCount === AF && rF.packVariant === bF && rF.transparencyMode === uF && rF.cull === iF && rF.atlasCount === FF.atlasCount && rF.TcF === FF.TcF && rF.atlasLayers === FF.atlasLayers && rF.colorFormat === KF._colorFormat && rF.depthStencilFormat === KF._depthStencilFormat && rF.sampleCount === KF._sampleCount) return rF.id;
    const GF = this.programKey(FF, cF),
      kF = this.pipelineId(FF, IF ? {
        ...GF,
        resting: IF
      } : GF, KF);
    return FF.pipelineIds[oF] = {
      id: kF,
      lighting: sF,
      dirLightCount: AF,
      packVariant: bF,
      transparencyMode: uF,
      cull: iF,
      atlasCount: FF.atlasCount,
      TcF: FF.TcF,
      atlasLayers: FF.atlasLayers,
      colorFormat: KF._colorFormat,
      depthStencilFormat: KF._depthStencilFormat,
      sampleCount: KF._sampleCount
    }, kF
  }
  pipelineId(FF, cF, IF) {
    return Br(cF, this.isBlended(FF), FF.model.backFaceCulling, IF)
  }
  pipelineBuild(FF, cF, IF) {
    var KF;
    const sF = this.pipelineId(FF, cF, IF);
    return null !== (KF = this.builds.get(sF)) && void 0 !== KF ? KF : this.startPipeline(sF, FF, cF, IF)
  }
  startPipeline(FF, cF, IF, KF) {
    var sF;
    this.pipelines.set(FF, null);
    const AF = Xs(IF),
      uF = this.isBlended(cF),
      iF = this.shadowMask && KF._depthStencilFormat ? function(FF, cF, IF, KF) {
        if (void 0 === FF.packVariant || FF.liquid || cF) return "none";
        const sF = (0, dc.e)(FF.packVariant);
        return null === sF || void 0 === sF || !sF.sunShadow || !lK(sF, IF) || sF.discards || FF.alphaTest && os(FF.packVariant) ? "none" : KF ? "edge" : "plain"
      }(IF, uF, !!this.sunShadow, KF._sampleCount > 1) : "none";
    let bF;
    try {
      bF = ys(IF, !!this.sunShadow, iF)
    } catch (BF) {
      if (!zs(IF)) throw BF;
      return this.failedPackBuild(FF, IF, AF, BF)
    }
    const oF = this.shaderModule(bF, AF),
      rF = [];
    IF.packed || (rF.push(function(FF, cF) {
      const IF = [{
        shaderLocation: Gr.position,
        offset: DI.f.bI,
        format: "float32x3"
      }, {
        shaderLocation: Gr.normal,
        offset: DI.f.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: Gr.color,
        offset: DI.f.colorOffset,
        format: "unorm8x4"
      }];
      return FF && IF.push({
        shaderLocation: Gr.uv,
        offset: DI.f.uvOffset,
        format: "float32x2"
      }), cF && IF.push({
        shaderLocation: Gr.blockFlagWords,
        offset: DI.f.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: DI.f.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: IF
      }
    }("none" !== IF.texture, zs(IF))), IF.lighting && rF.push(Qr));
    const GF = cF.model.backFaceCulling,
      kF = {
        label: AF,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, cF.bindGroupLayout, ...Xi(this.device, IF, !!this.sunShadow, "none" !== iF)]
        }),
        vertex: {
          module: oF,
          entryPoint: "mainVertex",
          buffers: rF
        },
        fragment: Sc({
          module: oF,
          entryPoint: "mainFragment"
        }, KF, uF ? Yr : null),
        depthStencil: KF._depthStencilFormat ? {
          format: KF._depthStencilFormat,
          depthCompare: null !== (sF = KF._depthCompare) && void 0 !== sF ? sF : Mc,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: KF._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: GF ? "back" : "none"
        }
      },
      QF = IF.resting ? 0 : 1;
    this.compiling += QF;
    const YF = "none" === iF ? this.device.createRenderPipelineAsync(kF) : this.startMaskPipelines(oF, kF, "edge" === iF);
    YF.then((cF => {
      this.compiling -= QF, this.pipelines.set(FF, cF)
    }), (FF => {
      this.compiling -= QF, console.error(`Lite terrain pipeline ${AF} failed`, FF), Kr(this.device, IF, AF, oF, FF)
    }));
    const zF = {
      name: AF,
      module: oF,
      built: YF
    };
    return this.builds.set(FF, zF), zF
  }
  startMaskPipelines(FF, cF, IF) {
    const KF = cF.depthStencil,
      sF = this.device.createRenderPipelineAsync(IF ? cF : {
        ...cF,
        depthStencil: {
          ...KF,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      AF = this.device.createRenderPipelineAsync({
        ...cF,
        label: `${cF.label}-prepass`,
        fragment: {
          module: FF,
          entryPoint: "prepassFragment",
          targets: [{
            format: jo
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([sF, AF]).then((FF => {
      let [cF, IF] = FF;
      return this.prepassOf.set(cF, IF), this.maskPipelines++, cF
    }))
  }
  failedPackBuild(FF, cF, IF, KF) {
    console.error(`Lite terrain pipeline ${IF} failed`, KF), Kr(this.device, cF, IF, null, KF);
    const sF = Promise.reject(KF);
    sF.catch((() => {}));
    const AF = {
      name: IF,
      module: null,
      built: sF
    };
    return this.builds.set(FF, AF), AF
  }
  checkShaderPack(FF) {
    return Fr(FF, {
      device: this.device,
      target: this.target,
      material: FF => this.materialFor(FF),
      programKey: (FF, cF, IF) => this.programKey(FF, cF, IF),
      pipelineBuild: (FF, cF, IF) => this.pipelineBuild(FF, cF, IF)
    })
  }
  createBinding(FF, cF, IF) {
    return this.target = cF, {
      renderable: FF,
      pipeline: Cc(this.device, cF),
      draw: FF => {
        this.geometry.setDrawing(!0);
        try {
          return IF ? this.drawTransparent(FF, cF) : this.drawOpaque(FF, cF)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(FF, cF) {
    var IF, KF, sF, AF;
    const {
      Nk: uF
    } = FF;
    this.lighting = FF.IB;
    const iF = (0, Jo.z)(cF);
    this.dirLightCount = Math.min(iF, 4), this.xY = null !== (IF = uF.xY) && void 0 !== IF ? IF : null, iF > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(FF, cF), this.animateMaterials(cF.animTick);
    const bF = uF.rQ,
      oF = bF[0] !== this.originOffset[0] || bF[1] !== this.originOffset[1] || bF[2] !== this.originOffset[2];
    oF && (this.originOffset[0] = bF[0], this.originOffset[1] = bF[1], this.originOffset[2] = bF[2]);
    const rF = cF.eye;
    this.eye[0] = rF[0], this.eye[1] = rF[1], this.eye[2] = rF[2], this.writeShaderPackInputs();
    const GF = cF.projectionMatrix,
      kF = 0 === GF[15];
    let QF = 0;
    (oF || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: YF
    } = this;
    xc(this.transparentRenderable._worldCenter, cF, Dc), this.resetBatches(kF), this.transparent.length = 0, this.unlit.length = 0;
    const zF = uF.NG.PG,
      BF = zF / 2 * Math.sqrt(3);
    let JF = 0;
    const SF = !!this.xY && bs(this.xY.defineFor("liquid"));
    let VF = !1;
    const tF = null !== (KF = null === (sF = uF.sL) || void 0 === sF ? void 0 : sF.visibility) && void 0 !== KF ? KF : null,
      RF = this.visCull && kF && 0 === this.compiling && null !== tF && uF.NG.boF[0] >= this.visCullMinDistance ? this.target : null,
      pF = this.visPassable,
      fF = this.visCandidates,
      MF = this.visCandidateBatches;
    pF.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let eF = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let DF = 0;
    const LF = (FF, IF) => {
      if (!IF) return this.transparent.push(FF), void(DF += 2 * FF.faceCount);
      if (null !== FF.faceGroups && IF.faceCull) {
        if (0 === QF && (QF = (0, Ar.c)(GF, cF.renderWidth, cF.renderHeight), QF !== this.faceFocalPx && (this.faceFocalPx = QF, YF = ++this.faceEpoch)), FF.faceEpoch !== YF) {
          FF.faceEpoch = YF;
          const cF = Math.sqrt(FF.distance) + BF,
            IF = (0, Ar.e)(FF.planePX, FF.planeNX, FF.planePY, FF.planeNY, FF.planePZ, FF.planeNZ, this.eye[0] - (FF.origin[0] - this.originOffset[0]), this.eye[1] - (FF.origin[1] - this.originOffset[1]), this.eye[2] - (FF.origin[2] - this.originOffset[2]), (0, Ar.d)(cF, QF));
          IF !== FF.faceMask && this.chooseFaceRanges(FF, FF.faceGroups, IF)
        }
        if (0 === FF.rangeCount) return
      } else - 1 !== FF.faceMask && this.drawWhole(FF);
      IF.meshes.push(FF), DF += 2 * ((FF.rangeCount > 0 ? FF.count0 : 0) + (FF.rangeCount > 1 ? FF.count1 : 0))
    };
    for (const [xF, aF] of this.pending) this.settlePending(xF, aF);
    for (const xF of this.remeshOwed) performance.now() >= xF.lostRetryAt && (this.remeshOwed.delete(xF), this.remesh(uF, xF, xF.pendingLosses++));
    for (const xF of this.chunks.values()) {
      oF && this.writeSlot(xF);
      const FF = xF.mesh.visibility;
      FF !== xF.visibility && (xF.visibility = FF, this.slots.setVisibility(xF.slot, FF));
      const {
        material: IF
      } = xF;
      this.geometry.lost(xF) && performance.now() >= xF.lostRetryAt && this.remeshLost(uF, xF);
      const KF = !(null === IF || void 0 === IF || !IF.bindGroup) && this.geometry.backed(xF),
        sF = KF && this.lighting && !xF.vertices.page.twin;
      if (RF && (Number.isNaN(xF.key) && (xF.ci = Math.floor(xF.origin[0] / zF), xF.cj = Math.floor(xF.origin[1] / zF), xF.ck = Math.floor(xF.origin[2] / zF), xF.key = (0, ir.j)(xF.ci, xF.cj, xF.ck)), (!KF || FF < 1 || sF || !this.batchDraws(IF, xF.packed, RF)) && this.visSeeThrough(xF, RF) && pF.add(xF.key)), !KF) continue;
      sF || (xF.lostRemeshes = 0);
      const AF = xF.origin[0] - this.originOffset[0],
        iF = xF.origin[1] - this.originOffset[1],
        bF = xF.origin[2] - this.originOffset[2];
      if (!(0, Vo.c)(cF.frustum, AF, iF, bF, zF)) continue;
      const rF = AF + zF / 2 - this.eye[0],
        GF = iF + zF / 2 - this.eye[1],
        QF = bF + zF / 2 - this.eye[2];
      if (xF.distance = rF * rF + GF * GF + QF * QF, this.lighting && !xF.lit && (JF = Math.max(JF, xF.vertexCount), this.unlit.push(xF)), sF) continue;
      const YF = this.isBlended(IF) ? null : this.batchFor(IF, xF.packed, xF.vertices.page, 1 === FF, kF);
      RF ? (fF[eF] = xF, MF[eF++] = YF) : LF(xF, YF)
    }
    const CF = RF ? this.sweepVisibility(FF, cF, tF) : null;
    null === (AF = (0, cb.u)(uF)) || void 0 === AF || AF.update(cF.frustum, this.originOffset, zF, CF);
    for (let xF = 0; xF < eF; xF++) {
      const FF = fF[xF];
      !CF || CF.isDrawn(FF.ci, FF.cj, FF.ck) ? LF(FF, MF[xF]) : (this.visCulledParts++, this.visCulledTriangles += 2 * FF.faceCount)
    }
    for (const xF of this.transparent) VF ||= SF && xF.material.liquid && !xF.material.customRenderMat;
    this.submittedTriangles = DF, CF && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(FF, cF, CF)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(VF) : VF && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && JF > 0 && this.geometry.lightFullSky(this.unlit, JF);
    for (const xF of this.opaqueBatches) this.chunkSorter.sort(xF.meshes, 1) || xF.meshes.sort(Jr);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Sr)
  }
  sweepVisibility(FF, cF, IF) {
    const {
      NG: KF
    } = FF.Nk, sF = KF.PG, AF = this.visPassable, uF = this.eye[0] + this.originOffset[0], iF = this.eye[1] + this.originOffset[1], bF = this.eye[2] + this.originOffset[2];
    if (!IF.eyeClear(uF, iF, bF, cF.near, cF.projectionMatrix, KF)) return null;
    const [oF, rF] = KF.boF, GF = IF.update(uF, iF, bF, sF, oF, rF, AF);
    return this.visSweeps = IF.sweeps, GF ? IF : null
  }
  visSeeThrough(FF, cF) {
    const {
      material: IF
    } = FF;
    return (!IF || !this.isBlended(IF)) && (FF.mesh.visibility < 1 || !(null !== IF && void 0 !== IF && IF.bindGroup) || FF.faceCount > 0 && (!this.geometry.backed(FF) || this.lighting && !FF.vertices.page.twin) || !this.batchDraws(IF, FF.packed, cF))
  }
  batchDraws(FF, cF, IF) {
    var KF;
    const sF = cF ? 2 : 0;
    if (FF === this.visDrawsMaterial && function(FF, cF) {
        return 0 !== (FF & 1 << cF)
      }(this.visDrawsBits, sF)) return 0 !== (this.visDrawsBits & 2 << sF);
    let AF = null !== (KF = this.visBatchDraws.get(FF)) && void 0 !== KF ? KF : 0;
    if (!(AF & 1 << sF)) {
      AF |= 1 << sF | (!!FF.bindGroupLayout && this.canDraw(FF, cF) && !!this.pipelines.get(this.pipelineIdNow(FF, cF, !1, IF)) ? 2 << sF : 0), this.visBatchDraws.set(FF, AF)
    }
    return this.visDrawsMaterial = FF, this.visDrawsBits = AF, 0 !== (AF & 2 << sF)
  }
  runVisCheck(FF, cF, IF) {
    const {
      Nk: KF
    } = FF, {
      NG: sF
    } = KF, AF = sF.PG, uF = new Set;
    for (const QF of this.chunks.values()) uF.add(QF.key);
    const iF = au.Matrix.FromArray(cF.viewProjectionMatrix).invert(),
      [bF, oF, rF] = this.originOffset,
      GF = new au.vY,
      kF = function(FF, cF, IF, KF) {
        const sF = new Set;
        for (let AF = 0; AF < 27; AF++)
          for (let uF = 0; uF < 48; uF++) {
            const iF = IF((uF + .5) / 48 * 2 - 1, (AF + .5) / 27 * 2 - 1);
            br(FF, cF, [iF[0] - cF[0], iF[1] - cF[1], iF[2] - cF[2]], KF, sF)
          }
        return sF
      }({
        AFF: (FF, cF, IF) => sF.AFF(FF, cF, IF),
        occluders: IF.occluders,
        opaque: IF.opaque,
        qG: AF,
        isDrawn: (FF, cF, KF) => IF.isDrawn(FF, cF, KF),
        hasParts: (FF, cF, IF) => uF.has((0, ir.j)(FF, cF, IF))
      }, [this.eye[0] + bF, this.eye[1] + oF, this.eye[2] + rF], ((FF, cF) => (au.vY.TransformCoordinatesFromFloatsToRef(FF, cF, .5, iF, GF), [GF.x + bF, GF.y + oF, GF.z + rF])), (sF.boF[0] + 1) * AF);
    this.visViolations = kF.size;
    for (const QF of kF) this.warnOnce(`vis:${QF}`, `Lite terrain cave culling skipped chunk ${QF}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const FF = this.xY;
    !FF || 0 === FF.defineFor("terrain") && 0 === FF.defineFor("liquid") || (this.shaderPackInputs ??= new yi(this.device, FF.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(FF, this.eye, this.lighting))
  }
  bindShaderPackInputs(FF, cF, IF) {
    var KF, sF, AF, uF;
    let iF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const bF = this.packVariant(cF, IF);
    if (void 0 === bF) return;
    this.shaderPackInputs || (this.shaderPackInputs = new yi(this.device, IF.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(IF, this.eye, this.lighting));
    const oF = bs(bF) ? null !== (KF = null === (sF = this.sceneDepth) || void 0 === sF ? void 0 : sF.view) && void 0 !== KF ? KF : this.standIn() : null,
      rF = iF ? null !== (AF = null === (uF = this.shadowMask) || void 0 === uF ? void 0 : uF.view) && void 0 !== AF ? AF : this.standIn() : null;
    this.shaderPackInputs.bind(FF, oF, qi(bF, !!this.sunShadow), rF, Pi(bF), Ti(bF), di(bF))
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
    var FF, cF;
    return null !== (FF = null === (cF = this.shaderPackInputs) || void 0 === cF ? void 0 : cF.bindGroupFor(null, !0)) && void 0 !== FF ? FF : null
  }
  resetBatches(FF) {
    const cF = this.opaqueBatches;
    let IF = 0;
    for (const KF of cF) KF.meshes.length > 0 && (KF.meshes.length = 0, KF.faceCull = this.batchFaceCull(KF.material, FF), cF[IF++] = KF);
    cF.length = IF
  }
  orderBatches() {
    const FF = this.opaqueBatches;
    for (let cF = 0; cF < FF.length; cF++) {
      const IF = FF[cF];
      IF.group = cF;
      for (let KF = 0; KF < cF; KF++) {
        const cF = FF[KF];
        if (cF.material === IF.material && cF.packed === IF.packed) {
          IF.group = cF.group;
          break
        }
      }
      IF.nearest = IF.meshes.length > 0 ? IF.meshes[0].distance : 1 / 0
    }
    FF.sort(or)
  }
  batchFor(FF, cF, IF, KF, sF) {
    for (const uF of this.opaqueBatches)
      if (uF.material === FF && uF.packed === cF && uF.page === IF && uF.resting === KF) return uF;
    const AF = {
      material: FF,
      packed: cF,
      page: IF,
      resting: KF,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(FF, sF)
    };
    return this.opaqueBatches.push(AF), AF
  }
  batchFaceCull(FF, cF) {
    return !(!cF || !(0, sr.n)(FF.model)) && (!this.xY || ! function(FF) {
      var cF;
      return !(null === (cF = (0, dc.e)(FF)) || void 0 === cF || !cF.movesVertices)
    }(this.packVariant(FF, this.xY)))
  }
  writeFrameUniforms(FF, cF) {
    const IF = this.frameUniforms,
      KF = Bs;
    if ((0, Jo.C)(FF, IF), IF[KF.fogInfos] = cF.fogEnabled ? cF.fogMode : 0, IF[KF.fogInfos + 1] = cF.fogStart, IF[KF.fogInfos + 2] = cF.fogEnd, IF[KF.fogInfos + 3] = cF.fogDensity, IF.set(cF.fogColour, KF.fogColour), IF[KF.outputHeight] = cF.renderHeight, IF.set(cF.ambientColour, KF.sceneAmbient), (0, Jo.v)(cF, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const cF = (0, Po.g)(FF.Rz, FF.jY, FF.NY);
      for (let FF = 0; FF < 4; FF++) IF[KF.aoLevels + FF] = cF[FF] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, IF)
  }
  animateMaterials(FF) {
    const cF = Vs.anim;
    for (const IF of this.materials.values()) IF.animated && (IF.uniformData[cF] = FF, this.device.queue.writeBuffer(IF.uniformBuffer, 4 * cF, IF.uniformData, cF, 1))
  }
  canDraw(FF, cF) {
    return !("atlas" === FF.texture && !cF) || (this.warnOnce(`stride:${FF.id}`, `Lite terrain: material "${FF.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(FF, cF) {
    let IF = 0;
    FF.setBindGroup(1, this.frameBindGroup);
    for (const KF of this.opaqueBatches) {
      if (!KF.meshes.length || !this.canDraw(KF.material, KF.packed)) continue;
      const sF = this.pipelineFor(KF.material, KF.packed, cF, KF.resting);
      sF && (FF.setPipeline(sF), FF.setBindGroup(2, KF.material.bindGroup), this.xY && this.bindShaderPackInputs(FF, KF.material, this.xY, this.prepassOf.has(sF)), IF += this.drawBatch(FF, KF))
    }
    return IF
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(FF, cF, IF) {
    const KF = this.target,
      sF = this.xY;
    if (!KF || !sF || 0 === this.maskPipelines) return 0;
    let AF = 0,
      uF = null;
    this.geometry.setDrawing(!0);
    try {
      for (const iF of this.opaqueBatches) {
        if (!iF.meshes.length || !this.canDraw(iF.material, iF.packed)) continue;
        const bF = this.pipelineFor(iF.material, iF.packed, KF, iF.resting),
          oF = bF && this.prepassOf.get(bF);
        oF && (uF || (uF = FF.beginRenderPass(cF), uF.setBindGroup(0, IF), uF.setBindGroup(1, this.frameBindGroup)), uF.setPipeline(oF), uF.setBindGroup(2, iF.material.bindGroup), this.bindShaderPackInputs(uF, iF.material, sF, !0), AF += this.drawBatch(uF, iF))
      }
    } finally {
      var iF;
      null === (iF = uF) || void 0 === iF || iF.end(), this.geometry.setDrawing(!1)
    }
    return AF
  }
  drawBatch(FF, cF) {
    let IF = 0;
    for (const KF of cF.meshes) {
      const {
        rangeCount: cF
      } = KF;
      cF > 0 && (IF += this.geometry.draw(FF, KF, this.lighting, KF.first0, KF.count0), cF > 1 && (IF += this.geometry.draw(FF, KF, this.lighting, KF.first1, KF.count1)))
    }
    return IF
  }
  drawTransparent(FF, cF) {
    let IF = 0,
      KF = null,
      sF = null;
    FF.setBindGroup(1, this.frameBindGroup);
    for (const AF of this.transparent) {
      const uF = AF.material;
      if (!this.canDraw(uF, AF.packed)) continue;
      const iF = this.pipelineFor(uF, AF.packed, cF);
      iF && (iF !== KF && (FF.setPipeline(iF), KF = iF, this.xY && this.bindShaderPackInputs(FF, uF, this.xY)), uF !== sF && (FF.setBindGroup(2, uF.bindGroup), sF = uF), IF += this.geometry.draw(FF, AF, this.lighting))
    }
    return IF
  }
}

function Br(FF, cF, IF, KF) {
  return `${Xs(FF)}|${FF.atlasLayers}|${FF.TcF}|${cF}|${IF}|${KF._colorFormat}|${KF._depthStencilFormat}|${KF._sampleCount}`
}

function Jr(FF, cF) {
  return FF.distance - cF.distance
}

function Sr(FF, cF) {
  return cF.distance - FF.distance
}
class Vr {
  constructor() {
    this.left = []
  }
  sort(FF, cF) {
    for (let IF = 0; IF < FF.length; IF++) {
      const cF = FF[IF].distance;
      if (cF - cF !== 0) return !1
    }
    return this.sortRange(FF, 0, FF.length, cF), !0
  }
  sortRange(FF, cF, IF, KF) {
    if (IF - cF <= 16) {
      for (let sF = cF + 1; sF < IF; sF++) {
        const IF = FF[sF],
          AF = KF * IF.distance;
        let uF = sF - 1;
        for (; uF >= cF && KF * FF[uF].distance > AF; uF--) FF[uF + 1] = FF[uF];
        FF[uF + 1] = IF
      }
      return
    }
    const sF = cF + IF >>> 1;
    if (this.sortRange(FF, cF, sF, KF), this.sortRange(FF, sF, IF, KF), KF * FF[sF - 1].distance <= KF * FF[sF].distance) return;
    const {
      left: AF
    } = this, uF = sF - cF;
    for (let rF = 0; rF < uF; rF++) AF[rF] = FF[cF + rF];
    let iF = 0,
      bF = sF,
      oF = cF;
    for (; iF < uF && bF < IF;) FF[oF++] = KF * FF[bF].distance < KF * AF[iF].distance ? FF[bF++] : AF[iF++];
    for (; iF < uF;) FF[oF++] = AF[iF++]
  }
}
const tr = Math.ceil(102);

function Rr(FF, cF, IF, KF) {
  let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cF;
  const AF = Math.min(cF, IF),
    uF = new Uint32Array(FK(KF));
  for (let iF = 0; iF < KF; iF++) {
    const cF = Math.floor(iF * AF / KF),
      IF = Math.max(cF + 1, Math.floor((iF + 1) * AF / KF));
    for (let bF = 0; bF < KF; bF++) {
      const oF = Math.floor(bF * AF / KF),
        rF = Math.max(oF + 1, Math.floor((bF + 1) * AF / KF));
      let GF = 0;
      for (let KF = cF; KF < IF; KF++)
        for (let cF = oF; cF < rF; cF++) FF[KF * sF + cF] >= tr && GF++;
      if (2 * GF >= (IF - cF) * (rF - oF)) {
        const FF = bF + KF * iF;
        uF[FF >>> 5] |= 1 << (31 & FF)
      }
    }
  }
  return uF
}

function pr(FF) {
  return Math.max(1, Math.min(16, FF))
}
class fr {
  constructor(FF, cF) {
    let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = FF, this.loadTexture = cF, this.warn = IF, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(FF, cF) {
    return (FF.p_ !== this.builtVersion || this.blockCaster.length !== cF) && (this.build(FF, cF), !0)
  }
  build(FF, cF) {
    this.builtVersion = FF.p_;
    const IF = new Uint16Array(cF),
      KF = new Map;
    for (let sF = 1; sF < cF; sF++) {
      const cF = this.classify(FF, sF, KF);
      if (null === cF || cF === wI) {
        IF[sF] = null === cF ? 0 : wI;
        continue
      }
      let AF = this.byKey.get(cF.key);
      void 0 === AF && (AF = this.allocate(cF), this.byKey.set(cF.key, AF)), IF[sF] = AF
    }
    this.blockCaster = IF, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(FF, cF) {
    const IF = FF.wcF[cF];
    if ("function" !== typeof IF) return IF;
    try {
      return IF()
    } catch (KF) {
      return this.warnOnce(`Sun shadows: no caster option for block ${cF}: ${KF instanceof Error?KF.message:String(KF)}`), null
    }
  }
  classify(FF, cF, IF) {
    const KF = this.option(FF, cF);
    if ("none" === KF) return null;
    if (KF && KF.planes.length > 0) {
      const FF = KF.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(FF)}`,
        planes: FF
      }
    }
    if (FF.nQ[cF]) return null;
    const sF = FF.ZQ[cF] ? FF.M_(cF) : null;
    if (sF && sF.length >= 6) {
      const FF = function(FF) {
        const cF = new Uint32Array(16);
        for (let IF = 0; IF + 6 <= FF.length; IF += 6) {
          const KF = [0, 1, 2].map((cF => Math.max(0, Math.ceil(8 * FF[IF + cF] - .5)))),
            sF = [0, 1, 2].map((cF => Math.min(7, Math.floor(8 * FF[IF + cF + 3] - .5))));
          for (let FF = KF[2]; FF <= sF[2]; FF++)
            for (let IF = KF[1]; IF <= sF[1]; IF++)
              for (let AF = KF[0]; AF <= sF[0]; AF++) {
                const KF = AF + 8 * (IF + 8 * FF);
                cF[KF >>> 5] |= 1 << (31 & KF)
              }
        }
        return cF
      }(sF);
      return function(FF) {
        return FF.every((FF => 4294967295 === FF))
      }(FF) ? wI : FF.every((FF => 0 === FF)) ? null : {
        kind: "shape",
        key: `shape:${FF.join(",")}`,
        mask: FF
      }
    }
    if (FF.Yq[cF] || !FF.pz[cF]) return null;
    const AF = [0, 1, 2, 3, 4, 5].map((KF => {
      const sF = FF.fz[6 * cF + KF];
      let AF = IF.get(sF);
      return void 0 === AF && (AF = function(FF) {
        if (!FF || FF.Tz) return null;
        const {
          PcF: cF,
          TcF: IF,
          qcF: KF
        } = FF;
        if (!cF || !IF || !(IF > 0) || void 0 === KF || !(KF >= 0)) return null;
        const sF = cF[0],
          AF = IF * IF * 4;
        if (!sF || sF.byteLength < AF) return null;
        const uF = Math.floor(sF.byteLength / AF),
          iF = cF[Math.floor(KF / uF)];
        if (!iF) return null;
        const bF = new Uint8Array(iF.buffer, iF.byteOffset, iF.byteLength),
          oF = KF % uF * AF;
        if (oF + AF > bF.length) return null;
        const rF = new Uint8Array(IF * IF);
        let GF = !1;
        for (let kF = 0; kF < rF.length; kF++) rF[kF] = bF[oF + 4 * kF + 3], GF ||= rF[kF] < tr;
        return GF ? {
          alpha: rF,
          width: IF
        } : null
      }(FF.Pz(sF)), IF.set(sF, AF)), AF
    }));
    if (AF.every((FF => null === FF))) return wI;
    const uF = pr(Math.max(...AF.map((FF => {
        var cF;
        return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.width) && void 0 !== cF ? cF : 1
      })))),
      iF = new Uint32Array(FK(uF)).fill(4294967295),
      bF = AF.map((FF => null === FF ? iF : Rr(FF.alpha, FF.width, FF.width, uF)));
    return {
      kind: "cutout",
      key: `cutout:${uF}:${bF.map((FF=>FF.join(","))).join("|")}`,
      size: uF,
      faces: bF
    }
  }
  allocate(FF) {
    if (this.nextCaster >= cK) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const cF = this.nextCaster++;
    if (this.writeCaster(cF, EI, 0, 0, 0), "shape" === FF.kind) {
      const IF = this.allocateMask(FF.mask.length);
      IF >= 0 && (this.sink(IF, FF.mask), this.writeCaster(cF, gI, IF, 0, 8))
    } else if ("cutout" === FF.kind) {
      const IF = FK(FF.size),
        KF = this.allocateMask(6 * IF);
      if (KF >= 0) {
        const sF = new Uint32Array(6 * IF);
        FF.faces.forEach(((FF, cF) => {
          sF.set(FF, cF * IF)
        })), this.sink(KF, sF), this.writeCaster(cF, vI, KF, 0, FF.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(cF, FF.planes).finally((() => {
      this.planesLoading--
    })));
    return cF
  }
  async loadPlanes(FF, cF) {
    const IF = await Promise.all(cF.map((FF => this.texture(FF.texture))));
    if (IF.some((FF => null === FF))) return;
    const KF = IF,
      sF = pr(Math.max(...KF.map((FF => Math.min(FF.width, FF.height))))),
      AF = FK(sF),
      uF = this.allocateMask(cF.length * (4 + AF));
    if (uF < 0) return;
    const iF = new Uint32Array(cF.length * (4 + AF)),
      bF = 4 * cF.length;
    cF.forEach(((FF, cF) => {
      const IF = uF + bF + cF * AF;
      iF.set(function(FF, cF) {
        const [IF, KF] = FF.tangent, sF = Math.hypot(IF, KF) || 1, AF = IF / sF, uF = KF / sF, iF = FF.centre[0] * uF - FF.centre[1] * AF, bF = new Uint32Array(4);
        return new Float32Array(bF.buffer, 0, 3).set([AF, uF, iF]), bF[3] = cF, bF
      }(FF, IF), 4 * cF), iF.set(Rr(KF[cF].alpha, KF[cF].width, KF[cF].height, sF), bF + cF * AF)
    })), this.sink(uF, iF), this.writeCaster(FF, WI, uF, cF.length, sF)
  }
  texture(FF) {
    let cF = this.textures.get(FF);
    return cF || (cF = this.loadTexture(FF).catch((cF => (this.warn(`Sun shadows: no mask for ${FF}: ${cF instanceof Error?cF.message:String(cF)}`), null))), this.textures.set(FF, cF)), cF
  }
  allocateMask(FF) {
    if (this.nextMaskWord + FF > IK) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const cF = 32768 + this.nextMaskWord;
    return this.nextMaskWord += FF, cF
  }
  writeCaster(FF, cF, IF, KF, sF) {
    this.sink(0 + 4 * FF, Uint32Array.of(cF, IF, KF, sF))
  }
  warnOnce(FF) {
    this.warned.has(FF) || (this.warned.add(FF), this.warn(FF))
  }
}
var Mr = IF(4523);

function er(FF) {
  return !FF.Xz && !FF.Bx && !FF.Qz
}

function Dr() {
  return {
    bricks: new Uint32Array(OI),
    cells: new Uint16Array(32768),
    special: new Uint8Array(lI)
  }
}
class Lr {
  constructor(FF, cF, IF) {
    let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = FF, this.writeVoxels = cF, this.writePool = IF, this.warn = KF, this.eyeChunk = null, this.slotChunk = new Array(qI).fill(null), this.slotVersion = new Float64Array(qI).fill(-1), this.slotPool = new Array(qI).fill(null), this.starved = new Uint8Array(qI), this.queue = [], this.queued = new Uint8Array(qI), this.queueSorted = !0, this.freePool = new Uint32Array(KK), this.freeCount = KK, this.casterTable = null, this.warnedPool = !1, this.scratch = Dr(), this.victimScratch = Dr(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * qI), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let sF = 0; sF < KK; sF++) this.freePool[sF] = 65535 - sF
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return KK - this.freeCount
  }
  chunkAdded(FF) {
    if (null === this.eyeChunk || !this.inRadius(FF.i, FF.j, FF.k)) return;
    const cF = ZI(FF.i, FF.j, FF.k);
    this.slotChunk[cF] = FF, this.slotVersion[cF] = -1, this.enqueue(cF)
  }
  update(FF, cF, IF) {
    const KF = this.casters.blockCaster;
    if (KF !== this.casterTable) {
      this.casterTable = KF;
      for (let FF = 0; FF < qI; FF++) this.slotVersion[FF] = -1, this.slotChunk[FF] && this.enqueue(FF)
    }
    const sF = Math.floor(FF[0] / 32),
      AF = Math.floor(FF[1] / 32),
      uF = Math.floor(FF[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== sF || this.eyeChunk[1] !== AF || this.eyeChunk[2] !== uF) && (this.eyeChunk = [sF, AF, uF], this.follow(cF), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let iF = 0; iF < qI; iF++) {
      const FF = this.slotChunk[iF];
      FF && (FF.Ix || FF.Bz !== this.slotVersion[iF]) && this.enqueue(iF)
    }
    this.drain(IF), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(FF, cF) {
    this.records.set(cF, 4 * FF), this.windowTopStale = !0, this.writeVoxels(4 * FF, cF)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const FF = this.records;
    let cF = -1 / 0;
    for (let KF = 0; KF < FF.length; KF += 4) {
      const IF = 255 & FF[KF + 3];
      IF !== dI && IF !== XI || !this.inRadius(FF[KF], FF[KF + 1], FF[KF + 2]) || (cF = Math.max(cF, FF[KF + 1] * CI + (FF[KF + 3] >>> 8)))
    }
    const IF = cF === -1 / 0 ? 1 : cF + hI;
    IF !== this.windowTop[0] && (this.windowTop[0] = IF, this.writeVoxels(UI, this.windowTop))
  }
  follow(FF) {
    const cF = this.eyeChunk,
      [IF, KF, sF] = xI;
    for (let uF = -sF; uF <= sF; uF++)
      for (let sF = -KF; sF <= KF; sF++)
        for (let KF = -IF; KF <= IF; KF++) {
          var AF;
          const IF = cF[0] + KF,
            iF = cF[1] + sF,
            bF = cF[2] + uF,
            oF = ZI(IF, iF, bF),
            rF = this.slotChunk[oF];
          if (rF && !rF.Ix && rF.i === IF && rF.j === iF && rF.k === bF) continue;
          const GF = null !== (AF = FF(IF, iF, bF)) && void 0 !== AF ? AF : null;
          rF && (rF.i !== IF || rF.j !== iF || rF.k !== bF) && this.slotPool[oF] && (this.release(oF), this.record.fill(0), this.writeRecord(oF, this.record)), this.slotChunk[oF] = GF, this.slotVersion[oF] = -1, (GF || rF) && this.enqueue(oF)
        }
  }
  requeueStarved() {
    for (let FF = 0; FF < qI; FF++) this.starved[FF] && this.slotChunk[FF] && this.enqueue(FF)
  }
  enqueue(FF) {
    this.queued[FF] || (this.queued[FF] = 1, this.queue.push(FF), this.queueSorted = !1)
  }
  drain(FF) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const FF = new Map;
      for (const cF of this.queue) FF.set(cF, this.slotDistance(cF));
      this.queue.sort(((cF, IF) => FF.get(IF) - FF.get(cF))), this.queueSorted = !0
    }
    const cF = performance.now();
    let IF = 0;
    const KF = [];
    for (; this.queue.length > 0 && (0 === IF || performance.now() - cF < FF);) {
      const FF = this.queue.pop(),
        cF = this.slotChunk[FF];
      !cF || cF.Ix || er(cF) ? (this.queued[FF] = 0, this.encodeSlot(FF), IF++) : KF.push(FF)
    }
    for (let sF = KF.length - 1; sF >= 0; sF--) this.queue.push(KF[sF])
  }
  slotDistance(FF) {
    const cF = this.slotChunk[FF],
      IF = this.eyeChunk;
    return cF ? Math.max(Math.abs(cF.i - IF[0]), Math.abs(cF.j - IF[1]), Math.abs(cF.k - IF[2])) : 0
  }
  inRadius(FF, cF, IF) {
    const KF = this.eyeChunk,
      [sF, AF, uF] = xI;
    return Math.abs(FF - KF[0]) <= sF && Math.abs(cF - KF[1]) <= AF && Math.abs(IF - KF[2]) <= uF
  }
  release(FF) {
    const cF = this.slotPool[FF];
    if (cF) {
      for (let FF = cF.length - 1; FF >= 0; FF--) this.freePool[this.freeCount++] = cF[FF];
      this.slotPool[FF] = null
    }
  }
  encodeSlot(FF) {
    var cF, IF, KF, sF, AF;
    let uF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      iF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const bF = null !== (cF = null === (IF = this.slotPool[FF]) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0;
    this.release(FF), this.starved[FF] = 0;
    const oF = this.slotChunk[FF],
      rF = this.record;
    if (!oF || oF.Ix || !oF.YQ) return this.slotChunk[FF] = null, this.slotVersion[FF] = -1, rF.fill(0), this.writeRecord(FF, rF), void(bF > 0 && this.requeueStarved());
    this.slotVersion[FF] = oF.Bz;
    const GF = this.encodeBricks(oF, FF, uF, iF);
    rF[0] = oF.i, rF[1] = oF.j, rF[2] = oF.k, rF[3] = GF, this.writeRecord(FF, rF), null === (KF = this.encoded) || void 0 === KF || KF.call(this, oF), iF && (null !== (sF = null === (AF = this.slotPool[FF]) || void 0 === AF ? void 0 : AF.length) && void 0 !== sF ? sF : 0) < bF && this.requeueStarved()
  }
  encodeBricks(FF, cF, IF, KF) {
    if (FF.dY) return TI;
    const sF = this.casters.blockCaster,
      {
        data: AF,
        stride: uF,
        offset: iF
      } = FF.YQ,
      [bF, oF, rF] = uF,
      GF = CI,
      {
        bricks: kF,
        cells: QF,
        special: YF
      } = IF;
    kF.fill(0), YF.fill(0);
    let zF = 0,
      BF = 0,
      JF = 0;
    for (let SF = 0; SF < GF; SF++) {
      const cF = SF >> 2,
        IF = 3 & SF,
        KF = FF.bY[SF],
        uF = KF === Mr.g ? -1 : KF < sF.length ? sF[KF] : 0;
      if (0 !== uF)
        for (let FF = 0; FF < GF; FF++) {
          const KF = FF >> 2,
            VF = 3 & FF;
          let tF = iF + FF * bF + SF * oF;
          for (let FF = 0; FF < GF; FF++, tF += rF) {
            let iF = uF;
            if (iF < 0) {
              const FF = AF[tF];
              if (iF = FF < sF.length ? sF[FF] : 0, 0 === iF) continue
            }
            const bF = jI(KF, cF, FF >> 2),
              oF = NI(VF, IF, 3 & FF);
            kF[3 * bF + (oF >>> 5)] |= 1 << (31 & oF), QF[bF * yI + oF] = iF, zF++, JF = SF, iF === wI ? BF++ : YF[bF] = 1
          }
        }
    }
    return 0 === zF ? TI : 32768 === BF ? dI | JF << 8 : (this.writePoolEntries(cF, IF, KF), this.writeVoxels(HI + cF * OI, kF), XI | JF << 8)
  }
  writePoolEntries(FF, cF, IF) {
    const {
      bricks: KF,
      cells: sF,
      special: AF
    } = cF, uF = this.entry;
    let iF = 0;
    for (let rF = 0; rF < lI; rF++) iF += AF[rF];
    if (0 === iF) return;
    IF && this.freeCount < iF && this.evictBeyond(FF, iF);
    const bF = new Uint32Array(IF ? Math.min(iF, this.freeCount) : 0);
    let oF = 0;
    for (let rF = 0; rF < lI; rF++) {
      if (!AF[rF]) continue;
      const IF = 3 * rF;
      if (oF === bF.length) {
        this.dropSpecials(cF, rF), this.starved[FF] = 1;
        continue
      }
      const iF = this.freePool[--this.freeCount];
      bF[oF++] = iF;
      for (let FF = 0; FF < yI; FF++) {
        const cF = KF[IF + (FF >>> 5)] >>> (31 & FF) & 1 ? sF[rF * yI + FF] : 0;
        1 & FF ? uF[FF >> 1] |= cF << 16 : uF[FF >> 1] = cF
      }
      KF[IF + 2] = iF + 1, this.writePool(sK + 32 * iF, uF)
    }
    bF.length > 0 && (this.slotPool[FF] = bF)
  }
  evictBeyond(FF, cF) {
    const IF = this.slotDistance(FF),
      KF = [];
    for (let sF = 0; sF < qI; sF++) sF !== FF && this.slotPool[sF] && this.slotDistance(sF) > IF && KF.push(sF);
    KF.sort(((FF, cF) => this.slotDistance(cF) - this.slotDistance(FF)));
    for (const sF of KF) {
      if (this.freeCount >= cF) return;
      const FF = this.slotChunk[sF];
      FF && !FF.Ix && FF.YQ && (FF.Bz === this.slotVersion[sF] || er(FF)) && this.encodeSlot(sF, this.victimScratch, !1)
    }
  }
  dropSpecials(FF, cF) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const IF = 3 * cF;
    for (let KF = 0; KF < yI; KF++) FF.cells[cF * yI + KF] !== wI && (FF.bricks[IF + (KF >>> 5)] &= ~(1 << (31 & KF)))
  }
}
class Cr {
  constructor(FF) {
    this.device = FF, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new zK, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.NG = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = FF.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = FF.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(FF, cF, IF) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: KF
    } = this;
    KF.TG(FF, cF), IF.forEachSunShadowCaster((FF => {
      this.add(FF)
    })), KF.finish();
    const sF = 0 === KF.parts;
    if (sF && this.uploadedEmpty) return;
    this.uploadedEmpty = sF;
    const {
      queue: AF
    } = this.device, {
      words: uF
    } = KF;
    AF.writeBuffer(this.frameBuffer, 0, uF, 0, 16385), KF.refs > 0 && AF.writeBuffer(this.frameBuffer, 65540, uF, bK, KF.refs), sF || AF.writeBuffer(this.frameBuffer, 327684, uF, oK, KF.parts * iK)
  }
  add(FF) {
    const cF = this.gridFor(FF);
    if (!cF) return;
    const {
      frame: IF
    } = this, {
      NG: KF,
      worldAt: sF,
      instances: AF,
      instanceCount: uF,
      thin: iF
    } = FF;
    if (AF)
      for (let bF = 0; bF < uF; bF++) iF ? (JK(AF, 16 * bF, KF, sF, this.NG), IF.add(cF, this.NG)) : IF.add(cF, AF, 16 * bF);
    else IF.add(cF, KF, sF)
  }
  gridFor(FF) {
    let {
      geometry: cF,
      indexed: IF,
      first: KF,
      count: sF,
      skip: AF
    } = FF, uF = this.grids.get(cF);
    uF || (uF = new Map, this.grids.set(cF, uF));
    const iF = `${IF?KF:-1-KF}:${sF}:${null!==AF&&void 0!==AF?AF:""}`;
    let bF = uF.get(iF);
    if (void 0 !== bF || this.gridsFull) return bF;
    const oF = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = oF + 2;
    else if (oF > this.bakeDeadline) return;
    return bF = this.bake(cF, IF, KF, sF, AF), void 0 !== bF && uF.set(iF, bF), bF
  }
  bake(FF, cF, IF, KF, sF) {
    const AF = FF.vertexAttributes.find((FF => "position" === FF.kind)),
      uF = AF ? function(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const AF = FF => cF ? cF[IF + FF] : IF + FF,
          uF = FF => null !== sF && [0, 1, 2].some((cF => {
            const IF = AF(FF + cF);
            return IF >= sF[0] && IF < sF[1]
          })),
          iF = [1 / 0, 1 / 0, 1 / 0],
          bF = [-1 / 0, -1 / 0, -1 / 0];
        for (let SF = 0; SF + 2 < KF; SF += 3)
          if (!uF(SF))
            for (let cF = 0; cF < 3; cF++) {
              const IF = AF(SF + cF);
              for (let cF = 0; cF < 3; cF++) iF[cF] = Math.min(iF[cF], FF[3 * IF + cF]), bF[cF] = Math.max(bF[cF], FF[3 * IF + cF])
            }
        const oF = Math.max(bF[0] - iF[0], bF[1] - iF[1], bF[2] - iF[2]);
        if (!(oF > 0)) return null;
        const rF = oF / 64,
          GF = [0, 0, 0],
          kF = [0, 0, 0],
          QF = [0, 0, 0];
        for (let SF = 0; SF < 3; SF++) GF[SF] = Math.min(65, Math.ceil((bF[SF] - iF[SF]) / rF) + 1), kF[SF] = iF[SF] - rF / 2, QF[SF] = kF[SF] + GF[SF] * rF;
        const YF = new Uint32Array(Math.ceil(GF[0] * GF[1] * GF[2] / 32)),
          zF = new Float64Array(9),
          BF = [0, 0, 0],
          JF = [0, 0, 0];
        for (let SF = 0; SF + 2 < KF; SF += 3)
          if (!uF(SF)) {
            for (let cF = 0; cF < 3; cF++) {
              const IF = AF(SF + cF);
              for (let KF = 0; KF < 3; KF++) zF[3 * cF + KF] = FF[3 * IF + KF]
            }
            for (let FF = 0; FF < 3; FF++) {
              const cF = Math.min(zF[FF], zF[3 + FF], zF[6 + FF]),
                IF = Math.max(zF[FF], zF[3 + FF], zF[6 + FF]);
              BF[FF] = Math.max(0, Math.floor((cF - kF[FF]) / rF - 1e-6)), JF[FF] = Math.min(GF[FF] - 1, Math.floor((IF - kF[FF]) / rF + 1e-6))
            }
            for (let FF = BF[2]; FF <= JF[2]; FF++)
              for (let cF = BF[1]; cF <= JF[1]; cF++)
                for (let IF = BF[0]; IF <= JF[0]; IF++)
                  if (SK(zF, kF[0] + (IF + .5) * rF, kF[1] + (cF + .5) * rF, kF[2] + (FF + .5) * rF, rF / 2)) {
                    const KF = IF + GF[0] * (cF + GF[1] * FF);
                    YF[KF >>> 5] |= 1 << (31 & KF)
                  }
          } return {
          words: YF,
          lo: kF,
          hi: QF,
          cell: rF,
          dims: GF
        }
      }((0, Wu.f)(AF, FF.vertexCount), cF ? FF.indexData : null, IF, KF, sF) : null;
    if (!uF) return null;
    const {
      words: iF,
      ...bF
    } = uF;
    if (this.gridTop + iF.length > GK) return void(this.gridsFull = !0);
    const oF = this.gridTop;
    return this.gridTop += iF.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * oF, iF), {
      ...bF,
      at: oF
    }
  }
}
const xr = Math.cos(1 * Math.PI / 180);

function ar(FF, cF) {
  return FF[0] * cF[0] + FF[1] * cF[1] + FF[2] * cF[2] < xr
}
async function qr(FF) {
  const {
    pixels: cF,
    width: IF,
    height: KF
  } = await Fc(FF), sF = new Uint8Array(IF * KF);
  for (let AF = 0; AF < sF.length; AF++) sF[AF] = cF[4 * AF + 3];
  return {
    width: IF,
    height: KF,
    alpha: sF
  }
}
class Pr {
  constructor(FF, cF) {
    this.device = FF, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(tK.k), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = FF.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = FF.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * mI,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = FF.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [IF, KF, sF] = tK.n;
    this.volume = FF.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: IF,
        height: KF,
        depthOrArrayLayers: sF
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = FF.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = FF.createBuffer({
      label: "sun-shadow-volume-work",
      size: tK.k,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = cF ? new Cr(FF) : null, this.entityStandIn = cF ? null : FF.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var FF;
    null === (FF = this.stopWindow) || void 0 === FF || FF.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var FF, cF;
    const IF = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || IF.push("Lite sun shadow volume pipeline compiling");
    const KF = null !== (FF = null === (cF = this.casters) || void 0 === cF ? void 0 : cF.planesLoading) && void 0 !== FF ? FF : 0;
    return KF > 0 && IF.push(`${KF} Lite sun shadow plane casters loading their textures`), IF
  }
  entries() {
    var FF, cF, IF, KF;
    const sF = Tc.C;
    return [{
      binding: sF.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: sF.YQ,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: sF.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: sF.volume,
      resource: this.volumeView
    }, {
      binding: sF.sampler,
      resource: this.volumeSampler
    }, {
      binding: sF.entities,
      resource: {
        buffer: null !== (FF = null === (cF = this.entities) || void 0 === cF ? void 0 : cF.frameBuffer) && void 0 !== FF ? FF : this.entityStandIn
      }
    }, {
      binding: sF.entityGrids,
      resource: {
        buffer: null !== (IF = null === (KF = this.entities) || void 0 === KF ? void 0 : KF.gridBuffer) && void 0 !== IF ? IF : this.entityStandIn
      }
    }]
  }
  prepare(FF, cF, IF) {
    var KF;
    this.entitiesThisFrame = !1;
    const sF = null !== (KF = null === IF || void 0 === IF ? void 0 : IF.sunShadowReach()) && void 0 !== KF ? KF : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!IF || !sF.sunShadow && !sF.airShadow) return void(this.volumeHolds = null);
    if (FF.NG.PG !== CI) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${FF.NG.PG}; everything is lit.`)));
    const AF = this.start(FF);
    this.casters.update(FF.DG, FF.DG.ZQ.length);
    const uF = FF.rQ;
    for (let kF = 0; kF < 3; kF++) this.eye[kF] = cF[kF] + uF[kF];
    const iF = (0, tK.x)(this.eye);
    this.staleNear = iF;
    const bF = FF.NG.lz;
    AF.update(this.eye, ((FF, cF, IF) => bF.Oz(FF, cF, IF)), 1);
    const oF = (0, tK.r)(IF.sunDirection()),
      rF = AF.eyeChunk,
      GF = this.uniformInts;
    for (let kF = 0; kF < 3; kF++) GF[kF] = rF[kF], GF[4 + kF] = iF[kF];
    this.entitiesThisFrame = null !== this.entities && sF.sunShadow, this.entitiesThisFrame && YK(this.uniformFloats, 8, cF, oF), null !== this.volumeHolds && (this.castersWritten || ar(oF, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(iF, oF, rF)
  }
  markStale(FF) {
    const cF = this.staleNear,
      IF = CI,
      KF = [FF.i * IF, FF.j * IF, FF.k * IF];
    for (let AF = 0; AF < 3; AF++)
      if (KF[AF] + IF <= cF[AF] - IF || KF[AF] >= cF[AF] + tK.n[AF] + IF) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const sF = this.stale;
    for (let AF = 0; AF < sF.length; AF += 4)
      if (sF[AF] === FF.i && sF[AF + 1] === FF.j && sF[AF + 2] === FF.k) return void(sF[AF + 3] = this.swept);
    if (16 === sF.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    sF.push(FF.i, FF.j, FF.k, this.swept)
  }
  writeStale() {
    const FF = this.swept,
      cF = this.stale;
    this.staleAll && FF - this.staleAllSwept >= tK.h && (this.staleAll = !1, cF.length = 0);
    let IF = 0;
    for (let sF = 0; sF < cF.length; sF += 4)
      if (FF - cF[sF + 3] < tK.h) {
        for (let FF = 0; FF < 4; FF++) cF[IF + FF] = cF[sF + FF];
        IF += 4
      } cF.length = IF;
    const KF = this.uniformInts;
    KF[3] = this.staleAll ? 5 : IF / 4;
    for (let sF = 0; sF < 4; sF++)
      for (let FF = 0; FF < 3; FF++) KF[16 + 4 * sF + FF] = 4 * sF < IF ? cF[4 * sF + FF] * CI : 0
  }
  writeUniform() {
    const FF = this.uniformInts;
    let cF = this.uniformWritten;
    if (cF) {
      let IF = !0;
      for (let KF = 0; KF < FF.length && IF; KF++) IF = FF[KF] === cF[KF];
      if (IF) return
    }
    cF ??= this.uniformWritten = new Int32Array(FF.length), cF.set(FF), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(FF) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, FF)
  }
  computeVolume(FF, cF, IF) {
    const KF = this.buildVolumePass();
    if (!KF) return void(this.volumeHolds = null);
    const sF = (0, tK.t)(this.volumeHolds, FF);
    this.volumeHolds = FF;
    const AF = 1 === sF.length && sF[0].size.every(((FF, cF) => FF === tK.n[cF])),
      uF = this.sweptChunk,
      iF = this.sweptLight,
      bF = cF[0] !== iF[0] || cF[1] !== iF[1] || cF[2] !== iF[2],
      oF = IF[0] !== uF[0] || IF[1] !== uF[1] || IF[2] !== uF[2],
      rF = bF && ar(cF, iF);
    if ((AF || this.written || oF || rF) && (this.fastLeft = tK.h), AF || this.written || bF || oF) {
      this.written = !1;
      for (let FF = 0; FF < 3; FF++) uF[FF] = IF[FF], iF[FF] = cF[FF];
      this.sweepLeft = AF ? 0 : tK.h
    }
    if (AF ? this.swept += tK.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, sF.push(...(0, tK.B)(FF, this.slice)), this.slice = (this.slice + 1) % tK.h, this.swept++), 0 === sF.length) return;
    const GF = (0, tK.F)(this.workData, cF, sF);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const kF = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      QF = kF.beginComputePass({
        label: "sun-shadow-volume"
      });
    QF.setPipeline(KF.pipeline), QF.setBindGroup(fK.group, KF.bindGroup), QF.dispatchWorkgroups(Math.ceil(GF / tK.j)), QF.end(), this.device.queue.submit([kF.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const FF = fK,
      cF = GPUShaderStage.COMPUTE,
      IF = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: FF.uniform,
          visibility: cF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: FF.YQ,
          visibility: cF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: FF.special,
          visibility: cF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: FF.work,
          visibility: cF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: FF.volume,
          visibility: cF,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      KF = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: IF,
        entries: [{
          binding: FF.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: FF.YQ,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: FF.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: FF.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: FF.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [IF]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: MK()
        }),
        entryPoint: "main"
      }
    }).then((FF => {
      this.volumePass = {
        pipeline: FF,
        bindGroup: KF
      }
    }), (FF => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(FF)}`)
    })), null
  }
  start(FF) {
    if (this.window) return this.window;
    const cF = (FF, cF) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * FF, cF)
    };
    this.casters = new fr(((FF, IF) => {
      this.castersWritten = !0, cF(FF, IF)
    }), qr);
    const IF = new Lr(this.casters, ((FF, cF) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * FF, cF)
    }), cF);
    IF.encoded = FF => {
      this.markStale(FF)
    };
    const KF = FF => {
      IF.chunkAdded(FF)
    };
    return FF.NG.on("chunkAdded", KF), this.stopWindow = () => {
      FF.NG.removeListener("chunkAdded", KF)
    }, this.window = IF, IF
  }
}
var Tr = IF(41737),
  dr = IF(41739);
const Xr = 0,
  yr = 3,
  lr = 4,
  Hr = 5;

function Or(FF, cF, IF, KF) {
  FF.drawOffset(cF, KF + Xr), cF[KF + yr] = FF.drawTime(), IF[KF + lr] = FF.ring.drawStart(), IF[KF + Hr] = FF.ring.drawCount()
}
const Ur = `\n${ps}\n\nconst MAX_STOPS = ${dr.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${dr.c/4}>,\n\tcolor1: array<vec4f, ${dr.c}>,\n\tcolor2: array<vec4f, ${dr.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${dr.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${dr.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var hr = IF(56438);
class mr {
  constructor(FF, cF, IF, KF) {
    this.device = FF, this.system = cF, this.frameIndex = IF, this.bindings = KF, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, hr.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (FF, cF) => {
      this.device.queue.writeBuffer(this.ring, FF * dr.f * 4, this.system.ring.records, FF * dr.f, (cF - FF) * dr.f)
    };
    const {
      name: sF
    } = cF;
    this.ring = FF.createBuffer({
      label: `particles-${sF}`,
      size: cF.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = FF.createBuffer({
      label: `particles-uniforms-${sF}`,
      size: 4 * dr.p,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(FF) {
    const cF = (0, hr.e)(this.system, this.uniformBits, FF);
    cF && (this.uniformBits = cF, this.device.queue.writeBuffer(this.uniforms, 0, cF))
  }
  bind() {
    const {
      system: FF
    } = this, cF = this.texture;
    (0, hr.l)(FF, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${FF.name}`,
      size: [dr.j, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * dr.j
    }, [dr.j, 1]));
    const IF = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === cF.view && this.boundSampler === cF.sampler && this.boundRamp === IF || (this.boundView = cF.view, this.boundSampler = cF.sampler, this.boundRamp = IF, this.bindGroup = this.device.createBindGroup({
      label: `particles-${FF.name}`,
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
        resource: cF.sampler
      }, {
        binding: 3,
        resource: cF.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: IF
      }]
    }))
  }
  destroy() {
    var FF;
    this.ring.destroy(), this.uniforms.destroy(), null === (FF = this.ramp) || void 0 === FF || FF.destroy()
  }
}
class nr {
  constructor(FF, cF) {
    this.device = FF, this.resources = cF, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, qc.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (FF, cF) => (this.bindTarget(cF), {
        renderable: this.renderable,
        pipeline: Cc(this.device, cF),
        draw: FF => cF === this.preparedTarget ? this.draw(FF) : 0
      })
    }
  }
  rebind(FF) {
    this.device = FF, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [cF, IF] of this.systems) {
      const KF = new mr(FF, cF, IF.frameIndex, this.bindings),
        sF = cF.ring.drawCount();
      sF > 0 && KF.upload(0, sF), this.systems.set(cF, KF)
    }
  }
  build() {
    const {
      device: FF
    } = this, cF = FF.createBindGroupLayout({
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
    this.frameLayout = FF.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = FF.createPipelineLayout({
      bindGroupLayouts: [fc(FF), cF, this.frameLayout]
    }), this.module = FF.createShaderModule({
      label: "particles",
      code: Ur
    });
    const IF = FF.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    FF.queue.writeTexture({
      texture: IF
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: cF,
      rampSampler: FF.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: IF.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get NoF() {
    return this.systems.size
  }
  reset() {
    for (const FF of this.systems.keys()) FF.reset()
  }
  describePendingWork() {
    return (0, Tr.f)(this.systems.keys(), "Lite")
  }
  OE(FF, cF) {
    const IF = new Tr.e(FF, cF, this);
    return this.systems.set(IF, new mr(this.device, IF, this.allocateFrameIndex(), this.bindings)), IF
  }
  EIF(FF, cF) {
    for (const IF of this.systems.keys()) IF.EIF(FF, cF)
  }
  canDraw(FF) {
    const cF = this.systems.get(FF),
      IF = FF.texture ? this.resources.boundTexture(FF.texture) : null;
    if (!cF || !IF || !this.targetPipelines) return !1;
    if (cF.texture = IF, cF.pipelines.length = 0, !sc(FF.blendMode)) return this.warnOnce(`blend:${FF.blendMode}`, `particle blend mode ${FF.blendMode} is not drawn (${FF.name})`), !0;
    const KF = (0, ZF.j)(FF.blendMode);
    for (const sF of KF) {
      const FF = this.pipelineFor(sF);
      if (!1 === FF) return cF.pipelines.length = 0, !0;
      FF && cF.pipelines.push(FF)
    }
    return cF.pipelines.length === KF.length
  }
  disposeStopped(FF) {
    FF.dispose()
  }
  remove(FF) {
    const cF = this.systems.get(FF);
    cF && (this.systems.delete(FF), cF.destroy(), this.freeFrameIndices.push(cF.frameIndex))
  }
  prepare(FF) {
    const cF = FF.animationRatio || 1;
    xc(this.renderable._worldCenter, FF, ec), this.preparedTarget = this.target, this.draws.length = 0;
    let IF = 0;
    for (const KF of this.systems.values()) {
      const FF = KF.system;
      if (!FF.animateIfActive(cF)) continue;
      if (FF.ring.takeUploads(KF.upload), !FF.hasLiveParticles() || 0 === KF.pipelines.length) continue;
      KF.writeUniforms(this.warnOnce), KF.bind();
      const sF = 64 * KF.frameIndex;
      KF.count = FF.ring.drawCount(), Or(FF, this.frameData, this.frameBits, sF), IF = Math.max(IF, sF + 64), this.draws.push(KF)
    }
    IF > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, IF)
  }
  draw(FF) {
    let cF = 0,
      IF = null;
    for (const KF of this.draws) {
      FF.setBindGroup(1, KF.bindGroup), FF.setBindGroup(2, this.frameBindGroup, [256 * KF.frameIndex]);
      for (const sF of KF.pipelines) sF !== IF && (FF.setPipeline(sF), IF = sF), FF.draw(4, KF.count), cF++
    }
    return cF
  }
  bindTarget(FF) {
    this.target = FF;
    const cF = `${FF._colorFormat}|${FF._depthStencilFormat}|${FF._depthCompare}|${FF._sampleCount}`;
    let IF = this.pipelines.get(cF);
    IF || (IF = new Map, this.pipelines.set(cF, IF)), this.targetPipelines = IF
  }
  pipelineFor(FF) {
    var cF;
    const IF = this.targetPipelines,
      KF = IF.get(FF);
    if (void 0 !== KF) return KF;
    IF.set(FF, null);
    const sF = this.target,
      AF = FF === ZF.c,
      uF = null !== (cF = sF._depthCompare) && void 0 !== cF ? cF : Mc,
      {
        device: iF
      } = this;
    return iF.createRenderPipelineAsync({
      label: `particles-${FF}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: Sc({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: AF ? 1 : 0
        }
      }, sF, Ac((0, ZF.g)(FF))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: sF._depthStencilFormat ? {
        format: sF._depthStencilFormat,
        depthCompare: uF,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: sF._sampleCount
      }
    }).then((cF => {
      IF.set(FF, cF)
    }), (cF => {
      IF.set(FF, !1), console.error("Lite particle pipeline failed", cF), rc(iF, "particles", `blend-${FF}`, cF)
    })), null
  }
  allocateFrameIndex() {
    const FF = this.freeFrameIndices.pop();
    if (void 0 !== FF) return FF;
    const cF = this.nextFrameIndex++;
    if (64 * (cF + 1) > this.frameData.length) {
      const FF = new Float32Array(2 * this.frameData.length);
      FF.set(this.frameData), this.frameData = FF, this.frameBits = new Uint32Array(FF.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return cF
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
class Zr {
  constructor(FF, cF, IF, KF, sF) {
    this.lite = FF, this.canvas = cF, this.info = IF, this.resources = sF, this.RuF = !1, this.needPOTTextures = !1, this.vcF = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = cF.width, this.renderHeight = cF.height, this.caps = {
      maxTextureSize: KF.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: KF.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(FF) {
    this.lite = FF, (0, OF.o)(FF, this.renderWidth, this.renderHeight)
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
  setSize(FF, cF) {
    if (this.renderWidth === FF && this.renderHeight === cF) return !1;
    const IF = this.renderWidth,
      KF = this.renderHeight;
    this.renderWidth = FF, this.renderHeight = cF;
    const sF = this.lite;
    if (null === sF) return !0;
    try {
      (0, OF.o)(sF, FF, cF)
    } catch (AF) {
      if (AF instanceof DOMException && "InvalidStateError" === AF.name) {
        this.renderWidth = IF, this.renderHeight = KF;
        try {
          (0, OF.o)(sF, IF, KF)
        } catch {
          this.canvas.width = IF, this.canvas.height = KF
        }
        return console.warn("WebGPU could not allocate render targets for resize", FF, cF, AF.message), !1
      }
      throw AF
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
  cL() {
    const FF = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : FF - this.lastFrameTime, this.lastFrameTime = FF
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(FF, cF) {
    const IF = document.createElement("canvas");
    return IF.width = FF, IF.height = cF, IF
  }
  IIF(FF, cF) {
    var IF;
    return null !== (IF = this.resources.IIF.get(FF)) && void 0 !== IF ? IF : new kc(this.resources, FF, cF)
  }
  atlasArrays(FF) {
    return this.resources.atlasArrays(FF)
  }
}
class jr {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(FF) {
    this.fov = FF.fov, this.nearPlane = FF.near, this.farPlane = FF.far;
    const cF = FF.worldMatrix;
    for (let IF = 0; IF < 16; IF++)
      if (this.worldMatrix[IF] !== cF[IF]) return this.worldMatrix.set(cF), void this.worldMatrixVersion++
  }
}
class Nr {
  constructor(FF, cF, IF, KF) {
    this.canvas = cF, this.options = IF, this.OsF = void 0, this.backendName = "WebGPU (Lite)", this.pIF = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new jr, this.lastFrameTime = 0, this.engine = void 0, this.bB = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.UG = null, this.firstTerrain = null, this.trialFrames = 0, this.install(FF);
    const {
      resources: sF,
      meshes: AF
    } = FF;
    this.resources = sF, this.particles = FF.particles, this.OsF = new Zr(FF.engine, cF, KF, FF.device.limits, sF), (0, LF.G)({
      nu: FF => {
        qF(FF) && sF.textureSlot(FF)
      },
      loaded: FF => qF(FF) ? sF.textureLoaded(FF) : null,
      canvasUpdated: (FF, cF, IF) => {
        qF(FF) && sF.canvasUpdated(FF, cF, IF)
      }
    }), this.pIF = AF.pIF, this.modelMeshes = AF.modelMeshes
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
  install(FF) {
    this.engine = FF.engine, this.bB = FF.bB, this.sceneTask = FF.sceneTask, this.device = FF.device, this.liteTerrain = FF.terrain, this.meshes = FF.meshes, this.sunShadow = FF.sunShadow, this.shaderPackSky = FF.shaderPackSky;
    const cF = new mF(FF.device.lost);
    this.refusals = cF, cF.deviceLost.then((() => {
      var cF;
      cF = FF.device, bc.add(cF)
    })), FF.bB.camera = this.camera
  }
  async rebuild() {
    var FF, cF, IF, KF, sF;
    const AF = await Wr();
    this.halted = !0, this.liteTerrain.retire(), null === (FF = this.sunShadow) || void 0 === FF || FF.dispose(), this.OsF.detach();
    try {
      (0, UF.b)(this.engine)
    } catch (rF) {
      console.warn("Lite: disposing the lost device's engine threw", rF)
    }
    const uF = {
        width: this.OsF.renderWidth,
        height: this.OsF.renderHeight
      },
      iF = await vr(this.canvas, this.options, uF, AF),
      bF = tc(iF),
      oF = FG(bF);
    try {
      this.resources.rebind(iF, bF), this.particles.rebind(bF), this.pIF.dropSteady();
      const FF = {
          resources: this.resources,
          particles: this.particles,
          pIF: this.pIF,
          modelMeshes: this.modelMeshes
        },
        cF = await cG(iF, bF, this.options, FF),
        IF = oF();
      if (null !== IF) throw new Error(`WebGPU device lost while Lite was rebuilding (${IF.reason}): ${IF.message}`);
      const {
        r: KF,
        g: sF,
        b: AF
      } = this.bB.clearColor;
      this.install(cF), this.setClearColour(KF, sF, AF), this.OsF.rebind(iF)
    } catch (rF) {
      throw bF.destroy(), rF
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (cF = this.UG) || void 0 === cF || cF.resize(), null === (IF = this.UG) || void 0 === IF || null === (KF = IF.Nk) || void 0 === KF || null === (sF = KF.sL) || void 0 === sF || sF.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((FF, cF) => {
      this.firstTerrain = {
        drawn: FF,
        failed: cF
      }
    }))
  }
  get castsEntitySunShadows() {
    var FF, cF;
    return null !== (FF = null === (cF = this.sunShadow) || void 0 === cF ? void 0 : cF.tracesEntities) && void 0 !== FF && FF
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(FF) {
    this.UG = FF, this.modelMeshes.attach(FF.model, FF.sceneMirror);
    const cF = FF.bB;
    this.setClearColour(cF.clearColor.r, cF.clearColor.g, cF.clearColor.b), cF.draw = () => {
      this.drawFrame(FF, cF)
    }
  }
  get yG() {
    return !this.refusals.lost && !this.halted
  }
  render(FF) {
    if (this.yG) {
      try {
        this.OsF.cL(), FF.bB.render()
      } catch (cF) {
        throw this.refusals.frameFailed(cF), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(cF), this.firstTerrain = null), cF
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
    var FF, cF, IF, KF;
    const sF = [...this.particles.describePendingWork(), ...null !== (FF = null === (cF = this.sunShadow) || void 0 === cF ? void 0 : cF.describePendingWork()) && void 0 !== FF ? FF : []],
      AF = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (IF = this.terrain.sceneDepth) && void 0 !== IF && IF.compiling ? 1 : 0) + (null !== (KF = this.terrain.shadowMask) && void 0 !== KF && KF.compiling ? 1 : 0);
    AF > 0 && sF.push(`${AF} Lite pipelines compiling`);
    const uF = this.terrain.buffersAwaitingVerdict;
    uF > 0 && sF.push(`${uF} Lite terrain buffers awaiting their out-of-memory verdict`);
    const iF = this.resources.texturesLoading;
    return iF > 0 && sF.push(`${iF} Lite textures loading`), sF
  }
  prepareTexture(FF) {
    return null !== this.resources.boundTexture(FF) || this.resources.textureFailed(FF)
  }
  drawFrame(FF, cF) {
    var IF, KF, sF, AF, uF, iF, bF;
    const oF = qo(FF);
    this.camera.copyFromView(oF), this.setClearColour(oF.clearColour[0], oF.clearColour[1], oF.clearColour[2]), null === (IF = this.sunShadow) || void 0 === IF || IF.prepare(FF.Nk, oF.eye, null !== (KF = FF.Nk.xY) && void 0 !== KF ? KF : null), this.shaderPackSky.prepare(oF, FF.model.earthSky, FF.model.skyCube, null !== (sF = FF.Nk.xY) && void 0 !== sF ? sF : null), this.terrain.prepare(FF, oF), null === (AF = this.terrain.sceneDepth) || void 0 === AF || AF.setPlanes(oF.near, oF.far), null === (uF = this.terrain.shadowMask) || void 0 === uF || uF.prepare(oF), Yo(this.sceneTask), this.meshes.prepare(cF, oF, FF.model.earthSky, null !== (iF = FF.Nk.xY) && void 0 !== iF ? iF : null), this.particles.prepare(oF);
    const rF = performance.now();
    this.resources.flushUploads(), null === (bF = this.sunShadow) || void 0 === bF || bF.traceEntities(this.meshes);
    try {
      (0, OF.l)(this.engine, this.lastFrameTime > 0 ? rF - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = rF, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(rF), this.firstTerrain = null)
  }
  setClearColour(FF, cF, IF) {
    const KF = this.bB.clearColor;
    KF.r = FF, KF.g = cF, KF.b = IF, KF.a = 1
  }
}

function wr(FF) {
  const cF = {};
  for (const IF in FF.limits) {
    const KF = FF.limits[IF];
    "number" === typeof KF && (cF[IF] = KF)
  }
  return cF
}
const Er = "WebGPU device lost while Lite was starting";
async function gr(FF, cF) {
  const IF = await Wr(),
    KF = IF.info,
    sF = {
      vendor: (null === KF || void 0 === KF ? void 0 : KF.vendor) || "unknown vendor",
      renderer: (null === KF || void 0 === KF ? void 0 : KF.architecture) || "unknown renderer",
      version: (null === KF || void 0 === KF ? void 0 : KF.description) || "unknown version"
    };
  FF.style.background = "black";
  const AF = await vr(FF, cF, cF.bufferSize, IF),
    uF = tc(AF),
    iF = FG(uF);
  try {
    const IF = new Nr(await cG(AF, uF, cF, null), FF, cF, sF),
      KF = iF();
    if (null !== KF) {
      const {
        reason: FF,
        message: cF
      } = KF;
      throw Object.assign(new Error(`${Er} (${FF}): ${cF}`), {
        fallbackReason: Er
      })
    }
    return IF
  } catch (bF) {
    throw uF.destroy(), null === iF() ? bF : (0, Qo.c)(bF, "device")
  }
}
async function Wr() {
  const FF = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!FF) throw (0, Qo.c)(new Error("No WebGPU adapter"), "no_adapter");
  return FF
}
async function vr(FF, cF, IF, KF) {
  let sF;
  try {
    sF = await (0, OF.f)(FF, {
      msaaSamples: cF.eZ ? 4 : 1,
      requiredLimits: wr(KF),
      alphaMode: "premultiplied"
    })
  } catch (uF) {
    throw (0, Qo.c)(uF, "#47" === (null === (AF = uF) || void 0 === AF ? void 0 : AF.message) ? "no_adapter" : "device")
  }
  var AF;
  return null !== IF && (0, OF.o)(sF, IF.width, IF.height), sF
}

function FG(FF) {
  let cF = null;
  return FF.lost.then((FF => {
    cF = FF, console.error(`WebGPU device lost (${FF.reason}): ${FF.message}`)
  })), () => cF
}
async function cG(FF, cF, IF, KF) {
  var sF, AF;
  let {
    sceneDepth: uF,
    sunShadow: iF
  } = IF;
  const bF = (0, hF.c)(FF),
    oF = null !== (sF = null === KF || void 0 === KF ? void 0 : KF.resources) && void 0 !== sF ? sF : new ro(FF, cF),
    rF = new zr(cF),
    GF = new jb(cF, oF, (FF => function(FF, cF) {
      for (const KF of Rc(FF)) {
        var IF;
        if (KF._targetSignature === cF) return null !== (IF = KF._sceneBG) && void 0 !== IF ? IF : null
      }
      return null
    }(bF, FF)), null === KF || void 0 === KF ? void 0 : KF.pIF, null === KF || void 0 === KF ? void 0 : KF.modelMeshes),
    kF = null !== (AF = null === KF || void 0 === KF ? void 0 : KF.particles) && void 0 !== AF ? AF : new nr(cF, oF);
  for (const BF of function(FF, cF, IF) {
      return [cF.opaqueRenderable, FF.opaqueRenderable, FF.skyLastRenderable, IF.renderable, cF.transparentRenderable, FF.transparentRenderable, FF.frontRenderable]
    }(GF, rF, kF)) Vc(bF, BF);
  ! function(FF, cF) {
    FF._prePasses.push({
      execute: FF => (cF(FF), 0)
    })
  }(bF, (FF => {
    GF.encodeEarthSkyLut(FF)
  }));
  const QF = function(FF) {
    for (const cF of Rc(FF))
      if ("bB" === cF.name) return cF;
    throw new Error("Lite: the scene has no render task named scene")
  }(bF);
  uF && rF.installSceneDepth(QF, FF);
  const YF = iF ? new Pr(cF, iF.entities) : null;
  rF.sunShadow = YF, YF && null !== iF && void 0 !== iF && iF.entities && (rF.shadowMask = new wo(cF, QF, FF, rF)), GF.sunShadow = YF;
  const zF = new Bi(cF, oF);
  return rF.shaderPackSky = zF, GF.shaderPackSky = zF, await (0, hF.g)(bF), {
    engine: FF,
    bB: bF,
    sceneTask: QF,
    device: cF,
    terrain: rF,
    meshes: GF,
    sunShadow: YF,
    shaderPackSky: zF,
    resources: oF,
    particles: kF
  }
}
}, 39128: (FF, cF, IF) => {
  IF.d(cF, {
    C: () => iF,
    D: () => bF,
    F: () => uF,
    G: () => VF,
    K: () => BF,
    O: () => JF,
    Q: () => SF,
    e: () => sF,
    h: () => KF,
    i: () => zF,
    l: () => QF,
    o: () => tF,
    p: () => rF,
    t: () => GF,
    v: () => AF,
    z: () => oF
  });
  const KF = 3,
    sF = 0,
    AF = 1,
    uF = 2,
    iF = {
      uniform: 3,
      YQ: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    bF = 10,
    oF = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    rF = {
      texture: 14,
      sampler: 15
    },
    GF = 256,
    kF = "BloxdPackInputs",
    QF = "bloxdPackInputs",
    YF = [{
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
    zF = 80;

  function BF() {
    const FF = YF.map((FF => {
        let {
          name: cF,
          type: IF
        } = FF;
        return `    ${cF}: ${IF},\n`
      })).join(""),
      cF = `@group(${KF})`,
      IF = rF;
    return `struct ${kF} {\n${FF}}\n${cF} @binding(${sF}) var<uniform> ${QF}: ${kF};\n${cF} @binding(${IF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${cF} @binding(${IF.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function JF() {
    const FF = new Uint8Array(GF * GF * 4);
    for (let cF = 0; cF < FF.length; cF++) {
      let IF = cF ^ cF >>> 16;
      IF = Math.imul(IF, 2146121005), IF ^= IF >>> 15, IF = Math.imul(IF, 2221713035), FF[cF] = (IF ^ IF >>> 16) >>> 24
    }
    return FF
  }

  function SF(FF, cF) {
    const IF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zF),
      [KF, sF, AF, uF, iF, bF] = YF;
    IF.setFloat32(KF.offset, cF.seconds, !0), IF.setUint32(sF.offset, cF.lit ? 1 : 0, !0);
    for (let oF = 0; oF < 3; oF++) IF.setInt32(AF.offset + 4 * oF, cF.renderOffset[oF], !0), IF.setFloat32(uF.offset + 4 * oF, cF.sunDirection[oF], !0), IF.setFloat32(iF.offset + 4 * oF, cF.eyePosition[oF], !0), IF.setFloat32(bF.offset + 4 * oF, cF.shadowDirection[oF], !0)
  }

  function VF(FF) {
    const cF = new Uint32Array(Math.max(1, FF.length));
    return FF.forEach(((FF, IF) => {
      let {
        id: KF,
        rotation: sF
      } = FF;
      cF[IF] = 65535 & KF | (3 & sF) << 16
    })), cF
  }
  const tF = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);