export const id = 260;
export const ids = [260];
export const modules = {
  55003: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => ZF,
      f: () => tF,
      h: () => WF,
      k: () => zF
    });
    var HF = pF(39503),
      oF = pF(41126),
      vF = pF(41121);

    function WF(FF, jF, pF, HF) {
      const oF = vF.w;
      jF.fill(0), FF.gravity.toArray(jF, oF.gravity), FF.colorDead.toArray(jF, oF.colorDead), pF[oF.ramp] = FF.useRampGradients ? 1 : 0;
      const WF = FF.getColorGradients(),
        tF = gF(FF, WF, "colour", HF);
      pF[oF.colorCount] = tF;
      for (let vF = 0; vF < tF; vF++) {
        var KF;
        const FF = WF[iF(WF, vF)];
        jF[oF.colorPositions + vF] = FF.gradient, FF.color1.toArray(jF, oF.color1 + 4 * vF), (null !== (KF = FF.color2) && void 0 !== KF ? KF : FF.color1).toArray(jF, oF.color2 + 4 * vF)
      }
      const zF = FF.getVelocityGradients(),
        CF = gF(FF, zF, "aZ", HF);
      pF[oF.velocityCount] = CF;
      for (let vF = 0; vF < CF; vF++) JF(jF, oF.aZ + 4 * vF, zF[iF(zF, vF)]);
      const qF = FF.useRampGradients ? FF.getColorRemapGradients() : null,
        lF = gF(FF, qF, "colour remap", HF);
      pF[oF.remapCount] = lF;
      for (let vF = 0; vF < lF; vF++) JF(jF, oF.remap + 4 * vF, qF[iF(qF, vF)])
    }

    function tF() {
      return {
        key: [],
        texels: new Uint8Array(4 * vF.j)
      }
    }
    const KF = [];

    function zF(FF, jF) {
      return CF(FF, KF), !yF(KF, jF.key) && (jF.key.length = 0, jF.key.push(...KF), jF.key.length > 0 && function(FF, jF) {
        for (let pF = 0; pF < vF.j; pF++) oF.n.GetCurrentGradient(pF / vF.j, FF, ((FF, jF, pF) => {
          HF.Color3.LerpToRef(FF.color, jF.color, pF, qF)
        })), jF[4 * pF] = 255 * qF.r, jF[4 * pF + 1] = 255 * qF.g, jF[4 * pF + 2] = 255 * qF.b, jF[4 * pF + 3] = 255
      }(FF.getRampGradients(), jF.texels), !0)
    }

    function CF(FF, jF) {
      jF.length = 0;
      const pF = FF.useRampGradients ? FF.getRampGradients() : null;
      if (null !== pF && void 0 !== pF && pF.length) {
        jF.push(pF.length);
        for (const FF of pF) jF.push(FF.gradient, FF.color.r, FF.color.g, FF.color.b)
      }
    }
    const qF = new HF.Color3;

    function gF(FF, jF, pF, HF) {
      return jF ? jF.length > vF.b ? (HF(`particleStops:${pF}`, `GPU particles use the first 2 and last ${vF.b-2} of more than ${vF.b} ${pF} gradient stops (${FF.name})`), vF.b) : jF.length : 0
    }

    function iF(FF, jF) {
      return jF < 2 || FF.length <= vF.b ? jF : FF.length - vF.b + jF
    }
    const lF = new Float32Array(vF.q),
      sF = new Uint32Array(lF.buffer);

    function ZF(FF, jF, pF) {
      return WF(FF, lF, sF, pF), jF && yF(sF, jF) ? null : sF.slice()
    }

    function yF(FF, jF) {
      if (FF.length !== jF.length) return !1;
      for (let pF = 0; pF < FF.length; pF++)
        if (FF[pF] !== jF[pF]) return !1;
      return !0
    }

    function JF(FF, jF, pF) {
      var HF;
      FF[jF] = pF.gradient, FF[jF + 1] = pF.factor1, FF[jF + 2] = null !== (HF = pF.factor2) && void 0 !== HF ? HF : pF.factor1
    }
  },
  43762: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = jF * jF * 4,
        oF = FF[0].layers,
        vF = oF * (FF.length - 1) + FF[FF.length - 1].layers,
        WF = new Uint8Array(vF * HF);
      FF.forEach(((jF, pF) => {
        const vF = pF + 1 < FF.length ? Math.min(jF.layers, oF) : jF.layers;
        WF.set(new Uint8Array(jF.pixels.buffer, jF.pixels.byteOffset, vF * HF), pF * oF * HF)
      }));
      const tF = Math.max(1, Math.min(vF, pF || vF));
      if (tF === vF) return [{
        pixels: WF,
        layers: vF
      }];
      const KF = [];
      for (let zF = 0; zF < vF; zF += tF) {
        const FF = Math.min(vF, zF + tF);
        KF.push({
          pixels: WF.slice(zF * HF, FF * HF),
          layers: FF - zF
        })
      }
      return KF
    }
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const oF = new WeakMap;

    function vF(FF, jF, pF) {
      var HF, vF;
      const WF = null !== (HF = oF.get(FF)) && void 0 !== HF ? HF : new Map;
      oF.set(FF, WF);
      const tF = null !== (vF = WF.get(jF[0])) && void 0 !== vF ? vF : [];
      WF.set(jF[0], tF);
      const KF = tF.find((FF => FF.urls.length === jF.length && FF.urls.every(((FF, pF) => FF === jF[pF]))));
      if (KF) return KF.built;
      const zF = {
        urls: [...jF],
        built: pF()
      };
      return tF.push(zF), zF.built.catch((() => {
        tF.splice(tF.indexOf(zF), 1)
      })), zF.built
    }
  },
  54996: (FF, jF, pF) => {
    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const jF = new Set;
      return (pF, HF) => {
        jF.has(pF) || (jF.add(pF), console.warn(FF + HF))
      }
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  55043: (FF, jF, pF) => {
    pF.d(jF, {
      createLiteRendererAsync: () => uC,
      liteBabylonBackend: () => nF,
      setPipelineFailureHook: () => tj
    });
    var HF = pF(39503),
      oF = pF(39816),
      vF = pF(40224),
      WF = pF(39559),
      tF = pF(40235);
    class KF extends tF.d {
      constructor() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        super(...jF), this.color = new HF.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: jF[0].TE().getUniqueId(),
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
    const zF = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      CF = FF => 1 << zF.indexOf(FF),
      qF = CF("VERTEXCOLOR"),
      gF = CF("INSTANCES"),
      iF = CF("THIN_INSTANCES"),
      lF = CF("INSTANCESCOLOR"),
      sF = CF("FOG"),
      ZF = CF("LITE_FRONT_LAYER");

    function yF(FF, jF, pF, HF) {
      let oF = 0;
      return FF.isVerticesDataPresent("color") && (oF |= qF), "none" !== jF && (oF |= gF), "thin" === jF && (oF |= iF, FF.isVerticesDataPresent("instanceColor") && (oF |= lF)), HF.fogEnabled && FF.applyFog && 0 !== HF.fogMode && (oF |= sF), pF >= 1 && (oF |= ZF), oF
    }

    function JF(FF, jF) {
      FF.updateColor4("color", jF.color, jF.alpha)
    }
    var RF = pF(40165),
      DF = pF(39642);
    var hF = pF(39570),
      bF = pF(39526),
      OF = pF(40152),
      YF = pF(40159),
      XF = pF(39551),
      QF = pF(39553),
      mF = pF(39566);
    const IF = bF.c.GLSL;
    class MF {
      constructor(FF, jF) {
        this.name = FF, this.CZ = jF, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.aE = {
          addOnce: FF => {
            this.disposers.push(FF)
          }
        }, this.uniqueId = jF.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      TE() {
        return this.CZ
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
        return (0, XF.S)(this.model, FF.visibility, FF.hasVertexAlpha)
      }
      needAlphaTestingForMesh(FF) {
        return (0, XF.T)(this.model, FF.visibility, FF.hasVertexAlpha)
      }
      dispose() {
        (0, DF.h)(this);
        for (const FF of this.disposers.splice(0)) FF()
      }
      get model() {
        return (0, XF.Z)(this)
      }
    }
    const TF = new WeakSet;

    function LF(FF) {
      return TF.has(FF)
    }

    function xF(FF) {
      TF.add(FF)
    }
    const fF = {
      create: (FF, jF) => ((0, hF.s)(FF, new MF(FF.name, jF)), QF.b.defines()),
      write: () => {},
      addFeature: (FF, jF) => {
        const pF = FF.mirror;
        jF.feature === YF.k && jF.state.dirLightCount > 0 && (FF.disableLighting = !0, (0, XF.Y)(FF)), "BLOXD_LIGHTING" in jF.defines && (0, DF.e)(pF), jF.feature === OF.j && ((0, RF.n)(jF.state, IF), function(FF, jF) {
          const pF = FF.TE().Gl();
          setTimeout((() => {
            pF.atlasArrays(jF.sources).then((pF => {
              (0, RF.e)(FF, jF, pF.map((FF => ({
                atlas: FF,
                layers: FF.layers
              }))), pF[0].layerWidth, IF)
            })).catch((FF => {
              console.error("Failed to build the atlas's texture arrays", FF)
            }))
          }))
        }(pF, jF.state))
      },
      texture: (FF, jF, pF) => {
        let {
          data: HF,
          sets: oF
        } = pF;
        var vF;
        (xF(FF), HF) && (FF.uvSet = null !== (vF = null === oF || void 0 === oF ? void 0 : oF.coordinatesIndex) && void 0 !== vF ? vF : 0, (0, hF.fb)(FF.matrix, null !== oF && void 0 !== oF ? oF : {}))
      },
      cube: xF,
      canvas: (FF, jF, pF) => {
        let {
          width: HF,
          height: oF,
          mipmaps: vF,
          samplingMode: WF = mF.i.trilinear,
          hasAlpha: tF = !1,
          wrap: KF = mF.d.clamp
        } = pF;
        const zF = function(FF) {
            return FF.getContext("2d", {
              willReadFrequently: !0
            }), FF
          }(FF.Gl().createCanvas(HF, oF)),
          CF = new mF.j("2d", {
            kind: "canvas",
            width: HF,
            height: oF,
            canvas: zF
          }, {
            samplingMode: WF,
            wrapU: KF,
            wrapV: KF,
            noMipmap: !vF,
            invertY: !0
          });
        return CF.hasAlpha = tF, xF(CF), CF
      }
    };
    var aF = pF(39661),
      VF = pF(39429);
    class EF {
      constructor(FF, jF, pF) {
        this.engine = FF, this.clearColor = jF, this.ambientColor = pF, this.onBeforeRenderObservable = new VF.d, this.onBeforeCameraRenderObservable = new VF.d, this.onAfterRenderObservable = new VF.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.bY = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      Gl() {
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
        const jF = this.pending.indexOf(FF); - 1 !== jF && this.pending.splice(jF, 1)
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

    function dF() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const nF = {
      XoF: dF,
      TKF: (FF, jF) => {
        const pF = new EF(FF.engine, HF.b.FromArray(jF.clearColor), HF.Color3.FromArray(jF.ambientColor));
        (0, WF.c)(fF, pF), FF.CZ = pF,
          function(FF, jF) {
            const pF = Object.assign((0, aF.l)(FF, "camera"), {
              layerMask: 268435455
            });
            FF.model.nodes.setWorldSource(pF.row, FF.model.view.worldMatrix), FF.camera = jF.activeCamera = pF
          }(FF, pF), (0, oF.h)(FF, ((FF, jF, pF) => (0, vF.j)(FF, jF, pF, tF.d)))
      },
      QKF: () => {},
      setBabylonFog: () => {},
      xKF: dF,
      EKF: () => {},
      linesFromArrays: (FF, jF, pF) => (0, vF.j)(FF, jF, pF, KF),
      qZ: () => {},
      VKF: dF
    };
    var BF = pF(55116),
      AF = pF(55125),
      UF = pF(55141);
    class eF {
      constructor(FF) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const jF = new Promise((FF => {
          this.refused = FF
        }));
        this.deviceLost = Promise.race([FF, jF]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(FF) {
        (function(FF) {
          const {
            name: jF,
            message: pF
          } = null !== FF && void 0 !== FF ? FF : {};
          return "InvalidStateError" === jF && "string" === typeof pF && pF.startsWith("GPUDevice.")
        })(FF) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: FF.message,
          framesRefused: !0
        }))
      }
    }
    var GF = pF(43762),
      SF = pF(41137);

    function wF(FF) {
      return Math.max(4, 4 * Math.ceil(FF / 4))
    }

    function cF(FF, jF, pF, HF) {
      const oF = FF.createBuffer({
        label: HF,
        size: wF(jF.byteLength),
        usage: pF,
        mappedAtCreation: !0
      });
      return new Uint8Array(oF.getMappedRange(), 0, jF.byteLength).set(new Uint8Array(jF.buffer, jF.byteOffset, jF.byteLength)), oF.unmap(), oF
    }

    function uF(FF, jF) {
      return Math.floor(Math.log2(Math.max(FF, jF))) + 1
    }

    function rF(FF, jF, pF, HF, oF, vF) {
      const WF = FF.createTexture({
          label: vF,
          size: {
            width: pF,
            height: HF,
            depthOrArrayLayers: oF
          },
          format: "rgba8unorm",
          mipLevelCount: uF(pF, HF),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        tF = (jF, pF, HF, vF) => {
          FF.queue.writeTexture({
            texture: WF,
            mipLevel: pF
          }, jF, {
            bytesPerRow: 4 * HF,
            rowsPerImage: vF
          }, {
            width: HF,
            height: vF,
            depthOrArrayLayers: oF
          })
        };
      tF(jF, 0, pF, HF);
      let KF = 1;
      for (const zF of function*(FF, jF, pF, HF) {
          let oF = FF,
            vF = jF,
            WF = pF;
          for (; vF > 1 || WF > 1;) {
            const FF = Math.max(1, vF >> 1),
              jF = Math.max(1, WF >> 1),
              pF = new Uint8Array(FF * jF * HF * 4),
              tF = 4 * vF;
            let KF = 0;
            for (let zF = 0; zF < HF; zF++) {
              const HF = zF * tF * WF;
              for (let zF = 0; zF < jF; zF++) {
                const jF = HF + Math.min(2 * zF, WF - 1) * tF,
                  CF = HF + Math.min(2 * zF + 1, WF - 1) * tF;
                for (let HF = 0; HF < FF; HF++) {
                  const FF = 4 * Math.min(2 * HF, vF - 1),
                    WF = 4 * Math.min(2 * HF + 1, vF - 1);
                  for (let HF = 0; HF < 4; HF++) pF[KF++] = oF[jF + FF + HF] + oF[jF + WF + HF] + oF[CF + FF + HF] + oF[CF + WF + HF] + 2 >> 2
                }
              }
            }
            yield {
              data: pF,
              width: FF,
              height: jF
            }, oF = pF, vF = FF, WF = jF
          }
        }(jF, pF, HF, oF)) tF(zF.data, KF++, zF.width, zF.height);
      return WF
    }
    const kF = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function PF(FF) {
      if (FF.startsWith("data:")) {
        const jF = FF.search(/[;,]/);
        return `data:${jF>5?FF.slice(5,jF):""} URL of ${FF.length} characters`
      }
      return FF.length > 80 ? `${FF.slice(0,80)}...` : FF
    }
    async function NF(FF) {
      const jF = await fetch(FF);
      if (!jF.ok) throw new Error(`${PF(FF)}: ${jF.status} ${jF.statusText}`);
      return createImageBitmap(await jF.blob(), kF)
    }
    async function Fj(FF) {
      const jF = await NF(FF),
        pF = new OffscreenCanvas(jF.width, jF.height),
        HF = pF.getContext("2d", {
          willReadFrequently: !0
        });
      if (!HF) throw new Error("No 2D context to decode an image");
      HF.drawImage(jF, 0, 0);
      const {
        data: oF
      } = HF.getImageData(0, 0, jF.width, jF.height);
      return jF.close(), {
        pixels: new Uint8Array(oF.buffer, oF.byteOffset, oF.byteLength),
        width: pF.width,
        height: pF.height
      }
    }

    function jj(FF, jF) {
      return (0, GF.d)(FF, jF.urls, (async () => {
        const pF = await Promise.all(jF.urls.map((async (FF, pF) => {
            var HF, oF, vF, WF, tF;
            return null !== (WF = null !== (oF = null === (vF = jF.pixels) || void 0 === vF ? void 0 : vF[pF]) && void 0 !== oF ? oF : null, tF = jF.layerWidth, HF = null !== WF && void 0 !== WF && WF.byteLength && tF && WF.byteLength % (tF * tF * 4) === 0 ? {
              pixels: WF,
              layerWidth: tF,
              layers: WF.byteLength / (tF * tF * 4)
            } : null) && void 0 !== HF ? HF : await async function(FF) {
              const {
                pixels: jF,
                width: pF
              } = await Fj(FF);
              return {
                pixels: jF,
                layerWidth: pF,
                layers: jF.byteLength / (pF * pF * 4)
              }
            }(FF)
          }))),
          HF = pF[0].layerWidth;
        return (0, GF.b)(pF, HF, FF.limits.maxTextureArrayLayers).map(((pF, oF) => {
          let {
            pixels: vF,
            layers: WF
          } = pF;
          return {
            texture: rF(FF, vF, HF, HF, WF, `atlas-${oF}-${PF(jF.urls[0])}`),
            layerWidth: HF,
            layers: WF
          }
        }))
      }))
    }
    const pj = new Map([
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
      Hj = new Map([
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

    function oj(FF) {
      for (const jF of (0, SF.j)(FF))
        if (!Hj.has((0, SF.f)(jF))) return !1;
      return !0
    }

    function vj(FF) {
      const jF = Hj.get(FF);
      if (!jF) return null;
      const [pF, HF, oF] = jF;
      return {
        srcFactor: pj.get(pF),
        dstFactor: pj.get(HF),
        operation: oF
      }
    }
    let Wj = null;

    function tj(FF) {
      Wj = FF
    }
    const Kj = new WeakSet;

    function zj(FF) {
      return Kj.has(FF)
    }

    function Cj(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var vF;
      zj(FF) || (null === (vF = Wj) || void 0 === vF || vF(jF, pF, HF, oF))
    }
    class qj {
      constructor(FF) {
        this.resources = FF, this.matrixKey = {
          Nq: 0
        }, this.attributesKey = {
          Nq: 0
        }, this.inputs = Object.create(null);
        for (let jF = 0; jF < 4; jF++) this.inputs[`world${jF}`] = new lj(this.matrixKey, 16 * jF, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(FF, jF) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, FF, !0), jF && this.resources.vertexBufferCreated(this.attributesKey, jF, !0)
      }
    }
    class gj extends qj {
      constructor(FF, jF, pF) {
        super(FF), this.mesh = jF, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const HF = this.inputs;
        let oF = 0;
        for (const {
            size: WF
          }
          of pF) oF += WF;
        for (const {
            name: WF,
            offset: tF,
            size: KF,
            type: zF
          }
          of pF) HF[WF] = new lj(this.attributesKey, 4 * tF, 4 * oF, KF, !0, zF);
        this.rowStride = oF, FF.WjF.set(jF, this);
        const vF = jF.isVerticesDataPresent;
        jF.isVerticesDataPresent = (FF, pF) => FF in HF || vF.call(jF, FF, pF)
      }
      attach(FF, jF) {
        this.matrices = FF, this.attributes = jF, this.bind(FF, jF), this.mirror(FF, FF.length, FF.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      njF(FF) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, FF ? 64 * FF : void 0)
      }
      BjF() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(FF, jF) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * FF, 16 * jF)
      }
      attributeRows(FF, jF) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, FF * this.rowStride, jF * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(FF, jF, pF) {
        const HF = this.mesh._thinInstanceDataStorage;
        HF.matrixData = FF, HF.matrixBufferSize = jF, HF.worldMatrices = null, HF.instancesCount = pF
      }
    }
    class ij extends qj {
      constructor(FF, jF, pF) {
        var HF, oF, vF, WF;
        super(FF), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (HF = null === pF || void 0 === pF ? void 0 : pF.interleavedKinds) && void 0 !== HF ? HF : null, this.offsets = null !== (oF = null === pF || void 0 === pF ? void 0 : pF.interleavedOffsets) && void 0 !== oF ? oF : [], this.rowStride = null !== (vF = null === pF || void 0 === pF ? void 0 : pF.interleavedRowStride) && void 0 !== vF ? vF : 0, null === (WF = this.layout) || void 0 === WF || WF.forEach(((FF, jF) => {
          this.inputs[FF] = new lj(this.attributesKey, 4 * this.offsets[jF], 4 * this.rowStride, pF.strides[FF])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), FF.batchUploads.set(jF, this), jF.aE.addOnce((() => {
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
        const jF = this.packedBatch;
        return jF.renderSelf ? 0 === FF ? this.packedSource : jF.instances[FF - 1] : jF.instances[FF]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(FF, jF, pF, HF) {
        const oF = (jF.renderSelf ? 1 : 0) + jF.rows.length;
        if (this.frame = HF, this.count = oF, this.packedSource = FF, this.packedBatch = jF, 0 === oF) return;
        if (FF.getWorldMatrix(), 16 * oF > this.matrices.length) {
          let FF = this.matrices.length / 16;
          for (; FF < oF;) FF *= 2;
          this.matrices = new Float32Array(16 * FF), this.attributes &&= new Float32Array(FF * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let vF = 0;
        jF.renderSelf && this.packRow(vF++, FF, jF.row, pF);
        for (let WF = 0; WF < jF.rows.length; WF++) this.packRow(vF++, jF.instances[WF], jF.rows[WF], pF);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * oF), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, oF * this.rowStride)
      }
      packRow(FF, jF, pF, HF) {
        const oF = this.matrices;
        if (pF < 0) oF.set(jF.getWorldMatrix().m, 16 * FF);
        else
          for (let zF = 0; zF < 16; zF++) oF[16 * FF + zF] = HF[16 * pF + zF];
        const vF = this.attributes;
        if (!vF) return;
        const WF = jF.vU,
          tF = this.layout;
        for (let zF = 0; zF < tF.length; zF++) {
          var KF;
          const jF = null !== (KF = WF[tF[zF]]) && void 0 !== KF ? KF : 0,
            pF = FF * this.rowStride + this.offsets[zF];
          jF.toArray ? jF.toArray(vF, pF) : jF.copyToArray ? jF.copyToArray(vF, pF) : vF[pF] = jF
        }
      }
    }
    class lj {
      constructor(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = FF, this.byteOffset = jF, this.byteStride = pF, this.size = HF, this.instanced = oF, this.type = vF, this.normalized = WF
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
    const sj = "CANVAS_ALPHA_ONE",
      Zj = `override ${sj}: bool = false;`,
      yj = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function Jj(FF, jF, pF) {
      var HF;
      let oF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yj;
      const WF = null !== (HF = jF._colorFormat) && void 0 !== HF ? HF : "bgra8unorm",
        tF = oF ? 15 : 0;
      return pF ? {
        ...FF,
        targets: [{
          format: WF,
          blend: {
            color: pF,
            alpha: vF
          },
          writeMask: tF
        }]
      } : {
        ...FF,
        constants: {
          ...FF.constants,
          [sj]: 1
        },
        targets: [{
          format: WF,
          writeMask: tF
        }]
      }
    }

    function Rj(FF, jF) {
      FF._renderables.push(jF)
    }

    function Dj(FF) {
      return FF._device
    }

    function hj(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = FF._frameGraph) || void 0 === pF ? void 0 : pF._tasks) && void 0 !== jF ? jF : []
    }

    function bj(FF) {
      return FF._currentEncoder
    }

    function Oj(FF) {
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
    const Yj = "greater-equal",
      Xj = 2e5,
      Qj = 1e5,
      mj = new WeakMap;

    function Ij(FF, jF) {
      let pF = mj.get(FF);
      if (!pF) {
        pF = {
          module: FF.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, mj.set(FF, pF)
      }
      const HF = `${jF._colorFormat}|${jF._depthStencilFormat}|${jF._sampleCount}`;
      let oF = pF.pipelines.get(HF);
      if (!oF) {
        var vF;
        const {
          module: WF
        } = pF;
        oF = FF.createRenderPipeline({
          label: `placeholder ${HF}`,
          layout: FF.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: WF,
            entryPoint: "v"
          },
          fragment: {
            module: WF,
            entryPoint: "f",
            targets: [{
              format: null !== (vF = jF._colorFormat) && void 0 !== vF ? vF : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: jF._depthStencilFormat ? {
            format: jF._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: jF._sampleCount
          }
        }), pF.pipelines.set(HF, oF)
      }
      return oF
    }

    function Mj(FF, jF, pF) {
      const HF = jF.eye,
        oF = jF.viewMatrix;
      FF[0] = HF[0] + oF[2] * pF, FF[1] = HF[1] + oF[6] * pF, FF[2] = HF[2] + oF[10] * pF
    }
    var Tj = pF(40270),
      Lj = pF(54996),
      xj = pF(39530),
      fj = pF(38628),
      aj = pF(41166);
    const Vj = Math.PI,
      Ej = Vj / 1.95,
      dj = [5e-4 / 94, 125e-7, 5e-4 / 18],
      nj = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((FF => {
        let [jF, pF] = FF;
        return .434 * Vj * Math.pow(2 * Vj / jF, 2) * pF
      }));

    function Bj(FF, jF, pF) {
      const {
        up: HF,
        mieDirectionalG: oF
      } = FF, vF = 1 - ej(1 - Math.exp(jF[1] / 45e4), 0, 1), WF = FF.rayleigh - (1 - vF), tF = Math.hypot(jF[0], jF[1], jF[2]), KF = tF > 0 ? 1 / tF : 0, zF = pF.sunDir;
      for (let iF = 0; iF < 3; iF++) zF[iF] = jF[iF] * KF;
      const CF = zF[0] * HF[0] + zF[1] * HF[1] + zF[2] * HF[2],
        qF = 1e3 * Math.max(0, 1 - Math.exp(-(Ej - Math.acos(ej(CF, -1, 1))) / 1.5));
      pF.sunE = qF;
      const gF = .2 * FF.turbidity * 1e-17 * FF.mieCoefficient;
      for (let iF = 0; iF < 3; iF++) {
        const FF = dj[iF] * WF,
          jF = nj[iF] * gF,
          HF = qF / (FF + jF);
        pF.inScatterR[iF] = FF * HF, pF.inScatterM[iF] = jF * HF, pF.extinctionBeta[iF] = 8400 * FF + 1250 * jF
      }
      return pF.sunsetMix = ej(Math.pow(1 - CF, 5), 0, 1), pF.sunDiscE = 19e3 * qF, pF.mieScale = (1 - oF * oF) / (4 * Vj), pF.mieBase = 1 + oF * oF, pF.mieSlope = 2 * oF, pF
    }
    const Aj = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Uj = 1 / function(FF) {
      const {
        A: jF,
        B: pF,
        C: HF,
        D: oF,
        E: vF,
        F: WF
      } = Aj;
      return (FF * (jF * FF + HF * pF) + oF * vF) / (FF * (jF * FF + pF) + oF * WF) - vF / WF
    }(1e3);

    function ej(FF, jF, pF) {
      return Math.min(Math.max(FF, jF), pF)
    }
    const Gj = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      Sj = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${Gj};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      wj = Sj.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function cj(FF, jF) {
      return jF ? `${jF}${FF[0].toUpperCase()}${FF.slice(1)}` : FF
    }

    function uj(FF) {
      return Sj.replace(new RegExp(`\\b(${wj.join("|")})\\b`, "g"), (jF => cj(jF, FF)))
    }

    function rj(FF, jF, pF) {
      return {
        position: jF,
        exposure: `${FF}.exposure`,
        turbidity: `${FF}.turbidity`,
        rayleigh: `${FF}.rayleigh`,
        zenithOffset: `${FF}.zenithOffset`,
        tint: pF
      }
    }
    const kj = [128, 64],
      Pj = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function Nj(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !HF;
      const vF = FF => cj(FF, HF),
        {
          position: WF,
          exposure: tF,
          turbidity: KF,
          rayleigh: zF,
          zenithOffset: CF,
          tint: qF
        } = jF,
        gF = `let radiance = ${vF("earthSkyRadiance")}(${vF("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${CF}), ${FF}.sun, ${FF}.up, ${KF}, ${zF}, ${FF}.mieStrength, ${FF}.mieFocus));`;
      if (!oF) return `\tlet toSky = ${WF} - ${FF}.viewFrom;\n\t${gF}\n\t${pF} = ${vF("earthSkyColour")}(radiance, ${tF}) * ${qF};\n`;
      const [iF, lF] = kj, {
        texture: sF,
        sampler: ZF
      } = !0 === oF ? Pj : oF;
      return `\tlet toSky = ${WF} - ${FF}.viewFrom;\n\tlet cosTheta = dot(toSky, ${FF}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${CF};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${FF}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${sF}, ${ZF}, (uv * vec2f(${iF-1}.0, ${lF-1}.0) + 0.5) / vec2f(${iF}.0, ${lF}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${vF("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${gF}\n\t\tlutColour = ${vF("earthSkyColour")}(radiance, ${tF});\n\t}\n\t${pF} = lutColour * ${qF};\n`
    }

    function Fp(FF, jF) {
      return `fn ${FF}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${jF}.y;\n\tlet fogEnd = ${jF}.z;\n\tlet fogDensity = ${jF}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${jF}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${jF}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${jF}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var jp = pF(7985);
    const pp = new Map([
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

    function Hp(FF, jF) {
      const pF = new Map;
      let HF = 0;
      const oF = [],
        vF = [],
        WF = [];
      for (const zF of jF) {
        var tF, KF;
        const jF = null !== (tF = zF.type.trim().split(/\s+/).pop()) && void 0 !== tF ? tF : zF.type,
          CF = pp.get(jF);
        if (!CF) throw new Error(`Lite: no uniform layout for ${zF.name}: ${zF.type}`);
        const qF = null !== (KF = zF.arraySize) && void 0 !== KF ? KF : 0,
          gF = qF ? 4 : CF.align;
        HF = Math.ceil(HF / gF) * gF;
        const iF = qF ? 4 * Math.ceil(CF.floats / 4) : CF.floats;
        if (pF.set(zF.name, {
            offset: HF,
            floats: CF.floats,
            arraySize: qF,
            stride: iF
          }), qF && CF.floats <= 2) {
          const jF = `${FF}_${WF.length}_strided`;
          vF.push(`struct ${jF} {\n\t@size(16) el: ${CF.wgsl},\n}`), WF.push(zF.name), oF.push(`\t@align(16) ${zF.name}: array<${jF}, ${qF}>,`)
        } else qF ? oF.push(`\t@align(16) ${zF.name}: array<${CF.wgsl}, ${qF}>,`) : oF.push(`\t${zF.name}: ${CF.wgsl},`);
        HF += qF ? iF * qF : CF.floats
      }
      return {
        slots: pF,
        floats: Math.max(4, 4 * Math.ceil(HF / 4)),
        wgsl: `${vF.join("\n")}\nstruct ${FF} {\n${oF.join("\n")}\n}\n`,
        stridedArrays: WF
      }
    }
    const op = [{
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
      vp = "BloxdSpSkyUniforms",
      Wp = [{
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
      }, ...op],
      tp = Hp(vp, [...Wp, {
        name: "sunDir",
        type: "vec3"
      }]),
      Kp = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      zp = 0,
      Cp = 1,
      qp = 2,
      gp = "bloxdSpSky",
      ip = "bloxdSpScatter",
      lp = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function sp(FF, jF) {
      const pF = `${fj.i}.lit != 0u`,
        HF = {
          ...jF,
          luminance: `${FF}.exposure`,
          turbidity: `${FF}.turbidity`,
          rayleigh: `${FF}.rayleigh`,
          yCameraOffset: `${FF}.zenithOffset.y`,
          fogColour: `${FF}.fogColour`,
          sunOpacity: `${FF}.sunOpacity`,
          moonOpacity: `${FF}.moonOpacity`,
          starOpacity: `${FF}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${FF}.skyLightColour, ${pF})`,
          ambientLightColour: `select(vec3f(1.0), ${FF}.ambientLightColour, ${pF})`
        };
      return `BloxdSkyIn(${lp.map((FF=>HF[FF])).join(", ")})`
    }

    function Zp(FF, jF, pF) {
      const HF = function(FF, jF) {
          return {
            position: `${FF}.position`,
            exposure: `${FF}.luminance`,
            turbidity: `${FF}.turbidity`,
            rayleigh: `${FF}.rayleigh`,
            zenithOffset: `vec3f(${jF}.zenithOffset.x, ${FF}.yCameraOffset, ${jF}.zenithOffset.z)`,
            tint: `${FF}.tint`
          }
        }("bloxdSpIn", FF),
        oF = rj(FF, HF.position, HF.tint),
        vF = Object.keys(HF).filter((FF => HF[FF] !== oF[FF])).map((FF => `all(vec3f(${HF[FF]}) == vec3f(${oF[FF]}))`)),
        WF = Nj(FF, oF, "let bloxdSpPlain", !0 === pF ? "" : jF, pF);
      return `fn ${jp.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${vF.join(" && ")}) {\n${WF.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Nj(FF,HF,"let bloxdSpColour",jF)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const yp = "bloxdSpSkyPixel";

    function Jp(FF, jF) {
      return FF ? `\n\t${yp} = ${jF};\n` : ""
    }
    const Rp = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${gp}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${gp}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${gp}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${gp}.cubeLevel;\n`;

    function Dp(FF, jF) {
      if (!FF) return "";
      const pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!jF) return `fn ${jp.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${jp.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${pF}`;
      const HF = fj.e,
        oF = fj.t,
        vF = gp;
      return `${tp.wgsl}@group(${HF}) @binding(${oF.lookup}) var ${Kp.texture}: texture_2d<f32>;\n@group(${HF}) @binding(${oF.lookupSampler}) var ${Kp.sampler}: sampler;\n@group(${HF}) @binding(${oF.uniform}) var<uniform> ${vF}: ${vp};\n@group(${HF}) @binding(${oF.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${HF}) @binding(${oF.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${yp}: vec2f;\n${uj(ip)}${Fp("bloxdSpSkyFog",`${vF}.fogInfos`)}\n${Zp(gp,ip,Kp)}${pF}fn ${jp.e}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${vF}.kind == ${Cp}.0) {\n${function(FF){return`\t\tlet bloxdSpFrom = ${gp}.viewFrom - ${gp}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${gp}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${gp}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${sp(gp,{position:`${gp}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:yp,tint:`${gp}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${FF}(bloxdSpIn).colour;\n`}(FF)}\t}\n\tif (${vF}.kind == ${qp}.0) {\n${Rp}\t}\n\treturn ${vF}.clear;\n}\n`
    }
    const hp = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function bp(FF, jF) {
      const pF = new Map(jF),
        HF = [],
        oF = [],
        vF = () => 0 === oF.length || oF[oF.length - 1].active;
      let WF = null;
      const tF = () => {
        const FF = [...pF].filter((FF => {
            let [, jF] = FF;
            return !0 !== jF
          })),
          jF = FF.map((FF => {
            let [jF] = FF;
            return jF
          })).join("|");
        WF = FF.length ? new RegExp(`\\b(${jF})\\b`, "g") : null
      };
      tF();
      for (const KF of FF.split("\n")) {
        const FF = hp.exec(KF);
        if (!FF) {
          vF() && HF.push(WF ? Op(KF, WF, pF) : KF);
          continue
        }
        const jF = FF[1],
          zF = FF[2].trim();
        if ("ifdef" === jF || "ifndef" === jF || "if" === jF) {
          const FF = vF(),
            HF = "if" === jF ? Yp(zF, pF) : pF.has(zF) === ("ifdef" === jF);
          oF.push({
            active: FF && HF,
            parentActive: FF,
            taken: HF
          })
        } else if ("elif" === jF || "else" === jF) {
          const FF = oF[oF.length - 1];
          if (!FF) throw new Error(`#${jF} without #if`);
          const HF = !FF.taken && ("else" === jF || Yp(zF, pF));
          FF.active = FF.parentActive && HF, FF.taken = FF.taken || HF
        } else if ("endif" === jF) {
          if (!oF.pop()) throw new Error("#endif without #if")
        } else if (vF()) {
          const [FF, ...HF] = zF.split(/\s+/);
          "undef" === jF ? pF.delete(FF) : pF.set(FF, !HF.length || HF.join(" ")), tF()
        }
      }
      if (oF.length) throw new Error("Unterminated #if");
      return HF.join("\n")
    }

    function Op(FF, jF, pF) {
      return FF.replace(jF, (FF => {
        const jF = pF.get(FF);
        return "string" === typeof jF ? jF : FF
      }))
    }

    function Yp(FF, jF) {
      var pF;
      const HF = null !== (pF = FF.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== pF ? pF : [];
      let oF = 0;
      const vF = () => HF[oF],
        WF = () => HF[oF++],
        tF = FF => {
          const pF = /^\d/.test(FF) ? FF : jF.get(FF);
          return "string" === typeof pF ? parseInt(pF) : Number.NaN
        },
        KF = () => {
          const FF = WF();
          if ("!" === FF) return !KF();
          if ("(" === FF) {
            const FF = CF();
            return WF(), FF
          }
          if ("defined" === FF) {
            const FF = "(" === vF();
            FF && WF();
            const pF = WF();
            return FF && WF(), jF.has(pF)
          }
          const pF = vF();
          if ("==" === pF || "!=" === pF || ">" === pF || "<" === pF || ">=" === pF || "<=" === pF) {
            WF();
            const jF = tF(FF),
              HF = tF(WF());
            if (Number.isNaN(jF) || Number.isNaN(HF)) return !1;
            switch (pF) {
              case "==":
                return jF === HF;
              case "!=":
                return jF !== HF;
              case ">":
                return jF > HF;
              case "<":
                return jF < HF;
              case ">=":
                return jF >= HF;
              default:
                return jF <= HF
            }
          }
          return jF.has(FF)
        },
        zF = () => {
          let FF = KF();
          for (;
            "&&" === vF();) {
            WF();
            const jF = KF();
            FF = FF && jF
          }
          return FF
        },
        CF = () => {
          let FF = zF();
          for (;
            "||" === vF();) {
            WF();
            const jF = zF();
            FF = FF || jF
          }
          return FF
        },
        qF = CF();
      if (oF !== HF.length) throw new Error(`Cannot evaluate #if ${FF}`);
      return qF
    }
    var Xp = pF(39627),
      Qp = pF(39727),
      mp = pF(39732);
    const Ip = 32,
      Mp = [10, 3, 10],
      Tp = [21, 7, 21],
      Lp = Tp[0] * Tp[1] * Tp[2],
      xp = 0,
      fp = 1,
      ap = 2,
      Vp = 3,
      Ep = 64,
      dp = 512,
      np = 4 * Lp,
      Bp = 1536,
      Ap = np + Lp * Bp,
      Up = 1073741824,
      ep = Ap + 1;

    function Gp(FF, jF) {
      const pF = FF % jF;
      return pF < 0 ? pF + jF : pF
    }

    function Sp(FF, jF, pF) {
      return HF = Gp(FF, Tp[0]), oF = Gp(jF, Tp[1]), vF = Gp(pF, Tp[2]), HF + Tp[0] * (oF + Tp[1] * vF);
      var HF, oF, vF
    }

    function wp(FF, jF, pF) {
      return FF + 8 * (jF + 8 * pF)
    }

    function cp(FF, jF, pF) {
      return FF + 4 * (jF + 4 * pF)
    }
    const rp = 65535,
      kp = 0,
      Pp = 1,
      Np = 2,
      FH = 3;

    function jH(FF) {
      return Math.ceil(FF * FF / 32)
    }
    const pH = 8192,
      HH = 1 << 18,
      oH = 65536,
      vH = 294912,
      WH = 128,
      tH = 4096,
      KH = 16,
      zH = 16385,
      CH = 81921,
      qH = 147457,
      gH = 4194304;
    const iH = [0, 0, 0],
      lH = [0, 0, 0];

    function sH(FF, jF, pF, HF) {
      ! function(FF, jF, pF) {
        const [HF, oF, vF] = [FF[0], FF[1], FF[2]];
        let WF, tF, KF;
        Math.abs(oF) < .99 ? (WF = vF, tF = 0, KF = -HF) : (WF = -oF, tF = HF, KF = 0);
        const zF = Math.hypot(WF, tF, KF);
        jF[0] = WF / zF, jF[1] = tF / zF, jF[2] = KF / zF, pF[0] = oF * jF[2] - vF * jF[1], pF[1] = vF * jF[0] - HF * jF[2], pF[2] = HF * jF[1] - oF * jF[0]
      }(HF, iH, lH);
      const oF = 1 / 32;
      for (const [vF, WF] of [
          [0, iH],
          [4, lH]
        ]) {
        for (let pF = 0; pF < 3; pF++) FF[jF + vF + pF] = WF[pF] * oF;
        FF[jF + vF + 3] = -(WF[0] * pF[0] + WF[1] * pF[1] + WF[2] * pF[2]) * oF
      }
    }
    class ZH {
      constructor() {
        this.words = new Uint32Array(qH), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Dq(FF, jF) {
        this.parts = 0, this.refs = 0, this.view = FF, this.viewAt = jF;
        const pF = FF[jF + 1] * FF[jF + 6] - FF[jF + 2] * FF[jF + 5],
          HF = FF[jF + 2] * FF[jF + 4] - FF[jF] * FF[jF + 6],
          oF = FF[jF] * FF[jF + 5] - FF[jF + 1] * FF[jF + 4],
          vF = Math.hypot(pF, HF, oF) || 1;
        this.light[0] = pF / vF, this.light[1] = HF / vF, this.light[2] = oF / vF
      }
      add(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= tH || ! function(FF, jF, pF) {
            const HF = FF[jF],
              oF = FF[jF + 1],
              vF = FF[jF + 2],
              WF = FF[jF + 3],
              tF = FF[jF + 4],
              KF = FF[jF + 5],
              zF = FF[jF + 6],
              CF = FF[jF + 7],
              qF = FF[jF + 8],
              gF = FF[jF + 9],
              iF = FF[jF + 10],
              lF = FF[jF + 11],
              sF = FF[jF + 12],
              ZF = FF[jF + 13],
              yF = FF[jF + 14],
              JF = FF[jF + 15],
              RF = HF * KF - oF * tF,
              DF = HF * zF - vF * tF,
              hF = HF * CF - WF * tF,
              bF = oF * zF - vF * KF,
              OF = oF * CF - WF * KF,
              YF = vF * CF - WF * zF,
              XF = qF * ZF - gF * sF,
              QF = qF * yF - iF * sF,
              mF = qF * JF - lF * sF,
              IF = gF * yF - iF * ZF,
              MF = gF * JF - lF * ZF,
              TF = iF * JF - lF * yF,
              LF = RF * TF - DF * MF + hF * IF + bF * mF - OF * QF + YF * XF;
            if (!(Math.abs(LF) > 1e-12)) return !1;
            const xF = 1 / LF;
            return pF[0] = (KF * TF - zF * MF + CF * IF) * xF, pF[1] = (vF * MF - oF * TF - WF * IF) * xF, pF[2] = (ZF * YF - yF * OF + JF * bF) * xF, pF[3] = (iF * OF - gF * YF - lF * bF) * xF, pF[4] = (zF * mF - tF * TF - CF * QF) * xF, pF[5] = (HF * TF - vF * mF + WF * QF) * xF, pF[6] = (yF * hF - sF * YF - JF * DF) * xF, pF[7] = (qF * YF - iF * hF + lF * DF) * xF, pF[8] = (tF * MF - KF * mF + CF * XF) * xF, pF[9] = (oF * mF - HF * MF - WF * XF) * xF, pF[10] = (sF * OF - ZF * hF + JF * RF) * xF, pF[11] = (gF * hF - qF * OF - lF * RF) * xF, pF[12] = (KF * QF - tF * IF - zF * XF) * xF, pF[13] = (HF * IF - oF * QF + vF * XF) * xF, pF[14] = (ZF * DF - sF * bF - yF * RF) * xF, pF[15] = (qF * bF - gF * DF + iF * RF) * xF, !0
          }(jF, pF, this.inverse)) return;
        const {
          view: HF,
          viewAt: oF
        } = this, vF = pF;
        let WF = 1 / 0,
          tF = 1 / 0,
          KF = -1 / 0,
          zF = -1 / 0,
          CF = -1 / 0;
        const [qF, gF, iF] = this.light;
        for (let hF = 0; hF < 8; hF++) {
          const pF = 1 & hF ? FF.hi[0] : FF.lo[0],
            lF = 2 & hF ? FF.hi[1] : FF.lo[1],
            sF = 4 & hF ? FF.hi[2] : FF.lo[2],
            ZF = pF * jF[vF] + lF * jF[vF + 4] + sF * jF[vF + 8] + jF[vF + 12],
            yF = pF * jF[vF + 1] + lF * jF[vF + 5] + sF * jF[vF + 9] + jF[vF + 13],
            JF = pF * jF[vF + 2] + lF * jF[vF + 6] + sF * jF[vF + 10] + jF[vF + 14],
            RF = HF[oF] * ZF + HF[oF + 1] * yF + HF[oF + 2] * JF + HF[oF + 3],
            DF = HF[oF + 4] * ZF + HF[oF + 5] * yF + HF[oF + 6] * JF + HF[oF + 7];
          WF = Math.min(WF, RF), tF = Math.min(tF, DF), KF = Math.max(KF, RF), zF = Math.max(zF, DF), CF = Math.max(CF, qF * ZF + gF * yF + iF * JF)
        }
        if (KF < -1 || zF < -1 || WF >= 1 || tF >= 1) return;
        const lF = this.parts++,
          sF = this.rects;
        sF[4 * lF] = yH(WF), sF[4 * lF + 1] = yH(tF), sF[4 * lF + 2] = yH(KF), sF[4 * lF + 3] = yH(zF);
        const ZF = this.inverse,
          {
            cell: yF,
            dims: JF,
            lo: RF
          } = FF,
          DF = CH + lF * KH;
        for (let hF = 0; hF < 3; hF++) this.floats[DF + 4 * hF] = ZF[hF] / yF, this.floats[DF + 4 * hF + 1] = ZF[4 + hF] / yF, this.floats[DF + 4 * hF + 2] = ZF[8 + hF] / yF, this.floats[DF + 4 * hF + 3] = (ZF[12 + hF] - RF[hF]) / yF;
        this.words[DF + 12] = FF.at, this.floats[DF + 13] = CF + .001 * (1 + Math.abs(CF)), this.words[DF + 14] = JF[0] | JF[1] << 8 | JF[2] << 16
      }
      finish() {
        const FF = WH,
          {
            counts: jF,
            rects: pF,
            words: HF
          } = this;
        jF.fill(0);
        let oF = 0,
          vF = 0;
        for (; vF < this.parts; vF++) {
          const HF = 4 * vF,
            WF = (pF[HF + 2] - pF[HF] + 1) * (pF[HF + 3] - pF[HF + 1] + 1);
          if (oF + WF > 65536) break;
          oF += WF;
          for (let oF = pF[HF + 1]; oF <= pF[HF + 3]; oF++)
            for (let vF = pF[HF]; vF <= pF[HF + 2]; vF++) jF[oF * FF + vF]++
        }
        let WF = 0;
        for (let KF = 0; KF < 16384; KF++) HF[KF] = WF, WF += jF[KF], jF[KF] = HF[KF];
        HF[16384] = WF;
        for (let KF = 0; KF < vF; KF++) {
          const oF = 4 * KF;
          for (let vF = pF[oF + 1]; vF <= pF[oF + 3]; vF++)
            for (let WF = pF[oF]; WF <= pF[oF + 2]; WF++) HF[zH + jF[vF * FF + WF]++] = KF
        }
        const tF = this.floats;
        for (let KF = 0; KF < 16384; KF++) {
          const FF = zH + HF[KF],
            jF = FF + Math.min(HF[KF + 1] - HF[KF], 64);
          for (let pF = FF + 1; pF < jF; pF++) {
            const jF = HF[pF],
              oF = tF[81934 + jF * KH];
            let vF = pF - 1;
            for (; vF >= FF && tF[81934 + HF[vF] * KH] < oF; vF--) HF[vF + 1] = HF[vF];
            HF[vF + 1] = jF
          }
        }
        this.refs = oF
      }
    }

    function yH(FF) {
      return Math.min(127, Math.max(0, Math.floor((.5 * FF + .5) * WH)))
    }

    function JH(FF, jF, pF, HF, oF) {
      for (let vF = 0; vF < 4; vF++)
        for (let WF = 0; WF < 4; WF++) oF[4 * vF + WF] = FF[jF + 4 * vF] * pF[HF + WF] + FF[jF + 4 * vF + 1] * pF[HF + 4 + WF] + FF[jF + 4 * vF + 2] * pF[HF + 8 + WF] + FF[jF + 4 * vF + 3] * pF[HF + 12 + WF]
    }

    function RH(FF, jF, pF, HF, oF) {
      const vF = FF[0] - jF,
        WF = FF[1] - pF,
        tF = FF[2] - HF,
        KF = FF[3] - jF,
        zF = FF[4] - pF,
        CF = FF[5] - HF,
        qF = FF[6] - jF,
        gF = FF[7] - pF,
        iF = FF[8] - HF;
      if (Math.min(vF, KF, qF) > oF || Math.max(vF, KF, qF) < -oF) return !1;
      if (Math.min(WF, zF, gF) > oF || Math.max(WF, zF, gF) < -oF) return !1;
      if (Math.min(tF, CF, iF) > oF || Math.max(tF, CF, iF) < -oF) return !1;
      const lF = KF - vF,
        sF = zF - WF,
        ZF = CF - tF,
        yF = qF - KF,
        JF = gF - zF,
        RF = iF - CF,
        DF = sF * RF - ZF * JF,
        hF = ZF * yF - lF * RF,
        bF = lF * JF - sF * yF;
      if (Math.abs(DF * vF + hF * WF + bF * tF) > oF * (Math.abs(DF) + Math.abs(hF) + Math.abs(bF))) return !1;
      const OF = [lF, sF, ZF, yF, JF, RF, vF - qF, WF - gF, tF - iF];
      for (let YF = 0; YF < 3; YF++) {
        const FF = OF[3 * YF],
          jF = OF[3 * YF + 1],
          pF = OF[3 * YF + 2];
        for (let HF = 0; HF < 3; HF++) {
          const lF = 0 === HF ? 0 : 1 === HF ? pF : -jF,
            sF = 0 === HF ? -pF : 1 === HF ? 0 : FF,
            ZF = 0 === HF ? jF : 1 === HF ? -FF : 0,
            yF = lF * vF + sF * WF + ZF * tF,
            JF = lF * KF + sF * zF + ZF * CF,
            RF = lF * qF + sF * gF + ZF * iF,
            DF = oF * (Math.abs(lF) + Math.abs(sF) + Math.abs(ZF));
          if (Math.min(yF, JF, RF) > DF || Math.max(yF, JF, RF) < -DF) return !1
        }
      }
      return !0
    }
    const DH = new Float32Array(1);
    new Uint32Array(DH.buffer);
    var hH = pF(41178);

    function bH(FF) {
      const [jF, pF, HF] = hH.t;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${FF.group}) @binding(${FF.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${jF-1}, ${pF-1}, ${HF-1});\n}\n`
    }

    function OH(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [oF, vF, WF] = Tp, [tF, KF, zF] = Mp, CF = Math.log2(Ip), qF = HF ? "var<private> bloxdSpCrossed: bool;\n" : "", gF = HF ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${FF.group}) @binding(${FF.Fi}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${FF.group}) @binding(${FF.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${pF?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${qF}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Pp}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Np}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${pF?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${FH}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${oF}, ${vF}, ${WF});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${oF} * (s.y + ${vF} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${tF}, ${KF}, ${zF}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${CF}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Vp}u) {\n\t\treturn named && state == ${ap}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${np}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Ap}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${jF?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${jF?`\t\tif (exits && step > 0 && step % ${QH} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${CF}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${xp}u || kind == ${fp}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${ap}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${np}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${gF}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const YH = {
      group: 0,
      uniform: 0,
      Fi: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function XH() {
      const FF = YH;
      return `${bH(FF)}${OH(FF,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${hH.b}>,\n}\n@group(${FF.group}) @binding(${FF.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${FF.group}) @binding(${FF.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${hH.l})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${hH.b}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${hH.d}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const QH = 2;
    const mH = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function IH(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const HF = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${jF.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        oF = "trace" === pF || "lit" === pF,
        vF = "maskEdge" === pF ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        WF = oF ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${jF.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${jF.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===pF?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${vF};\n`,
        tF = FF.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${oF?function(){const[FF,jF,pF]=hH.t;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${FF}.0, ${jF}.0, ${pF}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${WF}}\n` : "",
        KF = FF.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${jF.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${jF.renderOffset});\n}\n${function(FF){const[jF,pF,HF]=hH.t;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${jF}.0, ${pF}.0, ${HF}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${FF.eyePosition} - vec3f(bloxdSpLo - ${FF.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${FF.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(jF)}` : "";
      return `${HF}${tF}${KF}`
    }
    const MH = "bloxdSpOwnTexture";

    function TH(FF) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${FF.texture}) - 1u)))`
    }
    const LH = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((FF => {
        const jF = (FF, jF) => 0 === FF ? `-bloxdSpStep.${jF}` : 1 === FF ? "0.0" : `bloxdSpStep.${jF}`;
        return `vec2f(${jF(FF%3,"x")}, ${jF(Math.floor(FF/3),"y")})`
      })),
      xH = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const fH = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Tj.i.map((FF=>{let[jF,pF]=FF;return`\tbloxdSpOut.${jF} = (bloxdSpWord & ${pF}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function aH(FF) {
      return `bloxdSpFlags(${FF})`
    }
    const VH = `${fj.i}.eyePosition`;

    function EH(FF, jF, pF, HF, oF) {
      const vF = FF.indexOf(jF);
      if (vF < 0 || FF.indexOf(jF, vF + 1) >= 0) throw new Error(`Lite's ${oF} program changed at the shader pack ${HF} hook: ${vF<0?"no":"more than one"} anchor (lite/${oF}ShaderPack.ts)`);
      return FF.slice(0, vF) + pF + FF.slice(vF + jF.length)
    }

    function dH(FF) {
      return FF.sunShadow || FF.airShadow
    }

    function nH(FF, jF) {
      return jF && dH(FF)
    }
    const BH = {
      group: fj.e,
      ...fj.v
    };

    function AH(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!dH(FF)) return "";
      if (jF) {
        const jF = BH,
          oF = "trace" === pF || "lit" === pF;
        let vF = "";
        FF.sunShadow && (vF = oF ? `${OH(jF,!0,"lit"===pF)}${HF=jF,`@group(${HF.group}) @binding(${HF.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${HF.group}) @binding(${HF.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(FF, jF, pF) {
          const HF = `@group(${FF}) @binding(${jF}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return pF ? `${HF}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${mH}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((FF=>`\t{\n\t\tlet o = vec2i(${FF});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : HF
        }(jF.group, fj.x, "maskEdge" === pF));
        const WF = {
          shadowDirection: `${fj.i}.shadowDirection`,
          renderOffset: `${fj.i}.renderOffset`,
          eyePosition: `${fj.i}.eyePosition`
        };
        return `${bH(jF)}${vF}${function(FF){const[jF,pF,HF]=hH.t;return`@group(${FF.group}) @binding(${FF.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${FF.group}) @binding(${FF.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${jF}.0, ${pF}.0, ${HF}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(jF)}${IH(FF,WF,pF)}`
      }
      var HF;
      return `${FF.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${FF.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function UH(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!jF) return "";
      const vF = (WF = "fragmentInputs.vPositionW", tF = FF.sunShadow ? {
        normal: pF,
        flags: HF
      } : null, `\n\tbloxdSpShadowPosition = ${WF};\n${tF?`\tbloxdSpShadowNormal = normalize(${tF.normal});\n\tbloxdSpShadowEmissive = (${tF.flags} & ${Tj.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${tF.flags} & ${Tj.j}u) != 0u;\n`:""}`);
      var WF, tF;
      return FF.sunShadow && ("mask" === oF || "maskEdge" === oF) ? `${vF}${KF="fragmentInputs.position",zF="maskEdge"===oF,`\n\tbloxdSpShadowPixel = vec2i(${KF}.xy);\n${zF?`\tbloxdSpShadowZ = ${KF}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${KF}.z), dpdy(${KF}.z));\n`:""}`}` : vF;
      var KF, zF
    }
    const eH = "bloxdSpTextureRotation",
      GH = "bloxdSpTextureLayers",
      SH = "bloxdSpOwnLayer",
      wH = `@group(${fj.e}) @binding(${fj.A}) var<storage, read> ${GH}: array<u32>;\n`;

    function cH(FF) {
      const jF = "vertexOutputs.vPackTexture";
      return `\t${jF} = ${GH}[min(u32(${FF}), arrayLength(&${GH}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${jF} |= select(0u, 0x80000000u, (${jF} & 0xffffu) == u32(${FF}) + 1u);\n`:""}`
    }

    function uH(FF) {
      return void 0 !== FF.uv
    }

    function rH(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const pF = function(FF) {
        if (!FF) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (uH(FF)) return function(FF) {
          const {
            texture: jF,
            cells: pF,
            layers: HF
          } = FF, oF = `textureDimensions(${jF}, bloxdSpLevel)`, vF = pF ? `max(vec2u(vec2f(${oF}) / ${pF}), vec2u(1u))` : oF, WF = pF ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${vF};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${pF}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${pF}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${jF}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${oF} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${vF};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${jF}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let tF;
          if (pF)
            if (1 === HF.length) tF = `\treturn bloxdSpOwnTexel(${HF[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const FF = HF.length - 1;
              tF = `\tvar bloxdSpColour = bloxdSpOwnTexel(${HF[FF]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let jF = FF - 1; jF >= 0; jF--) tF += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${HF[jF]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              tF += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else tF = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${FF.id?`var<private> ${MH}: u32;\n`:""}${WF}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${TH(FF)};\n\treturn ${vF};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${FF.id?MH:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${TH(FF)};\n${tF}}\n`
        }(FF);
        const jF = FF,
          pF = FF => {
            const pF = FF > 0 ? `bloxdSpLayer - ${jF.layers*FF}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${FF}, ${jF.sampler}, bloxdSpTurned, ${pF}, round(bloxdSpMipLevel));`
          };
        let HF = "";
        for (let vF = 0; vF < jF.count - 1; vF++) HF += `\tif (bloxdSpLayer < ${jF.layers*(vF+1)}u) {\n\t\t${pF(vF)}\n\t}\n`;
        const oF = jF.ownLayer ? `var<private> ${MH}: u32;\nvar<private> ${SH}: f32;\n` : "";
        return `var<private> ${eH}: u32;\n${oF}${wH}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${eH} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${eH} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${eH} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${kH(jF)}${HF}\t${pF(jF.count-1)}\n}\n`
      }(FF);
      return jF.includes("bloxdTexelNeighbourhood") ? `${pF}${FF&&!uH(FF)?function(FF,jF,pF){const HF=LH.map(((FF,jF)=>`\tlet bloxdSpTurned${jF} = bloxdSpTurn(bloxdSpUv + ${FF});\n`)),oF=(jF,pF)=>{const HF=jF>0?`bloxdSpLayer - ${FF.layers*jF}u`:"bloxdSpLayer",oF=LH.map(((oF,vF)=>`${pF}\ttextureSampleLevel(textureAtlas${jF}, ${FF.sampler}, bloxdSpTurned${vF}, ${HF}, bloxdSpLevel),\n`));return`${pF}return array<vec4f, 9>(\n${oF.join("")}${pF});\n`};let vF="";for(let WF=0;WF<FF.count-1;WF++)vF+=`\
      tif(bloxdSpLayer < $ {
          FF.layers * (WF + 1)
        }
        u) {
        \
        n$ {
          oF(WF, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          pF
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        xH
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        HF.join("")
      }
      $ {
        jF
      }
      $ {
        vF
      }
      $ {
        oF(FF.count - 1, "\t")
      }
    }\
    n`}(FF,kH(FF),eH):function(){const FF=LH.map((FF=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      FF
    }, bloxdSpMipLevel), \n`));return`
    $ {
      xH
    }\
    treturn array < vec4f, 9 > (\n$ {
        FF.join("")
      }\
      t);\
    n
  }\
  n`}()}`: pF
}

function kH(FF) {
  if (!FF.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const jF = FF.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return FF.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${SH}));\n\tif (bloxdSpTextureId != ${MH}) {${jF.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${jF}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function PH(FF, jF, pF) {
  return !!FF.surface && "bloxdDefaultSurface" !== FF.surface && function(FF, jF) {
    return "liquid" === jF || !FF
  }(jF, pF)
}

function NH(FF, jF) {
  return FF.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${jF.vertexLocalPosition}, ${aH(jF.vertexFlags)});\n\t\tlet bloxdSpVertex = ${FF.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Fo(FF, jF, pF, HF, oF) {
  if (!FF.surface) return "";
  const vF = (FF, jF) => `\n\tlet bloxdSpTexelUV = ${FF};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${jF}) - 1u));`;
  let WF = "",
    tF = "0u, 0u, vec2f(0.0), 0.0";
  const KF = HF && uH(HF) ? HF : null,
    zF = HF && !uH(HF) ? HF : null;
  if (KF) {
    WF = `${KF.id?`\n\tlet bloxdSpTexture = ${KF.id};\n\t${MH} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${KF.uv};${vF(function(FF,jF){var pF;return`${null!==(pF=FF.levelUv)&&void 0!==pF?pF:FF.cells?`${jF} / ${FF.cells}`:jF} * vec2f(textureDimensions(${FF.texture}))`}(KF,"bloxdSpUv"),KF.texture)}`, tF = (KF.id ? `${MH}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (zF) {
    WF = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${zF.ownLayer?`\n\t${eH} = (bloxdSpTexture >> 16u) & 3u;\n\t${MH} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${SH} = ${zF.ownLayer};`:`\n\t${eH} = bloxdSpTexture >> 16u;`}${vF(`fragmentInputs.vMainUV1 * ${(0,Xp.vb)(zF.width)}`,"textureAtlas0")}`, tF = `bloxdSpTexture & 0xffffu, ${eH}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const CF = oF.overlayColour,
    qF = CF ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    gF = "bloxdDefaultSurface" !== FF.surface || CF ? `\n\tbaseColor = vec4f(${qF}, baseColor.a);` : "",
    iF = PH(FF, jF, pF) ? `\n\t${oF.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${WF}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${oF.alpha}, ${oF.enchantTier}, ${oF.enchantColour}, ${oF.enchantSpeed}, ${null!==CF&&void 0!==CF?CF:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${oF.normal}, ${oF.localPosition}, ${aH(oF.flags)}, ${tF});\n\tlet bloxdSpSurface = ${FF.surface}(bloxdSpSurfaceIn);${gF}${iF}\n`
}
const jo = "bloxdSpLightIn";

function po(FF, jF, pF, HF) {
  if (!FF.light) return "";
  const {
    lambert: oF,
    diffuse: vF,
    emissive: WF,
    ambient: tF,
    fogColour: KF,
    fogAlpha: zF,
    normal: CF,
    glow: qF
  } = HF, gF = [`${Xp.n}.rgb`, `${Xp.n}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Xp.j], iF = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function lF(FF, jF) {
    return null === qF ? FF : `mix(${FF}, ${jF}, ${qF})`
  }
  const sF = (jF ? gF.map(((FF, jF) => lF(FF, iF[jF]))) : iF).join(", "),
    ZF = pF ? lF(oF, "0.0") : "0.0";
  return `\tvar ${jo} = BloxdLightIn(vec3f(0.0), ${ZF}, ${vF}, ${lF(WF,"vec3f(1.0)")}, ${tF}, ${sF}, ${KF}, ${zF}, fragmentInputs.vPositionW, ${CF}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${jo}.litColour = bloxdLitColour(bloxdSpSurface, ${jo});\n`
}

function Ho(FF) {
  return FF.light ? `\n\t{\n\t\tlet bloxdSpLight = ${FF.light}(bloxdSpSurface, ${jo});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const oo = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  vo = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  Wo = "\treturn color;\n}",
  to = {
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
const Ko = Object.freeze({});

function zo(FF) {
  var jF;
  return !(null === (jF = (0, aj.f)(FF)) || void 0 === jF || !jF.sceneDepth)
}

function Co(FF) {
  const jF = (0, aj.f)(FF);
  return !!jF && PH(jF.hooks, jF.strict, jF.program)
}

function qo(FF) {
  return FF.animated && go(FF).texel
}

function go(FF) {
  return (0, aj.c)(FF.packVariant, FF.liquid ? "liquid" : "terrain")
}

function io(FF, jF, pF, HF) {
  return EH(FF, jF, pF, HF, "terrain")
}

function so(FF, jF, pF) {
  let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const vF = go(FF),
    {
      hooks: WF
    } = vF,
    tF = nH(vF, HF),
    KF = "edge" === oF ? "maskEdge" : "plain" === oF ? "mask" : "trace",
    zF = NH(WF, to);
  zF && (jF = io(jF, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${zF}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const CF = "atlas" === FF.texture ? {
      count: FF.atlasCount,
      layers: FF.atlasLayers,
      width: FF.dFF,
      sampler: "atlasSampler",
      frame: FF.animated ? pF : null,
      ownLayer: qo(FF) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    qF = `${Jp(vF.sky,"fragmentInputs.position.xy")}${vF.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${UH(vF,tF,to.normal,to.flags,KF)}${Fo(WF,vF.strict,vF.program,CF,to)}`;
  qF && (jF = io(jF, oo, `${oo.slice(0,-1)}${qF}`, "surface"));
  const gF = Ho(WF);
  gF && (jF = io(jF, vo, `${po(WF,FF.lighting,FF.dirLightCount>0,to)}${vo}`, "light input"), jF = io(jF, Wo, `${gF.slice(1)}${Wo}`, "light"));
  const iF = `${vF.sceneDepth?`@group(${fj.e}) @binding(${fj.q}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${VH};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${AH(vF,tF,KF)}${Dp(vF.sky,!0,vF.stars)}${rH(CF,vF.code)}`;
  return `${(0,fj.D)()}${iF}${fH}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${vF.code}${jF}`
}
const Zo = bF.c.WGSL;

function yo(FF) {
  return void 0 !== FF.packVariant
}
const Jo = {
    dKF: 0,
    nKF: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  Ro = Jo.aoLevels + 4,
  Do = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  ho = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  bo = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  Oo = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Yo = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Xo = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  Qo = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  mo = 0,
  Io = 3,
  Mo = 4,
  To = 5,
  Lo = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${Qp.c}, ${Qp.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${Qp.c}, ${Qp.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  xo = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((FF=>mp.b>>FF&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const fo = {
  Mq: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: FF => `animDataPerTex[${FF}]`
};

function ao(FF, jF) {
  let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fo;
  return `\n\tlet atlasIdxIn = ${FF};\n\tlet animTick = ${pF.Mq};\n\tlet animTickStride = ${pF.stride};\n\tlet numAnimTextures = ${pF.count};\n\t${(0,OF.f)(bF.c.WGSL,pF.perTexture)}\n\t${jF}animLayer;\n`
}

function Vo(FF) {
  const jF = (jF, pF) => {
    const HF = jF > 0 ? `fragmentInputs.texAtlasIndex - ${FF.atlasLayers.toFixed(1)} * ${jF.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${pF?"textureSampleLevel":"textureSample"}(textureAtlas${jF}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${HF}))${pF?", atlasLod":""})`
  };
  if (1 === FF.atlasCount) return `baseColor = ${jF(0,!1)};`;
  let pF = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Xp.vb)(FF.dFF)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let HF = 0; HF < FF.atlasCount; HF++) {
    const oF = FF.atlasLayers * (HF + 1) - .5;
    pF += `${HF>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Xp.vb)(oF)}) {\n\t\tbaseColor = ${jF(HF,!0)};\n\t}`
  }
  return pF
}

function Eo(FF) {
  return `terrain-${FF.texture}${"atlas"===FF.texture?FF.atlasCount:""}${FF.animated?"-anim":""}${FF.alphaTest?"-test":""}${FF.lighting?"-lit":""}-dir${FF.dirLightCount}${FF.packed?"-packed":""}${yo(FF)?`-sp${FF.packVariant}`:""}${FF.liquid?"-liquid":""}${FF.resting?"-rest":""}`
}

function no(FF) {
  let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const HF = function(FF) {
    let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const pF = "none" !== FF.texture,
      HF = "atlas" === FF.texture,
      oF = FF.dirLightCount > 0,
      vF = yo(FF);
    if (FF.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${FF.dirLightCount}`);
    let WF = 1,
      tF = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (HF) {
      FF.animated && (tF += `@group(2) @binding(${WF++}) var<storage, read> animDataPerTex: array<f32>;\n`), tF += `@group(2) @binding(${WF++}) var atlasSampler: sampler;\n`;
      for (let jF = 0; jF < FF.atlasCount; jF++) tF += `@group(2) @binding(${WF++}) var textureAtlas${jF}: texture_2d_array<f32>;\n`
    } else "single" === FF.texture && (tF += `@group(2) @binding(${WF++}) var diffuseSamplerSampler: sampler;\n`, tF += `@group(2) @binding(${WF++}) var diffuseSampler: texture_2d<f32>;\n`);
    const KF = function(FF) {
        const jF = Qo,
          pF = "none" !== FF.texture,
          HF = "atlas" === FF.texture,
          oF = yo(FF),
          vF = FF.dirLightCount > 0;
        return FF.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${pF?"uv: vec2f,":""}\n\t${HF?"texAtlasIndices: f32,":""}\n\t${FF.lighting?"aPackedLightLevels: f32,":""}\n\t${oF?"blockFlagWords: vec2u,":""}\n}\n${Lo}\n${xo}\n${"single"===FF.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${pF?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===FF.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${HF?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${FF.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${oF?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${vF?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${jF.position}) position: vec3f,\n\t@location(${jF.normal}) normal: vec4f,\n\t@location(${jF.color}) color: vec4f,\n\t${pF?`@location(${jF.uv}) uv: vec2f,`:""}\n\t${FF.lighting?`@location(${jF.packedLight}) aPackedLightLevels: f32,`:""}\n\t${oF?`@location(${jF.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: vF ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(FF),
      zF = `\n${Oo}\n${ho}\n${bo}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${tF}\n${Zj}\n${KF.declarations}\nstruct Varyings {\n\t${"none"===jF?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${FF.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${oF?"@location(5) vTerrainLambert: f32,":""}\n\t${pF?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${HF?"@location(7) texAtlasIndex: f32,":""}\n\t${FF.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${vF?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${vF&&HF?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${FF.resting?"":(0,Xp.t)(Zo)}\n${Xo}\n\n@vertex\nfn mainVertex(${KF.parameter}) -> Varyings {\n\t${KF.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${vF?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${Tj.e.placed}u;`:""}\n\t${vF&&HF?function(FF){return cH("vertexInputs.texAtlasIndices",qo(FF)).trim()}(FF):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${FF.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${pF?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${HF?function(FF){return FF?ao("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(FF.animated):""}\n\t${"single"===FF.texture&&FF.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Xp.eb)(Zo)}\n\t${(0,Xp.K)(Zo,FF.dirLightCount)}\n\t${oF?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${FF.resting?"":Yo}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${HF?Vo(FF):""}\n\t${"single"===FF.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${pF?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${FF.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${oF?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${sj}));\n\t${yo(FF)?(0,Xp.ob)(bF.c.WGSL):(0,Xp.U)(Zo)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      CF = new Set;
    FF.lighting && CF.add("BLOXD_LIGHTING");
    oF && CF.add("BLOXD_TERRAIN_DIRECTIONAL");
    return bp(zF, new Map([...CF].map((FF => [FF, !0]))))
  }(FF, pF);
  if (!yo(FF)) return HF;
  const oF = so(FF, HF, ao, jF, pF);
  return "none" === pF ? oF : `${oF}${function(FF){const jF="none"!==FF.texture&&FF.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${FF.resting?"":Yo}\n\t${FF.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${jF&&"atlas"===FF.texture?Vo(FF):""}\n\t${jF&&"single"===FF.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${jF?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${Tj.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(FF)}`
}
const Bo = [{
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
  Ao = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Uo = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function eo(FF, jF) {
  return `#if defined(${FF}) && ${FF}DIRECTUV == 0\nvarying v${jF}UV: vec2f;\n#endif`
}

function Go(FF, jF, pF) {
  return `#if defined(${FF}) && ${FF}DIRECTUV == 0\nif (uniforms.v${jF}Infos.x==0.)\n{vertexOutputs.v${jF}UV= (uniforms.${pF}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${jF}UV= (uniforms.${pF}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function So(FF, jF, pF) {
  return `#ifdef ${FF}\n#if ${FF}DIRECTUV == 1\n#define v${jF}UV vMainUV1\n#elif ${FF}DIRECTUV == 2\n#define v${jF}UV vMainUV2\n#else\nvarying v${jF}UV: vec2f;\n#endif\nvar ${pF}SamplerSampler: sampler;\nvar ${pF}Sampler: texture_2d<f32>;\n#endif`
}
const wo = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  co = 256,
  uo = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  ro = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  ko = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  Po = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  No = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  Fv = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  jv = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  pv = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ro}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${eo("OPACITY","Opacity")}\n${eo("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${jv}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${ko}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Go("OPACITY","Opacity","opacity")}\n${Go("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Po}\n#define CUSTOM_VERTEX_MAIN_END\n${No}\n}\n`;
const Hv = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${So("OPACITY","Opacity","opacity")}\n${So("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${jv}\n${Fv}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((FF,jF)=>function(FF){const jF=`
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
  jF
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  FF
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  jF
}.vLightData, diffuse$ {
  FF
}.rgb, $ {
  jF
}.vLightSpecular.rgb, diffuse$ {
  FF
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(jF))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, ov = /^([gimus]+)!/, vv = new Set;

function Wv(FF) {
  vv.has(FF) || (vv.add(FF), console.warn(`Lite: no place for plugin code at ${FF} in the standard shader: it is left out`))
}

function tv(FF, jF) {
  let pF = FF;
  const HF = new Map;
  for (const [vF, WF] of jF) {
    var oF;
    HF.set(vF, `${null!==(oF=HF.get(vF))&&void 0!==oF?oF:""}${WF}\n`)
  }
  for (const [vF, WF] of HF) {
    if (!vF.startsWith("!")) {
      const FF = `#define ${vF}`;
      if (!pF.includes(FF)) {
        Wv(vF);
        continue
      }
      pF = pF.replace(FF, (() => `\n${WF}\n${FF}`));
      continue
    }
    let FF = vF.substring(1),
      jF = "g";
    if (FF.startsWith("!")) jF = "", FF = FF.substring(1);
    else {
      const pF = ov.exec(FF);
      pF && (jF = pF[1], FF = FF.substring(jF.length + 1))
    }
    const HF = new RegExp(FF, jF.includes("g") ? jF : `${jF}g`);
    let oF = HF.exec(pF);
    for (oF || Wv(vF); oF;) {
      const FF = oF,
        jF = WF.replace(/\$(\d+)/g, ((jF, pF) => Number(pF) < FF.length ? FF[Number(pF)] : ""));
      pF = pF.substring(0, FF.index) + jF + pF.substring(FF.index + FF[0].length), HF.lastIndex = FF.index + jF.length, oF = HF.exec(pF)
    }
  }
  return pF
}
const Kv = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  zv = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  Cv = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function qv(FF) {
  const jF = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let pF = FF.replace(Kv, ((FF, pF, HF, oF, vF, WF) => ("attribute" === pF ? jF.attributes.push({
    name: vF,
    type: WF
  }) : void 0 === pF ? jF.varyings.push({
    name: vF,
    type: WF,
    interpolation: iv(WF, HF, oF)
  }) : jF.uniforms.push({
    name: vF,
    type: gv(WF)
  }), "")));
  return pF = pF.replace(zv, ((FF, pF) => (jF.samplers.add(pF), ""))), pF = pF.replace(Cv, ((FF, pF, HF) => (jF.textures.push({
    name: pF,
    type: HF
  }), ""))), jF.body = pF, jF
}

function gv(FF) {
  const jF = FF.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    pF = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(jF);
  if (!pF) throw new Error(`Lite: unsupported uniform type ${FF}`);
  return pF
}

function iv(FF, jF, pF) {
  return void 0 === jF && void 0 === pF ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(FF.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === jF ? "@interpolate(flat) " : `@interpolate(${null!==jF&&void 0!==jF?jF:"perspective"}, ${null!==pF&&void 0!==pF?pF:"center"}) `
}

function lv(FF) {
  return Jv({
    defines: FF.defines,
    vertex: tv(pv, FF.vertexCode),
    fragment: tv(Hv, FF.fragmentCode),
    members: [...Bo, ...FF.defines.has("OPACITY") ? Ao : [], ...FF.defines.has("EMISSIVE") ? Uo : [], ...FF.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function sv(FF) {
  const jF = FF.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (jF === FF) throw new Error("Lite: fragment main has no return");
  return jF
}
const Zv = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ro}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${ko}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Po}\n${No}\n}\n`,
  yv = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${Fv}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function Jv(FF) {
  const jF = FF.defines,
    pF = qv(bp(FF.vertex, jF)),
    HF = qv(bp(FF.fragment, jF)),
    oF = new Map;
  for (const RF of [...pF.varyings, ...HF.varyings]) oF.has(RF.name) || oF.set(RF.name, RF);
  const vF = [...oF.values()].map(((FF, jF) => `\t@location(${jF}) ${FF.interpolation}${FF.name}: ${FF.type},`)),
    WF = [...FF.members];
  for (const RF of [...pF.uniforms, ...HF.uniforms]) WF.some((FF => FF.name === RF.name)) || WF.push(RF);
  const tF = Hp(FF.structName, WF),
    KF = [],
    zF = [];
  let CF = 1;
  const qF = new Set;
  for (const RF of [...pF.textures, ...HF.textures]) {
    if (qF.has(RF.name)) continue;
    qF.add(RF.name);
    const FF = `${RF.name}Sampler`,
      jF = CF++,
      pF = CF++,
      HF = RF.type.startsWith("texture_2d_array") ? "2d-array" : RF.type.startsWith("texture_cube") ? "cube" : "2d";
    KF.push({
      name: RF.name,
      binding: jF,
      samplerBinding: pF,
      dimension: HF
    }), zF.push(`@group(2) @binding(${jF}) var ${RF.name}: ${RF.type};`), zF.push(`@group(2) @binding(${pF}) var ${FF}: sampler;`)
  }
  for (const RF of [...pF.samplers, ...HF.samplers])
    if (!qF.has(RF.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${RF} has no texture`);
  const gF = [Oo, uo, tF.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${FF.structName};`, ...zF].join("\n"),
    iF = pF.attributes,
    lF = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...pF.attributes.map(((FF, jF) => `\t@location(${jF}) ${FF.name}: ${FF.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    sF = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...vF, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    ZF = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...HF.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...vF, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Zj, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${sj}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    yF = FF => {
      for (const jF of tF.stridedArrays) FF = FF.replace(new RegExp(`\\b${jF}\\s*\\[(.*?)\\]`, "g"), `${jF}[$1].el`);
      return FF
    };
  return {
    vertex: `${gF}\n${lF}\n${sF}\n${yF(pF.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${gF}\n${ZF}\n${sv((JF=yF(HF.body),JF.includes("fragmentInputs.position")?JF.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):JF))}`,
    attributes: iF,
    material: tF,
    textures: KF
  };
  var JF
}
const Rv = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  Dv = FF => ({
    name: FF,
    type: "vec3"
  }),
  hv = FF => ({
    name: FF,
    type: "float"
  }),
  bv = [Dv("viewFrom"), hv("exposureScale"), Dv("zenithOffset"), hv("fogOn"), Dv("up"), hv("ditherOn"), Dv("sun"), hv("turbidity"), Dv("tint"), hv("rayleigh"), Dv("sunDir"), hv("mieStrength"), Dv("inScatterR"), hv("mieFocus"), Dv("inScatterM"), hv("sunE"), Dv("extinctionBeta"), hv("sunsetMix"), hv("mieScale"), hv("mieBase"), hv("mieSlope"), hv("sunDiscE"), hv("exposure")],
  Ov = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  Yv = Hp("EarthSkyUniforms", [...bv, hv("stars")]),
  Xv = Hp("EarthSkyUniforms", [...bv, ...op]),
  Qv = "starsCovered",
  mv = "EARTH_SKY_GATE_OPEN",
  Iv = Hp("EarthSkyUniforms", [...bv, hv(Qv), ...op]),
  Mv = "cone",
  Tv = {
    name: Mv,
    type: "vec4",
    arraySize: 2
  },
  Lv = Hp("EarthSkyUniforms", [...bv, hv(Qv), ...op, Tv]),
  xv = Hp("EarthSkyUniforms", [...bv, hv("stars"), Tv]),
  [fv, av, Vv, Ev] = ["input.position.x", "input.position.y", `sky.${Mv}[0]`, `sky.${Mv}[1]`],
  dv = `dot(${Ev}.yzw, vec3f(${fv}, ${av}, 1.0))`,
  nv = `${dv} * abs(${dv}) > ${fv} * (${Vv}.x * ${fv} + ${Vv}.y * ${av} + ${Vv}.w) + ${av} * (${Vv}.z * ${av} + ${Ev}.x) + 1.0`;

function Bv(FF) {
  return `${Oo}\n${uo}\n${FF.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const Av = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Rv.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Uv = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  ev = Object.entries(Aj).map((FF => {
    let [jF, pF] = FF;
    return `const TONE_${jF}: f32 = ${pF};`
  })).join(" "),
  Gv = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  Sv = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  wv = `@group(2) @binding(${Sv.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${Sv.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function cv(FF, jF) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${Gj};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${FF};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${jF};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function uv() {
  const [FF, jF] = kj;
  return `${Yv.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Uv}\n${ev}\n${Gv}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${cv("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${FF-1}.0, ${jF-1}.0))) * ${Uj}, 1.0);\n}\n`
}
const rv = `@group(2) @binding(${Ov.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${Ov.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  kv = `override ${mv}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function Pv(FF, jF) {
  let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Zj}\n${jF?rv:""}${Uv}\n${wv}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${ev}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${Gv}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${cv("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Uj};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${Fp("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${FF}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===jF?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${sj}) { colour.a = ${pF}; }\n\treturn colour;\n}\n`
}

function Nv(FF) {
  return `earthSky-sp${FF}`
}

function FW(FF) {
  let {
    stars: jF = !0,
    cover: pF = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === FF) {
    const FF = Bv(Yv),
      pF = Nj("sky", rj("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      HF = [Sv, Ov];
    return {
      vertex: FF + Av,
      fragment: FF + Pv(pF, jF ? "add" : "read"),
      attributes: [],
      material: Yv,
      textures: HF
    }
  }
  const HF = (0, aj.c)(FF, "sky"),
    oF = pF ? Lv : HF.stars ? Iv : Xv,
    vF = Bv(oF),
    WF = sp("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    tF = `\tlet skyColour = ${HF.hooks.light}(${WF}).colour;\n`,
    {
      scattering: KF,
      defaultLight: zF
    } = {
      scattering: uj(ip),
      defaultLight: Zp("sky", ip, !0)
    },
    CF = HF.stars ? kv : "",
    qF = `${mv} && sky.${Qv} != 0.0`,
    gF = pF ? `(${qF}) || ${nv}` : qF,
    iF = HF.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${gF})` : "1.0";
  return {
    vertex: vF + Av,
    fragment: `${(0,fj.D)()}${KF}${zF}${CF}${HF.code}${vF}${Pv(tF,null,iF)}`,
    attributes: [],
    material: oF,
    textures: [Sv]
  }
}

function jW() {
  let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const jF = FF ? xv : Yv,
    pF = Bv(jF);
  return {
    vertex: pF + Av,
    fragment: pF + `${rv}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${FF?`select(1.0, 0.0, ${nv})`:"1.0"});\n}\n`,
    attributes: [],
    material: jF,
    textures: [Ov]
  }
}
const pW = {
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
class HW {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(FF, jF, pF, HF, oF) {
    pF !== this.pipeline && (FF.setPipeline(pF), this.pipeline = pF), FF.setBindGroup(1, HF, [oF]);
    const vF = jF.material.bindGroup;
    vF !== this.materialGroup && (FF.setBindGroup(2, vF), this.materialGroup = vF);
    const WF = jF.program.packGroup;
    WF && WF !== this.packGroup && (FF.setBindGroup(fj.e, WF), this.packGroup = WF);
    const {
      vertexBuffers: tF,
      vertexOffsets: KF
    } = this;
    for (let zF = 0; zF < jF.vertexBuffers.length; zF++) tF[zF] === jF.vertexBuffers[zF] && KF[zF] === jF.vertexOffsets[zF] || (FF.setVertexBuffer(zF, jF.vertexBuffers[zF], jF.vertexOffsets[zF]), tF[zF] = jF.vertexBuffers[zF], KF[zF] = jF.vertexOffsets[zF]);
    jF.indexBuffer && jF.indexBuffer !== this.indexBuffer && (FF.setIndexBuffer(jF.indexBuffer, jF.indexFormat), this.indexBuffer = jF.indexBuffer)
  }
}
class oW {
  constructor(FF, jF, pF, HF) {
    this.modelMeshes = FF, this.YjF = jF, this.maker = pF, this.warnOnce = HF, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (FF, jF) => {
      (jF < -1 || jF > 1) && this.warnOnce(`group:${jF}`, `rendering group ${jF} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(FF) {
    this.collectGroup(FF, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(FF, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(FF, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.YjF.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(vW), this.transparentDraws.sort(WW)
  }
  collectGroup(FF, jF, pF, HF, oF) {
    const vF = this.modelMeshes.group(jF),
      WF = this.YjF.group(jF),
      tF = 0 === jF ? null === WF || void 0 === WF ? void 0 : WF.opaque : void 0;
    this.collectList(FF, null === vF || void 0 === vF ? void 0 : vF.opaque, tF || null === WF || void 0 === WF ? void 0 : WF.opaque, jF, !1, pF, oF), tF && (this.YjF.drawn += this.maker.bundleDraws(FF, tF, jF)), this.collectList(FF, null === vF || void 0 === vF ? void 0 : vF.alphaTest, void 0, jF, !1, pF, oF), this.collectList(FF, null === vF || void 0 === vF ? void 0 : vF.transparent, null === WF || void 0 === WF ? void 0 : WF.transparent, jF, !0, HF, oF)
  }
  collectList(FF, jF, pF, HF, oF, vF, WF) {
    var tF;
    const KF = vF.length;
    jF && this.maker.pushDraws(FF, jF.units, jF.units.length, HF, oF, vF, jF.rows), pF && (this.YjF.drawn += this.maker.pushDraws(FF, pF, pF.length, HF, oF, vF));
    const zF = oF ? null === (tF = this.modelMeshes.group(HF)) || void 0 === tF ? void 0 : tF.text : void 0;
    zF && this.maker.pushDraws(FF, zF.units, zF.units.length, HF, !0, vF, zF.rows), WF && tW(vF, KF)
  }
}

function vW(FF, jF) {
  return FF.program.id - jF.program.id || FF.material.owner.uniqueId - jF.material.owner.uniqueId
}

function WW(FF, jF) {
  return FF.material.owner.uniqueId - jF.material.owner.uniqueId
}

function tW(FF, jF) {
  for (let pF = jF + 1; pF < FF.length; pF++) {
    const HF = FF[pF];
    let oF = pF - 1;
    for (; oF >= jF && WW(FF[oF], HF) > 0; oF--) FF[oF + 1] = FF[oF];
    FF[oF + 1] = HF
  }
}
const KW = {};

function zW(FF) {
  return FF.hasThinInstances ? "thin" : FF.BKF || FF._userInstancedBuffersStorage ? "instanced" : "none"
}

function CW(FF, jF, pF) {
  return FF ? (pF._needUVs = !0, FF.optimizeUVAllocation && (0, mF.G)(FF.matrix) ? (pF[`${jF}DIRECTUV`] = FF.uvSet + 1, pF[`MAINUV${FF.uvSet+1}`] = !0) : pF[`${jF}DIRECTUV`] = 0, !0) : (pF[`${jF}DIRECTUV`] = 0, !1)
}

function qW(FF) {
  const jF = new Map;
  for (const pF in FF) {
    if (95 === pF.charCodeAt(0)) continue;
    const HF = FF[pF],
      oF = typeof HF;
    "number" === oF || "string" === oF ? jF.set(pF, String(HF)) : HF && "function" !== oF && jF.set(pF, !0)
  }
  return jF
}

function gW(FF) {
  let jF = "";
  for (const [pF, HF] of FF) jF += !0 === HF ? `${pF};` : `${pF}=${HF};`;
  return jF
}

function iW(FF) {
  const jF = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: pF
    }
    of FF.features)
    for (const FF in pF) jF[FF] = pF[FF];
  return jF
}

function lW(FF) {
  const jF = FF.parts.geometry;
  return null !== jF && void 0 !== jF && jF.live ? jF : null
}

function sW(FF) {
  var jF;
  return null !== (jF = lW(FF)) && void 0 !== jF ? jF : KW
}
class ZW {
  constructor(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = FF, this.warnOnce = jF, this.programWithModel = pF, this.packFailed = HF, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(FF, jF, pF, HF, oF) {
    const vF = jF.owner;
    let WF = this.drawStates.get(jF);
    if (!WF) {
      const FF = jF.parts.materials[jF.range];
      if (!FF) return this.warnOnce("model", `${pF.name} on ${vF.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      WF = {
        defines: iW(FF),
        model: FF,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: oF,
        groupId: HF,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(jF, WF)
    }
    if (this.programCurrent(WF, jF, oF, HF)) return WF.program;
    const {
      model: tF
    } = WF, KF = sW(jF), zF = this.instanceLayout(vF, oF), CF = this.definesBits(vF);
    if (!this.prepareModelDefines(FF, vF, tF, WF.defines, HF, oF)) return null;
    WF.instancing = oF, WF.groupId = HF, WF.modelVersion = tF.version, WF.geometry = KF, WF.instanceLayout = zF, WF.definesBits = CF;
    const qF = gW(qW(WF.defines));
    return qF === WF.definesKey && WF.packVariant === this.modelPackVariant && WF.program && !this.packFailed(WF.program) || (WF.definesKey = qF, WF.packVariant = this.modelPackVariant, WF.program = this.programWithModel(tF, WF.defines, qF)), WF.program
  }
  programCurrent(FF, jF, pF, HF) {
    return null !== FF.program && !this.packFailed(FF.program) && FF.instancing === pF && FF.groupId === HF && this.definesHold(FF, jF, pF)
  }
  definesHold(FF, jF, pF) {
    return FF.modelVersion === FF.model.version && FF.geometry === sW(jF) && FF.instanceLayout === this.instanceLayout(jF.owner, pF) && FF.definesBits === this.definesBits(jF.owner) && FF.packVariant === this.modelPackVariant
  }
  modelPackKind(FF) {
    var jF;
    return 0 === this.modelPackVariant ? null : null !== (jF = (0, XF.u)(FF, YF.k.name)) && void 0 !== jF && jF.active ? "placed" : FF.item ? "item" : FF.lifeform ? "lifeform" : FF.box ? "box" : null
  }
  instanceLayout(FF, jF) {
    var pF, HF, oF;
    return "thin" === jF ? null !== (oF = this.resources.WjF.get(FF)) && void 0 !== oF ? oF : null : "instanced" === jF && null !== (pF = null === (HF = FF._userInstancedBuffersStorage) || void 0 === HF ? void 0 : HF.interleavedKinds) && void 0 !== pF ? pF : null
  }
  definesBits(FF) {
    const jF = this.view;
    return (FF.visibility < 1 ? 1 : 0) | (FF.hasVertexAlpha ? 2 : 0) | (FF.applyFog ? 4 : 0) | (FF.useVertexColors ? 8 : 0) | (FF.nonUniformScaling ? 16 : 0) | (jF.fogEnabled && 0 !== jF.fogMode ? 32 : 0) | (jF.lightsEnabled ? 64 : 0) | jF.lightCount << 7
  }
  prepareLightDefines(FF, jF, pF) {
    let HF = 0;
    if (this.view.lightsEnabled && !jF) {
      const jF = Math.min(pF, 4);
      for (; HF < this.view.lightCount && (FF[`LIGHT${HF}`] = !0, FF[`LITE_LIGHT${HF}_SLOT`] = HF, HF++, FF._needNormals = !0, HF !== jF););
    }
    for (let oF = HF; oF < 4; oF++) FF[`LIGHT${oF}`] = !1, FF[`LITE_LIGHT${oF}_SLOT`] = void 0
  }
  prepareModelDefines(FF, jF, pF, HF, oF, vF) {
    const {
      features: WF
    } = pF;
    HF._needNormals = !1, HF._needUVs = !1;
    const tF = this.view;
    this.prepareLightDefines(HF, pF.disableLighting, pF.maxSimultaneousLights), HF.MAINUV1 = !1, HF.MAINUV2 = !1;
    const KF = pF.diffuseTexture;
    KF ? (HF._needUVs = !0, HF.DIFFUSE = !0, KF.optimizeUVAllocation && (0, mF.G)(KF.matrix) ? (HF.DIFFUSEDIRECTUV = KF.uvSet + 1, HF[`MAINUV${KF.uvSet+1}`] = !0) : HF.DIFFUSEDIRECTUV = 0, KF.uvSet > 1 && this.warnOnce(`uvset:${pF.name}`, `${pF.name} samples UV set ${KF.uvSet+1}, which is not supported`)) : (HF.DIFFUSE = !1, HF.DIFFUSEDIRECTUV = 0);
    const zF = pF.opacityTexture,
      CF = pF.emissiveTexture;
    HF.OPACITY = CW(zF, "OPACITY", HF), HF.OPACITYRGB = null !== zF && zF.getAlphaFromRGB, HF.EMISSIVE = CW(CF, "EMISSIVE", HF), (zF && zF.uvSet > 1 || CF && CF.uvSet > 1) && this.warnOnce(`uvset:${pF.name}`, `${pF.name} samples a UV set past 2, which is not supported`);
    const qF = pF.reflectionTexture,
      gF = null !== qF;
    if (gF) {
      if (!this.resources.boundTexture(qF)) return !1;
      HF._needNormals = !0
    }
    HF.REFLECTION = gF, HF.REFLECTIONMAP_3D = gF, HF.REFLECTIONMAP_SKYBOX = gF, HF.REFLECTIONMAP_OPPOSITEZ = gF && (FF.useRightHandedSystem ? !qF.invertZ : qF.invertZ), HF.ROUGHNESS = gF && pF.roughness > 0, HF.REFLECTIONOVERALPHA = gF && pF.useReflectionOverAlpha, HF.LITE_REFLECTION_LUMINANCE = gF && "cube" === qF.source.kind && qF.source.luminance, (jF.skeleton || jF.morphTargetManager) && this.warnOnce(`skin:${jF.name}`, `${jF.name} has bones or morph targets, which are not supported`), HF.FOG = pF.fogEnabled && jF.applyFog && tF.fogEnabled && 0 !== tF.fogMode, HF.NONUNIFORMSCALING = jF.nonUniformScaling;
    const {
      visibility: iF,
      hasVertexAlpha: lF
    } = jF;
    HF.ALPHATEST = (0, XF.T)(pF, iF, lF), HF.ALPHAFROMDIFFUSE = (0, XF.db)(pF), HF.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== pF.transparencyMode, HF.ALPHABLEND = null === pF.transparencyMode || (0, XF.S)(pF, iF, lF), HF.PREMULTIPLYALPHA = 7 === pF.alphaMode || 8 === pF.alphaMode, HF.EMISSIVEASILLUMINATION = pF.useEmissiveAsIllumination, HF.LINKEMISSIVEWITHDIFFUSE = pF.linkEmissiveWithDiffuse, HF.TWOSIDEDLIGHTING = !pF.backFaceCulling && pF.twoSidedLighting, HF.INSTANCES = "none" !== vF, HF.THIN_INSTANCES = "thin" === vF, HF.LITE_FRONT_LAYER = oF >= 1;
    for (const {
        feature: OF,
        state: YF,
        active: XF
      }
      of WF) {
      var sF, ZF;
      if (XF) null === (sF = (ZF = (0, xj.j)(OF)).prepareDefinesBeforeAttributes) || void 0 === sF || sF.call(ZF, YF, HF, FF, jF)
    }
    this.modelPackKind(pF) && (HF._needNormals = !0), HF.NORMAL = HF._needNormals && jF.isVerticesDataPresent("normal"), HF.UV1 = HF._needUVs && jF.isVerticesDataPresent("uv"), HF.UV2 = HF._needUVs && jF.isVerticesDataPresent("uv2");
    const yF = jF.useVertexColors && jF.isVerticesDataPresent("color");
    HF.VERTEXCOLOR = yF, HF.VERTEXALPHA = jF.hasVertexAlpha && yF, HF.INSTANCESCOLOR = "none" !== vF && jF.isVerticesDataPresent("instanceColor");
    for (const {
        feature: OF,
        state: YF,
        active: XF
      }
      of WF) {
      var JF, RF;
      if (XF) null === (JF = (RF = (0, xj.j)(OF)).prepareDefines) || void 0 === JF || JF.call(RF, YF, HF, FF, jF, pF)
    }
    const DF = FF.Gl();
    for (const {
        feature: OF,
        state: YF,
        active: XF
      }
      of WF) {
      var hF, bF;
      if (XF && !1 === (null === (hF = (bF = (0, xj.j)(OF)).isReadyForSubMesh) || void 0 === hF ? void 0 : hF.call(bF, YF, HF, FF, DF))) return !1
    }
    return !0
  }
}

function yW(FF, jF, pF) {
  return FF.codeVersion !== jF.version && function(FF, jF) {
    const pF = [],
      HF = [];
    for (const {
        feature: gF,
        state: iF,
        active: lF
      }
      of jF.features) {
      var oF, vF, WF, tF;
      if (lF) JW(null === (oF = (vF = (0, xj.j)(gF)).getCustomCode) || void 0 === oF ? void 0 : oF.call(vF, iF, "vertex", bF.c.WGSL), pF), JW(null === (WF = (tF = (0, xj.j)(gF)).getCustomCode) || void 0 === WF ? void 0 : WF.call(tF, iF, "fragment", bF.c.WGSL), HF)
    }
    const KF = [];
    for (const {
        feature: gF,
        state: iF
      }
      of jF.features) {
      var zF, CF;
      const FF = null === (zF = (CF = (0, xj.j)(gF)).getUniforms) || void 0 === zF ? void 0 : zF.call(CF, iF, bF.c.WGSL);
      for (const jF of null !== (qF = null === FF || void 0 === FF ? void 0 : FF.ubo) && void 0 !== qF ? qF : []) {
        var qF;
        jF.size && jF.type && KF.push({
          name: jF.name,
          type: jF.type,
          arraySize: jF.arraySize
        })
      }
    }
    FF.vertexCode = pF, FF.fragmentCode = HF, FF.pluginUniforms = KF, FF.codeKey = JSON.stringify([pF, HF, KF]), FF.codeVersion = jF.version
  }(FF, jF), `${pF}#${FF.codeKey}`
}

function JW(FF, jF) {
  if (FF)
    for (const pF in FF) FF[pF] && jF.push([pF, FF[pF]])
}
const RW = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class DW {
  constructor(FF) {
    this.warnOnce = FF, this.states = new Map
  }
  renderState(FF, jF, pF, HF) {
    var oF;
    let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      WF = null !== (oF = FF.sideOrientation) && void 0 !== oF ? oF : jF.sideOrientation;
    jF._getWorldMatrixDeterminant() < 0 && (WF = 0 === WF ? 1 : 0);
    const tF = "triangle-list" === vF,
      KF = pF ? FF.alphaMode : 0,
      zF = (!pF || (0 === KF || FF.forceDepthWrite)) && !FF.disableDepthWrite,
      CF = tF && FF.backFaceCulling ? FF.cullBackFaces ? "back" : "front" : "none",
      qF = tF && 0 !== WF ? "ccw" : "cw",
      gF = FF.depthFunction,
      iF = tF ? FF.zOffset : 0,
      lF = tF ? FF.zOffsetUnits : 0,
      sF = !FF.disableColorWrite;
    return HF && HF.alphaMode === KF && HF.depthWrite === zF && HF.depthFunction === gF && HF.cullMode === CF && HF.frontFace === qF && HF.zOffset === iF && HF.zOffsetUnits === lF && HF.colourWrite === sF && HF.topology === vF ? HF : this.stateFor(KF, zF, gF, CF, qF, iF, lF, sF, vF)
  }
  stateFor(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
    const zF = `${FF}|${jF}|${pF}|${HF}|${oF}|${vF}|${WF}|${tF}|${KF}`;
    let CF = this.states.get(zF);
    if (!CF) {
      var qF;
      const gF = FF ? vj(FF) : null;
      FF && !gF && this.warnOnce(`alpha:${FF}`, `alpha mode ${FF} is not supported`), CF = {
        key: zF,
        alphaMode: FF,
        depthFunction: pF,
        zOffset: vF,
        zOffsetUnits: WF,
        topology: KF,
        blend: gF,
        depthWrite: jF,
        depthCompare: pF && null !== (qF = RW.get(pF)) && void 0 !== qF ? qF : null,
        cullMode: HF,
        frontFace: oF,
        depthBias: -WF,
        depthBiasSlopeScale: -vF,
        colourWrite: tF
      }, this.states.set(zF, CF)
    }
    return CF
  }
}
var hW = pF(39653);

function bW(FF) {
  if (!FF.frozen) return -1;
  let jF = FF.version;
  for (const {
      feature: pF,
      state: HF,
      active: oF
    }
    of FF.features) {
    if (!oF || !pF.bind) continue;
    const FF = (0, xj.j)(pF).uniformsVersion;
    if (!FF) return -1;
    jF += FF(HF)
  }
  return jF
}
class OW {
  constructor(FF, jF, pF) {
    this.slots = FF, this.data = jF, this.textures = pF, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(FF, jF) {
    this.write4(FF, jF, 0, 0, 0, 1)
  }
  updateFloat2(FF, jF, pF) {
    this.write4(FF, jF, pF, 0, 0, 2)
  }
  updateFloat3(FF, jF, pF, HF) {
    this.write4(FF, jF, pF, HF, 0, 3)
  }
  updateFloat4(FF, jF, pF, HF, oF) {
    this.write4(FF, jF, pF, HF, oF, 4)
  }
  updateVector3(FF, jF) {
    this.write4(FF, jF.x, jF.y, jF.z, 0, 3)
  }
  updateVector4(FF, jF) {
    this.write4(FF, jF.x, jF.y, jF.z, jF.w, 4)
  }
  updateColor3(FF, jF) {
    this.write4(FF, jF.r, jF.g, jF.b, 0, 3)
  }
  updateColor4(FF, jF, pF) {
    this.write4(FF, jF.r, jF.g, jF.b, pF, 4)
  }
  updateFloatsFrom(FF, jF, pF, HF) {
    const oF = this.slots.get(FF);
    if (!oF) return;
    const vF = this.data,
      WF = oF.offset;
    for (let tF = 0; tF < HF; tF++) vF[WF + tF] = jF[pF + tF]
  }
  updateFloat3TimesFloats(FF, jF, pF, HF) {
    const oF = this.slots.get(FF);
    if (!oF) return;
    const vF = this.data,
      WF = oF.offset;
    vF[WF] = jF[pF] * HF[0], vF[WF + 1] = jF[pF + 1] * HF[1], vF[WF + 2] = jF[pF + 2] * HF[2]
  }
  djF(FF, jF) {
    const pF = this.slots.get(FF);
    pF && this.data.set(jF.m, pF.offset)
  }
  updateMatrixFloats(FF, jF) {
    const pF = this.slots.get(FF);
    pF && this.data.set(jF, pF.offset)
  }
  updateFloatArray(FF, jF) {
    const pF = this.slots.get(FF);
    if (!pF) return;
    if (!pF.arraySize || pF.stride === pF.floats) return void this.data.set(jF, pF.offset);
    const HF = Math.min(jF.length, pF.floats * pF.arraySize);
    for (let oF = 0; oF < HF; oF++) this.data[pF.offset + Math.floor(oF / pF.floats) * pF.stride + oF % pF.floats] = jF[oF]
  }
  updateArray(FF, jF) {
    this.updateFloatArray(FF, jF)
  }
  setTexture(FF, jF) {
    this.textures.set(FF, jF), this.expected.delete(FF)
  }
  expectTexture(FF) {
    this.textures.set(FF, null), this.expected.add(FF)
  }
  write4(FF, jF, pF, HF, oF, vF) {
    const WF = this.slots.get(FF);
    if (!WF) return;
    const tF = this.data,
      KF = WF.offset;
    tF[KF] = jF, vF > 1 && (tF[KF + 1] = pF), vF > 2 && (tF[KF + 2] = HF), vF > 3 && (tF[KF + 3] = oF)
  }
}

function YW(FF, jF) {
  const pF = wo,
    HF = hW.k,
    oF = FF.lights,
    vF = Math.min(FF.lightCount, 8);
  for (let WF = 0; WF < vF; WF++) {
    const FF = pF.lights + WF * pF.lightStride,
      vF = WF * hW.d;
    jF[FF] = oF[vF + HF.vector], jF[FF + 1] = oF[vF + HF.vector + 1], jF[FF + 2] = oF[vF + HF.vector + 2], jF[FF + 3] = oF[vF + HF.kind] === hW.g.directional ? 1 : 0, jF[FF + 4] = oF[vF + HF.diffuse], jF[FF + 5] = oF[vF + HF.diffuse + 1], jF[FF + 6] = oF[vF + HF.diffuse + 2], jF[FF + 7] = oF[vF + HF.range], jF[FF + 8] = oF[vF + HF.specular], jF[FF + 9] = oF[vF + HF.specular + 1], jF[FF + 10] = oF[vF + HF.specular + 2], jF[FF + 11] = oF[vF + HF.range]
  }
  jF[pF.fogInfos] = FF.fogMode, jF[pF.fogInfos + 1] = FF.fogStart, jF[pF.fogInfos + 2] = FF.fogEnd, jF[pF.fogInfos + 3] = FF.fogDensity, jF[pF.fogColour] = FF.fogColour[0], jF[pF.fogColour + 1] = FF.fogColour[1], jF[pF.fogColour + 2] = FF.fogColour[2], jF[pF.outputHeight] = FF.renderHeight, jF[pF.animTick] = FF.animTick, jF[pF.timeMs] = FF.timeMs
}
class XW {
  constructor(FF) {
    this.instancesOf = FF
  }
  refreshModelUniforms(FF, jF, pF, HF) {
    const oF = bW(pF);
    if (oF >= 0 && oF === jF.heldVersion && jF.textures.get("diffuseSampler") === pF.diffuseTexture && jF.textures.get("reflectionCubeSampler") === pF.reflectionTexture && jF.textures.get("opacitySampler") === pF.opacityTexture && jF.textures.get("emissiveSampler") === pF.emissiveTexture) return !0;
    if (oF < 0)
      for (const vF of this.instancesOf(pF)) vF.heldVersion = -1;
    return this.writeModelUniforms(FF, jF, pF, HF), jF.heldVersion = oF, !1
  }
  writeModelUniforms(FF, jF, pF, HF) {
    const {
      ubo: oF
    } = jF, vF = pF.diffuseTexture, WF = pF.diffuseColor;
    oF.updateFloat4("vDiffuseColor", WF[0], WF[1], WF[2], pF.alpha), vF && (oF.updateFloat2("vDiffuseInfos", vF.uvSet, vF.level), oF.updateMatrixFloats("diffuseMatrix", vF.matrix)), oF.updateFloat("alphaCutOff", pF.alphaCutOff), oF.updateFloatsFrom("vEmissiveColor", pF.emissiveColor, 0, 3), oF.updateFloat3TimesFloats("vAmbientColor", HF.ambientColour, 0, pF.ambientColor);
    const tF = pF.specularColor;
    oF.updateFloat4("vSpecularColor", tF[0], tF[1], tF[2], pF.specularPower), oF.setTexture("diffuseSampler", vF);
    const KF = pF.opacityTexture;
    KF && (oF.updateFloat2("vOpacityInfos", KF.uvSet, KF.level), oF.updateMatrixFloats("opacityMatrix", KF.matrix)), oF.setTexture("opacitySampler", KF);
    const zF = pF.emissiveTexture;
    zF && (oF.updateFloat2("vEmissiveInfos", zF.uvSet, zF.level), oF.updateMatrixFloats("emissiveMatrix", zF.matrix)), oF.setTexture("emissiveSampler", zF);
    const CF = pF.reflectionTexture;
    CF && oF.updateMatrixFloats("reflectionMatrix", CF.matrix), oF.updateFloat2("vReflectionInfos", CF ? CF.level * FF.iblIntensity : 0, pF.roughness), oF.setTexture("reflectionCubeSampler", CF);
    const qF = FF.Gl();
    for (const {
        feature: lF,
        state: sF,
        active: ZF
      }
      of pF.features) {
      var gF, iF;
      if (ZF) null === (gF = (iF = (0, xj.j)(lF)).bind) || void 0 === gF || gF.call(iF, sF, oF, FF, qF)
    }
  }
}

function QW(FF) {
  const jF = FF.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(jF) ? "u32" : /i32|^vec\di$/.test(jF) ? "i32" : "f32"
}

function mW(FF, jF) {
  const pF = FF.getSize(),
    HF = QW(jF),
    oF = FF => 4 === pF ? `${FF}x4` : 2 === pF ? `${FF}x2` : null;
  if ("f32" === HF) {
    if (5126 === FF.type) return 1 === pF ? "float32" : pF >= 2 && pF <= 4 ? `float32x${pF}` : null;
    if (!FF.normalized) return null;
    switch (FF.type) {
      case 5121:
        return oF("unorm8");
      case 5120:
        return oF("snorm8");
      case 5123:
        return oF("unorm16");
      case 5122:
        return oF("snorm16")
    }
    return null
  }
  const vF = "u32" === HF ? "uint" : "sint";
  switch (FF.type) {
    case 5125:
    case 5124:
      return 1 === pF ? `${vF}32` : pF <= 4 ? `${vF}32x${pF}` : null;
    case 5121:
    case 5120:
      return oF(`${vF}8`);
    case 5123:
    case 5122:
      return oF(`${vF}16`)
  }
  return null
}

function IW(FF) {
  var jF;
  const pF = /(8|16|32)(?:x(\d))?$/.exec(FF);
  return pF ? Number(pF[1]) / 8 * Number(null !== (jF = pF[2]) && void 0 !== jF ? jF : 1) : 4
}
class MW {
  constructor(FF, jF, pF) {
    this.resources = FF, this.limits = jF, this.warnOnce = pF, this.layouts = new Map
  }
  resolveInputs(FF, jF, pF, HF) {
    const oF = [],
      vF = pF.program.attributes,
      WF = [];
    for (let CF = 0; CF < vF.length; CF++) {
      const pF = vF[CF],
        tF = pF.optional ? null : this.resources.vertexInput(FF, pF.name, HF);
      if (!tF) {
        const FF = QW(pF.type),
          jF = "u32" === FF ? "uint32x4" : "i32" === FF ? "sint32x4" : "float32x4";
        WF.push(null);
        const HF = oF.find((FF => null === FF.data));
        HF ? HF.attributes.push({
          shaderLocation: CF,
          offset: 0,
          format: jF
        }) : oF.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: CF,
            offset: 0,
            format: jF
          }]
        });
        continue
      }
      const KF = tF.getBuffer();
      WF.push(tF);
      const zF = mW(tF, pF.type);
      if (!zF) return this.warnOnce(`format:${jF}:${pF.name}`, `${jF}'s ${pF.name} (type ${tF.type}, size ${tF.getSize()}) has no WebGPU vertex format`), null;
      const qF = tF.getIsInstanced() ? "instance" : "vertex",
        gF = tF.byteStride,
        iF = IW(zF),
        lF = oF.find((FF => FF.data === KF && FF.stride === gF && FF.step === qF && tF.byteOffset >= FF.base && tF.byteOffset - FF.base + iF <= gF));
      lF ? lF.attributes.push({
        shaderLocation: CF,
        offset: tF.byteOffset - lF.base,
        format: zF
      }) : oF.push({
        data: KF,
        base: tF.byteOffset,
        stride: gF,
        step: qF,
        attributes: [{
          shaderLocation: CF,
          offset: 0,
          format: zF
        }]
      })
    }
    if (oF.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${jF}`, `${jF} needs ${oF.length} vertex buffers`), null;
    let tF = "";
    for (const CF of oF) {
      tF += `${CF.stride}${"instance"===CF.step?"i":"v"}`;
      for (const FF of CF.attributes) tF += `,${FF.shaderLocation}:${FF.offset}:${FF.format}`;
      tF += ";"
    }
    let KF = this.layouts.get(tF);
    KF || (KF = {
      key: tF,
      buffers: oF.map((FF => ({
        arrayStride: FF.stride,
        stepMode: FF.step,
        attributes: FF.attributes
      }))),
      instanceEnds: oF.map((FF => {
        let jF = -1;
        if ("instance" === FF.step)
          for (const pF of FF.attributes) jF = Math.max(jF, pF.offset + IW(pF.format));
        return jF
      }))
    }, this.layouts.set(tF, KF));
    const zF = oF.map((FF => FF.base));
    return {
      program: pF,
      sources: WF,
      layout: KF,
      slotData: oF.map((FF => FF.data)),
      mjF: zF,
      buffers: [],
      offsets: zF,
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

function TW(FF, jF, pF, HF) {
  const oF = jF.program.program.attributes;
  for (let vF = 0; vF < oF.length; vF++) {
    if ((oF[vF].optional ? null : pF.vertexInput(FF, oF[vF].name, HF)) !== jF.sources[vF]) return !1
  }
  return !0
}
var LW = pF(39408);
const xW = new LW.wl,
  fW = new LW.wl,
  aW = new LW.Quaternion,
  VW = new Float64Array(3),
  EW = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  dW = new WeakMap,
  nW = new Float64Array(16);

function BW(FF, jF, pF) {
  var HF;
  const oF = pF.worldMatrix;
  FF.updateFloat3("viewFrom", oF[12], oF[13], oF[14]), FF.updateFloatsFrom("zenithOffset", jF.cameraOffset, 0, 3), FF.updateFloatsFrom("up", jF.up, 0, 3), jF.luminance > 0 && dW.set(jF, jF.luminance);
  const vF = null !== (HF = dW.get(jF)) && void 0 !== HF ? HF : 0;
  var WF;
  FF.updateFloat("exposure", vF), FF.updateFloat("exposureScale", vF > 0 ? (WF = vF, Math.log2(2 / Math.pow(WF, 4))) : 0), FF.updateFloat("turbidity", jF.turbidity), FF.updateFloat("rayleigh", jF.rayleigh), FF.updateFloat("mieStrength", jF.mieCoefficient), FF.updateFloat("mieFocus", jF.mieDirectionalG), FF.updateFloatsFrom("tint", jF.tint, 0, 3), FF.updateFloat("fogOn", jF.fog && pF.fogEnabled && 0 !== pF.fogMode ? 1 : 0), FF.updateFloat("ditherOn", jF.dithering ? 1 : 0);
  const tF = jF.sunPosition;
  if (xW.set(tF[0], tF[1], tF[2]), !jF.useSunPosition) {
    const FF = Math.PI * (jF.inclination - .5),
      pF = 2 * Math.PI * (jF.azimuth - .5);
    xW.set(jF.distance * Math.cos(pF) * Math.cos(FF), jF.distance * Math.sin(-FF), jF.distance * Math.sin(pF) * Math.cos(FF)), LW.Quaternion.FromUnitVectorsToRef(LW.wl.UpReadOnly, fW.set(jF.up[0], jF.up[1], jF.up[2]), aW), xW.rotateByQuaternionToRef(aW, xW)
  }
  FF.updateVector3("sun", xW), VW[0] = xW.x, VW[1] = xW.y, VW[2] = xW.z;
  const KF = Bj(jF, VW, EW);
  FF.updateFloatsFrom("sunDir", KF.sunDir, 0, 3), FF.updateFloat("sunE", KF.sunE), FF.updateFloatsFrom("inScatterR", KF.inScatterR, 0, 3), FF.updateFloatsFrom("inScatterM", KF.inScatterM, 0, 3), FF.updateFloatsFrom("extinctionBeta", KF.extinctionBeta, 0, 3), FF.updateFloat("sunsetMix", KF.sunsetMix), FF.updateFloat("sunDiscE", KF.sunDiscE), FF.updateFloat("mieScale", KF.mieScale), FF.updateFloat("mieBase", KF.mieBase), FF.updateFloat("mieSlope", KF.mieSlope)
}

function AW(FF, jF) {
  const pF = jF.fogEnabled && 0 !== jF.fogMode ? 1 : 0,
    HF = jF.fogColour;
  FF.updateFloat3("fogColour", HF[0] * pF, HF[1] * pF, HF[2] * pF), FF.updateFloatsFrom("skyLightColour", jF.skyLightColour, 0, 3), FF.updateFloatsFrom("ambientLightColour", jF.ambientLightColour, 0, 3);
  const oF = jF.ooF;
  FF.updateFloat("sunOpacity", oF[0]), FF.updateFloat("moonOpacity", oF[1]), FF.updateFloat("starOpacity", oF[2])
}

function UW(FF, jF) {
  const pF = nW;
  pF[0] = jF.far, pF[5] = jF.far, pF[10] = jF.far, pF[15] = 1;
  const HF = FF.infiniteDistance;
  for (let oF = 0; oF < 3; oF++) pF[12 + oF] = FF.position[oF] + (HF ? jF.worldMatrix[12 + oF] : 0);
  return nW
}
var eW;
const GW = "earth-sky-lut",
  SW = new WeakMap;

function wW(FF) {
  let jF = SW.get(FF);
  if (!jF) {
    const pF = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    jF = {
      view: FF.createTexture({
        label: GW,
        size: [...kj],
        format: "rgba16float",
        usage: pF
      }).createView(),
      sampler: FF.createSampler({
        label: GW,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, SW.set(FF, jF)
  }
  return jF
}

function cW() {
  const {
    lookup: FF,
    lookupSampler: jF
  } = fj.t, pF = GPUShaderStage.FRAGMENT;
  return [{
    binding: FF,
    visibility: pF,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: jF,
    visibility: pF,
    sampler: {
      type: "filtering"
    }
  }]
}

function uW(FF) {
  const {
    view: jF,
    sampler: pF
  } = wW(FF), {
    lookup: HF,
    lookupSampler: oF
  } = fj.t;
  return [{
    binding: HF,
    resource: jF
  }, {
    binding: oF,
    resource: pF
  }]
}
const rW = [...new Set((null !== (eW = uv().match(/\bsky\.\w+/g)) && void 0 !== eW ? eW : []).map((FF => FF.slice(4))))].map((FF => Yv.slots.get(FF)));
class kW {
  constructor(FF, jF) {
    this.device = FF, this.handle = {}, this.drawn = new Float32Array(Yv.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const pF = wW(FF);
    this.target = pF.view, jF.bindEngineTexture(this.handle, pF), this.layout = FF.createBindGroupLayout({
      label: GW,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(FF, jF) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: pF
    } = this;
    if (rW.every((jF => {
        let {
          offset: HF,
          floats: oF
        } = jF;
        for (let vF = HF; vF < HF + oF; vF++)
          if (FF[vF] !== pF[vF]) return !1;
        return !0
      }))) return;
    let HF = this.groups.get(jF);
    HF || (HF = this.device.createBindGroup({
      label: GW,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: jF
        }
      }]
    }), this.groups.set(jF, HF)), this.pending = {
      data: FF,
      group: HF
    }
  }
  encode(FF) {
    const {
      pending: jF,
      pipeline: pF
    } = this;
    if (!jF || !pF) return;
    this.pending = null, this.drawn.set(jF.data.subarray(0, this.drawn.length));
    const HF = FF.beginRenderPass({
      label: GW,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    HF.setPipeline(pF), HF.setBindGroup(0, jF.group), HF.draw(3), HF.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const FF = this.device.createShaderModule({
      label: GW,
      code: uv()
    });
    this.device.createRenderPipelineAsync({
      label: GW,
      layout: this.device.createPipelineLayout({
        label: GW,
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
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", FF), Cj(this.device, "mesh", GW, FF)
    }))
  }
}
var PW = pF(39818),
  NW = pF(39687);
const Ft = new Float64Array(9),
  jt = new Float64Array(3),
  pt = new Float64Array(4);

function Ht(FF, jF) {
  return Ft[3 * FF] * Ft[3 * jF] + Ft[3 * FF + 1] * Ft[3 * jF + 1] + Ft[3 * FF + 2] * Ft[3 * jF + 2]
}

function ot(FF, jF, pF) {
  return jt[FF] * jt[jF] - Ht(FF, jF) / pF
}

function vt(FF, jF, pF, HF, oF) {
  const vF = Math.sqrt(jF * jF - FF * pF),
    WF = Math.floor((jF - vF) / pF) - 2,
    tF = Math.ceil((jF + vF) / pF) + 2,
    KF = pF > 0 && WF <= tF;
  pt[oF] = KF ? Math.min(Math.max(WF, 0), HF) : 0, pt[oF + 1] = KF ? Math.min(Math.max(tF, 0), HF) : HF
}

function Wt(FF, jF, pF, HF, oF, vF) {
  FF[4 * jF] = pF, FF[4 * jF + 1] = HF, FF[4 * jF + 2] = oF, FF[4 * jF + 3] = vF
}

function tt(FF, jF, pF, HF, oF) {
  const vF = jF;
  if (vF[1] || vF[3] || vF[4] || vF[7] || vF[12] || vF[13] || vF[15] || !(vF[0] && vF[5] && vF[11] && HF > 0 && oF > 0)) return !1;
  const WF = 1 / vF[11],
    tF = 2 / (vF[0] * HF),
    KF = -2 / (vF[5] * oF),
    zF = -(1 + vF[8] * WF) / vF[0],
    CF = (1 - vF[9] * WF) / vF[5];
  for (let sF = 0; sF < 3; sF++) Ft[sF] = pF[sF] * tF, Ft[3 + sF] = pF[4 + sF] * KF, Ft[6 + sF] = pF[sF] * zF + pF[4 + sF] * CF + pF[8 + sF] * WF;
  const qF = Ht(2, 2),
    gF = Math.cos(FF.angle) * Math.sqrt(qF);
  if (!(gF > 0)) return !1;
  const iF = FF.uniform,
    lF = FF.screen;
  lF[0] = Ht(0, 0) / qF, lF[1] = 2 * Ht(0, 1) / qF, lF[2] = Ht(1, 1) / qF, lF[3] = 2 * Ht(0, 2) / qF, lF[4] = 2 * Ht(1, 2) / qF;
  for (let sF = 0; sF < 3; sF++) jt[sF] = (Ft[3 * sF] * iF[0] + Ft[3 * sF + 1] * iF[1] + Ft[3 * sF + 2] * iF[2]) / gF, lF[5 + sF] = jt[sF];
  return function(FF, jF, pF, HF) {
    const oF = ot(0, 0, FF),
      vF = ot(0, 1, FF),
      WF = ot(1, 1, FF),
      tF = ot(0, 2, FF),
      KF = ot(1, 2, FF),
      zF = ot(2, 2, FF),
      CF = oF * WF - vF ** 2;
    vt(WF * zF - KF ** 2, vF * KF - tF * WF, CF, jF, 0), vt(oF * zF - tF ** 2, vF * tF - oF * KF, CF, pF, 2);
    const qF = pt[0],
      gF = pt[1],
      iF = pt[2],
      lF = pt[3];
    Wt(HF, 0, 0, 0, jF, iF), Wt(HF, 1, 0, lF, jF, pF - lF), Wt(HF, 2, 0, iF, qF, lF - iF), Wt(HF, 3, gF, iF, jF - gF, lF - iF), Wt(HF, 4, qF, iF, gF - qF, lF - iF)
  }(qF, HF, oF, FF.cut), FF.width = HF, FF.height = oF, !0
}
class Kt {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function zt(FF, jF, pF, HF, oF) {
  const vF = FF[jF + 12] - pF[0],
    WF = FF[jF + 13] - pF[1],
    tF = FF[jF + 14] - pF[2],
    KF = Math.hypot(vF, WF, tF),
    zF = Math.hypot(FF[jF], FF[jF + 1], FF[jF + 2]),
    CF = Math.hypot(FF[jF + 4], FF[jF + 5], FF[jF + 6]);
  return KF > 0 && zF > 0 && CF > 0 && (oF.angle = Math.atan(Math.hypot(zF, CF) / (2 * KF)) + HF, oF.pad = HF, oF.ringTan = 1.6 * Math.min(zF, CF) / (2 * KF), oF.uniform[0] = vF / KF, oF.uniform[1] = WF / KF, oF.uniform[2] = tF / KF, oF.uniform[3] = Math.cos(oF.angle), !0)
}

function Ct(FF, jF, pF) {
  const HF = Math.min(Math.abs(FF[0]) * jF, Math.abs(FF[5]) * pF) / 2;
  return HF > 0 ? Math.atan(1 / HF) : Math.PI / 2
}

function qt(FF, jF) {
  const pF = FF.angle + jF;
  return jF <= FF.pad && pF < Math.PI / 2 && Math.tan(pF) <= FF.ringTan
}

function gt(FF, jF) {
  const pF = FF.uniform,
    HF = -Math.sin(FF.angle);
  for (let oF = 8; oF < 24; oF += 4)
    if (jF[oF] * pF[0] + jF[oF + 1] * pF[1] + jF[oF + 2] * pF[2] < HF) return !1;
  return !0
}
const it = (FF, jF) => ({
    srcFactor: FF,
    dstFactor: jF,
    operation: "add"
  }),
  lt = new WeakMap,
  st = {
    color: pW.color,
    alpha: it("one", "one-minus-src-alpha")
  };
class Zt {
  constructor() {
    this.geometry = (0, NW.k)(function() {
      const FF = (0, PW.l)({
          width: 1,
          height: 1
        }),
        {
          positions: jF,
          normals: pF,
          uvs: HF,
          indices: oF
        } = FF,
        vF = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const WF of [1, 1.6])
        for (let oF = 0; oF < 4; oF++) jF.push(FF.positions[3 * oF] * WF, FF.positions[3 * oF + 1] * WF, 0), pF.push(0, 0, -1), HF.push((FF.uvs[2 * oF] - .5) * WF + .5, (FF.uvs[2 * oF + 1] - .5) * WF + .5), vF.push(1, 1, 1, 0);
      for (let WF = 0; WF < 4; WF++) {
        const FF = (WF + 1) % 4;
        oF.push(4 + WF, 8 + WF, 8 + FF, 4 + WF, 8 + FF, 4 + FF)
      }
      return {
        positions: jF,
        normals: pF,
        uvs: HF,
        indices: oF,
        named: {
          color: vF
        }
      }
    }()), this.cone = new Kt, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new Kt, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  Di(FF, jF, pF) {
    this.projection.set(pF.projectionMatrix);
    const HF = Ct(pF.projectionMatrix, pF.renderWidth, pF.renderHeight),
      oF = this.eye;
    for (let WF = 0; WF < 3; WF++) oF[WF] = pF.worldMatrix[12 + WF];
    this.width = pF.renderWidth, this.height = pF.renderHeight, this.sighted = null;
    let vF = null;
    for (const WF of FF) {
      const FF = WF.material.model,
        tF = WF.slotOffset / 4,
        KF = this.spare;
      if (null !== FF && void 0 !== FF && FF.skyBody && FF.alpha * jF[tF + 16] > 0 && (this.sighted ??= WF, zt(jF, tF, oF, HF, KF) && gt(KF, pF.frustum) && qt(KF, HF))) {
        if (vF) return null;
        vF = WF, this.spare = this.cone, this.cone = KF, this.opaque = FF.alpha * jF[tF + 16] >= 1
      }
    }
    return vF && tt(this.cone, pF.projectionMatrix, pF.worldMatrix, pF.renderWidth, pF.renderHeight) ? vF : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(FF, jF, pF) {
    const HF = this.madeOf;
    return HF[0] === FF && HF[1] === jF && HF[2] === pF.program && HF[3] === pF.state || (HF.splice(0, 4, FF, jF, pF.program, pF.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(FF, jF) {
    (this.building ? jF && this.complete : this.warmOn.has(FF)) ? this.warmOn.add(FF): (this.warmOn.delete(FF), this.cold = !0)
  }
  secondKey(FF) {
    let jF = this.secondKeys.get(FF);
    return jF || (jF = {}, this.secondKeys.set(FF, jF)), jF
  }
  warm(FF) {
    for (const jF of FF) this.warmDraw(jF)
  }
  warmDraw(FF) {
    let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    FF ? jF.push(FF) : this.complete = !1
  }
  set(FF, jF, pF, HF, oF, vF, WF) {
    for (const tF of FF) tF === oF ? this.list.push(vF, WF) : this.list.push(tF === FF[0] ? jF : tF === pF ? HF : tF);
    this.twins.set(jF, FF[0]), this.needs.push(jF, FF[0]), HF && (this.twins.set(HF, pF), this.needs.push(HF, pF)), this.needs.push(vF, WF)
  }
  setNight(FF, jF, pF, HF) {
    this.list.push(FF[0], HF, jF);
    for (const oF of FF) oF !== FF[0] && oF !== jF && oF !== pF && this.list.push(oF);
    this.needs.push(FF[0], jF, HF)
  }
  draw(FF, jF) {
    if (0 === this.twins.size) return jF(this.list);
    const {
      cut: pF,
      width: HF,
      height: oF
    } = this.cone, vF = this.one;
    let WF = 0;
    for (const tF of this.list) {
      const KF = this.twins.get(tF);
      if (vF[0] = tF, KF) {
        for (let HF = 0; HF < pF.length; HF += 4) pF[HF + 2] > 0 && pF[HF + 3] > 0 && (FF.setScissorRect(pF[HF], pF[HF + 1], pF[HF + 2], pF[HF + 3]), vF[0] = HF < 16 ? KF : tF, WF += jF(vF));
        FF.setScissorRect(0, 0, HF, oF)
      } else WF += jF(vF)
    }
    return WF
  }
  fits(FF) {
    const {
      targetWidth: jF,
      targetHeight: pF
    } = FF;
    return jF === this.cone.width && pF === this.cone.height && qt(this.cone, Ct(this.projection, jF, pF))
  }
  aheadOn(FF) {
    return this.ahead && FF.targetWidth === this.width && FF.targetHeight === this.height
  }
}
class yt {
  constructor(FF, jF) {
    this.device = FF, this.resources = jF, this.version = 0, this.data = new Float32Array(tp.floats), this.ubo = new OW(tp.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(FF, jF, pF, HF) {
    var oF;
    if (! function(FF) {
        return !!FF && jp.d.some((jF => {
          var pF;
          return !(null === (pF = (0, aj.f)(FF.defineFor(jF))) || void 0 === pF || !pF.sky)
        }))
      }(HF)) return;
    const vF = this.ubo;
    let WF = zp;
    jF && (BW(vF, jF, FF), AW(vF, FF), vF.updateFloat4("fogInfos", FF.fogMode, FF.fogStart, FF.fogEnd, FF.fogDensity), vF.updateFloatsFrom("boxCentre", UW(jF, FF), 12, 3), vF.updateFloat("boxHalf", FF.far / 2), WF = Cp);
    let tF = null;
    !jF && pF && (tF = this.resources.boundTexture(pF), tF && (vF.updateMatrixFloats("cubeMatrix", pF.matrix), vF.updateFloat("cubeLevel", pF.level), vF.updateFloat("cubeOppositeZ", pF.invertZ ? 1 : 0), vF.updateFloat("cubeLuminance", "cube" === pF.source.kind && pF.source.luminance ? 1 : 0), WF = qp)), vF.updateFloatsFrom("clear", FF.clearColour, 0, 3), vF.updateFloat("kind", WF), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (oF = tF) && void 0 !== oF ? oF : this.standInCube())
  }
  entries() {
    var FF;
    const jF = fj.t,
      pF = null !== (FF = this.cube) && void 0 !== FF ? FF : this.standInCube();
    return [{
      binding: jF.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: jF.cube,
      resource: pF.view
    }, {
      binding: jF.sampler,
      resource: pF.sampler
    }, ...uW(this.device)]
  }
  bindCube(FF) {
    var jF;
    (null === (jF = this.cube) || void 0 === jF ? void 0 : jF.view) === FF.view && this.cube.sampler === FF.sampler || (this.cube = FF, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * tp.floats,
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
var Jt = pF(41169);
const Rt = new WeakMap,
  Dt = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  ht = new WeakMap;

function bt(FF) {
  let jF = ht.get(FF);
  if (!jF) {
    const pF = fj.p,
      HF = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      oF = FF.createTexture({
        label: "shader-pack-noise",
        size: [pF, pF],
        format: "rgba8unorm",
        usage: HF
      });
    FF.queue.writeTexture({
      texture: oF
    }, (0, fj.F)(), {
      bytesPerRow: 4 * pF
    }, [pF, pF]);
    const vF = FF.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    jF = {
      view: oF.createView(),
      sampler: vF
    }, ht.set(FF, jF)
  }
  return jF
}
const Ot = {
  tile: new WeakMap,
  reach: new WeakMap
};

function Yt(FF, jF) {
  let pF = Ot[jF].get(FF);
  if (!pF) {
    const HF = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [oF, vF] = "tile" === jF ? ["sky-cells", "r32float"] : ["sky-cell-reach", Jt.k.reach.format];
    pF = FF.createTexture({
      label: oF,
      size: [Jt.k.size, Jt.k.size],
      format: vF,
      usage: HF
    }).createView(), Ot[jF].set(FF, pF)
  }
  return pF
}

function Xt(FF) {
  return Yt(FF, "tile")
}

function Qt(FF) {
  return Yt(FF, "reach")
}

function mt(FF) {
  return `${FF.depth?"-depth":""}${FF.sunShadow?"-shadow":""}${FF.shadowMask?"-mask":""}${FF.sky?"-sky":""}${FF.noise?"-noise":""}${FF.cells?"-cells":""}${"reach"===FF.cells?"-reach":""}`
}

function It(FF) {
  let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${FF.depth||jF&&FF.shadowMask?"terrain-":""}shader-pack-inputs${mt(FF)}`
}

function Mt(FF, jF) {
  let pF = Rt.get(FF);
  pF || (pF = new Map, Rt.set(FF, pF));
  const HF = mt(jF);
  let oF = pF.get(HF);
  if (!oF) {
    const vF = [{
      binding: fj.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: fj.f
      }
    }, {
      binding: fj.A,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (jF.depth && vF.push({
        binding: fj.q,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), jF.sunShadow && vF.push(... function() {
        const FF = GPUShaderStage.FRAGMENT,
          jF = fj.v;
        return [{
          binding: jF.uniform,
          visibility: FF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: jF.Fi,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: jF.special,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: jF.volume,
          visibility: FF,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: jF.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: jF.entities,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: jF.entityGrids,
          visibility: FF,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), jF.shadowMask && vF.push({
        binding: fj.x,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), jF.sky && vF.push(... function() {
        const FF = GPUShaderStage.FRAGMENT,
          jF = fj.t;
        return [{
          binding: jF.uniform,
          visibility: FF,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * tp.floats
          }
        }, {
          binding: jF.cube,
          visibility: FF,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: jF.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }, ...cW()]
      }()), jF.noise && vF.push(... function() {
        const FF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: fj.m.texture,
          visibility: FF,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: fj.m.sampler,
          visibility: FF,
          sampler: {
            type: "filtering"
          }
        }]
      }()), jF.cells) {
      const FF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      vF.push({
        binding: Jt.k.texture,
        visibility: FF,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === jF.cells && vF.push({
        binding: Jt.k.reach.texture,
        visibility: FF,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    oF = FF.createBindGroupLayout({
      label: It(jF),
      entries: vF
    }), pF.set(HF, oF)
  }
  return oF
}

function Tt(FF) {
  return Mt(FF, Dt)
}

function Lt(FF, jF) {
  if (!jF) return !1;
  const pF = (0, aj.f)(FF);
  return !!pF && nH(pF, jF)
}

function xt(FF) {
  var jF;
  return !(null === (jF = (0, aj.f)(FF)) || void 0 === jF || !jF.sky)
}

function ft(FF) {
  var jF;
  return !(null === (jF = (0, aj.f)(FF)) || void 0 === jF || !jF.noise)
}

function Vt(FF) {
  const jF = (0, aj.f)(FF);
  return null !== jF && void 0 !== jF && jF.skyCellReach ? "reach" : !(null === jF || void 0 === jF || !jF.skyCells) && "tile"
}

function Et(FF, jF) {
  let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!yo(jF)) return [];
  return [Mt(FF, {
    depth: zo(jF.packVariant),
    sunShadow: Lt(jF.packVariant, pF),
    shadowMask: HF,
    sky: xt(jF.packVariant),
    noise: ft(jF.packVariant),
    cells: Vt(jF.packVariant)
  })]
}
class dt {
  constructor(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = FF, this.sunShadow = pF, this.sky = HF, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(fj.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = FF.createBuffer({
      label: "shader-pack-inputs",
      size: fj.f,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const oF = (0, fj.B)(jF);
    this.textures = FF.createBuffer({
      label: "shader-pack-textures",
      size: oF.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), FF.queue.writeBuffer(this.textures, 0, oF), this.bindGroup = FF.createBindGroup({
      label: "shader-pack-inputs",
      layout: Tt(FF),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: fj.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: fj.A,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(FF, jF, pF) {
    (0, fj.H)(this.data, {
      seconds: FF.seconds(),
      lit: pF,
      renderOffset: FF.renderOffset(),
      sunDirection: FF.sunDirection(),
      eyePosition: jF,
      shadowDirection: FF.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(FF, jF) {
    var pF;
    let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const tF = jF ? this.sunShadow : null;
    if ((jF || HF) && !tF) throw new Error("A shader pack program binds sun shadows on a page without them");
    const KF = oF ? this.sky : null;
    if (oF && !KF) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!FF && !tF && !KF && !vF && !WF) return this.bindGroup;
    FF && this.depthView !== FF && (this.depthView = FF, this.forgetGroups((FF => FF.depth))), HF && this.maskView !== HF && (this.maskView = HF, this.forgetGroups((FF => !!FF.shadowMask))), KF && this.skyVersion !== KF.version && (this.skyVersion = KF.version, this.forgetGroups((FF => !!FF.sky)));
    const zF = (FF ? 1 : 0) | (tF ? 2 : 0) | (HF ? 4 : 0) | (KF ? 8 : 0) | (vF ? 16 : 0) | (WF ? 32 : 0) | ("reach" === WF ? 64 : 0);
    let CF = null === (pF = this.partsBindGroups[zF]) || void 0 === pF ? void 0 : pF.group;
    if (!CF) {
      const jF = {
          depth: !!FF,
          sunShadow: !!tF,
          shadowMask: !!HF,
          sky: oF,
          noise: vF,
          cells: WF
        },
        pF = this.entries();
      if (FF && pF.push({
          binding: fj.q,
          resource: FF
        }), tF && pF.push(...tF.entries()), HF && pF.push({
          binding: fj.x,
          resource: HF
        }), KF && pF.push(...KF.entries()), vF) {
        const {
          view: FF,
          sampler: jF
        } = bt(this.device);
        pF.push({
          binding: fj.m.texture,
          resource: FF
        }, {
          binding: fj.m.sampler,
          resource: jF
        })
      }
      WF && pF.push({
        binding: Jt.k.texture,
        resource: Xt(this.device)
      }), "reach" === WF && pF.push({
        binding: Jt.k.reach.texture,
        resource: Qt(this.device)
      }), CF = this.device.createBindGroup({
        label: It(jF, !0),
        layout: Mt(this.device, jF),
        entries: pF
      }), this.partsBindGroups[zF] = {
        parts: jF,
        group: CF
      }
    }
    return CF
  }
  forgetGroups(FF) {
    for (const [jF, pF] of this.partsBindGroups.entries()) pF && FF(pF.parts) && (this.partsBindGroups[jF] = void 0)
  }
  bind(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    FF.setBindGroup(fj.e, this.bindGroupFor(jF, pF, HF, oF, vF, WF))
  }
}
const nt = {
  name: "earthSky",
  uniqueId: -1
};
class Bt {
  constructor(FF, jF, pF) {
    this.meshes = FF, this.device = jF, this.resources = pF, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new Zt, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  earthSkyProgramFor(FF) {
    const jF = this.plainEarthSky(FF);
    if (0 === this.skyPackVariant) return jF;
    const pF = this.skyPackVariant,
      HF = Nv(pF),
      oF = this.meshes.programOnce(HF, HF, {
        ...Dt,
        noise: ft(pF),
        cells: Vt(pF)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => FW(pF)));
    return oF && !oF.failed ? oF : jF
  }
  plainEarthSky(FF) {
    return FF ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", FW(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", FW(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const FF = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(Nv(this.skyPackVariant));
    return FF && !FF.failed ? FF.key : "earthSky"
  }
  pushEarthSky(FF, jF) {
    this.earthSkyLut ??= new kW(this.device, this.resources);
    const pF = this.meshes.lists.skyDraws[0],
      HF = pF && function(FF) {
        var jF;
        const pF = FF.material.model,
          HF = null === pF || void 0 === pF ? void 0 : pF.reflectionTexture,
          oF = null === (jF = FF.unit) || void 0 === jF ? void 0 : jF.owner;
        if (null === pF || void 0 === pF || !pF.stars || !HF || "cube" !== HF.source.kind || !HF.source.luminance || HF.invertZ || !oF) return !1;
        return function(FF) {
          for (let jF = 0; jF < 16; jF++)
            if (FF[jF] !== (jF % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(HF.matrix) && oF.infiniteDistance && function(FF) {
          const jF = FF[0];
          return jF > 0 && FF[5] === jF && FF[10] === jF && 0 === FF[1] && 0 === FF[2] && 0 === FF[4] && 0 === FF[6] && 0 === FF[8] && 0 === FF[9]
        }(oF.getWorldMatrix().m) && !(pF.fogEnabled && oF.applyFog)
      }(pF) ? pF : null;
    let oF = null;
    if (HF) {
      const FF = HF.material.model.reflectionTexture;
      oF = this.starsAt ??= {
        cube: FF,
        brightness: 0
      }, oF.cube = FF, oF.brightness = function(FF, jF) {
        var pF, HF;
        const oF = FF.material.model;
        return oF.reflectionTexture.level * jF * oF.alpha * (null !== (pF = null === (HF = FF.unit) || void 0 === HF ? void 0 : HF.owner.visibility) && void 0 !== pF ? pF : 1)
      }(HF, jF)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(FF, HF, oF);
    const vF = !!oF && oF.brightness > 0,
      WF = this.earthSkyDraw(this.earthSkyProgramFor(vF), FF, oF);
    if (!WF) return;
    this.placeEarthSky(WF, FF);
    const tF = this.meshes.compiling > 0 || !WF.inputs.pipeline;
    !vF && tF ? this.standIn(WF, this.plainEarthSky(!0), FF, oF) : tF && this.earthSkyStarless && this.standIn(WF, this.earthSkyStarless, FF, null), HF && this.meshes.lists.skyDraws.shift(), WF.warms = HF, this.meshes.lists.skyDraws.unshift(WF)
  }
  pushPackSky(FF, jF, pF) {
    const HF = this.earthSkyProgramFor(!1),
      oF = HF.program.material.slots.has(Qv),
      vF = jF && pF.brightness > 0 && oF ? this.starsProgram(!1) : null,
      WF = vF && this.earthSkyDraw(vF, FF, pF),
      tF = this.earthSkyDraw(HF, FF, null);
    if (!tF) return;
    const KF = this.plainEarthSky(!1),
      zF = HF !== KF && (this.meshes.compiling > 0 || !tF.inputs.pipeline || this.meshes.awaitsCells(HF));
    if (this.placeEarthSky(tF, FF), zF) {
      this.standIn(tF, KF, FF, null);
      const pF = jF ? this.plainEarthSky(!0) : this.earthSkyProgram;
      tF.whileCompiling && pF && this.standIn(tF.whileCompiling, pF, FF, null)
    }
    const CF = WF && this.earthSkyDraw(HF, FF, null, !0);
    CF && (CF.slotOffset = WF.slotOffset = tF.slotOffset, CF.whileCompiling = tF, CF.needs = WF, WF.whileCompiling = jF, WF.needs = CF, this.meshes.lists.skyDraws[0] = WF), this.meshes.lists.skyDraws.unshift(CF || tF), oF && this.pushSkyBodyCover(FF, HF, CF ? WF : null, pF)
  }
  pushSkyBodyCover(FF, jF, pF, HF) {
    const oF = this.skyBodyCover,
      vF = this.meshes.lists.skyDraws,
      WF = oF.Di(vF, this.meshes.meshSlots.data, this.meshes.view),
      tF = oF.sighted;
    if (!tF && !HF) return;
    if (this.coverProgram(jF), !WF) {
      if (tF && (oF.ahead = !0, oF.warming("ahead", jF, tF))) {
        if (oF.warmDraw(this.bodyCoverDraw(tF, tF.program, 2)), this.ringedProgram(tF)) {
          const vF = this.coverDraws(FF, jF, pF, HF, tF);
          oF.warm(pF ? vF : [vF[0], vF[2], vF[3]]), this.warmCoverGate(FF, jF, pF)
        }
        pF || this.warmDusk(FF, jF)
      }
      return
    }
    const KF = null !== pF && oF.opaque,
      zF = oF.warming(KF ? "once" : pF ? "pass" : "day", jF, WF);
    if (KF) {
      const tF = this.bodyCoverDraw(WF, WF.program, 2);
      return void(tF && (tF.count = 6, oF.setNight(vF, pF, WF, tF), zF && this.ringedProgram(WF) && (oF.warm(this.coverDraws(FF, jF, pF, HF, WF)), this.warmCoverGate(FF, jF, pF))))
    }
    const CF = this.coverDraws(FF, jF, pF, HF, WF),
      qF = CF[0],
      gF = CF[1],
      iF = CF[2],
      lF = CF[3];
    qF && iF && lF && (gF || !pF) && (qF.slotOffset = vF[0].slotOffset, gF && (gF.slotOffset = qF.slotOffset), oF.set(vF, qF, pF, gF, WF, iF, lF), zF && (oF.warmDraw(this.bodyCoverDraw(WF, WF.program, 2)), this.warmCoverGate(FF, jF, pF))), zF && !pF && (oF.ahead ||= !this.ringedProgram(WF), this.warmDusk(FF, jF))
  }
  warmCoverGate(FF, jF, pF) {
    const HF = this.coverProgram(jF);
    this.skyBodyCover.warmDraw(HF && this.earthSkyDraw(HF, FF, null, null === pF, this.skyBodyCover.cone.screen))
  }
  warmDusk(FF, jF) {
    const pF = this.skyBodyCover;
    pF.warmDraw(this.earthSkyDraw(this.starsProgram(!1), FF, null), pF.dusk), pF.warmDraw(this.earthSkyDraw(this.starsProgram(!0), FF, null, !1, pF.cone.screen), pF.dusk), pF.warmDraw(this.earthSkyDraw(jF, FF, null, !0), pF.dusk)
  }
  coverDraws(FF, jF, pF, HF, oF) {
    const vF = this.coverProgram(jF),
      WF = this.skyBodyCover.cone.screen,
      tF = this.coverMade;
    tF[0] = vF && this.earthSkyDraw(vF, FF, null, null !== pF, WF), tF[1] = pF && this.earthSkyDraw(this.starsProgram(!0), FF, HF, !1, WF);
    const KF = this.ringedProgram(oF);
    return tF[2] = KF && this.bodyCoverDraw(oF, KF, 0), tF[3] = KF && tF[2] && this.bodyCoverDraw(oF, KF, 1), tF
  }
  coverProgram(FF) {
    var jF;
    if ((null === (jF = this.covered) || void 0 === jF ? void 0 : jF[0]) !== FF) {
      const jF = this.meshes.programOnce(`${FF.key}-cover`, `${FF.key}-cover`, FF.packParts, "the sky's cover of the sun and moon", (() => FW(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [FF, jF], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(FF) {
    return FF ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", jW(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", jW(), "earthSky")
  }
  ringedProgram(FF) {
    const jF = this.ringedPrograms.get(FF.program);
    if (void 0 !== jF) return jF;
    const pF = this.meshes.drawDefines.drawStates.get(FF.unit);
    if (!pF) return null;
    const HF = pF.defines,
      oF = {
        ...HF,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      vF = HF.ALPHABLEND && !(HF.ALPHATEST || HF.VERTEXCOLOR || HF.INSTANCES || HF.PREMULTIPLYALPHA) ? this.meshes.programWithModel(pF.model, oF, gW(qW(oF))) : null;
    return this.ringedPrograms.set(FF.program, vF), vF
  }
  bodyCoverDraw(FF, jF, pF) {
    const HF = this.skyBodyCover.geometry,
      oF = FF.material.model,
      vF = this.meshes.modelInstance(oF, jF),
      WF = vF.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(FF.unit.owner.TE(), vF, oF, this.meshes.view),
      tF = 1 === pF ? this.skyBodyCover.secondKey(vF) : vF,
      KF = this.meshes.bindMaterial(vF, WF) && this.meshes.vertexInputs(tF, HF, "skyBodyCover", jF, HF),
      zF = this.resources.modelIndex(HF),
      CF = this.resources.gpuBuffer(zF);
    if (!KF || !CF) return null;
    const qF = this.meshes.makeDraw(jF, KF, function(FF) {
      let jF = lt.get(FF);
      if (!jF) {
        const pF = it("dst-alpha", "one-minus-dst-alpha");
        jF = [{
          ...FF,
          key: `${FF.key}|cover-body1`,
          blend: it("zero", "one"),
          blendAlpha: it("zero", "src-alpha")
        }, {
          ...FF,
          key: `${FF.key}|cover-body2`,
          blend: pF,
          blendAlpha: it("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...FF,
          key: `${FF.key}|cover-night`,
          blend: pF,
          blendAlpha: it("zero", "zero"),
          canvasAlphaOne: !0
        }], lt.set(FF, jF)
      }
      return jF
    }(FF.state)[pF], vF, 1);
    return qF.indexBuffer = CF, qF.indexFormat = this.resources.indexFormat(zF), qF.count = 30, qF.slotOffset = FF.slotOffset, qF
  }
  placeEarthSky(FF, jF) {
    this.earthSkyLut.update(FF.material.data, FF.material.buffer);
    const pF = UW(jF, this.meshes.view);
    FF.slotOffset = this.meshes.writeMeshSlot(pF, 1), FF.whileCompiling = null, FF.warms = null
  }
  standIn(FF, jF, pF, HF) {
    const oF = jF === FF.program ? null : this.earthSkyDraw(jF, pF, HF);
    oF && (oF.slotOffset = FF.slotOffset, oF.whileCompiling = oF.needs = oF.warms = null, FF.whileCompiling = oF)
  }
  earthSkyDraw(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const vF = HF ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let WF = vF.get(FF);
    WF || (WF = this.meshes.newMaterialInstance(nt, null, FF), WF.ubo.setTexture(Sv.name, this.earthSkyLut.handle), vF.set(FF, WF)), BW(WF.ubo, jF, this.meshes.view), oF && WF.ubo.updateFloatsFrom(Mv, oF, 0, 8), "earthSky" === FF.kind ? (WF.ubo.updateFloat("stars", pF ? pF.brightness : 0), WF.ubo.setTexture(Ov.name, pF ? pF.cube : this.noStarsCube())) : (AW(WF.ubo, this.meshes.view), WF.ubo.updateFloat(Qv, HF ? 1 : 0));
    const tF = this.meshes.vertexInputs(WF, nt, "earthSky", FF, null);
    if (FF.failed || !tF || !this.meshes.bindMaterial(WF, !1)) return null;
    let KF = tF.state;
    if (!KF)
      if (KF = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), FF === this.earthSkyStarsOnly || FF === this.earthSkyStarsCover) {
        const {
          color: jF,
          alpha: pF
        } = FF === this.earthSkyStarsOnly ? pW : st;
        KF = {
          ...KF,
          key: `${KF.key}|stars`,
          blend: jF,
          blendAlpha: pF
        }
      } else HF && (KF = {
        ...KF,
        key: `${KF.key}|open`,
        gateOpen: !0
      });
    const zF = this.meshes.makeDraw(FF, tF, KF, WF, 1);
    return zF.count = Rv.length, zF
  }
  noStarsCube() {
    if (!this.noStars) {
      const FF = "earth-sky-no-stars",
        jF = this.device.createTexture({
          label: FF,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: jF.createView({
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
const At = "sky-cells",
  Ut = new WeakMap;

function et(FF, jF) {
  return FF.createBindGroupLayout({
    label: At,
    entries: jF
  })
}
class Gt {
  constructor(FF) {
    this.device = FF, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const jF = GPUShaderStage.COMPUTE,
      {
        out: pF
      } = Jt.k.bindings,
      HF = et(FF, [{
        binding: pF,
        visibility: jF,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      oF = et(FF, [{
        binding: fj.c,
        visibility: jF,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: fj.m.texture,
        visibility: jF,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: fj.m.sampler,
        visibility: jF,
        sampler: {
          type: "filtering"
        }
      }]),
      vF = et(FF, []);
    this.layout = FF.createPipelineLayout({
      label: At,
      bindGroupLayouts: [HF, vF, vF, oF]
    });
    const WF = FF.createBuffer({
        label: At,
        size: fj.f,
        usage: GPUBufferUsage.UNIFORM
      }),
      tF = bt(FF);
    this.groups = {
      own: FF.createBindGroup({
        label: At,
        layout: HF,
        entries: [{
          binding: pF,
          resource: Xt(FF)
        }]
      }),
      empty: FF.createBindGroup({
        label: At,
        layout: vF,
        entries: []
      }),
      pack: FF.createBindGroup({
        label: At,
        layout: oF,
        entries: [{
          binding: fj.c,
          resource: {
            buffer: WF
          }
        }, {
          binding: fj.m.texture,
          resource: tF.view
        }, {
          binding: fj.m.sampler,
          resource: tF.sampler
        }]
      })
    }
  }
  update(FF) {
    var jF, pF;
    const HF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.skyCellsCodeId()) && void 0 !== jF ? jF : 0;
    this.readsReach = 0 !== HF && !0 === (null === FF || void 0 === FF ? void 0 : FF.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), HF !== this.codeId && (this.codeId = HF, this.pipeline = null, this.failed = !1, 0 === HF || this.baked || this.build(HF));
    const oF = this.baked ? null : this.pipeline;
    (oF || (this.baked || this.failed) && this.reachDue && null !== (pF = this.reach) && void 0 !== pF && pF.pipeline) && this.submit(oF), Ut.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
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
    var jF;
    const {
      own: pF,
      empty: HF,
      pack: oF
    } = this.groups, vF = this.device.createCommandEncoder({
      label: At
    }), WF = vF.beginComputePass({
      label: At
    });
    FF && (WF.setPipeline(FF), WF.setBindGroup(0, pF), WF.setBindGroup(1, HF), WF.setBindGroup(2, HF), WF.setBindGroup(fj.e, oF), WF.dispatchWorkgroups(Jt.k.workgroups, Jt.k.workgroups), this.tile = this.codeId);
    const tF = this.reachDue ? null === (jF = this.reach) || void 0 === jF ? void 0 : jF.pipeline : null;
    tF && (WF.setPipeline(tF), WF.setBindGroup(0, this.reach.group), WF.dispatchWorkgroups(Jt.k.reach.workgroups, Jt.k.reach.workgroups), this.reached = this.tile), WF.end(), this.device.queue.submit([vF.finish()])
  }
  build(FF) {
    const jF = (0, aj.f)(FF).code,
      pF = this.device.createShaderModule({
        label: At,
        code: (0, fj.D)() + jF + Jt.e
      }),
      HF = Jt.k.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${At}-${HF}`,
      layout: this.layout,
      compute: {
        module: pF,
        entryPoint: HF
      }
    }).then((jF => {
      this.codeId === FF && (this.pipeline = jF)
    }), (jF => {
      this.codeId === FF && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", jF), Cj(this.device, "mesh", At, jF))
    }))
  }
  buildReach() {
    const {
      bindings: FF,
      entry: jF
    } = Jt.k.reach, pF = GPUShaderStage.COMPUTE, HF = et(this.device, [{
      binding: FF.values,
      visibility: pF,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: FF.out,
      visibility: pF,
      storageTexture: {
        access: "write-only",
        format: Jt.k.reach.format
      }
    }]), oF = [{
      binding: FF.values,
      resource: Xt(this.device)
    }, {
      binding: FF.out,
      resource: Qt(this.device)
    }], vF = {
      group: this.device.createBindGroup({
        label: At,
        layout: HF,
        entries: oF
      }),
      pipeline: null,
      failed: !1
    }, WF = this.device.createShaderModule({
      label: `${At}-reach`,
      code: Jt.h
    }), tF = this.device.createPipelineLayout({
      label: `${At}-reach`,
      bindGroupLayouts: [HF]
    });
    return this.device.createComputePipelineAsync({
      label: `${At}-${jF}`,
      layout: tF,
      compute: {
        module: WF,
        entryPoint: jF
      }
    }).then((FF => {
      vF.pipeline = FF
    }), (FF => {
      vF.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", FF), Cj(this.device, "mesh", `${At}-reach`, FF)
    })), vF
  }
}
const St = 64;
class wt {
  constructor(FF, jF, pF, HF) {
    this.device = FF, this.layout = jF, this.frameBuffer = pF, this.label = HF, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(FF) {
    if (FF * St <= this.data.length) return !1;
    let jF = 2 * this.data.length;
    for (; FF * St > jF;) jF *= 2;
    const pF = new Float32Array(jF);
    return pF.set(this.data), this.data = pF, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const oF = this.data,
      vF = FF * St;
    let WF = oF[vF + 16] !== pF;
    for (let tF = 0; tF < 16 && !WF; tF++) WF = oF[vF + tF] !== jF[HF + tF];
    if (WF) {
      for (let FF = 0; FF < 16; FF++) oF[vF + FF] = jF[HF + FF];
      oF[vF + 16] = pF
    }
    return WF
  }
  upload(FF, jF) {
    this.device.queue.writeBuffer(this.buffer, FF * co, this.data, FF * St, (jF - FF) * St)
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

function ct(FF) {
  return FF.gpu[mF.e.lite] ??= FF.materials.map(((jF, pF) => ({
    parts: FF,
    range: pF,
    owner: FF.owner
  })))
}

function ut(FF) {
  var jF, pF, HF;
  return null !== (jF = null !== (pF = null === (HF = FF.parts.materials[FF.range]) || void 0 === HF ? void 0 : HF.mirror) && void 0 !== pF ? pF : FF.owner.material) && void 0 !== jF ? jF : null
}
const rt = ["opaque", "alphaTest", "transparent", "text"];

function kt(FF) {
  for (const jF of rt) FF[jF].units.length = 0, FF[jF].rows.length = 0
}
class Pt {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Lj.d)("Lite: ")
  }
  attach(FF, jF) {
    this.model = FF, this.mirror = jF
  }
  get worlds() {
    return this.model.nodes.fq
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
    for (const [jF, pF] of this.groups)
      for (const HF of rt)
        for (const oF of pF[HF].units) FF(oF.owner, "text" === HF ? "transparent" : HF, jF)
  }
  select(FF, jF) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(kt);
    const {
      model: pF,
      mirror: HF
    } = this;
    if (!pF || !HF || !FF) return;
    this.rows.length < pF.nodes.Nq && (this.rows = new Int32Array(pF.nodes.Nq));
    const oF = this.rows,
      vF = pF.meshes;
    for (let tF = 0; tF < vF.looseCount; tF++) {
      const FF = vF.loose[tF],
        pF = HF.nodes[FF];
      pF && !pF.isBlocked && pF.isEnabled() && !pF.Xq.hasAZeroComponent && vF.selects(FF, jF.frustum) && (this.activate(pF, FF), this.selectedCount++)
    }
    const WF = vF.selectTextPlanes(jF.frustum, oF);
    for (let tF = 0; tF < WF; tF++) {
      const jF = oF[tF],
        vF = HF.nodes[jF],
        WF = pF.meshes.parts[jF];
      if (!vF.isVisible || !(vF.visibility > 0) || 0 === (vF.layerMask & FF.layerMask) || !WF) continue;
      const KF = this.groupOf(pF.meshes.layer[jF]).text;
      for (const FF of ct(WF)) KF.units.push(FF), KF.rows.push(jF);
      this.selectedCount++
    }
  }
  instanceBatch(FF) {
    const jF = this.batchOf(FF);
    return jF.dispatched || (jF.dispatched = jF.renderSelf = !0, jF.row = this.rowOf(FF)), jF
  }
  rowOf(FF) {
    return FF.row
  }
  activate(FF, jF) {
    if (!FF.uE) {
      const pF = FF;
      if (pF.BKF) {
        const FF = this.batchOf(pF);
        FF.dispatched = !0, FF.renderSelf = !0, FF.row = jF
      }
      return void this.dispatch(pF, jF, jF)
    }
    const pF = FF,
      HF = pF.AKF;
    if (HF._getWorldMatrixDeterminant() >= 0 !== pF._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${HF.name}`, `A mirrored InstancedMesh of ${HF.name} is not drawn yet`);
    const oF = this.batchOf(HF);
    oF.instances.push(pF), oF.rows.push(jF), oF.dispatched || (oF.dispatched = !0, this.dispatch(HF, jF, this.rowOf(HF)))
  }
  batchOf(FF) {
    let jF = this.batches.get(FF);
    return jF || (jF = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(FF, jF)), jF.frame !== this.frame && (jF.frame = this.frame, jF.dispatched = !1, jF.renderSelf = !1, jF.instances.length = 0, jF.rows.length = 0), jF
  }
  dispatch(FF, jF, pF) {
    const {
      layer: HF,
      parts: oF
    } = this.model.meshes;
    if (!oF[jF]) return;
    const vF = this.groupOf(HF[jF]),
      WF = FF;
    for (const tF of ct(oF[jF])) {
      const FF = ut(tF);
      if (!FF) continue;
      const jF = FF.needAlphaBlendingForMesh(WF) ? vF.transparent : FF.needAlphaTestingForMesh(WF) ? vF.alphaTest : vF.opaque;
      jF.units.push(tF), jF.rows.push(pF)
    }
  }
  groupOf(FF) {
    let jF = this.groups.get(FF);
    return jF || (jF = {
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
    }, this.groups.set(FF, jF)), jF
  }
}

function Nt(FF) {
  FF.opaque.length = 0, FF.transparent.length = 0
}
class FK {
  constructor() {
    this.dz = new Map, this.enabled = [], this.groups = new Map, this.Wq = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(FF) {
    if (this.dz.has(FF)) return;
    const jF = {
      mesh: FF,
      observer: FF.onEffectiveEnabledStateChangedObservable.add((FF => {
        this.gR(jF, FF)
      })),
      index: -1,
      steady: null
    };
    this.dz.set(FF, jF), this.gR(jF, FF.isEnabled())
  }
  remove(FF) {
    const jF = this.dz.get(FF);
    jF && (jF.observer.remove(!0), this.gR(jF, !1), this.dz.delete(FF))
  }
  dropSteady() {
    for (const FF of this.dz.values()) FF.steady = null
  }
  base(FF) {
    return this.dz.get(FF)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      dz: this.dz.size
    }
  }
  forEachSelected(FF) {
    for (const [jF, pF] of this.groups) {
      for (const HF of pF.opaque) FF(HF.owner, "opaque", jF);
      for (const HF of pF.transparent) FF(HF.owner, "transparent", jF)
    }
    for (const jF of this.Wq) FF(jF.mesh, "opaque", 0)
  }
  group(FF) {
    return this.groups.get(FF)
  }
  forEachGroup(FF) {
    this.groups.forEach(FF)
  }
  select(FF, jF) {
    if (this.drawn = 0, this.selected = 0, this.Wq.length = 0, this.groups.forEach(Nt), !FF) return;
    const pF = this.enabled;
    for (let HF = 0; HF < pF.length; HF++) {
      const oF = pF[HF];
      if (oF.steady && jF(oF, FF)) {
        this.selected++, this.Wq.push(oF);
        continue
      }
      const vF = oF.mesh;
      if (vF.isBlocked || vF.Xq.hasAZeroComponent) continue;
      if (!vF.isVisible || vF.visibility <= 0 || 0 === (vF.layerMask & FF.layerMask)) continue;
      if (vF.BKF) {
        this.warned.has(vF.name) || (this.warned.add(vF.name), console.warn(`Lite: thin instance base ${vF.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: WF
      } = vF;
      if (!WF) continue;
      vF.computeWorldMatrix(), this.selected++;
      const tF = this.listsFor(vF.renderingGroupId);
      for (const FF of ct(WF)) {
        const jF = ut(FF);
        jF && (jF.needAlphaBlendingForMesh(vF) ? tF.transparent.push(FF) : tF.opaque.push(FF))
      }
    }
  }
  gR(FF, jF) {
    if (jF === FF.index >= 0) return;
    FF.steady = null;
    const pF = this.enabled;
    if (jF) FF.index = pF.length, pF.push(FF);
    else {
      const jF = pF.pop();
      jF !== FF && (pF[FF.index] = jF, jF.index = FF.index), FF.index = -1
    }
  }
  listsFor(FF) {
    let jF = this.groups.get(FF);
    return jF || (jF = {
      opaque: [],
      transparent: []
    }, this.groups.set(FF, jF)), jF
  }
}
var jK = pF(42165);
class pK {
  constructor() {
    this.bundle = null, this.stale = !0, this.dz = new Set
  }
}
class HK {
  constructor(FF, jF, pF) {
    this.device = FF, this.slots = jF, this.host = pF, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new pK, this.KV = new pK, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new HW, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = FF => {
      FF.seen !== this.frame && (FF.draw && (FF.draw = null, this.args[5 * FF.slot + 1] = 0, this.argsDirty = !0, this.KV.stale ||= FF.KV), this.frame - FF.seen > 120 && (this.records.delete(FF.unit), this.freeSlots.push(FF.slot), FF.recorded && (this.bundleOf(FF).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(FF) {
      var jF, pF;
      let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (jF = null === (pF = globalThis.navigator) || void 0 === pF ? void 0 : pF.userAgent) && void 0 !== jF ? jF : "";
      const oF = FF.adapterInfo;
      return "intel" === (null === oF || void 0 === oF ? void 0 : oF.vendor) && "gen-12lp" === oF.architecture && HF.includes("Windows")
    }(FF), (0, jK.L)(this.direct)
  }
  pY() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, jK.L)(this.directThisFrame)
  }
  add(FF, jF, pF, HF) {
    let oF = this.records.get(FF);
    return oF || (oF = this.createRecord(FF), this.records.set(FF, oF)), oF.recorded && vK(oF, jF) || (this.bundleOf(oF).stale = !0), this.place(oF, jF, pF, HF), oF
  }
  bundleOf(FF) {
    return FF.KV ? this.KV : this.main
  }
  addAgain(FF, jF, pF, HF) {
    FF.recorded || (this.bundleOf(FF).stale = !0), this.place(FF, jF, pF, HF)
  }
  place(FF, jF, pF, HF) {
    FF.seen = this.frame, FF.KV && null === FF.draw && (this.KV.stale = !0), FF.draw = jF, this.drawn++, pF && this.slots.write(FF.slot, pF, HF) && (this.slotsFrom = Math.min(this.slotsFrom, FF.slot), this.slotsTo = Math.max(this.slotsTo, FF.slot));
    const oF = this.args,
      vF = 5 * FF.slot;
    oF[vF] === jF.count && oF[vF + 1] === jF.instances && oF[vF + 2] === jF.first || (oF[vF] = jF.count, oF[vF + 1] = jF.instances, oF[vF + 2] = jF.first, this.argsDirty = !0, this.KV.stale ||= FF.KV)
  }
  Yq() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(FF) {
    for (const jF of this.records.values()) jF.draw && jF.seen === this.frame && !jF.KV && FF(jF.draw, this.slots.data, jF.slot * co / 4)
  }
  resourceDestroyed(FF) {
    this.main.stale ||= this.main.dz.has(FF), this.KV.stale ||= this.KV.dz.has(FF)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.KV.stale = !0
  }
  execute(FF, jF, pF) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(FF, jF, pF, "direct"), this.drawn;
    const HF = this.host.sceneGroup(jF);
    if (!HF) return this.main.bundle = null, this.KV.bundle = null, this.recordedSceneGroup = null, this.encode(FF, jF, pF, "direct"), this.drawn;
    this.recordedTarget === pF && this.recordedSceneGroup === HF || (this.recordedTarget = pF, this.recordedSceneGroup = HF, this.main.stale = !0, this.KV.stale = !0);
    const oF = this.main,
      vF = this.KV;
    let WF = !1;
    !oF.stale && oF.bundle || (oF.bundle = this.record(jF, pF, HF, "indirect"), WF = !0);
    const tF = (0, jK.m)();
    return (vF.stale || this.rangedEpoch !== tF) && (this.rangedEpoch = tF, vF.bundle = this.drawsRanged() ? this.record(jF, pF, HF, "KV") : this.noRangedBundle(), WF = !0), WF && (this.bundles = vF.bundle ? [oF.bundle, vF.bundle] : [oF.bundle]), FF.executeBundles(this.bundles), FF.setBindGroup(0, HF), this.drawn
  }
  record(FF, jF, pF, HF) {
    const oF = this.device.createRenderBundleEncoder({
      label: "KV" === HF ? "thin-bases-ranged" : "thin-bases",
      colorFormats: FF._colorFormat ? [FF._colorFormat] : [],
      depthStencilFormat: FF._depthStencilFormat,
      sampleCount: FF._sampleCount
    });
    return oF.setBindGroup(0, pF), this.encode(oF, FF, jF, HF), oF.finish()
  }
  noRangedBundle() {
    for (const FF of this.records.values()) FF.KV && (FF.recorded = !1);
    return this.KV.dz.clear(), this.KV.stale = !1, null
  }
  drawsRanged() {
    for (const FF of this.records.values())
      if (FF.KV && FF.draw) return !0;
    return !1
  }
  encode(FF, jF, pF, HF) {
    const oF = [];
    for (const KF of this.records.values()) "direct" !== HF && KF.KV !== ("KV" === HF) || (KF.recorded = !1, KF.draw && oF.push(KF));
    oF.sort(WK);
    const vF = "direct" === HF ? null : "KV" === HF ? this.KV : this.main;
    null === vF || void 0 === vF || vF.dz.clear(), this.binder.reset();
    let WF = !1;
    for (const KF of oF) {
      var tF;
      const oF = KF.draw,
        zF = this.host.pipelineFor(oF, jF, pF);
      if (!zF) {
        this.host.pipelineCompiling(oF, pF) ? WF = !0 : vF && this.keep(KF, oF, vF.dz);
        continue
      }
      let CF;
      if (KF.KV && "indirect" !== HF) {
        const FF = KF.unit.owner;
        CF = "direct" === HF && (0, jK.x)(FF) || (0, jK.q)(FF) || void 0
      }
      if (vF && this.keep(KF, oF, vF.dz), 0 === (null === (tF = CF) || void 0 === tF ? void 0 : tF.count)) continue;
      this.binder.bind(FF, oF, zF, this.slots.bindGroup, KF.slot * co);
      const qF = 5 * KF.slot;
      if ("indirect" === HF) {
        oF.indexBuffer ? FF.drawIndexedIndirect(this.argsBuffer, 4 * qF) : FF.drawIndirect(this.argsBuffer, 4 * qF);
        continue
      }
      const gF = this.args;
      CF ? oK(FF, null !== oF.indexBuffer, gF, qF, CF) : oF.indexBuffer ? FF.drawIndexed(gF[qF], gF[qF + 1], gF[qF + 2], 0, 0) : FF.draw(gF[qF], gF[qF + 1], gF[qF + 2], 0)
    }
    vF && (vF.stale = WF)
  }
  keep(FF, jF, pF) {
    FF.recorded = !0, FF.pipelineKey = jF.pipelineKey, FF.materialGroup = jF.material.bindGroup, FF.vertexBuffers.length = 0, FF.vertexBuffers.push(...jF.vertexBuffers), FF.vertexOffsets = jF.vertexOffsets, FF.indexBuffer = jF.indexBuffer, FF.indexFormat = jF.indexFormat;
    for (const HF of jF.vertexBuffers) pF.add(HF);
    jF.indexBuffer && pF.add(jF.indexBuffer), pF.add(jF.material.buffer);
    for (const HF of jF.material.bound) HF && pF.add(HF)
  }
  createRecord(FF) {
    let jF = this.freeSlots.pop();
    return void 0 === jF && (jF = this.slotCount++, this.grow()), {
      unit: FF,
      slot: jF,
      KV: void 0 !== (0, jK.q)(FF.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.KV.stale = !0), 5 * this.slotCount > this.args.length) {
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

function oK(FF, jF, pF, HF, oF) {
  const vF = pF[HF + 1],
    WF = oF.data;
  for (let tF = 0; tF < oF.count; tF++) {
    const oF = Math.min(WF[2 * tF], vF),
      KF = Math.min(WF[2 * tF + 1], vF - oF);
    0 !== KF && (jF ? FF.drawIndexed(pF[HF], KF, pF[HF + 2], 0, oF) : FF.draw(pF[HF], KF, pF[HF + 2], oF))
  }
}

function vK(FF, jF) {
  if (FF.pipelineKey !== jF.pipelineKey || FF.materialGroup !== jF.material.bindGroup || FF.indexBuffer !== jF.indexBuffer || FF.indexFormat !== jF.indexFormat || FF.vertexOffsets !== jF.vertexOffsets || FF.vertexBuffers.length !== jF.vertexBuffers.length) return !1;
  for (let pF = 0; pF < FF.vertexBuffers.length; pF++)
    if (FF.vertexBuffers[pF] !== jF.vertexBuffers[pF]) return !1;
  return !0
}

function WK(FF, jF) {
  return vW(FF.draw, jF.draw)
}

function tK(FF, jF, pF) {
  if (FF.gpuVersion === jF.gpuBuffersVersion) return !0;
  let HF;
  do {
    if (HF = jF.gpuBuffersVersion, !KK(FF, jF, pF)) return !1
  } while (jF.gpuBuffersVersion !== HF);
  return FF.gpuVersion = HF, FF.fitInstances = 0, !0
}

function KK(FF, jF, pF) {
  let HF = null;
  for (let vF = 0; vF < FF.slotData.length; vF++) {
    var oF;
    const WF = FF.slotData[vF],
      tF = WF ? jF.gpuBuffer(WF) : pF;
    if (!tF) return !1;
    WF && FF.layout.instanceEnds[vF] < 0 && jF.cover(WF, Number.POSITIVE_INFINITY), FF.buffers[vF] = tF;
    const KF = FF.mjF[vF] + (WF ? jF.gpuOffset(WF) : 0);
    KF !== (null !== (oF = HF) && void 0 !== oF ? oF : FF.offsets)[vF] && (HF ??= FF.offsets.slice(), HF[vF] = KF), FF.ends[vF] = WF ? jF.gpuEnd(WF) : tF.size
  }
  return HF && (FF.offsets = HF), !0
}

function zK(FF, jF, pF, HF) {
  if (jF <= FF.fitInstances) return null;
  const {
    layout: oF,
    ends: vF,
    offsets: WF,
    slotData: tF,
    mjF: KF
  } = FF;
  let zF = !1;
  for (let CF = 0; CF < oF.buffers.length; CF++) {
    const FF = oF.instanceEnds[CF];
    if (FF < 0) continue;
    const HF = (jF - 1) * oF.buffers[CF].arrayStride + FF;
    if (vF[CF] - WF[CF] < HF) return {
      index: CF,
      needed: HF
    };
    const qF = tF[CF];
    qF && pF.cover(qF, KF[CF] + HF) && (zF = !0)
  }
  return zF && tK(FF, pF, HF), FF.fitInstances = jF, null
}
var CK = pF(40150),
  qK = pF(40173);
const gK = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  iK = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  lK = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  sK = "atlasIdxIn",
  ZK = `((vertexInputs.aPackedLightLevels >> 16u) | ${Tj.e.placed}u)`,
  yK = "u32(vertexInputs.aShaderPackItem.x)",
  JK = `${Tj.e.lifeform}u`;

function RK(FF) {
  return "item" === FF.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const DK = "bloxdSpEnchant",
  hK = "floor(finalWorld[3].xyz)";

function bK(FF, jF, pF) {
  return "placed" === jF.kind && FF.reads[pF].includes("bloxdFragmentBlockPosition")
}

function OK(FF, jF) {
  let [pF, HF] = FF;
  return pF === jF.point && HF === jF.code
}

function YK(FF, jF) {
  var pF;
  return null === (pF = FF.find((FF => FF[jF]))) || void 0 === pF ? void 0 : pF[jF]
}

function XK(FF, jF) {
  const pF = YK(FF, "texture"),
    HF = YK(FF, "enchantTier"),
    oF = YK(FF, "glow"),
    vF = YK(FF, "overlay"),
    WF = vF ? jF.filter((FF => OK(FF, vF))).length : 0;
  return vF && 1 === WF ? {
    texture: pF,
    overlay: vF,
    enchantTier: HF,
    glow: oF
  } : {
    texture: pF,
    enchantTier: HF,
    glow: oF
  }
}

function QK(FF) {
  if ("item" === FF.kind) {
    return {
      vertexFlags: `(${yK} & 0xffffu)`,
      varying: "vPackItem",
      value: yK,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return FF.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: ZK,
    varying: "vPackFlags",
    value: ZK,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function mK(FF) {
  return "lifeform" === FF.kind ? JK : "0u"
}

function IK(FF) {
  return !!FF.BLOXD_PLUGIN_ENCHANTMENT
}

function MK(FF, jF) {
  const {
    enchantTier: pF
  } = jF;
  return pF && IK(jF.defines) && "lifeform" === jF.kind && VK(FF, "enchantTier") ? pF : null
}

function TK(FF, jF) {
  return IK(jF.defines) && VK(FF, "enchantSpeed")
}

function LK(FF) {
  const {
    overlay: jF,
    defines: pF
  } = FF;
  if (!jF || !pF.DIFFUSE) return null;
  const HF = pF.VERTEXCOLOR || pF.INSTANCESCOLOR && pF.INSTANCES;
  return `vec4f(${jF.colour}.rgb * uniforms.vDiffuseInfos.y${HF?" * fragmentInputs.vColor.rgb":""}, ${jF.colour}.a)`
}
const xK = "fragmentInputs.vPackTexture";

function fK(FF) {
  const {
    atlas: jF,
    defines: pF,
    texture: HF
  } = FF;
  if (jF || !pF.DIFFUSE) return null;
  if (HF) return {
    texture: "diffuseSampler",
    ...HF
  };
  const oF = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===pF.DIFFUSEDIRECTUV?"vMainUV1":2===pF.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== FF.kind) return oF;
  if (!pF.BLOXD_PLUGIN_ANIMATED) return {
    ...oF,
    id: xK
  };
  const vF = bF.c.WGSL,
    WF = (0, bF.Ab)(vF, "uAnimStatesNum"),
    tF = (0, bF.$)(vF, (0, CK.e)(vF), WF),
    KF = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${WF})`,
    layers: [tF],
    uv: `vec2f(${KF}.x, ${KF}.y * ${WF} - ${tF})`,
    levelUv: KF,
    id: xK
  }
}

function aK(FF, jF) {
  return "box" === jF.kind && !!FF.hooks.surface && null !== fK(jF)
}

function VK(FF, jF) {
  return FF.reads.fragment.includes(jF)
}

function EK(FF) {
  return !!FF.BLOXD_LIGHTING && !FF.BLOXD_UNLIT
}

function dK(FF, jF, pF, HF) {
  const oF = FF.filter((FF => {
    let [pF, HF] = FF;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === pF && HF === jF
  }));
  if (1 !== oF.length) throw new Error(`A model program for shader packs has ${0===oF.length?"no":"more than one"} ${HF} code before fog (lite/modelShaderPack.ts)`);
  return FF.map((FF => FF === oF[0] ? [FF[0], pF] : FF))
}

function nK(FF, jF, pF, HF) {
  const {
    hooks: oF
  } = FF, {
    kind: vF,
    defines: WF
  } = jF, tF = [...pF];
  var KF;
  jF.atlas && oF.surface && tF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", cH(sK)]), "item" === vF && tF.push(["CUSTOM_VERTEX_DEFINITIONS", (0, bF.e)(bF.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), aK(FF, jF) && tF.push(["CUSTOM_VERTEX_DEFINITIONS", (0, bF.e)(bF.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (KF = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${GH}[min(u32(${KF}) - 1u, arrayLength(&${GH}) - 1u)], ${KF} > 0.5);\n`)]);
  const zF = QK(jF);
  zF && (oF.surface || oF.light) && tF.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${zF.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${zF.varying} = ${zF.value};`]);
  let CF = HF;
  if (bK(FF, jF, "fragment") && (tF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${hK});`]), CF = [...CF, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), VK(FF, "localPosition") && tF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${RK(jF)};`]), IK(WF) && oF.surface) {
    TK(FF, jF) && tF.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const pF = MK(FF, jF);
    pF && tF.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${pF});`]);
    const HF = (0, bF.mb)(bF.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    CF = [...dK(CF, (0, qK.k)(bF.c.WGSL), HF, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, qK.e)(DK)]]
  }
  const {
    overlay: qF
  } = jF;
  qF && LK(jF) && oF.surface && (CF = CF.filter((FF => !OK(FF, qF))));
  const gF = oF.light ? function(FF) {
    return "placed" === FF.kind ? {
      name: "terrain",
      engine: (0, Xp.U)(bF.c.WGSL),
      pack: (0, Xp.ob)(bF.c.WGSL)
    } : FF.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Xp.M)(bF.c.WGSL),
      pack: (0, Xp.jb)(bF.c.WGSL)
    } : null
  }(jF) : null;
  if (gF && (CF = dK(CF, gF.engine, gF.pack, `${gF.name} light`), "placed" !== vF && EK(WF))) {
    const FF = WF.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, bF.Ab)(bF.c.WGSL, "uEntityLightLevels") : (0, bF.Fb)(bF.c.WGSL, "aLightLevels");
    tF.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Xp.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Xp.lb)(bF.c.WGSL, FF)])
  }
  return {
    vertexCode: tF,
    fragmentCode: CF
  }
}

function BK(FF, jF, pF, HF) {
  return EH(FF, jF, pF, HF, "model")
}
const AK = "\t@builtin(position) position: vec4f,\n";

function UK(FF, jF) {
  const pF = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(FF)[0];
  return `${pF}${jF}${FF.slice(pF.length)}`
}

function eK(FF, jF, pF) {
  let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: oF
  } = jF, vF = nH(jF, HF), {
    kind: WF,
    defines: tF
  } = pF, KF = function(FF, jF) {
    var pF, HF, oF, vF;
    const {
      defines: WF
    } = jF, tF = QK(jF), KF = !!WF.FOG, zF = IK(WF), CF = null !== (pF = null === tF || void 0 === tF ? void 0 : tF.enchantTier) && void 0 !== pF ? pF : MK(FF, jF) ? "fragmentInputs.vPackEnchantTier" : "0u", qF = "lifeform" === jF.kind && !WF.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (HF = null === tF || void 0 === tF ? void 0 : tF.vertexFlags) && void 0 !== HF ? HF : mK(jF),
      vertexLocalPosition: RK(jF),
      flags: null !== (oF = null === tF || void 0 === tF ? void 0 : tF.flags) && void 0 !== oF ? oF : mK(jF),
      normal: "normalW",
      alpha: qF ? "alpha * baseColor.a" : "alpha",
      alphaOut: qF ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: KF ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: KF ? "1.0 - fog" : "0.0",
      enchantTier: CF,
      enchantColour: zF ? `${DK}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: TK(FF, jF) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: VK(FF, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: LK(jF),
      glow: null !== (vF = jF.glow) && void 0 !== vF ? vF : null
    }
  }(jF, pF), zF = FF.material.slots.has("uAnimDataPerTex"), CF = FF.textures.filter((FF => /^textureAtlas\d+$/.test(FF.name))).length, qF = pF.atlas && CF > 0 ? {
    count: CF,
    layers: pF.atlas.layers,
    width: pF.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: zF ? (jF, pF) => ao(jF, pF, function(FF) {
      const jF = FF.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        Mq: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: FF => `uniforms.uAnimDataPerTex[${FF}]${jF}`
      }
    }(FF)) : null,
    ownLayer: zF && jF.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, gF = "placed" === WF ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", iF = null !== qF && void 0 !== qF ? qF : fK(pF), lF = function(FF, pF, HF) {
    let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const vF = `${AH(jF,pF)}${Dp(jF.sky,HF,jF.stars)}${oF}${rH(FF,jF.code)}`;
    return `${(0,fj.D)()}${vF}${fH}${gF}${jF.code}`
  };
  let {
    vertex: sF,
    fragment: ZF
  } = FF;
  null !== qF && void 0 !== qF && qF.ownLayer && (sF = BK(sF, cH(sK).trim(), cH(sK, !0).trim(), "texture word"));
  const yF = NH(oF, KF);
  if (yF) {
    const FF = bK(jF, pF, "vertex") ? `\tbloxdSpCell = ${hK};\n` : "";
    sF = BK(sF, gK, `${FF}${yF.slice(1)}${gK}`, "vertex")
  }
  const JF = `${Jp(jF.sky,"input.position.xy")}${UH(jF,vF,function(FF,jF){return jF.TWOSIDEDLIGHTING?FF:`select(-(${FF}), ${FF}, fragmentInputs.frontFacing)`}(KF.normal,tF),KF.flags)}${Fo(oF,jF.strict,jF.program,iF,KF)}`;
  JF && (ZF = BK(ZF, iK, `${JF.slice(1)}${iK}`, "surface")), vF && jF.sunShadow && !tF.TWOSIDEDLIGHTING && (ZF = BK(ZF, AK, `${AK}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const RF = Ho(oF);
  if (RF) {
    const FF = po(oF, EK(tF), !0, KF);
    ZF = BK(ZF, lK, `${FF}${RF.slice(1)}${lK}`, "light")
  }
  const DF = aK(jF, pF) ? wH : "";
  return {
    ...FF,
    vertex: UK(sF, lF(qF, !1, !1, DF)),
    fragment: UK(ZF, lF(iF, vF, !0))
  }
}
class GK {
  constructor(FF, jF) {
    this.resources = FF, this.epoch = jF, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const FF of this.instances.values()) FF.released = !0, this.resources.destroyBuffer(FF.buffer);
    this.instances.clear()
  }
}

function SK(FF) {
  return FF.failed && null !== FF.packGroup
}
class wK {
  constructor(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new FK,
      oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Pt;
    this.device = FF, this.resources = jF, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.YjF = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new HW, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new XW((FF => this.modelSlot(FF).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Lj.d)("Lite: "), this.renderStates = new DW(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (FF, jF) => this.keepSteady(FF, jF), this.lists = void 0, this.slotCount = 0, this.YjF = HF, this.modelMeshes = oF, this.lists = new oW(oF, HF, this, this.warnOnce), this.earthSkyDraws = new Bt(this, FF, jF), this.drawDefines = new ZW(jF, this.warnOnce, ((FF, jF, pF) => this.programWithModel(FF, jF, pF)), SK), this.vertexLayouts = new MW(jF, FF.limits, this.warnOnce), this.sceneLayout = Oj(FF), this.frameLayout = FF.createBindGroupLayout({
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
    }), this.meshSlots = new wt(FF, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = FF.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new HK(FF, new wt(FF, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (FF, jF, pF) => this.pipelineFor(FF, jF, pF),
      pipelineCompiling: (FF, jF) => !FF.program.failed && !1 !== this.pipelines.get(`${FF.pipelineKey}|${jF}`),
      sceneGroup: FF => {
        const jF = pF(FF);
        return jF || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), jF
      }
    }), jF.onDestroy = FF => {
      this.thinBundle.resourceDestroyed(FF)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const oF = {
      order: FF,
      isTransparent: jF,
      _direct: !jF,
      bind: (FF, jF) => this.createBinding(oF, jF, pF, HF)
    };
    return oF
  }
  get pipelinesCompiling() {
    var FF;
    return this.compiling + (null !== (FF = this.skyCells) && void 0 !== FF && FF.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(FF) {
    var jF;
    null === (jF = this.earthSkyDraws.earthSkyLut) || void 0 === jF || jF.encode(FF)
  }
  prepare(FF, jF, pF) {
    var HF, oF, vF;
    let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = jF, this.drawDefines.view = jF, this.thinBundle.pY(), this.writeFrameUniforms();
    const tF = null !== (HF = null === WF || void 0 === WF ? void 0 : WF.defineFor("model")) && void 0 !== HF ? HF : 0;
    this.drawDefines.modelPackVariant = tF, this.earthSkyDraws.skyPackVariant = null !== (oF = null === WF || void 0 === WF ? void 0 : WF.defineFor("sky")) && void 0 !== oF ? oF : 0, !WF || 0 === tF && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new dt(this.device, WF.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(WF, jF.eye, WF.vZ()), this.refreshSkyPackGroups()), (0 !== (null !== (vF = null === WF || void 0 === WF ? void 0 : WF.skyCellsCodeId()) && void 0 !== vF ? vF : 0) || this.skyCells) && (this.skyCells ??= new Gt(this.device), this.skyCells.update(WF)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const KF = FF.activeCamera;
    this.YjF.select(KF, this.keepSteadyBase), this.modelMeshes.select(KF, jF), this.lists.collect(FF), pF && this.earthSkyDraws.pushEarthSky(pF, FF.iblIntensity), this.thinBundle.Yq(), this.uploadMeshSlots()
  }
  pushDraws(FF, jF, pF, HF, oF, vF) {
    let WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const tF = vF.length;
    for (let KF = 0; KF < pF; KF++) {
      const pF = jF[KF];
      let tF = this.retainedDraw(FF, pF, HF, oF);
      if (void 0 === tF && (tF = this.drawFor(FF, pF, HF, oF), this.retain(pF, tF)), tF) {
        const FF = pF.owner,
          jF = WF ? WF[KF] : -1;
        tF.slotOffset = jF < 0 ? this.writeMeshSlot(FF.getWorldMatrix().m, FF.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[jF], 16 * jF), vF.push(tF)
      }
    }
    return vF.length - tF
  }
  bundleDraws(FF, jF, pF) {
    let HF = 0;
    for (const oF of jF) {
      let jF = this.retainedDraw(FF, oF, pF, !1);
      const vF = void 0 !== jF;
      if (void 0 === jF && (jF = this.drawFor(FF, oF, pF, !1), this.retain(oF, jF)), jF) {
        const FF = oF.owner,
          pF = this.thinBundle.add(oF, jF, FF.getWorldMatrix().m, FF.visibility);
        vF && this.steadyFrom(oF, jF, pF), HF++
      }
    }
    return HF
  }
  steadyFrom(FF, jF, pF) {
    const HF = FF.owner,
      oF = this.YjF.base(HF),
      vF = HF.material,
      {
        drawState: WF,
        instance: tF
      } = jF.inputs.retained;
    if (!oF || !vF || 1 !== FF.parts.materials.length || ut(FF) !== vF) return;
    const KF = oF.steady ??= {
      unit: FF,
      material: vF,
      visibility: 1,
      draw: jF,
      record: pF,
      drawState: WF,
      instance: tF,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    KF.unit = FF, KF.material = vF, KF.visibility = HF.visibility, KF.draw = jF, KF.record = pF, KF.drawState = WF, KF.instance = tF, KF.bindGroup = tF.bindGroup, KF.gpuVersion = this.resources.gpuBuffersVersion, KF.fitInstances = jF.inputs.fitInstances, KF.worldFlag = HF.getWorldMatrix().updateFlag, KF.handedFrame = this.frame
  }
  keepSteady(FF, jF) {
    const pF = FF.steady;
    if (pF.handedFrame !== this.frame - 1 || (this.frame + pF.phase) % 8 === 0) return !1;
    const HF = FF.mesh,
      {
        unit: oF,
        draw: vF,
        instance: WF,
        drawState: tF
      } = pF,
      KF = HF.forcedInstanceCount || HF.TjF;
    if (!HF.isVisible || HF.BKF || HF.visibility !== pF.visibility || 0 === (HF.layerMask & jF.layerMask) || HF.material !== pF.material || 0 !== HF.renderingGroupId || HF.hasVertexAlpha || !this.drawDefines.definesHold(tF, oF, tF.instancing) || pF.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(vF.inputs, oF, tF.instancing, vF.program) || vF.program.failed || WF.released || KF <= 0 || KF > pF.fitInstances) return !1;
    if (WF.frame !== this.frame && this.bindMaterial(WF, this.modelUniforms.refreshModelUniforms(HF.TE(), WF, WF.model, this.view)), !WF.bindable || WF.bindGroup !== pF.bindGroup) return !1;
    const zF = HF.computeWorldMatrix(),
      CF = zF.updateFlag !== pF.worldFlag;
    return pF.worldFlag = zF.updateFlag, vF.instances = KF, this.thinBundle.addAgain(pF.record, vF, CF ? zF.m : null, pF.visibility), pF.handedFrame = this.frame, this.YjF.drawn++, !0
  }
  retainedDraw(FF, jF, pF, HF) {
    const oF = this.inputs.get(jF),
      vF = null === oF || void 0 === oF ? void 0 : oF.retained;
    if (!oF || !vF) return;
    const {
      drawState: WF,
      program: tF,
      instance: KF,
      instancing: zF
    } = vF, CF = jF.owner;
    if (zW(CF) !== zF) return;
    const qF = this.instanceCount(CF, zF);
    if (qF <= 0) return null;
    if (KF.released || tF.failed || WF.program !== tF || !this.drawDefines.programCurrent(WF, jF, zF, pF) || !this.inputsStamped(oF, jF, zF, tF) || CF.isUnIndexed !== vF.unIndexed || this.indexKey(jF) !== vF.indexData) return;
    if (vF.indexBuffer && vF.gpuVersion !== this.resources.gpuBuffersVersion) {
      const FF = this.resources.gpuBuffer(vF.indexData);
      if (!FF) return;
      vF.indexBuffer = FF, vF.gpuVersion = this.resources.gpuBuffersVersion
    }
    let gF = !1;
    if (KF.frame !== this.frame && (gF = this.modelUniforms.refreshModelUniforms(FF, KF, KF.model, this.view)), !this.bindMaterial(KF, gF) || !this.withGpuBuffers(oF) || !this.instanceBuffersFit(CF.name, oF, qF)) return null;
    const iF = this.makeDraw(tF, oF, this.renderStates.renderState(WF.model, CF, HF, oF.state), KF, qF);
    return this.setRange(iF, jF, vF.indexBuffer, vF.indexData), iF
  }
  retain(FF, jF) {
    const pF = this.drawDefines.drawStates.get(FF);
    if (!jF || !pF || pF.program !== jF.program) {
      const jF = this.inputs.get(FF);
      return void(jF && (jF.retained = null))
    }
    const HF = FF.owner,
      oF = pF.instancing,
      vF = this.indexKey(FF),
      WF = jF.inputs.retained;
    WF ? (WF.drawState = pF, WF.instancing = oF, WF.program = jF.program, WF.instance = jF.material, WF.indexData = vF, WF.unIndexed = HF.isUnIndexed, WF.indexBuffer = jF.indexBuffer, WF.gpuVersion = this.resources.gpuBuffersVersion) : jF.inputs.retained = {
      drawState: pF,
      instancing: oF,
      program: jF.program,
      instance: jF.material,
      indexData: vF,
      unIndexed: HF.isUnIndexed,
      indexBuffer: jF.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(FF, jF, pF, HF) {
    const oF = jF.owner,
      vF = ut(jF);
    if (!vF) return null;
    const WF = vF.getClassName();
    let tF = null;
    if (function(FF) {
        return "LinesMesh" === FF.getClassName()
      }(oF)) {
      if (! function(FF) {
          return "ShaderMaterial" === FF.getClassName() && "color" === FF.shaderPath
        }(vF)) return this.warnOnce(`lines:${WF}`, `A LinesMesh with a ${WF} is not drawn yet (${vF.name})`), null;
      tF = oF
    } else if ("StandardMaterial" !== WF && "LiteMaterial" !== WF) return this.warnOnce(`class:${WF}`, `${WF} is not drawn yet (${vF.name})`), null;
    const KF = zW(oF),
      zF = this.instanceCount(oF, KF);
    if (zF <= 0) return null;
    const CF = tF ? this.lineProgramFor(oF, pF, KF) : this.drawDefines.programFor(FF, jF, vF, pF, KF);
    if (!CF || CF.failed) return null;
    const qF = tF ? null : this.drawDefines.drawStates.get(jF).model,
      gF = qF ? this.modelInstance(qF, CF) : this.materialInstance(oF, CF);
    let iF = !1;
    if (gF.frame !== this.frame && (tF ? JF(gF.ubo, tF) : iF = this.modelUniforms.refreshModelUniforms(FF, gF, gF.model, this.view)), !this.bindMaterial(gF, iF)) return null;
    const lF = this.meshInputs(jF, CF, KF);
    if (!lF || !this.instanceBuffersFit(oF.name, lF, zF)) return null;
    const sF = this.indexKey(jF);
    let ZF = null;
    if (sF && !oF.isUnIndexed && (ZF = this.resources.gpuBuffer(sF), !ZF)) return null;
    const yF = this.renderStates.renderState(null !== qF && void 0 !== qF ? qF : vF, oF, HF, lF.state, tF ? "line-list" : "triangle-list"),
      RF = this.makeDraw(CF, lF, yF, gF, zF);
    return this.setRange(RF, jF, ZF, sF), RF
  }
  indexKey(FF) {
    const jF = lW(FF);
    return jF ? this.resources.modelIndex(jF) : null
  }
  setRange(FF, jF, pF, HF) {
    pF && (FF.indexBuffer = pF, FF.indexFormat = this.resources.indexFormat(HF));
    const oF = 4 * jF.range + (pF ? 0 : 2);
    FF.unit = jF, FF.first = jF.parts.TZ[oF], FF.count = jF.parts.TZ[oF + 1]
  }
  makeDraw(FF, jF, pF, HF, oF) {
    jF.state !== pF && (jF.state = pF, jF.pipelineKey = `${FF.id}|${jF.layout.key}|${pF.key}`, jF.pipeline = null);
    const vF = jF.draw ??= {
      program: FF,
      inputs: jF,
      pipelineKey: "",
      layout: jF.layout,
      state: pF,
      material: HF,
      slotOffset: 0,
      vertexBuffers: jF.buffers,
      vertexOffsets: jF.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: oF,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return vF.program = FF, vF.pipelineKey = jF.pipelineKey, vF.state = pF, vF.material = HF, vF.vertexOffsets = jF.offsets, vF.indexBuffer = null, vF.instances = oF, vF
  }
  instanceCount(FF, jF) {
    switch (jF) {
      case "thin":
        return FF.forcedInstanceCount || FF.TjF;
      case "instanced":
        return this.prepareInstances(FF);
      case "none":
        return 1
    }
  }
  prepareInstances(FF) {
    const jF = function(FF, jF) {
      const pF = jF._userInstancedBuffersStorage,
        HF = FF.batchUploads.get(jF);
      if (HF) {
        var oF;
        if (HF.layout === (null !== (oF = null === pF || void 0 === pF ? void 0 : pF.interleavedKinds) && void 0 !== oF ? oF : null)) return HF;
        HF.release()
      }
      return new ij(FF, jF, pF)
    }(this.resources, FF);
    return jF.frame !== this.frame && jF.pack(FF, this.modelMeshes.instanceBatch(FF), this.modelMeshes.worlds, this.frame), jF.count
  }
  programWithModel(FF, jF, pF) {
    const HF = this.modelSlot(FF),
      oF = yW(HF, FF, pF),
      vF = this.drawDefines.modelPackKind(FF),
      WF = vF ? function(FF, jF, pF, HF) {
        const oF = (0, XF.u)(FF, OF.j.name),
          vF = [];
        for (const {
            feature: KF,
            state: zF,
            active: CF
          }
          of FF.features) {
          var WF, tF;
          const FF = CF ? null === (WF = (tF = (0, xj.j)(KF)).Yl) || void 0 === WF ? void 0 : WF.call(tF, zF) : void 0;
          FF && vF.push(FF)
        }
        return {
          kind: jF,
          atlas: null !== oF && void 0 !== oF && oF.active ? (0, OF.c)(oF.state) : null,
          defines: pF,
          ...XK(vF, HF)
        }
      }(FF, vF, jF, HF.fragmentCode) : null;
    if (WF && function(FF) {
        const jF = FF.defines;
        return (null === FF.atlas || !!jF.DIFFUSE && 1 === jF.DIFFUSEDIRECTUV) && !!jF.NORMAL && !jF.REFLECTION && !jF.EMISSIVEASILLUMINATION && !jF.LINKEMISSIVEWITHDIFFUSE
      }(WF)) {
      const pF = this.modelPackProgram(FF, jF, `${oF}#${vF}#sp${this.drawDefines.modelPackVariant}`, HF, WF);
      if (pF && !pF.failed) return pF
    }
    return this.programOnce(oF, "standard", null, `a program for ${FF.name}`, (() => lv({
      defines: qW(jF),
      vertexCode: HF.vertexCode,
      fragmentCode: HF.fragmentCode,
      pluginUniforms: HF.pluginUniforms
    })))
  }
  programOnce(FF, jF, pF, HF, oF) {
    const vF = this.programs.get(FF);
    if (vF || this.unbuildable.has(FF)) return null !== vF && void 0 !== vF ? vF : null;
    let WF;
    try {
      WF = oF()
    } catch (tF) {
      return this.unbuildable.add(FF), this.warnOnce(`build:${FF}`, `could not build ${HF}: ${String(tF)}`), null
    }
    return this.createProgram(FF, WF, jF, pF)
  }
  refreshSkyPackGroups() {
    const FF = this.shaderPackSky;
    if (!FF || FF.version === this.packSkyVersion) return;
    this.packSkyVersion = FF.version;
    let jF = !1;
    for (const pF of this.programs.values()) {
      const FF = pF.packParts;
      null !== FF && void 0 !== FF && FF.sky && (pF.packGroup = this.packInputs.bindGroupFor(null, FF.sunShadow, null, FF.sky, FF.noise, FF.cells), jF = !0)
    }
    jF && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(FF, jF, pF, HF, oF) {
    const vF = this.drawDefines.modelPackVariant,
      WF = {
        depth: !1,
        sunShadow: Lt(vF, !!this.sunShadow),
        sky: xt(vF),
        noise: ft(vF),
        cells: Vt(vF)
      };
    return this.programOnce(pF, `standard-sp${vF}`, WF, `a shader pack program for ${FF.name}, which draws without the pack`, (() => {
      const FF = function(FF) {
          return (0, aj.c)(FF, "model")
        }(vF),
        pF = nK(FF, oF, HF.vertexCode, HF.fragmentCode);
      return eK(lv({
        defines: qW(jF),
        ...pF,
        pluginUniforms: HF.pluginUniforms
      }), FF, oF, !!this.sunShadow)
    }))
  }
  lineProgramFor(FF, jF, pF) {
    const HF = yF(FF, pF, jF, this.view);
    let oF = this.linePrograms.get(HF);
    var vF;
    return oF || (oF = this.createProgram(`lines#${HF}`, (vF = function(FF) {
      const jF = new Map;
      for (let pF = 0; pF < zF.length; pF++) FF & 1 << pF && jF.set(zF[pF], !0);
      return jF
    }(HF), Jv({
      defines: vF,
      vertex: Zv,
      fragment: yv,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(HF, oF)), oF
  }
  createProgram(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const oF = this.nextProgramId++,
      vF = `${pF}-${oF}`,
      WF = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      tF = [{
        binding: 0,
        visibility: WF,
        buffer: {
          type: "uniform"
        }
      }];
    for (const CF of jF.textures) tF.push({
      binding: CF.binding,
      visibility: WF,
      texture: {
        viewDimension: CF.dimension
      }
    }), tF.push({
      binding: CF.samplerBinding,
      visibility: WF,
      sampler: {}
    });
    const KF = this.device.createBindGroupLayout({
        label: vF,
        entries: tF
      }),
      zF = {
        key: FF,
        id: oF,
        kind: pF,
        program: jF,
        vertex: this.device.createShaderModule({
          label: `${vF}-vertex`,
          code: jF.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${vF}-fragment`,
          code: jF.fragment
        }),
        materialLayout: KF,
        pipelineLayout: this.device.createPipelineLayout({
          label: vF,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, KF, ...HF ? [Mt(this.device, HF)] : []]
        }),
        packGroup: HF ? this.packInputs.bindGroupFor(null, HF.sunShadow, null, HF.sky, HF.noise, HF.cells) : null,
        packParts: HF,
        failed: !1
      };
    return this.programs.set(FF, zF), zF
  }
  writeFrameUniforms() {
    const FF = this.frameUniforms;
    YW(this.view, FF), this.device.queue.writeBuffer(this.frameBuffer, 0, FF)
  }
  materialInstance(FF, jF) {
    let pF = this.materials.get(FF);
    if (!pF) {
      const jF = new Map;
      this.materials.set(FF, jF);
      const {
        resources: HF,
        materials: oF
      } = this;
      FF.aE.addOnce((() => {
        for (const FF of jF.values()) FF.released = !0, HF.destroyBuffer(FF.buffer);
        oF.delete(FF)
      })), pF = jF
    }
    let HF = pF.get(jF.key);
    return HF || (HF = this.newMaterialInstance(FF, null, jF), pF.set(jF.key, HF)), HF
  }
  modelInstance(FF, jF) {
    const pF = this.modelSlot(FF);
    let HF = pF.instances.get(jF.key);
    return HF || (HF = this.newMaterialInstance(FF, FF, jF), pF.instances.set(jF.key, HF)), HF
  }
  modelSlot(FF) {
    var jF;
    let pF = FF.gpu[mF.e.lite];
    return (null === (jF = pF) || void 0 === jF ? void 0 : jF.epoch) !== this.resources.epoch && (pF = new GK(this.resources, this.resources.epoch), FF.gpu[mF.e.lite] = pF), pF
  }
  newMaterialInstance(FF, jF, pF) {
    const HF = pF.program.material.floats,
      oF = new Float32Array(HF),
      vF = new Map;
    return {
      owner: FF,
      model: jF,
      program: pF,
      data: oF,
      uploaded: new Float32Array(HF).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${FF.name}-uniforms`,
        size: Math.max(16, 4 * HF),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: vF,
      ubo: new OW(pF.program.material.slots, oF, vF),
      bindGroup: null,
      bound: new Array(2 * pF.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(FF) {
    const {
      data: jF,
      uploaded: pF
    } = FF;
    for (let HF = 0; HF < jF.length; HF++)
      if (jF[HF] !== pF[HF]) return pF.set(jF), void this.device.queue.writeBuffer(FF.buffer, 0, jF)
  }
  bindMaterial(FF, jF) {
    return FF.frame !== this.frame && (FF.frame = this.frame, jF || this.uploadIfChanged(FF), FF.bindable = this.bindTextures(FF)), FF.bindable
  }
  bindTextures(FF) {
    const {
      program: jF,
      bound: pF
    } = FF, HF = jF.program.textures;
    let oF = !FF.bindGroup,
      vF = !0;
    for (let WF = 0; WF < HF.length; WF++) {
      const jF = FF.textures.get(HF[WF].name),
        tF = jF ? this.resources.boundTexture(jF) : null;
      tF ? pF[2 * WF] === tF.view && pF[2 * WF + 1] === tF.sampler || (pF[2 * WF] = tF.view, pF[2 * WF + 1] = tF.sampler, oF = !0) : (jF || FF.ubo.expected.has(HF[WF].name) || this.warnOnce(`texture:${FF.owner.name}:${HF[WF].name}`, `${FF.owner.name} has no ${HF[WF].name}`), vF = !1)
    }
    if (!vF) return oF && (FF.bindGroup = null), !1;
    if (oF) {
      const oF = [{
        binding: 0,
        resource: {
          buffer: FF.buffer
        }
      }];
      for (let FF = 0; FF < HF.length; FF++) oF.push({
        binding: HF[FF].binding,
        resource: pF[2 * FF]
      }), oF.push({
        binding: HF[FF].samplerBinding,
        resource: pF[2 * FF + 1]
      });
      FF.bindGroup = this.device.createBindGroup({
        label: `${FF.owner.name}-material`,
        layout: jF.materialLayout,
        entries: oF
      })
    }
    return !0
  }
  writeMeshSlot(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, FF, jF, pF), this.slotCount++ * co
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(FF, jF, pF, HF, oF) {
    let vF = this.inputs.get(FF);
    if (!vF || vF.program !== HF || !TW(jF, vF, this.resources, oF)) {
      var WF;
      if (vF = null !== (WF = this.vertexLayouts.resolveInputs(jF, pF, HF, oF)) && void 0 !== WF ? WF : void 0, !vF) return null;
      this.inputs.set(FF, vF)
    }
    return this.withGpuBuffers(vF)
  }
  meshInputs(FF, jF, pF) {
    const HF = this.inputs.get(FF);
    if (HF && this.inputsStamped(HF, FF, pF, jF)) return this.withGpuBuffers(HF);
    const oF = FF.owner,
      vF = lW(FF),
      WF = this.vertexInputs(FF, oF, oF.name, jF, vF);
    return WF && (WF.geometry = sW(FF), WF.instanceLayout = this.drawDefines.instanceLayout(oF, pF)), WF
  }
  inputsStamped(FF, jF, pF, HF) {
    return function(FF, jF, pF, HF) {
      return FF.program === pF && FF.geometry === sW(jF) && FF.instanceLayout === HF
    }(FF, jF, HF, this.drawDefines.instanceLayout(jF.owner, pF))
  }
  withGpuBuffers(FF) {
    return tK(FF, this.resources, this.zeroBuffer) ? FF : null
  }
  instanceBuffersFit(FF, jF, pF) {
    const HF = zK(jF, pF, this.resources, this.zeroBuffer);
    if (HF) {
      const oF = jF.ends[HF.index] - jF.offsets[HF.index] + jF.mjF[HF.index];
      return this.warnOnce(`overrun:${FF}`, `${FF} draws ${pF} instances from a ${oF}-byte buffer (${HF.needed} needed)`), !1
    }
    return !0
  }
  createBinding(FF, jF, pF, HF) {
    const oF = `${jF._colorFormat}|${jF._depthStencilFormat}|${jF._depthCompare}|${jF._sampleCount}`,
      vF = Ij(this.device, jF);
    if (FF === this.skyLastRenderable) {
      let pF = null;
      return {
        renderable: FF,
        pipeline: vF,
        draw: FF => pF ? this.drawSky(FF, jF, oF, pF) : 0,
        update: FF => {
          pF = FF
        }
      }
    }
    return {
      renderable: FF,
      pipeline: vF,
      draw: FF => (HF ? HF.execute(FF, jF, oF) : 0) + this.drawList(FF, jF, oF, pF)
    }
  }
  drawSky(FF, jF, pF, HF) {
    const oF = this.skyCovered(jF, pF, HF),
      vF = oF ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      WF = vF.length > 0;
    if (WF) {
      var tF;
      const pF = (null !== (tF = jF._depthCompare) && void 0 !== tF ? tF : Yj).startsWith("greater") ? 0 : 1;
      FF.setViewport(0, 0, HF.targetWidth, HF.targetHeight, pF, pF)
    }
    const KF = oF ? this.earthSkyDraws.skyBodyCover.draw(FF, (HF => this.drawList(FF, jF, pF, HF))) : this.drawList(FF, jF, pF, vF);
    return WF && FF.setViewport(0, 0, HF.targetWidth, HF.targetHeight, 0, 1), KF
  }
  skyCovered(FF, jF, pF) {
    const HF = this.earthSkyDraws.skyBodyCover,
      oF = HF.needs.length > 0 && HF.fits(pF);
    if (!oF && !HF.aheadOn(pF)) return !1;
    for (const tF of this.lists.skyDraws) this.readyDraw(tF, FF, jF);
    let vF = oF;
    for (const tF of HF.needs) vF = null !== this.pipelineFor(tF, FF, jF) && vF;
    let WF = !0;
    for (const tF of HF.warms) WF = this.settledOn(tF, FF, jF) && WF;
    for (const tF of HF.dusk) WF = this.settledOn(tF, FF, jF) && WF;
    return HF.warmedOn(jF, WF), vF
  }
  settledOn(FF, jF, pF) {
    return null !== this.pipelineFor(FF, jF, pF) || FF.program.failed || !1 === this.pipelines.get(`${FF.pipelineKey}|${pF}`)
  }
  drawList(FF, jF, pF, HF) {
    let oF = 0;
    const vF = this.binder;
    vF.reset();
    for (const WF of HF) {
      const HF = this.readyDraw(WF, jF, pF);
      HF && (vF.bind(FF, HF, HF.inputs.pipeline, this.meshSlots.bindGroup, HF.slotOffset), HF.indexBuffer ? FF.drawIndexed(HF.count, HF.instances, HF.first, 0, 0) : FF.draw(HF.count, HF.instances, HF.first, 0), oF++)
    }
    return oF
  }
  awaitsCells(FF) {
    var jF;
    return !(null === (jF = FF.packParts) || void 0 === jF || !jF.cells) && ! function(FF) {
      var jF;
      return null !== (jF = Ut.get(FF)) && void 0 !== jF && jF
    }(this.device)
  }
  readyDraw(FF, jF, pF) {
    const HF = FF.whileCompiling && this.readyDraw(FF.whileCompiling, jF, pF),
      oF = !!this.pipelineFor(FF, jF, pF) && (!FF.needs || !!this.pipelineFor(FF.needs, jF, pF));
    return FF.warms && this.pipelineFor(FF.warms, jF, pF), oF ? FF : HF
  }
  pipelineFor(FF, jF, pF) {
    var HF, oF;
    if (FF.program.failed) return null;
    const vF = this.awaitsCells(FF.program),
      WF = FF.inputs;
    if (WF.pipeline && WF.pipelineTarget === pF) return vF ? null : WF.pipeline;
    const tF = `${FF.pipelineKey}|${pF}`,
      KF = this.pipelines.get(tF);
    if (void 0 !== KF) return KF && (WF.pipeline = KF, WF.pipelineTarget = pF), vF ? null : KF || null;
    this.pipelines.set(tF, null);
    const {
      program: zF,
      layout: CF,
      state: qF
    } = FF;
    let gF;
    qF.canvasAlphaOne && (gF = {
      [sj]: 1
    }), qF.gateOpen && (gF = {
      ...gF,
      [mv]: 1
    });
    const iF = {
      label: `standard-${zF.id}`,
      layout: zF.pipelineLayout,
      vertex: {
        module: zF.vertex,
        entryPoint: "main",
        buffers: CF.buffers
      },
      fragment: Jj({
        module: zF.fragment,
        entryPoint: "main",
        constants: gF
      }, jF, qF.blend, qF.colourWrite, qF.blendAlpha),
      depthStencil: jF._depthStencilFormat ? {
        format: jF._depthStencilFormat,
        depthCompare: null !== (HF = null !== (oF = qF.depthCompare) && void 0 !== oF ? oF : jF._depthCompare) && void 0 !== HF ? HF : Yj,
        depthWriteEnabled: qF.depthWrite,
        depthBias: qF.depthBias,
        depthBiasSlopeScale: qF.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: jF._sampleCount
      },
      primitive: {
        topology: qF.topology,
        frontFace: qF.frontFace,
        cullMode: qF.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(iF).then((FF => {
      this.compiling--, this.pipelines.set(tF, FF)
    }), (FF => {
      this.compiling--, this.reportFailure(zF, tF, FF)
    })), null
  }
  forEachSunShadowCaster(FF) {
    const jF = this.caster,
      pF = (pF, HF, oF) => {
        const vF = pF.unit && function(FF) {
          const jF = FF.material.model;
          return null !== jF && (jF.lifeform || jF.item) && jF.castsSunShadow && "triangle-list" === FF.state.topology
        }(pF) ? lW(pF.unit) : null;
        if (!vF) return;
        const WF = pF.unit.owner;
        switch (jF.geometry = vF, jF.skip = WF.noSunShadowVertices, jF.indexed = null !== pF.indexBuffer, jF.first = pF.first, jF.count = pF.count, jF.fq = HF, jF.worldAt = oF, jF.instances = null, jF.instanceCount = 1, jF.thin = !1, zW(WF)) {
          case "thin": {
            const FF = WF._thinInstanceDataStorage.matrixData;
            if (!FF) return;
            jF.instances = FF, jF.instanceCount = Math.min(pF.instances, FF.length / 16), jF.thin = !0;
            break
          }
          case "instanced": {
            const FF = this.resources.batchUploads.get(WF);
            if (!FF || FF.frame !== this.frame || !this.writeBatchCasters(FF)) return;
            break
          }
        }
        FF(jF)
      };
    for (const HF of this.lists.opaqueDraws) pF(HF, this.meshSlots.data, HF.slotOffset / 4);
    this.thinBundle.forEachDrawn(pF)
  }
  writeBatchCasters(FF) {
    const {
      caster: jF
    } = this, pF = FF.packedMatrices, HF = FF.count;
    jF.instances = pF, jF.instanceCount = HF;
    let oF = -1;
    for (let vF = 0; vF < HF; vF++) {
      const jF = cK(FF.packedRowMesh(vF));
      jF && oF < 0 ? (this.casterWorlds.length < 16 * HF && (this.casterWorlds = new Float32Array(pF.length)), this.casterWorlds.set(pF.subarray(0, 16 * vF)), oF = vF) : !jF && oF >= 0 && (this.casterWorlds.set(pF.subarray(16 * vF, 16 * vF + 16), 16 * oF), oF++)
    }
    return oF >= 0 && (jF.instances = this.casterWorlds, jF.instanceCount = oF), jF.instanceCount > 0
  }
  async reportFailure(FF, jF, pF) {
    const HF = [];
    let oF = !0;
    for (const [vF, WF] of [
        ["vertex", FF.vertex],
        ["fragment", FF.fragment]
      ]) {
      const FF = await WF.getCompilationInfo();
      for (const jF of FF.messages) oF &&= "error" !== jF.type, HF.push(`${vF}:${jF.lineNum}:${jF.linePos} ${jF.type}: ${jF.message}`)
    }
    if (oF && !FF.packGroup) return this.pipelines.set(jF, !1), console.error(`Lite: pipeline ${jF} failed`, pF), void Cj(this.device, "mesh", FF.kind, pF);
    FF.failed || (FF.failed = !0, console.error(`Lite: program ${FF.id} failed`, pF, HF.join("\n"), {
      program: FF.program,
      key: FF.key
    }), Cj(this.device, "mesh", FF.kind, pF, oF ? null : HF[0]))
  }
}

function cK(FF) {
  var jF, pF;
  const HF = null === (jF = FF.vU) || void 0 === jF || null === (pF = jF.aShaderPackItem) || void 0 === pF ? void 0 : pF.x;
  return void 0 !== HF && 0 !== (HF & Tj.j)
}
var uK = pF(55095),
  rK = pF(55100),
  kK = pF(55109),
  PK = pF(55048);
const NK = [0, 3, 1, 4, 2, 5];

function Fz(FF, jF, pF, HF, oF) {
  const vF = pF[0].width;
  try {
    return oF ? function(FF, jF, pF) {
      const HF = (0, PK.c)(FF, pF, pF, 6);
      for (let oF = 0; oF < 6; oF++)(0, PK.f)(FF, HF, oF, jF[NK[oF]], {
        invertY: !1
      });
      return HF.texture
    }(FF, pF, vF) : function(FF, jF, pF, HF) {
      const oF = FF.createTexture({
        label: "sink-cube",
        size: {
          width: pF,
          height: pF,
          depthOrArrayLayers: 6
        },
        format: HF,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let vF = 0; vF < 6; vF++) FF.queue.copyExternalImageToTexture({
        source: jF[NK[vF]]
      }, {
        texture: oF,
        origin: {
          x: 0,
          y: 0,
          z: vF
        }
      }, {
        width: pF,
        height: pF
      });
      return oF
    }(jF, pF, vF, 1 === HF ? "r8unorm" : "rgba8unorm")
  } finally {
    jz(pF)
  }
}

function jz(FF) {
  for (const jF of null !== FF && void 0 !== FF ? FF : []) null === jF || void 0 === jF || jF.close()
}
async function pz(FF) {
  const jF = [],
    pF = [];
  if (await Promise.all(FF.map(((FF, HF) => (jF[HF] = null, FF.then((FF => {
      jF[HF] = FF
    }), (FF => {
      pF.push(FF)
    })))))), pF.length > 0) throw jz(jF), pF[0];
  return jF
}
class Hz {
  constructor(FF) {
    this.Nq = FF, this.starts = [], this.lengths = [], this.used = 0, FF > 0 && (this.starts.push(0), this.lengths.push(FF))
  }
  allocate(FF) {
    const {
      starts: jF,
      lengths: pF
    } = this;
    for (let HF = 0; HF < jF.length; HF++) {
      if (pF[HF] < FF) continue;
      const oF = jF[HF];
      return pF[HF] === FF ? (jF.splice(HF, 1), pF.splice(HF, 1)) : (jF[HF] += FF, pF[HF] -= FF), this.used += FF, oF
    }
    return -1
  }
  free(FF, jF) {
    this.used -= jF;
    const pF = Math.min(FF + jF, this.Nq);
    pF > FF && this.release(FF, pF - FF)
  }
  grow(FF) {
    const jF = this.Nq;
    this.Nq = FF, this.release(jF, FF - jF)
  }
  truncate(FF) {
    const {
      starts: jF,
      lengths: pF
    } = this;
    for (let HF = jF.length - 1; HF >= 0 && jF[HF] + pF[HF] > FF; HF--) jF[HF] >= FF ? (jF.splice(HF, 1), pF.splice(HF, 1)) : pF[HF] = FF - jF[HF];
    this.Nq = FF
  }
  release(FF, jF) {
    const {
      starts: pF,
      lengths: HF
    } = this;
    let oF = 0,
      vF = pF.length;
    for (; oF < vF;) {
      const jF = oF + vF >> 1;
      pF[jF] < FF ? oF = jF + 1 : vF = jF
    }
    const WF = oF,
      tF = WF > 0 && pF[WF - 1] + HF[WF - 1] === FF,
      KF = WF < pF.length && FF + jF === pF[WF];
    tF && KF ? (HF[WF - 1] += jF + HF[WF], pF.splice(WF, 1), HF.splice(WF, 1)) : tF ? HF[WF - 1] += jF : KF ? (pF[WF] = FF, HF[WF] += jF) : (pF.splice(WF, 0, FF), HF.splice(WF, 0, jF))
  }
}
const oz = 256;
class vz {
  constructor(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = FF, this.onReplaced = jF, this.mergeGap = pF, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.TZ = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const oF = Math.max(oz, Math.ceil(HF / oz) * oz);
    this.bytes = new Uint8Array(oF), this.words = new Uint32Array(this.bytes.buffer), this.TZ = new Hz(oF / oz)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(FF) {
    return Math.max(1, Math.ceil(FF / oz)) * oz
  }
  allocate(FF) {
    let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF;
    const HF = vz.slotBytes(FF),
      oF = HF / oz;
    let vF = this.TZ.allocate(oF);
    vF < 0 && (this.grow(this.TZ.Nq + oF), vF = this.TZ.allocate(oF));
    const WF = vF * oz;
    return this.growTo(WF + Math.max(pF, HF)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, WF, WF + HF), jF && this.bytes.set(new Uint8Array(jF.buffer, jF.byteOffset, Math.min(jF.byteLength, HF)), WF), this.markDirty(WF, WF + HF), WF
  }
  growTo(FF) {
    const jF = Math.ceil(FF / oz);
    jF > this.TZ.Nq && this.grow(jF)
  }
  free(FF, jF) {
    this.freed.push(FF, jF)
  }
  write(FF, jF, pF, HF) {
    let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (HF <= 0) return;
    HF <= 1024 && 0 === (3 & (FF | pF | HF)) ? this.copyWords(FF >> 2, jF.buffer, pF >> 2, HF >> 2) : this.bytes.set(new Uint8Array(jF.buffer, pF, HF), FF);
    let vF = FF + HF;
    if (oF) {
      const jF = FF + 4 * Math.ceil(HF / 4);
      this.bytes.fill(0, vF, jF), vF = jF
    }
    this.markDirty(FF, vF)
  }
  copyWords(FF, jF, pF, HF) {
    let oF = this.sourceWords.get(jF);
    oF || (oF = new Uint32Array(jF, 0, jF.byteLength >> 2), this.sourceWords.set(jF, oF));
    const vF = this.words;
    for (let WF = 0; WF < HF; WF++) vF[FF + WF] = oF[pF + WF]
  }
  move(FF, jF, pF) {
    this.bytes.copyWithin(jF, FF, FF + pF), this.markDirty(jF, jF + pF)
  }
  flush() {
    for (const jF of this.retired) this.onReplaced(jF), jF.destroy();
    this.retired.length = 0;
    const FF = this.dirtyStarts.length;
    if (FF > 0) {
      const {
        dirtyStarts: jF,
        dirtyEnds: pF,
        order: HF
      } = this;
      HF.length = FF;
      for (let tF = 0; tF < FF; tF++) HF[tF] = tF;
      FF > 1 && HF.sort(((FF, pF) => jF[FF] - jF[pF]));
      const oF = this.mergeGap;
      let vF = jF[HF[0]],
        WF = pF[HF[0]];
      for (let tF = 1; tF < FF; tF++) {
        const FF = HF[tF];
        jF[FF] - WF <= oF ? WF = Math.max(WF, pF[FF]) : (this.send(vF, WF), vF = jF[FF], WF = pF[FF])
      }
      this.send(vF, WF), jF.length = 0, pF.length = 0
    }
    this.holding = !1
  }
  Yq() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const FF = this.freed;
    for (let jF = 0; jF < FF.length; jF += 2) this.TZ.free(FF[jF] / oz, FF[jF + 1] / oz);
    FF.length = 0
  }
  send(FF, jF) {
    this.device.queue.writeBuffer(this.gpu, FF, this.bytes.buffer, FF, jF - FF);
    for (const pF of this.replaced) {
      const HF = Math.min(jF, pF.size);
      HF > FF && this.device.queue.writeBuffer(pF, FF, this.bytes.buffer, FF, HF - FF)
    }
  }
  markDirty(FF, jF) {
    FF &= -4, jF = jF + 3 & -4, this.holding ? (this.dirtyStarts.push(FF), this.dirtyEnds.push(jF)) : this.send(FF, jF)
  }
  grow(FF) {
    const jF = this.TZ.Nq,
      pF = Math.max(2 * jF, FF),
      HF = new Uint8Array(pF * oz);
    HF.set(this.bytes);
    const oF = this.gpu;
    this.gpu = this.createGpu(HF.byteLength), this.bytes = HF, this.words = new Uint32Array(HF.buffer), this.TZ.grow(pF), oF && (this.replaced.push(oF), this.onReplaced(oF)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, jF * oz)
  }
  createGpu(FF) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: FF,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Wz(FF) {
  return Array.isArray(FF) ? new Float32Array(FF) : FF
}

function tz(FF, jF, pF, HF, oF) {
  const vF = wF(oF),
    WF = Math.min(oF, HF.byteLength);
  if (vF === WF && HF.byteOffset % 4 === 0) return void FF.queue.writeBuffer(jF, pF, HF.buffer, HF.byteOffset, vF);
  const tF = new Uint8Array(vF);
  tF.set(new Uint8Array(HF.buffer, HF.byteOffset, WF)), FF.queue.writeBuffer(jF, pF, tF)
}

function Kz(FF, jF, pF) {
  const HF = "linear",
    oF = "nearest";
  let vF = oF,
    WF = oF,
    tF = "nearest",
    KF = !jF;
  switch (FF) {
    case 11:
      vF = HF, WF = HF;
      break;
    case 3:
      vF = HF, WF = HF, tF = jF ? "linear" : "nearest";
      break;
    case 8:
      tF = jF ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      WF = HF;
      break;
    case 6:
      WF = HF, tF = jF ? "linear" : "nearest";
      break;
    case 7:
      WF = HF, KF = !0;
      break;
    case 9:
      vF = HF;
      break;
    case 10:
      vF = HF, tF = jF ? "linear" : "nearest";
      break;
    case 2:
      vF = HF, WF = HF, pF > 1 ? (tF = "linear", KF = !1) : KF = !0;
      break;
    case 12:
      vF = HF, KF = !0;
      break;
    default:
      KF = !0
  }
  return pF > 1 && !KF ? {
    magFilter: HF,
    minFilter: HF,
    mipmapFilter: "linear",
    maxAnisotropy: pF
  } : {
    magFilter: vF,
    minFilter: WF,
    mipmapFilter: tF,
    ...KF ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function zz(FF) {
  return 0 === FF ? "clamp-to-edge" : 2 === FF ? "mirror-repeat" : "repeat"
}
class Cz {
  constructor(FF, jF) {
    let {
      vertexArena: pF = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = FF, this.device = jF, this.buffers = new WeakMap, this.WjF = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = pF ? this.createArena() : null
  }
  createArena() {
    return new vz(this.device, (FF => {
      var jF;
      null === (jF = this.onDestroy) || void 0 === jF || jF.call(this, FF), this.gpuBuffersVersion++
    }))
  }
  rebind(FF, jF) {
    this.engine = FF, this.device = jF, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const pF of this.liveUploads) pF.rebind();
    for (const pF of this.rebindWaiters.splice(0)) pF()
  }
  flushUploads() {
    var FF;
    null === (FF = this.arena) || void 0 === FF || FF.flush()
  }
  endUploadFrame() {
    var FF;
    null === (FF = this.arena) || void 0 === FF || FF.Yq()
  }
  vertexBufferCreated(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pF ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(FF);
    const oF = Wz(jF);
    FF.Nq = oF.byteLength, this.buffers.set(FF, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: pF && null !== this.arena,
      pending: oF,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: HF
    })
  }
  vertexBufferUpdated(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      HF = arguments.length > 3 ? arguments[3] : void 0;
    const oF = this.buffers.get(FF);
    if (!oF) return;
    const vF = Wz(jF),
      WF = void 0 === HF ? vF.byteLength : Math.min(HF, vF.byteLength);
    this.update(oF, vF, pF, WF)
  }
  vertexBufferFloatsUpdated(FF, jF, pF, HF) {
    const oF = this.buffers.get(FF);
    if (!oF) return;
    const vF = pF * Float32Array.BYTES_PER_ELEMENT,
      WF = (HF - pF) * Float32Array.BYTES_PER_ELEMENT;
    oF.slot >= 0 && WF > 0 && vF + WF <= oF.size ? this.writeSlot(oF, vF, jF, jF.byteOffset + vF, WF, !1) : oF.gpu && WF > 0 && vF + WF <= oF.gpu.size ? this.device.queue.writeBuffer(oF.gpu, vF, jF.buffer, jF.byteOffset + vF, WF) : this.update(oF, jF.subarray(pF, HF), vF, WF)
  }
  indexBufferCreated(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(FF);
    const HF = function(FF) {
      if (FF instanceof Uint16Array || FF instanceof Uint32Array) return FF;
      for (let jF = 0; jF < FF.length; jF++)
        if (FF[jF] >= 65535) return new Uint32Array(FF);
      return new Uint16Array(FF)
    }(jF);
    FF.is32Bits = 4 === HF.BYTES_PER_ELEMENT, FF.Nq = HF.byteLength, this.buffers.set(FF, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: HF,
      ownsPending: HF !== jF,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: pF
    })
  }
  bufferDeleted(FF) {
    const jF = this.buffers.get(FF);
    null !== jF && void 0 !== jF && jF.gpu ? (this.destroyBuffer(jF.gpu), this.gpuBuffersVersion++) : jF && jF.slot >= 0 && (this.arena.free(jF.slot, jF.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(FF)
  }
  update(FF, jF, pF, HF) {
    if (FF.slot >= 0) this.updateSlot(FF, jF, pF, HF);
    else if (FF.gpu) {
      if (pF + wF(HF) > FF.gpu.size) {
        const jF = this.device.createBuffer({
            label: FF.label,
            size: wF(Math.max(2 * FF.gpu.size, pF + HF)),
            usage: FF.usage | GPUBufferUsage.COPY_SRC
          }),
          oF = this.device.createCommandEncoder();
        oF.copyBufferToBuffer(FF.gpu, 0, jF, 0, FF.gpu.size), this.device.queue.submit([oF.finish()]), this.destroyBuffer(FF.gpu), this.gpuBuffersVersion++, FF.gpu = jF
      }
      tz(this.device, FF.gpu, pF, jF, HF)
    } else {
      const vF = new Uint8Array(jF.buffer, jF.byteOffset, HF),
        WF = FF.pending;
      if (WF && FF.ownsPending && pF + HF <= WF.byteLength) new Uint8Array(WF.buffer, WF.byteOffset, WF.byteLength).set(vF, pF);
      else if (WF && 0 === pF && HF === WF.byteLength && jF.byteLength === HF) FF.pending = jF, FF.ownsPending = !1;
      else {
        var oF;
        const jF = new Uint8Array(Math.max(null !== (oF = null === WF || void 0 === WF ? void 0 : WF.byteLength) && void 0 !== oF ? oF : 0, pF + HF));
        WF && jF.set(new Uint8Array(WF.buffer, WF.byteOffset, WF.byteLength)), jF.set(vF, pF), FF.pending = jF, FF.ownsPending = !0
      }
    }
  }
  updateSlot(FF, jF, pF, HF) {
    const oF = this.arena;
    pF + wF(HF) > FF.size && (FF.size = wF(Math.max(2 * FF.size, pF + HF)), oF.growTo(FF.slot + FF.size), this.gpuBuffersVersion++), 0 === HF ? this.writeSlot(FF, pF, gz, 0, 4, !1) : this.writeSlot(FF, pF, jF, jF.byteOffset, HF, !0)
  }
  writeSlot(FF, jF, pF, HF, oF, vF) {
    const WF = jF + (vF ? wF(oF) : oF);
    WF > FF.slotBytes && this.moveSlot(FF, WF), this.arena.write(FF.slot + jF, pF, HF, oF, vF)
  }
  moveSlot(FF, jF) {
    const pF = this.arena,
      HF = vz.slotBytes(Math.max(jF, Math.min(2 * FF.slotBytes, FF.size))),
      oF = pF.allocate(HF, null, FF.size);
    pF.move(FF.slot, oF, FF.slotBytes), pF.free(FF.slot, FF.slotBytes), FF.slot = oF, FF.slotBytes = HF, this.gpuBuffersVersion++
  }
  cover(FF, jF) {
    const pF = this.buffers.get(FF);
    if (!pF || pF.slot < 0) return !1;
    const HF = Math.min(jF, pF.size);
    return !(HF <= pF.slotBytes) && (this.moveSlot(pF, HF), !0)
  }
  destroyBuffer(FF) {
    var jF;
    null === (jF = this.onDestroy) || void 0 === jF || jF.call(this, FF), FF.destroy()
  }
  gpuBuffer(FF) {
    const jF = this.buffers.get(FF);
    if (!jF) return null;
    if (jF.slot >= 0) return this.arena.buffer;
    if (jF.arena && jF.pending) {
      const FF = jF.pending,
        pF = this.arena;
      return jF.size = wF(FF.byteLength), jF.slotBytes = vz.slotBytes(function(FF) {
        const jF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength);
        let pF = jF.length;
        if (FF.byteOffset % 4 === 0) {
          for (; pF % 4 !== 0 && 0 === jF[pF - 1];) pF--;
          if (pF % 4 === 0) {
            const jF = new Uint32Array(FF.buffer, FF.byteOffset, pF / 4);
            let HF = jF.length;
            for (; HF > 0 && 0 === jF[HF - 1];) HF--;
            pF = 4 * HF
          }
        }
        for (; pF > 0 && 0 === jF[pF - 1];) pF--;
        return pF
      }(FF)), jF.slot = pF.allocate(jF.slotBytes, FF, jF.size), jF.pending = null, pF.buffer
    }
    if (!jF.gpu && jF.pending) {
      const FF = jF.pending;
      jF.gpu = this.device.createBuffer({
        label: jF.label,
        size: wF(FF.byteLength),
        usage: jF.usage
      }), tz(this.device, jF.gpu, 0, FF, FF.byteLength), jF.pending = null
    }
    return jF.gpu
  }
  gpuOffset(FF) {
    var jF, pF;
    const HF = null !== (jF = null === (pF = this.buffers.get(FF)) || void 0 === pF ? void 0 : pF.slot) && void 0 !== jF ? jF : -1;
    return HF < 0 ? 0 : HF
  }
  gpuEnd(FF) {
    var jF, pF;
    const HF = this.buffers.get(FF);
    return HF ? HF.slot >= 0 ? HF.slot + HF.size : null !== (jF = null === (pF = HF.gpu) || void 0 === pF ? void 0 : pF.size) && void 0 !== jF ? jF : 0 : 0
  }
  vertexInput(FF, jF, pF) {
    var HF, oF, vF, WF;
    return null !== (HF = null !== (oF = pF && this.modelInput(pF, jF)) && void 0 !== oF ? oF : null === (vF = null !== (WF = this.WjF.get(FF)) && void 0 !== WF ? WF : this.batchUploads.get(FF)) || void 0 === vF ? void 0 : vF.inputs[jF]) && void 0 !== HF ? HF : null
  }
  modelInput(FF, jF) {
    const pF = this.geometrySlot(FF);
    let HF = pF.inputs.get(jF);
    if (void 0 === HF) {
      const oF = FF.vertexAttributes.find((FF => FF.kind === jF));
      HF = oF ? new lj(this.modelKey(pF, oF.data, !1), oF.offset, oF.stride, oF.components, !1, oF.glType, oF.isNormalized) : null, pF.inputs.set(jF, HF)
    }
    return HF
  }
  modelIndex(FF) {
    return FF.indexData && this.modelKey(this.geometrySlot(FF), FF.indexData, !0)
  }
  geometrySlot(FF) {
    var jF;
    let pF = FF.gpu[mF.e.lite];
    if ((null === (jF = pF) || void 0 === jF ? void 0 : jF.epoch) !== this.epoch) {
      const jF = new Map,
        HF = () => {
          for (const FF of jF.values()) this.bufferDeleted(FF)
        },
        oF = FF => {
          const pF = jF.get(FF);
          pF && this.vertexBufferUpdated(pF, FF)
        };
      pF = {
        keys: jF,
        inputs: new Map,
        release: HF,
        updated: oF,
        epoch: this.epoch
      }, FF.gpu[mF.e.lite] = pF
    }
    return pF
  }
  modelKey(FF, jF, pF) {
    let HF = FF.keys.get(jF);
    if (!HF) {
      if (pF) {
        const FF = {
          Nq: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(FF, jF, "model-indices"), HF = FF
      } else HF = {
        Nq: 0
      }, this.vertexBufferCreated(HF, jF, !1, "model-vertices");
      FF.keys.set(jF, HF)
    }
    return HF
  }
  indexFormat(FF) {
    return FF.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(FF, jF) {
    --FF.refs > 0 || (this.releaseTexture(FF), jz(FF.images), null !== jF && this.textures.delete(jF))
  }
  load(FF, jF) {
    const {
      epoch: pF
    } = this, HF = jF.decoded = async function(FF) {
      if ("cube" === FF.kind) return async function(FF) {
        if (6 !== FF.length) throw new Error(`${FF.length} files where six faces were expected`);
        const jF = await pz(FF.map((FF => NF(FF)))),
          pF = jF[0].width;
        return pz(jF.map((async FF => {
          if (FF.width === pF && FF.height === pF) return FF;
          try {
            return await createImageBitmap(FF, {
              ...kF,
              resizeWidth: pF,
              resizeHeight: pF
            })
          } finally {
            FF.close()
          }
        })))
      }(FF.files);
      if ("data" === FF.kind && FF.data) return [await createImageBitmap(new Blob([FF.data]), kF)];
      return [await NF(qz(FF))]
    }(FF.source).then((FF => {
      0 === jF.refs || pF !== this.epoch ? jz(FF) : jF.images = FF
    }));
    this.track(jF, qz(FF.source), HF, (() => {
      jF.wanted && !jF.failed && jF.refs > 0 && this.upload(FF, jF)
    }))
  }
  canvasUpdated(FF, jF, pF) {
    const {
      state: HF
    } = this.textureSlot(FF);
    HF.dynamicSource = {
      invertY: jF,
      premultiplied: pF
    }, HF.dynamic && this.pushDynamic(FF.source, HF)
  }
  bindEngineTexture(FF, jF) {
    this.handleBindings.set(FF, jF)
  }
  async atlasArrays(FF) {
    const {
      device: jF,
      epoch: pF
    } = this;
    let HF;
    try {
      HF = await jj(jF, FF)
    } catch (vF) {
      if (pF === this.epoch) {
        if (!zj(jF)) throw vF;
        await new Promise((FF => {
          this.rebindWaiters.push(FF)
        }))
      }
      return this.atlasArrays(FF)
    }
    if (HF.forEach(((jF, pF) => {
        this.atlasSources.has(jF) || this.atlasSources.set(jF, {
          sources: FF,
          index: pF,
          stride: HF[0].layers
        })
      })), pF !== this.epoch) return HF;
    const oF = (0, uK.c)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const WF of HF) this.handleBindings.has(WF) || this.handleBindings.set(WF, {
      view: WF.texture.createView({
        dimension: "2d-array"
      }),
      sampler: oF
    });
    return HF
  }
  boundTexture(FF) {
    const jF = this.handleBindings.get(FF);
    if (jF) return jF;
    const pF = this.atlasSources.get(FF);
    if (pF) return this.rebuildAtlas(FF, pF), null;
    const HF = FF;
    if (HF.released) return null;
    const oF = this.textureSlot(HF, !0),
      {
        state: vF
      } = oF;
    if (!vF.view && (vF.wanted = !0, vF.loading || vF.failed || this.upload(HF, vF), !vF.view)) return null;
    const WF = this.chosenSampler(HF, oF),
      tF = oF.bound;
    return tF && tF.view === vF.view && tF.sampler === WF ? tF : (oF.bound = {
      view: vF.view,
      sampler: WF
    }, oF.bound)
  }
  rebuildAtlas(FF, jF) {
    let {
      sources: pF,
      index: HF,
      stride: oF
    } = jF;
    if (this.atlasRebuilds.has(FF)) return;
    this.atlasRebuilds.add(FF);
    const {
      epoch: vF
    } = this;
    this.atlasArrays(pF).then((jF => {
      jF[0].layers === oF && jF[HF] ? vF === this.epoch && this.handleBindings.set(FF, this.handleBindings.get(jF[HF])) : console.error(`Lite: the new device splits the atlas ${PF(pF.urls[0])} into other arrays than its materials read`)
    }), (FF => {
      console.error(`Lite: could not build the atlas ${PF(pF.urls[0])} again on a new device`, FF)
    }))
  }
  textureLoaded(FF) {
    var jF, pF;
    return null !== (jF = null === (pF = this.heldSlot(FF)) || void 0 === pF ? void 0 : pF.state.decoded) && void 0 !== jF ? jF : null
  }
  textureFailed(FF) {
    var jF;
    return !0 === (null === (jF = this.heldSlot(FF)) || void 0 === jF ? void 0 : jF.state.failed)
  }
  heldSlot(FF) {
    const jF = FF.gpu[mF.e.lite];
    return (null === jF || void 0 === jF ? void 0 : jF.epoch) === this.epoch ? jF : void 0
  }
  chosenSampler(FF, jF) {
    const {
      samplingMode: pF,
      wrapU: HF,
      wrapV: oF
    } = FF.sampler, vF = jF.state.hasMips, WF = function(FF, jF) {
      const {
        bilinear: pF,
        trilinear: HF
      } = mF.i;
      return !jF && FF !== pF || 11 !== FF && FF !== HF && FF !== pF ? 1 : 4
    }(pF, vF), tF = jF.sampler;
    if (tF && tF.samplingMode === pF && tF.hasMips === vF && tF.anisotropy === WF && tF.wrapU === HF && tF.wrapV === oF) return tF.sampler;
    const KF = this.samplerFor(pF, vF, WF, HF, oF);
    return jF.sampler = {
      samplingMode: pF,
      hasMips: vF,
      anisotropy: WF,
      wrapU: HF,
      wrapV: oF,
      sampler: KF
    }, KF
  }
  releaseTexture(FF) {
    var jF, pF;
    FF.view && (null === (pF = this.onDestroy) || void 0 === pF || pF.call(this, FF.view));
    null === (jF = FF.destroy) || void 0 === jF || jF.call(FF)
  }
  textureSlot(FF) {
    let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const pF = FF.gpu[mF.e.lite];
    if ((null === pF || void 0 === pF ? void 0 : pF.epoch) === this.epoch) return pF;
    const HF = function(FF) {
      let {
        source: jF,
        sampler: pF
      } = FF;
      return "canvas" === jF.kind ? null : `${jF.kind}|${qz(jF)}|${pF.noMipmap}|${pF.samplingMode}|${pF.invertY}`
    }(FF);
    let oF = null === HF ? void 0 : this.textures.get(HF);
    var vF;
    oF || (oF = {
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
      dynamicSource: null !== (vF = null === pF || void 0 === pF ? void 0 : pF.state.dynamicSource) && void 0 !== vF ? vF : null
    }, null !== HF && (this.textures.set(HF, oF), this.load(FF, oF), jF && !pF && this.firstBindDecodes++));
    oF.refs++;
    const WF = oF,
      {
        epoch: tF
      } = this,
      KF = {
        state: oF,
        bound: null,
        sampler: null,
        release: () => {
          tF === this.epoch && this.releaseSlot(WF, HF)
        },
        epoch: tF
      };
    return FF.gpu[mF.e.lite] = KF, KF
  }
  samplerFor(FF, jF, pF, HF, oF) {
    const vF = `${FF}|${jF}|${pF}|${HF}|${oF}`;
    let WF = this.samplers.get(vF);
    if (!WF) {
      const tF = {
        ...Kz(FF, jF, pF),
        addressModeU: zz(HF),
        addressModeV: zz(oF)
      };
      WF = (0, uK.c)(this.engine, tF), this.samplers.set(vF, WF)
    }
    return WF
  }
  upload(FF, jF) {
    const {
      source: pF,
      sampler: HF
    } = FF;
    jF.hasMips = !HF.noMipmap, "canvas" === pF.kind ? this.createDynamic(pF, jF) : "cube" === pF.kind ? this.uploadCube(jF, pF.luminance) : this.uploadImage(jF, !0 === HF.invertY, pF.url)
  }
  uploadImage(FF, jF, pF) {
    const [HF] = FF.images;
    FF.images = null;
    const {
      epoch: oF
    } = this, vF = (0, rK.b)(this.engine, HF, {
      mipMaps: FF.hasMips,
      invertY: jF,
      srgb: !1
    }).then((jF => {
      HF.close(), 0 !== FF.refs && oF === this.epoch ? (FF.view = jF.view, FF.destroy = jF.texture.destroy.bind(jF.texture)) : jF.texture.destroy()
    }));
    this.track(FF, pF, vF)
  }
  track(FF, jF, pF, HF) {
    const {
      epoch: oF
    } = this;
    FF.loading = !0, this.pending++, pF.catch((pF => {
      oF === this.epoch && (FF.failed = !0, console.warn(`Lite: could not load texture ${PF(jF)}`, pF))
    })).finally((() => {
      oF === this.epoch && (FF.loading = !1, this.pending--, null === HF || void 0 === HF || HF())
    }))
  }
  uploadCube(FF, jF) {
    const pF = FF.images;
    FF.images = null;
    const HF = Fz(this.engine, this.device, pF, (0, mF.v)(jF), FF.hasMips);
    FF.view = HF.createView({
      dimension: "cube"
    }), FF.destroy = () => {
      HF.destroy()
    }
  }
  createDynamic(FF, jF) {
    const {
      canvas: pF
    } = FF, HF = (0, kK.c)(this.engine, Math.max(1, pF.width), Math.max(1, pF.height), {
      mipMaps: jF.hasMips,
      srgb: !1
    });
    jF.dynamic = HF, jF.view = HF.view, jF.destroy = () => {
      HF.texture.destroy()
    }, this.pushDynamic(FF, jF)
  }
  pushDynamic(FF, jF) {
    const pF = jF.dynamicSource,
      HF = jF.dynamic,
      {
        canvas: oF
      } = FF;
    if (pF && HF && 0 !== oF.width && 0 !== oF.height) return oF.width !== HF.width || oF.height !== HF.height ? (this.releaseTexture(jF), jF.dynamic = null, jF.view = null, void this.createDynamic(FF, jF)) : void(0, kK.g)(this.engine, HF, oF, {
      invertY: pF.invertY,
      premultiplyAlpha: pF.premultiplied
    })
  }
}

function qz(FF) {
  return "cube" === FF.kind ? FF.rootUrl : "canvas" === FF.kind ? "canvas" : FF.url
}
const gz = new Uint8Array(4);
var iz = pF(41158);

function lz(FF) {
  const jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  FF._colorAttachment.storeOp = FF._targetSignature._sampleCount > 1 ? jF : "store";
  const pF = FF._renderPassDescriptor.depthStencilAttachment;
  pF && (pF.depthStoreOp = jF, pF.stencilStoreOp && (pF.stencilStoreOp = jF))
}
var sz = pF(40074),
  Zz = pF(39601),
  yz = pF(39649),
  Jz = pF(39676),
  Rz = pF(42169);
const Dz = new Float64Array([1, 1, 1]),
  hz = new Float64Array([0, 1, 0]),
  bz = new Float64Array(4),
  Oz = new Float32Array(16),
  Yz = new Float64Array(3),
  Xz = new Float64Array(4);

function Qz(FF, jF, pF) {
  FF.fov = jF.fov, FF.near = jF.near, FF.far = jF.far, FF.renderWidth = pF.renderWidth, FF.renderHeight = pF.renderHeight, (0, Jz.r)(jF.holderRotation, 0, bz, 0), (0, Jz.d)(Dz, 0, bz, 0, jF.holderPosition, 0, Oz);
  const HF = jF.gFF;
  Yz[0] = HF[0], Yz[1] = HF[1], Yz[2] = HF[2] + 1;
  const oF = FF.viewMatrix;
  (0, Jz.k)(HF, Yz, hz, oF), (0, Jz.g)(oF, 0, oF), (0, Jz.m)(oF, Oz, 0, oF), (0, Jz.g)(oF, 0, oF);
  const vF = FF.worldMatrix;
  (0, Jz.g)(oF, 0, vF), FF.eye[0] = vF[12], FF.eye[1] = vF[13], FF.eye[2] = vF[14], Xz[0] = FF.fov, Xz[1] = FF.renderWidth / FF.renderHeight, Xz[2] = FF.near, Xz[3] = FF.far, (0, Jz.q)(Xz, FF.projectionMatrix), (0, Jz.m)(oF, FF.projectionMatrix, 0, FF.viewProjectionMatrix), (0, Rz.f)(FF.viewProjectionMatrix, FF.frustum)
}

function mz(FF, jF) {
  let pF = FF.frustumPlanes;
  pF || (pF = FF.frustumPlanes = Array.from({
    length: 6
  }, (() => new sz.d(0, 0, 0, 0))));
  for (let HF = 0; HF < 6; HF++) {
    const FF = pF[HF].normal;
    FF._x = jF[4 * HF], FF._y = jF[4 * HF + 1], FF._z = jF[4 * HF + 2], FF._isDirty = !0, pF[HF].d = jF[4 * HF + 3]
  }
}

function Iz(FF, jF) {
  const pF = jF.clearColor;
  FF.clearColour[0] = pF.r, FF.clearColour[1] = pF.g, FF.clearColour[2] = pF.b, FF.clearColour[3] = pF.a;
  const HF = jF.ambientColor;
  FF.ambientColour[0] = HF.r, FF.ambientColour[1] = HF.g, FF.ambientColour[2] = HF.b, FF.animationRatio = jF.animationRatio, FF.frameId = jF.frameId, FF.version++
}

function Mz(FF, jF) {
  (0, yz.D)(jF, FF.skyLightColour, 0, FF.ambientLightColour, 0), FF.ooF.set(jF.ooF)
}

function Tz(FF) {
  const jF = FF.model.view;
  return jF.animTick = (0, Zz.d)(), jF.timeMs = performance.now(), Iz(jF, FF.CZ), FF.Lg.Yl && Mz(jF, FF), FF.model.update(jF.frameId), jF
}

function Lz(FF) {
  const jF = FF.CZ,
    {
      view: pF,
      qFF: HF
    } = FF.model;
  return Qz(pF, HF, jF.Gl()), jF.onBeforeRenderObservable.notifyObservers(jF), mz(jF, pF.frustum), jF.onBeforeCameraRenderObservable.notifyObservers(jF.activeCamera), Tz(FF)
}
var xz = pF(39748),
  fz = pF(40142);

function az(FF) {
  var jF, pF;
  const HF = (0, XF.Z)(FF);
  if (!HF || HF.diffuseTexture && (0, fz.e)(FF)) return null;
  const oF = null === (jF = (0, XF.u)(HF, OF.j.name)) || void 0 === jF ? void 0 : jF.state,
    vF = null === (pF = (0, XF.u)(HF, CK.c.name)) || void 0 === pF ? void 0 : pF.state,
    WF = new Float32Array(16);
  return function(FF, jF, pF, HF, oF) {
    var vF, WF;
    const tF = Do;
    oF.set(FF.diffuseColor, tF.diffuse), oF[tF.diffuse + 3] = FF.alpha, oF.set(FF.ambientColor, tF.ambientAndCutoff), oF[tF.ambientAndCutoff + 3] = FF.alphaCutOff, oF.set(FF.emissiveColor, tF.emissiveAndLevel), oF[tF.emissiveAndLevel + 3] = null !== (vF = null === (WF = FF.diffuseTexture) || void 0 === WF ? void 0 : WF.level) && void 0 !== vF ? vF : 1, oF[tF.anim + 3] = HF ? 1 : 0, null !== jF && void 0 !== jF && jF.animDataPerTex ? (oF[tF.anim + 1] = Zz.c, oF[tF.anim + 2] = jF.animDataPerTex.length / 3 - 1) : pF && (oF[tF.anim + 1] = pF.numAnimStates, oF[tF.anim + 2] = pF.ticksPerAnimState)
  }(HF, oF, vF, (0, fz.g)(FF), WF), {
    model: HF,
    atlas: oF,
    texture: oF ? "atlas" : HF.diffuseTexture ? "single" : "none",
    animated: oF ? !!oF.animDataPerTex : !!vF,
    liquid: (0, fz.f)(FF),
    customRenderMat: (0, fz.e)(FF),
    uniformData: WF
  }
}
var Vz = pF(4205);
class Ez {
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
class dz {
  constructor(FF, jF) {
    this.arena = FF, this.TZ = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.TZ = new Hz(jF);
    const pF = new Ez(jF);
    pF.buffer = this.createBuffer(pF, !1), this.backings.push(pF), this.refresh()
  }
  get Nq() {
    return this.TZ.Nq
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
    for (const jF of this.backings) FF += jF.units * (this.arena.unitBytes + (jF.twin ? this.arena.twinUnitBytes : 0));
    return FF
  }
  holds(FF) {
    return FF.start + FF.length <= this.usable
  }
  lost(FF) {
    return this.dropped || FF.start + FF.length > this.Nq
  }
  write(FF, jF) {
    const {
      device: pF,
      unitBytes: HF
    } = this.arena;
    for (const oF of this.backings) {
      const vF = (oF.units - FF.start) * HF;
      vF > 0 && pF.queue.writeBuffer(oF.buffer, FF.start * HF, jF, 0, Math.min(jF.byteLength, vF))
    }
  }
  writeLight(FF, jF) {
    const {
      device: pF,
      twinUnitBytes: HF,
      verticesPerUnit: oF
    } = this.arena, {
      light: vF,
      count: WF
    } = this.arena.twinLight(jF, Math.min(jF.length, FF.length * oF));
    for (const tF of this.backings) {
      tF.twin || (tF.twin = this.createBuffer(tF, !0));
      const jF = (tF.units - FF.start) * oF;
      jF > 0 && pF.queue.writeBuffer(tF.twin, FF.start * HF, vF, 0, Math.min(WF, jF))
    }
  }
  grow(FF) {
    this.arena.assertNotDrawing();
    const {
      device: jF,
      unitBytes: pF,
      label: HF
    } = this.arena, oF = this.backings[this.backings.length - 1], vF = new Ez(FF), WF = jF.createCommandEncoder({
      label: `${HF}-grow`
    });
    vF.buffer = this.createBuffer(vF, !1), WF.copyBufferToBuffer(oF.buffer, 0, vF.buffer, 0, oF.units * pF), oF.twin && (vF.twin = this.createBuffer(vF, !0), WF.copyBufferToBuffer(oF.twin, 0, vF.twin, 0, oF.units * this.arena.twinUnitBytes)), jF.queue.submit([WF.finish()]), this.backings.push(vF), this.TZ.grow(FF)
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
  createBuffer(FF, jF) {
    const {
      device: pF,
      unitBytes: HF,
      twinUnitBytes: oF,
      usage: vF,
      label: WF
    } = this.arena;
    pF.pushErrorScope("out-of-memory");
    const tF = pF.createBuffer({
      label: jF ? `${WF}-light` : WF,
      size: FF.units * (jF ? oF : HF),
      usage: (jF ? this.arena.twinUsage : vF) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, pF.popErrorScope().then((pF => {
      this.arena.awaitingVerdict--, this.settle(FF, jF, !pF, !0)
    }), (pF => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${WF} buffer, taken as failed: ${String(pF)}`), this.settle(FF, jF, !1, !1)
    })), tF
  }
  settle(FF, jF, pF, HF) {
    const oF = this.backings.indexOf(FF);
    if (!(this.dropped || oF < 0)) {
      if (!pF) {
        if (HF && this.arena.ranOutOfMemory(FF.units, FF.units * (jF ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === oF) return void this.drop();
        for (const FF of this.backings.splice(oF)) FF.destroy();
        return this.TZ.truncate(this.backings[oF - 1].units), this.growable = !1, void this.promote()
      }
      jF ? FF.twinReady = !0 : (FF.bufferReady = !0, this.arena.allocatedBuffer(FF.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: FF
    } = this;
    let jF = 0;
    for (; jF + 1 < FF.length && FF[jF].ready && FF[jF + 1].ready;) jF++;
    for (const pF of FF.splice(0, jF)) pF.destroy();
    this.refresh()
  }
  refresh() {
    const FF = this.backings[0];
    this.buffer = FF.buffer, this.twin = FF.twinReady ? FF.twin : null, this.usable = !this.dropped && FF.bufferReady ? FF.units : 0
  }
}
class nz {
  constructor(FF, jF, pF, HF) {
    let {
      verticesPerUnit: oF = 1,
      twinUsage: vF = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = FF, this.unitBytes = jF, this.usage = pF, this.label = HF, this.pages = [], this.Oq = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Lj.d)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), jF % 4 !== 0) throw new Error(`${HF}: ${jF}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = oF, this.twinUsage = vF, this.twinValueBytes = oF > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * oF
  }
  twinLight(FF, jF) {
    if (4 === this.twinValueBytes) return this.widened.length < jF && (this.widened = new Float32Array(Math.max(jF, 2 * this.widened.length))), this.widened.set(FF.subarray(0, jF)), {
      light: this.widened,
      count: jF
    };
    const pF = jF % this.verticesPerUnit;
    if (0 === pF) return {
      light: FF,
      count: jF
    };
    const HF = jF - pF + this.verticesPerUnit;
    return this.padded.length < HF && (this.padded = new Uint16Array(Math.max(HF, 2 * this.padded.length))), this.padded.set(FF.subarray(0, jF)), this.padded.fill(0, jF, HF), {
      light: this.padded,
      count: HF
    }
  }
  allocate(FF) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), FF > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const oF of this.pages) {
      const jF = oF.TZ.allocate(FF);
      if (jF >= 0) return {
        page: oF,
        start: jF,
        length: FF
      }
    }
    const jF = this.pages[this.pages.length - 1];
    if (null !== jF && void 0 !== jF && jF.canGrow) {
      const pF = Math.min(this.ceiling, Math.max(2 * jF.Nq, jF.Nq + FF));
      if (pF - jF.Nq >= FF) return jF.grow(pF), {
        page: jF,
        start: jF.TZ.allocate(FF),
        length: FF
      }
    }
    jF && jF !== this.pages[0] && 0 === jF.TZ.used && jF.drop();
    const pF = Math.floor(1048576 / this.unitBytes),
      HF = new dz(this, Math.max(FF, Math.min(this.ceiling, pF)));
    return this.pages.push(HF), {
      page: HF,
      start: HF.TZ.allocate(FF),
      length: FF
    }
  }
  free(FF) {
    this.assertNotDrawing();
    const {
      page: jF
    } = FF;
    jF.TZ.free(FF.start, FF.length), 0 === jF.TZ.used && jF !== this.pages[0] && jF !== this.pages[this.pages.length - 1] && jF.drop()
  }
  retire() {
    for (const FF of this.pages) FF.retire()
  }
  remove(FF) {
    const jF = this.pages.indexOf(FF);
    jF >= 0 && this.pages.splice(jF, 1)
  }
  ranOutOfMemory(FF, jF) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${jF}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, FF), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, FF) / 2));
    const pF = performance.now();
    pF >= this.shortageUntil && (this.forgetFailedAt = pF + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = pF + 1e3)
  }
  allocatedBuffer(FF) {
    FF >= this.failed && (this.failed = 1 / 0);
    const jF = Math.min(2 * FF, Math.floor((FF + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, jF))
  }
  stats() {
    let FF = 0,
      jF = 0,
      pF = 0,
      HF = 0;
    for (const oF of this.pages) FF += oF.Nq, jF += oF.TZ.used, pF += oF.hasTwin ? oF.Nq * this.twinUnitBytes : 0, HF += oF.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: FF * this.unitBytes,
      usedBytes: jF * this.unitBytes,
      twinBytes: pF,
      allocatedBytes: HF
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: FF,
      maxStorageBufferBindingSize: jF
    } = this.device.limits;
    let pF = Math.floor(Math.min(67108864, FF) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (pF = Math.min(pF, Math.floor(jF / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (pF = Math.min(pF, Math.floor(jF / this.twinUnitBytes))), pF
  }
}
const Bz = 16383;

function Az(FF, jF, pF, HF, oF) {
  let vF = 0;
  for (let WF = pF; WF < HF; WF += Bz) FF.drawIndexed(6 * Math.min(Bz, HF - WF), 1, 0, jF + 4 * WF, oF), vF++;
  return vF
}
class Uz {
  constructor(FF, jF) {
    this.recordsGroup = jF, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const pF = Qp.g.strideWithoutAtlas;
    this.vertexArena = new nz(FF, pF, GPUBufferUsage.VERTEX, `terrain-vertices-${pF}`), this.quadArena = new nz(FF, xz.d, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const HF = (0, mp.e)(new Uint16Array(98298), Bz);
    this.quadPattern = FF.createBuffer({
      label: "terrain-quad-pattern",
      size: HF.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), FF.queue.writeBuffer(this.quadPattern, 0, HF)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  set(FF, jF) {
    const pF = jF.packedVertices,
      HF = pF ? this.quadArena.allocate(FF.faceCount) : this.vertexArena.allocate(FF.vertexCount);
    if (!HF) return !1;
    FF.vertices = HF;
    const oF = pF ? new Uint8Array(pF.buffer, pF.byteOffset, pF.byteLength) : new Uint8Array(jF.vertices);
    return HF.page.write(HF, oF), !0
  }
  setLight(FF, jF) {
    const {
      vertices: pF
    } = FF;
    pF && 0 !== jF.length && pF.page.live && (jF.length < FF.vertexCount ? pF.page.arena.warnOnce("shortLight", `a part's ${jF.length} light values are fewer than its ${FF.vertexCount} vertices, so its light is left as it was`) : (pF.page.writeLight(pF, jF), FF.lit = !0))
  }
  lightFullSky(FF, jF) {
    this.fullSky.length < jF && (this.fullSky = new Uint16Array(Math.max(jF, 4096)).fill(Vz.i));
    for (const pF of FF) {
      const FF = pF.vertices;
      FF.page.live && (FF.page.writeLight(FF, this.fullSky), pF.lit = !0)
    }
  }
  backed(FF) {
    const {
      vertices: jF
    } = FF;
    return !!jF && jF.page.holds(jF)
  }
  lost(FF) {
    const {
      vertices: jF
    } = FF;
    return !!jF && jF.page.lost(jF)
  }
  release(FF) {
    FF.vertices && FF.vertices.page.arena.free(FF.vertices), FF.vertices = null, FF.lit = !1
  }
  setDrawing(FF) {
    this.forgetBound()
  }
  draw(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jF.faceCount;
    const vF = jF.vertices,
      WF = vF.page,
      tF = pF ? WF.twin : null;
    if (!WF.holds(vF) || pF && !tF) return 0;
    const {
      verticesPerUnit: KF
    } = WF.arena;
    let zF = vF.start * KF;
    this.boundPattern || (FF.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const CF = HF + oF;
    if (KF > 1) return WF.buffer === this.boundRecords && tF === this.boundRecordsLight || (FF.setBindGroup(1, this.recordsGroup(WF.buffer, tF)), this.boundRecords = WF.buffer, this.boundRecordsLight = tF), Az(FF, zF, HF, CF, jF.slot);
    WF.buffer !== this.boundVertices && (FF.setVertexBuffer(0, WF.buffer), this.boundVertices = WF.buffer), tF && tF !== this.boundLight && (FF.setVertexBuffer(1, tF), this.boundLight = tF);
    const qF = jF.faceCount;
    return CF <= qF ? Az(FF, zF, HF, CF, jF.slot) : Az(FF, zF, HF, qF, jF.slot) + Az(FF, zF, Math.max(HF, qF) - qF, CF - qF, jF.slot)
  }
  get buffersAwaitingVerdict() {
    let FF = 0;
    for (const jF of this.arenas()) FF += jF.awaitingVerdict;
    return FF
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class ez {
  constructor(FF, jF, pF, HF) {
    this.device = FF, this.splitBefore = jF, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = FF.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const oF = FF.createShaderModule({
      label: "scene-depth-copy",
      code: (vF = pF._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${vF?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var vF;
    FF.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: oF,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: oF,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((FF => {
      this.pipeline = FF, this.building = !1
    }), (FF => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", FF)
    })), pF._executeWithTransmission = () => this.execute(pF, HF)
  }
  get compiling() {
    return this.building
  }
  setWanted(FF) {
    this.wanted = FF
  }
  setPlanes(FF, jF) {
    FF === this.near && jF === this.far || (this.near = FF, this.far = jF, this.unproject[0] = FF / (jF - FF), this.unproject[1] = jF * FF / (jF - FF), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var FF, jF;
    return null !== (FF = null === (jF = this.copy) || void 0 === jF ? void 0 : jF.view) && void 0 !== FF ? FF : null
  }
  execute(FF, jF) {
    var pF;
    null === (pF = this.retired) || void 0 === pF || pF.destroy(), this.retired = null;
    const HF = bj(jF),
      oF = FF._transparentBindings,
      vF = this.wanted && this.pipeline ? this.splitIndex(oF) : -1,
      WF = FF._colorAttachment,
      tF = WF.resolveTarget;
    vF >= 0 && (WF.resolveTarget = void 0, lz(FF, !0));
    let KF = HF.beginRenderPass(FF._renderPassDescriptor);
    KF.setBindGroup(0, FF._sceneBG);
    let zF = this.drawList(KF, jF, FF._opaqueBindings, 0, FF._opaqueBindings.length);
    if (zF += this.drawList(KF, jF, FF._directBindings, 0, FF._directBindings.length), zF += this.drawList(KF, jF, oF, 0, vF >= 0 ? vF : oF.length), KF.end(), vF < 0) return zF;
    lz(FF);
    const CF = FF._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: qF,
        stencilLoadOp: gF
      } = CF,
      iF = WF.loadOp;
    WF.resolveTarget = tF;
    try {
      this.copyDepth(HF, FF), WF.loadOp = "load", CF.depthLoadOp = "load", gF && (CF.stencilLoadOp = "load"), KF = HF.beginRenderPass(FF._renderPassDescriptor), KF.setBindGroup(0, FF._sceneBG), zF += this.drawList(KF, jF, oF, vF, oF.length), KF.end()
    } finally {
      WF.loadOp = iF, CF.depthLoadOp = qF, CF.stencilLoadOp = gF
    }
    return zF
  }
  splitIndex(FF) {
    for (let jF = 0; jF < FF.length; jF++)
      if (FF[jF].renderable === this.splitBefore) return jF;
    return -1
  }
  drawList(FF, jF, pF, HF, oF) {
    let vF = null,
      WF = 0;
    for (let tF = HF; tF < oF; tF++) {
      const HF = pF[tF],
        oF = HF.renderable.mesh;
      oF && !1 === oF.visible || (HF.pipeline !== vF && (FF.setPipeline(HF.pipeline), vF = HF.pipeline), WF += HF.draw(FF, jF))
    }
    return WF
  }
  copyDepth(FF, jF) {
    var pF, HF;
    const oF = (null !== (pF = jF._config.depth) && void 0 !== pF ? pF : jF._config.rt)._depthTexture,
      vF = (null === (HF = this.copy) || void 0 === HF ? void 0 : HF.source) === oF ? this.copy : this.remakeCopy(oF),
      WF = FF.beginRenderPass(vF.pass);
    WF.setPipeline(this.pipeline), WF.setBindGroup(0, vF.bindGroup), WF.draw(3), WF.end()
  }
  remakeCopy(FF) {
    var jF, pF;
    this.retired = null !== (jF = null === (pF = this.copy) || void 0 === pF ? void 0 : pF.texture) && void 0 !== jF ? jF : null;
    const HF = this.device.createTexture({
        label: "scene-depth",
        size: [FF.width, FF.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      oF = HF.createView(),
      vF = this.device.createBindGroup({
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
      WF = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: oF,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: FF,
      texture: HF,
      view: oF,
      bindGroup: vF,
      pass: WF
    }, this.copy
  }
}
const Gz = "rgba8unorm";

function Sz(FF) {
  return FF ? 15 : 1
}
class wz {
  constructor(FF, jF, pF, HF) {
    this.device = FF, this.terrain = HF, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = jF._targetSignature._sampleCount > 1, this.cameraBuffer = FF.createBuffer({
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
    const oF = FF.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = FF.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: oF,
      entries: []
    });
    const vF = FF.createShaderModule({
      label: "sun-shadow-mask",
      code: (WF = this.edge, `${(0,fj.D)()}${AH({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${WF?mH:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${Sz(WF)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${WF?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var WF;
    FF.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: FF.createPipelineLayout({
        bindGroupLayouts: [this.layout, oF, oF, Mt(FF, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: vF,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: vF,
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
    const tF = jF._executeWithTransmission;
    jF._executeWithTransmission = FF => this.execute(jF, pF, (() => tF ? tF(FF) : function(FF, jF) {
      const pF = bj(jF).beginRenderPass(FF._renderPassDescriptor);
      pF.setBindGroup(0, FF._sceneBG);
      let HF = cz(pF, jF, FF._opaqueBindings);
      return HF += cz(pF, jF, FF._directBindings), HF += cz(pF, jF, FF._transparentBindings), pF.end(), HF
    }(jF, pF)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var FF, jF;
    return null !== (FF = null === (jF = this.targets) || void 0 === jF ? void 0 : jF.maskView) && void 0 !== FF ? FF : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(FF) {
    ! function(FF, jF) {
      const pF = FF.worldMatrix,
        HF = FF.projectionMatrix,
        oF = 1 / HF[0],
        vF = 1 / HF[5],
        WF = FF.far * FF.near / (FF.far - FF.near);
      jF[0] = FF.eye[0], jF[1] = FF.eye[1], jF[2] = FF.eye[2], jF[3] = 2 ** -23 / WF, jF[4] = pF[0] * oF, jF[5] = pF[1] * oF, jF[6] = pF[2] * oF, jF[7] = WF, jF[8] = pF[4] * vF, jF[9] = pF[5] * vF, jF[10] = pF[6] * vF, jF[11] = FF.near / (FF.far - FF.near), jF[12] = pF[8], jF[13] = pF[9], jF[14] = pF[10], jF[15] = 0
    }(FF, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(FF, jF, pF) {
    if (this.retire(), !this.terrain.readsMask) return pF();
    const HF = this.targetsFor(FF),
      oF = bj(jF),
      vF = FF._renderPassDescriptor.depthStencilAttachment;
    this.edge || (HF.prepass.depthStencilAttachment.view = vF.view);
    const WF = this.terrain.drawPrepass(oF, HF.prepass, FF._sceneBG);
    if (0 === WF) return pF();
    if (this.trace(oF, HF), this.edge) return WF + 1 + pF();
    const {
      depthLoadOp: tF,
      stencilLoadOp: KF
    } = vF;
    vF.depthLoadOp = "load", KF && (vF.stencilLoadOp = "load");
    try {
      return WF + 1 + pF()
    } finally {
      vF.depthLoadOp = tF, vF.stencilLoadOp = KF
    }
  }
  trace(FF, jF) {
    const pF = this.terrain.sunShadowGroup(),
      HF = FF.beginRenderPass(jF.trace);
    this.pipeline && pF && (HF.setPipeline(this.pipeline), HF.setBindGroup(0, jF.bindGroup), HF.setBindGroup(1, this.empty), HF.setBindGroup(2, this.empty), HF.setBindGroup(3, pF), HF.draw(3)), HF.end()
  }
  retire() {
    const FF = this.retired;
    var jF;
    FF && (FF.mask.destroy(), FF.normals.destroy(), null === (jF = FF.depth) || void 0 === jF || jF.destroy(), this.retired = null)
  }
  targetsFor(FF) {
    var jF, pF;
    const HF = (null !== (jF = FF._config.depth) && void 0 !== jF ? jF : FF._config.rt)._depthTexture;
    return (null === (pF = this.targets) || void 0 === pF ? void 0 : pF.source) === HF ? this.targets : this.remake(FF, HF)
  }
  remake(FF, jF) {
    var pF;
    this.retired = this.targets;
    const HF = [jF.width, jF.height],
      oF = this.device.createTexture({
        label: "sun-shadow-mask",
        size: HF,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      vF = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: HF,
        format: Gz,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      WF = null !== (pF = FF._targetSignature._depthStencilFormat) && void 0 !== pF ? pF : jF.format,
      tF = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: HF,
        format: WF,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      KF = FF._renderPassDescriptor.depthStencilAttachment,
      zF = WF.includes("stencil"),
      CF = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: vF.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: tF ? tF.createView() : KF.view,
          depthClearValue: KF.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...zF ? {
            stencilClearValue: KF.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      qF = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== tF && void 0 !== tF ? tF : jF).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: vF.createView()
        }]
      }),
      gF = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: oF.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [Sz(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: jF,
      mask: oF,
      maskView: oF.createView(),
      normals: vF,
      depth: tF,
      bindGroup: qF,
      prepass: CF,
      trace: gF
    }, this.targets
  }
}

function cz(FF, jF, pF) {
  let HF = null,
    oF = 0;
  for (const vF of pF) {
    const pF = vF.renderable.mesh;
    pF && !1 === pF.visible || (vF.pipeline !== HF && (FF.setPipeline(vF.pipeline), HF = vF.pipeline), oF += vF.draw(FF, jF))
  }
  return oF
}
const uz = 6e4,
  rz = {
    status: "ok"
  },
  kz = {
    status: "skipped"
  };
async function Pz(FF, jF) {
  const {
    isCancelled: pF
  } = FF;
  if (pF()) return {
    status: "xF"
  };
  const {
    target: HF
  } = jF;
  if (!HF) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const oF = [],
    vF = Promise.all(Array.from(new Set(FF.materials), (async pF => {
      oF.push(await async function(FF, jF, pF, HF) {
        const oF = {
          lighting: FF.lighting,
          dirLightCount: Math.min(FF.dirLightCount, 4),
          Yl: FF.runtime
        };
        try {
          const vF = jF.material(HF);
          return vF && yo(jF.programKey(vF, !1, oF)) ? (await vF.ready, FF.isCancelled() ? rz : vF.bindGroupLayout ? await async function(FF, jF, pF, HF) {
            const {
              device: oF
            } = FF;
            let vF, WF;
            oF.pushErrorScope("validation");
            try {
              vF = FF.pipelineBuild(jF, pF, HF)
            } finally {
              WF = oF.popErrorScope().catch((() => null))
            }
            const [tF, KF] = await Promise.all([WF, vF.built.then((() => null), (FF => null !== FF && void 0 !== FF ? FF : new Error("pipeline failed")))]);
            if (!tF && !KF) return rz;
            const zF = await Nz(vF.module),
              CF = zF.length > 0 ? zF.map((FF => `${vF.name} ${FF.lineNum}:${FF.linePos}: ${FF.message}`)).join("\n") : `${vF.name}: ${FC(null!==KF&&void 0!==KF?KF:tF)}`;
            return {
              status: "failed",
              material: jF.model.name,
              message: CF
            }
          }(jF, vF, jF.programKey(vF, "none" !== vF.texture, oF), pF): (console.warn(`Shader pack: skipped the compile check for "${HF.name}", whose textures failed to load`), kz)) : rz
        } catch (vF) {
          return {
            status: "failed",
            material: HF.name,
            message: FC(vF)
          }
        }
      }(FF, jF, HF, pF))
    }))),
    WF = function(FF, jF) {
      let pF, HF, oF = !1;
      const vF = new Promise((vF => {
        var WF;
        pF = setTimeout((() => {
          vF("timeout")
        }), null !== (WF = jF.timeoutMs) && void 0 !== WF ? WF : uz), HF = setInterval((() => {
          jF.isCancelled() && vF("xF")
        }), 50), FF.lost.then((() => {
          oF = !0, vF("lost")
        }))
      }));
      return {
        signal: vF,
        lost: () => oF,
        dispose: () => {
          clearTimeout(pF), clearInterval(HF)
        }
      }
    }(jF.device, FF);
  let tF;
  try {
    tF = await Promise.race([vF.then((() => "done")), WF.signal])
  } finally {
    WF.dispose()
  }
  if ("xF" === tF || pF()) return {
    status: "xF"
  };
  const KF = oF.find((FF => "failed" === FF.status));
  return KF && "lost" !== tF && !WF.lost() && await new Promise((FF => {
    setTimeout(FF, 0)
  })), "lost" === tF || WF.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : KF ? {
    status: "failed",
    failure: {
      material: KF.material,
      message: KF.message
    }
  } : "timeout" === tF ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(zF=FF.timeoutMs)&&void 0!==zF?zF:uz)/1e3} s`), {
    status: "skipped"
  }) : oF.some((FF => "skipped" === FF.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var zF
}
async function Nz(FF) {
  if (!FF) return [];
  try {
    return (await FF.getCompilationInfo()).messages.filter((FF => "error" === FF.type))
  } catch {
    return []
  }
}

function FC(FF) {
  var jF;
  return null !== (jF = null === FF || void 0 === FF ? void 0 : FF.message) && void 0 !== jF ? jF : String(FF)
}

function jC(FF, jF, pF, HF, oF) {
  yo(jF) ? Nz(HF).then((jF => {
    const [HF] = jF;
    Cj(FF, "terrain", pF, oF, HF ? `${HF.lineNum}:${HF.linePos} error: ${HF.message}` : null)
  })) : Cj(FF, "terrain", pF, oF)
}
var pC = pF(39753),
  HC = pF(39761),
  oC = pF(39774),
  vC = pF(4197);

function WC(FF, jF, pF, HF, oF) {
  const vF = Math.hypot(pF[0], pF[1], pF[2]);
  if (!(vF > 0)) return;
  const WF = [pF[0] / vF, pF[1] / vF, pF[2] / vF],
    tF = [Math.floor(jF[0]), Math.floor(jF[1]), Math.floor(jF[2])],
    KF = [0, 0, 0],
    zF = [1 / 0, 1 / 0, 1 / 0],
    CF = [1 / 0, 1 / 0, 1 / 0];
  for (let iF = 0; iF < 3; iF++) WF[iF] > 0 ? (KF[iF] = 1, zF[iF] = (tF[iF] + 1 - jF[iF]) / WF[iF], CF[iF] = 1 / WF[iF]) : WF[iF] < 0 && (KF[iF] = -1, zF[iF] = (tF[iF] - jF[iF]) / WF[iF], CF[iF] = -1 / WF[iF]);
  const {
    Jq: qF
  } = FF;
  let gF = FF.R7(tF[0], tF[1], tF[2]);
  for (;;) {
    const jF = zF[0] < zF[1] ? zF[0] < zF[2] ? 0 : 2 : zF[1] < zF[2] ? 1 : 2;
    if (zF[jF] > HF) return;
    const pF = KF[jF] > 0 ? tF[jF] + 1 : tF[jF];
    tF[jF] += KF[jF], zF[jF] += CF[jF];
    const vF = FF.R7(tF[0], tF[1], tF[2]),
      WF = vF !== gF && !(FF.opaque[gF] && FF.opaque[vF]);
    if (WF) {
      const HF = [tF[0], tF[1], tF[2]];
      HF[jF] = pF;
      const vF = Math.floor(HF[0] / qF),
        WF = Math.floor(HF[1] / qF),
        KF = Math.floor(HF[2] / qF);
      !FF.isDrawn(vF, WF, KF) && FF.hasParts(vF, WF, KF) && oF.add(`${vF},${WF},${KF}`)
    }
    if (WF && FF.occluders[vF]) return;
    gF = vF
  }
}

function tC(FF, jF) {
  return FF.group - jF.group || FF.nearest - jF.nearest
}
class KC {
  constructor(FF, jF) {
    this.device = FF, this.RJ = jF, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
    const jF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.next++;
    if (8 * jF >= this.data.length) {
      const FF = new Float32Array(2 * this.data.length);
      FF.set(this.data), this.data = FF, this.words = new Uint32Array(FF.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.RJ()
    }
    return jF
  }
  release(FF) {
    this.free.push(FF)
  }
  set(FF, jF, pF, HF, oF) {
    const vF = 8 * FF + mo;
    this.data[vF] = jF, this.data[vF + 1] = pF, this.data[vF + 2] = HF, this.setVisibility(FF, oF)
  }
  setVisibility(FF, jF) {
    this.data[8 * FF + Io] = jF, this.markDirty(FF, FF)
  }
  setFaces(FF, jF, pF) {
    const HF = 8 * FF;
    this.words[HF + Mo] = jF, this.words[HF + To] = pF, this.markDirty(FF, FF)
  }
  markDirty(FF, jF) {
    this.dirtyMin = Math.min(this.dirtyMin, FF), this.dirtyMax = Math.max(this.dirtyMax, jF)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const zC = Qo,
  CC = !0;
const qC = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: zC.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  gC = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class iC {
  constructor(FF) {
    this.device = FF, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(Ro), this.dirLightUniforms = this.frameUniforms.subarray(Jo.dirLights, Jo.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Lj.d)(), this.faceGroups = !0, this.visibilityGraph = CC, this.visCull = CC, this.visCheck = !1, this.visCullMinDistance = oC.i, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new yC, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.Yl = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Uz(FF, ((FF, jF) => this.recordsGroup(FF, jF))), this.slots = new KC(FF, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = Oj(FF), this.frameLayout = FF.createBindGroupLayout({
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
      bind: (FF, jF) => this.createBinding(this.opaqueRenderable, jF, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (FF, jF) => this.createBinding(this.transparentRenderable, jF, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(FF, jF) {
    this.sceneDepth = new ez(this.device, this.transparentRenderable, FF, jF)
  }
  createFrameBindGroup() {
    let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== jF && void 0 !== jF ? jF : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(FF, jF) {
    const pF = null !== jF && void 0 !== jF ? jF : FF;
    let HF = this.recordsGroups.get(pF);
    return HF || (HF = this.createFrameBindGroup(FF, jF), this.recordsGroups.set(pF, HF)), HF
  }
  setChunkMesh(FF, jF, pF) {
    var HF;
    let oF = this.chunks.get(FF);
    oF ? this.geometry.release(oF) : (oF = {
      mesh: FF,
      slot: this.slots.allocate(),
      origin: [pF[0], pF[1], pF[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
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
    }, this.chunks.set(FF, oF), this.writeSlot(oF)), oF.material = FF.material ? this.materialFor(FF.material) : null, oF.packed = !!jF.packedVertices, oF.vertexCount = (0, xz.e)(jF), oF.faceCount = oF.vertexCount / 4;
    const vF = null !== (HF = jF.faceGroups) && void 0 !== HF ? HF : null;
    if (oF.faceGroups = vF, vF) {
      const FF = pC.m;
      oF.planePX = vF[FF], oF.planeNX = vF[FF + 1], oF.planePY = vF[FF + 2], oF.planeNY = vF[FF + 3], oF.planePZ = vF[FF + 4], oF.planeNZ = vF[FF + 5]
    }
    this.drawWhole(oF), 0 !== oF.faceCount && (this.geometry.set(oF, jF) ? (oF.packed && this.slots.setFaces(oF.slot, oF.vertices.start + oF.faceCount, oF.faceCount), jF.ml && this.setChunkMeshLight(FF, jF.ml)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${oF.vertexCount} vertices is more than a buffer may hold, and is left out.`))
  }
  setChunkMeshLight(FF, jF) {
    const pF = this.chunks.get(FF);
    pF && this.geometry.setLight(pF, jF)
  }
  drawStats() {
    let FF = this.transparent.length;
    for (const jF of this.opaqueBatches) FF += jF.meshes.length;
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
    const jF = this.chunks.get(FF);
    jF && (this.geometry.release(jF), this.slots.release(jF.slot), this.chunks.delete(FF))
  }
  remeshLost(FF, jF) {
    this.geometry.release(jF), jF.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** jF.lostRemeshes++);
    const pF = FF.fq,
      [HF, oF, vF] = pF.NoF(jF.origin[0], jF.origin[1], jF.origin[2]),
      WF = pF.Es.ds(HF, oF, vF);
    WF && (WF.fs = !0, WF.Bs = !0, pF.Vs(WF, !1))
  }
  chooseFaceRanges(FF, jF, pF) {
    const HF = this.faceRanges;
    FF.faceMask = pF, FF.rangeCount = (0, HC.l)(jF, pF, HF), FF.first0 = HF[0], FF.count0 = HF[1], FF.first1 = HF[2], FF.count1 = HF[3]
  }
  drawWhole(FF) {
    FF.faceMask = -1, FF.faceEpoch = -1, FF.rangeCount = 1, FF.first0 = 0, FF.count0 = FF.faceCount
  }
  writeSlot(FF) {
    const [jF, pF, HF] = this.originOffset;
    this.slots.set(FF.slot, FF.origin[0] - jF, FF.origin[1] - pF, FF.origin[2] - HF, FF.visibility)
  }
  materialFor(FF) {
    const jF = this.materials.get(FF);
    if (jF) return jF;
    const pF = az(FF);
    if (!pF) return this.warnOnce(`material:${FF.name}`, `Lite terrain cannot draw material "${FF.name}"; its chunks are skipped.`), null;
    const {
      model: HF,
      atlas: oF,
      texture: vF,
      animated: WF,
      uniformData: tF
    } = pF, KF = {
      id: this.materials.size,
      model: HF,
      texture: vF,
      animated: WF,
      uniformData: tF,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${FF.name}`,
        size: tF.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: pF.liquid,
      customRenderMat: pF.customRenderMat,
      atlasCount: 0,
      dFF: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(FF, KF), this.device.queue.writeBuffer(KF.uniformBuffer, 0, tF), KF.ready = this.createMaterialBindGroup(KF, oF).catch((jF => {
      console.error(`Lite terrain failed to load the textures of material "${FF.name}"`, jF)
    })), KF
  }
  materialLayout(FF) {
    const jF = function(FF) {
        const jF = ["uniforms"];
        if ("atlas" === FF.texture) {
          FF.animated && jF.push("animData"), jF.push("sampler");
          for (let pF = 0; pF < FF.atlasCount; pF++) jF.push("textureArray")
        } else "single" === FF.texture && jF.push("sampler", "texture");
        return jF
      }(FF),
      pF = jF.join(",");
    let HF = this.materialLayouts.get(pF);
    if (!HF) {
      const FF = GPUShaderStage.FRAGMENT;
      HF = this.device.createBindGroupLayout({
        label: `terrain-material-${pF}`,
        entries: jF.map(((jF, pF) => {
          switch (jF) {
            case "uniforms":
              return {
                binding: pF, visibility: GPUShaderStage.VERTEX | FF, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: pF, visibility: GPUShaderStage.VERTEX | FF, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: pF, visibility: FF, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: pF, visibility: FF, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: pF, visibility: FF, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(pF, HF)
    }
    return HF
  }
  async createMaterialBindGroup(FF, jF) {
    const pF = [{
      buffer: FF.uniformBuffer
    }];
    if (jF) {
      const HF = await jj(this.device, jF.sources);
      FF.atlasCount = HF.length, FF.dFF = HF[0].layerWidth, FF.atlasLayers = HF[0].layers, jF.animDataPerTex && pF.push({
        buffer: cF(this.device, Float32Array.from(jF.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), pF.push(this.sampler);
      for (const FF of HF) pF.push(FF.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === FF.texture) {
      const {
        url: jF
      } = FF.model.diffuseTexture.source, {
        pixels: HF,
        width: oF,
        height: vF
      } = await Fj(jF);
      pF.push(this.sampler), pF.push(rF(this.device, HF, oF, vF, 1, `terrain-${jF}`).createView({
        dimension: "2d"
      }))
    }
    const HF = this.materialLayout(this.programKey(FF, !1));
    FF.bindGroupLayout = HF, FF.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${FF.model.name}`,
      layout: HF,
      entries: pF.map(((FF, jF) => ({
        binding: jF,
        resource: FF
      })))
    })
  }
  programKey(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const HF = pF ? pF.lighting : this.lighting,
      oF = pF ? pF.Yl : this.Yl,
      vF = {
        texture: FF.texture,
        atlasCount: FF.atlasCount,
        dFF: FF.dFF,
        atlasLayers: FF.atlasLayers,
        animated: FF.animated,
        alphaTest: FF.model.transparencyMode === XF.o.alphaTest,
        lighting: HF,
        dirLightCount: pF ? pF.dirLightCount : this.dirLightCount,
        packed: jF
      };
    if (!oF) return vF;
    const WF = this.shaderPackFields(FF, oF),
      tF = "atlas" === FF.texture && FF.model.transparencyMode === XF.o.opaque && Co(WF.packVariant);
    return {
      ...vF,
      ...WF,
      alphaTest: vF.alphaTest || tF
    }
  }
  shaderPackFields(FF, jF) {
    const pF = this.packVariant(FF, jF);
    return void 0 === pF ? Ko : {
      packVariant: pF,
      liquid: FF.liquid
    }
  }
  packVariant(FF, jF) {
    return FF.customRenderMat ? void 0 : function(FF, jF) {
      const pF = FF ? FF.defineFor(jF ? "liquid" : "terrain") : 0;
      return 0 === pF ? void 0 : pF
    }(jF, FF.liquid)
  }
  isBlended(FF) {
    return FF.model.transparencyMode === XF.o.alphaBlend
  }
  shaderModule(FF, jF) {
    let pF = this.modules.get(FF);
    return pF || (pF = this.device.createShaderModule({
      label: jF,
      code: FF
    }), this.modules.set(FF, pF)), pF
  }
  pipelineFor(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!FF.bindGroupLayout) return null;
    if (!HF) return this.pipelineOf(FF, jF, pF);
    const oF = this.pipelineIdNow(FF, jF, !0, pF),
      vF = this.pipelines.get(oF);
    if (vF) return vF;
    const WF = this.pipelineOf(FF, jF, pF);
    return WF && void 0 === vF && this.startPipeline(oF, FF, {
      ...this.programKey(FF, jF),
      resting: HF
    }, pF), WF
  }
  pipelineOf(FF, jF, pF) {
    const HF = this.pipelineIdNow(FF, jF, !1, pF),
      oF = this.pipelines.get(HF);
    return void 0 !== oF ? oF : (this.startPipeline(HF, FF, this.programKey(FF, jF), pF), null)
  }
  pipelineIdNow(FF, jF, pF, HF) {
    const {
      lighting: oF,
      dirLightCount: vF
    } = this, {
      transparencyMode: WF,
      backFaceCulling: tF
    } = FF.model, KF = this.packVariant(FF, this.Yl), zF = (jF ? 2 : 0) + (pF ? 1 : 0), CF = FF.pipelineIds[zF];
    if (null !== CF && CF.lighting === oF && CF.dirLightCount === vF && CF.packVariant === KF && CF.transparencyMode === WF && CF.cull === tF && CF.atlasCount === FF.atlasCount && CF.dFF === FF.dFF && CF.atlasLayers === FF.atlasLayers && CF.colorFormat === HF._colorFormat && CF.depthStencilFormat === HF._depthStencilFormat && CF.sampleCount === HF._sampleCount) return CF.id;
    const qF = this.programKey(FF, jF),
      gF = this.pipelineId(FF, pF ? {
        ...qF,
        resting: pF
      } : qF, HF);
    return FF.pipelineIds[zF] = {
      id: gF,
      lighting: oF,
      dirLightCount: vF,
      packVariant: KF,
      transparencyMode: WF,
      cull: tF,
      atlasCount: FF.atlasCount,
      dFF: FF.dFF,
      atlasLayers: FF.atlasLayers,
      colorFormat: HF._colorFormat,
      depthStencilFormat: HF._depthStencilFormat,
      sampleCount: HF._sampleCount
    }, gF
  }
  pipelineId(FF, jF, pF) {
    return lC(jF, this.isBlended(FF), FF.model.backFaceCulling, pF)
  }
  pipelineBuild(FF, jF, pF) {
    var HF;
    const oF = this.pipelineId(FF, jF, pF);
    return null !== (HF = this.builds.get(oF)) && void 0 !== HF ? HF : this.startPipeline(oF, FF, jF, pF)
  }
  startPipeline(FF, jF, pF, HF) {
    var oF;
    this.pipelines.set(FF, null);
    const vF = Eo(pF),
      WF = this.isBlended(jF),
      tF = this.shadowMask && HF._depthStencilFormat ? function(FF, jF, pF, HF) {
        if (void 0 === FF.packVariant || FF.liquid || jF) return "none";
        const oF = (0, aj.f)(FF.packVariant);
        return null === oF || void 0 === oF || !oF.sunShadow || !nH(oF, pF) || oF.discards || FF.alphaTest && Co(FF.packVariant) ? "none" : HF ? "edge" : "plain"
      }(pF, WF, !!this.sunShadow, HF._sampleCount > 1) : "none";
    let KF;
    try {
      KF = no(pF, !!this.sunShadow, tF)
    } catch (ZF) {
      if (!yo(pF)) throw ZF;
      return this.failedPackBuild(FF, pF, vF, ZF)
    }
    const zF = this.shaderModule(KF, vF),
      CF = [];
    pF.packed || (CF.push(function(FF, jF) {
      const pF = [{
        shaderLocation: zC.position,
        offset: Qp.g.tF,
        format: "float32x3"
      }, {
        shaderLocation: zC.normal,
        offset: Qp.g.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: zC.color,
        offset: Qp.g.colorOffset,
        format: "unorm8x4"
      }];
      return FF && pF.push({
        shaderLocation: zC.uv,
        offset: Qp.g.uvOffset,
        format: "float32x2"
      }), jF && pF.push({
        shaderLocation: zC.blockFlagWords,
        offset: Qp.g.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: Qp.g.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: pF
      }
    }("none" !== pF.texture, yo(pF))), pF.lighting && CF.push(qC));
    const qF = jF.model.backFaceCulling,
      gF = {
        label: vF,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, jF.bindGroupLayout, ...Et(this.device, pF, !!this.sunShadow, "none" !== tF)]
        }),
        vertex: {
          module: zF,
          entryPoint: "mainVertex",
          buffers: CF
        },
        fragment: Jj({
          module: zF,
          entryPoint: "mainFragment"
        }, HF, WF ? gC : null),
        depthStencil: HF._depthStencilFormat ? {
          format: HF._depthStencilFormat,
          depthCompare: null !== (oF = HF._depthCompare) && void 0 !== oF ? oF : Yj,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: HF._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: qF ? "back" : "none"
        }
      },
      iF = pF.resting ? 0 : 1;
    this.compiling += iF;
    const lF = "none" === tF ? this.device.createRenderPipelineAsync(gF) : this.startMaskPipelines(zF, gF, "edge" === tF);
    lF.then((jF => {
      this.compiling -= iF, this.pipelines.set(FF, jF)
    }), (FF => {
      this.compiling -= iF, console.error(`Lite terrain pipeline ${vF} failed`, FF), jC(this.device, pF, vF, zF, FF)
    }));
    const sF = {
      name: vF,
      module: zF,
      built: lF
    };
    return this.builds.set(FF, sF), sF
  }
  startMaskPipelines(FF, jF, pF) {
    const HF = jF.depthStencil,
      oF = this.device.createRenderPipelineAsync(pF ? jF : {
        ...jF,
        depthStencil: {
          ...HF,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      vF = this.device.createRenderPipelineAsync({
        ...jF,
        label: `${jF.label}-prepass`,
        fragment: {
          module: FF,
          entryPoint: "prepassFragment",
          targets: [{
            format: Gz
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([oF, vF]).then((FF => {
      let [jF, pF] = FF;
      return this.prepassOf.set(jF, pF), this.maskPipelines++, jF
    }))
  }
  failedPackBuild(FF, jF, pF, HF) {
    console.error(`Lite terrain pipeline ${pF} failed`, HF), jC(this.device, jF, pF, null, HF);
    const oF = Promise.reject(HF);
    oF.catch((() => {}));
    const vF = {
      name: pF,
      module: null,
      built: oF
    };
    return this.builds.set(FF, vF), vF
  }
  checkShaderPack(FF) {
    return Pz(FF, {
      device: this.device,
      target: this.target,
      material: FF => this.materialFor(FF),
      programKey: (FF, jF, pF) => this.programKey(FF, jF, pF),
      pipelineBuild: (FF, jF, pF) => this.pipelineBuild(FF, jF, pF)
    })
  }
  createBinding(FF, jF, pF) {
    return this.target = jF, {
      renderable: FF,
      pipeline: Ij(this.device, jF),
      draw: FF => {
        this.geometry.setDrawing(!0);
        try {
          return pF ? this.drawTransparent(FF, jF) : this.drawOpaque(FF, jF)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(FF, jF) {
    var pF, HF, oF, vF;
    const {
      Lg: WF
    } = FF;
    this.lighting = FF.vZ;
    const tF = (0, yz.y)(jF);
    this.dirLightCount = Math.min(tF, 4), this.Yl = null !== (pF = WF.Yl) && void 0 !== pF ? pF : null, tF > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(FF, jF), this.animateMaterials(jF.animTick);
    const KF = WF.rg,
      zF = KF[0] !== this.originOffset[0] || KF[1] !== this.originOffset[1] || KF[2] !== this.originOffset[2];
    zF && (this.originOffset[0] = KF[0], this.originOffset[1] = KF[1], this.originOffset[2] = KF[2]);
    const CF = jF.eye;
    this.eye[0] = CF[0], this.eye[1] = CF[1], this.eye[2] = CF[2], this.writeShaderPackInputs();
    const qF = jF.projectionMatrix,
      gF = 0 === qF[15];
    let iF = 0;
    (zF || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: lF
    } = this;
    Mj(this.transparentRenderable._worldCenter, jF, Qj), this.resetBatches(gF), this.transparent.length = 0, this.unlit.length = 0;
    const sF = WF.fq.Rq,
      ZF = sF / 2 * Math.sqrt(3);
    let yF = 0;
    const JF = !!this.Yl && zo(this.Yl.defineFor("liquid"));
    let RF = !1;
    const DF = null !== (HF = null === (oF = WF.vY) || void 0 === oF ? void 0 : oF.visibility) && void 0 !== HF ? HF : null,
      hF = this.visCull && gF && 0 === this.compiling && null !== DF && WF.fq.oKF[0] >= this.visCullMinDistance ? this.target : null,
      bF = this.visPassable,
      OF = this.visCandidates,
      YF = this.visCandidateBatches;
    bF.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let XF = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let QF = 0;
    const mF = (FF, pF) => {
      if (!pF) return this.transparent.push(FF), void(QF += 2 * FF.faceCount);
      if (null !== FF.faceGroups && pF.faceCull) {
        if (0 === iF && (iF = (0, HC.d)(qF, jF.renderWidth, jF.renderHeight), iF !== this.faceFocalPx && (this.faceFocalPx = iF, lF = ++this.faceEpoch)), FF.faceEpoch !== lF) {
          FF.faceEpoch = lF;
          const jF = Math.sqrt(FF.distance) + ZF,
            pF = (0, HC.f)(FF.planePX, FF.planeNX, FF.planePY, FF.planeNY, FF.planePZ, FF.planeNZ, this.eye[0] - (FF.origin[0] - this.originOffset[0]), this.eye[1] - (FF.origin[1] - this.originOffset[1]), this.eye[2] - (FF.origin[2] - this.originOffset[2]), (0, HC.e)(jF, iF));
          pF !== FF.faceMask && this.chooseFaceRanges(FF, FF.faceGroups, pF)
        }
        if (0 === FF.rangeCount) return
      } else - 1 !== FF.faceMask && this.drawWhole(FF);
      pF.meshes.push(FF), QF += 2 * ((FF.rangeCount > 0 ? FF.count0 : 0) + (FF.rangeCount > 1 ? FF.count1 : 0))
    };
    for (const MF of this.chunks.values()) {
      zF && this.writeSlot(MF);
      const FF = MF.mesh.visibility;
      FF !== MF.visibility && (MF.visibility = FF, this.slots.setVisibility(MF.slot, FF));
      const {
        material: pF
      } = MF;
      this.geometry.lost(MF) && performance.now() >= MF.lostRetryAt && this.remeshLost(WF, MF);
      const HF = !(null === pF || void 0 === pF || !pF.bindGroup) && this.geometry.backed(MF),
        oF = HF && this.lighting && !MF.vertices.page.twin;
      if (hF && (Number.isNaN(MF.key) && (MF.ci = Math.floor(MF.origin[0] / sF), MF.cj = Math.floor(MF.origin[1] / sF), MF.ck = Math.floor(MF.origin[2] / sF), MF.key = (0, vC.i)(MF.ci, MF.cj, MF.ck)), (!HF || FF < 1 || oF || !this.batchDraws(pF, MF.packed, hF)) && this.visSeeThrough(MF, hF) && bF.add(MF.key)), !HF) continue;
      oF || (MF.lostRemeshes = 0);
      const vF = MF.origin[0] - this.originOffset[0],
        tF = MF.origin[1] - this.originOffset[1],
        KF = MF.origin[2] - this.originOffset[2];
      if (!(0, Rz.e)(jF.frustum, vF, tF, KF, sF)) continue;
      const CF = vF + sF / 2 - this.eye[0],
        qF = tF + sF / 2 - this.eye[1],
        iF = KF + sF / 2 - this.eye[2];
      if (MF.distance = CF * CF + qF * qF + iF * iF, this.lighting && !MF.lit && (yF = Math.max(yF, MF.vertexCount), this.unlit.push(MF)), oF) continue;
      const lF = this.isBlended(pF) ? null : this.batchFor(pF, MF.packed, MF.vertices.page, 1 === FF, gF);
      hF ? (OF[XF] = MF, YF[XF++] = lF) : mF(MF, lF)
    }
    const IF = hF ? this.sweepVisibility(FF, jF, DF) : null;
    null === (vF = (0, jK.B)(WF)) || void 0 === vF || vF.update(jF.frustum, this.originOffset, sF, IF);
    for (let MF = 0; MF < XF; MF++) {
      const FF = OF[MF];
      !IF || IF.isDrawn(FF.ci, FF.cj, FF.ck) ? mF(FF, YF[MF]) : (this.visCulledParts++, this.visCulledTriangles += 2 * FF.faceCount)
    }
    for (const MF of this.transparent) RF ||= JF && MF.material.liquid && !MF.material.customRenderMat;
    this.submittedTriangles = QF, IF && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(FF, jF, IF)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(RF) : RF && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && yF > 0 && this.geometry.lightFullSky(this.unlit, yF);
    for (const MF of this.opaqueBatches) this.chunkSorter.sort(MF.meshes, 1) || MF.meshes.sort(sC);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(ZC)
  }
  sweepVisibility(FF, jF, pF) {
    const {
      fq: HF
    } = FF.Lg, oF = HF.Rq, vF = this.visPassable, WF = this.eye[0] + this.originOffset[0], tF = this.eye[1] + this.originOffset[1], KF = this.eye[2] + this.originOffset[2];
    if (!pF.eyeClear(WF, tF, KF, jF.near, jF.projectionMatrix, HF)) return null;
    const [zF, CF] = HF.oKF, qF = pF.update(WF, tF, KF, oF, zF, CF, vF);
    return this.visSweeps = pF.sweeps, qF ? pF : null
  }
  visSeeThrough(FF, jF) {
    const {
      material: pF
    } = FF;
    return (!pF || !this.isBlended(pF)) && (FF.mesh.visibility < 1 || !(null !== pF && void 0 !== pF && pF.bindGroup) || FF.faceCount > 0 && (!this.geometry.backed(FF) || this.lighting && !FF.vertices.page.twin) || !this.batchDraws(pF, FF.packed, jF))
  }
  batchDraws(FF, jF, pF) {
    var HF;
    const oF = jF ? 2 : 0;
    if (FF === this.visDrawsMaterial && function(FF, jF) {
        return 0 !== (FF & 1 << jF)
      }(this.visDrawsBits, oF)) return 0 !== (this.visDrawsBits & 2 << oF);
    let vF = null !== (HF = this.visBatchDraws.get(FF)) && void 0 !== HF ? HF : 0;
    if (!(vF & 1 << oF)) {
      vF |= 1 << oF | (!!FF.bindGroupLayout && this.canDraw(FF, jF) && !!this.pipelines.get(this.pipelineIdNow(FF, jF, !1, pF)) ? 2 << oF : 0), this.visBatchDraws.set(FF, vF)
    }
    return this.visDrawsMaterial = FF, this.visDrawsBits = vF, 0 !== (vF & 2 << oF)
  }
  runVisCheck(FF, jF, pF) {
    const {
      Lg: HF
    } = FF, {
      fq: oF
    } = HF, vF = oF.Rq, WF = new Set;
    for (const iF of this.chunks.values()) WF.add(iF.key);
    const tF = LW.Matrix.FromArray(jF.viewProjectionMatrix).invert(),
      [KF, zF, CF] = this.originOffset,
      qF = new LW.wl,
      gF = function(FF, jF, pF, HF) {
        const oF = new Set;
        for (let vF = 0; vF < 27; vF++)
          for (let WF = 0; WF < 48; WF++) {
            const tF = pF((WF + .5) / 48 * 2 - 1, (vF + .5) / 27 * 2 - 1);
            WC(FF, jF, [tF[0] - jF[0], tF[1] - jF[1], tF[2] - jF[2]], HF, oF)
          }
        return oF
      }({
        R7: (FF, jF, pF) => oF.R7(FF, jF, pF),
        occluders: pF.occluders,
        opaque: pF.opaque,
        Jq: vF,
        isDrawn: (FF, jF, HF) => pF.isDrawn(FF, jF, HF),
        hasParts: (FF, jF, pF) => WF.has((0, vC.i)(FF, jF, pF))
      }, [this.eye[0] + KF, this.eye[1] + zF, this.eye[2] + CF], ((FF, jF) => (LW.wl.TransformCoordinatesFromFloatsToRef(FF, jF, .5, tF, qF), [qF.x + KF, qF.y + zF, qF.z + CF])), (oF.oKF[0] + 1) * vF);
    this.visViolations = gF.size;
    for (const iF of gF) this.warnOnce(`vis:${iF}`, `Lite terrain cave culling skipped chunk ${iF}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const FF = this.Yl;
    !FF || 0 === FF.defineFor("terrain") && 0 === FF.defineFor("liquid") || (this.shaderPackInputs ??= new dt(this.device, FF.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(FF, this.eye, this.lighting))
  }
  bindShaderPackInputs(FF, jF, pF) {
    var HF, oF, vF, WF;
    let tF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const KF = this.packVariant(jF, pF);
    if (void 0 === KF) return;
    this.shaderPackInputs || (this.shaderPackInputs = new dt(this.device, pF.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(pF, this.eye, this.lighting));
    const zF = zo(KF) ? null !== (HF = null === (oF = this.sceneDepth) || void 0 === oF ? void 0 : oF.view) && void 0 !== HF ? HF : this.standIn() : null,
      CF = tF ? null !== (vF = null === (WF = this.shadowMask) || void 0 === WF ? void 0 : WF.view) && void 0 !== vF ? vF : this.standIn() : null;
    this.shaderPackInputs.bind(FF, zF, Lt(KF, !!this.sunShadow), CF, xt(KF), ft(KF), Vt(KF))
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
    var FF, jF;
    return null !== (FF = null === (jF = this.shaderPackInputs) || void 0 === jF ? void 0 : jF.bindGroupFor(null, !0)) && void 0 !== FF ? FF : null
  }
  resetBatches(FF) {
    const jF = this.opaqueBatches;
    let pF = 0;
    for (const HF of jF) HF.meshes.length > 0 && (HF.meshes.length = 0, HF.faceCull = this.batchFaceCull(HF.material, FF), jF[pF++] = HF);
    jF.length = pF
  }
  orderBatches() {
    const FF = this.opaqueBatches;
    for (let jF = 0; jF < FF.length; jF++) {
      const pF = FF[jF];
      pF.group = jF;
      for (let HF = 0; HF < jF; HF++) {
        const jF = FF[HF];
        if (jF.material === pF.material && jF.packed === pF.packed) {
          pF.group = jF.group;
          break
        }
      }
      pF.nearest = pF.meshes.length > 0 ? pF.meshes[0].distance : 1 / 0
    }
    FF.sort(tC)
  }
  batchFor(FF, jF, pF, HF, oF) {
    for (const WF of this.opaqueBatches)
      if (WF.material === FF && WF.packed === jF && WF.page === pF && WF.resting === HF) return WF;
    const vF = {
      material: FF,
      packed: jF,
      page: pF,
      resting: HF,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(FF, oF)
    };
    return this.opaqueBatches.push(vF), vF
  }
  batchFaceCull(FF, jF) {
    return !(!jF || !(0, pC.u)(FF.model)) && (!this.Yl || ! function(FF) {
      var jF;
      return !(null === (jF = (0, aj.f)(FF)) || void 0 === jF || !jF.movesVertices)
    }(this.packVariant(FF, this.Yl)))
  }
  writeFrameUniforms(FF, jF) {
    const pF = this.frameUniforms,
      HF = Jo;
    if ((0, yz.C)(FF, pF), pF[HF.fogInfos] = jF.fogEnabled ? jF.fogMode : 0, pF[HF.fogInfos + 1] = jF.fogStart, pF[HF.fogInfos + 2] = jF.fogEnd, pF[HF.fogInfos + 3] = jF.fogDensity, pF.set(jF.fogColour, HF.fogColour), pF[HF.outputHeight] = jF.renderHeight, pF.set(jF.ambientColour, HF.sceneAmbient), (0, yz.u)(jF, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const jF = (0, xz.f)(FF.ys, FF.Bl, FF.Al);
      for (let FF = 0; FF < 4; FF++) pF[HF.aoLevels + FF] = jF[FF] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, pF)
  }
  animateMaterials(FF) {
    const jF = Do.anim;
    for (const pF of this.materials.values()) pF.animated && (pF.uniformData[jF] = FF, this.device.queue.writeBuffer(pF.uniformBuffer, 4 * jF, pF.uniformData, jF, 1))
  }
  canDraw(FF, jF) {
    return !("atlas" === FF.texture && !jF) || (this.warnOnce(`stride:${FF.id}`, `Lite terrain: material "${FF.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(FF, jF) {
    let pF = 0;
    FF.setBindGroup(1, this.frameBindGroup);
    for (const HF of this.opaqueBatches) {
      if (!HF.meshes.length || !this.canDraw(HF.material, HF.packed)) continue;
      const oF = this.pipelineFor(HF.material, HF.packed, jF, HF.resting);
      oF && (FF.setPipeline(oF), FF.setBindGroup(2, HF.material.bindGroup), this.Yl && this.bindShaderPackInputs(FF, HF.material, this.Yl, this.prepassOf.has(oF)), pF += this.drawBatch(FF, HF))
    }
    return pF
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(FF, jF, pF) {
    const HF = this.target,
      oF = this.Yl;
    if (!HF || !oF || 0 === this.maskPipelines) return 0;
    let vF = 0,
      WF = null;
    this.geometry.setDrawing(!0);
    try {
      for (const tF of this.opaqueBatches) {
        if (!tF.meshes.length || !this.canDraw(tF.material, tF.packed)) continue;
        const KF = this.pipelineFor(tF.material, tF.packed, HF, tF.resting),
          zF = KF && this.prepassOf.get(KF);
        zF && (WF || (WF = FF.beginRenderPass(jF), WF.setBindGroup(0, pF), WF.setBindGroup(1, this.frameBindGroup)), WF.setPipeline(zF), WF.setBindGroup(2, tF.material.bindGroup), this.bindShaderPackInputs(WF, tF.material, oF, !0), vF += this.drawBatch(WF, tF))
      }
    } finally {
      var tF;
      null === (tF = WF) || void 0 === tF || tF.end(), this.geometry.setDrawing(!1)
    }
    return vF
  }
  drawBatch(FF, jF) {
    let pF = 0;
    for (const HF of jF.meshes) {
      const {
        rangeCount: jF
      } = HF;
      jF > 0 && (pF += this.geometry.draw(FF, HF, this.lighting, HF.first0, HF.count0), jF > 1 && (pF += this.geometry.draw(FF, HF, this.lighting, HF.first1, HF.count1)))
    }
    return pF
  }
  drawTransparent(FF, jF) {
    let pF = 0,
      HF = null,
      oF = null;
    FF.setBindGroup(1, this.frameBindGroup);
    for (const vF of this.transparent) {
      const WF = vF.material;
      if (!this.canDraw(WF, vF.packed)) continue;
      const tF = this.pipelineFor(WF, vF.packed, jF);
      tF && (tF !== HF && (FF.setPipeline(tF), HF = tF, this.Yl && this.bindShaderPackInputs(FF, WF, this.Yl)), WF !== oF && (FF.setBindGroup(2, WF.bindGroup), oF = WF), pF += this.geometry.draw(FF, vF, this.lighting))
    }
    return pF
  }
}

function lC(FF, jF, pF, HF) {
  return `${Eo(FF)}|${FF.atlasLayers}|${FF.dFF}|${jF}|${pF}|${HF._colorFormat}|${HF._depthStencilFormat}|${HF._sampleCount}`
}

function sC(FF, jF) {
  return FF.distance - jF.distance
}

function ZC(FF, jF) {
  return jF.distance - FF.distance
}
class yC {
  constructor() {
    this.left = []
  }
  sort(FF, jF) {
    for (let pF = 0; pF < FF.length; pF++) {
      const jF = FF[pF].distance;
      if (jF - jF !== 0) return !1
    }
    return this.sortRange(FF, 0, FF.length, jF), !0
  }
  sortRange(FF, jF, pF, HF) {
    if (pF - jF <= 16) {
      for (let oF = jF + 1; oF < pF; oF++) {
        const pF = FF[oF],
          vF = HF * pF.distance;
        let WF = oF - 1;
        for (; WF >= jF && HF * FF[WF].distance > vF; WF--) FF[WF + 1] = FF[WF];
        FF[WF + 1] = pF
      }
      return
    }
    const oF = jF + pF >>> 1;
    if (this.sortRange(FF, jF, oF, HF), this.sortRange(FF, oF, pF, HF), HF * FF[oF - 1].distance <= HF * FF[oF].distance) return;
    const {
      left: vF
    } = this, WF = oF - jF;
    for (let CF = 0; CF < WF; CF++) vF[CF] = FF[jF + CF];
    let tF = 0,
      KF = oF,
      zF = jF;
    for (; tF < WF && KF < pF;) FF[zF++] = HF * FF[KF].distance < HF * vF[tF].distance ? FF[KF++] : vF[tF++];
    for (; tF < WF;) FF[zF++] = vF[tF++]
  }
}
const JC = Math.ceil(102);

function RC(FF, jF, pF, HF) {
  let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jF;
  const vF = Math.min(jF, pF),
    WF = new Uint32Array(jH(HF));
  for (let tF = 0; tF < HF; tF++) {
    const jF = Math.floor(tF * vF / HF),
      pF = Math.max(jF + 1, Math.floor((tF + 1) * vF / HF));
    for (let KF = 0; KF < HF; KF++) {
      const zF = Math.floor(KF * vF / HF),
        CF = Math.max(zF + 1, Math.floor((KF + 1) * vF / HF));
      let qF = 0;
      for (let HF = jF; HF < pF; HF++)
        for (let jF = zF; jF < CF; jF++) FF[HF * oF + jF] >= JC && qF++;
      if (2 * qF >= (pF - jF) * (CF - zF)) {
        const FF = KF + HF * tF;
        WF[FF >>> 5] |= 1 << (31 & FF)
      }
    }
  }
  return WF
}

function DC(FF) {
  return Math.max(1, Math.min(16, FF))
}
class hC {
  constructor(FF, jF) {
    let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = FF, this.loadTexture = jF, this.warn = pF, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(FF, jF) {
    return (FF.Yk !== this.builtVersion || this.blockCaster.length !== jF) && (this.build(FF, jF), !0)
  }
  build(FF, jF) {
    this.builtVersion = FF.Yk;
    const pF = new Uint16Array(jF),
      HF = new Map;
    for (let oF = 1; oF < jF; oF++) {
      const jF = this.classify(FF, oF, HF);
      if (null === jF || jF === rp) {
        pF[oF] = null === jF ? 0 : rp;
        continue
      }
      let vF = this.byKey.get(jF.key);
      void 0 === vF && (vF = this.allocate(jF), this.byKey.set(jF.key, vF)), pF[oF] = vF
    }
    this.blockCaster = pF, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(FF, jF) {
    const pF = FF.NFF[jF];
    if ("function" !== typeof pF) return pF;
    try {
      return pF()
    } catch (HF) {
      return this.warnOnce(`Sun shadows: no caster option for block ${jF}: ${HF instanceof Error?HF.message:String(HF)}`), null
    }
  }
  classify(FF, jF, pF) {
    const HF = this.option(FF, jF);
    if ("none" === HF) return null;
    if (HF && HF.planes.length > 0) {
      const FF = HF.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(FF)}`,
        planes: FF
      }
    }
    if (FF.ai[jF]) return null;
    const oF = FF.Vi[jF] ? FF.Vk(jF) : null;
    if (oF && oF.length >= 6) {
      const FF = function(FF) {
        const jF = new Uint32Array(16);
        for (let pF = 0; pF + 6 <= FF.length; pF += 6) {
          const HF = [0, 1, 2].map((jF => Math.max(0, Math.ceil(8 * FF[pF + jF] - .5)))),
            oF = [0, 1, 2].map((jF => Math.min(7, Math.floor(8 * FF[pF + jF + 3] - .5))));
          for (let FF = HF[2]; FF <= oF[2]; FF++)
            for (let pF = HF[1]; pF <= oF[1]; pF++)
              for (let vF = HF[0]; vF <= oF[0]; vF++) {
                const HF = vF + 8 * (pF + 8 * FF);
                jF[HF >>> 5] |= 1 << (31 & HF)
              }
        }
        return jF
      }(oF);
      return function(FF) {
        return FF.every((FF => 4294967295 === FF))
      }(FF) ? rp : FF.every((FF => 0 === FF)) ? null : {
        kind: "shape",
        key: `shape:${FF.join(",")}`,
        mask: FF
      }
    }
    if (FF.pI[jF] || !FF.Rs[jF]) return null;
    const vF = [0, 1, 2, 3, 4, 5].map((HF => {
      const oF = FF.Ds[6 * jF + HF];
      let vF = pF.get(oF);
      return void 0 === vF && (vF = function(FF) {
        if (!FF || FF.Ls) return null;
        const {
          EFF: jF,
          dFF: pF,
          VFF: HF
        } = FF;
        if (!jF || !pF || !(pF > 0) || void 0 === HF || !(HF >= 0)) return null;
        const oF = jF[0],
          vF = pF * pF * 4;
        if (!oF || oF.byteLength < vF) return null;
        const WF = Math.floor(oF.byteLength / vF),
          tF = jF[Math.floor(HF / WF)];
        if (!tF) return null;
        const KF = new Uint8Array(tF.buffer, tF.byteOffset, tF.byteLength),
          zF = HF % WF * vF;
        if (zF + vF > KF.length) return null;
        const CF = new Uint8Array(pF * pF);
        let qF = !1;
        for (let gF = 0; gF < CF.length; gF++) CF[gF] = KF[zF + 4 * gF + 3], qF ||= CF[gF] < JC;
        return qF ? {
          alpha: CF,
          width: pF
        } : null
      }(FF.Ts(oF)), pF.set(oF, vF)), vF
    }));
    if (vF.every((FF => null === FF))) return rp;
    const WF = DC(Math.max(...vF.map((FF => {
        var jF;
        return null !== (jF = null === FF || void 0 === FF ? void 0 : FF.width) && void 0 !== jF ? jF : 1
      })))),
      tF = new Uint32Array(jH(WF)).fill(4294967295),
      KF = vF.map((FF => null === FF ? tF : RC(FF.alpha, FF.width, FF.width, WF)));
    return {
      kind: "cutout",
      key: `cutout:${WF}:${KF.map((FF=>FF.join(","))).join("|")}`,
      size: WF,
      faces: KF
    }
  }
  allocate(FF) {
    if (this.nextCaster >= pH) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const jF = this.nextCaster++;
    if (this.writeCaster(jF, kp, 0, 0, 0), "shape" === FF.kind) {
      const pF = this.allocateMask(FF.mask.length);
      pF >= 0 && (this.sink(pF, FF.mask), this.writeCaster(jF, Pp, pF, 0, 8))
    } else if ("cutout" === FF.kind) {
      const pF = jH(FF.size),
        HF = this.allocateMask(6 * pF);
      if (HF >= 0) {
        const oF = new Uint32Array(6 * pF);
        FF.faces.forEach(((FF, jF) => {
          oF.set(FF, jF * pF)
        })), this.sink(HF, oF), this.writeCaster(jF, FH, HF, 0, FF.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(jF, FF.planes).finally((() => {
      this.planesLoading--
    })));
    return jF
  }
  async loadPlanes(FF, jF) {
    const pF = await Promise.all(jF.map((FF => this.texture(FF.texture))));
    if (pF.some((FF => null === FF))) return;
    const HF = pF,
      oF = DC(Math.max(...HF.map((FF => Math.min(FF.width, FF.height))))),
      vF = jH(oF),
      WF = this.allocateMask(jF.length * (4 + vF));
    if (WF < 0) return;
    const tF = new Uint32Array(jF.length * (4 + vF)),
      KF = 4 * jF.length;
    jF.forEach(((FF, jF) => {
      const pF = WF + KF + jF * vF;
      tF.set(function(FF, jF) {
        const [pF, HF] = FF.tangent, oF = Math.hypot(pF, HF) || 1, vF = pF / oF, WF = HF / oF, tF = FF.centre[0] * WF - FF.centre[1] * vF, KF = new Uint32Array(4);
        return new Float32Array(KF.buffer, 0, 3).set([vF, WF, tF]), KF[3] = jF, KF
      }(FF, pF), 4 * jF), tF.set(RC(HF[jF].alpha, HF[jF].width, HF[jF].height, oF), KF + jF * vF)
    })), this.sink(WF, tF), this.writeCaster(FF, Np, WF, jF.length, oF)
  }
  texture(FF) {
    let jF = this.textures.get(FF);
    return jF || (jF = this.loadTexture(FF).catch((jF => (this.warn(`Sun shadows: no mask for ${FF}: ${jF instanceof Error?jF.message:String(jF)}`), null))), this.textures.set(FF, jF)), jF
  }
  allocateMask(FF) {
    if (this.nextMaskWord + FF > HH) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const jF = 32768 + this.nextMaskWord;
    return this.nextMaskWord += FF, jF
  }
  writeCaster(FF, jF, pF, HF, oF) {
    this.sink(0 + 4 * FF, Uint32Array.of(jF, pF, HF, oF))
  }
  warnOnce(FF) {
    this.warned.has(FF) || (this.warned.add(FF), this.warn(FF))
  }
}
var bC = pF(4171);

function OC(FF) {
  return !FF.fs && !FF.FQ && !FF.Ks
}

function YC() {
  return {
    bricks: new Uint32Array(Bp),
    cells: new Uint16Array(32768),
    special: new Uint8Array(dp)
  }
}
class XC {
  constructor(FF, jF, pF) {
    let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = FF, this.writeVoxels = jF, this.writePool = pF, this.warn = HF, this.eyeChunk = null, this.slotChunk = new Array(Lp).fill(null), this.slotVersion = new Float64Array(Lp).fill(-1), this.slotPool = new Array(Lp).fill(null), this.starved = new Uint8Array(Lp), this.queue = [], this.queued = new Uint8Array(Lp), this.queueSorted = !0, this.freePool = new Uint32Array(oH), this.freeCount = oH, this.casterTable = null, this.warnedPool = !1, this.scratch = YC(), this.victimScratch = YC(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Lp), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let oF = 0; oF < oH; oF++) this.freePool[oF] = 65535 - oF
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return oH - this.freeCount
  }
  chunkAdded(FF) {
    if (null === this.eyeChunk || !this.inRadius(FF.i, FF.j, FF.k)) return;
    const jF = Sp(FF.i, FF.j, FF.k);
    this.slotChunk[jF] = FF, this.slotVersion[jF] = -1, this.enqueue(jF)
  }
  update(FF, jF, pF) {
    const HF = this.casters.blockCaster;
    if (HF !== this.casterTable) {
      this.casterTable = HF;
      for (let FF = 0; FF < Lp; FF++) this.slotVersion[FF] = -1, this.slotChunk[FF] && this.enqueue(FF)
    }
    const oF = Math.floor(FF[0] / 32),
      vF = Math.floor(FF[1] / 32),
      WF = Math.floor(FF[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== oF || this.eyeChunk[1] !== vF || this.eyeChunk[2] !== WF) && (this.eyeChunk = [oF, vF, WF], this.follow(jF), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let tF = 0; tF < Lp; tF++) {
      const FF = this.slotChunk[tF];
      FF && (FF.BX || FF.qs !== this.slotVersion[tF]) && this.enqueue(tF)
    }
    this.drain(pF), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(FF, jF) {
    this.records.set(jF, 4 * FF), this.windowTopStale = !0, this.writeVoxels(4 * FF, jF)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const FF = this.records;
    let jF = -1 / 0;
    for (let HF = 0; HF < FF.length; HF += 4) {
      const pF = 255 & FF[HF + 3];
      pF !== ap && pF !== Vp || !this.inRadius(FF[HF], FF[HF + 1], FF[HF + 2]) || (jF = Math.max(jF, FF[HF + 1] * Ip + (FF[HF + 3] >>> 8)))
    }
    const pF = jF === -1 / 0 ? 1 : jF + Up;
    pF !== this.windowTop[0] && (this.windowTop[0] = pF, this.writeVoxels(Ap, this.windowTop))
  }
  follow(FF) {
    const jF = this.eyeChunk,
      [pF, HF, oF] = Mp;
    for (let WF = -oF; WF <= oF; WF++)
      for (let oF = -HF; oF <= HF; oF++)
        for (let HF = -pF; HF <= pF; HF++) {
          var vF;
          const pF = jF[0] + HF,
            tF = jF[1] + oF,
            KF = jF[2] + WF,
            zF = Sp(pF, tF, KF),
            CF = this.slotChunk[zF];
          if (CF && !CF.BX && CF.i === pF && CF.j === tF && CF.k === KF) continue;
          const qF = null !== (vF = FF(pF, tF, KF)) && void 0 !== vF ? vF : null;
          CF && (CF.i !== pF || CF.j !== tF || CF.k !== KF) && this.slotPool[zF] && (this.release(zF), this.record.fill(0), this.writeRecord(zF, this.record)), this.slotChunk[zF] = qF, this.slotVersion[zF] = -1, (qF || CF) && this.enqueue(zF)
        }
  }
  requeueStarved() {
    for (let FF = 0; FF < Lp; FF++) this.starved[FF] && this.slotChunk[FF] && this.enqueue(FF)
  }
  enqueue(FF) {
    this.queued[FF] || (this.queued[FF] = 1, this.queue.push(FF), this.queueSorted = !1)
  }
  drain(FF) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const FF = new Map;
      for (const jF of this.queue) FF.set(jF, this.slotDistance(jF));
      this.queue.sort(((jF, pF) => FF.get(pF) - FF.get(jF))), this.queueSorted = !0
    }
    const jF = performance.now();
    let pF = 0;
    const HF = [];
    for (; this.queue.length > 0 && (0 === pF || performance.now() - jF < FF);) {
      const FF = this.queue.pop(),
        jF = this.slotChunk[FF];
      !jF || jF.BX || OC(jF) ? (this.queued[FF] = 0, this.encodeSlot(FF), pF++) : HF.push(FF)
    }
    for (let oF = HF.length - 1; oF >= 0; oF--) this.queue.push(HF[oF])
  }
  slotDistance(FF) {
    const jF = this.slotChunk[FF],
      pF = this.eyeChunk;
    return jF ? Math.max(Math.abs(jF.i - pF[0]), Math.abs(jF.j - pF[1]), Math.abs(jF.k - pF[2])) : 0
  }
  inRadius(FF, jF, pF) {
    const HF = this.eyeChunk,
      [oF, vF, WF] = Mp;
    return Math.abs(FF - HF[0]) <= oF && Math.abs(jF - HF[1]) <= vF && Math.abs(pF - HF[2]) <= WF
  }
  release(FF) {
    const jF = this.slotPool[FF];
    if (jF) {
      for (let FF = jF.length - 1; FF >= 0; FF--) this.freePool[this.freeCount++] = jF[FF];
      this.slotPool[FF] = null
    }
  }
  encodeSlot(FF) {
    var jF, pF, HF, oF, vF;
    let WF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      tF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const KF = null !== (jF = null === (pF = this.slotPool[FF]) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0;
    this.release(FF), this.starved[FF] = 0;
    const zF = this.slotChunk[FF],
      CF = this.record;
    if (!zF || zF.BX || !zF.Fi) return this.slotChunk[FF] = null, this.slotVersion[FF] = -1, CF.fill(0), this.writeRecord(FF, CF), void(KF > 0 && this.requeueStarved());
    this.slotVersion[FF] = zF.qs;
    const qF = this.encodeBricks(zF, FF, WF, tF);
    CF[0] = zF.i, CF[1] = zF.j, CF[2] = zF.k, CF[3] = qF, this.writeRecord(FF, CF), null === (HF = this.encoded) || void 0 === HF || HF.call(this, zF), tF && (null !== (oF = null === (vF = this.slotPool[FF]) || void 0 === vF ? void 0 : vF.length) && void 0 !== oF ? oF : 0) < KF && this.requeueStarved()
  }
  encodeBricks(FF, jF, pF, HF) {
    if (FF.Ml) return fp;
    const oF = this.casters.blockCaster,
      {
        data: vF,
        stride: WF,
        offset: tF
      } = FF.Fi,
      [KF, zF, CF] = WF,
      qF = Ip,
      {
        bricks: gF,
        cells: iF,
        special: lF
      } = pF;
    gF.fill(0), lF.fill(0);
    let sF = 0,
      ZF = 0,
      yF = 0;
    for (let JF = 0; JF < qF; JF++) {
      const jF = JF >> 2,
        pF = 3 & JF,
        HF = FF.Hl[JF],
        WF = HF === bC.f ? -1 : HF < oF.length ? oF[HF] : 0;
      if (0 !== WF)
        for (let FF = 0; FF < qF; FF++) {
          const HF = FF >> 2,
            RF = 3 & FF;
          let DF = tF + FF * KF + JF * zF;
          for (let FF = 0; FF < qF; FF++, DF += CF) {
            let tF = WF;
            if (tF < 0) {
              const FF = vF[DF];
              if (tF = FF < oF.length ? oF[FF] : 0, 0 === tF) continue
            }
            const KF = wp(HF, jF, FF >> 2),
              zF = cp(RF, pF, 3 & FF);
            gF[3 * KF + (zF >>> 5)] |= 1 << (31 & zF), iF[KF * Ep + zF] = tF, sF++, yF = JF, tF === rp ? ZF++ : lF[KF] = 1
          }
        }
    }
    return 0 === sF ? fp : 32768 === ZF ? ap | yF << 8 : (this.writePoolEntries(jF, pF, HF), this.writeVoxels(np + jF * Bp, gF), Vp | yF << 8)
  }
  writePoolEntries(FF, jF, pF) {
    const {
      bricks: HF,
      cells: oF,
      special: vF
    } = jF, WF = this.entry;
    let tF = 0;
    for (let CF = 0; CF < dp; CF++) tF += vF[CF];
    if (0 === tF) return;
    pF && this.freeCount < tF && this.evictBeyond(FF, tF);
    const KF = new Uint32Array(pF ? Math.min(tF, this.freeCount) : 0);
    let zF = 0;
    for (let CF = 0; CF < dp; CF++) {
      if (!vF[CF]) continue;
      const pF = 3 * CF;
      if (zF === KF.length) {
        this.dropSpecials(jF, CF), this.starved[FF] = 1;
        continue
      }
      const tF = this.freePool[--this.freeCount];
      KF[zF++] = tF;
      for (let FF = 0; FF < Ep; FF++) {
        const jF = HF[pF + (FF >>> 5)] >>> (31 & FF) & 1 ? oF[CF * Ep + FF] : 0;
        1 & FF ? WF[FF >> 1] |= jF << 16 : WF[FF >> 1] = jF
      }
      HF[pF + 2] = tF + 1, this.writePool(vH + 32 * tF, WF)
    }
    KF.length > 0 && (this.slotPool[FF] = KF)
  }
  evictBeyond(FF, jF) {
    const pF = this.slotDistance(FF),
      HF = [];
    for (let oF = 0; oF < Lp; oF++) oF !== FF && this.slotPool[oF] && this.slotDistance(oF) > pF && HF.push(oF);
    HF.sort(((FF, jF) => this.slotDistance(jF) - this.slotDistance(FF)));
    for (const oF of HF) {
      if (this.freeCount >= jF) return;
      const FF = this.slotChunk[oF];
      FF && !FF.BX && FF.Fi && (FF.qs === this.slotVersion[oF] || OC(FF)) && this.encodeSlot(oF, this.victimScratch, !1)
    }
  }
  dropSpecials(FF, jF) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const pF = 3 * jF;
    for (let HF = 0; HF < Ep; HF++) FF.cells[jF * Ep + HF] !== rp && (FF.bricks[pF + (HF >>> 5)] &= ~(1 << (31 & HF)))
  }
}
class QC {
  constructor(FF) {
    this.device = FF, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new ZH, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.fq = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = FF.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = FF.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(FF, jF, pF) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: HF
    } = this;
    HF.Dq(FF, jF), pF.forEachSunShadowCaster((FF => {
      this.add(FF)
    })), HF.finish();
    const oF = 0 === HF.parts;
    if (oF && this.uploadedEmpty) return;
    this.uploadedEmpty = oF;
    const {
      queue: vF
    } = this.device, {
      words: WF
    } = HF;
    vF.writeBuffer(this.frameBuffer, 0, WF, 0, 16385), HF.refs > 0 && vF.writeBuffer(this.frameBuffer, 65540, WF, zH, HF.refs), oF || vF.writeBuffer(this.frameBuffer, 327684, WF, CH, HF.parts * KH)
  }
  add(FF) {
    const jF = this.gridFor(FF);
    if (!jF) return;
    const {
      frame: pF
    } = this, {
      fq: HF,
      worldAt: oF,
      instances: vF,
      instanceCount: WF,
      thin: tF
    } = FF;
    if (vF)
      for (let KF = 0; KF < WF; KF++) tF ? (JH(vF, 16 * KF, HF, oF, this.fq), pF.add(jF, this.fq)) : pF.add(jF, vF, 16 * KF);
    else pF.add(jF, HF, oF)
  }
  gridFor(FF) {
    let {
      geometry: jF,
      indexed: pF,
      first: HF,
      count: oF,
      skip: vF
    } = FF, WF = this.grids.get(jF);
    WF || (WF = new Map, this.grids.set(jF, WF));
    const tF = `${pF?HF:-1-HF}:${oF}:${null!==vF&&void 0!==vF?vF:""}`;
    let KF = WF.get(tF);
    if (void 0 !== KF || this.gridsFull) return KF;
    const zF = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = zF + 2;
    else if (zF > this.bakeDeadline) return;
    return KF = this.bake(jF, pF, HF, oF, vF), void 0 !== KF && WF.set(tF, KF), KF
  }
  bake(FF, jF, pF, HF, oF) {
    const vF = FF.vertexAttributes.find((FF => "position" === FF.kind)),
      WF = vF ? function(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const vF = FF => jF ? jF[pF + FF] : pF + FF,
          WF = FF => null !== oF && [0, 1, 2].some((jF => {
            const pF = vF(FF + jF);
            return pF >= oF[0] && pF < oF[1]
          })),
          tF = [1 / 0, 1 / 0, 1 / 0],
          KF = [-1 / 0, -1 / 0, -1 / 0];
        for (let JF = 0; JF + 2 < HF; JF += 3)
          if (!WF(JF))
            for (let jF = 0; jF < 3; jF++) {
              const pF = vF(JF + jF);
              for (let jF = 0; jF < 3; jF++) tF[jF] = Math.min(tF[jF], FF[3 * pF + jF]), KF[jF] = Math.max(KF[jF], FF[3 * pF + jF])
            }
        const zF = Math.max(KF[0] - tF[0], KF[1] - tF[1], KF[2] - tF[2]);
        if (!(zF > 0)) return null;
        const CF = zF / 64,
          qF = [0, 0, 0],
          gF = [0, 0, 0],
          iF = [0, 0, 0];
        for (let JF = 0; JF < 3; JF++) qF[JF] = Math.min(65, Math.ceil((KF[JF] - tF[JF]) / CF) + 1), gF[JF] = tF[JF] - CF / 2, iF[JF] = gF[JF] + qF[JF] * CF;
        const lF = new Uint32Array(Math.ceil(qF[0] * qF[1] * qF[2] / 32)),
          sF = new Float64Array(9),
          ZF = [0, 0, 0],
          yF = [0, 0, 0];
        for (let JF = 0; JF + 2 < HF; JF += 3)
          if (!WF(JF)) {
            for (let jF = 0; jF < 3; jF++) {
              const pF = vF(JF + jF);
              for (let HF = 0; HF < 3; HF++) sF[3 * jF + HF] = FF[3 * pF + HF]
            }
            for (let FF = 0; FF < 3; FF++) {
              const jF = Math.min(sF[FF], sF[3 + FF], sF[6 + FF]),
                pF = Math.max(sF[FF], sF[3 + FF], sF[6 + FF]);
              ZF[FF] = Math.max(0, Math.floor((jF - gF[FF]) / CF - 1e-6)), yF[FF] = Math.min(qF[FF] - 1, Math.floor((pF - gF[FF]) / CF + 1e-6))
            }
            for (let FF = ZF[2]; FF <= yF[2]; FF++)
              for (let jF = ZF[1]; jF <= yF[1]; jF++)
                for (let pF = ZF[0]; pF <= yF[0]; pF++)
                  if (RH(sF, gF[0] + (pF + .5) * CF, gF[1] + (jF + .5) * CF, gF[2] + (FF + .5) * CF, CF / 2)) {
                    const HF = pF + qF[0] * (jF + qF[1] * FF);
                    lF[HF >>> 5] |= 1 << (31 & HF)
                  }
          } return {
          words: lF,
          lo: gF,
          hi: iF,
          cell: CF,
          dims: qF
        }
      }((0, NW.j)(vF, FF.vertexCount), jF ? FF.indexData : null, pF, HF, oF) : null;
    if (!WF) return null;
    const {
      words: tF,
      ...KF
    } = WF;
    if (this.gridTop + tF.length > gH) return void(this.gridsFull = !0);
    const zF = this.gridTop;
    return this.gridTop += tF.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * zF, tF), {
      ...KF,
      at: zF
    }
  }
}
const mC = Math.cos(1 * Math.PI / 180);

function IC(FF, jF) {
  return FF[0] * jF[0] + FF[1] * jF[1] + FF[2] * jF[2] < mC
}
async function MC(FF) {
  const {
    pixels: jF,
    width: pF,
    height: HF
  } = await Fj(FF), oF = new Uint8Array(pF * HF);
  for (let vF = 0; vF < oF.length; vF++) oF[vF] = jF[4 * vF + 3];
  return {
    width: pF,
    height: HF,
    alpha: oF
  }
}
class TC {
  constructor(FF, jF) {
    this.device = FF, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(hH.p), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = FF.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = FF.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * ep,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = FF.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [pF, HF, oF] = hH.t;
    this.volume = FF.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: pF,
        height: HF,
        depthOrArrayLayers: oF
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
      size: hH.p,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = jF ? new QC(FF) : null, this.entityStandIn = jF ? null : FF.createBuffer({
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
    var FF, jF;
    const pF = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || pF.push("Lite sun shadow volume pipeline compiling");
    const HF = null !== (FF = null === (jF = this.casters) || void 0 === jF ? void 0 : jF.planesLoading) && void 0 !== FF ? FF : 0;
    return HF > 0 && pF.push(`${HF} Lite sun shadow plane casters loading their textures`), pF
  }
  entries() {
    var FF, jF, pF, HF;
    const oF = fj.v;
    return [{
      binding: oF.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: oF.Fi,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: oF.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: oF.volume,
      resource: this.volumeView
    }, {
      binding: oF.sampler,
      resource: this.volumeSampler
    }, {
      binding: oF.entities,
      resource: {
        buffer: null !== (FF = null === (jF = this.entities) || void 0 === jF ? void 0 : jF.frameBuffer) && void 0 !== FF ? FF : this.entityStandIn
      }
    }, {
      binding: oF.entityGrids,
      resource: {
        buffer: null !== (pF = null === (HF = this.entities) || void 0 === HF ? void 0 : HF.gridBuffer) && void 0 !== pF ? pF : this.entityStandIn
      }
    }]
  }
  prepare(FF, jF, pF) {
    var HF;
    this.entitiesThisFrame = !1;
    const oF = null !== (HF = null === pF || void 0 === pF ? void 0 : pF.sunShadowReach()) && void 0 !== HF ? HF : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!pF || !oF.sunShadow && !oF.airShadow) return void(this.volumeHolds = null);
    if (FF.fq.Rq !== Ip) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${FF.fq.Rq}; everything is lit.`)));
    const vF = this.start(FF);
    this.casters.update(FF.iq, FF.iq.Vi.length);
    const WF = FF.rg;
    for (let gF = 0; gF < 3; gF++) this.eye[gF] = jF[gF] + WF[gF];
    const tF = (0, hH.x)(this.eye);
    this.staleNear = tF;
    const KF = FF.fq.Es;
    vF.update(this.eye, ((FF, jF, pF) => KF.ds(FF, jF, pF)), 1);
    const zF = (0, hH.v)(pF.sunDirection()),
      CF = vF.eyeChunk,
      qF = this.uniformInts;
    for (let gF = 0; gF < 3; gF++) qF[gF] = CF[gF], qF[4 + gF] = tF[gF];
    this.entitiesThisFrame = null !== this.entities && oF.sunShadow, this.entitiesThisFrame && sH(this.uniformFloats, 8, jF, zF), null !== this.volumeHolds && (this.castersWritten || IC(zF, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(tF, zF, CF)
  }
  markStale(FF) {
    const jF = this.staleNear,
      pF = Ip,
      HF = [FF.i * pF, FF.j * pF, FF.k * pF];
    for (let vF = 0; vF < 3; vF++)
      if (HF[vF] + pF <= jF[vF] - pF || HF[vF] >= jF[vF] + hH.t[vF] + pF) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const oF = this.stale;
    for (let vF = 0; vF < oF.length; vF += 4)
      if (oF[vF] === FF.i && oF[vF + 1] === FF.j && oF[vF + 2] === FF.k) return void(oF[vF + 3] = this.swept);
    if (16 === oF.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    oF.push(FF.i, FF.j, FF.k, this.swept)
  }
  writeStale() {
    const FF = this.swept,
      jF = this.stale;
    this.staleAll && FF - this.staleAllSwept >= hH.h && (this.staleAll = !1, jF.length = 0);
    let pF = 0;
    for (let oF = 0; oF < jF.length; oF += 4)
      if (FF - jF[oF + 3] < hH.h) {
        for (let FF = 0; FF < 4; FF++) jF[pF + FF] = jF[oF + FF];
        pF += 4
      } jF.length = pF;
    const HF = this.uniformInts;
    HF[3] = this.staleAll ? 5 : pF / 4;
    for (let oF = 0; oF < 4; oF++)
      for (let FF = 0; FF < 3; FF++) HF[16 + 4 * oF + FF] = 4 * oF < pF ? jF[4 * oF + FF] * Ip : 0
  }
  writeUniform() {
    const FF = this.uniformInts;
    let jF = this.uniformWritten;
    if (jF) {
      let pF = !0;
      for (let HF = 0; HF < FF.length && pF; HF++) pF = FF[HF] === jF[HF];
      if (pF) return
    }
    jF ??= this.uniformWritten = new Int32Array(FF.length), jF.set(FF), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(FF) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, FF)
  }
  computeVolume(FF, jF, pF) {
    const HF = this.buildVolumePass();
    if (!HF) return void(this.volumeHolds = null);
    const oF = (0, hH.w)(this.volumeHolds, FF);
    this.volumeHolds = FF;
    const vF = 1 === oF.length && oF[0].size.every(((FF, jF) => FF === hH.t[jF])),
      WF = this.sweptChunk,
      tF = this.sweptLight,
      KF = jF[0] !== tF[0] || jF[1] !== tF[1] || jF[2] !== tF[2],
      zF = pF[0] !== WF[0] || pF[1] !== WF[1] || pF[2] !== WF[2],
      CF = KF && IC(jF, tF);
    if ((vF || this.written || zF || CF) && (this.fastLeft = hH.h), vF || this.written || KF || zF) {
      this.written = !1;
      for (let FF = 0; FF < 3; FF++) WF[FF] = pF[FF], tF[FF] = jF[FF];
      this.sweepLeft = vF ? 0 : hH.h
    }
    if (vF ? this.swept += hH.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, oF.push(...(0, hH.z)(FF, this.slice)), this.slice = (this.slice + 1) % hH.h, this.swept++), 0 === oF.length) return;
    const qF = (0, hH.D)(this.workData, jF, oF);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const gF = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      iF = gF.beginComputePass({
        label: "sun-shadow-volume"
      });
    iF.setPipeline(HF.pipeline), iF.setBindGroup(YH.group, HF.bindGroup), iF.dispatchWorkgroups(Math.ceil(qF / hH.l)), iF.end(), this.device.queue.submit([gF.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const FF = YH,
      jF = GPUShaderStage.COMPUTE,
      pF = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: FF.uniform,
          visibility: jF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: FF.Fi,
          visibility: jF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: FF.special,
          visibility: jF,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: FF.work,
          visibility: jF,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: FF.volume,
          visibility: jF,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      HF = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: pF,
        entries: [{
          binding: FF.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: FF.Fi,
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
        bindGroupLayouts: [pF]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: XH()
        }),
        entryPoint: "main"
      }
    }).then((FF => {
      this.volumePass = {
        pipeline: FF,
        bindGroup: HF
      }
    }), (FF => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(FF)}`)
    })), null
  }
  start(FF) {
    if (this.window) return this.window;
    const jF = (FF, jF) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * FF, jF)
    };
    this.casters = new hC(((FF, pF) => {
      this.castersWritten = !0, jF(FF, pF)
    }), MC);
    const pF = new XC(this.casters, ((FF, jF) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * FF, jF)
    }), jF);
    pF.encoded = FF => {
      this.markStale(FF)
    };
    const HF = FF => {
      pF.chunkAdded(FF)
    };
    return FF.fq.on("chunkAdded", HF), this.stopWindow = () => {
      FF.fq.removeListener("chunkAdded", HF)
    }, this.window = pF, pF
  }
}
var LC = pF(41114),
  xC = pF(41121);
const fC = 0,
  aC = 3,
  VC = 4,
  EC = 5;

function dC(FF, jF, pF, HF) {
  FF.drawOffset(jF, HF + fC), jF[HF + aC] = FF.drawTime(), pF[HF + VC] = FF.ring.drawStart(), pF[HF + EC] = FF.ring.drawCount()
}
const nC = `\n${Oo}\n\nconst MAX_STOPS = ${xC.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${xC.b/4}>,\n\tcolor1: array<vec4f, ${xC.b}>,\n\tcolor2: array<vec4f, ${xC.b}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${xC.b}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${xC.b}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var BC = pF(55003);
class AC {
  constructor(FF, jF, pF, HF) {
    this.device = FF, this.system = jF, this.frameIndex = pF, this.bindings = HF, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, BC.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (FF, jF) => {
      this.device.queue.writeBuffer(this.ring, FF * xC.e * 4, this.system.ring.records, FF * xC.e, (jF - FF) * xC.e)
    };
    const {
      name: oF
    } = jF;
    this.ring = FF.createBuffer({
      label: `particles-${oF}`,
      size: jF.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = FF.createBuffer({
      label: `particles-uniforms-${oF}`,
      size: 4 * xC.q,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(FF) {
    const jF = (0, BC.c)(this.system, this.uniformBits, FF);
    jF && (this.uniformBits = jF, this.device.queue.writeBuffer(this.uniforms, 0, jF))
  }
  bind() {
    const {
      system: FF
    } = this, jF = this.texture;
    (0, BC.k)(FF, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${FF.name}`,
      size: [xC.j, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * xC.j
    }, [xC.j, 1]));
    const pF = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === jF.view && this.boundSampler === jF.sampler && this.boundRamp === pF || (this.boundView = jF.view, this.boundSampler = jF.sampler, this.boundRamp = pF, this.bindGroup = this.device.createBindGroup({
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
        resource: jF.sampler
      }, {
        binding: 3,
        resource: jF.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: pF
      }]
    }))
  }
  destroy() {
    var FF;
    this.ring.destroy(), this.uniforms.destroy(), null === (FF = this.ramp) || void 0 === FF || FF.destroy()
  }
}
class UC {
  constructor(FF, jF) {
    this.device = FF, this.resources = jF, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Lj.d)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (FF, jF) => (this.bindTarget(jF), {
        renderable: this.renderable,
        pipeline: Ij(this.device, jF),
        draw: FF => jF === this.preparedTarget ? this.draw(FF) : 0
      })
    }
  }
  rebind(FF) {
    this.device = FF, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [jF, pF] of this.systems) {
      const HF = new AC(FF, jF, pF.frameIndex, this.bindings),
        oF = jF.ring.drawCount();
      oF > 0 && HF.upload(0, oF), this.systems.set(jF, HF)
    }
  }
  build() {
    const {
      device: FF
    } = this, jF = FF.createBindGroupLayout({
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
      bindGroupLayouts: [Oj(FF), jF, this.frameLayout]
    }), this.module = FF.createShaderModule({
      label: "particles",
      code: nC
    });
    const pF = FF.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    FF.queue.writeTexture({
      texture: pF
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: jF,
      rampSampler: FF.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: pF.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get eKF() {
    return this.systems.size
  }
  reset() {
    for (const FF of this.systems.keys()) FF.reset()
  }
  describePendingWork() {
    return (0, LC.h)(this.systems.keys(), "Lite")
  }
  JA(FF, jF) {
    const pF = new LC.e(FF, jF, this);
    return this.systems.set(pF, new AC(this.device, pF, this.allocateFrameIndex(), this.bindings)), pF
  }
  NjF(FF, jF) {
    for (const pF of this.systems.keys()) pF.NjF(FF, jF)
  }
  canDraw(FF) {
    const jF = this.systems.get(FF),
      pF = FF.texture ? this.resources.boundTexture(FF.texture) : null;
    if (!jF || !pF || !this.targetPipelines) return !1;
    if (jF.texture = pF, jF.pipelines.length = 0, !oj(FF.blendMode)) return this.warnOnce(`blend:${FF.blendMode}`, `particle blend mode ${FF.blendMode} is not drawn (${FF.name})`), !0;
    const HF = (0, SF.j)(FF.blendMode);
    for (const oF of HF) {
      const FF = this.pipelineFor(oF);
      if (!1 === FF) return jF.pipelines.length = 0, !0;
      FF && jF.pipelines.push(FF)
    }
    return jF.pipelines.length === HF.length
  }
  disposeStopped(FF) {
    FF.dispose()
  }
  remove(FF) {
    const jF = this.systems.get(FF);
    jF && (this.systems.delete(FF), jF.destroy(), this.freeFrameIndices.push(jF.frameIndex))
  }
  prepare(FF) {
    const jF = FF.animationRatio || 1;
    Mj(this.renderable._worldCenter, FF, Xj), this.preparedTarget = this.target, this.draws.length = 0;
    let pF = 0;
    for (const HF of this.systems.values()) {
      const FF = HF.system;
      if (!FF.animateIfActive(jF)) continue;
      if (FF.ring.takeUploads(HF.upload), !FF.hasLiveParticles() || 0 === HF.pipelines.length) continue;
      HF.writeUniforms(this.warnOnce), HF.bind();
      const oF = 64 * HF.frameIndex;
      HF.count = FF.ring.drawCount(), dC(FF, this.frameData, this.frameBits, oF), pF = Math.max(pF, oF + 64), this.draws.push(HF)
    }
    pF > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, pF)
  }
  draw(FF) {
    let jF = 0,
      pF = null;
    for (const HF of this.draws) {
      FF.setBindGroup(1, HF.bindGroup), FF.setBindGroup(2, this.frameBindGroup, [256 * HF.frameIndex]);
      for (const oF of HF.pipelines) oF !== pF && (FF.setPipeline(oF), pF = oF), FF.draw(4, HF.count), jF++
    }
    return jF
  }
  bindTarget(FF) {
    this.target = FF;
    const jF = `${FF._colorFormat}|${FF._depthStencilFormat}|${FF._depthCompare}|${FF._sampleCount}`;
    let pF = this.pipelines.get(jF);
    pF || (pF = new Map, this.pipelines.set(jF, pF)), this.targetPipelines = pF
  }
  pipelineFor(FF) {
    var jF;
    const pF = this.targetPipelines,
      HF = pF.get(FF);
    if (void 0 !== HF) return HF;
    pF.set(FF, null);
    const oF = this.target,
      vF = FF === SF.b,
      WF = null !== (jF = oF._depthCompare) && void 0 !== jF ? jF : Yj,
      {
        device: tF
      } = this;
    return tF.createRenderPipelineAsync({
      label: `particles-${FF}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: Jj({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: vF ? 1 : 0
        }
      }, oF, vj((0, SF.f)(FF))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: oF._depthStencilFormat ? {
        format: oF._depthStencilFormat,
        depthCompare: WF,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: oF._sampleCount
      }
    }).then((jF => {
      pF.set(FF, jF)
    }), (jF => {
      pF.set(FF, !1), console.error("Lite particle pipeline failed", jF), Cj(tF, "particles", `blend-${FF}`, jF)
    })), null
  }
  allocateFrameIndex() {
    const FF = this.freeFrameIndices.pop();
    if (void 0 !== FF) return FF;
    const jF = this.nextFrameIndex++;
    if (64 * (jF + 1) > this.frameData.length) {
      const FF = new Float32Array(2 * this.frameData.length);
      FF.set(this.frameData), this.frameData = FF, this.frameBits = new Uint32Array(FF.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return jF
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
class eC {
  constructor(FF, jF, pF, HF, oF) {
    this.lite = FF, this.canvas = jF, this.info = pF, this.resources = oF, this.yvF = !1, this.needPOTTextures = !1, this.HjF = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = jF.width, this.renderHeight = jF.height, this.caps = {
      maxTextureSize: HF.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: HF.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(FF) {
    this.lite = FF, (0, BF.l)(FF, this.renderWidth, this.renderHeight)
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
  setSize(FF, jF) {
    if (this.renderWidth === FF && this.renderHeight === jF) return !1;
    const pF = this.renderWidth,
      HF = this.renderHeight;
    this.renderWidth = FF, this.renderHeight = jF;
    const oF = this.lite;
    if (null === oF) return !0;
    try {
      (0, BF.l)(oF, FF, jF)
    } catch (vF) {
      if (vF instanceof DOMException && "InvalidStateError" === vF.name) {
        this.renderWidth = pF, this.renderHeight = HF;
        try {
          (0, BF.l)(oF, pF, HF)
        } catch {
          this.canvas.width = pF, this.canvas.height = HF
        }
        return console.warn("WebGPU could not allocate render targets for resize", FF, jF, vF.message), !1
      }
      throw vF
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
  pY() {
    const FF = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : FF - this.lastFrameTime, this.lastFrameTime = FF
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(FF, jF) {
    const pF = document.createElement("canvas");
    return pF.width = FF, pF.height = jF, pF
  }
  WjF(FF, jF) {
    var pF;
    return null !== (pF = this.resources.WjF.get(FF)) && void 0 !== pF ? pF : new gj(this.resources, FF, jF)
  }
  atlasArrays(FF) {
    return this.resources.atlasArrays(FF)
  }
}
class GC {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(FF) {
    this.fov = FF.fov, this.nearPlane = FF.near, this.farPlane = FF.far;
    const jF = FF.worldMatrix;
    for (let pF = 0; pF < 16; pF++)
      if (this.worldMatrix[pF] !== jF[pF]) return this.worldMatrix.set(jF), void this.worldMatrixVersion++
  }
}
class SC {
  constructor(FF, jF, pF, HF) {
    this.canvas = jF, this.options = pF, this.eHF = void 0, this.backendName = "WebGPU (Lite)", this.YjF = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new GC, this.lastFrameTime = 0, this.engine = void 0, this.CZ = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.mq = null, this.firstTerrain = null, this.trialFrames = 0, this.install(FF);
    const {
      resources: oF,
      meshes: vF
    } = FF;
    this.resources = oF, this.particles = FF.particles, this.eHF = new eC(FF.engine, jF, HF, FF.device.limits, oF), (0, mF.D)({
      dz: FF => {
        LF(FF) && oF.textureSlot(FF)
      },
      loaded: FF => LF(FF) ? oF.textureLoaded(FF) : null,
      canvasUpdated: (FF, jF, pF) => {
        LF(FF) && oF.canvasUpdated(FF, jF, pF)
      }
    }), this.YjF = vF.YjF, this.modelMeshes = vF.modelMeshes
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
    this.engine = FF.engine, this.CZ = FF.CZ, this.sceneTask = FF.sceneTask, this.device = FF.device, this.liteTerrain = FF.terrain, this.meshes = FF.meshes, this.sunShadow = FF.sunShadow, this.shaderPackSky = FF.shaderPackSky;
    const jF = new eF(FF.device.lost);
    this.refusals = jF, jF.deviceLost.then((() => {
      var jF;
      jF = FF.device, Kj.add(jF)
    })), FF.CZ.camera = this.camera
  }
  async rebuild() {
    var FF, jF, pF, HF, oF;
    const vF = await rC();
    this.halted = !0, this.liteTerrain.retire(), null === (FF = this.sunShadow) || void 0 === FF || FF.dispose(), this.eHF.detach();
    try {
      (0, AF.b)(this.engine)
    } catch (CF) {
      console.warn("Lite: disposing the lost device's engine threw", CF)
    }
    const WF = {
        width: this.eHF.renderWidth,
        height: this.eHF.renderHeight
      },
      tF = await kC(this.canvas, this.options, WF, vF),
      KF = Dj(tF),
      zF = PC(KF);
    try {
      this.resources.rebind(tF, KF), this.particles.rebind(KF), this.YjF.dropSteady();
      const FF = {
          resources: this.resources,
          particles: this.particles,
          YjF: this.YjF,
          modelMeshes: this.modelMeshes
        },
        jF = await NC(tF, KF, this.options, FF),
        pF = zF();
      if (null !== pF) throw new Error(`WebGPU device lost while Lite was rebuilding (${pF.reason}): ${pF.message}`);
      const {
        r: HF,
        g: oF,
        b: vF
      } = this.CZ.clearColor;
      this.install(jF), this.setClearColour(HF, oF, vF), this.eHF.rebind(tF)
    } catch (CF) {
      throw KF.destroy(), CF
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (jF = this.mq) || void 0 === jF || jF.resize(), null === (pF = this.mq) || void 0 === pF || null === (HF = pF.Lg) || void 0 === HF || null === (oF = HF.vY) || void 0 === oF || oF.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((FF, jF) => {
      this.firstTerrain = {
        drawn: FF,
        failed: jF
      }
    }))
  }
  get castsEntitySunShadows() {
    var FF, jF;
    return null !== (FF = null === (jF = this.sunShadow) || void 0 === jF ? void 0 : jF.tracesEntities) && void 0 !== FF && FF
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(FF) {
    this.mq = FF, this.modelMeshes.attach(FF.model, FF.sceneMirror);
    const jF = FF.CZ;
    this.setClearColour(jF.clearColor.r, jF.clearColor.g, jF.clearColor.b), jF.draw = () => {
      this.drawFrame(FF, jF)
    }
  }
  get Oq() {
    return !this.refusals.lost && !this.halted
  }
  render(FF) {
    if (this.Oq) {
      try {
        this.eHF.pY(), FF.CZ.render()
      } catch (jF) {
        throw this.refusals.frameFailed(jF), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(jF), this.firstTerrain = null), jF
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
    var FF, jF, pF, HF;
    const oF = [...this.particles.describePendingWork(), ...null !== (FF = null === (jF = this.sunShadow) || void 0 === jF ? void 0 : jF.describePendingWork()) && void 0 !== FF ? FF : []],
      vF = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (pF = this.terrain.sceneDepth) && void 0 !== pF && pF.compiling ? 1 : 0) + (null !== (HF = this.terrain.shadowMask) && void 0 !== HF && HF.compiling ? 1 : 0);
    vF > 0 && oF.push(`${vF} Lite pipelines compiling`);
    const WF = this.terrain.buffersAwaitingVerdict;
    WF > 0 && oF.push(`${WF} Lite terrain buffers awaiting their out-of-memory verdict`);
    const tF = this.resources.texturesLoading;
    return tF > 0 && oF.push(`${tF} Lite textures loading`), oF
  }
  prepareTexture(FF) {
    return null !== this.resources.boundTexture(FF) || this.resources.textureFailed(FF)
  }
  drawFrame(FF, jF) {
    var pF, HF, oF, vF, WF, tF, KF;
    const zF = Lz(FF);
    this.camera.copyFromView(zF), this.setClearColour(zF.clearColour[0], zF.clearColour[1], zF.clearColour[2]), null === (pF = this.sunShadow) || void 0 === pF || pF.prepare(FF.Lg, zF.eye, null !== (HF = FF.Lg.Yl) && void 0 !== HF ? HF : null), this.shaderPackSky.prepare(zF, FF.model.earthSky, FF.model.skyCube, null !== (oF = FF.Lg.Yl) && void 0 !== oF ? oF : null), this.terrain.prepare(FF, zF), null === (vF = this.terrain.sceneDepth) || void 0 === vF || vF.setPlanes(zF.near, zF.far), null === (WF = this.terrain.shadowMask) || void 0 === WF || WF.prepare(zF), lz(this.sceneTask), this.meshes.prepare(jF, zF, FF.model.earthSky, null !== (tF = FF.Lg.Yl) && void 0 !== tF ? tF : null), this.particles.prepare(zF);
    const CF = performance.now();
    this.resources.flushUploads(), null === (KF = this.sunShadow) || void 0 === KF || KF.traceEntities(this.meshes);
    try {
      (0, BF.h)(this.engine, this.lastFrameTime > 0 ? CF - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = CF, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(CF), this.firstTerrain = null)
  }
  setClearColour(FF, jF, pF) {
    const HF = this.CZ.clearColor;
    HF.r = FF, HF.g = jF, HF.b = pF, HF.a = 1
  }
}

function wC(FF) {
  const jF = {};
  for (const pF in FF.limits) {
    const HF = FF.limits[pF];
    "number" === typeof HF && (jF[pF] = HF)
  }
  return jF
}
const cC = "WebGPU device lost while Lite was starting";
async function uC(FF, jF) {
  const pF = await rC(),
    HF = pF.info,
    oF = {
      vendor: (null === HF || void 0 === HF ? void 0 : HF.vendor) || "unknown vendor",
      renderer: (null === HF || void 0 === HF ? void 0 : HF.architecture) || "unknown renderer",
      version: (null === HF || void 0 === HF ? void 0 : HF.description) || "unknown version"
    };
  FF.style.background = "black";
  const vF = await kC(FF, jF, jF.bufferSize, pF),
    WF = Dj(vF),
    tF = PC(WF);
  try {
    const pF = new SC(await NC(vF, WF, jF, null), FF, jF, oF),
      HF = tF();
    if (null !== HF) {
      const {
        reason: FF,
        message: jF
      } = HF;
      throw Object.assign(new Error(`${cC} (${FF}): ${jF}`), {
        fallbackReason: cC
      })
    }
    return pF
  } catch (KF) {
    throw WF.destroy(), null === tF() ? KF : (0, iz.f)(KF, "device")
  }
}
async function rC() {
  const FF = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!FF) throw (0, iz.f)(new Error("No WebGPU adapter"), "no_adapter");
  return FF
}
async function kC(FF, jF, pF, HF) {
  let oF;
  try {
    oF = await (0, BF.c)(FF, {
      msaaSamples: jF.VV ? 4 : 1,
      requiredLimits: wC(HF),
      alphaMode: "premultiplied"
    })
  } catch (WF) {
    throw (0, iz.f)(WF, "#47" === (null === (vF = WF) || void 0 === vF ? void 0 : vF.message) ? "no_adapter" : "device")
  }
  var vF;
  return null !== pF && (0, BF.l)(oF, pF.width, pF.height), oF
}

function PC(FF) {
  let jF = null;
  return FF.lost.then((FF => {
    jF = FF, console.error(`WebGPU device lost (${FF.reason}): ${FF.message}`)
  })), () => jF
}
async function NC(FF, jF, pF, HF) {
  var oF, vF;
  let {
    sceneDepth: WF,
    sunShadow: tF
  } = pF;
  const KF = (0, UF.b)(FF),
    zF = null !== (oF = null === HF || void 0 === HF ? void 0 : HF.resources) && void 0 !== oF ? oF : new Cz(FF, jF),
    CF = new iC(jF),
    qF = new wK(jF, zF, (FF => function(FF, jF) {
      for (const HF of hj(FF)) {
        var pF;
        if (HF._targetSignature === jF) return null !== (pF = HF._sceneBG) && void 0 !== pF ? pF : null
      }
      return null
    }(KF, FF)), null === HF || void 0 === HF ? void 0 : HF.YjF, null === HF || void 0 === HF ? void 0 : HF.modelMeshes),
    gF = null !== (vF = null === HF || void 0 === HF ? void 0 : HF.particles) && void 0 !== vF ? vF : new UC(jF, zF);
  for (const ZF of function(FF, jF, pF) {
      return [jF.opaqueRenderable, FF.opaqueRenderable, FF.skyLastRenderable, pF.renderable, jF.transparentRenderable, FF.transparentRenderable, FF.frontRenderable]
    }(qF, CF, gF)) Rj(KF, ZF);
  ! function(FF, jF) {
    FF._prePasses.push({
      execute: FF => (jF(FF), 0)
    })
  }(KF, (FF => {
    qF.encodeEarthSkyLut(FF)
  }));
  const iF = function(FF) {
    for (const jF of hj(FF))
      if ("CZ" === jF.name) return jF;
    throw new Error("Lite: the scene has no render task named scene")
  }(KF);
  WF && CF.installSceneDepth(iF, FF);
  const lF = tF ? new TC(jF, tF.entities) : null;
  CF.sunShadow = lF, lF && null !== tF && void 0 !== tF && tF.entities && (CF.shadowMask = new wz(jF, iF, FF, CF)), qF.sunShadow = lF;
  const sF = new yt(jF, zF);
  return CF.shaderPackSky = sF, qF.shaderPackSky = sF, await (0, UF.e)(KF), {
    engine: FF,
    CZ: KF,
    sceneTask: iF,
    device: jF,
    terrain: CF,
    meshes: qF,
    sunShadow: lF,
    shaderPackSky: sF,
    resources: zF,
    particles: gF
  }
}
}, 38628: (FF, jF, pF) => {
  pF.d(jF, {
    A: () => WF,
    B: () => RF,
    D: () => ZF,
    F: () => yF,
    H: () => JF,
    c: () => oF,
    e: () => HF,
    f: () => sF,
    i: () => iF,
    l: () => DF,
    m: () => CF,
    p: () => qF,
    q: () => vF,
    t: () => zF,
    v: () => tF,
    x: () => KF
  });
  const HF = 3,
    oF = 0,
    vF = 1,
    WF = 2,
    tF = {
      uniform: 3,
      Fi: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    KF = 10,
    zF = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    CF = {
      texture: 14,
      sampler: 15
    },
    qF = 256,
    gF = "BloxdPackInputs",
    iF = "bloxdPackInputs",
    lF = [{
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
    sF = 80;

  function ZF() {
    const FF = lF.map((FF => {
        let {
          name: jF,
          type: pF
        } = FF;
        return `    ${jF}: ${pF},\n`
      })).join(""),
      jF = `@group(${HF})`,
      pF = CF;
    return `struct ${gF} {\n${FF}}\n${jF} @binding(${oF}) var<uniform> ${iF}: ${gF};\n${jF} @binding(${pF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${jF} @binding(${pF.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function yF() {
    const FF = new Uint8Array(qF * qF * 4);
    for (let jF = 0; jF < FF.length; jF++) {
      let pF = jF ^ jF >>> 16;
      pF = Math.imul(pF, 2146121005), pF ^= pF >>> 15, pF = Math.imul(pF, 2221713035), FF[jF] = (pF ^ pF >>> 16) >>> 24
    }
    return FF
  }

  function JF(FF, jF) {
    const pF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, sF),
      [HF, oF, vF, WF, tF, KF] = lF;
    pF.setFloat32(HF.offset, jF.seconds, !0), pF.setUint32(oF.offset, jF.lit ? 1 : 0, !0);
    for (let zF = 0; zF < 3; zF++) pF.setInt32(vF.offset + 4 * zF, jF.renderOffset[zF], !0), pF.setFloat32(WF.offset + 4 * zF, jF.sunDirection[zF], !0), pF.setFloat32(tF.offset + 4 * zF, jF.eyePosition[zF], !0), pF.setFloat32(KF.offset + 4 * zF, jF.shadowDirection[zF], !0)
  }

  function RF(FF) {
    const jF = new Uint32Array(Math.max(1, FF.length));
    return FF.forEach(((FF, pF) => {
      let {
        id: HF,
        rotation: oF
      } = FF;
      jF[pF] = 65535 & HF | (3 & oF) << 16
    })), jF
  }
  const DF = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);