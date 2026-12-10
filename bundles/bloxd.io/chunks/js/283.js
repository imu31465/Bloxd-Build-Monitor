export const id = 283;
export const ids = [283];
export const modules = {
  57842: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      g: () => KN,
      j: () => uN,
      k: () => FN
    });
    var tN = eN(41361),
      ON = eN(43031),
      VN = eN(43026);

    function uN(NN, nN, eN, tN) {
      const ON = VN.t;
      nN.fill(0), NN.gravity.toArray(nN, ON.gravity), NN.colorDead.toArray(nN, ON.colorDead), eN[ON.ramp] = NN.useRampGradients ? 1 : 0;
      const uN = NN.getColorGradients(),
        KN = dN(NN, uN, "colour", tN);
      eN[ON.colorCount] = KN;
      for (let VN = 0; VN < KN; VN++) {
        var HN;
        const NN = uN[LN(uN, VN)];
        nN[ON.colorPositions + VN] = NN.gradient, NN.color1.toArray(nN, ON.color1 + 4 * VN), (null !== (HN = NN.color2) && void 0 !== HN ? HN : NN.color1).toArray(nN, ON.color2 + 4 * VN)
      }
      const FN = NN.getVelocityGradients(),
        fN = dN(NN, FN, "oT", tN);
      eN[ON.velocityCount] = fN;
      for (let VN = 0; VN < fN; VN++) RN(nN, ON.oT + 4 * VN, FN[LN(FN, VN)]);
      const rN = NN.useRampGradients ? NN.getColorRemapGradients() : null,
        BN = dN(NN, rN, "colour remap", tN);
      eN[ON.remapCount] = BN;
      for (let VN = 0; VN < BN; VN++) RN(nN, ON.remap + 4 * VN, rN[LN(rN, VN)])
    }

    function KN() {
      return {
        key: [],
        texels: new Uint8Array(4 * VN.i)
      }
    }
    const HN = [];

    function FN(NN, nN) {
      return fN(NN, HN), !hN(HN, nN.key) && (nN.key.length = 0, nN.key.push(...HN), nN.key.length > 0 && function(NN, nN) {
        for (let eN = 0; eN < VN.i; eN++) ON.l.GetCurrentGradient(eN / VN.i, NN, ((NN, nN, eN) => {
          tN.Color3.LerpToRef(NN.color, nN.color, eN, rN)
        })), nN[4 * eN] = 255 * rN.r, nN[4 * eN + 1] = 255 * rN.g, nN[4 * eN + 2] = 255 * rN.b, nN[4 * eN + 3] = 255
      }(NN.getRampGradients(), nN.texels), !0)
    }

    function fN(NN, nN) {
      nN.length = 0;
      const eN = NN.useRampGradients ? NN.getRampGradients() : null;
      if (null !== eN && void 0 !== eN && eN.length) {
        nN.push(eN.length);
        for (const NN of eN) nN.push(NN.gradient, NN.color.r, NN.color.g, NN.color.b)
      }
    }
    const rN = new tN.Color3;

    function dN(NN, nN, eN, tN) {
      return nN ? nN.length > VN.b ? (tN(`particleStops:${eN}`, `GPU particles use the first 2 and last ${VN.b-2} of more than ${VN.b} ${eN} gradient stops (${NN.name})`), VN.b) : nN.length : 0
    }

    function LN(NN, nN) {
      return nN < 2 || NN.length <= VN.b ? nN : NN.length - VN.b + nN
    }
    const BN = new Float32Array(VN.n),
      jN = new Uint32Array(BN.buffer);

    function TN(NN, nN, eN) {
      return uN(NN, BN, jN, eN), nN && hN(jN, nN) ? null : jN.slice()
    }

    function hN(NN, nN) {
      if (NN.length !== nN.length) return !1;
      for (let eN = 0; eN < NN.length; eN++)
        if (NN[eN] !== nN[eN]) return !1;
      return !0
    }

    function RN(NN, nN, eN) {
      var tN;
      NN[nN] = eN.gradient, NN[nN + 1] = eN.factor1, NN[nN + 2] = null !== (tN = eN.factor2) && void 0 !== tN ? tN : eN.factor1
    }
  },
  45871: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      const tN = nN * nN * 4,
        ON = NN[0].layers,
        VN = ON * (NN.length - 1) + NN[NN.length - 1].layers,
        uN = new Uint8Array(VN * tN);
      NN.forEach(((nN, eN) => {
        const VN = eN + 1 < NN.length ? Math.min(nN.layers, ON) : nN.layers;
        uN.set(new Uint8Array(nN.pixels.buffer, nN.pixels.byteOffset, VN * tN), eN * ON * tN)
      }));
      const KN = Math.max(1, Math.min(VN, eN || VN));
      if (KN === VN) return [{
        pixels: uN,
        layers: VN
      }];
      const HN = [];
      for (let FN = 0; FN < VN; FN += KN) {
        const NN = Math.min(VN, FN + KN);
        HN.push({
          pixels: uN.slice(FN * tN, NN * tN),
          layers: NN - FN
        })
      }
      return HN
    }
    eN.d(nN, {
      b: () => tN,
      d: () => VN
    });
    const ON = new WeakMap;

    function VN(NN, nN, eN) {
      var tN, VN;
      const uN = null !== (tN = ON.get(NN)) && void 0 !== tN ? tN : new Map;
      ON.set(NN, uN);
      const KN = null !== (VN = uN.get(nN[0])) && void 0 !== VN ? VN : [];
      uN.set(nN[0], KN);
      const HN = KN.find((NN => NN.urls.length === nN.length && NN.urls.every(((NN, eN) => NN === nN[eN]))));
      if (HN) return HN.built;
      const FN = {
        urls: [...nN],
        built: eN()
      };
      return KN.push(FN), FN.built.catch((() => {
        KN.splice(KN.indexOf(FN), 1)
      })), FN.built
    }
  },
  57836: (NN, nN, eN) => {
    function tN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const nN = new Set;
      return (eN, tN) => {
        nN.has(eN) || (nN.add(eN), console.warn(NN + tN))
      }
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  57891: (NN, nN, eN) => {
    eN.d(nN, {
      createLiteRendererAsync: () => nr,
      liteBabylonBackend: () => SN,
      setPipelineFailureHook: () => Kn
    });
    var tN = eN(41361),
      ON = eN(41703),
      VN = eN(42114),
      uN = eN(41431),
      KN = eN(42127);
    class HN extends KN.c {
      constructor() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        super(...nN), this.color = new tN.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: nN[0].UW().getUniqueId(),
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
          needAlphaBlendingForMesh: NN => NN.visibility < 1 || NN.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const FN = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      fN = NN => 1 << FN.indexOf(NN),
      rN = fN("VERTEXCOLOR"),
      dN = fN("INSTANCES"),
      LN = fN("THIN_INSTANCES"),
      BN = fN("INSTANCESCOLOR"),
      jN = fN("FOG"),
      TN = fN("LITE_FRONT_LAYER");

    function hN(NN, nN, eN, tN) {
      let ON = 0;
      return NN.isVerticesDataPresent("color") && (ON |= rN), "none" !== nN && (ON |= dN), "thin" === nN && (ON |= LN, NN.isVerticesDataPresent("instanceColor") && (ON |= BN)), tN.fogEnabled && NN.applyFog && 0 !== tN.fogMode && (ON |= jN), eN >= 1 && (ON |= TN), ON
    }

    function RN(NN, nN) {
      NN.updateColor4("color", nN.color, nN.alpha)
    }
    var XN = eN(42054),
      YN = eN(41533);
    var gN = eN(41448),
      JN = eN(41385),
      iN = eN(42034),
      wN = eN(42045),
      ZN = eN(41416),
      bN = eN(41422),
      GN = eN(41437);
    const sN = JN.e.GLSL;
    class cN {
      constructor(NN, nN) {
        this.name = NN, this.VT = nN, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.xW = {
          addOnce: NN => {
            this.disposers.push(NN)
          }
        }, this.uniqueId = nN.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      UW() {
        return this.VT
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
      needAlphaBlendingForMesh(NN) {
        return (0, ZN._)(this.model, NN.visibility, NN.hasVertexAlpha)
      }
      needAlphaTestingForMesh(NN) {
        return (0, ZN.cb)(this.model, NN.visibility, NN.hasVertexAlpha)
      }
      dispose() {
        (0, YN.h)(this);
        for (const NN of this.disposers.splice(0)) NN()
      }
      get model() {
        return (0, ZN.lb)(this)
      }
    }
    const oN = new WeakSet;

    function yN(NN) {
      return oN.has(NN)
    }

    function CN(NN) {
      oN.add(NN)
    }
    const MN = {
      create: (NN, nN) => ((0, gN.r)(NN, new cN(NN.name, nN)), bN.c.defines()),
      write: () => {},
      addFeature: (NN, nN) => {
        const eN = NN.mirror;
        nN.feature === wN.l && nN.state.dirLightCount > 0 && (NN.disableLighting = !0, (0, ZN.hb)(NN)), "BLOXD_LIGHTING" in nN.defines && (0, YN.f)(eN), nN.feature === iN.g && ((0, XN.l)(nN.state, sN), function(NN, nN) {
          const eN = NN.UW().zB();
          setTimeout((() => {
            eN.atlasArrays(nN.sources).then((eN => {
              (0, XN.e)(NN, nN, eN.map((NN => ({
                atlas: NN,
                layers: NN.layers
              }))), eN[0].layerWidth, sN)
            })).catch((NN => {
              console.error("Failed to build the atlas's texture arrays", NN)
            }))
          }))
        }(eN, nN.state))
      },
      texture: (NN, nN, eN) => {
        let {
          data: tN,
          sets: ON
        } = eN;
        var VN;
        (CN(NN), tN) && (NN.uvSet = null !== (VN = null === ON || void 0 === ON ? void 0 : ON.coordinatesIndex) && void 0 !== VN ? VN : 0, (0, gN.gb)(NN.matrix, null !== ON && void 0 !== ON ? ON : {}))
      },
      cube: CN,
      canvas: (NN, nN, eN) => {
        let {
          width: tN,
          height: ON,
          mipmaps: VN,
          samplingMode: uN = GN.e.trilinear,
          hasAlpha: KN = !1,
          wrap: HN = GN.b.clamp
        } = eN;
        const FN = function(NN) {
            return NN.getContext("2d", {
              willReadFrequently: !0
            }), NN
          }(NN.zB().createCanvas(tN, ON)),
          fN = new GN.h("2d", {
            kind: "canvas",
            width: tN,
            height: ON,
            canvas: FN
          }, {
            samplingMode: uN,
            wrapU: HN,
            wrapV: HN,
            noMipmap: !VN,
            invertY: !0
          });
        return fN.hasAlpha = KN, CN(fN), fN
      }
    };
    var DN = eN(41553),
      pN = eN(41280);
    class vN {
      constructor(NN, nN, eN) {
        this.engine = NN, this.clearColor = nN, this.ambientColor = eN, this.onBeforeRenderObservable = new pN.c, this.onBeforeCameraRenderObservable = new pN.c, this.onAfterRenderObservable = new pN.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.Sy = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      zB() {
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
      addPendingData(NN) {
        this.pending.push(NN)
      }
      removePendingData(NN) {
        const nN = this.pending.indexOf(NN); - 1 !== nN && this.pending.splice(nN, 1)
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

    function IN() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const SN = {
      EVN: IN,
      efN: (NN, nN) => {
        const eN = new vN(NN.engine, tN.c.FromArray(nN.clearColor), tN.Color3.FromArray(nN.ambientColor));
        (0, uN.e)(MN, eN), NN.VT = eN,
          function(NN, nN) {
            const eN = Object.assign((0, DN.k)(NN, "camera"), {
              layerMask: 268435455
            });
            NN.model.nodes.setWorldSource(eN.row, NN.model.view.worldMatrix), NN.camera = nN.activeCamera = eN
          }(NN, eN), (0, ON.f)(NN, ((NN, nN, eN) => (0, VN.k)(NN, nN, eN, KN.c)))
      },
      zFN: () => {},
      setBabylonFog: () => {},
      OfN: IN,
      HfN: () => {},
      linesFromArrays: (NN, nN, eN) => (0, VN.k)(NN, nN, eN, HN),
      uT: () => {},
      KfN: IN
    };
    var kN = eN(57957),
      UN = eN(57967),
      QN = eN(57980);
    class lN {
      constructor(NN) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const nN = new Promise((NN => {
          this.refused = NN
        }));
        this.deviceLost = Promise.race([NN, nN]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(NN) {
        (function(NN) {
          const {
            name: nN,
            message: eN
          } = null !== NN && void 0 !== NN ? NN : {};
          return "InvalidStateError" === nN && "string" === typeof eN && eN.startsWith("GPUDevice.")
        })(NN) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: NN.message,
          framesRefused: !0
        }))
      }
    }
    var xN = eN(45871),
      aN = eN(43040);

    function PN(NN) {
      return Math.max(4, 4 * Math.ceil(NN / 4))
    }

    function EN(NN, nN, eN, tN) {
      const ON = NN.createBuffer({
        label: tN,
        size: PN(nN.byteLength),
        usage: eN,
        mappedAtCreation: !0
      });
      return new Uint8Array(ON.getMappedRange(), 0, nN.byteLength).set(new Uint8Array(nN.buffer, nN.byteOffset, nN.byteLength)), ON.unmap(), ON
    }

    function mN(NN, nN) {
      return Math.floor(Math.log2(Math.max(NN, nN))) + 1
    }

    function WN(NN, nN, eN, tN, ON, VN) {
      const uN = NN.createTexture({
          label: VN,
          size: {
            width: eN,
            height: tN,
            depthOrArrayLayers: ON
          },
          format: "rgba8unorm",
          mipLevelCount: mN(eN, tN),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        KN = (nN, eN, tN, VN) => {
          NN.queue.writeTexture({
            texture: uN,
            mipLevel: eN
          }, nN, {
            bytesPerRow: 4 * tN,
            rowsPerImage: VN
          }, {
            width: tN,
            height: VN,
            depthOrArrayLayers: ON
          })
        };
      KN(nN, 0, eN, tN);
      let HN = 1;
      for (const FN of function*(NN, nN, eN, tN) {
          let ON = NN,
            VN = nN,
            uN = eN;
          for (; VN > 1 || uN > 1;) {
            const NN = Math.max(1, VN >> 1),
              nN = Math.max(1, uN >> 1),
              eN = new Uint8Array(NN * nN * tN * 4),
              KN = 4 * VN;
            let HN = 0;
            for (let FN = 0; FN < tN; FN++) {
              const tN = FN * KN * uN;
              for (let FN = 0; FN < nN; FN++) {
                const nN = tN + Math.min(2 * FN, uN - 1) * KN,
                  fN = tN + Math.min(2 * FN + 1, uN - 1) * KN;
                for (let tN = 0; tN < NN; tN++) {
                  const NN = 4 * Math.min(2 * tN, VN - 1),
                    uN = 4 * Math.min(2 * tN + 1, VN - 1);
                  for (let tN = 0; tN < 4; tN++) eN[HN++] = ON[nN + NN + tN] + ON[nN + uN + tN] + ON[fN + NN + tN] + ON[fN + uN + tN] + 2 >> 2
                }
              }
            }
            yield {
              data: eN,
              width: NN,
              height: nN
            }, ON = eN, VN = NN, uN = nN
          }
        }(nN, eN, tN, ON)) KN(FN.data, HN++, FN.width, FN.height);
      return uN
    }
    const zN = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function qN(NN) {
      if (NN.startsWith("data:")) {
        const nN = NN.search(/[;,]/);
        return `data:${nN>5?NN.slice(5,nN):""} URL of ${NN.length} characters`
      }
      return NN.length > 80 ? `${NN.slice(0,80)}...` : NN
    }
    async function AN(NN) {
      const nN = await fetch(NN);
      if (!nN.ok) throw new Error(`${qN(NN)}: ${nN.status} ${nN.statusText}`);
      return createImageBitmap(await nN.blob(), zN)
    }
    async function Nn(NN) {
      const nN = await AN(NN),
        eN = new OffscreenCanvas(nN.width, nN.height),
        tN = eN.getContext("2d", {
          willReadFrequently: !0
        });
      if (!tN) throw new Error("No 2D context to decode an image");
      tN.drawImage(nN, 0, 0);
      const {
        data: ON
      } = tN.getImageData(0, 0, nN.width, nN.height);
      return nN.close(), {
        pixels: new Uint8Array(ON.buffer, ON.byteOffset, ON.byteLength),
        width: eN.width,
        height: eN.height
      }
    }

    function nn(NN, nN) {
      return (0, xN.d)(NN, nN.urls, (async () => {
        const eN = await Promise.all(nN.urls.map((async (NN, eN) => {
            var tN, ON, VN, uN, KN;
            return null !== (uN = null !== (ON = null === (VN = nN.pixels) || void 0 === VN ? void 0 : VN[eN]) && void 0 !== ON ? ON : null, KN = nN.layerWidth, tN = null !== uN && void 0 !== uN && uN.byteLength && KN && uN.byteLength % (KN * KN * 4) === 0 ? {
              pixels: uN,
              layerWidth: KN,
              layers: uN.byteLength / (KN * KN * 4)
            } : null) && void 0 !== tN ? tN : await async function(NN) {
              const {
                pixels: nN,
                width: eN
              } = await Nn(NN);
              return {
                pixels: nN,
                layerWidth: eN,
                layers: nN.byteLength / (eN * eN * 4)
              }
            }(NN)
          }))),
          tN = eN[0].layerWidth;
        return (0, xN.b)(eN, tN, NN.limits.maxTextureArrayLayers).map(((eN, ON) => {
          let {
            pixels: VN,
            layers: uN
          } = eN;
          return {
            texture: WN(NN, VN, tN, tN, uN, `atlas-${ON}-${qN(nN.urls[0])}`),
            layerWidth: tN,
            layers: uN
          }
        }))
      }))
    }
    const en = new Map([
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
      tn = new Map([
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

    function On(NN) {
      for (const nN of (0, aN.j)(NN))
        if (!tn.has((0, aN.f)(nN))) return !1;
      return !0
    }

    function Vn(NN) {
      const nN = tn.get(NN);
      if (!nN) return null;
      const [eN, tN, ON] = nN;
      return {
        srcFactor: en.get(eN),
        dstFactor: en.get(tN),
        operation: ON
      }
    }
    let un = null;

    function Kn(NN) {
      un = NN
    }
    const Hn = new WeakSet;

    function Fn(NN) {
      return Hn.has(NN)
    }

    function fn(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var VN;
      Fn(NN) || (null === (VN = un) || void 0 === VN || VN(nN, eN, tN, ON))
    }
    class rn {
      constructor(NN) {
        this.resources = NN, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let nN = 0; nN < 4; nN++) this.inputs[`world${nN}`] = new Bn(this.matrixKey, 16 * nN, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(NN, nN) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, NN, !0), nN && this.resources.vertexBufferCreated(this.attributesKey, nN, !0)
      }
    }
    class dn extends rn {
      constructor(NN, nN, eN) {
        super(NN), this.mesh = nN, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const tN = this.inputs;
        let ON = 0;
        for (const {
            size: uN
          }
          of eN) ON += uN;
        for (const {
            name: uN,
            offset: KN,
            size: HN,
            type: FN
          }
          of eN) tN[uN] = new Bn(this.attributesKey, 4 * KN, 4 * ON, HN, !0, FN);
        this.rowStride = ON, NN.ZeN.set(nN, this);
        const VN = nN.isVerticesDataPresent;
        nN.isVerticesDataPresent = (NN, eN) => NN in tN || VN.call(nN, NN, eN)
      }
      attach(NN, nN) {
        this.matrices = NN, this.attributes = nN, this.bind(NN, nN), this.mirror(NN, NN.length, NN.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      VtN(NN) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, NN ? 64 * NN : void 0)
      }
      utN() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(NN, nN) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * NN, 16 * nN)
      }
      attributeRows(NN, nN) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, NN * this.rowStride, nN * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(NN, nN, eN) {
        const tN = this.mesh._thinInstanceDataStorage;
        tN.matrixData = NN, tN.matrixBufferSize = nN, tN.worldMatrices = null, tN.instancesCount = eN
      }
    }
    class Ln extends rn {
      constructor(NN, nN, eN) {
        var tN, ON, VN, uN;
        super(NN), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (tN = null === eN || void 0 === eN ? void 0 : eN.interleavedKinds) && void 0 !== tN ? tN : null, this.offsets = null !== (ON = null === eN || void 0 === eN ? void 0 : eN.interleavedOffsets) && void 0 !== ON ? ON : [], this.rowStride = null !== (VN = null === eN || void 0 === eN ? void 0 : eN.interleavedRowStride) && void 0 !== VN ? VN : 0, null === (uN = this.layout) || void 0 === uN || uN.forEach(((NN, nN) => {
          this.inputs[NN] = new Bn(this.attributesKey, 4 * this.offsets[nN], 4 * this.rowStride, eN.strides[NN])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), NN.batchUploads.set(nN, this), nN.xW.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(NN) {
        const nN = this.packedBatch;
        return nN.renderSelf ? 0 === NN ? this.packedSource : nN.instances[NN - 1] : nN.instances[NN]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(NN, nN, eN, tN) {
        const ON = (nN.renderSelf ? 1 : 0) + nN.rows.length;
        if (this.frame = tN, this.count = ON, this.packedSource = NN, this.packedBatch = nN, 0 === ON) return;
        if (NN.getWorldMatrix(), 16 * ON > this.matrices.length) {
          let NN = this.matrices.length / 16;
          for (; NN < ON;) NN *= 2;
          this.matrices = new Float32Array(16 * NN), this.attributes &&= new Float32Array(NN * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let VN = 0;
        nN.renderSelf && this.packRow(VN++, NN, nN.row, eN);
        for (let uN = 0; uN < nN.rows.length; uN++) this.packRow(VN++, nN.instances[uN], nN.rows[uN], eN);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * ON), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, ON * this.rowStride)
      }
      packRow(NN, nN, eN, tN) {
        const ON = this.matrices;
        if (eN < 0) ON.set(nN.getWorldMatrix().m, 16 * NN);
        else
          for (let FN = 0; FN < 16; FN++) ON[16 * NN + FN] = tN[16 * eN + FN];
        const VN = this.attributes;
        if (!VN) return;
        const uN = nN.r_,
          KN = this.layout;
        for (let FN = 0; FN < KN.length; FN++) {
          var HN;
          const nN = null !== (HN = uN[KN[FN]]) && void 0 !== HN ? HN : 0,
            eN = NN * this.rowStride + this.offsets[FN];
          nN.toArray ? nN.toArray(VN, eN) : nN.copyToArray ? nN.copyToArray(VN, eN) : VN[eN] = nN
        }
      }
    }
    class Bn {
      constructor(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = NN, this.byteOffset = nN, this.byteStride = eN, this.size = tN, this.instanced = ON, this.type = VN, this.normalized = uN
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
    const jn = "CANVAS_ALPHA_ONE",
      Tn = `override ${jn}: bool = false;`,
      hn = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function Rn(NN, nN, eN) {
      var tN;
      let ON = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hn;
      const uN = null !== (tN = nN._colorFormat) && void 0 !== tN ? tN : "bgra8unorm",
        KN = ON ? 15 : 0;
      return eN ? {
        ...NN,
        targets: [{
          format: uN,
          blend: {
            color: eN,
            alpha: VN
          },
          writeMask: KN
        }]
      } : {
        ...NN,
        constants: {
          ...NN.constants,
          [jn]: 1
        },
        targets: [{
          format: uN,
          writeMask: KN
        }]
      }
    }

    function Xn(NN, nN) {
      NN._renderables.push(nN)
    }

    function Yn(NN) {
      return NN._device
    }

    function gn(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = NN._frameGraph) || void 0 === eN ? void 0 : eN._tasks) && void 0 !== nN ? nN : []
    }

    function Jn(NN) {
      return NN._currentEncoder
    }

    function wn(NN) {
      return NN.createBindGroupLayout({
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
    const Zn = "greater-equal",
      bn = 2e5,
      Gn = 1e5,
      sn = new WeakMap;

    function cn(NN, nN) {
      let eN = sn.get(NN);
      if (!eN) {
        eN = {
          module: NN.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, sn.set(NN, eN)
      }
      const tN = `${nN._colorFormat}|${nN._depthStencilFormat}|${nN._sampleCount}`;
      let ON = eN.pipelines.get(tN);
      if (!ON) {
        var VN;
        const {
          module: uN
        } = eN;
        ON = NN.createRenderPipeline({
          label: `placeholder ${tN}`,
          layout: NN.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: uN,
            entryPoint: "v"
          },
          fragment: {
            module: uN,
            entryPoint: "f",
            targets: [{
              format: null !== (VN = nN._colorFormat) && void 0 !== VN ? VN : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: nN._depthStencilFormat ? {
            format: nN._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: nN._sampleCount
          }
        }), eN.pipelines.set(tN, ON)
      }
      return ON
    }

    function yn(NN, nN, eN) {
      const tN = nN.eye,
        ON = nN.viewMatrix;
      NN[0] = tN[0] + ON[2] * eN, NN[1] = tN[1] + ON[6] * eN, NN[2] = tN[2] + ON[10] * eN
    }
    var Cn = eN(42173),
      Mn = eN(57836),
      Dn = eN(41397),
      pn = eN(40128),
      vn = eN(43069);
    const In = Math.PI,
      Sn = In / 1.95,
      kn = [5e-4 / 94, 125e-7, 5e-4 / 18],
      Un = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((NN => {
        let [nN, eN] = NN;
        return .434 * In * Math.pow(2 * In / nN, 2) * eN
      }));

    function Qn(NN, nN, eN) {
      const {
        up: tN,
        mieDirectionalG: ON
      } = NN, VN = 1 - Pn(1 - Math.exp(nN[1] / 45e4), 0, 1), uN = NN.rayleigh - (1 - VN), KN = Math.hypot(nN[0], nN[1], nN[2]), HN = KN > 0 ? 1 / KN : 0, FN = eN.sunDir;
      for (let LN = 0; LN < 3; LN++) FN[LN] = nN[LN] * HN;
      const fN = FN[0] * tN[0] + FN[1] * tN[1] + FN[2] * tN[2],
        rN = 1e3 * Math.max(0, 1 - Math.exp(-(Sn - Math.acos(Pn(fN, -1, 1))) / 1.5));
      eN.sunE = rN;
      const dN = .2 * NN.turbidity * 1e-17 * NN.mieCoefficient;
      for (let LN = 0; LN < 3; LN++) {
        const NN = kn[LN] * uN,
          nN = Un[LN] * dN,
          tN = rN / (NN + nN);
        eN.inScatterR[LN] = NN * tN, eN.inScatterM[LN] = nN * tN, eN.extinctionBeta[LN] = 8400 * NN + 1250 * nN
      }
      return eN.sunsetMix = Pn(Math.pow(1 - fN, 5), 0, 1), eN.sunDiscE = 19e3 * rN, eN.mieScale = (1 - ON * ON) / (4 * In), eN.mieBase = 1 + ON * ON, eN.mieSlope = 2 * ON, eN
    }
    const xn = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const an = 1 / function(NN) {
      const {
        A: nN,
        B: eN,
        C: tN,
        D: ON,
        E: VN,
        F: uN
      } = xn;
      return (NN * (nN * NN + tN * eN) + ON * VN) / (NN * (nN * NN + eN) + ON * uN) - VN / uN
    }(1e3);

    function Pn(NN, nN, eN) {
      return Math.min(Math.max(NN, nN), eN)
    }
    const En = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      mn = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${En};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      Wn = mn.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function zn(NN, nN) {
      return nN ? `${nN}${NN[0].toUpperCase()}${NN.slice(1)}` : NN
    }

    function qn(NN) {
      return mn.replace(new RegExp(`\\b(${Wn.join("|")})\\b`, "g"), (nN => zn(nN, NN)))
    }

    function An(NN, nN, eN) {
      return {
        position: nN,
        exposure: `${NN}.exposure`,
        turbidity: `${NN}.turbidity`,
        rayleigh: `${NN}.rayleigh`,
        zenithOffset: `${NN}.zenithOffset`,
        tint: eN
      }
    }
    const Ne = [128, 64],
      ne = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function ee(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !tN;
      const VN = NN => zn(NN, tN),
        {
          position: uN,
          exposure: KN,
          turbidity: HN,
          rayleigh: FN,
          zenithOffset: fN,
          tint: rN
        } = nN,
        dN = `let radiance = ${VN("earthSkyRadiance")}(${VN("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${fN}), ${NN}.sun, ${NN}.up, ${HN}, ${FN}, ${NN}.mieStrength, ${NN}.mieFocus));`;
      if (!ON) return `\tlet toSky = ${uN} - ${NN}.viewFrom;\n\t${dN}\n\t${eN} = ${VN("earthSkyColour")}(radiance, ${KN}) * ${rN};\n`;
      const [LN, BN] = Ne, {
        texture: jN,
        sampler: TN
      } = !0 === ON ? ne : ON;
      return `\tlet toSky = ${uN} - ${NN}.viewFrom;\n\tlet cosTheta = dot(toSky, ${NN}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${fN};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${NN}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${jN}, ${TN}, (uv * vec2f(${LN-1}.0, ${BN-1}.0) + 0.5) / vec2f(${LN}.0, ${BN}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${VN("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${dN}\n\t\tlutColour = ${VN("earthSkyColour")}(radiance, ${KN});\n\t}\n\t${eN} = lutColour * ${rN};\n`
    }

    function te(NN, nN) {
      return `fn ${NN}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${nN}.y;\n\tlet fogEnd = ${nN}.z;\n\tlet fogDensity = ${nN}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${nN}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${nN}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${nN}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Oe = eN(9126);
    const Ve = new Map([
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

    function ue(NN, nN) {
      const eN = new Map;
      let tN = 0;
      const ON = [],
        VN = [],
        uN = [];
      for (const FN of nN) {
        var KN, HN;
        const nN = null !== (KN = FN.type.trim().split(/\s+/).pop()) && void 0 !== KN ? KN : FN.type,
          fN = Ve.get(nN);
        if (!fN) throw new Error(`Lite: no uniform layout for ${FN.name}: ${FN.type}`);
        const rN = null !== (HN = FN.arraySize) && void 0 !== HN ? HN : 0,
          dN = rN ? 4 : fN.align;
        tN = Math.ceil(tN / dN) * dN;
        const LN = rN ? 4 * Math.ceil(fN.floats / 4) : fN.floats;
        if (eN.set(FN.name, {
            offset: tN,
            floats: fN.floats,
            arraySize: rN,
            stride: LN
          }), rN && fN.floats <= 2) {
          const nN = `${NN}_${uN.length}_strided`;
          VN.push(`struct ${nN} {\n\t@size(16) el: ${fN.wgsl},\n}`), uN.push(FN.name), ON.push(`\t@align(16) ${FN.name}: array<${nN}, ${rN}>,`)
        } else rN ? ON.push(`\t@align(16) ${FN.name}: array<${fN.wgsl}, ${rN}>,`) : ON.push(`\t${FN.name}: ${fN.wgsl},`);
        tN += rN ? LN * rN : fN.floats
      }
      return {
        slots: eN,
        floats: Math.max(4, 4 * Math.ceil(tN / 4)),
        wgsl: `${VN.join("\n")}\nstruct ${NN} {\n${ON.join("\n")}\n}\n`,
        stridedArrays: uN
      }
    }
    const Ke = [{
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
      He = "BloxdSpSkyUniforms",
      Fe = [{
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
      }, ...Ke],
      fe = ue(He, [...Fe, {
        name: "sunDir",
        type: "vec3"
      }]),
      re = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      de = 0,
      Le = 1,
      Be = 2,
      je = "bloxdSpSky",
      Te = "bloxdSpScatter",
      he = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function Re(NN, nN) {
      const eN = `${pn.m}.lit != 0u`,
        tN = {
          ...nN,
          luminance: `${NN}.exposure`,
          turbidity: `${NN}.turbidity`,
          rayleigh: `${NN}.rayleigh`,
          yCameraOffset: `${NN}.zenithOffset.y`,
          fogColour: `${NN}.fogColour`,
          sunOpacity: `${NN}.sunOpacity`,
          moonOpacity: `${NN}.moonOpacity`,
          starOpacity: `${NN}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${NN}.skyLightColour, ${eN})`,
          ambientLightColour: `select(vec3f(1.0), ${NN}.ambientLightColour, ${eN})`
        };
      return `BloxdSkyIn(${he.map((NN=>tN[NN])).join(", ")})`
    }

    function Xe(NN, nN, eN) {
      const tN = function(NN, nN) {
          return {
            position: `${NN}.position`,
            exposure: `${NN}.luminance`,
            turbidity: `${NN}.turbidity`,
            rayleigh: `${NN}.rayleigh`,
            zenithOffset: `vec3f(${nN}.zenithOffset.x, ${NN}.yCameraOffset, ${nN}.zenithOffset.z)`,
            tint: `${NN}.tint`
          }
        }("bloxdSpIn", NN),
        ON = An(NN, tN.position, tN.tint),
        VN = Object.keys(tN).filter((NN => tN[NN] !== ON[NN])).map((NN => `all(vec3f(${tN[NN]}) == vec3f(${ON[NN]}))`)),
        uN = ee(NN, ON, "let bloxdSpPlain", !0 === eN ? "" : nN, eN);
      return `fn ${Oe.j}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${VN.join(" && ")}) {\n${uN.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${ee(NN,tN,"let bloxdSpColour",nN)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const Ye = "bloxdSpSkyPixel";

    function ge(NN, nN) {
      return NN ? `\n\t${Ye} = ${nN};\n` : ""
    }
    const Je = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${je}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${je}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${je}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${je}.cubeLevel;\n`;

    function ie(NN, nN) {
      if (!NN) return "";
      const eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!nN) return `fn ${Oe.j}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Oe.g}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${eN}`;
      const tN = pn.g,
        ON = pn.v,
        VN = je;
      return `${fe.wgsl}@group(${tN}) @binding(${ON.lookup}) var ${re.texture}: texture_2d<f32>;\n@group(${tN}) @binding(${ON.lookupSampler}) var ${re.sampler}: sampler;\n@group(${tN}) @binding(${ON.uniform}) var<uniform> ${VN}: ${He};\n@group(${tN}) @binding(${ON.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${tN}) @binding(${ON.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${Ye}: vec2f;\n${qn(Te)}${te("bloxdSpSkyFog",`${VN}.fogInfos`)}\n${Xe(je,Te,re)}${eN}fn ${Oe.g}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${VN}.kind == ${Le}.0) {\n${function(NN){return`\t\tlet bloxdSpFrom = ${je}.viewFrom - ${je}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${je}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${je}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${Re(je,{position:`${je}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:Ye,tint:`${je}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${NN}(bloxdSpIn).colour;\n`}(NN)}\t}\n\tif (${VN}.kind == ${Be}.0) {\n${Je}\t}\n\treturn ${VN}.clear;\n}\n`
    }
    const we = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Ze(NN, nN) {
      const eN = new Map(nN),
        tN = [],
        ON = [],
        VN = () => 0 === ON.length || ON[ON.length - 1].active;
      let uN = null;
      const KN = () => {
        const NN = [...eN].filter((NN => {
            let [, nN] = NN;
            return !0 !== nN
          })),
          nN = NN.map((NN => {
            let [nN] = NN;
            return nN
          })).join("|");
        uN = NN.length ? new RegExp(`\\b(${nN})\\b`, "g") : null
      };
      KN();
      for (const HN of NN.split("\n")) {
        const NN = we.exec(HN);
        if (!NN) {
          VN() && tN.push(uN ? be(HN, uN, eN) : HN);
          continue
        }
        const nN = NN[1],
          FN = NN[2].trim();
        if ("ifdef" === nN || "ifndef" === nN || "if" === nN) {
          const NN = VN(),
            tN = "if" === nN ? Ge(FN, eN) : eN.has(FN) === ("ifdef" === nN);
          ON.push({
            active: NN && tN,
            parentActive: NN,
            taken: tN
          })
        } else if ("elif" === nN || "else" === nN) {
          const NN = ON[ON.length - 1];
          if (!NN) throw new Error(`#${nN} without #if`);
          const tN = !NN.taken && ("else" === nN || Ge(FN, eN));
          NN.active = NN.parentActive && tN, NN.taken = NN.taken || tN
        } else if ("endif" === nN) {
          if (!ON.pop()) throw new Error("#endif without #if")
        } else if (VN()) {
          const [NN, ...tN] = FN.split(/\s+/);
          "undef" === nN ? eN.delete(NN) : eN.set(NN, !tN.length || tN.join(" ")), KN()
        }
      }
      if (ON.length) throw new Error("Unterminated #if");
      return tN.join("\n")
    }

    function be(NN, nN, eN) {
      return NN.replace(nN, (NN => {
        const nN = eN.get(NN);
        return "string" === typeof nN ? nN : NN
      }))
    }

    function Ge(NN, nN) {
      var eN;
      const tN = null !== (eN = NN.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== eN ? eN : [];
      let ON = 0;
      const VN = () => tN[ON],
        uN = () => tN[ON++],
        KN = NN => {
          const eN = /^\d/.test(NN) ? NN : nN.get(NN);
          return "string" === typeof eN ? parseInt(eN) : Number.NaN
        },
        HN = () => {
          const NN = uN();
          if ("!" === NN) return !HN();
          if ("(" === NN) {
            const NN = fN();
            return uN(), NN
          }
          if ("defined" === NN) {
            const NN = "(" === VN();
            NN && uN();
            const eN = uN();
            return NN && uN(), nN.has(eN)
          }
          const eN = VN();
          if ("==" === eN || "!=" === eN || ">" === eN || "<" === eN || ">=" === eN || "<=" === eN) {
            uN();
            const nN = KN(NN),
              tN = KN(uN());
            if (Number.isNaN(nN) || Number.isNaN(tN)) return !1;
            switch (eN) {
              case "==":
                return nN === tN;
              case "!=":
                return nN !== tN;
              case ">":
                return nN > tN;
              case "<":
                return nN < tN;
              case ">=":
                return nN >= tN;
              default:
                return nN <= tN
            }
          }
          return nN.has(NN)
        },
        FN = () => {
          let NN = HN();
          for (;
            "&&" === VN();) {
            uN();
            const nN = HN();
            NN = NN && nN
          }
          return NN
        },
        fN = () => {
          let NN = FN();
          for (;
            "||" === VN();) {
            uN();
            const nN = FN();
            NN = NN || nN
          }
          return NN
        },
        rN = fN();
      if (ON !== tN.length) throw new Error(`Cannot evaluate #if ${NN}`);
      return rN
    }
    var se = eN(41512),
      ce = eN(41609),
      oe = eN(41618);
    const ye = 32,
      Ce = [10, 3, 10],
      Me = [21, 7, 21],
      De = Me[0] * Me[1] * Me[2],
      pe = 0,
      ve = 1,
      Ie = 2,
      Se = 3,
      ke = 64,
      Ue = 512,
      Qe = 4 * De,
      le = 1536,
      xe = Qe + De * le,
      ae = 1073741824,
      Pe = xe + 1;

    function Ee(NN, nN) {
      const eN = NN % nN;
      return eN < 0 ? eN + nN : eN
    }

    function me(NN, nN, eN) {
      return tN = Ee(NN, Me[0]), ON = Ee(nN, Me[1]), VN = Ee(eN, Me[2]), tN + Me[0] * (ON + Me[1] * VN);
      var tN, ON, VN
    }

    function We(NN, nN, eN) {
      return NN + 8 * (nN + 8 * eN)
    }

    function ze(NN, nN, eN) {
      return NN + 4 * (nN + 4 * eN)
    }
    const qe = 65535,
      Ae = 0,
      Nt = 1,
      nt = 2,
      et = 3;

    function tt(NN) {
      return Math.ceil(NN * NN / 32)
    }
    const Ot = 8192,
      Vt = 1 << 18,
      ut = 65536,
      Kt = 294912,
      Ht = 128,
      Ft = 4096,
      ft = 16,
      rt = 16385,
      dt = 81921,
      Lt = 147457,
      Bt = 4194304;
    const jt = [0, 0, 0],
      Tt = [0, 0, 0];

    function ht(NN, nN, eN, tN) {
      ! function(NN, nN, eN) {
        const [tN, ON, VN] = [NN[0], NN[1], NN[2]];
        let uN, KN, HN;
        Math.abs(ON) < .99 ? (uN = VN, KN = 0, HN = -tN) : (uN = -ON, KN = tN, HN = 0);
        const FN = Math.hypot(uN, KN, HN);
        nN[0] = uN / FN, nN[1] = KN / FN, nN[2] = HN / FN, eN[0] = ON * nN[2] - VN * nN[1], eN[1] = VN * nN[0] - tN * nN[2], eN[2] = tN * nN[1] - ON * nN[0]
      }(tN, jt, Tt);
      const ON = 1 / 32;
      for (const [VN, uN] of [
          [0, jt],
          [4, Tt]
        ]) {
        for (let eN = 0; eN < 3; eN++) NN[nN + VN + eN] = uN[eN] * ON;
        NN[nN + VN + 3] = -(uN[0] * eN[0] + uN[1] * eN[1] + uN[2] * eN[2]) * ON
      }
    }
    class Rt {
      constructor() {
        this.words = new Uint32Array(Lt), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      cr(NN, nN) {
        this.parts = 0, this.refs = 0, this.view = NN, this.viewAt = nN;
        const eN = NN[nN + 1] * NN[nN + 6] - NN[nN + 2] * NN[nN + 5],
          tN = NN[nN + 2] * NN[nN + 4] - NN[nN] * NN[nN + 6],
          ON = NN[nN] * NN[nN + 5] - NN[nN + 1] * NN[nN + 4],
          VN = Math.hypot(eN, tN, ON) || 1;
        this.light[0] = eN / VN, this.light[1] = tN / VN, this.light[2] = ON / VN
      }
      add(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= Ft || ! function(NN, nN, eN) {
            const tN = NN[nN],
              ON = NN[nN + 1],
              VN = NN[nN + 2],
              uN = NN[nN + 3],
              KN = NN[nN + 4],
              HN = NN[nN + 5],
              FN = NN[nN + 6],
              fN = NN[nN + 7],
              rN = NN[nN + 8],
              dN = NN[nN + 9],
              LN = NN[nN + 10],
              BN = NN[nN + 11],
              jN = NN[nN + 12],
              TN = NN[nN + 13],
              hN = NN[nN + 14],
              RN = NN[nN + 15],
              XN = tN * HN - ON * KN,
              YN = tN * FN - VN * KN,
              gN = tN * fN - uN * KN,
              JN = ON * FN - VN * HN,
              iN = ON * fN - uN * HN,
              wN = VN * fN - uN * FN,
              ZN = rN * TN - dN * jN,
              bN = rN * hN - LN * jN,
              GN = rN * RN - BN * jN,
              sN = dN * hN - LN * TN,
              cN = dN * RN - BN * TN,
              oN = LN * RN - BN * hN,
              yN = XN * oN - YN * cN + gN * sN + JN * GN - iN * bN + wN * ZN;
            if (!(Math.abs(yN) > 1e-12)) return !1;
            const CN = 1 / yN;
            return eN[0] = (HN * oN - FN * cN + fN * sN) * CN, eN[1] = (VN * cN - ON * oN - uN * sN) * CN, eN[2] = (TN * wN - hN * iN + RN * JN) * CN, eN[3] = (LN * iN - dN * wN - BN * JN) * CN, eN[4] = (FN * GN - KN * oN - fN * bN) * CN, eN[5] = (tN * oN - VN * GN + uN * bN) * CN, eN[6] = (hN * gN - jN * wN - RN * YN) * CN, eN[7] = (rN * wN - LN * gN + BN * YN) * CN, eN[8] = (KN * cN - HN * GN + fN * ZN) * CN, eN[9] = (ON * GN - tN * cN - uN * ZN) * CN, eN[10] = (jN * iN - TN * gN + RN * XN) * CN, eN[11] = (dN * gN - rN * iN - BN * XN) * CN, eN[12] = (HN * bN - KN * sN - FN * ZN) * CN, eN[13] = (tN * sN - ON * bN + VN * ZN) * CN, eN[14] = (TN * YN - jN * JN - hN * XN) * CN, eN[15] = (rN * JN - dN * YN + LN * XN) * CN, !0
          }(nN, eN, this.inverse)) return;
        const {
          view: tN,
          viewAt: ON
        } = this, VN = eN;
        let uN = 1 / 0,
          KN = 1 / 0,
          HN = -1 / 0,
          FN = -1 / 0,
          fN = -1 / 0;
        const [rN, dN, LN] = this.light;
        for (let gN = 0; gN < 8; gN++) {
          const eN = 1 & gN ? NN.hi[0] : NN.lo[0],
            BN = 2 & gN ? NN.hi[1] : NN.lo[1],
            jN = 4 & gN ? NN.hi[2] : NN.lo[2],
            TN = eN * nN[VN] + BN * nN[VN + 4] + jN * nN[VN + 8] + nN[VN + 12],
            hN = eN * nN[VN + 1] + BN * nN[VN + 5] + jN * nN[VN + 9] + nN[VN + 13],
            RN = eN * nN[VN + 2] + BN * nN[VN + 6] + jN * nN[VN + 10] + nN[VN + 14],
            XN = tN[ON] * TN + tN[ON + 1] * hN + tN[ON + 2] * RN + tN[ON + 3],
            YN = tN[ON + 4] * TN + tN[ON + 5] * hN + tN[ON + 6] * RN + tN[ON + 7];
          uN = Math.min(uN, XN), KN = Math.min(KN, YN), HN = Math.max(HN, XN), FN = Math.max(FN, YN), fN = Math.max(fN, rN * TN + dN * hN + LN * RN)
        }
        if (HN < -1 || FN < -1 || uN >= 1 || KN >= 1) return;
        const BN = this.parts++,
          jN = this.rects;
        jN[4 * BN] = Xt(uN), jN[4 * BN + 1] = Xt(KN), jN[4 * BN + 2] = Xt(HN), jN[4 * BN + 3] = Xt(FN);
        const TN = this.inverse,
          {
            cell: hN,
            dims: RN,
            lo: XN
          } = NN,
          YN = dt + BN * ft;
        for (let gN = 0; gN < 3; gN++) this.floats[YN + 4 * gN] = TN[gN] / hN, this.floats[YN + 4 * gN + 1] = TN[4 + gN] / hN, this.floats[YN + 4 * gN + 2] = TN[8 + gN] / hN, this.floats[YN + 4 * gN + 3] = (TN[12 + gN] - XN[gN]) / hN;
        this.words[YN + 12] = NN.at, this.floats[YN + 13] = fN + .001 * (1 + Math.abs(fN)), this.words[YN + 14] = RN[0] | RN[1] << 8 | RN[2] << 16
      }
      finish() {
        const NN = Ht,
          {
            counts: nN,
            rects: eN,
            words: tN
          } = this;
        nN.fill(0);
        let ON = 0,
          VN = 0;
        for (; VN < this.parts; VN++) {
          const tN = 4 * VN,
            uN = (eN[tN + 2] - eN[tN] + 1) * (eN[tN + 3] - eN[tN + 1] + 1);
          if (ON + uN > 65536) break;
          ON += uN;
          for (let ON = eN[tN + 1]; ON <= eN[tN + 3]; ON++)
            for (let VN = eN[tN]; VN <= eN[tN + 2]; VN++) nN[ON * NN + VN]++
        }
        let uN = 0;
        for (let HN = 0; HN < 16384; HN++) tN[HN] = uN, uN += nN[HN], nN[HN] = tN[HN];
        tN[16384] = uN;
        for (let HN = 0; HN < VN; HN++) {
          const ON = 4 * HN;
          for (let VN = eN[ON + 1]; VN <= eN[ON + 3]; VN++)
            for (let uN = eN[ON]; uN <= eN[ON + 2]; uN++) tN[rt + nN[VN * NN + uN]++] = HN
        }
        const KN = this.floats;
        for (let HN = 0; HN < 16384; HN++) {
          const NN = rt + tN[HN],
            nN = NN + Math.min(tN[HN + 1] - tN[HN], 64);
          for (let eN = NN + 1; eN < nN; eN++) {
            const nN = tN[eN],
              ON = KN[81934 + nN * ft];
            let VN = eN - 1;
            for (; VN >= NN && KN[81934 + tN[VN] * ft] < ON; VN--) tN[VN + 1] = tN[VN];
            tN[VN + 1] = nN
          }
        }
        this.refs = ON
      }
    }

    function Xt(NN) {
      return Math.min(127, Math.max(0, Math.floor((.5 * NN + .5) * Ht)))
    }

    function Yt(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 4; VN++)
        for (let uN = 0; uN < 4; uN++) ON[4 * VN + uN] = NN[nN + 4 * VN] * eN[tN + uN] + NN[nN + 4 * VN + 1] * eN[tN + 4 + uN] + NN[nN + 4 * VN + 2] * eN[tN + 8 + uN] + NN[nN + 4 * VN + 3] * eN[tN + 12 + uN]
    }

    function gt(NN, nN, eN, tN, ON) {
      const VN = NN[0] - nN,
        uN = NN[1] - eN,
        KN = NN[2] - tN,
        HN = NN[3] - nN,
        FN = NN[4] - eN,
        fN = NN[5] - tN,
        rN = NN[6] - nN,
        dN = NN[7] - eN,
        LN = NN[8] - tN;
      if (Math.min(VN, HN, rN) > ON || Math.max(VN, HN, rN) < -ON) return !1;
      if (Math.min(uN, FN, dN) > ON || Math.max(uN, FN, dN) < -ON) return !1;
      if (Math.min(KN, fN, LN) > ON || Math.max(KN, fN, LN) < -ON) return !1;
      const BN = HN - VN,
        jN = FN - uN,
        TN = fN - KN,
        hN = rN - HN,
        RN = dN - FN,
        XN = LN - fN,
        YN = jN * XN - TN * RN,
        gN = TN * hN - BN * XN,
        JN = BN * RN - jN * hN;
      if (Math.abs(YN * VN + gN * uN + JN * KN) > ON * (Math.abs(YN) + Math.abs(gN) + Math.abs(JN))) return !1;
      const iN = [BN, jN, TN, hN, RN, XN, VN - rN, uN - dN, KN - LN];
      for (let wN = 0; wN < 3; wN++) {
        const NN = iN[3 * wN],
          nN = iN[3 * wN + 1],
          eN = iN[3 * wN + 2];
        for (let tN = 0; tN < 3; tN++) {
          const BN = 0 === tN ? 0 : 1 === tN ? eN : -nN,
            jN = 0 === tN ? -eN : 1 === tN ? 0 : NN,
            TN = 0 === tN ? nN : 1 === tN ? -NN : 0,
            hN = BN * VN + jN * uN + TN * KN,
            RN = BN * HN + jN * FN + TN * fN,
            XN = BN * rN + jN * dN + TN * LN,
            YN = ON * (Math.abs(BN) + Math.abs(jN) + Math.abs(TN));
          if (Math.min(hN, RN, XN) > YN || Math.max(hN, RN, XN) < -YN) return !1
        }
      }
      return !0
    }
    const Jt = new Float32Array(1);
    new Uint32Array(Jt.buffer);
    var it = eN(43076);

    function wt(NN) {
      const [nN, eN, tN] = it.q;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${NN.group}) @binding(${NN.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${nN-1}, ${eN-1}, ${tN-1});\n}\n`
    }

    function Zt(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ON, VN, uN] = Me, [KN, HN, FN] = Ce, fN = Math.log2(ye), rN = tN ? "var<private> bloxdSpCrossed: bool;\n" : "", dN = tN ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${NN.group}) @binding(${NN.dL}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${NN.group}) @binding(${NN.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${eN?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${rN}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Nt}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${nt}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${eN?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${et}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${ON}, ${VN}, ${uN});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${ON} * (s.y + ${VN} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${KN}, ${HN}, ${FN}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${fN}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Se}u) {\n\t\treturn named && state == ${Ie}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Qe}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${xe}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${nN?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${nN?`\t\tif (exits && step > 0 && step % ${st} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${fN}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${pe}u || kind == ${ve}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Ie}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Qe}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${dN}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const bt = {
      group: 0,
      uniform: 0,
      dL: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Gt() {
      const NN = bt;
      return `${wt(NN)}${Zt(NN,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${it.d}>,\n}\n@group(${NN.group}) @binding(${NN.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${NN.group}) @binding(${NN.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${it.l})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${it.d}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${it.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const st = 2;
    const ct = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function ot(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const tN = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${nN.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        ON = "trace" === eN || "lit" === eN,
        VN = "maskEdge" === eN ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        uN = ON ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${nN.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${nN.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===eN?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${VN};\n`,
        KN = NN.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${ON?function(){const[NN,nN,eN]=it.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${NN}.0, ${nN}.0, ${eN}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${uN}}\n` : "",
        HN = NN.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${nN.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${nN.renderOffset});\n}\n${function(NN){const[nN,eN,tN]=it.q;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${nN}.0, ${eN}.0, ${tN}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${NN.eyePosition} - vec3f(bloxdSpLo - ${NN.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${NN.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(nN)}` : "";
      return `${tN}${KN}${HN}`
    }
    const yt = "bloxdSpOwnTexture";

    function Ct(NN) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${NN.texture}) - 1u)))`
    }
    const Mt = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((NN => {
        const nN = (NN, nN) => 0 === NN ? `-bloxdSpStep.${nN}` : 1 === NN ? "0.0" : `bloxdSpStep.${nN}`;
        return `vec2f(${nN(NN%3,"x")}, ${nN(Math.floor(NN/3),"y")})`
      })),
      Dt = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const pt = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Cn.f.map((NN=>{let[nN,eN]=NN;return`\tbloxdSpOut.${nN} = (bloxdSpWord & ${eN}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function vt(NN) {
      return `bloxdSpFlags(${NN})`
    }
    const It = `${pn.m}.eyePosition`;

    function St(NN, nN, eN, tN, ON) {
      const VN = NN.indexOf(nN);
      if (VN < 0 || NN.indexOf(nN, VN + 1) >= 0) throw new Error(`Lite's ${ON} program changed at the shader pack ${tN} hook: ${VN<0?"no":"more than one"} anchor (lite/${ON}ShaderPack.ts)`);
      return NN.slice(0, VN) + eN + NN.slice(VN + nN.length)
    }

    function kt(NN) {
      return NN.sunShadow || NN.airShadow
    }

    function Ut(NN, nN) {
      return nN && kt(NN)
    }
    const Qt = {
      group: pn.g,
      ...pn.w
    };

    function lt(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!kt(NN)) return "";
      if (nN) {
        const nN = Qt,
          ON = "trace" === eN || "lit" === eN;
        let VN = "";
        NN.sunShadow && (VN = ON ? `${Zt(nN,!0,"lit"===eN)}${tN=nN,`@group(${tN.group}) @binding(${tN.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${tN.group}) @binding(${tN.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(NN, nN, eN) {
          const tN = `@group(${NN}) @binding(${nN}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return eN ? `${tN}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${ct}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((NN=>`\t{\n\t\tlet o = vec2i(${NN});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : tN
        }(nN.group, pn.A, "maskEdge" === eN));
        const uN = {
          shadowDirection: `${pn.m}.shadowDirection`,
          renderOffset: `${pn.m}.renderOffset`,
          eyePosition: `${pn.m}.eyePosition`
        };
        return `${wt(nN)}${VN}${function(NN){const[nN,eN,tN]=it.q;return`@group(${NN.group}) @binding(${NN.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${NN.group}) @binding(${NN.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${nN}.0, ${eN}.0, ${tN}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(nN)}${ot(NN,uN,eN)}`
      }
      var tN;
      return `${NN.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${NN.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function xt(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!nN) return "";
      const VN = (uN = "fragmentInputs.vPositionW", KN = NN.sunShadow ? {
        normal: eN,
        flags: tN
      } : null, `\n\tbloxdSpShadowPosition = ${uN};\n${KN?`\tbloxdSpShadowNormal = normalize(${KN.normal});\n\tbloxdSpShadowEmissive = (${KN.flags} & ${Cn.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${KN.flags} & ${Cn.j}u) != 0u;\n`:""}`);
      var uN, KN;
      return NN.sunShadow && ("mask" === ON || "maskEdge" === ON) ? `${VN}${HN="fragmentInputs.position",FN="maskEdge"===ON,`\n\tbloxdSpShadowPixel = vec2i(${HN}.xy);\n${FN?`\tbloxdSpShadowZ = ${HN}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${HN}.z), dpdy(${HN}.z));\n`:""}`}` : VN;
      var HN, FN
    }
    const Pt = "bloxdSpTextureRotation",
      Et = "bloxdSpTextureLayers",
      mt = "bloxdSpOwnLayer",
      Wt = `@group(${pn.g}) @binding(${pn.C}) var<storage, read> ${Et}: array<u32>;\n`;

    function zt(NN) {
      const nN = "vertexOutputs.vPackTexture";
      return `\t${nN} = ${Et}[min(u32(${NN}), arrayLength(&${Et}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${nN} |= select(0u, 0x80000000u, (${nN} & 0xffffu) == u32(${NN}) + 1u);\n`:""}`
    }

    function qt(NN) {
      return void 0 !== NN.uv
    }

    function At(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const eN = function(NN) {
        if (!NN) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (qt(NN)) return function(NN) {
          const {
            texture: nN,
            cells: eN,
            layers: tN
          } = NN, ON = `textureDimensions(${nN}, bloxdSpLevel)`, VN = eN ? `max(vec2u(vec2f(${ON}) / ${eN}), vec2u(1u))` : ON, uN = eN ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${VN};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${eN}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${eN}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${nN}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${ON} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${VN};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${nN}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let KN;
          if (eN)
            if (1 === tN.length) KN = `\treturn bloxdSpOwnTexel(${tN[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const NN = tN.length - 1;
              KN = `\tvar bloxdSpColour = bloxdSpOwnTexel(${tN[NN]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let nN = NN - 1; nN >= 0; nN--) KN += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${tN[nN]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              KN += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else KN = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${NN.id?`var<private> ${yt}: u32;\n`:""}${uN}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Ct(NN)};\n\treturn ${VN};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${NN.id?yt:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Ct(NN)};\n${KN}}\n`
        }(NN);
        const nN = NN,
          eN = NN => {
            const eN = NN > 0 ? `bloxdSpLayer - ${nN.layers*NN}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${NN}, ${nN.sampler}, bloxdSpTurned, ${eN}, round(bloxdSpMipLevel));`
          };
        let tN = "";
        for (let VN = 0; VN < nN.count - 1; VN++) tN += `\tif (bloxdSpLayer < ${nN.layers*(VN+1)}u) {\n\t\t${eN(VN)}\n\t}\n`;
        const ON = nN.ownLayer ? `var<private> ${yt}: u32;\nvar<private> ${mt}: f32;\n` : "";
        return `var<private> ${Pt}: u32;\n${ON}${Wt}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Pt} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Pt} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Pt} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${NO(nN)}${tN}\t${eN(nN.count-1)}\n}\n`
      }(NN);
      return nN.includes("bloxdTexelNeighbourhood") ? `${eN}${NN&&!qt(NN)?function(NN,nN,eN){const tN=Mt.map(((NN,nN)=>`\tlet bloxdSpTurned${nN} = bloxdSpTurn(bloxdSpUv + ${NN});\n`)),ON=(nN,eN)=>{const tN=nN>0?`bloxdSpLayer - ${NN.layers*nN}u`:"bloxdSpLayer",ON=Mt.map(((ON,VN)=>`${eN}\ttextureSampleLevel(textureAtlas${nN}, ${NN.sampler}, bloxdSpTurned${VN}, ${tN}, bloxdSpLevel),\n`));return`${eN}return array<vec4f, 9>(\n${ON.join("")}${eN});\n`};let VN="";for(let uN=0;uN<NN.count-1;uN++)VN+=`\
      tif(bloxdSpLayer < $ {
          NN.layers * (uN + 1)
        }
        u) {
        \
        n$ {
          ON(uN, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          eN
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Dt
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        tN.join("")
      }
      $ {
        nN
      }
      $ {
        VN
      }
      $ {
        ON(NN.count - 1, "\t")
      }
    }\
    n`}(NN,NO(NN),Pt):function(){const NN=Mt.map((NN=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      NN
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Dt
    }\
    treturn array < vec4f, 9 > (\n$ {
        NN.join("")
      }\
      t);\
    n
  }\
  n`}()}`: eN
}

function NO(NN) {
  if (!NN.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const nN = NN.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return NN.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${mt}));\n\tif (bloxdSpTextureId != ${yt}) {${nN.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${nN}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function nO(NN, nN, eN) {
  return !!NN.surface && "bloxdDefaultSurface" !== NN.surface && function(NN, nN) {
    return "liquid" === nN || !NN
  }(nN, eN)
}

function eO(NN, nN) {
  return NN.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${nN.vertexLocalPosition}, ${vt(nN.vertexFlags)});\n\t\tlet bloxdSpVertex = ${NN.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function tO(NN, nN, eN, tN, ON) {
  if (!NN.surface) return "";
  const VN = (NN, nN) => `\n\tlet bloxdSpTexelUV = ${NN};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${nN}) - 1u));`;
  let uN = "",
    KN = "0u, 0u, vec2f(0.0), 0.0";
  const HN = tN && qt(tN) ? tN : null,
    FN = tN && !qt(tN) ? tN : null;
  if (HN) {
    uN = `${HN.id?`\n\tlet bloxdSpTexture = ${HN.id};\n\t${yt} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${HN.uv};${VN(function(NN,nN){var eN;return`${null!==(eN=NN.levelUv)&&void 0!==eN?eN:NN.cells?`${nN} / ${NN.cells}`:nN} * vec2f(textureDimensions(${NN.texture}))`}(HN,"bloxdSpUv"),HN.texture)}`, KN = (HN.id ? `${yt}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (FN) {
    uN = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${FN.ownLayer?`\n\t${Pt} = (bloxdSpTexture >> 16u) & 3u;\n\t${yt} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${mt} = ${FN.ownLayer};`:`\n\t${Pt} = bloxdSpTexture >> 16u;`}${VN(`fragmentInputs.vMainUV1 * ${(0,se.ob)(FN.width)}`,"textureAtlas0")}`, KN = `bloxdSpTexture & 0xffffu, ${Pt}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const fN = ON.overlayColour,
    rN = fN ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    dN = "bloxdDefaultSurface" !== NN.surface || fN ? `\n\tbaseColor = vec4f(${rN}, baseColor.a);` : "",
    LN = nO(NN, nN, eN) ? `\n\t${ON.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${uN}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${ON.alpha}, ${ON.enchantTier}, ${ON.enchantColour}, ${ON.enchantSpeed}, ${null!==fN&&void 0!==fN?fN:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${ON.normal}, ${ON.localPosition}, ${vt(ON.flags)}, ${KN});\n\tlet bloxdSpSurface = ${NN.surface}(bloxdSpSurfaceIn);${dN}${LN}\n`
}
const OO = "bloxdSpLightIn";

function VO(NN, nN, eN, tN) {
  if (!NN.light) return "";
  const {
    lambert: ON,
    diffuse: VN,
    emissive: uN,
    ambient: KN,
    fogColour: HN,
    fogAlpha: FN,
    normal: fN,
    glow: rN
  } = tN, dN = [`${se.m}.rgb`, `${se.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", se.j], LN = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function BN(NN, nN) {
    return null === rN ? NN : `mix(${NN}, ${nN}, ${rN})`
  }
  const jN = (nN ? dN.map(((NN, nN) => BN(NN, LN[nN]))) : LN).join(", "),
    TN = eN ? BN(ON, "0.0") : "0.0";
  return `\tvar ${OO} = BloxdLightIn(vec3f(0.0), ${TN}, ${VN}, ${BN(uN,"vec3f(1.0)")}, ${KN}, ${jN}, ${HN}, ${FN}, fragmentInputs.vPositionW, ${fN}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${OO}.litColour = bloxdLitColour(bloxdSpSurface, ${OO});\n`
}

function uO(NN) {
  return NN.light ? `\n\t{\n\t\tlet bloxdSpLight = ${NN.light}(bloxdSpSurface, ${OO});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const KO = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  HO = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  FO = "\treturn color;\n}",
  fO = {
    vertexFlags: "vertexOutputs.vBlockFlags",
    vertexLocalPosition: "vec3f(0.0)",
    flags: "fragmentInputs.vBlockFlags",
    normal: "fragmentInputs.vNormalW",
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
const rO = Object.freeze({});

function dO(NN) {
  var nN;
  return !(null === (nN = (0, vn.h)(NN)) || void 0 === nN || !nN.sceneDepth)
}

function LO(NN) {
  const nN = (0, vn.h)(NN);
  return !!nN && nO(nN.hooks, nN.strict, nN.program)
}

function BO(NN) {
  return NN.animated && jO(NN).texel
}

function jO(NN) {
  return (0, vn.d)(NN.packVariant, NN.liquid ? "liquid" : "terrain")
}

function TO(NN, nN, eN, tN) {
  return St(NN, nN, eN, tN, "terrain")
}

function hO(NN, nN, eN) {
  let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const VN = jO(NN),
    {
      hooks: uN
    } = VN,
    KN = Ut(VN, tN),
    HN = "edge" === ON ? "maskEdge" : "plain" === ON ? "mask" : "trace",
    FN = eO(uN, fO);
  FN && (nN = TO(nN, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${FN}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const fN = "atlas" === NN.texture ? {
      count: NN.atlasCount,
      layers: NN.atlasLayers,
      width: NN.teN,
      sampler: "atlasSampler",
      frame: NN.animated ? eN : null,
      ownLayer: BO(NN) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    rN = `${ge(VN.sky,"fragmentInputs.position.xy")}${VN.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${xt(VN,KN,fO.normal,fO.flags,HN)}${tO(uN,VN.strict,VN.program,fN,fO)}`;
  rN && (nN = TO(nN, KO, `${KO.slice(0,-1)}${rN}`, "surface"));
  const dN = uO(uN);
  dN && (nN = TO(nN, HO, `${VO(uN,NN.lighting,NN.dirLightCount>0,fO)}${HO}`, "light input"), nN = TO(nN, FO, `${dN.slice(1)}${FO}`, "light"));
  const LN = `${VN.sceneDepth?`@group(${pn.g}) @binding(${pn.u}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${It};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${lt(VN,KN,HN)}${ie(VN.sky,!0,VN.stars)}${At(fN,VN.code)}`;
  return `${(0,pn.H)()}${LN}${pt}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${VN.code}${nN}`
}
const RO = JN.e.WGSL;

function XO(NN) {
  return void 0 !== NN.packVariant
}
const YO = {
    FfN: 0,
    rfN: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  gO = YO.aoLevels + 4,
  JO = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  iO = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  wO = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  ZO = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  bO = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  GO = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  sO = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  cO = 0,
  oO = 3,
  yO = 4,
  CO = 5,
  MO = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${ce.b}, ${ce.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${ce.b}, ${ce.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  DO = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((NN=>oe.b>>NN&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const pO = {
  kr: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: NN => `animDataPerTex[${NN}]`
};

function vO(NN, nN) {
  let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pO;
  return `\n\tlet atlasIdxIn = ${NN};\n\tlet animTick = ${eN.kr};\n\tlet animTickStride = ${eN.stride};\n\tlet numAnimTextures = ${eN.count};\n\t${(0,iN.e)(JN.e.WGSL,eN.perTexture)}\n\t${nN}animLayer;\n`
}

function IO(NN) {
  const nN = (nN, eN) => {
    const tN = nN > 0 ? `fragmentInputs.texAtlasIndex - ${NN.atlasLayers.toFixed(1)} * ${nN.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${eN?"textureSampleLevel":"textureSample"}(textureAtlas${nN}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${tN}))${eN?", atlasLod":""})`
  };
  if (1 === NN.atlasCount) return `baseColor = ${nN(0,!1)};`;
  let eN = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,se.ob)(NN.teN)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let tN = 0; tN < NN.atlasCount; tN++) {
    const ON = NN.atlasLayers * (tN + 1) - .5;
    eN += `${tN>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,se.ob)(ON)}) {\n\t\tbaseColor = ${nN(tN,!0)};\n\t}`
  }
  return eN
}

function SO(NN) {
  return `terrain-${NN.texture}${"atlas"===NN.texture?NN.atlasCount:""}${NN.animated?"-anim":""}${NN.alphaTest?"-test":""}${NN.lighting?"-lit":""}-dir${NN.dirLightCount}${NN.packed?"-packed":""}${XO(NN)?`-sp${NN.packVariant}`:""}${NN.liquid?"-liquid":""}${NN.resting?"-rest":""}`
}

function kO(NN) {
  let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const tN = function(NN) {
    let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const eN = "none" !== NN.texture,
      tN = "atlas" === NN.texture,
      ON = NN.dirLightCount > 0,
      VN = XO(NN);
    if (NN.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${NN.dirLightCount}`);
    let uN = 1,
      KN = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (tN) {
      NN.animated && (KN += `@group(2) @binding(${uN++}) var<storage, read> animDataPerTex: array<f32>;\n`), KN += `@group(2) @binding(${uN++}) var atlasSampler: sampler;\n`;
      for (let nN = 0; nN < NN.atlasCount; nN++) KN += `@group(2) @binding(${uN++}) var textureAtlas${nN}: texture_2d_array<f32>;\n`
    } else "single" === NN.texture && (KN += `@group(2) @binding(${uN++}) var diffuseSamplerSampler: sampler;\n`, KN += `@group(2) @binding(${uN++}) var diffuseSampler: texture_2d<f32>;\n`);
    const HN = function(NN) {
        const nN = sO,
          eN = "none" !== NN.texture,
          tN = "atlas" === NN.texture,
          ON = XO(NN),
          VN = NN.dirLightCount > 0;
        return NN.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${eN?"uv: vec2f,":""}\n\t${tN?"texAtlasIndices: f32,":""}\n\t${NN.lighting?"aPackedLightLevels: f32,":""}\n\t${ON?"blockFlagWords: vec2u,":""}\n}\n${MO}\n${DO}\n${"single"===NN.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${eN?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===NN.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${tN?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${NN.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${ON?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${VN?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${nN.position}) position: vec3f,\n\t@location(${nN.normal}) normal: vec4f,\n\t@location(${nN.color}) color: vec4f,\n\t${eN?`@location(${nN.uv}) uv: vec2f,`:""}\n\t${NN.lighting?`@location(${nN.packedLight}) aPackedLightLevels: f32,`:""}\n\t${ON?`@location(${nN.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: VN ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(NN),
      FN = `\n${ZO}\n${iO}\n${wO}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${KN}\n${Tn}\n${HN.declarations}\nstruct Varyings {\n\t${"none"===nN?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t// Flat, as is vTerrainLambert: every face here is the voxel mesher's, axis-aligned with one unit normal at each corner\n\t@location(1) @interpolate(flat) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${NN.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${ON?"@location(5) @interpolate(flat) vTerrainLambert: f32,":""}\n\t${eN?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${tN?"@location(7) texAtlasIndex: f32,":""}\n\t${NN.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${VN?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${VN&&tN?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${NN.resting?"":(0,se.t)(RO)}\n${GO}\n\n@vertex\nfn mainVertex(${HN.parameter}) -> Varyings {\n\t${HN.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${VN?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${Cn.b.placed}u;`:""}\n\t${VN&&tN?function(NN){return zt("vertexInputs.texAtlasIndices",BO(NN)).trim()}(NN):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${NN.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${eN?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${tN?function(NN){return NN?vO("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(NN.animated):""}\n\t${"single"===NN.texture&&NN.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,se.ab)(RO)}\n\t${(0,se.K)(RO,NN.dirLightCount)}\n\t${ON?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${NN.resting?"":bO}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${tN?IO(NN):""}\n\t${"single"===NN.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${eN?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${NN.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${ON?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${jn}));\n\t${XO(NN)?(0,se.jb)(JN.e.WGSL):(0,se.T)(RO)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      fN = new Set;
    NN.lighting && fN.add("BLOXD_LIGHTING");
    ON && fN.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Ze(FN, new Map([...fN].map((NN => [NN, !0]))))
  }(NN, eN);
  if (!XO(NN)) return tN;
  const ON = hO(NN, tN, vO, nN, eN);
  return "none" === eN ? ON : `${ON}${function(NN){const nN="none"!==NN.texture&&NN.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${NN.resting?"":bO}\n\t${NN.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${nN&&"atlas"===NN.texture?IO(NN):""}\n\t${nN&&"single"===NN.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${nN?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${Cn.b.emissive}u) != 0u;\n\treturn vec4f(fragmentInputs.vNormalW * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(NN)}`
}
const UO = [{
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
  QO = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  lO = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function xO(NN, nN) {
  return `#if defined(${NN}) && ${NN}DIRECTUV == 0\nvarying v${nN}UV: vec2f;\n#endif`
}

function aO(NN, nN, eN) {
  return `#if defined(${NN}) && ${NN}DIRECTUV == 0\nif (uniforms.v${nN}Infos.x==0.)\n{vertexOutputs.v${nN}UV= (uniforms.${eN}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${nN}UV= (uniforms.${eN}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function PO(NN, nN, eN) {
  return `#ifdef ${NN}\n#if ${NN}DIRECTUV == 1\n#define v${nN}UV vMainUV1\n#elif ${NN}DIRECTUV == 2\n#define v${nN}UV vMainUV2\n#else\nvarying v${nN}UV: vec2f;\n#endif\nvar ${eN}SamplerSampler: sampler;\nvar ${eN}Sampler: texture_2d<f32>;\n#endif`
}
const EO = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  mO = 256,
  WO = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  zO = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  qO = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  AO = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  NV = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  nV = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  eV = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  tV = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${zO}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${xO("OPACITY","Opacity")}\n${xO("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${eV}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${qO}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${aO("OPACITY","Opacity","opacity")}\n${aO("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${AO}\n#define CUSTOM_VERTEX_MAIN_END\n${NV}\n}\n`;
const OV = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${PO("OPACITY","Opacity","opacity")}\n${PO("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${eV}\n${nV}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((NN,nN)=>function(NN){const nN=`
frame.lights[LITE_LIGHT$ {
    NN
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  NN
}\
nvar diffuse$ {
  NN
}: vec4f = $ {
  nN
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  NN
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  nN
}.vLightData, diffuse$ {
  NN
}.rgb, $ {
  nN
}.vLightSpecular.rgb, diffuse$ {
  NN
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(nN))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, VV = /^([gimus]+)!/, uV = new Set;

function KV(NN) {
  uV.has(NN) || (uV.add(NN), console.warn(`Lite: no place for plugin code at ${NN} in the standard shader: it is left out`))
}

function HV(NN, nN) {
  let eN = NN;
  const tN = new Map;
  for (const [VN, uN] of nN) {
    var ON;
    tN.set(VN, `${null!==(ON=tN.get(VN))&&void 0!==ON?ON:""}${uN}\n`)
  }
  for (const [VN, uN] of tN) {
    if (!VN.startsWith("!")) {
      const NN = `#define ${VN}`;
      if (!eN.includes(NN)) {
        KV(VN);
        continue
      }
      eN = eN.replace(NN, (() => `\n${uN}\n${NN}`));
      continue
    }
    let NN = VN.substring(1),
      nN = "g";
    if (NN.startsWith("!")) nN = "", NN = NN.substring(1);
    else {
      const eN = VV.exec(NN);
      eN && (nN = eN[1], NN = NN.substring(nN.length + 1))
    }
    const tN = new RegExp(NN, nN.includes("g") ? nN : `${nN}g`);
    let ON = tN.exec(eN);
    for (ON || KV(VN); ON;) {
      const NN = ON,
        nN = uN.replace(/\$(\d+)/g, ((nN, eN) => Number(eN) < NN.length ? NN[Number(eN)] : ""));
      eN = eN.substring(0, NN.index) + nN + eN.substring(NN.index + NN[0].length), tN.lastIndex = NN.index + nN.length, ON = tN.exec(eN)
    }
  }
  return eN
}
const FV = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  fV = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  rV = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function dV(NN) {
  const nN = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let eN = NN.replace(FV, ((NN, eN, tN, ON, VN, uN) => ("attribute" === eN ? nN.attributes.push({
    name: VN,
    type: uN
  }) : void 0 === eN ? nN.varyings.push({
    name: VN,
    type: uN,
    interpolation: BV(uN, tN, ON)
  }) : nN.uniforms.push({
    name: VN,
    type: LV(uN)
  }), "")));
  return eN = eN.replace(fV, ((NN, eN) => (nN.samplers.add(eN), ""))), eN = eN.replace(rV, ((NN, eN, tN) => (nN.textures.push({
    name: eN,
    type: tN
  }), ""))), nN.body = eN, nN
}

function LV(NN) {
  const nN = NN.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    eN = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(nN);
  if (!eN) throw new Error(`Lite: unsupported uniform type ${NN}`);
  return eN
}

function BV(NN, nN, eN) {
  return void 0 === nN && void 0 === eN ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(NN.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === nN ? "@interpolate(flat) " : `@interpolate(${null!==nN&&void 0!==nN?nN:"perspective"}, ${null!==eN&&void 0!==eN?eN:"center"}) `
}

function jV(NN) {
  return XV({
    defines: NN.defines,
    vertex: HV(tV, NN.vertexCode),
    fragment: HV(OV, NN.fragmentCode),
    members: [...UO, ...NN.defines.has("OPACITY") ? QO : [], ...NN.defines.has("EMISSIVE") ? lO : [], ...NN.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function TV(NN) {
  const nN = NN.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (nN === NN) throw new Error("Lite: fragment main has no return");
  return nN
}
const hV = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${zO}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${qO}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${AO}\n${NV}\n}\n`,
  RV = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${nV}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function XV(NN) {
  const nN = NN.defines,
    eN = dV(Ze(NN.vertex, nN)),
    tN = dV(Ze(NN.fragment, nN)),
    ON = new Map;
  for (const XN of [...eN.varyings, ...tN.varyings]) ON.has(XN.name) || ON.set(XN.name, XN);
  const VN = [...ON.values()].map(((NN, nN) => `\t@location(${nN}) ${NN.interpolation}${NN.name}: ${NN.type},`)),
    uN = [...NN.members];
  for (const XN of [...eN.uniforms, ...tN.uniforms]) uN.some((NN => NN.name === XN.name)) || uN.push(XN);
  const KN = ue(NN.structName, uN),
    HN = [],
    FN = [];
  let fN = 1;
  const rN = new Set;
  for (const XN of [...eN.textures, ...tN.textures]) {
    if (rN.has(XN.name)) continue;
    rN.add(XN.name);
    const NN = `${XN.name}Sampler`,
      nN = fN++,
      eN = fN++,
      tN = XN.type.startsWith("texture_2d_array") ? "2d-array" : XN.type.startsWith("texture_cube") ? "cube" : "2d";
    HN.push({
      name: XN.name,
      binding: nN,
      samplerBinding: eN,
      dimension: tN
    }), FN.push(`@group(2) @binding(${nN}) var ${XN.name}: ${XN.type};`), FN.push(`@group(2) @binding(${eN}) var ${NN}: sampler;`)
  }
  for (const XN of [...eN.samplers, ...tN.samplers])
    if (!rN.has(XN.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${XN} has no texture`);
  const dN = [ZO, WO, KN.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${NN.structName};`, ...FN].join("\n"),
    LN = eN.attributes,
    BN = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...eN.attributes.map(((NN, nN) => `\t@location(${nN}) ${NN.name}: ${NN.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    jN = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...VN, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    TN = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...tN.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...VN, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Tn, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${jn}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    hN = NN => {
      for (const nN of KN.stridedArrays) NN = NN.replace(new RegExp(`\\b${nN}\\s*\\[(.*?)\\]`, "g"), `${nN}[$1].el`);
      return NN
    };
  return {
    vertex: `${dN}\n${BN}\n${jN}\n${hN(eN.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${dN}\n${TN}\n${TV((RN=hN(tN.body),RN.includes("fragmentInputs.position")?RN.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):RN))}`,
    attributes: LN,
    material: KN,
    textures: HN
  };
  var RN
}
const YV = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  gV = NN => ({
    name: NN,
    type: "vec3"
  }),
  JV = NN => ({
    name: NN,
    type: "float"
  }),
  iV = [gV("viewFrom"), JV("exposureScale"), gV("zenithOffset"), JV("fogOn"), gV("up"), JV("ditherOn"), gV("sun"), JV("turbidity"), gV("tint"), JV("rayleigh"), gV("sunDir"), JV("mieStrength"), gV("inScatterR"), JV("mieFocus"), gV("inScatterM"), JV("sunE"), gV("extinctionBeta"), JV("sunsetMix"), JV("mieScale"), JV("mieBase"), JV("mieSlope"), JV("sunDiscE"), JV("exposure")],
  wV = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  ZV = ue("EarthSkyUniforms", [...iV, JV("stars")]),
  bV = ue("EarthSkyUniforms", [...iV, ...Ke]),
  GV = "starsCovered",
  sV = "EARTH_SKY_GATE_OPEN",
  cV = ue("EarthSkyUniforms", [...iV, JV(GV), ...Ke]),
  oV = "cone",
  yV = {
    name: oV,
    type: "vec4",
    arraySize: 2
  },
  CV = ue("EarthSkyUniforms", [...iV, JV(GV), ...Ke, yV]),
  MV = ue("EarthSkyUniforms", [...iV, ...Ke, JV("stars")]),
  DV = ue("EarthSkyUniforms", [...iV, JV(GV), ...Ke, JV("stars")]),
  pV = ue("EarthSkyUniforms", [...iV, JV(GV), ...Ke, JV("stars"), yV]),
  vV = ue("EarthSkyUniforms", [...iV, JV("stars"), yV]),
  [IV, SV, kV, UV] = ["input.position.x", "input.position.y", `sky.${oV}[0]`, `sky.${oV}[1]`],
  QV = `dot(${UV}.yzw, vec3f(${IV}, ${SV}, 1.0))`,
  lV = `${QV} * abs(${QV}) > ${IV} * (${kV}.x * ${IV} + ${kV}.y * ${SV} + ${kV}.w) + ${SV} * (${kV}.z * ${SV} + ${UV}.x) + 1.0`;

function xV(NN) {
  return `${ZO}\n${WO}\n${NN.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const aV = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${YV.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  PV = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  EV = Object.entries(xn).map((NN => {
    let [nN, eN] = NN;
    return `const TONE_${nN}: f32 = ${eN};`
  })).join(" "),
  mV = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  WV = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  zV = `@group(2) @binding(${WV.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${WV.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function qV(NN, nN) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${En};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${NN};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${nN};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function AV() {
  const [NN, nN] = Ne;
  return `${ZV.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${PV}\n${EV}\n${mV}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${qV("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${NN-1}.0, ${nN-1}.0))) * ${an}, 1.0);\n}\n`
}
const Nu = `@group(2) @binding(${wV.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${wV.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  nu = `override ${sV}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function eu(NN, nN) {
  let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Tn}\n${nN?Nu:""}${PV}\n${zV}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${EV}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${mV}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${qV("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${an};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${te("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${NN}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===nN?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":"shown"===nN?"\t// The stars, unfogged, by the share the cloud cover leaves clear, as the stars-only pass adds them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom) * clamp(bloxdSpStarsShown, 0.0, 1.0), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${jn}) { colour.a = ${eN}; }\n\treturn colour;\n}\n`
}

function tu(NN) {
  return `earthSky-sp${NN}`
}

function Ou(NN) {
  let {
    stars: nN = !0,
    cover: eN = !1,
    fold: tN = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === NN) {
    const NN = xV(ZV),
      eN = ee("sky", An("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      tN = [WV, wV];
    return {
      vertex: NN + aV,
      fragment: NN + eu(eN, nN ? "add" : "read"),
      attributes: [],
      material: ZV,
      textures: tN
    }
  }
  const ON = (0, vn.d)(NN, "sky"),
    VN = tN ? eN ? pV : ON.stars ? DV : MV : eN ? CV : ON.stars ? cV : bV,
    uN = xV(VN),
    KN = Re("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    HN = `\tlet skyColour = ${ON.hooks.light}(${KN}).colour;\n`,
    {
      scattering: FN,
      defaultLight: fN
    } = {
      scattering: qn(Te),
      defaultLight: Xe("sky", Te, !0)
    },
    rN = ON.stars ? nu : "",
    dN = `${sV} && sky.${GV} != 0.0`,
    LN = eN ? `(${dN}) || ${lV}` : dN,
    BN = ON.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${LN})` : "1.0";
  return {
    vertex: uN + aV,
    fragment: `${(0,pn.H)()}${FN}${fN}${rN}${ON.code}${uN}${eu(HN,tN?ON.stars?"shown":"add":null,BN)}`,
    attributes: [],
    material: VN,
    textures: tN ? [WV, wV] : [WV]
  }
}

function Vu() {
  let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const nN = NN ? vV : ZV,
    eN = xV(nN);
  return {
    vertex: eN + aV,
    fragment: eN + `${Nu}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${NN?`select(1.0, 0.0, ${lV})`:"1.0"});\n}\n`,
    attributes: [],
    material: nN,
    textures: [wV]
  }
}
const uu = {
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
class Ku {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(NN, nN, eN, tN, ON) {
    eN !== this.pipeline && (NN.setPipeline(eN), this.pipeline = eN), NN.setBindGroup(1, tN, [ON]);
    const VN = nN.material.bindGroup;
    VN !== this.materialGroup && (NN.setBindGroup(2, VN), this.materialGroup = VN);
    const uN = nN.program.packGroup;
    uN && uN !== this.packGroup && (NN.setBindGroup(pn.g, uN), this.packGroup = uN);
    const {
      vertexBuffers: KN,
      vertexOffsets: HN
    } = this;
    for (let FN = 0; FN < nN.vertexBuffers.length; FN++) KN[FN] === nN.vertexBuffers[FN] && HN[FN] === nN.vertexOffsets[FN] || (NN.setVertexBuffer(FN, nN.vertexBuffers[FN], nN.vertexOffsets[FN]), KN[FN] = nN.vertexBuffers[FN], HN[FN] = nN.vertexOffsets[FN]);
    nN.indexBuffer && nN.indexBuffer !== this.indexBuffer && (NN.setIndexBuffer(nN.indexBuffer, nN.indexFormat), this.indexBuffer = nN.indexBuffer)
  }
}
class Hu {
  constructor(NN, nN, eN, tN) {
    this.modelMeshes = NN, this.leN = nN, this.maker = eN, this.warnOnce = tN, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (NN, nN) => {
      (nN < -1 || nN > 1) && this.warnOnce(`group:${nN}`, `rendering group ${nN} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(NN) {
    this.collectGroup(NN, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(NN, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(NN, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.leN.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(Fu), this.transparentDraws.sort(fu)
  }
  collectGroup(NN, nN, eN, tN, ON) {
    const VN = this.modelMeshes.group(nN),
      uN = this.leN.group(nN),
      KN = 0 === nN ? null === uN || void 0 === uN ? void 0 : uN.opaque : void 0;
    this.collectList(NN, null === VN || void 0 === VN ? void 0 : VN.opaque, KN || null === uN || void 0 === uN ? void 0 : uN.opaque, nN, !1, eN, ON), KN && (this.leN.drawn += this.maker.bundleDraws(NN, KN, nN)), this.collectList(NN, null === VN || void 0 === VN ? void 0 : VN.alphaTest, void 0, nN, !1, eN, ON), this.collectList(NN, null === VN || void 0 === VN ? void 0 : VN.transparent, null === uN || void 0 === uN ? void 0 : uN.transparent, nN, !0, tN, ON)
  }
  collectList(NN, nN, eN, tN, ON, VN, uN) {
    var KN;
    const HN = VN.length;
    nN && this.maker.pushDraws(NN, nN.units, nN.units.length, tN, ON, VN, nN.rows), eN && (this.leN.drawn += this.maker.pushDraws(NN, eN, eN.length, tN, ON, VN));
    const FN = ON ? null === (KN = this.modelMeshes.group(tN)) || void 0 === KN ? void 0 : KN.text : void 0;
    FN && this.maker.pushDraws(NN, FN.units, FN.units.length, tN, !0, VN, FN.rows), uN && ru(VN, HN)
  }
}

function Fu(NN, nN) {
  return NN.program.id - nN.program.id || NN.material.owner.uniqueId - nN.material.owner.uniqueId
}

function fu(NN, nN) {
  return NN.material.owner.uniqueId - nN.material.owner.uniqueId
}

function ru(NN, nN) {
  for (let eN = nN + 1; eN < NN.length; eN++) {
    const tN = NN[eN];
    let ON = eN - 1;
    for (; ON >= nN && fu(NN[ON], tN) > 0; ON--) NN[ON + 1] = NN[ON];
    NN[ON + 1] = tN
  }
}
const du = {};

function Lu(NN) {
  return NN.hasThinInstances ? "thin" : NN.dfN || NN._userInstancedBuffersStorage ? "instanced" : "none"
}

function Bu(NN, nN, eN) {
  return NN ? (eN._needUVs = !0, NN.optimizeUVAllocation && (0, GN.C)(NN.matrix) ? (eN[`${nN}DIRECTUV`] = NN.uvSet + 1, eN[`MAINUV${NN.uvSet+1}`] = !0) : eN[`${nN}DIRECTUV`] = 0, !0) : (eN[`${nN}DIRECTUV`] = 0, !1)
}

function ju(NN) {
  const nN = new Map;
  for (const eN in NN) {
    if (95 === eN.charCodeAt(0)) continue;
    const tN = NN[eN],
      ON = typeof tN;
    "number" === ON || "string" === ON ? nN.set(eN, String(tN)) : tN && "function" !== ON && nN.set(eN, !0)
  }
  return nN
}

function Tu(NN) {
  let nN = "";
  for (const [eN, tN] of NN) nN += !0 === tN ? `${eN};` : `${eN}=${tN};`;
  return nN
}

function hu(NN) {
  const nN = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: eN
    }
    of NN.features)
    for (const NN in eN) nN[NN] = eN[NN];
  return nN
}

function Ru(NN) {
  const nN = NN.parts.geometry;
  return null !== nN && void 0 !== nN && nN.live ? nN : null
}

function Xu(NN) {
  var nN;
  return null !== (nN = Ru(NN)) && void 0 !== nN ? nN : du
}
class Yu {
  constructor(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = NN, this.warnOnce = nN, this.programWithModel = eN, this.packFailed = tN, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(NN, nN, eN, tN, ON) {
    const VN = nN.owner;
    let uN = this.drawStates.get(nN);
    if (!uN) {
      const NN = nN.parts.materials[nN.range];
      if (!NN) return this.warnOnce("model", `${eN.name} on ${VN.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      uN = {
        defines: hu(NN),
        model: NN,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: ON,
        groupId: tN,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(nN, uN)
    }
    if (this.programCurrent(uN, nN, ON, tN)) return uN.program;
    const {
      model: KN
    } = uN, HN = Xu(nN), FN = this.instanceLayout(VN, ON), fN = this.definesBits(VN);
    if (!this.prepareModelDefines(NN, VN, KN, uN.defines, tN, ON)) return null;
    uN.instancing = ON, uN.groupId = tN, uN.modelVersion = KN.version, uN.geometry = HN, uN.instanceLayout = FN, uN.definesBits = fN;
    const rN = Tu(ju(uN.defines));
    return rN === uN.definesKey && uN.packVariant === this.modelPackVariant && uN.program && !this.packFailed(uN.program) || (uN.definesKey = rN, uN.packVariant = this.modelPackVariant, uN.program = this.programWithModel(KN, uN.defines, rN)), uN.program
  }
  programCurrent(NN, nN, eN, tN) {
    return null !== NN.program && !this.packFailed(NN.program) && NN.instancing === eN && NN.groupId === tN && this.definesHold(NN, nN, eN)
  }
  definesHold(NN, nN, eN) {
    return NN.modelVersion === NN.model.version && NN.geometry === Xu(nN) && NN.instanceLayout === this.instanceLayout(nN.owner, eN) && NN.definesBits === this.definesBits(nN.owner) && NN.packVariant === this.modelPackVariant
  }
  modelPackKind(NN) {
    var nN;
    return 0 === this.modelPackVariant ? null : null !== (nN = (0, ZN.u)(NN, wN.l.name)) && void 0 !== nN && nN.active ? "placed" : NN.item ? "item" : NN.lifeform ? "lifeform" : NN.box ? "box" : null
  }
  instanceLayout(NN, nN) {
    var eN, tN, ON;
    return "thin" === nN ? null !== (ON = this.resources.ZeN.get(NN)) && void 0 !== ON ? ON : null : "instanced" === nN && null !== (eN = null === (tN = NN._userInstancedBuffersStorage) || void 0 === tN ? void 0 : tN.interleavedKinds) && void 0 !== eN ? eN : null
  }
  definesBits(NN) {
    const nN = this.view;
    return (NN.visibility < 1 ? 1 : 0) | (NN.hasVertexAlpha ? 2 : 0) | (NN.applyFog ? 4 : 0) | (NN.useVertexColors ? 8 : 0) | (NN.nonUniformScaling ? 16 : 0) | (nN.fogEnabled && 0 !== nN.fogMode ? 32 : 0) | (nN.lightsEnabled ? 64 : 0) | nN.lightCount << 7
  }
  prepareLightDefines(NN, nN, eN) {
    let tN = 0;
    if (this.view.lightsEnabled && !nN) {
      const nN = Math.min(eN, 4);
      for (; tN < this.view.lightCount && (NN[`LIGHT${tN}`] = !0, NN[`LITE_LIGHT${tN}_SLOT`] = tN, tN++, NN._needNormals = !0, tN !== nN););
    }
    for (let ON = tN; ON < 4; ON++) NN[`LIGHT${ON}`] = !1, NN[`LITE_LIGHT${ON}_SLOT`] = void 0
  }
  prepareModelDefines(NN, nN, eN, tN, ON, VN) {
    const {
      features: uN
    } = eN;
    tN._needNormals = !1, tN._needUVs = !1;
    const KN = this.view;
    this.prepareLightDefines(tN, eN.disableLighting, eN.maxSimultaneousLights), tN.MAINUV1 = !1, tN.MAINUV2 = !1;
    const HN = eN.diffuseTexture;
    HN ? (tN._needUVs = !0, tN.DIFFUSE = !0, HN.optimizeUVAllocation && (0, GN.C)(HN.matrix) ? (tN.DIFFUSEDIRECTUV = HN.uvSet + 1, tN[`MAINUV${HN.uvSet+1}`] = !0) : tN.DIFFUSEDIRECTUV = 0, HN.uvSet > 1 && this.warnOnce(`uvset:${eN.name}`, `${eN.name} samples UV set ${HN.uvSet+1}, which is not supported`)) : (tN.DIFFUSE = !1, tN.DIFFUSEDIRECTUV = 0);
    const FN = eN.opacityTexture,
      fN = eN.emissiveTexture;
    tN.OPACITY = Bu(FN, "OPACITY", tN), tN.OPACITYRGB = null !== FN && FN.getAlphaFromRGB, tN.EMISSIVE = Bu(fN, "EMISSIVE", tN), (FN && FN.uvSet > 1 || fN && fN.uvSet > 1) && this.warnOnce(`uvset:${eN.name}`, `${eN.name} samples a UV set past 2, which is not supported`);
    const rN = eN.reflectionTexture,
      dN = null !== rN;
    if (dN) {
      if (!this.resources.boundTexture(rN)) return !1;
      tN._needNormals = !0
    }
    tN.REFLECTION = dN, tN.REFLECTIONMAP_3D = dN, tN.REFLECTIONMAP_SKYBOX = dN, tN.REFLECTIONMAP_OPPOSITEZ = dN && (NN.useRightHandedSystem ? !rN.invertZ : rN.invertZ), tN.ROUGHNESS = dN && eN.roughness > 0, tN.REFLECTIONOVERALPHA = dN && eN.useReflectionOverAlpha, tN.LITE_REFLECTION_LUMINANCE = dN && "cube" === rN.source.kind && rN.source.luminance, (nN.skeleton || nN.morphTargetManager) && this.warnOnce(`skin:${nN.name}`, `${nN.name} has bones or morph targets, which are not supported`), tN.FOG = eN.fogEnabled && nN.applyFog && KN.fogEnabled && 0 !== KN.fogMode, tN.NONUNIFORMSCALING = nN.nonUniformScaling;
    const {
      visibility: LN,
      hasVertexAlpha: BN
    } = nN;
    tN.ALPHATEST = (0, ZN.cb)(eN, LN, BN), tN.ALPHAFROMDIFFUSE = (0, ZN.vb)(eN), tN.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== eN.transparencyMode, tN.ALPHABLEND = null === eN.transparencyMode || (0, ZN._)(eN, LN, BN), tN.PREMULTIPLYALPHA = 7 === eN.alphaMode || 8 === eN.alphaMode, tN.EMISSIVEASILLUMINATION = eN.useEmissiveAsIllumination, tN.LINKEMISSIVEWITHDIFFUSE = eN.linkEmissiveWithDiffuse, tN.TWOSIDEDLIGHTING = !eN.backFaceCulling && eN.twoSidedLighting, tN.INSTANCES = "none" !== VN, tN.THIN_INSTANCES = "thin" === VN, tN.LITE_FRONT_LAYER = ON >= 1;
    for (const {
        feature: iN,
        state: wN,
        active: ZN
      }
      of uN) {
      var jN, TN;
      if (ZN) null === (jN = (TN = (0, Dn.f)(iN)).prepareDefinesBeforeAttributes) || void 0 === jN || jN.call(TN, wN, tN, NN, nN)
    }
    this.modelPackKind(eN) && (tN._needNormals = !0), tN.NORMAL = tN._needNormals && nN.isVerticesDataPresent("normal"), tN.UV1 = tN._needUVs && nN.isVerticesDataPresent("uv"), tN.UV2 = tN._needUVs && nN.isVerticesDataPresent("uv2");
    const hN = nN.useVertexColors && nN.isVerticesDataPresent("color");
    tN.VERTEXCOLOR = hN, tN.VERTEXALPHA = nN.hasVertexAlpha && hN, tN.INSTANCESCOLOR = "none" !== VN && nN.isVerticesDataPresent("instanceColor");
    for (const {
        feature: iN,
        state: wN,
        active: ZN
      }
      of uN) {
      var RN, XN;
      if (ZN) null === (RN = (XN = (0, Dn.f)(iN)).prepareDefines) || void 0 === RN || RN.call(XN, wN, tN, NN, nN, eN)
    }
    const YN = NN.zB();
    for (const {
        feature: iN,
        state: wN,
        active: ZN
      }
      of uN) {
      var gN, JN;
      if (ZN && !1 === (null === (gN = (JN = (0, Dn.f)(iN)).isReadyForSubMesh) || void 0 === gN ? void 0 : gN.call(JN, wN, tN, NN, YN))) return !1
    }
    return !0
  }
}

function gu(NN, nN, eN) {
  return NN.codeVersion !== nN.version && function(NN, nN) {
    const eN = [],
      tN = [];
    for (const {
        feature: dN,
        state: LN,
        active: BN
      }
      of nN.features) {
      var ON, VN, uN, KN;
      if (BN) Ju(null === (ON = (VN = (0, Dn.f)(dN)).getCustomCode) || void 0 === ON ? void 0 : ON.call(VN, LN, "vertex", JN.e.WGSL), eN), Ju(null === (uN = (KN = (0, Dn.f)(dN)).getCustomCode) || void 0 === uN ? void 0 : uN.call(KN, LN, "fragment", JN.e.WGSL), tN)
    }
    const HN = [];
    for (const {
        feature: dN,
        state: LN
      }
      of nN.features) {
      var FN, fN;
      const NN = null === (FN = (fN = (0, Dn.f)(dN)).getUniforms) || void 0 === FN ? void 0 : FN.call(fN, LN, JN.e.WGSL);
      for (const nN of null !== (rN = null === NN || void 0 === NN ? void 0 : NN.ubo) && void 0 !== rN ? rN : []) {
        var rN;
        nN.size && nN.type && HN.push({
          name: nN.name,
          type: nN.type,
          arraySize: nN.arraySize
        })
      }
    }
    NN.vertexCode = eN, NN.fragmentCode = tN, NN.pluginUniforms = HN, NN.codeKey = JSON.stringify([eN, tN, HN]), NN.codeVersion = nN.version
  }(NN, nN), `${eN}#${NN.codeKey}`
}

function Ju(NN, nN) {
  if (NN)
    for (const eN in NN) NN[eN] && nN.push([eN, NN[eN]])
}
const iu = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class wu {
  constructor(NN) {
    this.warnOnce = NN, this.states = new Map
  }
  renderState(NN, nN, eN, tN) {
    var ON;
    let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      uN = null !== (ON = NN.sideOrientation) && void 0 !== ON ? ON : nN.sideOrientation;
    nN._getWorldMatrixDeterminant() < 0 && (uN = 0 === uN ? 1 : 0);
    const KN = "triangle-list" === VN,
      HN = eN ? NN.alphaMode : 0,
      FN = (!eN || (0 === HN || NN.forceDepthWrite)) && !NN.disableDepthWrite,
      fN = KN && NN.backFaceCulling ? NN.cullBackFaces ? "back" : "front" : "none",
      rN = KN && 0 !== uN ? "ccw" : "cw",
      dN = NN.depthFunction,
      LN = KN ? NN.zOffset : 0,
      BN = KN ? NN.zOffsetUnits : 0,
      jN = !NN.disableColorWrite;
    return tN && tN.alphaMode === HN && tN.depthWrite === FN && tN.depthFunction === dN && tN.cullMode === fN && tN.frontFace === rN && tN.zOffset === LN && tN.zOffsetUnits === BN && tN.colourWrite === jN && tN.topology === VN ? tN : this.stateFor(HN, FN, dN, fN, rN, LN, BN, jN, VN)
  }
  stateFor(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
    const FN = `${NN}|${nN}|${eN}|${tN}|${ON}|${VN}|${uN}|${KN}|${HN}`;
    let fN = this.states.get(FN);
    if (!fN) {
      var rN;
      const dN = NN ? Vn(NN) : null;
      NN && !dN && this.warnOnce(`alpha:${NN}`, `alpha mode ${NN} is not supported`), fN = {
        key: FN,
        alphaMode: NN,
        depthFunction: eN,
        zOffset: VN,
        zOffsetUnits: uN,
        topology: HN,
        blend: dN,
        depthWrite: nN,
        depthCompare: eN && null !== (rN = iu.get(eN)) && void 0 !== rN ? rN : null,
        cullMode: tN,
        frontFace: ON,
        depthBias: -uN,
        depthBiasSlopeScale: -VN,
        colourWrite: KN
      }, this.states.set(FN, fN)
    }
    return fN
  }
}
var Zu = eN(41546);

function bu(NN) {
  if (!NN.frozen) return -1;
  let nN = NN.version;
  for (const {
      feature: eN,
      state: tN,
      active: ON
    }
    of NN.features) {
    if (!ON || !eN.bind) continue;
    const NN = (0, Dn.f)(eN).uniformsVersion;
    if (!NN) return -1;
    nN += NN(tN)
  }
  return nN
}
class Gu {
  constructor(NN, nN, eN) {
    this.slots = NN, this.data = nN, this.textures = eN, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(NN, nN) {
    this.write4(NN, nN, 0, 0, 0, 1)
  }
  updateFloat2(NN, nN, eN) {
    this.write4(NN, nN, eN, 0, 0, 2)
  }
  updateFloat3(NN, nN, eN, tN) {
    this.write4(NN, nN, eN, tN, 0, 3)
  }
  updateFloat4(NN, nN, eN, tN, ON) {
    this.write4(NN, nN, eN, tN, ON, 4)
  }
  updateVector3(NN, nN) {
    this.write4(NN, nN.x, nN.y, nN.z, 0, 3)
  }
  updateVector4(NN, nN) {
    this.write4(NN, nN.x, nN.y, nN.z, nN.w, 4)
  }
  updateColor3(NN, nN) {
    this.write4(NN, nN.r, nN.g, nN.b, 0, 3)
  }
  updateColor4(NN, nN, eN) {
    this.write4(NN, nN.r, nN.g, nN.b, eN, 4)
  }
  updateFloatsFrom(NN, nN, eN, tN) {
    const ON = this.slots.get(NN);
    if (!ON) return;
    const VN = this.data,
      uN = ON.offset;
    for (let KN = 0; KN < tN; KN++) VN[uN + KN] = nN[eN + KN]
  }
  updateFloat3TimesFloats(NN, nN, eN, tN) {
    const ON = this.slots.get(NN);
    if (!ON) return;
    const VN = this.data,
      uN = ON.offset;
    VN[uN] = nN[eN] * tN[0], VN[uN + 1] = nN[eN + 1] * tN[1], VN[uN + 2] = nN[eN + 2] * tN[2]
  }
  OtN(NN, nN) {
    const eN = this.slots.get(NN);
    eN && this.data.set(nN.m, eN.offset)
  }
  updateMatrixFloats(NN, nN) {
    const eN = this.slots.get(NN);
    eN && this.data.set(nN, eN.offset)
  }
  updateFloatArray(NN, nN) {
    const eN = this.slots.get(NN);
    if (!eN) return;
    if (!eN.arraySize || eN.stride === eN.floats) return void this.data.set(nN, eN.offset);
    const tN = Math.min(nN.length, eN.floats * eN.arraySize);
    for (let ON = 0; ON < tN; ON++) this.data[eN.offset + Math.floor(ON / eN.floats) * eN.stride + ON % eN.floats] = nN[ON]
  }
  updateArray(NN, nN) {
    this.updateFloatArray(NN, nN)
  }
  setTexture(NN, nN) {
    this.textures.set(NN, nN), this.expected.delete(NN)
  }
  expectTexture(NN) {
    this.textures.set(NN, null), this.expected.add(NN)
  }
  write4(NN, nN, eN, tN, ON, VN) {
    const uN = this.slots.get(NN);
    if (!uN) return;
    const KN = this.data,
      HN = uN.offset;
    KN[HN] = nN, VN > 1 && (KN[HN + 1] = eN), VN > 2 && (KN[HN + 2] = tN), VN > 3 && (KN[HN + 3] = ON)
  }
}

function su(NN, nN) {
  const eN = EO,
    tN = Zu.g,
    ON = NN.lights,
    VN = Math.min(NN.lightCount, 8);
  for (let uN = 0; uN < VN; uN++) {
    const NN = eN.lights + uN * eN.lightStride,
      VN = uN * Zu.b;
    nN[NN] = ON[VN + tN.vector], nN[NN + 1] = ON[VN + tN.vector + 1], nN[NN + 2] = ON[VN + tN.vector + 2], nN[NN + 3] = ON[VN + tN.kind] === Zu.d.directional ? 1 : 0, nN[NN + 4] = ON[VN + tN.diffuse], nN[NN + 5] = ON[VN + tN.diffuse + 1], nN[NN + 6] = ON[VN + tN.diffuse + 2], nN[NN + 7] = ON[VN + tN.range], nN[NN + 8] = ON[VN + tN.specular], nN[NN + 9] = ON[VN + tN.specular + 1], nN[NN + 10] = ON[VN + tN.specular + 2], nN[NN + 11] = ON[VN + tN.range]
  }
  nN[eN.fogInfos] = NN.fogMode, nN[eN.fogInfos + 1] = NN.fogStart, nN[eN.fogInfos + 2] = NN.fogEnd, nN[eN.fogInfos + 3] = NN.fogDensity, nN[eN.fogColour] = NN.fogColour[0], nN[eN.fogColour + 1] = NN.fogColour[1], nN[eN.fogColour + 2] = NN.fogColour[2], nN[eN.outputHeight] = NN.renderHeight, nN[eN.animTick] = NN.animTick, nN[eN.timeMs] = NN.timeMs
}
class cu {
  constructor(NN) {
    this.instancesOf = NN
  }
  refreshModelUniforms(NN, nN, eN, tN) {
    const ON = bu(eN);
    if (ON >= 0 && ON === nN.heldVersion && nN.textures.get("diffuseSampler") === eN.diffuseTexture && nN.textures.get("reflectionCubeSampler") === eN.reflectionTexture && nN.textures.get("opacitySampler") === eN.opacityTexture && nN.textures.get("emissiveSampler") === eN.emissiveTexture) return !0;
    if (ON < 0)
      for (const VN of this.instancesOf(eN)) VN.heldVersion = -1;
    return this.writeModelUniforms(NN, nN, eN, tN), nN.heldVersion = ON, !1
  }
  writeModelUniforms(NN, nN, eN, tN) {
    const {
      ubo: ON
    } = nN, VN = eN.diffuseTexture, uN = eN.diffuseColor;
    ON.updateFloat4("vDiffuseColor", uN[0], uN[1], uN[2], eN.alpha), VN && (ON.updateFloat2("vDiffuseInfos", VN.uvSet, VN.level), ON.updateMatrixFloats("diffuseMatrix", VN.matrix)), ON.updateFloat("alphaCutOff", eN.alphaCutOff), ON.updateFloatsFrom("vEmissiveColor", eN.emissiveColor, 0, 3), ON.updateFloat3TimesFloats("vAmbientColor", tN.ambientColour, 0, eN.ambientColor);
    const KN = eN.specularColor;
    ON.updateFloat4("vSpecularColor", KN[0], KN[1], KN[2], eN.specularPower), ON.setTexture("diffuseSampler", VN);
    const HN = eN.opacityTexture;
    HN && (ON.updateFloat2("vOpacityInfos", HN.uvSet, HN.level), ON.updateMatrixFloats("opacityMatrix", HN.matrix)), ON.setTexture("opacitySampler", HN);
    const FN = eN.emissiveTexture;
    FN && (ON.updateFloat2("vEmissiveInfos", FN.uvSet, FN.level), ON.updateMatrixFloats("emissiveMatrix", FN.matrix)), ON.setTexture("emissiveSampler", FN);
    const fN = eN.reflectionTexture;
    fN && ON.updateMatrixFloats("reflectionMatrix", fN.matrix), ON.updateFloat2("vReflectionInfos", fN ? fN.level * NN.iblIntensity : 0, eN.roughness), ON.setTexture("reflectionCubeSampler", fN);
    const rN = NN.zB();
    for (const {
        feature: BN,
        state: jN,
        active: TN
      }
      of eN.features) {
      var dN, LN;
      if (TN) null === (dN = (LN = (0, Dn.f)(BN)).bind) || void 0 === dN || dN.call(LN, jN, ON, NN, rN)
    }
  }
}

function ou(NN) {
  const nN = NN.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(nN) ? "u32" : /i32|^vec\di$/.test(nN) ? "i32" : "f32"
}

function yu(NN, nN) {
  const eN = NN.getSize(),
    tN = ou(nN),
    ON = NN => 4 === eN ? `${NN}x4` : 2 === eN ? `${NN}x2` : null;
  if ("f32" === tN) {
    if (5126 === NN.type) return 1 === eN ? "float32" : eN >= 2 && eN <= 4 ? `float32x${eN}` : null;
    if (!NN.normalized) return null;
    switch (NN.type) {
      case 5121:
        return ON("unorm8");
      case 5120:
        return ON("snorm8");
      case 5123:
        return ON("unorm16");
      case 5122:
        return ON("snorm16")
    }
    return null
  }
  const VN = "u32" === tN ? "uint" : "sint";
  switch (NN.type) {
    case 5125:
    case 5124:
      return 1 === eN ? `${VN}32` : eN <= 4 ? `${VN}32x${eN}` : null;
    case 5121:
    case 5120:
      return ON(`${VN}8`);
    case 5123:
    case 5122:
      return ON(`${VN}16`)
  }
  return null
}

function Cu(NN) {
  var nN;
  const eN = /(8|16|32)(?:x(\d))?$/.exec(NN);
  return eN ? Number(eN[1]) / 8 * Number(null !== (nN = eN[2]) && void 0 !== nN ? nN : 1) : 4
}
class Mu {
  constructor(NN, nN, eN) {
    this.resources = NN, this.limits = nN, this.warnOnce = eN, this.layouts = new Map
  }
  resolveInputs(NN, nN, eN, tN) {
    const ON = [],
      VN = eN.program.attributes,
      uN = [];
    for (let fN = 0; fN < VN.length; fN++) {
      const eN = VN[fN],
        KN = eN.optional ? null : this.resources.vertexInput(NN, eN.name, tN);
      if (!KN) {
        const NN = ou(eN.type),
          nN = "u32" === NN ? "uint32x4" : "i32" === NN ? "sint32x4" : "float32x4";
        uN.push(null);
        const tN = ON.find((NN => null === NN.data));
        tN ? tN.attributes.push({
          shaderLocation: fN,
          offset: 0,
          format: nN
        }) : ON.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: fN,
            offset: 0,
            format: nN
          }]
        });
        continue
      }
      const HN = KN.getBuffer();
      uN.push(KN);
      const FN = yu(KN, eN.type);
      if (!FN) return this.warnOnce(`format:${nN}:${eN.name}`, `${nN}'s ${eN.name} (type ${KN.type}, size ${KN.getSize()}) has no WebGPU vertex format`), null;
      const rN = KN.getIsInstanced() ? "instance" : "vertex",
        dN = KN.byteStride,
        LN = Cu(FN),
        BN = ON.find((NN => NN.data === HN && NN.stride === dN && NN.step === rN && KN.byteOffset >= NN.base && KN.byteOffset - NN.base + LN <= dN));
      BN ? BN.attributes.push({
        shaderLocation: fN,
        offset: KN.byteOffset - BN.base,
        format: FN
      }) : ON.push({
        data: HN,
        base: KN.byteOffset,
        stride: dN,
        step: rN,
        attributes: [{
          shaderLocation: fN,
          offset: 0,
          format: FN
        }]
      })
    }
    if (ON.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${nN}`, `${nN} needs ${ON.length} vertex buffers`), null;
    let KN = "";
    for (const fN of ON) {
      KN += `${fN.stride}${"instance"===fN.step?"i":"v"}`;
      for (const NN of fN.attributes) KN += `,${NN.shaderLocation}:${NN.offset}:${NN.format}`;
      KN += ";"
    }
    let HN = this.layouts.get(KN);
    HN || (HN = {
      key: KN,
      buffers: ON.map((NN => ({
        arrayStride: NN.stride,
        stepMode: NN.step,
        attributes: NN.attributes
      }))),
      instanceEnds: ON.map((NN => {
        let nN = -1;
        if ("instance" === NN.step)
          for (const eN of NN.attributes) nN = Math.max(nN, eN.offset + Cu(eN.format));
        return nN
      }))
    }, this.layouts.set(KN, HN));
    const FN = ON.map((NN => NN.base));
    return {
      program: eN,
      sources: uN,
      layout: HN,
      slotData: ON.map((NN => NN.data)),
      PU: FN,
      buffers: [],
      offsets: FN,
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

function Du(NN, nN, eN, tN) {
  const ON = nN.program.program.attributes;
  for (let VN = 0; VN < ON.length; VN++) {
    if ((ON[VN].optional ? null : eN.vertexInput(NN, ON[VN].name, tN)) !== nN.sources[VN]) return !1
  }
  return !0
}
var pu = eN(41252);
const vu = new pu.AB,
  Iu = new pu.AB,
  Su = new pu.Quaternion,
  ku = new Float64Array(3),
  Uu = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  Qu = new WeakMap,
  lu = new Float64Array(16);

function xu(NN, nN, eN) {
  var tN;
  const ON = eN.worldMatrix;
  NN.updateFloat3("viewFrom", ON[12], ON[13], ON[14]), NN.updateFloatsFrom("zenithOffset", nN.cameraOffset, 0, 3), NN.updateFloatsFrom("up", nN.up, 0, 3), nN.luminance > 0 && Qu.set(nN, nN.luminance);
  const VN = null !== (tN = Qu.get(nN)) && void 0 !== tN ? tN : 0;
  var uN;
  NN.updateFloat("exposure", VN), NN.updateFloat("exposureScale", VN > 0 ? (uN = VN, Math.log2(2 / Math.pow(uN, 4))) : 0), NN.updateFloat("turbidity", nN.turbidity), NN.updateFloat("rayleigh", nN.rayleigh), NN.updateFloat("mieStrength", nN.mieCoefficient), NN.updateFloat("mieFocus", nN.mieDirectionalG), NN.updateFloatsFrom("tint", nN.tint, 0, 3), NN.updateFloat("fogOn", nN.fog && eN.fogEnabled && 0 !== eN.fogMode ? 1 : 0), NN.updateFloat("ditherOn", nN.dithering ? 1 : 0);
  const KN = nN.sunPosition;
  if (vu.set(KN[0], KN[1], KN[2]), !nN.useSunPosition) {
    const NN = Math.PI * (nN.inclination - .5),
      eN = 2 * Math.PI * (nN.azimuth - .5);
    vu.set(nN.fL * Math.cos(eN) * Math.cos(NN), nN.fL * Math.sin(-NN), nN.fL * Math.sin(eN) * Math.cos(NN)), pu.Quaternion.FromUnitVectorsToRef(pu.AB.UpReadOnly, Iu.set(nN.up[0], nN.up[1], nN.up[2]), Su), vu.rotateByQuaternionToRef(Su, vu)
  }
  NN.updateVector3("sun", vu), ku[0] = vu.x, ku[1] = vu.y, ku[2] = vu.z;
  const HN = Qn(nN, ku, Uu);
  NN.updateFloatsFrom("sunDir", HN.sunDir, 0, 3), NN.updateFloat("sunE", HN.sunE), NN.updateFloatsFrom("inScatterR", HN.inScatterR, 0, 3), NN.updateFloatsFrom("inScatterM", HN.inScatterM, 0, 3), NN.updateFloatsFrom("extinctionBeta", HN.extinctionBeta, 0, 3), NN.updateFloat("sunsetMix", HN.sunsetMix), NN.updateFloat("sunDiscE", HN.sunDiscE), NN.updateFloat("mieScale", HN.mieScale), NN.updateFloat("mieBase", HN.mieBase), NN.updateFloat("mieSlope", HN.mieSlope)
}

function au(NN, nN) {
  const eN = nN.fogEnabled && 0 !== nN.fogMode ? 1 : 0,
    tN = nN.fogColour;
  NN.updateFloat3("fogColour", tN[0] * eN, tN[1] * eN, tN[2] * eN), NN.updateFloatsFrom("skyLightColour", nN.skyLightColour, 0, 3), NN.updateFloatsFrom("ambientLightColour", nN.ambientLightColour, 0, 3);
  const ON = nN.bVN;
  NN.updateFloat("sunOpacity", ON[0]), NN.updateFloat("moonOpacity", ON[1]), NN.updateFloat("starOpacity", ON[2])
}

function Pu(NN, nN) {
  const eN = lu;
  eN[0] = nN.far, eN[5] = nN.far, eN[10] = nN.far, eN[15] = 1;
  const tN = NN.infiniteDistance;
  for (let ON = 0; ON < 3; ON++) eN[12 + ON] = NN.position[ON] + (tN ? nN.worldMatrix[12 + ON] : 0);
  return lu
}
var Eu;
const mu = "earth-sky-lut",
  Wu = new WeakMap;

function zu(NN) {
  let nN = Wu.get(NN);
  if (!nN) {
    const eN = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    nN = {
      view: NN.createTexture({
        label: mu,
        size: [...Ne],
        format: "rgba16float",
        usage: eN
      }).createView(),
      sampler: NN.createSampler({
        label: mu,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, Wu.set(NN, nN)
  }
  return nN
}

function qu() {
  const {
    lookup: NN,
    lookupSampler: nN
  } = pn.v, eN = GPUShaderStage.FRAGMENT;
  return [{
    binding: NN,
    visibility: eN,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: nN,
    visibility: eN,
    sampler: {
      type: "filtering"
    }
  }]
}

function Au(NN) {
  const {
    view: nN,
    sampler: eN
  } = zu(NN), {
    lookup: tN,
    lookupSampler: ON
  } = pn.v;
  return [{
    binding: tN,
    resource: nN
  }, {
    binding: ON,
    resource: eN
  }]
}
const NK = [...new Set((null !== (Eu = AV().match(/\bsky\.\w+/g)) && void 0 !== Eu ? Eu : []).map((NN => NN.slice(4))))].map((NN => ZV.slots.get(NN)));
class nK {
  constructor(NN, nN) {
    this.device = NN, this.handle = {}, this.drawn = new Float32Array(ZV.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const eN = zu(NN);
    this.target = eN.view, nN.bindEngineTexture(this.handle, eN), this.layout = NN.createBindGroupLayout({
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
  update(NN, nN) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: eN
    } = this;
    if (NK.every((nN => {
        let {
          offset: tN,
          floats: ON
        } = nN;
        for (let VN = tN; VN < tN + ON; VN++)
          if (NN[VN] !== eN[VN]) return !1;
        return !0
      }))) return;
    let tN = this.groups.get(nN);
    tN || (tN = this.device.createBindGroup({
      label: mu,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: nN
        }
      }]
    }), this.groups.set(nN, tN)), this.pending = {
      data: NN,
      group: tN
    }
  }
  encode(NN) {
    const {
      pending: nN,
      pipeline: eN
    } = this;
    if (!nN || !eN) return;
    this.pending = null, this.drawn.set(nN.data.subarray(0, this.drawn.length));
    const tN = NN.beginRenderPass({
      label: mu,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    tN.setPipeline(eN), tN.setBindGroup(0, nN.group), tN.draw(3), tN.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const NN = this.device.createShaderModule({
      label: mu,
      code: AV()
    });
    this.device.createRenderPipelineAsync({
      label: mu,
      layout: this.device.createPipelineLayout({
        label: mu,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: NN,
        entryPoint: "vs"
      },
      fragment: {
        module: NN,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((NN => {
      this.pipeline = NN
    }), (NN => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", NN), fn(this.device, "mesh", mu, NN)
    }))
  }
}
var eK = eN(41705),
  tK = eN(41577);
const OK = new Float64Array(9),
  VK = new Float64Array(3),
  uK = new Float64Array(4);

function KK(NN, nN) {
  return OK[3 * NN] * OK[3 * nN] + OK[3 * NN + 1] * OK[3 * nN + 1] + OK[3 * NN + 2] * OK[3 * nN + 2]
}

function HK(NN, nN, eN) {
  return VK[NN] * VK[nN] - KK(NN, nN) / eN
}

function FK(NN, nN, eN, tN, ON) {
  const VN = Math.sqrt(nN * nN - NN * eN),
    uN = Math.floor((nN - VN) / eN) - 2,
    KN = Math.ceil((nN + VN) / eN) + 2,
    HN = eN > 0 && uN <= KN;
  uK[ON] = HN ? Math.min(Math.max(uN, 0), tN) : 0, uK[ON + 1] = HN ? Math.min(Math.max(KN, 0), tN) : tN
}

function fK(NN, nN, eN, tN, ON, VN) {
  NN[4 * nN] = eN, NN[4 * nN + 1] = tN, NN[4 * nN + 2] = ON, NN[4 * nN + 3] = VN
}

function rK(NN, nN, eN, tN, ON) {
  const VN = nN;
  if (VN[1] || VN[3] || VN[4] || VN[7] || VN[12] || VN[13] || VN[15] || !(VN[0] && VN[5] && VN[11] && tN > 0 && ON > 0)) return !1;
  const uN = 1 / VN[11],
    KN = 2 / (VN[0] * tN),
    HN = -2 / (VN[5] * ON),
    FN = -(1 + VN[8] * uN) / VN[0],
    fN = (1 - VN[9] * uN) / VN[5];
  for (let jN = 0; jN < 3; jN++) OK[jN] = eN[jN] * KN, OK[3 + jN] = eN[4 + jN] * HN, OK[6 + jN] = eN[jN] * FN + eN[4 + jN] * fN + eN[8 + jN] * uN;
  const rN = KK(2, 2),
    dN = Math.cos(NN.angle) * Math.sqrt(rN);
  if (!(dN > 0)) return !1;
  const LN = NN.uniform,
    BN = NN.screen;
  BN[0] = KK(0, 0) / rN, BN[1] = 2 * KK(0, 1) / rN, BN[2] = KK(1, 1) / rN, BN[3] = 2 * KK(0, 2) / rN, BN[4] = 2 * KK(1, 2) / rN;
  for (let jN = 0; jN < 3; jN++) VK[jN] = (OK[3 * jN] * LN[0] + OK[3 * jN + 1] * LN[1] + OK[3 * jN + 2] * LN[2]) / dN, BN[5 + jN] = VK[jN];
  return function(NN, nN, eN, tN) {
    const ON = HK(0, 0, NN),
      VN = HK(0, 1, NN),
      uN = HK(1, 1, NN),
      KN = HK(0, 2, NN),
      HN = HK(1, 2, NN),
      FN = HK(2, 2, NN),
      fN = ON * uN - VN ** 2;
    FK(uN * FN - HN ** 2, VN * HN - KN * uN, fN, nN, 0), FK(ON * FN - KN ** 2, VN * KN - ON * HN, fN, eN, 2);
    const rN = uK[0],
      dN = uK[1],
      LN = uK[2],
      BN = uK[3];
    fK(tN, 0, 0, 0, nN, LN), fK(tN, 1, 0, BN, nN, eN - BN), fK(tN, 2, 0, LN, rN, BN - LN), fK(tN, 3, dN, LN, nN - dN, BN - LN), fK(tN, 4, rN, LN, dN - rN, BN - LN)
  }(rN, tN, ON, NN.cut), NN.width = tN, NN.height = ON, !0
}
class dK {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function LK(NN, nN, eN, tN, ON) {
  const VN = NN[nN + 12] - eN[0],
    uN = NN[nN + 13] - eN[1],
    KN = NN[nN + 14] - eN[2],
    HN = Math.hypot(VN, uN, KN),
    FN = Math.hypot(NN[nN], NN[nN + 1], NN[nN + 2]),
    fN = Math.hypot(NN[nN + 4], NN[nN + 5], NN[nN + 6]);
  return HN > 0 && FN > 0 && fN > 0 && (ON.angle = Math.atan(Math.hypot(FN, fN) / (2 * HN)) + tN, ON.pad = tN, ON.ringTan = 1.6 * Math.min(FN, fN) / (2 * HN), ON.uniform[0] = VN / HN, ON.uniform[1] = uN / HN, ON.uniform[2] = KN / HN, ON.uniform[3] = Math.cos(ON.angle), !0)
}

function BK(NN, nN, eN) {
  const tN = Math.min(Math.abs(NN[0]) * nN, Math.abs(NN[5]) * eN) / 2;
  return tN > 0 ? Math.atan(1 / tN) : Math.PI / 2
}

function jK(NN, nN) {
  const eN = NN.angle + nN;
  return nN <= NN.pad && eN < Math.PI / 2 && Math.tan(eN) <= NN.ringTan
}

function TK(NN, nN) {
  const eN = NN.uniform,
    tN = -Math.sin(NN.angle);
  for (let ON = 8; ON < 24; ON += 4)
    if (nN[ON] * eN[0] + nN[ON + 1] * eN[1] + nN[ON + 2] * eN[2] < tN) return !1;
  return !0
}
const hK = (NN, nN) => ({
    srcFactor: NN,
    dstFactor: nN,
    operation: "add"
  }),
  RK = new WeakMap,
  XK = {
    color: uu.color,
    alpha: hK("one", "one-minus-src-alpha")
  };
class YK {
  constructor() {
    this.geometry = (0, tK.l)(function() {
      const NN = (0, eK.h)({
          width: 1,
          height: 1
        }),
        {
          positions: nN,
          normals: eN,
          uvs: tN,
          indices: ON
        } = NN,
        VN = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const uN of [1, 1.6])
        for (let ON = 0; ON < 4; ON++) nN.push(NN.positions[3 * ON] * uN, NN.positions[3 * ON + 1] * uN, 0), eN.push(0, 0, -1), tN.push((NN.uvs[2 * ON] - .5) * uN + .5, (NN.uvs[2 * ON + 1] - .5) * uN + .5), VN.push(1, 1, 1, 0);
      for (let uN = 0; uN < 4; uN++) {
        const NN = (uN + 1) % 4;
        ON.push(4 + uN, 8 + uN, 8 + NN, 4 + uN, 8 + NN, 4 + NN)
      }
      return {
        positions: nN,
        normals: eN,
        uvs: tN,
        indices: ON,
        named: {
          color: VN
        }
      }
    }()), this.cone = new dK, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new dK, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  oL(NN, nN, eN) {
    this.projection.set(eN.projectionMatrix);
    const tN = BK(eN.projectionMatrix, eN.renderWidth, eN.renderHeight),
      ON = this.eye;
    for (let uN = 0; uN < 3; uN++) ON[uN] = eN.worldMatrix[12 + uN];
    this.width = eN.renderWidth, this.height = eN.renderHeight, this.sighted = null;
    let VN = null;
    for (const uN of NN) {
      const NN = uN.material.model,
        KN = uN.slotOffset / 4,
        HN = this.spare;
      if (null !== NN && void 0 !== NN && NN.skyBody && NN.alpha * nN[KN + 16] > 0 && (this.sighted ??= uN, LK(nN, KN, ON, tN, HN) && TK(HN, eN.frustum) && jK(HN, tN))) {
        if (VN) return null;
        VN = uN, this.spare = this.cone, this.cone = HN, this.opaque = NN.alpha * nN[KN + 16] >= 1
      }
    }
    return VN && rK(this.cone, eN.projectionMatrix, eN.worldMatrix, eN.renderWidth, eN.renderHeight) ? VN : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(NN, nN, eN) {
    const tN = this.madeOf;
    return tN[0] === NN && tN[1] === nN && tN[2] === eN.program && tN[3] === eN.state || (tN.splice(0, 4, NN, nN, eN.program, eN.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(NN, nN) {
    (this.building ? nN && this.complete : this.warmOn.has(NN)) ? this.warmOn.add(NN): (this.warmOn.delete(NN), this.cold = !0)
  }
  secondKey(NN) {
    let nN = this.secondKeys.get(NN);
    return nN || (nN = {}, this.secondKeys.set(NN, nN)), nN
  }
  warm(NN) {
    for (const nN of NN) this.warmDraw(nN)
  }
  warmDraw(NN) {
    let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    NN ? nN.push(NN) : this.complete = !1
  }
  set(NN, nN, eN, tN, ON, VN, uN) {
    for (const KN of NN) KN === ON ? this.list.push(VN, uN) : this.list.push(KN === NN[0] ? nN : KN === eN ? tN : KN);
    this.twins.set(nN, NN[0]), this.needs.push(nN, NN[0]), tN && (this.twins.set(tN, eN), this.needs.push(tN, eN)), this.needs.push(VN, uN)
  }
  setNight(NN, nN, eN, tN) {
    this.list.push(NN[0], tN, nN);
    for (const ON of NN) ON !== NN[0] && ON !== nN && ON !== eN && this.list.push(ON);
    this.needs.push(NN[0], nN, tN)
  }
  draw(NN, nN) {
    if (0 === this.twins.size) return nN(this.list);
    const {
      cut: eN,
      width: tN,
      height: ON
    } = this.cone, VN = this.one;
    let uN = 0;
    for (const KN of this.list) {
      const HN = this.twins.get(KN);
      if (VN[0] = KN, HN) {
        for (let tN = 0; tN < eN.length; tN += 4) eN[tN + 2] > 0 && eN[tN + 3] > 0 && (NN.setScissorRect(eN[tN], eN[tN + 1], eN[tN + 2], eN[tN + 3]), VN[0] = tN < 16 ? HN : KN, uN += nN(VN));
        NN.setScissorRect(0, 0, tN, ON)
      } else uN += nN(VN)
    }
    return uN
  }
  fits(NN) {
    const {
      targetWidth: nN,
      targetHeight: eN
    } = NN;
    return nN === this.cone.width && eN === this.cone.height && jK(this.cone, BK(this.projection, nN, eN))
  }
  aheadOn(NN) {
    return this.ahead && NN.targetWidth === this.width && NN.targetHeight === this.height
  }
}
class gK {
  constructor(NN, nN) {
    this.device = NN, this.resources = nN, this.version = 0, this.data = new Float32Array(fe.floats), this.ubo = new Gu(fe.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(NN, nN, eN, tN) {
    var ON;
    if (! function(NN) {
        return !!NN && Oe.c.some((nN => {
          var eN;
          return !(null === (eN = (0, vn.h)(NN.defineFor(nN))) || void 0 === eN || !eN.sky)
        }))
      }(tN)) return;
    const VN = this.ubo;
    let uN = de;
    nN && (xu(VN, nN, NN), au(VN, NN), VN.updateFloat4("fogInfos", NN.fogMode, NN.fogStart, NN.fogEnd, NN.fogDensity), VN.updateFloatsFrom("boxCentre", Pu(nN, NN), 12, 3), VN.updateFloat("boxHalf", NN.far / 2), uN = Le);
    let KN = null;
    !nN && eN && (KN = this.resources.boundTexture(eN), KN && (VN.updateMatrixFloats("cubeMatrix", eN.matrix), VN.updateFloat("cubeLevel", eN.level), VN.updateFloat("cubeOppositeZ", eN.invertZ ? 1 : 0), VN.updateFloat("cubeLuminance", "cube" === eN.source.kind && eN.source.luminance ? 1 : 0), uN = Be)), VN.updateFloatsFrom("clear", NN.clearColour, 0, 3), VN.updateFloat("kind", uN), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (ON = KN) && void 0 !== ON ? ON : this.standInCube())
  }
  entries() {
    var NN;
    const nN = pn.v,
      eN = null !== (NN = this.cube) && void 0 !== NN ? NN : this.standInCube();
    return [{
      binding: nN.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: nN.cube,
      resource: eN.view
    }, {
      binding: nN.sampler,
      resource: eN.sampler
    }, ...Au(this.device)]
  }
  bindCube(NN) {
    var nN;
    (null === (nN = this.cube) || void 0 === nN ? void 0 : nN.view) === NN.view && this.cube.sampler === NN.sampler || (this.cube = NN, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * fe.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const NN = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: NN.createView({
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
var JK = eN(43073);
const iK = new WeakMap,
  wK = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  ZK = new WeakMap;

function bK(NN) {
  let nN = ZK.get(NN);
  if (!nN) {
    const eN = pn.q,
      tN = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      ON = NN.createTexture({
        label: "shader-pack-noise",
        size: [eN, eN],
        format: "rgba8unorm",
        usage: tN
      });
    NN.queue.writeTexture({
      texture: ON
    }, (0, pn.I)(), {
      bytesPerRow: 4 * eN
    }, [eN, eN]);
    const VN = NN.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    nN = {
      view: ON.createView(),
      sampler: VN
    }, ZK.set(NN, nN)
  }
  return nN
}
const GK = {
  tile: new WeakMap,
  reach: new WeakMap
};

function sK(NN, nN) {
  let eN = GK[nN].get(NN);
  if (!eN) {
    const tN = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [ON, VN] = "tile" === nN ? ["sky-cells", "r32float"] : ["sky-cell-reach", JK.i.reach.format];
    eN = NN.createTexture({
      label: ON,
      size: [JK.i.size, JK.i.size],
      format: VN,
      usage: tN
    }).createView(), GK[nN].set(NN, eN)
  }
  return eN
}

function cK(NN) {
  return sK(NN, "tile")
}

function oK(NN) {
  return sK(NN, "reach")
}

function yK(NN) {
  return `${NN.depth?"-depth":""}${NN.sunShadow?"-shadow":""}${NN.shadowMask?"-mask":""}${NN.sky?"-sky":""}${NN.noise?"-noise":""}${NN.cells?"-cells":""}${"reach"===NN.cells?"-reach":""}`
}

function CK(NN) {
  let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${NN.depth||nN&&NN.shadowMask?"terrain-":""}shader-pack-inputs${yK(NN)}`
}

function MK(NN, nN) {
  let eN = iK.get(NN);
  eN || (eN = new Map, iK.set(NN, eN));
  const tN = yK(nN);
  let ON = eN.get(tN);
  if (!ON) {
    const VN = [{
      binding: pn.e,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: pn.k
      }
    }, {
      binding: pn.C,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (nN.depth && VN.push({
        binding: pn.u,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), nN.sunShadow && VN.push(... function() {
        const NN = GPUShaderStage.FRAGMENT,
          nN = pn.w;
        return [{
          binding: nN.uniform,
          visibility: NN,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: nN.dL,
          visibility: NN,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: nN.special,
          visibility: NN,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: nN.volume,
          visibility: NN,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: nN.sampler,
          visibility: NN,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: nN.entities,
          visibility: NN,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: nN.entityGrids,
          visibility: NN,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), nN.shadowMask && VN.push({
        binding: pn.A,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), nN.sky && VN.push(... function() {
        const NN = GPUShaderStage.FRAGMENT,
          nN = pn.v;
        return [{
          binding: nN.uniform,
          visibility: NN,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * fe.floats
          }
        }, {
          binding: nN.cube,
          visibility: NN,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: nN.sampler,
          visibility: NN,
          sampler: {
            type: "filtering"
          }
        }, ...qu()]
      }()), nN.noise && VN.push(... function() {
        const NN = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: pn.p.texture,
          visibility: NN,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: pn.p.sampler,
          visibility: NN,
          sampler: {
            type: "filtering"
          }
        }]
      }()), nN.cells) {
      const NN = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      VN.push({
        binding: JK.i.texture,
        visibility: NN,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === nN.cells && VN.push({
        binding: JK.i.reach.texture,
        visibility: NN,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    ON = NN.createBindGroupLayout({
      label: CK(nN),
      entries: VN
    }), eN.set(tN, ON)
  }
  return ON
}

function DK(NN) {
  return MK(NN, wK)
}

function pK(NN, nN) {
  if (!nN) return !1;
  const eN = (0, vn.h)(NN);
  return !!eN && Ut(eN, nN)
}

function vK(NN) {
  var nN;
  return !(null === (nN = (0, vn.h)(NN)) || void 0 === nN || !nN.sky)
}

function IK(NN) {
  var nN;
  return !(null === (nN = (0, vn.h)(NN)) || void 0 === nN || !nN.noise)
}

function SK(NN) {
  const nN = (0, vn.h)(NN);
  return null !== nN && void 0 !== nN && nN.skyCellReach ? "reach" : !(null === nN || void 0 === nN || !nN.skyCells) && "tile"
}

function kK(NN, nN) {
  let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!XO(nN)) return [];
  return [MK(NN, {
    depth: dO(nN.packVariant),
    sunShadow: pK(nN.packVariant, eN),
    shadowMask: tN,
    sky: vK(nN.packVariant),
    noise: IK(nN.packVariant),
    cells: SK(nN.packVariant)
  })]
}
class UK {
  constructor(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = NN, this.sunShadow = eN, this.sky = tN, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(pn.k), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = NN.createBuffer({
      label: "shader-pack-inputs",
      size: pn.k,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const ON = (0, pn.F)(nN);
    this.textures = NN.createBuffer({
      label: "shader-pack-textures",
      size: ON.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), NN.queue.writeBuffer(this.textures, 0, ON), this.bindGroup = NN.createBindGroup({
      label: "shader-pack-inputs",
      layout: DK(NN),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: pn.e,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: pn.C,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(NN, nN, eN) {
    (0, pn.M)(this.data, {
      seconds: NN.seconds(),
      lit: eN,
      renderOffset: NN.renderOffset(),
      sunDirection: NN.sunDirection(),
      eyePosition: nN,
      shadowDirection: NN.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(NN, nN) {
    var eN;
    let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const KN = nN ? this.sunShadow : null;
    if ((nN || tN) && !KN) throw new Error("A shader pack program binds sun shadows on a page without them");
    const HN = ON ? this.sky : null;
    if (ON && !HN) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!NN && !KN && !HN && !VN && !uN) return this.bindGroup;
    NN && this.depthView !== NN && (this.depthView = NN, this.forgetGroups((NN => NN.depth))), tN && this.maskView !== tN && (this.maskView = tN, this.forgetGroups((NN => !!NN.shadowMask))), HN && this.skyVersion !== HN.version && (this.skyVersion = HN.version, this.forgetGroups((NN => !!NN.sky)));
    const FN = (NN ? 1 : 0) | (KN ? 2 : 0) | (tN ? 4 : 0) | (HN ? 8 : 0) | (VN ? 16 : 0) | (uN ? 32 : 0) | ("reach" === uN ? 64 : 0);
    let fN = null === (eN = this.partsBindGroups[FN]) || void 0 === eN ? void 0 : eN.group;
    if (!fN) {
      const nN = {
          depth: !!NN,
          sunShadow: !!KN,
          shadowMask: !!tN,
          sky: ON,
          noise: VN,
          cells: uN
        },
        eN = this.entries();
      if (NN && eN.push({
          binding: pn.u,
          resource: NN
        }), KN && eN.push(...KN.entries()), tN && eN.push({
          binding: pn.A,
          resource: tN
        }), HN && eN.push(...HN.entries()), VN) {
        const {
          view: NN,
          sampler: nN
        } = bK(this.device);
        eN.push({
          binding: pn.p.texture,
          resource: NN
        }, {
          binding: pn.p.sampler,
          resource: nN
        })
      }
      uN && eN.push({
        binding: JK.i.texture,
        resource: cK(this.device)
      }), "reach" === uN && eN.push({
        binding: JK.i.reach.texture,
        resource: oK(this.device)
      }), fN = this.device.createBindGroup({
        label: CK(nN, !0),
        layout: MK(this.device, nN),
        entries: eN
      }), this.partsBindGroups[FN] = {
        parts: nN,
        group: fN
      }
    }
    return fN
  }
  forgetGroups(NN) {
    for (const [nN, eN] of this.partsBindGroups.entries()) eN && NN(eN.parts) && (this.partsBindGroups[nN] = void 0)
  }
  bind(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    NN.setBindGroup(pn.g, this.bindGroupFor(nN, eN, tN, ON, VN, uN))
  }
}
const QK = {
  name: "earthSky",
  uniqueId: -1
};
class lK {
  constructor(NN, nN, eN) {
    this.meshes = NN, this.device = nN, this.resources = eN, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new YK, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0, this.readsStars = void 0, this.readsStars = function(NN) {
      var nN;
      return "arm" === (null === (nN = NN.adapterInfo) || void 0 === nN ? void 0 : nN.vendor)
    }(nN)
  }
  starsInSky() {
    return null !== null ? null : this.readsStars
  }
  foldedSkyProgram() {
    return this.packProgram(!0)
  }
  packProgram(NN) {
    const nN = NN ? "the shader pack's sky program reading the stars" : "the shader pack's sky program, so the sky draws without the pack",
      eN = this.skyPackVariant,
      tN = NN ? `${tu(eN)}-fold` : tu(eN),
      ON = this.meshes.programOnce(tN, tN, {
        ...wK,
        noise: IK(eN),
        cells: SK(eN)
      }, nN, (() => Ou(eN, {
        fold: NN
      })));
    return ON && !ON.failed ? ON : null
  }
  packSkyProgram() {
    var NN;
    return null !== (NN = this.packProgram(!1)) && void 0 !== NN ? NN : this.plainEarthSky(!1)
  }
  plainEarthSky(NN) {
    return NN ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", Ou(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", Ou(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const NN = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(tu(this.skyPackVariant));
    return NN && !NN.failed ? NN.key : "earthSky"
  }
  pushEarthSky(NN, nN) {
    this.earthSkyLut ??= new nK(this.device, this.resources);
    const eN = this.meshes.lists.skyDraws[0],
      tN = eN && function(NN) {
        var nN;
        const eN = NN.material.model,
          tN = null === eN || void 0 === eN ? void 0 : eN.reflectionTexture,
          ON = null === (nN = NN.unit) || void 0 === nN ? void 0 : nN.owner;
        if (null === eN || void 0 === eN || !eN.stars || !tN || "cube" !== tN.source.kind || !tN.source.luminance || tN.invertZ || !ON) return !1;
        return function(NN) {
          for (let nN = 0; nN < 16; nN++)
            if (NN[nN] !== (nN % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(tN.matrix) && ON.infiniteDistance && function(NN) {
          const nN = NN[0];
          return nN > 0 && NN[5] === nN && NN[10] === nN && 0 === NN[1] && 0 === NN[2] && 0 === NN[4] && 0 === NN[6] && 0 === NN[8] && 0 === NN[9]
        }(ON.getWorldMatrix().m) && !(eN.fogEnabled && ON.applyFog)
      }(eN) ? eN : null;
    let ON = null;
    if (tN) {
      const NN = tN.material.model.reflectionTexture;
      ON = this.starsAt ??= {
        cube: NN,
        brightness: 0
      }, ON.cube = NN, ON.brightness = function(NN, nN) {
        var eN, tN;
        const ON = NN.material.model;
        return ON.reflectionTexture.level * nN * ON.alpha * (null !== (eN = null === (tN = NN.unit) || void 0 === tN ? void 0 : tN.owner.visibility) && void 0 !== eN ? eN : 1)
      }(tN, nN)
    } else this.starsAt = null;
    if (0 !== this.skyPackVariant) return void this.pushPackSky(NN, tN, ON);
    const VN = !!ON && ON.brightness > 0,
      uN = this.earthSkyDraw(this.plainEarthSky(VN), NN, ON);
    if (!uN) return;
    this.placeEarthSky(uN, NN);
    const KN = this.meshes.compiling > 0 || !uN.inputs.pipeline;
    !VN && KN ? this.standIn(uN, this.plainEarthSky(!0), NN, ON) : KN && this.earthSkyStarless && this.standIn(uN, this.earthSkyStarless, NN, null), tN && this.meshes.lists.skyDraws.shift(), uN.warms = tN, this.meshes.lists.skyDraws.unshift(uN)
  }
  pushPackSky(NN, nN, eN) {
    const tN = this.packSkyProgram(),
      ON = tN.program.material.slots.has(GV),
      VN = "earthSky" !== tN.kind && this.starsInSky(),
      uN = nN && VN ? this.foldedSkyProgram() : null;
    if (uN && eN && eN.brightness > 0 && this.pushFoldedSky(NN, eN, tN, uN, ON)) return;
    const KN = nN && eN.brightness > 0 && ON ? this.starsProgram(!1) : null,
      HN = KN && this.earthSkyDraw(KN, NN, eN),
      FN = this.earthSkyDraw(tN, NN, null);
    if (!FN) return;
    this.placeEarthSky(FN, NN), uN && (FN.warms = this.earthSkyDraw(uN, NN, null));
    const fN = HN && this.earthSkyDraw(tN, NN, null, !0);
    fN && (fN.slotOffset = HN.slotOffset = FN.slotOffset, fN.whileCompiling = FN, fN.needs = HN, HN.whileCompiling = nN, HN.needs = fN, this.meshes.lists.skyDraws[0] = HN), this.meshes.lists.skyDraws.unshift(fN || FN), ON && this.pushSkyBodyCover(NN, tN, fN ? HN : null, eN, VN)
  }
  pushFoldedSky(NN, nN, eN, tN, ON) {
    const VN = this.earthSkyDraw(tN, NN, nN);
    if (!VN) return !1;
    this.placeEarthSky(VN, NN), (this.meshes.compiling > 0 || !VN.inputs.pipeline) && this.standIn(VN, eN, NN, null);
    const uN = this.meshes.lists.skyDraws;
    return uN.shift(), uN.unshift(VN), ON && this.pushSkyBodyCover(NN, tN, null, nN, !0), !0
  }
  pushSkyBodyCover(NN, nN, eN, tN, ON) {
    const VN = this.skyBodyCover,
      uN = this.meshes.lists.skyDraws,
      KN = VN.oL(uN, this.meshes.meshSlots.data, this.meshes.view),
      HN = VN.sighted;
    if (!HN && !tN) return;
    if (this.coverProgram(nN), !KN) {
      if (HN && (VN.ahead = !0, VN.warming("ahead", nN, HN))) {
        if (VN.warmDraw(this.bodyCoverDraw(HN, HN.program, 2)), this.ringedProgram(HN)) {
          const uN = this.coverDraws(NN, nN, eN, tN, HN);
          VN.warm(eN ? uN : [uN[0], uN[2], uN[3]]), this.warmOther(NN, nN, eN, ON)
        }
        eN || this.warmDusk(NN, nN, ON)
      }
      return
    }
    const FN = null !== eN && VN.opaque,
      fN = VN.warming(FN ? "once" : eN ? "pass" : "day", nN, KN);
    if (FN) {
      const ON = this.bodyCoverDraw(KN, KN.program, 2);
      return void(ON && (ON.count = 6, VN.setNight(uN, eN, KN, ON), fN && this.ringedProgram(KN) && (VN.warm(this.coverDraws(NN, nN, eN, tN, KN)), this.warmCoverGate(NN, nN, eN))))
    }
    const rN = this.coverDraws(NN, nN, eN, tN, KN),
      dN = rN[0],
      LN = rN[1],
      BN = rN[2],
      jN = rN[3];
    dN && BN && jN && (LN || !eN) && (dN.slotOffset = uN[0].slotOffset, LN && (LN.slotOffset = dN.slotOffset), VN.set(uN, dN, eN, LN, KN, BN, jN), fN && (VN.warmDraw(this.bodyCoverDraw(KN, KN.program, 2)), this.warmOther(NN, nN, eN, ON))), fN && !eN && (VN.ahead ||= !this.ringedProgram(KN), this.warmDusk(NN, nN, ON))
  }
  warmOther(NN, nN, eN, tN) {
    if (!tN) return void this.warmCoverGate(NN, nN, eN);
    const ON = xK(nN) ? this.packProgram(!1) : this.foldedSkyProgram();
    if (!ON) return void this.warmCoverGate(NN, nN, eN);
    const VN = this.coverProgram(ON);
    this.skyBodyCover.warmDraw(VN && this.earthSkyDraw(VN, NN, null, !1, this.skyBodyCover.cone.screen)), this.coverProgram(nN)
  }
  warmCoverGate(NN, nN, eN) {
    const tN = this.coverProgram(nN);
    this.skyBodyCover.warmDraw(tN && this.earthSkyDraw(tN, NN, null, null === eN, this.skyBodyCover.cone.screen))
  }
  warmDusk(NN, nN, eN) {
    const tN = this.skyBodyCover;
    if (eN && xK(nN)) return;
    const ON = eN ? this.foldedSkyProgram() : null;
    ON ? tN.warmDraw(this.earthSkyDraw(ON, NN, null), tN.dusk) : (tN.warmDraw(this.earthSkyDraw(this.starsProgram(!1), NN, null), tN.dusk), tN.warmDraw(this.earthSkyDraw(this.starsProgram(!0), NN, null, !1, tN.cone.screen), tN.dusk), tN.warmDraw(this.earthSkyDraw(nN, NN, null, !0), tN.dusk))
  }
  coverDraws(NN, nN, eN, tN, ON) {
    const VN = this.coverProgram(nN),
      uN = this.skyBodyCover.cone.screen,
      KN = this.coverMade;
    KN[0] = VN && this.earthSkyDraw(VN, NN, null, null !== eN, uN), KN[1] = eN && this.earthSkyDraw(this.starsProgram(!0), NN, tN, !1, uN);
    const HN = this.ringedProgram(ON);
    return KN[2] = HN && this.bodyCoverDraw(ON, HN, 0), KN[3] = HN && KN[2] && this.bodyCoverDraw(ON, HN, 1), KN
  }
  coverProgram(NN) {
    var nN;
    if ((null === (nN = this.covered) || void 0 === nN ? void 0 : nN[0]) !== NN) {
      const nN = this.meshes.programOnce(`${NN.key}-cover`, `${NN.key}-cover`, NN.packParts, "the sky's cover of the sun and moon", (() => Ou(this.skyPackVariant, {
        cover: !0,
        fold: xK(NN)
      })));
      this.covered = [NN, nN], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(NN) {
    return NN ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Vu(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Vu(), "earthSky")
  }
  ringedProgram(NN) {
    const nN = this.ringedPrograms.get(NN.program);
    if (void 0 !== nN) return nN;
    const eN = this.meshes.drawDefines.drawStates.get(NN.unit);
    if (!eN) return null;
    const tN = eN.defines,
      ON = {
        ...tN,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      VN = tN.ALPHABLEND && !(tN.ALPHATEST || tN.VERTEXCOLOR || tN.INSTANCES || tN.PREMULTIPLYALPHA) ? this.meshes.programWithModel(eN.model, ON, Tu(ju(ON))) : null;
    return this.ringedPrograms.set(NN.program, VN), VN
  }
  bodyCoverDraw(NN, nN, eN) {
    const tN = this.skyBodyCover.geometry,
      ON = NN.material.model,
      VN = this.meshes.modelInstance(ON, nN),
      uN = VN.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(NN.unit.owner.UW(), VN, ON, this.meshes.view),
      KN = 1 === eN ? this.skyBodyCover.secondKey(VN) : VN,
      HN = this.meshes.bindMaterial(VN, uN) && this.meshes.vertexInputs(KN, tN, "skyBodyCover", nN, tN),
      FN = this.resources.modelIndex(tN),
      fN = this.resources.gpuBuffer(FN);
    if (!HN || !fN) return null;
    const rN = this.meshes.makeDraw(nN, HN, function(NN) {
      let nN = RK.get(NN);
      if (!nN) {
        const eN = hK("dst-alpha", "one-minus-dst-alpha");
        nN = [{
          ...NN,
          key: `${NN.key}|cover-body1`,
          blend: hK("zero", "one"),
          blendAlpha: hK("zero", "src-alpha")
        }, {
          ...NN,
          key: `${NN.key}|cover-body2`,
          blend: eN,
          blendAlpha: hK("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...NN,
          key: `${NN.key}|cover-night`,
          blend: eN,
          blendAlpha: hK("zero", "zero"),
          canvasAlphaOne: !0
        }], RK.set(NN, nN)
      }
      return nN
    }(NN.state)[eN], VN, 1);
    return rN.indexBuffer = fN, rN.indexFormat = this.resources.indexFormat(FN), rN.count = 30, rN.slotOffset = NN.slotOffset, rN
  }
  placeEarthSky(NN, nN) {
    this.earthSkyLut.update(NN.material.data, NN.material.buffer);
    const eN = Pu(nN, this.meshes.view);
    NN.slotOffset = this.meshes.writeMeshSlot(eN, 1), NN.whileCompiling = null, NN.warms = null
  }
  standIn(NN, nN, eN, tN) {
    const ON = nN === NN.program ? null : this.earthSkyDraw(nN, eN, tN);
    ON && (ON.slotOffset = NN.slotOffset, ON.whileCompiling = ON.needs = ON.warms = null, NN.whileCompiling = ON)
  }
  earthSkyDraw(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const VN = tN ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let uN = VN.get(NN);
    if (uN || (uN = this.meshes.newMaterialInstance(QK, null, NN), uN.ubo.setTexture(WV.name, this.earthSkyLut.handle), VN.set(NN, uN)), xu(uN.ubo, nN, this.meshes.view), ON && uN.ubo.updateFloatsFrom(oV, ON, 0, 8), "earthSky" === NN.kind) uN.ubo.updateFloat("stars", eN ? eN.brightness : 0), uN.ubo.setTexture(wV.name, eN ? eN.cube : this.noStarsCube());
    else if (au(uN.ubo, this.meshes.view), uN.ubo.updateFloat(GV, tN ? 1 : 0), xK(NN)) {
      const NN = null !== eN && void 0 !== eN ? eN : this.starsAt;
      uN.ubo.updateFloat("stars", NN ? NN.brightness : 0), uN.ubo.setTexture(wV.name, NN ? NN.cube : this.noStarsCube())
    }
    const KN = this.meshes.vertexInputs(uN, QK, "earthSky", NN, null);
    if (NN.failed || !KN || !this.meshes.bindMaterial(uN, !1)) return null;
    let HN = KN.state;
    if (!HN)
      if (HN = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), NN === this.earthSkyStarsOnly || NN === this.earthSkyStarsCover) {
        const {
          color: nN,
          alpha: eN
        } = NN === this.earthSkyStarsOnly ? uu : XK;
        HN = {
          ...HN,
          key: `${HN.key}|stars`,
          blend: nN,
          blendAlpha: eN
        }
      } else tN && (HN = {
        ...HN,
        key: `${HN.key}|open`,
        gateOpen: !0
      });
    const FN = this.meshes.makeDraw(NN, KN, HN, uN, 1);
    return FN.count = YV.length, FN
  }
  noStarsCube() {
    if (!this.noStars) {
      const NN = "earth-sky-no-stars",
        nN = this.device.createTexture({
          label: NN,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: nN.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: NN
        })
      })
    }
    return this.noStars
  }
}

function xK(NN) {
  return NN.program.material.slots.has("stars")
}
const aK = "sky-cells",
  PK = new WeakMap;

function EK(NN, nN) {
  return NN.createBindGroupLayout({
    label: aK,
    entries: nN
  })
}
class mK {
  constructor(NN) {
    this.device = NN, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const nN = GPUShaderStage.COMPUTE,
      {
        out: eN
      } = JK.i.bindings,
      tN = EK(NN, [{
        binding: eN,
        visibility: nN,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      ON = EK(NN, [{
        binding: pn.e,
        visibility: nN,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: pn.p.texture,
        visibility: nN,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: pn.p.sampler,
        visibility: nN,
        sampler: {
          type: "filtering"
        }
      }]),
      VN = EK(NN, []);
    this.layout = NN.createPipelineLayout({
      label: aK,
      bindGroupLayouts: [tN, VN, VN, ON]
    });
    const uN = NN.createBuffer({
        label: aK,
        size: pn.k,
        usage: GPUBufferUsage.UNIFORM
      }),
      KN = bK(NN);
    this.groups = {
      own: NN.createBindGroup({
        label: aK,
        layout: tN,
        entries: [{
          binding: eN,
          resource: cK(NN)
        }]
      }),
      empty: NN.createBindGroup({
        label: aK,
        layout: VN,
        entries: []
      }),
      pack: NN.createBindGroup({
        label: aK,
        layout: ON,
        entries: [{
          binding: pn.e,
          resource: {
            buffer: uN
          }
        }, {
          binding: pn.p.texture,
          resource: KN.view
        }, {
          binding: pn.p.sampler,
          resource: KN.sampler
        }]
      })
    }
  }
  update(NN) {
    var nN, eN;
    const tN = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.skyCellsCodeId()) && void 0 !== nN ? nN : 0;
    this.readsReach = 0 !== tN && !0 === (null === NN || void 0 === NN ? void 0 : NN.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), tN !== this.codeId && (this.codeId = tN, this.pipeline = null, this.failed = !1, 0 === tN || this.baked || this.build(tN));
    const ON = this.baked ? null : this.pipeline;
    (ON || (this.baked || this.failed) && this.reachDue && null !== (eN = this.reach) && void 0 !== eN && eN.pipeline) && this.submit(ON), PK.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var NN;
    return this.readsReach && this.reached !== this.tile && !(null !== (NN = this.reach) && void 0 !== NN && NN.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(NN) {
    var nN;
    const {
      own: eN,
      empty: tN,
      pack: ON
    } = this.groups, VN = this.device.createCommandEncoder({
      label: aK
    }), uN = VN.beginComputePass({
      label: aK
    });
    NN && (uN.setPipeline(NN), uN.setBindGroup(0, eN), uN.setBindGroup(1, tN), uN.setBindGroup(2, tN), uN.setBindGroup(pn.g, ON), uN.dispatchWorkgroups(JK.i.workgroups, JK.i.workgroups), this.tile = this.codeId);
    const KN = this.reachDue ? null === (nN = this.reach) || void 0 === nN ? void 0 : nN.pipeline : null;
    KN && (uN.setPipeline(KN), uN.setBindGroup(0, this.reach.group), uN.dispatchWorkgroups(JK.i.reach.workgroups, JK.i.reach.workgroups), this.reached = this.tile), uN.end(), this.device.queue.submit([VN.finish()])
  }
  build(NN) {
    const nN = (0, vn.h)(NN).code,
      eN = this.device.createShaderModule({
        label: aK,
        code: (0, pn.H)() + nN + JK.e
      }),
      tN = JK.i.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${aK}-${tN}`,
      layout: this.layout,
      compute: {
        module: eN,
        entryPoint: tN
      }
    }).then((nN => {
      this.codeId === NN && (this.pipeline = nN)
    }), (nN => {
      this.codeId === NN && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", nN), fn(this.device, "mesh", aK, nN))
    }))
  }
  buildReach() {
    const {
      bindings: NN,
      entry: nN
    } = JK.i.reach, eN = GPUShaderStage.COMPUTE, tN = EK(this.device, [{
      binding: NN.values,
      visibility: eN,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: NN.out,
      visibility: eN,
      storageTexture: {
        access: "write-only",
        format: JK.i.reach.format
      }
    }]), ON = [{
      binding: NN.values,
      resource: cK(this.device)
    }, {
      binding: NN.out,
      resource: oK(this.device)
    }], VN = {
      group: this.device.createBindGroup({
        label: aK,
        layout: tN,
        entries: ON
      }),
      pipeline: null,
      failed: !1
    }, uN = this.device.createShaderModule({
      label: `${aK}-reach`,
      code: JK.g
    }), KN = this.device.createPipelineLayout({
      label: `${aK}-reach`,
      bindGroupLayouts: [tN]
    });
    return this.device.createComputePipelineAsync({
      label: `${aK}-${nN}`,
      layout: KN,
      compute: {
        module: uN,
        entryPoint: nN
      }
    }).then((NN => {
      VN.pipeline = NN
    }), (NN => {
      VN.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", NN), fn(this.device, "mesh", `${aK}-reach`, NN)
    })), VN
  }
}
const WK = 64;
class zK {
  constructor(NN, nN, eN, tN) {
    this.device = NN, this.layout = nN, this.frameBuffer = eN, this.label = tN, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(NN) {
    if (NN * WK <= this.data.length) return !1;
    let nN = 2 * this.data.length;
    for (; NN * WK > nN;) nN *= 2;
    const eN = new Float32Array(nN);
    return eN.set(this.data), this.data = eN, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const ON = this.data,
      VN = NN * WK;
    let uN = ON[VN + 16] !== eN;
    for (let KN = 0; KN < 16 && !uN; KN++) uN = ON[VN + KN] !== nN[tN + KN];
    if (uN) {
      for (let NN = 0; NN < 16; NN++) ON[VN + NN] = nN[tN + NN];
      ON[VN + 16] = eN
    }
    return uN
  }
  upload(NN, nN) {
    this.device.queue.writeBuffer(this.buffer, NN * mO, this.data, NN * WK, (nN - NN) * WK)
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

function qK(NN) {
  return NN.gpu[GN.c.lite] ??= NN.materials.map(((nN, eN) => ({
    parts: NN,
    range: eN,
    owner: NN.owner
  })))
}

function AK(NN) {
  var nN, eN, tN;
  return null !== (nN = null !== (eN = null === (tN = NN.parts.materials[NN.range]) || void 0 === tN ? void 0 : tN.mirror) && void 0 !== eN ? eN : NN.owner.material) && void 0 !== nN ? nN : null
}
const NH = ["opaque", "alphaTest", "transparent", "text"];

function nH(NN) {
  for (const nN of NH) NN[nN].units.length = 0, NN[nN].rows.length = 0
}
class eH {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Mn.b)("Lite: ")
  }
  attach(NN, nN) {
    this.model = NN, this.mirror = nN
  }
  get worlds() {
    return this.model.nodes.ar
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(NN) {
    return this.groups.get(NN)
  }
  forEachGroup(NN) {
    this.groups.forEach(NN)
  }
  forEachSelected(NN) {
    for (const [nN, eN] of this.groups)
      for (const tN of NH)
        for (const ON of eN[tN].units) NN(ON.owner, "text" === tN ? "transparent" : tN, nN)
  }
  select(NN, nN) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(nH);
    const {
      model: eN,
      mirror: tN
    } = this;
    if (!eN || !tN || !NN) return;
    this.rows.length < eN.nodes.capacity && (this.rows = new Int32Array(eN.nodes.capacity));
    const ON = this.rows,
      VN = eN.meshes;
    for (let KN = 0; KN < VN.looseCount; KN++) {
      const NN = VN.loose[KN],
        eN = tN.nodes[NN];
      eN && !eN.isBlocked && eN.isEnabled() && !eN.pr.hasAZeroComponent && VN.selects(NN, nN.frustum) && (this.activate(eN, NN), this.selectedCount++)
    }
    const uN = VN.selectTextPlanes(nN.frustum, ON);
    for (let KN = 0; KN < uN; KN++) {
      const nN = ON[KN],
        VN = tN.nodes[nN],
        uN = eN.meshes.parts[nN];
      if (!VN.isVisible || !(VN.visibility > 0) || 0 === (VN.layerMask & NN.layerMask) || !uN) continue;
      const HN = this.groupOf(eN.meshes.layer[nN]).text;
      for (const NN of qK(uN)) HN.units.push(NN), HN.rows.push(nN);
      this.selectedCount++
    }
  }
  instanceBatch(NN) {
    const nN = this.batchOf(NN);
    return nN.dispatched || (nN.dispatched = nN.renderSelf = !0, nN.row = this.rowOf(NN)), nN
  }
  rowOf(NN) {
    return NN.row
  }
  activate(NN, nN) {
    if (!NN.zW) {
      const eN = NN;
      if (eN.dfN) {
        const NN = this.batchOf(eN);
        NN.dispatched = !0, NN.renderSelf = !0, NN.row = nN
      }
      return void this.dispatch(eN, nN, nN)
    }
    const eN = NN,
      tN = eN.LfN;
    if (tN._getWorldMatrixDeterminant() >= 0 !== eN._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${tN.name}`, `A mirrored InstancedMesh of ${tN.name} is not drawn yet`);
    const ON = this.batchOf(tN);
    ON.instances.push(eN), ON.rows.push(nN), ON.dispatched || (ON.dispatched = !0, this.dispatch(tN, nN, this.rowOf(tN)))
  }
  batchOf(NN) {
    let nN = this.batches.get(NN);
    return nN || (nN = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(NN, nN)), nN.frame !== this.frame && (nN.frame = this.frame, nN.dispatched = !1, nN.renderSelf = !1, nN.instances.length = 0, nN.rows.length = 0), nN
  }
  dispatch(NN, nN, eN) {
    const {
      layer: tN,
      parts: ON
    } = this.model.meshes;
    if (!ON[nN]) return;
    const VN = this.groupOf(tN[nN]),
      uN = NN;
    for (const KN of qK(ON[nN])) {
      const NN = AK(KN);
      if (!NN) continue;
      const nN = NN.needAlphaBlendingForMesh(uN) ? VN.transparent : NN.needAlphaTestingForMesh(uN) ? VN.alphaTest : VN.opaque;
      nN.units.push(KN), nN.rows.push(eN)
    }
  }
  groupOf(NN) {
    let nN = this.groups.get(NN);
    return nN || (nN = {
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
    }, this.groups.set(NN, nN)), nN
  }
}

function tH(NN) {
  NN.opaque.length = 0, NN.transparent.length = 0
}
class OH {
  constructor() {
    this.held = new Map, this.enabled = [], this.groups = new Map, this.jr = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(NN) {
    if (this.held.has(NN)) return;
    const nN = {
      mesh: NN,
      observer: NN.onEffectiveEnabledStateChangedObservable.add((NN => {
        this.bJ(nN, NN)
      })),
      index: -1,
      steady: null
    };
    this.held.set(NN, nN), this.bJ(nN, NN.isEnabled())
  }
  remove(NN) {
    const nN = this.held.get(NN);
    nN && (nN.observer.remove(!0), this.bJ(nN, !1), this.held.delete(NN))
  }
  dropSteady() {
    for (const NN of this.held.values()) NN.steady = null
  }
  base(NN) {
    return this.held.get(NN)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      held: this.held.size
    }
  }
  forEachSelected(NN) {
    for (const [nN, eN] of this.groups) {
      for (const tN of eN.opaque) NN(tN.owner, "opaque", nN);
      for (const tN of eN.transparent) NN(tN.owner, "transparent", nN)
    }
    for (const nN of this.jr) NN(nN.mesh, "opaque", 0)
  }
  group(NN) {
    return this.groups.get(NN)
  }
  forEachGroup(NN) {
    this.groups.forEach(NN)
  }
  select(NN, nN) {
    if (this.drawn = 0, this.selected = 0, this.jr.length = 0, this.groups.forEach(tH), !NN) return;
    const eN = this.enabled;
    for (let tN = 0; tN < eN.length; tN++) {
      const ON = eN[tN];
      if (ON.steady && nN(ON, NN)) {
        this.selected++, this.jr.push(ON);
        continue
      }
      const VN = ON.mesh;
      if (VN.isBlocked || VN.pr.hasAZeroComponent) continue;
      if (!VN.isVisible || VN.visibility <= 0 || 0 === (VN.layerMask & NN.layerMask)) continue;
      if (VN.dfN) {
        this.warned.has(VN.name) || (this.warned.add(VN.name), console.warn(`Lite: thin instance base ${VN.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: uN
      } = VN;
      if (!uN) continue;
      VN.computeWorldMatrix(), this.selected++;
      const KN = this.listsFor(VN.renderingGroupId);
      for (const NN of qK(uN)) {
        const nN = AK(NN);
        nN && (nN.needAlphaBlendingForMesh(VN) ? KN.transparent.push(NN) : KN.opaque.push(NN))
      }
    }
  }
  bJ(NN, nN) {
    if (nN === NN.index >= 0) return;
    NN.steady = null;
    const eN = this.enabled;
    if (nN) NN.index = eN.length, eN.push(NN);
    else {
      const nN = eN.pop();
      nN !== NN && (eN[NN.index] = nN, nN.index = NN.index), NN.index = -1
    }
  }
  listsFor(NN) {
    let nN = this.groups.get(NN);
    return nN || (nN = {
      opaque: [],
      transparent: []
    }, this.groups.set(NN, nN)), nN
  }
}
var VH = eN(44147);
class uH {
  constructor() {
    this.bundle = null, this.stale = !0, this.held = new Set
  }
}
class KH {
  constructor(NN, nN, eN) {
    this.device = NN, this.slots = nN, this.host = eN, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new uH, this.Bx = new uH, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Ku, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = NN => {
      NN.seen !== this.frame && (NN.draw && (NN.draw = null, this.args[5 * NN.slot + 1] = 0, this.argsDirty = !0, this.Bx.stale ||= NN.Bx), this.frame - NN.seen > 120 && (this.records.delete(NN.unit), this.freeSlots.push(NN.slot), NN.recorded && (this.bundleOf(NN).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(NN) {
      var nN, eN;
      let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (nN = null === (eN = globalThis.navigator) || void 0 === eN ? void 0 : eN.userAgent) && void 0 !== nN ? nN : "";
      const ON = NN.adapterInfo;
      return "intel" === (null === ON || void 0 === ON ? void 0 : ON.vendor) && "gen-12lp" === ON.architecture && tN.includes("Windows")
    }(NN), (0, VH.M)(this.direct)
  }
  QG() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, VH.M)(this.directThisFrame)
  }
  add(NN, nN, eN, tN) {
    let ON = this.records.get(NN);
    return ON || (ON = this.createRecord(NN), this.records.set(NN, ON)), ON.recorded && FH(ON, nN) || (this.bundleOf(ON).stale = !0), this.place(ON, nN, eN, tN), ON
  }
  bundleOf(NN) {
    return NN.Bx ? this.Bx : this.main
  }
  addAgain(NN, nN, eN, tN) {
    NN.recorded || (this.bundleOf(NN).stale = !0), this.place(NN, nN, eN, tN)
  }
  place(NN, nN, eN, tN) {
    NN.seen = this.frame, NN.Bx && null === NN.draw && (this.Bx.stale = !0), NN.draw = nN, this.drawn++, eN && this.slots.write(NN.slot, eN, tN) && (this.slotsFrom = Math.min(this.slotsFrom, NN.slot), this.slotsTo = Math.max(this.slotsTo, NN.slot));
    const ON = this.args,
      VN = 5 * NN.slot;
    ON[VN] === nN.count && ON[VN + 1] === nN.instances && ON[VN + 2] === nN.first || (ON[VN] = nN.count, ON[VN + 1] = nN.instances, ON[VN + 2] = nN.first, this.argsDirty = !0, this.Bx.stale ||= NN.Bx)
  }
  Dr() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(NN) {
    for (const nN of this.records.values()) nN.draw && nN.seen === this.frame && !nN.Bx && NN(nN.draw, this.slots.data, nN.slot * mO / 4)
  }
  resourceDestroyed(NN) {
    this.main.stale ||= this.main.held.has(NN), this.Bx.stale ||= this.Bx.held.has(NN)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.Bx.stale = !0
  }
  execute(NN, nN, eN) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(NN, nN, eN, "direct"), this.drawn;
    const tN = this.host.sceneGroup(nN);
    if (!tN) return this.main.bundle = null, this.Bx.bundle = null, this.recordedSceneGroup = null, this.encode(NN, nN, eN, "direct"), this.drawn;
    this.recordedTarget === eN && this.recordedSceneGroup === tN || (this.recordedTarget = eN, this.recordedSceneGroup = tN, this.main.stale = !0, this.Bx.stale = !0);
    const ON = this.main,
      VN = this.Bx;
    let uN = !1;
    !ON.stale && ON.bundle || (ON.bundle = this.record(nN, eN, tN, "indirect"), uN = !0);
    const KN = (0, VH.k)();
    return (VN.stale || this.rangedEpoch !== KN) && (this.rangedEpoch = KN, VN.bundle = this.drawsRanged() ? this.record(nN, eN, tN, "Bx") : this.noRangedBundle(), uN = !0), uN && (this.bundles = VN.bundle ? [ON.bundle, VN.bundle] : [ON.bundle]), NN.executeBundles(this.bundles), NN.setBindGroup(0, tN), this.drawn
  }
  record(NN, nN, eN, tN) {
    const ON = this.device.createRenderBundleEncoder({
      label: "Bx" === tN ? "thin-bases-ranged" : "thin-bases",
      colorFormats: NN._colorFormat ? [NN._colorFormat] : [],
      depthStencilFormat: NN._depthStencilFormat,
      sampleCount: NN._sampleCount
    });
    return ON.setBindGroup(0, eN), this.encode(ON, NN, nN, tN), ON.finish()
  }
  noRangedBundle() {
    for (const NN of this.records.values()) NN.Bx && (NN.recorded = !1);
    return this.Bx.held.clear(), this.Bx.stale = !1, null
  }
  drawsRanged() {
    for (const NN of this.records.values())
      if (NN.Bx && NN.draw) return !0;
    return !1
  }
  encode(NN, nN, eN, tN) {
    const ON = [];
    for (const HN of this.records.values()) "direct" !== tN && HN.Bx !== ("Bx" === tN) || (HN.recorded = !1, HN.draw && ON.push(HN));
    ON.sort(fH);
    const VN = "direct" === tN ? null : "Bx" === tN ? this.Bx : this.main;
    null === VN || void 0 === VN || VN.held.clear(), this.binder.reset();
    let uN = !1;
    for (const HN of ON) {
      var KN;
      const ON = HN.draw,
        FN = this.host.pipelineFor(ON, nN, eN);
      if (!FN) {
        this.host.pipelineCompiling(ON, eN) ? uN = !0 : VN && this.keep(HN, ON, VN.held);
        continue
      }
      let fN;
      if (HN.Bx && "indirect" !== tN) {
        const NN = HN.unit.owner;
        fN = "direct" === tN && (0, VH.v)(NN) || (0, VH.m)(NN) || void 0
      }
      if (VN && this.keep(HN, ON, VN.held), 0 === (null === (KN = fN) || void 0 === KN ? void 0 : KN.count)) continue;
      this.binder.bind(NN, ON, FN, this.slots.bindGroup, HN.slot * mO);
      const rN = 5 * HN.slot;
      if ("indirect" === tN) {
        ON.indexBuffer ? NN.drawIndexedIndirect(this.argsBuffer, 4 * rN) : NN.drawIndirect(this.argsBuffer, 4 * rN);
        continue
      }
      const dN = this.args;
      fN ? HH(NN, null !== ON.indexBuffer, dN, rN, fN) : ON.indexBuffer ? NN.drawIndexed(dN[rN], dN[rN + 1], dN[rN + 2], 0, 0) : NN.draw(dN[rN], dN[rN + 1], dN[rN + 2], 0)
    }
    VN && (VN.stale = uN)
  }
  keep(NN, nN, eN) {
    NN.recorded = !0, NN.pipelineKey = nN.pipelineKey, NN.materialGroup = nN.material.bindGroup, NN.vertexBuffers.length = 0, NN.vertexBuffers.push(...nN.vertexBuffers), NN.vertexOffsets = nN.vertexOffsets, NN.indexBuffer = nN.indexBuffer, NN.indexFormat = nN.indexFormat;
    for (const tN of nN.vertexBuffers) eN.add(tN);
    nN.indexBuffer && eN.add(nN.indexBuffer), eN.add(nN.material.buffer);
    for (const tN of nN.material.bound) tN && eN.add(tN)
  }
  createRecord(NN) {
    let nN = this.freeSlots.pop();
    return void 0 === nN && (nN = this.slotCount++, this.grow()), {
      unit: NN,
      slot: nN,
      Bx: void 0 !== (0, VH.m)(NN.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.Bx.stale = !0), 5 * this.slotCount > this.args.length) {
      const NN = new Uint32Array(2 * this.args.length);
      NN.set(this.args), this.args = NN, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function HH(NN, nN, eN, tN, ON) {
  const VN = eN[tN + 1],
    uN = ON.data;
  for (let KN = 0; KN < ON.count; KN++) {
    const ON = Math.min(uN[2 * KN], VN),
      HN = Math.min(uN[2 * KN + 1], VN - ON);
    0 !== HN && (nN ? NN.drawIndexed(eN[tN], HN, eN[tN + 2], 0, ON) : NN.draw(eN[tN], HN, eN[tN + 2], ON))
  }
}

function FH(NN, nN) {
  if (NN.pipelineKey !== nN.pipelineKey || NN.materialGroup !== nN.material.bindGroup || NN.indexBuffer !== nN.indexBuffer || NN.indexFormat !== nN.indexFormat || NN.vertexOffsets !== nN.vertexOffsets || NN.vertexBuffers.length !== nN.vertexBuffers.length) return !1;
  for (let eN = 0; eN < NN.vertexBuffers.length; eN++)
    if (NN.vertexBuffers[eN] !== nN.vertexBuffers[eN]) return !1;
  return !0
}

function fH(NN, nN) {
  return Fu(NN.draw, nN.draw)
}

function rH(NN, nN, eN) {
  if (NN.gpuVersion === nN.gpuBuffersVersion) return !0;
  let tN;
  do {
    if (tN = nN.gpuBuffersVersion, !dH(NN, nN, eN)) return !1
  } while (nN.gpuBuffersVersion !== tN);
  return NN.gpuVersion = tN, NN.fitInstances = 0, !0
}

function dH(NN, nN, eN) {
  let tN = null;
  for (let VN = 0; VN < NN.slotData.length; VN++) {
    var ON;
    const uN = NN.slotData[VN],
      KN = uN ? nN.gpuBuffer(uN) : eN;
    if (!KN) return !1;
    uN && NN.layout.instanceEnds[VN] < 0 && nN.cover(uN, Number.POSITIVE_INFINITY), NN.buffers[VN] = KN;
    const HN = NN.PU[VN] + (uN ? nN.gpuOffset(uN) : 0);
    HN !== (null !== (ON = tN) && void 0 !== ON ? ON : NN.offsets)[VN] && (tN ??= NN.offsets.slice(), tN[VN] = HN), NN.ends[VN] = uN ? nN.gpuEnd(uN) : KN.size
  }
  return tN && (NN.offsets = tN), !0
}

function LH(NN, nN, eN, tN) {
  if (nN <= NN.fitInstances) return null;
  const {
    layout: ON,
    ends: VN,
    offsets: uN,
    slotData: KN,
    PU: HN
  } = NN;
  let FN = !1;
  for (let fN = 0; fN < ON.buffers.length; fN++) {
    const NN = ON.instanceEnds[fN];
    if (NN < 0) continue;
    const tN = (nN - 1) * ON.buffers[fN].arrayStride + NN;
    if (VN[fN] - uN[fN] < tN) return {
      index: fN,
      needed: tN
    };
    const rN = KN[fN];
    rN && eN.cover(rN, HN[fN] + tN) && (FN = !0)
  }
  return FN && rH(NN, eN, tN), NN.fitInstances = nN, null
}
var BH = eN(42032),
  jH = eN(42061);
const TH = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  hH = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  RH = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  XH = "atlasIdxIn",
  YH = `((vertexInputs.aPackedLightLevels >> 16u) | ${Cn.b.placed}u)`,
  gH = "u32(vertexInputs.aShaderPackItem.x)",
  JH = `${Cn.b.lifeform}u`;

function iH(NN) {
  return "item" === NN.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const wH = "bloxdSpEnchant",
  ZH = "floor(finalWorld[3].xyz)";

function bH(NN, nN, eN) {
  return "placed" === nN.kind && NN.reads[eN].includes("bloxdFragmentBlockPosition")
}

function GH(NN, nN) {
  let [eN, tN] = NN;
  return eN === nN.point && tN === nN.code
}

function sH(NN, nN) {
  var eN;
  return null === (eN = NN.find((NN => NN[nN]))) || void 0 === eN ? void 0 : eN[nN]
}

function cH(NN, nN) {
  const eN = sH(NN, "texture"),
    tN = sH(NN, "enchantTier"),
    ON = sH(NN, "glow"),
    VN = sH(NN, "overlay"),
    uN = VN ? nN.filter((NN => GH(NN, VN))).length : 0;
  return VN && 1 === uN ? {
    texture: eN,
    overlay: VN,
    enchantTier: tN,
    glow: ON
  } : {
    texture: eN,
    enchantTier: tN,
    glow: ON
  }
}

function oH(NN) {
  if ("item" === NN.kind) {
    return {
      vertexFlags: `(${gH} & 0xffffu)`,
      varying: "vPackItem",
      value: gH,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return NN.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: YH,
    varying: "vPackFlags",
    value: YH,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function yH(NN) {
  return "lifeform" === NN.kind ? JH : "0u"
}

function CH(NN) {
  return !!NN.BLOXD_PLUGIN_ENCHANTMENT
}

function MH(NN, nN) {
  const {
    enchantTier: eN
  } = nN;
  return eN && CH(nN.defines) && "lifeform" === nN.kind && kH(NN, "enchantTier") ? eN : null
}

function DH(NN, nN) {
  return CH(nN.defines) && kH(NN, "enchantSpeed")
}

function pH(NN) {
  const {
    overlay: nN,
    defines: eN
  } = NN;
  if (!nN || !eN.DIFFUSE) return null;
  const tN = eN.VERTEXCOLOR || eN.INSTANCESCOLOR && eN.INSTANCES;
  return `vec4f(${nN.colour}.rgb * uniforms.vDiffuseInfos.y${tN?" * fragmentInputs.vColor.rgb":""}, ${nN.colour}.a)`
}
const vH = "fragmentInputs.vPackTexture";

function IH(NN) {
  const {
    atlas: nN,
    defines: eN,
    texture: tN
  } = NN;
  if (nN || !eN.DIFFUSE) return null;
  if (tN) return {
    texture: "diffuseSampler",
    ...tN
  };
  const ON = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===eN.DIFFUSEDIRECTUV?"vMainUV1":2===eN.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== NN.kind) return ON;
  if (!eN.BLOXD_PLUGIN_ANIMATED) return {
    ...ON,
    id: vH
  };
  const VN = JN.e.WGSL,
    uN = (0, JN.Db)(VN, "uAnimStatesNum"),
    KN = (0, JN.kb)(VN, (0, BH.d)(VN), uN),
    HN = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${uN})`,
    layers: [KN],
    uv: `vec2f(${HN}.x, ${HN}.y * ${uN} - ${KN})`,
    levelUv: HN,
    id: vH
  }
}

function SH(NN, nN) {
  return "box" === nN.kind && !!NN.hooks.surface && null !== IH(nN)
}

function kH(NN, nN) {
  return NN.reads.fragment.includes(nN)
}

function UH(NN) {
  return !!NN.BLOXD_LIGHTING && !NN.BLOXD_UNLIT
}

function QH(NN, nN, eN, tN) {
  const ON = NN.filter((NN => {
    let [eN, tN] = NN;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === eN && tN === nN
  }));
  if (1 !== ON.length) throw new Error(`A model program for shader packs has ${0===ON.length?"no":"more than one"} ${tN} code before fog (lite/modelShaderPack.ts)`);
  return NN.map((NN => NN === ON[0] ? [NN[0], eN] : NN))
}

function lH(NN, nN, eN, tN) {
  const {
    hooks: ON
  } = NN, {
    kind: VN,
    defines: uN
  } = nN, KN = [...eN];
  var HN;
  nN.atlas && ON.surface && KN.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", zt(XH)]), "item" === VN && KN.push(["CUSTOM_VERTEX_DEFINITIONS", (0, JN.i)(JN.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), SH(NN, nN) && KN.push(["CUSTOM_VERTEX_DEFINITIONS", (0, JN.i)(JN.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (HN = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Et}[min(u32(${HN}) - 1u, arrayLength(&${Et}) - 1u)], ${HN} > 0.5);\n`)]);
  const FN = oH(nN);
  FN && (ON.surface || ON.light) && KN.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${FN.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${FN.varying} = ${FN.value};`]);
  let fN = tN;
  if (bH(NN, nN, "fragment") && (KN.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${ZH});`]), fN = [...fN, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), kH(NN, "localPosition") && KN.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${iH(nN)};`]), CH(uN) && ON.surface) {
    DH(NN, nN) && KN.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const eN = MH(NN, nN);
    eN && KN.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${eN});`]);
    const tN = (0, JN.rb)(JN.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    fN = [...QH(fN, (0, jH.j)(JN.e.WGSL), tN, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, jH.b)(wH)]]
  }
  const {
    overlay: rN
  } = nN;
  rN && pH(nN) && ON.surface && (fN = fN.filter((NN => !GH(NN, rN))));
  const dN = ON.light ? function(NN) {
    return "placed" === NN.kind ? {
      name: "terrain",
      engine: (0, se.T)(JN.e.WGSL),
      pack: (0, se.jb)(JN.e.WGSL)
    } : NN.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, se.L)(JN.e.WGSL),
      pack: (0, se.db)(JN.e.WGSL)
    } : null
  }(nN) : null;
  if (dN && (fN = QH(fN, dN.engine, dN.pack, `${dN.name} light`), "placed" !== VN && UH(uN))) {
    const NN = uN.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, JN.Db)(JN.e.WGSL, "uEntityLightLevels") : (0, JN.Lb)(JN.e.WGSL, "aLightLevels");
    KN.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${se.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, se.gb)(JN.e.WGSL, NN)])
  }
  return {
    vertexCode: KN,
    fragmentCode: fN
  }
}

function xH(NN, nN, eN, tN) {
  return St(NN, nN, eN, tN, "model")
}
const aH = "\t@builtin(position) position: vec4f,\n";

function PH(NN, nN) {
  const eN = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(NN)[0];
  return `${eN}${nN}${NN.slice(eN.length)}`
}

function EH(NN, nN, eN) {
  let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: ON
  } = nN, VN = Ut(nN, tN), {
    kind: uN,
    defines: KN
  } = eN, HN = function(NN, nN) {
    var eN, tN, ON, VN;
    const {
      defines: uN
    } = nN, KN = oH(nN), HN = !!uN.FOG, FN = CH(uN), fN = null !== (eN = null === KN || void 0 === KN ? void 0 : KN.enchantTier) && void 0 !== eN ? eN : MH(NN, nN) ? "fragmentInputs.vPackEnchantTier" : "0u", rN = "lifeform" === nN.kind && !uN.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (tN = null === KN || void 0 === KN ? void 0 : KN.vertexFlags) && void 0 !== tN ? tN : yH(nN),
      vertexLocalPosition: iH(nN),
      flags: null !== (ON = null === KN || void 0 === KN ? void 0 : KN.flags) && void 0 !== ON ? ON : yH(nN),
      normal: "normalW",
      alpha: rN ? "alpha * baseColor.a" : "alpha",
      alphaOut: rN ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: HN ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: HN ? "1.0 - fog" : "0.0",
      enchantTier: fN,
      enchantColour: FN ? `${wH}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: DH(NN, nN) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: kH(NN, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: pH(nN),
      glow: null !== (VN = nN.glow) && void 0 !== VN ? VN : null
    }
  }(nN, eN), FN = NN.material.slots.has("uAnimDataPerTex"), fN = NN.textures.filter((NN => /^textureAtlas\d+$/.test(NN.name))).length, rN = eN.atlas && fN > 0 ? {
    count: fN,
    layers: eN.atlas.layers,
    width: eN.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: FN ? (nN, eN) => vO(nN, eN, function(NN) {
      const nN = NN.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        kr: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: NN => `uniforms.uAnimDataPerTex[${NN}]${nN}`
      }
    }(NN)) : null,
    ownLayer: FN && nN.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, dN = "placed" === uN ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", LN = null !== rN && void 0 !== rN ? rN : IH(eN), BN = function(NN, eN, tN) {
    let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const VN = `${lt(nN,eN)}${ie(nN.sky,tN,nN.stars)}${ON}${At(NN,nN.code)}`;
    return `${(0,pn.H)()}${VN}${pt}${dN}${nN.code}`
  };
  let {
    vertex: jN,
    fragment: TN
  } = NN;
  null !== rN && void 0 !== rN && rN.ownLayer && (jN = xH(jN, zt(XH).trim(), zt(XH, !0).trim(), "texture word"));
  const hN = eO(ON, HN);
  if (hN) {
    const NN = bH(nN, eN, "vertex") ? `\tbloxdSpCell = ${ZH};\n` : "";
    jN = xH(jN, TH, `${NN}${hN.slice(1)}${TH}`, "vertex")
  }
  const RN = `${ge(nN.sky,"input.position.xy")}${xt(nN,VN,function(NN,nN){return nN.TWOSIDEDLIGHTING?NN:`select(-(${NN}), ${NN}, fragmentInputs.frontFacing)`}(HN.normal,KN),HN.flags)}${tO(ON,nN.strict,nN.program,LN,HN)}`;
  RN && (TN = xH(TN, hH, `${RN.slice(1)}${hH}`, "surface")), VN && nN.sunShadow && !KN.TWOSIDEDLIGHTING && (TN = xH(TN, aH, `${aH}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const XN = uO(ON);
  if (XN) {
    const NN = VO(ON, UH(KN), !0, HN);
    TN = xH(TN, RH, `${NN}${XN.slice(1)}${RH}`, "light")
  }
  const YN = SH(nN, eN) ? Wt : "";
  return {
    ...NN,
    vertex: PH(jN, BN(rN, !1, !1, YN)),
    fragment: PH(TN, BN(LN, VN, !0))
  }
}
class mH {
  constructor(NN, nN) {
    this.resources = NN, this.epoch = nN, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const NN of this.instances.values()) NN.released = !0, this.resources.destroyBuffer(NN.buffer);
    this.instances.clear()
  }
}

function WH(NN) {
  return NN.failed && null !== NN.packGroup
}
class zH {
  constructor(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new OH,
      ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new eH;
    this.device = NN, this.resources = nN, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.leN = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Ku, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new cu((NN => this.modelSlot(NN).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Mn.b)("Lite: "), this.renderStates = new wu(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (NN, nN) => this.keepSteady(NN, nN), this.lists = void 0, this.slotCount = 0, this.leN = tN, this.modelMeshes = ON, this.lists = new Hu(ON, tN, this, this.warnOnce), this.earthSkyDraws = new lK(this, NN, nN), this.drawDefines = new Yu(nN, this.warnOnce, ((NN, nN, eN) => this.programWithModel(NN, nN, eN)), WH), this.vertexLayouts = new Mu(nN, NN.limits, this.warnOnce), this.sceneLayout = wn(NN), this.frameLayout = NN.createBindGroupLayout({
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
    }), this.frameBuffer = NN.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new zK(NN, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = NN.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new KH(NN, new zK(NN, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (NN, nN, eN) => this.pipelineFor(NN, nN, eN),
      pipelineCompiling: (NN, nN) => !NN.program.failed && !1 !== this.pipelines.get(`${NN.pipelineKey}|${nN}`),
      sceneGroup: NN => {
        const nN = eN(NN);
        return nN || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), nN
      }
    }), nN.onDestroy = NN => {
      this.thinBundle.resourceDestroyed(NN)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const ON = {
      order: NN,
      isTransparent: nN,
      _direct: !nN,
      bind: (NN, nN) => this.createBinding(ON, nN, eN, tN)
    };
    return ON
  }
  get pipelinesCompiling() {
    var NN;
    return this.compiling + (null !== (NN = this.skyCells) && void 0 !== NN && NN.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(NN) {
    var nN;
    null === (nN = this.earthSkyDraws.earthSkyLut) || void 0 === nN || nN.encode(NN)
  }
  prepare(NN, nN, eN) {
    var tN, ON, VN;
    let uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = nN, this.drawDefines.view = nN, this.thinBundle.QG(), this.writeFrameUniforms();
    const KN = null !== (tN = null === uN || void 0 === uN ? void 0 : uN.defineFor("model")) && void 0 !== tN ? tN : 0;
    this.drawDefines.modelPackVariant = KN, this.earthSkyDraws.skyPackVariant = null !== (ON = null === uN || void 0 === uN ? void 0 : uN.defineFor("sky")) && void 0 !== ON ? ON : 0, !uN || 0 === KN && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new UK(this.device, uN.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(uN, nN.eye, uN.NT()), this.refreshSkyPackGroups()), (0 !== (null !== (VN = null === uN || void 0 === uN ? void 0 : uN.skyCellsCodeId()) && void 0 !== VN ? VN : 0) || this.skyCells) && (this.skyCells ??= new mK(this.device), this.skyCells.update(uN)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const HN = NN.activeCamera;
    this.leN.select(HN, this.keepSteadyBase), this.modelMeshes.select(HN, nN), this.lists.collect(NN), eN && this.earthSkyDraws.pushEarthSky(eN, NN.iblIntensity), this.thinBundle.Dr(), this.uploadMeshSlots()
  }
  pushDraws(NN, nN, eN, tN, ON, VN) {
    let uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const KN = VN.length;
    for (let HN = 0; HN < eN; HN++) {
      const eN = nN[HN];
      let KN = this.retainedDraw(NN, eN, tN, ON);
      if (void 0 === KN && (KN = this.drawFor(NN, eN, tN, ON), this.retain(eN, KN)), KN) {
        const NN = eN.owner,
          nN = uN ? uN[HN] : -1;
        KN.slotOffset = nN < 0 ? this.writeMeshSlot(NN.getWorldMatrix().m, NN.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[nN], 16 * nN), VN.push(KN)
      }
    }
    return VN.length - KN
  }
  bundleDraws(NN, nN, eN) {
    let tN = 0;
    for (const ON of nN) {
      let nN = this.retainedDraw(NN, ON, eN, !1);
      const VN = void 0 !== nN;
      if (void 0 === nN && (nN = this.drawFor(NN, ON, eN, !1), this.retain(ON, nN)), nN) {
        const NN = ON.owner,
          eN = this.thinBundle.add(ON, nN, NN.getWorldMatrix().m, NN.visibility);
        VN && this.steadyFrom(ON, nN, eN), tN++
      }
    }
    return tN
  }
  steadyFrom(NN, nN, eN) {
    const tN = NN.owner,
      ON = this.leN.base(tN),
      VN = tN.material,
      {
        drawState: uN,
        instance: KN
      } = nN.inputs.retained;
    if (!ON || !VN || 1 !== NN.parts.materials.length || AK(NN) !== VN) return;
    const HN = ON.steady ??= {
      unit: NN,
      material: VN,
      visibility: 1,
      draw: nN,
      record: eN,
      drawState: uN,
      instance: KN,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    HN.unit = NN, HN.material = VN, HN.visibility = tN.visibility, HN.draw = nN, HN.record = eN, HN.drawState = uN, HN.instance = KN, HN.bindGroup = KN.bindGroup, HN.gpuVersion = this.resources.gpuBuffersVersion, HN.fitInstances = nN.inputs.fitInstances, HN.worldFlag = tN.getWorldMatrix().updateFlag, HN.handedFrame = this.frame
  }
  keepSteady(NN, nN) {
    const eN = NN.steady;
    if (eN.handedFrame !== this.frame - 1 || (this.frame + eN.phase) % 8 === 0) return !1;
    const tN = NN.mesh,
      {
        unit: ON,
        draw: VN,
        instance: uN,
        drawState: KN
      } = eN,
      HN = tN.forcedInstanceCount || tN.WeN;
    if (!tN.isVisible || tN.dfN || tN.visibility !== eN.visibility || 0 === (tN.layerMask & nN.layerMask) || tN.material !== eN.material || 0 !== tN.renderingGroupId || tN.hasVertexAlpha || !this.drawDefines.definesHold(KN, ON, KN.instancing) || eN.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(VN.inputs, ON, KN.instancing, VN.program) || VN.program.failed || uN.released || HN <= 0 || HN > eN.fitInstances) return !1;
    if (uN.frame !== this.frame && this.bindMaterial(uN, this.modelUniforms.refreshModelUniforms(tN.UW(), uN, uN.model, this.view)), !uN.bindable || uN.bindGroup !== eN.bindGroup) return !1;
    const FN = tN.computeWorldMatrix(),
      fN = FN.updateFlag !== eN.worldFlag;
    return eN.worldFlag = FN.updateFlag, VN.instances = HN, this.thinBundle.addAgain(eN.record, VN, fN ? FN.m : null, eN.visibility), eN.handedFrame = this.frame, this.leN.drawn++, !0
  }
  retainedDraw(NN, nN, eN, tN) {
    const ON = this.inputs.get(nN),
      VN = null === ON || void 0 === ON ? void 0 : ON.retained;
    if (!ON || !VN) return;
    const {
      drawState: uN,
      program: KN,
      instance: HN,
      instancing: FN
    } = VN, fN = nN.owner;
    if (Lu(fN) !== FN) return;
    const rN = this.instanceCount(fN, FN);
    if (rN <= 0) return null;
    if (HN.released || KN.failed || uN.program !== KN || !this.drawDefines.programCurrent(uN, nN, FN, eN) || !this.inputsStamped(ON, nN, FN, KN) || fN.isUnIndexed !== VN.unIndexed || this.indexKey(nN) !== VN.indexData) return;
    if (VN.indexBuffer && VN.gpuVersion !== this.resources.gpuBuffersVersion) {
      const NN = this.resources.gpuBuffer(VN.indexData);
      if (!NN) return;
      VN.indexBuffer = NN, VN.gpuVersion = this.resources.gpuBuffersVersion
    }
    let dN = !1;
    if (HN.frame !== this.frame && (dN = this.modelUniforms.refreshModelUniforms(NN, HN, HN.model, this.view)), !this.bindMaterial(HN, dN) || !this.withGpuBuffers(ON) || !this.instanceBuffersFit(fN.name, ON, rN)) return null;
    const LN = this.makeDraw(KN, ON, this.renderStates.renderState(uN.model, fN, tN, ON.state), HN, rN);
    return this.setRange(LN, nN, VN.indexBuffer, VN.indexData), LN
  }
  retain(NN, nN) {
    const eN = this.drawDefines.drawStates.get(NN);
    if (!nN || !eN || eN.program !== nN.program) {
      const nN = this.inputs.get(NN);
      return void(nN && (nN.retained = null))
    }
    const tN = NN.owner,
      ON = eN.instancing,
      VN = this.indexKey(NN),
      uN = nN.inputs.retained;
    uN ? (uN.drawState = eN, uN.instancing = ON, uN.program = nN.program, uN.instance = nN.material, uN.indexData = VN, uN.unIndexed = tN.isUnIndexed, uN.indexBuffer = nN.indexBuffer, uN.gpuVersion = this.resources.gpuBuffersVersion) : nN.inputs.retained = {
      drawState: eN,
      instancing: ON,
      program: nN.program,
      instance: nN.material,
      indexData: VN,
      unIndexed: tN.isUnIndexed,
      indexBuffer: nN.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(NN, nN, eN, tN) {
    const ON = nN.owner,
      VN = AK(nN);
    if (!VN) return null;
    const uN = VN.getClassName();
    let KN = null;
    if (function(NN) {
        return "LinesMesh" === NN.getClassName()
      }(ON)) {
      if (! function(NN) {
          return "ShaderMaterial" === NN.getClassName() && "color" === NN.shaderPath
        }(VN)) return this.warnOnce(`lines:${uN}`, `A LinesMesh with a ${uN} is not drawn yet (${VN.name})`), null;
      KN = ON
    } else if ("StandardMaterial" !== uN && "LiteMaterial" !== uN) return this.warnOnce(`class:${uN}`, `${uN} is not drawn yet (${VN.name})`), null;
    const HN = Lu(ON),
      FN = this.instanceCount(ON, HN);
    if (FN <= 0) return null;
    const fN = KN ? this.lineProgramFor(ON, eN, HN) : this.drawDefines.programFor(NN, nN, VN, eN, HN);
    if (!fN || fN.failed) return null;
    const rN = KN ? null : this.drawDefines.drawStates.get(nN).model,
      dN = rN ? this.modelInstance(rN, fN) : this.materialInstance(ON, fN);
    let LN = !1;
    if (dN.frame !== this.frame && (KN ? RN(dN.ubo, KN) : LN = this.modelUniforms.refreshModelUniforms(NN, dN, dN.model, this.view)), !this.bindMaterial(dN, LN)) return null;
    const BN = this.meshInputs(nN, fN, HN);
    if (!BN || !this.instanceBuffersFit(ON.name, BN, FN)) return null;
    const jN = this.indexKey(nN);
    let TN = null;
    if (jN && !ON.isUnIndexed && (TN = this.resources.gpuBuffer(jN), !TN)) return null;
    const hN = this.renderStates.renderState(null !== rN && void 0 !== rN ? rN : VN, ON, tN, BN.state, KN ? "line-list" : "triangle-list"),
      XN = this.makeDraw(fN, BN, hN, dN, FN);
    return this.setRange(XN, nN, TN, jN), XN
  }
  indexKey(NN) {
    const nN = Ru(NN);
    return nN ? this.resources.modelIndex(nN) : null
  }
  setRange(NN, nN, eN, tN) {
    eN && (NN.indexBuffer = eN, NN.indexFormat = this.resources.indexFormat(tN));
    const ON = 4 * nN.range + (eN ? 0 : 2);
    NN.unit = nN, NN.first = nN.parts.bT[ON], NN.count = nN.parts.bT[ON + 1]
  }
  makeDraw(NN, nN, eN, tN, ON) {
    nN.state !== eN && (nN.state = eN, nN.pipelineKey = `${NN.id}|${nN.layout.key}|${eN.key}`, nN.pipeline = null);
    const VN = nN.draw ??= {
      program: NN,
      inputs: nN,
      pipelineKey: "",
      layout: nN.layout,
      state: eN,
      material: tN,
      slotOffset: 0,
      vertexBuffers: nN.buffers,
      vertexOffsets: nN.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: ON,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return VN.program = NN, VN.pipelineKey = nN.pipelineKey, VN.state = eN, VN.material = tN, VN.vertexOffsets = nN.offsets, VN.indexBuffer = null, VN.instances = ON, VN
  }
  instanceCount(NN, nN) {
    switch (nN) {
      case "thin":
        return NN.forcedInstanceCount || NN.WeN;
      case "instanced":
        return this.prepareInstances(NN);
      case "none":
        return 1
    }
  }
  prepareInstances(NN) {
    const nN = function(NN, nN) {
      const eN = nN._userInstancedBuffersStorage,
        tN = NN.batchUploads.get(nN);
      if (tN) {
        var ON;
        if (tN.layout === (null !== (ON = null === eN || void 0 === eN ? void 0 : eN.interleavedKinds) && void 0 !== ON ? ON : null)) return tN;
        tN.release()
      }
      return new Ln(NN, nN, eN)
    }(this.resources, NN);
    return nN.frame !== this.frame && nN.pack(NN, this.modelMeshes.instanceBatch(NN), this.modelMeshes.worlds, this.frame), nN.count
  }
  programWithModel(NN, nN, eN) {
    const tN = this.modelSlot(NN),
      ON = gu(tN, NN, eN),
      VN = this.drawDefines.modelPackKind(NN),
      uN = VN ? function(NN, nN, eN, tN) {
        const ON = (0, ZN.u)(NN, iN.g.name),
          VN = [];
        for (const {
            feature: HN,
            state: FN,
            active: fN
          }
          of NN.features) {
          var uN, KN;
          const NN = fN ? null === (uN = (KN = (0, Dn.f)(HN)).cB) || void 0 === uN ? void 0 : uN.call(KN, FN) : void 0;
          NN && VN.push(NN)
        }
        return {
          kind: nN,
          atlas: null !== ON && void 0 !== ON && ON.active ? (0, iN.b)(ON.state) : null,
          defines: eN,
          ...cH(VN, tN)
        }
      }(NN, VN, nN, tN.fragmentCode) : null;
    if (uN && function(NN) {
        const nN = NN.defines;
        return (null === NN.atlas || !!nN.DIFFUSE && 1 === nN.DIFFUSEDIRECTUV) && !!nN.NORMAL && !nN.REFLECTION && !nN.EMISSIVEASILLUMINATION && !nN.LINKEMISSIVEWITHDIFFUSE
      }(uN)) {
      const eN = this.modelPackProgram(NN, nN, `${ON}#${VN}#sp${this.drawDefines.modelPackVariant}`, tN, uN);
      if (eN && !eN.failed) return eN
    }
    return this.programOnce(ON, "standard", null, `a program for ${NN.name}`, (() => jV({
      defines: ju(nN),
      vertexCode: tN.vertexCode,
      fragmentCode: tN.fragmentCode,
      pluginUniforms: tN.pluginUniforms
    })))
  }
  programOnce(NN, nN, eN, tN, ON) {
    const VN = this.programs.get(NN);
    if (VN || this.unbuildable.has(NN)) return null !== VN && void 0 !== VN ? VN : null;
    let uN;
    try {
      uN = ON()
    } catch (KN) {
      return this.unbuildable.add(NN), this.warnOnce(`build:${NN}`, `could not build ${tN}: ${String(KN)}`), null
    }
    return this.createProgram(NN, uN, nN, eN)
  }
  refreshSkyPackGroups() {
    const NN = this.shaderPackSky;
    if (!NN || NN.version === this.packSkyVersion) return;
    this.packSkyVersion = NN.version;
    let nN = !1;
    for (const eN of this.programs.values()) {
      const NN = eN.packParts;
      null !== NN && void 0 !== NN && NN.sky && (eN.packGroup = this.packInputs.bindGroupFor(null, NN.sunShadow, null, NN.sky, NN.noise, NN.cells), nN = !0)
    }
    nN && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(NN, nN, eN, tN, ON) {
    const VN = this.drawDefines.modelPackVariant,
      uN = {
        depth: !1,
        sunShadow: pK(VN, !!this.sunShadow),
        sky: vK(VN),
        noise: IK(VN),
        cells: SK(VN)
      };
    return this.programOnce(eN, `standard-sp${VN}`, uN, `a shader pack program for ${NN.name}, which draws without the pack`, (() => {
      const NN = function(NN) {
          return (0, vn.d)(NN, "model")
        }(VN),
        eN = lH(NN, ON, tN.vertexCode, tN.fragmentCode);
      return EH(jV({
        defines: ju(nN),
        ...eN,
        pluginUniforms: tN.pluginUniforms
      }), NN, ON, !!this.sunShadow)
    }))
  }
  lineProgramFor(NN, nN, eN) {
    const tN = hN(NN, eN, nN, this.view);
    let ON = this.linePrograms.get(tN);
    var VN;
    return ON || (ON = this.createProgram(`lines#${tN}`, (VN = function(NN) {
      const nN = new Map;
      for (let eN = 0; eN < FN.length; eN++) NN & 1 << eN && nN.set(FN[eN], !0);
      return nN
    }(tN), XV({
      defines: VN,
      vertex: hV,
      fragment: RV,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(tN, ON)), ON
  }
  createProgram(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const ON = this.nextProgramId++,
      VN = `${eN}-${ON}`,
      uN = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      KN = [{
        binding: 0,
        visibility: uN,
        buffer: {
          type: "uniform"
        }
      }];
    for (const fN of nN.textures) KN.push({
      binding: fN.binding,
      visibility: uN,
      texture: {
        viewDimension: fN.dimension
      }
    }), KN.push({
      binding: fN.samplerBinding,
      visibility: uN,
      sampler: {}
    });
    const HN = this.device.createBindGroupLayout({
        label: VN,
        entries: KN
      }),
      FN = {
        key: NN,
        id: ON,
        kind: eN,
        program: nN,
        vertex: this.device.createShaderModule({
          label: `${VN}-vertex`,
          code: nN.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${VN}-fragment`,
          code: nN.fragment
        }),
        materialLayout: HN,
        pipelineLayout: this.device.createPipelineLayout({
          label: VN,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, HN, ...tN ? [MK(this.device, tN)] : []]
        }),
        packGroup: tN ? this.packInputs.bindGroupFor(null, tN.sunShadow, null, tN.sky, tN.noise, tN.cells) : null,
        packParts: tN,
        failed: !1
      };
    return this.programs.set(NN, FN), FN
  }
  writeFrameUniforms() {
    const NN = this.frameUniforms;
    su(this.view, NN), this.device.queue.writeBuffer(this.frameBuffer, 0, NN)
  }
  materialInstance(NN, nN) {
    let eN = this.materials.get(NN);
    if (!eN) {
      const nN = new Map;
      this.materials.set(NN, nN);
      const {
        resources: tN,
        materials: ON
      } = this;
      NN.xW.addOnce((() => {
        for (const NN of nN.values()) NN.released = !0, tN.destroyBuffer(NN.buffer);
        ON.delete(NN)
      })), eN = nN
    }
    let tN = eN.get(nN.key);
    return tN || (tN = this.newMaterialInstance(NN, null, nN), eN.set(nN.key, tN)), tN
  }
  modelInstance(NN, nN) {
    const eN = this.modelSlot(NN);
    let tN = eN.instances.get(nN.key);
    return tN || (tN = this.newMaterialInstance(NN, NN, nN), eN.instances.set(nN.key, tN)), tN
  }
  modelSlot(NN) {
    var nN;
    let eN = NN.gpu[GN.c.lite];
    return (null === (nN = eN) || void 0 === nN ? void 0 : nN.epoch) !== this.resources.epoch && (eN = new mH(this.resources, this.resources.epoch), NN.gpu[GN.c.lite] = eN), eN
  }
  newMaterialInstance(NN, nN, eN) {
    const tN = eN.program.material.floats,
      ON = new Float32Array(tN),
      VN = new Map;
    return {
      owner: NN,
      model: nN,
      program: eN,
      data: ON,
      uploaded: new Float32Array(tN).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${NN.name}-uniforms`,
        size: Math.max(16, 4 * tN),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: VN,
      ubo: new Gu(eN.program.material.slots, ON, VN),
      bindGroup: null,
      bound: new Array(2 * eN.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(NN) {
    const {
      data: nN,
      uploaded: eN
    } = NN;
    for (let tN = 0; tN < nN.length; tN++)
      if (nN[tN] !== eN[tN]) return eN.set(nN), void this.device.queue.writeBuffer(NN.buffer, 0, nN)
  }
  bindMaterial(NN, nN) {
    return NN.frame !== this.frame && (NN.frame = this.frame, nN || this.uploadIfChanged(NN), NN.bindable = this.bindTextures(NN)), NN.bindable
  }
  bindTextures(NN) {
    const {
      program: nN,
      bound: eN
    } = NN, tN = nN.program.textures;
    let ON = !NN.bindGroup,
      VN = !0;
    for (let uN = 0; uN < tN.length; uN++) {
      const nN = NN.textures.get(tN[uN].name),
        KN = nN ? this.resources.boundTexture(nN) : null;
      KN ? eN[2 * uN] === KN.view && eN[2 * uN + 1] === KN.sampler || (eN[2 * uN] = KN.view, eN[2 * uN + 1] = KN.sampler, ON = !0) : (nN || NN.ubo.expected.has(tN[uN].name) || this.warnOnce(`texture:${NN.owner.name}:${tN[uN].name}`, `${NN.owner.name} has no ${tN[uN].name}`), VN = !1)
    }
    if (!VN) return ON && (NN.bindGroup = null), !1;
    if (ON) {
      const ON = [{
        binding: 0,
        resource: {
          buffer: NN.buffer
        }
      }];
      for (let NN = 0; NN < tN.length; NN++) ON.push({
        binding: tN[NN].binding,
        resource: eN[2 * NN]
      }), ON.push({
        binding: tN[NN].samplerBinding,
        resource: eN[2 * NN + 1]
      });
      NN.bindGroup = this.device.createBindGroup({
        label: `${NN.owner.name}-material`,
        layout: nN.materialLayout,
        entries: ON
      })
    }
    return !0
  }
  writeMeshSlot(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, NN, nN, eN), this.slotCount++ * mO
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(NN, nN, eN, tN, ON) {
    let VN = this.inputs.get(NN);
    if (!VN || VN.program !== tN || !Du(nN, VN, this.resources, ON)) {
      var uN;
      if (VN = null !== (uN = this.vertexLayouts.resolveInputs(nN, eN, tN, ON)) && void 0 !== uN ? uN : void 0, !VN) return null;
      this.inputs.set(NN, VN)
    }
    return this.withGpuBuffers(VN)
  }
  meshInputs(NN, nN, eN) {
    const tN = this.inputs.get(NN);
    if (tN && this.inputsStamped(tN, NN, eN, nN)) return this.withGpuBuffers(tN);
    const ON = NN.owner,
      VN = Ru(NN),
      uN = this.vertexInputs(NN, ON, ON.name, nN, VN);
    return uN && (uN.geometry = Xu(NN), uN.instanceLayout = this.drawDefines.instanceLayout(ON, eN)), uN
  }
  inputsStamped(NN, nN, eN, tN) {
    return function(NN, nN, eN, tN) {
      return NN.program === eN && NN.geometry === Xu(nN) && NN.instanceLayout === tN
    }(NN, nN, tN, this.drawDefines.instanceLayout(nN.owner, eN))
  }
  withGpuBuffers(NN) {
    return rH(NN, this.resources, this.zeroBuffer) ? NN : null
  }
  instanceBuffersFit(NN, nN, eN) {
    const tN = LH(nN, eN, this.resources, this.zeroBuffer);
    if (tN) {
      const ON = nN.ends[tN.index] - nN.offsets[tN.index] + nN.PU[tN.index];
      return this.warnOnce(`overrun:${NN}`, `${NN} draws ${eN} instances from a ${ON}-byte buffer (${tN.needed} needed)`), !1
    }
    return !0
  }
  createBinding(NN, nN, eN, tN) {
    const ON = `${nN._colorFormat}|${nN._depthStencilFormat}|${nN._depthCompare}|${nN._sampleCount}`,
      VN = cn(this.device, nN);
    if (NN === this.skyLastRenderable) {
      let eN = null;
      return {
        renderable: NN,
        pipeline: VN,
        draw: NN => eN ? this.drawSky(NN, nN, ON, eN) : 0,
        update: NN => {
          eN = NN
        }
      }
    }
    return {
      renderable: NN,
      pipeline: VN,
      draw: NN => (tN ? tN.execute(NN, nN, ON) : 0) + this.drawList(NN, nN, ON, eN)
    }
  }
  drawSky(NN, nN, eN, tN) {
    const ON = this.skyCovered(nN, eN, tN),
      VN = ON ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      uN = VN.length > 0;
    if (uN) {
      var KN;
      const eN = (null !== (KN = nN._depthCompare) && void 0 !== KN ? KN : Zn).startsWith("greater") ? 0 : 1;
      NN.setViewport(0, 0, tN.targetWidth, tN.targetHeight, eN, eN)
    }
    const HN = ON ? this.earthSkyDraws.skyBodyCover.draw(NN, (tN => this.drawList(NN, nN, eN, tN))) : this.drawList(NN, nN, eN, VN);
    return uN && NN.setViewport(0, 0, tN.targetWidth, tN.targetHeight, 0, 1), HN
  }
  skyCovered(NN, nN, eN) {
    const tN = this.earthSkyDraws.skyBodyCover,
      ON = tN.needs.length > 0 && tN.fits(eN);
    if (!ON && !tN.aheadOn(eN)) return !1;
    for (const KN of this.lists.skyDraws) this.readyDraw(KN, NN, nN);
    let VN = ON;
    for (const KN of tN.needs) VN = null !== this.pipelineFor(KN, NN, nN) && VN;
    let uN = !0;
    for (const KN of tN.warms) uN = this.settledOn(KN, NN, nN) && uN;
    for (const KN of tN.dusk) uN = this.settledOn(KN, NN, nN) && uN;
    return tN.warmedOn(nN, uN), VN
  }
  settledOn(NN, nN, eN) {
    return null !== this.pipelineFor(NN, nN, eN) || NN.program.failed || !1 === this.pipelines.get(`${NN.pipelineKey}|${eN}`)
  }
  drawList(NN, nN, eN, tN) {
    let ON = 0;
    const VN = this.binder;
    VN.reset();
    for (const uN of tN) {
      const tN = this.readyDraw(uN, nN, eN);
      tN && (VN.bind(NN, tN, tN.inputs.pipeline, this.meshSlots.bindGroup, tN.slotOffset), tN.indexBuffer ? NN.drawIndexed(tN.count, tN.instances, tN.first, 0, 0) : NN.draw(tN.count, tN.instances, tN.first, 0), ON++)
    }
    return ON
  }
  awaitsCells(NN) {
    var nN;
    return !(null === (nN = NN.packParts) || void 0 === nN || !nN.cells) && ! function(NN) {
      var nN;
      return null !== (nN = PK.get(NN)) && void 0 !== nN && nN
    }(this.device)
  }
  readyDraw(NN, nN, eN) {
    const tN = NN.whileCompiling && this.readyDraw(NN.whileCompiling, nN, eN),
      ON = !!this.pipelineFor(NN, nN, eN) && (!NN.needs || !!this.pipelineFor(NN.needs, nN, eN));
    return NN.warms && this.pipelineFor(NN.warms, nN, eN), ON ? NN : tN
  }
  pipelineFor(NN, nN, eN) {
    var tN, ON;
    if (NN.program.failed) return null;
    const VN = this.awaitsCells(NN.program),
      uN = NN.inputs;
    if (uN.pipeline && uN.pipelineTarget === eN) return VN ? null : uN.pipeline;
    const KN = `${NN.pipelineKey}|${eN}`,
      HN = this.pipelines.get(KN);
    if (void 0 !== HN) return HN && (uN.pipeline = HN, uN.pipelineTarget = eN), VN ? null : HN || null;
    this.pipelines.set(KN, null);
    const {
      program: FN,
      layout: fN,
      state: rN
    } = NN;
    let dN;
    rN.canvasAlphaOne && (dN = {
      [jn]: 1
    }), rN.gateOpen && (dN = {
      ...dN,
      [sV]: 1
    });
    const LN = {
      label: `standard-${FN.id}`,
      layout: FN.pipelineLayout,
      vertex: {
        module: FN.vertex,
        entryPoint: "main",
        buffers: fN.buffers
      },
      fragment: Rn({
        module: FN.fragment,
        entryPoint: "main",
        constants: dN
      }, nN, rN.blend, rN.colourWrite, rN.blendAlpha),
      depthStencil: nN._depthStencilFormat ? {
        format: nN._depthStencilFormat,
        depthCompare: null !== (tN = null !== (ON = rN.depthCompare) && void 0 !== ON ? ON : nN._depthCompare) && void 0 !== tN ? tN : Zn,
        depthWriteEnabled: rN.depthWrite,
        depthBias: rN.depthBias,
        depthBiasSlopeScale: rN.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: nN._sampleCount
      },
      primitive: {
        topology: rN.topology,
        frontFace: rN.frontFace,
        cullMode: rN.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(LN).then((NN => {
      this.compiling--, this.pipelines.set(KN, NN)
    }), (NN => {
      this.compiling--, this.reportFailure(FN, KN, NN)
    })), null
  }
  forEachSunShadowCaster(NN) {
    const nN = this.caster,
      eN = (eN, tN, ON) => {
        const VN = eN.unit && function(NN) {
          const nN = NN.material.model;
          return null !== nN && (nN.lifeform || nN.item) && nN.castsSunShadow && "triangle-list" === NN.state.topology
        }(eN) ? Ru(eN.unit) : null;
        if (!VN) return;
        const uN = eN.unit.owner;
        switch (nN.geometry = VN, nN.skip = uN.noSunShadowVertices, nN.indexed = null !== eN.indexBuffer, nN.first = eN.first, nN.count = eN.count, nN.ar = tN, nN.worldAt = ON, nN.instances = null, nN.instanceCount = 1, nN.thin = !1, Lu(uN)) {
          case "thin": {
            const NN = uN._thinInstanceDataStorage.matrixData;
            if (!NN) return;
            nN.instances = NN, nN.instanceCount = Math.min(eN.instances, NN.length / 16), nN.thin = !0;
            break
          }
          case "instanced": {
            const NN = this.resources.batchUploads.get(uN);
            if (!NN || NN.frame !== this.frame || !this.writeBatchCasters(NN)) return;
            break
          }
        }
        NN(nN)
      };
    for (const tN of this.lists.opaqueDraws) eN(tN, this.meshSlots.data, tN.slotOffset / 4);
    this.thinBundle.forEachDrawn(eN)
  }
  writeBatchCasters(NN) {
    const {
      caster: nN
    } = this, eN = NN.packedMatrices, tN = NN.count;
    nN.instances = eN, nN.instanceCount = tN;
    let ON = -1;
    for (let VN = 0; VN < tN; VN++) {
      const nN = qH(NN.packedRowMesh(VN));
      nN && ON < 0 ? (this.casterWorlds.length < 16 * tN && (this.casterWorlds = new Float32Array(eN.length)), this.casterWorlds.set(eN.subarray(0, 16 * VN)), ON = VN) : !nN && ON >= 0 && (this.casterWorlds.set(eN.subarray(16 * VN, 16 * VN + 16), 16 * ON), ON++)
    }
    return ON >= 0 && (nN.instances = this.casterWorlds, nN.instanceCount = ON), nN.instanceCount > 0
  }
  async reportFailure(NN, nN, eN) {
    const tN = [];
    let ON = !0;
    for (const [VN, uN] of [
        ["vertex", NN.vertex],
        ["fragment", NN.fragment]
      ]) {
      const NN = await uN.getCompilationInfo();
      for (const nN of NN.messages) ON &&= "error" !== nN.type, tN.push(`${VN}:${nN.lineNum}:${nN.linePos} ${nN.type}: ${nN.message}`)
    }
    if (ON && !NN.packGroup) return this.pipelines.set(nN, !1), console.error(`Lite: pipeline ${nN} failed`, eN), void fn(this.device, "mesh", NN.kind, eN);
    NN.failed || (NN.failed = !0, console.error(`Lite: program ${NN.id} failed`, eN, tN.join("\n"), {
      program: NN.program,
      key: NN.key
    }), fn(this.device, "mesh", NN.kind, eN, ON ? null : tN[0]))
  }
}

function qH(NN) {
  var nN, eN;
  const tN = null === (nN = NN.r_) || void 0 === nN || null === (eN = nN.aShaderPackItem) || void 0 === eN ? void 0 : eN.x;
  return void 0 !== tN && 0 !== (tN & Cn.j)
}
var AH = eN(57940),
  NF = eN(57945),
  nF = eN(57953),
  eF = eN(57899);
const tF = [0, 3, 1, 4, 2, 5];

function OF(NN, nN, eN, tN, ON) {
  const VN = eN[0].width;
  try {
    return ON ? function(NN, nN, eN) {
      const tN = (0, eF.b)(NN, eN, eN, 6);
      for (let ON = 0; ON < 6; ON++)(0, eF.f)(NN, tN, ON, nN[tF[ON]], {
        invertY: !1
      });
      return tN.texture
    }(NN, eN, VN) : function(NN, nN, eN, tN) {
      const ON = NN.createTexture({
        label: "sink-cube",
        size: {
          width: eN,
          height: eN,
          depthOrArrayLayers: 6
        },
        format: tN,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let VN = 0; VN < 6; VN++) NN.queue.copyExternalImageToTexture({
        source: nN[tF[VN]]
      }, {
        texture: ON,
        origin: {
          x: 0,
          y: 0,
          z: VN
        }
      }, {
        width: eN,
        height: eN
      });
      return ON
    }(nN, eN, VN, 1 === tN ? "r8unorm" : "rgba8unorm")
  } finally {
    VF(eN)
  }
}

function VF(NN) {
  for (const nN of null !== NN && void 0 !== NN ? NN : []) null === nN || void 0 === nN || nN.close()
}
async function uF(NN) {
  const nN = [],
    eN = [];
  if (await Promise.all(NN.map(((NN, tN) => (nN[tN] = null, NN.then((NN => {
      nN[tN] = NN
    }), (NN => {
      eN.push(NN)
    })))))), eN.length > 0) throw VF(nN), eN[0];
  return nN
}
class KF {
  constructor(NN) {
    this.capacity = NN, this.starts = [], this.lengths = [], this.used = 0, NN > 0 && (this.starts.push(0), this.lengths.push(NN))
  }
  allocate(NN) {
    let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: eN,
      lengths: tN
    } = this;
    for (let ON = 0; ON < eN.length && eN[ON] + NN <= nN; ON++) {
      if (tN[ON] < NN) continue;
      const nN = eN[ON];
      return tN[ON] === NN ? (eN.splice(ON, 1), tN.splice(ON, 1)) : (eN[ON] += NN, tN[ON] -= NN), this.used += NN, nN
    }
    return -1
  }
  free(NN, nN) {
    this.used -= nN;
    const eN = Math.min(NN + nN, this.capacity);
    eN > NN && this.release(NN, eN - NN)
  }
  take(NN, nN) {
    const {
      starts: eN,
      lengths: tN
    } = this;
    let ON = eN.length - 1;
    for (; ON >= 0 && eN[ON] > NN;) ON--;
    if (ON < 0 || NN + nN > eN[ON] + tN[ON]) throw new Error(`RangeAllocator: [${NN}, ${NN+nN}) is not free`);
    const VN = eN[ON] + tN[ON];
    eN[ON] === NN ? VN === NN + nN ? (eN.splice(ON, 1), tN.splice(ON, 1)) : (eN[ON] = NN + nN, tN[ON] = VN - NN - nN) : (tN[ON] = NN - eN[ON], VN > NN + nN && (eN.splice(ON + 1, 0, NN + nN), tN.splice(ON + 1, 0, VN - NN - nN))), this.used += nN
  }
  grow(NN) {
    const nN = this.capacity;
    this.capacity = NN, this.release(nN, NN - nN)
  }
  truncate(NN) {
    const {
      starts: nN,
      lengths: eN
    } = this;
    for (let tN = nN.length - 1; tN >= 0 && nN[tN] + eN[tN] > NN; tN--) nN[tN] >= NN ? (nN.splice(tN, 1), eN.splice(tN, 1)) : eN[tN] = NN - nN[tN];
    this.capacity = NN
  }
  release(NN, nN) {
    const {
      starts: eN,
      lengths: tN
    } = this;
    let ON = 0,
      VN = eN.length;
    for (; ON < VN;) {
      const nN = ON + VN >> 1;
      eN[nN] < NN ? ON = nN + 1 : VN = nN
    }
    const uN = ON,
      KN = uN > 0 && eN[uN - 1] + tN[uN - 1] === NN,
      HN = uN < eN.length && NN + nN === eN[uN];
    KN && HN ? (tN[uN - 1] += nN + tN[uN], eN.splice(uN, 1), tN.splice(uN, 1)) : KN ? tN[uN - 1] += nN : HN ? (eN[uN] = NN, tN[uN] += nN) : (eN.splice(uN, 0, NN), tN.splice(uN, 0, nN))
  }
}
const HF = 256;
class FF {
  constructor(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = NN, this.onReplaced = nN, this.mergeGap = eN, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.bT = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const ON = Math.max(HF, Math.ceil(tN / HF) * HF);
    this.bytes = new Uint8Array(ON), this.words = new Uint32Array(this.bytes.buffer), this.bT = new KF(ON / HF)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(NN) {
    return Math.max(1, Math.ceil(NN / HF)) * HF
  }
  allocate(NN) {
    let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN;
    const tN = FF.slotBytes(NN),
      ON = tN / HF;
    let VN = this.bT.allocate(ON);
    VN < 0 && (this.grow(this.bT.capacity + ON), VN = this.bT.allocate(ON));
    const uN = VN * HF;
    return this.growTo(uN + Math.max(eN, tN)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, uN, uN + tN), nN && this.bytes.set(new Uint8Array(nN.buffer, nN.byteOffset, Math.min(nN.byteLength, tN)), uN), this.markDirty(uN, uN + tN), uN
  }
  growTo(NN) {
    const nN = Math.ceil(NN / HF);
    nN > this.bT.capacity && this.grow(nN)
  }
  free(NN, nN) {
    this.freed.push(NN, nN)
  }
  write(NN, nN, eN, tN) {
    let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (tN <= 0) return;
    tN <= 1024 && 0 === (3 & (NN | eN | tN)) ? this.copyWords(NN >> 2, nN.buffer, eN >> 2, tN >> 2) : this.bytes.set(new Uint8Array(nN.buffer, eN, tN), NN);
    let VN = NN + tN;
    if (ON) {
      const nN = NN + 4 * Math.ceil(tN / 4);
      this.bytes.fill(0, VN, nN), VN = nN
    }
    this.markDirty(NN, VN)
  }
  copyWords(NN, nN, eN, tN) {
    let ON = this.sourceWords.get(nN);
    ON || (ON = new Uint32Array(nN, 0, nN.byteLength >> 2), this.sourceWords.set(nN, ON));
    const VN = this.words;
    for (let uN = 0; uN < tN; uN++) VN[NN + uN] = ON[eN + uN]
  }
  move(NN, nN, eN) {
    this.bytes.copyWithin(nN, NN, NN + eN), this.markDirty(nN, nN + eN)
  }
  flush() {
    for (const nN of this.retired) this.onReplaced(nN), nN.destroy();
    this.retired.length = 0;
    const NN = this.dirtyStarts.length;
    if (NN > 0) {
      const {
        dirtyStarts: nN,
        dirtyEnds: eN,
        order: tN
      } = this;
      tN.length = NN;
      for (let KN = 0; KN < NN; KN++) tN[KN] = KN;
      NN > 1 && tN.sort(((NN, eN) => nN[NN] - nN[eN]));
      const ON = this.mergeGap;
      let VN = nN[tN[0]],
        uN = eN[tN[0]];
      for (let KN = 1; KN < NN; KN++) {
        const NN = tN[KN];
        nN[NN] - uN <= ON ? uN = Math.max(uN, eN[NN]) : (this.send(VN, uN), VN = nN[NN], uN = eN[NN])
      }
      this.send(VN, uN), nN.length = 0, eN.length = 0
    }
    this.holding = !1
  }
  Dr() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const NN = this.freed;
    for (let nN = 0; nN < NN.length; nN += 2) this.bT.free(NN[nN] / HF, NN[nN + 1] / HF);
    NN.length = 0
  }
  send(NN, nN) {
    this.device.queue.writeBuffer(this.gpu, NN, this.bytes.buffer, NN, nN - NN);
    for (const eN of this.replaced) {
      const tN = Math.min(nN, eN.size);
      tN > NN && this.device.queue.writeBuffer(eN, NN, this.bytes.buffer, NN, tN - NN)
    }
  }
  markDirty(NN, nN) {
    NN &= -4, nN = nN + 3 & -4, this.holding ? (this.dirtyStarts.push(NN), this.dirtyEnds.push(nN)) : this.send(NN, nN)
  }
  grow(NN) {
    const nN = this.bT.capacity,
      eN = Math.max(2 * nN, NN),
      tN = new Uint8Array(eN * HF);
    tN.set(this.bytes);
    const ON = this.gpu;
    this.gpu = this.createGpu(tN.byteLength), this.bytes = tN, this.words = new Uint32Array(tN.buffer), this.bT.grow(eN), ON && (this.replaced.push(ON), this.onReplaced(ON)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, nN * HF)
  }
  createGpu(NN) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: NN,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function fF(NN) {
  return Array.isArray(NN) ? new Float32Array(NN) : NN
}

function rF(NN, nN, eN, tN, ON) {
  const VN = PN(ON),
    uN = Math.min(ON, tN.byteLength);
  if (VN === uN && tN.byteOffset % 4 === 0) return void NN.queue.writeBuffer(nN, eN, tN.buffer, tN.byteOffset, VN);
  const KN = new Uint8Array(VN);
  KN.set(new Uint8Array(tN.buffer, tN.byteOffset, uN)), NN.queue.writeBuffer(nN, eN, KN)
}

function dF(NN, nN, eN) {
  const tN = "linear",
    ON = "nearest";
  let VN = ON,
    uN = ON,
    KN = "nearest",
    HN = !nN;
  switch (NN) {
    case 11:
      VN = tN, uN = tN;
      break;
    case 3:
      VN = tN, uN = tN, KN = nN ? "linear" : "nearest";
      break;
    case 8:
      KN = nN ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      uN = tN;
      break;
    case 6:
      uN = tN, KN = nN ? "linear" : "nearest";
      break;
    case 7:
      uN = tN, HN = !0;
      break;
    case 9:
      VN = tN;
      break;
    case 10:
      VN = tN, KN = nN ? "linear" : "nearest";
      break;
    case 2:
      VN = tN, uN = tN, eN > 1 ? (KN = "linear", HN = !1) : HN = !0;
      break;
    case 12:
      VN = tN, HN = !0;
      break;
    default:
      HN = !0
  }
  return eN > 1 && !HN ? {
    magFilter: tN,
    minFilter: tN,
    mipmapFilter: "linear",
    maxAnisotropy: eN
  } : {
    magFilter: VN,
    minFilter: uN,
    mipmapFilter: KN,
    ...HN ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function LF(NN) {
  return 0 === NN ? "clamp-to-edge" : 2 === NN ? "mirror-repeat" : "repeat"
}
class BF {
  constructor(NN, nN) {
    let {
      vertexArena: eN = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = NN, this.device = nN, this.buffers = new WeakMap, this.ZeN = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = eN ? this.createArena() : null
  }
  createArena() {
    return new FF(this.device, (NN => {
      var nN;
      null === (nN = this.onDestroy) || void 0 === nN || nN.call(this, NN), this.gpuBuffersVersion++
    }))
  }
  rebind(NN, nN) {
    this.engine = NN, this.device = nN, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const eN of this.liveUploads) eN.rebind();
    for (const eN of this.rebindWaiters.splice(0)) eN()
  }
  flushUploads() {
    var NN;
    null === (NN = this.arena) || void 0 === NN || NN.flush()
  }
  endUploadFrame() {
    var NN;
    null === (NN = this.arena) || void 0 === NN || NN.Dr()
  }
  vertexBufferCreated(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eN ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(NN);
    const ON = fF(nN);
    NN.capacity = ON.byteLength, this.buffers.set(NN, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: eN && null !== this.arena,
      pending: ON,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: tN
    })
  }
  vertexBufferUpdated(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      tN = arguments.length > 3 ? arguments[3] : void 0;
    const ON = this.buffers.get(NN);
    if (!ON) return;
    const VN = fF(nN),
      uN = void 0 === tN ? VN.byteLength : Math.min(tN, VN.byteLength);
    this.update(ON, VN, eN, uN)
  }
  vertexBufferFloatsUpdated(NN, nN, eN, tN) {
    const ON = this.buffers.get(NN);
    if (!ON) return;
    const VN = eN * Float32Array.BYTES_PER_ELEMENT,
      uN = (tN - eN) * Float32Array.BYTES_PER_ELEMENT;
    ON.slot >= 0 && uN > 0 && VN + uN <= ON.size ? this.writeSlot(ON, VN, nN, nN.byteOffset + VN, uN, !1) : ON.gpu && uN > 0 && VN + uN <= ON.gpu.size ? this.device.queue.writeBuffer(ON.gpu, VN, nN.buffer, nN.byteOffset + VN, uN) : this.update(ON, nN.subarray(eN, tN), VN, uN)
  }
  indexBufferCreated(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(NN);
    const tN = function(NN) {
      if (NN instanceof Uint16Array || NN instanceof Uint32Array) return NN;
      for (let nN = 0; nN < NN.length; nN++)
        if (NN[nN] >= 65535) return new Uint32Array(NN);
      return new Uint16Array(NN)
    }(nN);
    NN.is32Bits = 4 === tN.BYTES_PER_ELEMENT, NN.capacity = tN.byteLength, this.buffers.set(NN, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: tN,
      ownsPending: tN !== nN,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: eN
    })
  }
  bufferDeleted(NN) {
    const nN = this.buffers.get(NN);
    null !== nN && void 0 !== nN && nN.gpu ? (this.destroyBuffer(nN.gpu), this.gpuBuffersVersion++) : nN && nN.slot >= 0 && (this.arena.free(nN.slot, nN.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(NN)
  }
  update(NN, nN, eN, tN) {
    if (NN.slot >= 0) this.updateSlot(NN, nN, eN, tN);
    else if (NN.gpu) {
      if (eN + PN(tN) > NN.gpu.size) {
        const nN = this.device.createBuffer({
            label: NN.label,
            size: PN(Math.max(2 * NN.gpu.size, eN + tN)),
            usage: NN.usage | GPUBufferUsage.COPY_SRC
          }),
          ON = this.device.createCommandEncoder();
        ON.copyBufferToBuffer(NN.gpu, 0, nN, 0, NN.gpu.size), this.device.queue.submit([ON.finish()]), this.destroyBuffer(NN.gpu), this.gpuBuffersVersion++, NN.gpu = nN
      }
      rF(this.device, NN.gpu, eN, nN, tN)
    } else {
      const VN = new Uint8Array(nN.buffer, nN.byteOffset, tN),
        uN = NN.pending;
      if (uN && NN.ownsPending && eN + tN <= uN.byteLength) new Uint8Array(uN.buffer, uN.byteOffset, uN.byteLength).set(VN, eN);
      else if (uN && 0 === eN && tN === uN.byteLength && nN.byteLength === tN) NN.pending = nN, NN.ownsPending = !1;
      else {
        var ON;
        const nN = new Uint8Array(Math.max(null !== (ON = null === uN || void 0 === uN ? void 0 : uN.byteLength) && void 0 !== ON ? ON : 0, eN + tN));
        uN && nN.set(new Uint8Array(uN.buffer, uN.byteOffset, uN.byteLength)), nN.set(VN, eN), NN.pending = nN, NN.ownsPending = !0
      }
    }
  }
  updateSlot(NN, nN, eN, tN) {
    const ON = this.arena;
    eN + PN(tN) > NN.size && (NN.size = PN(Math.max(2 * NN.size, eN + tN)), ON.growTo(NN.slot + NN.size), this.gpuBuffersVersion++), 0 === tN ? this.writeSlot(NN, eN, TF, 0, 4, !1) : this.writeSlot(NN, eN, nN, nN.byteOffset, tN, !0)
  }
  writeSlot(NN, nN, eN, tN, ON, VN) {
    const uN = nN + (VN ? PN(ON) : ON);
    uN > NN.slotBytes && this.moveSlot(NN, uN), this.arena.write(NN.slot + nN, eN, tN, ON, VN)
  }
  moveSlot(NN, nN) {
    const eN = this.arena,
      tN = FF.slotBytes(Math.max(nN, Math.min(2 * NN.slotBytes, NN.size))),
      ON = eN.allocate(tN, null, NN.size);
    eN.move(NN.slot, ON, NN.slotBytes), eN.free(NN.slot, NN.slotBytes), NN.slot = ON, NN.slotBytes = tN, this.gpuBuffersVersion++
  }
  cover(NN, nN) {
    const eN = this.buffers.get(NN);
    if (!eN || eN.slot < 0) return !1;
    const tN = Math.min(nN, eN.size);
    return !(tN <= eN.slotBytes) && (this.moveSlot(eN, tN), !0)
  }
  destroyBuffer(NN) {
    var nN;
    null === (nN = this.onDestroy) || void 0 === nN || nN.call(this, NN), NN.destroy()
  }
  gpuBuffer(NN) {
    const nN = this.buffers.get(NN);
    if (!nN) return null;
    if (nN.slot >= 0) return this.arena.buffer;
    if (nN.arena && nN.pending) {
      const NN = nN.pending,
        eN = this.arena;
      return nN.size = PN(NN.byteLength), nN.slotBytes = FF.slotBytes(function(NN) {
        const nN = new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength);
        let eN = nN.length;
        if (NN.byteOffset % 4 === 0) {
          for (; eN % 4 !== 0 && 0 === nN[eN - 1];) eN--;
          if (eN % 4 === 0) {
            const nN = new Uint32Array(NN.buffer, NN.byteOffset, eN / 4);
            let tN = nN.length;
            for (; tN > 0 && 0 === nN[tN - 1];) tN--;
            eN = 4 * tN
          }
        }
        for (; eN > 0 && 0 === nN[eN - 1];) eN--;
        return eN
      }(NN)), nN.slot = eN.allocate(nN.slotBytes, NN, nN.size), nN.pending = null, eN.buffer
    }
    if (!nN.gpu && nN.pending) {
      const NN = nN.pending;
      nN.gpu = this.device.createBuffer({
        label: nN.label,
        size: PN(NN.byteLength),
        usage: nN.usage
      }), rF(this.device, nN.gpu, 0, NN, NN.byteLength), nN.pending = null
    }
    return nN.gpu
  }
  gpuOffset(NN) {
    var nN, eN;
    const tN = null !== (nN = null === (eN = this.buffers.get(NN)) || void 0 === eN ? void 0 : eN.slot) && void 0 !== nN ? nN : -1;
    return tN < 0 ? 0 : tN
  }
  gpuEnd(NN) {
    var nN, eN;
    const tN = this.buffers.get(NN);
    return tN ? tN.slot >= 0 ? tN.slot + tN.size : null !== (nN = null === (eN = tN.gpu) || void 0 === eN ? void 0 : eN.size) && void 0 !== nN ? nN : 0 : 0
  }
  vertexInput(NN, nN, eN) {
    var tN, ON, VN, uN;
    return null !== (tN = null !== (ON = eN && this.modelInput(eN, nN)) && void 0 !== ON ? ON : null === (VN = null !== (uN = this.ZeN.get(NN)) && void 0 !== uN ? uN : this.batchUploads.get(NN)) || void 0 === VN ? void 0 : VN.inputs[nN]) && void 0 !== tN ? tN : null
  }
  modelInput(NN, nN) {
    const eN = this.geometrySlot(NN);
    let tN = eN.inputs.get(nN);
    if (void 0 === tN) {
      const ON = NN.vertexAttributes.find((NN => NN.kind === nN));
      tN = ON ? new Bn(this.modelKey(eN, ON.data, !1), ON.offset, ON.stride, ON.components, !1, ON.glType, ON.isNormalized) : null, eN.inputs.set(nN, tN)
    }
    return tN
  }
  modelIndex(NN) {
    return NN.indexData && this.modelKey(this.geometrySlot(NN), NN.indexData, !0)
  }
  geometrySlot(NN) {
    var nN;
    let eN = NN.gpu[GN.c.lite];
    if ((null === (nN = eN) || void 0 === nN ? void 0 : nN.epoch) !== this.epoch) {
      const nN = new Map,
        tN = () => {
          for (const NN of nN.values()) this.bufferDeleted(NN)
        },
        ON = NN => {
          const eN = nN.get(NN);
          eN && this.vertexBufferUpdated(eN, NN)
        };
      eN = {
        keys: nN,
        inputs: new Map,
        release: tN,
        updated: ON,
        epoch: this.epoch
      }, NN.gpu[GN.c.lite] = eN
    }
    return eN
  }
  modelKey(NN, nN, eN) {
    let tN = NN.keys.get(nN);
    if (!tN) {
      if (eN) {
        const NN = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(NN, nN, "model-indices"), tN = NN
      } else tN = {
        capacity: 0
      }, this.vertexBufferCreated(tN, nN, !1, "model-vertices");
      NN.keys.set(nN, tN)
    }
    return tN
  }
  indexFormat(NN) {
    return NN.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(NN, nN) {
    --NN.refs > 0 || (this.releaseTexture(NN), VF(NN.images), null !== nN && this.textures.delete(nN))
  }
  load(NN, nN) {
    const {
      epoch: eN
    } = this, tN = nN.decoded = async function(NN) {
      if ("cube" === NN.kind) return async function(NN) {
        if (6 !== NN.length) throw new Error(`${NN.length} files where six faces were expected`);
        const nN = await uF(NN.map((NN => AN(NN)))),
          eN = nN[0].width;
        return uF(nN.map((async NN => {
          if (NN.width === eN && NN.height === eN) return NN;
          try {
            return await createImageBitmap(NN, {
              ...zN,
              resizeWidth: eN,
              resizeHeight: eN
            })
          } finally {
            NN.close()
          }
        })))
      }(NN.files);
      if ("data" === NN.kind && NN.data) return [await createImageBitmap(new Blob([NN.data]), zN)];
      return [await AN(jF(NN))]
    }(NN.source).then((NN => {
      0 === nN.refs || eN !== this.epoch ? VF(NN) : nN.images = NN
    }));
    this.track(nN, jF(NN.source), tN, (() => {
      nN.wanted && !nN.failed && nN.refs > 0 && this.upload(NN, nN)
    }))
  }
  canvasUpdated(NN, nN, eN) {
    const {
      state: tN
    } = this.textureSlot(NN);
    tN.dynamicSource = {
      invertY: nN,
      premultiplied: eN
    }, tN.dynamic && this.pushDynamic(NN.source, tN)
  }
  bindEngineTexture(NN, nN) {
    this.handleBindings.set(NN, nN)
  }
  async atlasArrays(NN) {
    const {
      device: nN,
      epoch: eN
    } = this;
    let tN;
    try {
      tN = await nn(nN, NN)
    } catch (VN) {
      if (eN === this.epoch) {
        if (!Fn(nN)) throw VN;
        await new Promise((NN => {
          this.rebindWaiters.push(NN)
        }))
      }
      return this.atlasArrays(NN)
    }
    if (tN.forEach(((nN, eN) => {
        this.atlasSources.has(nN) || this.atlasSources.set(nN, {
          sources: NN,
          index: eN,
          stride: tN[0].layers
        })
      })), eN !== this.epoch) return tN;
    const ON = (0, AH.e)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const uN of tN) this.handleBindings.has(uN) || this.handleBindings.set(uN, {
      view: uN.texture.createView({
        dimension: "2d-array"
      }),
      sampler: ON
    });
    return tN
  }
  boundTexture(NN) {
    const nN = this.handleBindings.get(NN);
    if (nN) return nN;
    const eN = this.atlasSources.get(NN);
    if (eN) return this.rebuildAtlas(NN, eN), null;
    const tN = NN;
    if (tN.released) return null;
    const ON = this.textureSlot(tN, !0),
      {
        state: VN
      } = ON;
    if (!VN.view && (VN.wanted = !0, VN.loading || VN.failed || this.upload(tN, VN), !VN.view)) return null;
    const uN = this.chosenSampler(tN, ON),
      KN = ON.bound;
    return KN && KN.view === VN.view && KN.sampler === uN ? KN : (ON.bound = {
      view: VN.view,
      sampler: uN
    }, ON.bound)
  }
  rebuildAtlas(NN, nN) {
    let {
      sources: eN,
      index: tN,
      stride: ON
    } = nN;
    if (this.atlasRebuilds.has(NN)) return;
    this.atlasRebuilds.add(NN);
    const {
      epoch: VN
    } = this;
    this.atlasArrays(eN).then((nN => {
      nN[0].layers === ON && nN[tN] ? VN === this.epoch && this.handleBindings.set(NN, this.handleBindings.get(nN[tN])) : console.error(`Lite: the new device splits the atlas ${qN(eN.urls[0])} into other arrays than its materials read`)
    }), (NN => {
      console.error(`Lite: could not build the atlas ${qN(eN.urls[0])} again on a new device`, NN)
    }))
  }
  textureLoaded(NN) {
    var nN, eN;
    return null !== (nN = null === (eN = this.heldSlot(NN)) || void 0 === eN ? void 0 : eN.state.decoded) && void 0 !== nN ? nN : null
  }
  textureFailed(NN) {
    var nN;
    return !0 === (null === (nN = this.heldSlot(NN)) || void 0 === nN ? void 0 : nN.state.failed)
  }
  heldSlot(NN) {
    const nN = NN.gpu[GN.c.lite];
    return (null === nN || void 0 === nN ? void 0 : nN.epoch) === this.epoch ? nN : void 0
  }
  chosenSampler(NN, nN) {
    const {
      samplingMode: eN,
      wrapU: tN,
      wrapV: ON
    } = NN.sampler, VN = nN.state.hasMips, uN = function(NN, nN) {
      const {
        bilinear: eN,
        trilinear: tN
      } = GN.e;
      return !nN && NN !== eN || 11 !== NN && NN !== tN && NN !== eN ? 1 : 4
    }(eN, VN), KN = nN.sampler;
    if (KN && KN.samplingMode === eN && KN.hasMips === VN && KN.anisotropy === uN && KN.wrapU === tN && KN.wrapV === ON) return KN.sampler;
    const HN = this.samplerFor(eN, VN, uN, tN, ON);
    return nN.sampler = {
      samplingMode: eN,
      hasMips: VN,
      anisotropy: uN,
      wrapU: tN,
      wrapV: ON,
      sampler: HN
    }, HN
  }
  releaseTexture(NN) {
    var nN, eN;
    NN.view && (null === (eN = this.onDestroy) || void 0 === eN || eN.call(this, NN.view));
    null === (nN = NN.destroy) || void 0 === nN || nN.call(NN)
  }
  textureSlot(NN) {
    let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const eN = NN.gpu[GN.c.lite];
    if ((null === eN || void 0 === eN ? void 0 : eN.epoch) === this.epoch) return eN;
    const tN = function(NN) {
      let {
        source: nN,
        sampler: eN
      } = NN;
      return "canvas" === nN.kind ? null : `${nN.kind}|${jF(nN)}|${eN.noMipmap}|${eN.samplingMode}|${eN.invertY}`
    }(NN);
    let ON = null === tN ? void 0 : this.textures.get(tN);
    var VN;
    ON || (ON = {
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
      dynamicSource: null !== (VN = null === eN || void 0 === eN ? void 0 : eN.state.dynamicSource) && void 0 !== VN ? VN : null
    }, null !== tN && (this.textures.set(tN, ON), this.load(NN, ON), nN && !eN && this.firstBindDecodes++));
    ON.refs++;
    const uN = ON,
      {
        epoch: KN
      } = this,
      HN = {
        state: ON,
        bound: null,
        sampler: null,
        release: () => {
          KN === this.epoch && this.releaseSlot(uN, tN)
        },
        epoch: KN
      };
    return NN.gpu[GN.c.lite] = HN, HN
  }
  samplerFor(NN, nN, eN, tN, ON) {
    const VN = `${NN}|${nN}|${eN}|${tN}|${ON}`;
    let uN = this.samplers.get(VN);
    if (!uN) {
      const KN = {
        ...dF(NN, nN, eN),
        addressModeU: LF(tN),
        addressModeV: LF(ON)
      };
      uN = (0, AH.e)(this.engine, KN), this.samplers.set(VN, uN)
    }
    return uN
  }
  upload(NN, nN) {
    const {
      source: eN,
      sampler: tN
    } = NN;
    nN.hasMips = !tN.noMipmap, "canvas" === eN.kind ? this.createDynamic(eN, nN) : "cube" === eN.kind ? this.uploadCube(nN, eN.luminance) : this.uploadImage(nN, !0 === tN.invertY, eN.url)
  }
  uploadImage(NN, nN, eN) {
    const [tN] = NN.images;
    NN.images = null;
    const {
      epoch: ON
    } = this, VN = (0, NF.c)(this.engine, tN, {
      mipMaps: NN.hasMips,
      invertY: nN,
      srgb: !1
    }).then((nN => {
      tN.close(), 0 !== NN.refs && ON === this.epoch ? (NN.view = nN.view, NN.destroy = nN.texture.destroy.bind(nN.texture)) : nN.texture.destroy()
    }));
    this.track(NN, eN, VN)
  }
  track(NN, nN, eN, tN) {
    const {
      epoch: ON
    } = this;
    NN.loading = !0, this.pending++, eN.catch((eN => {
      ON === this.epoch && (NN.failed = !0, console.warn(`Lite: could not load texture ${qN(nN)}`, eN), (0, GN.M)(nN, eN))
    })).finally((() => {
      ON === this.epoch && (NN.loading = !1, this.pending--, null === tN || void 0 === tN || tN())
    }))
  }
  uploadCube(NN, nN) {
    const eN = NN.images;
    NN.images = null;
    const tN = OF(this.engine, this.device, eN, (0, GN.s)(nN), NN.hasMips);
    NN.view = tN.createView({
      dimension: "cube"
    }), NN.destroy = () => {
      tN.destroy()
    }
  }
  createDynamic(NN, nN) {
    const {
      canvas: eN
    } = NN, tN = (0, nF.c)(this.engine, Math.max(1, eN.width), Math.max(1, eN.height), {
      mipMaps: nN.hasMips,
      srgb: !1
    });
    nN.dynamic = tN, nN.view = tN.view, nN.destroy = () => {
      tN.texture.destroy()
    }, this.pushDynamic(NN, nN)
  }
  pushDynamic(NN, nN) {
    const eN = nN.dynamicSource,
      tN = nN.dynamic,
      {
        canvas: ON
      } = NN;
    if (eN && tN && 0 !== ON.width && 0 !== ON.height) return ON.width !== tN.width || ON.height !== tN.height ? (this.releaseTexture(nN), nN.dynamic = null, nN.view = null, void this.createDynamic(NN, nN)) : void(0, nF.g)(this.engine, tN, ON, {
      invertY: eN.invertY,
      premultiplyAlpha: eN.premultiplied
    })
  }
}

function jF(NN) {
  return "cube" === NN.kind ? NN.rootUrl : "canvas" === NN.kind ? "canvas" : NN.url
}
const TF = new Uint8Array(4);
var hF = eN(43067);

function RF(NN) {
  const nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  NN._colorAttachment.storeOp = NN._targetSignature._sampleCount > 1 ? nN : "store";
  const eN = NN._renderPassDescriptor.depthStencilAttachment;
  eN && (eN.depthStoreOp = nN, eN.stencilStoreOp && (eN.stencilStoreOp = nN))
}
var XF = eN(41965),
  YF = eN(41493),
  gF = eN(41542),
  JF = eN(41569),
  iF = eN(44154);
const wF = new Float64Array([1, 1, 1]),
  ZF = new Float64Array([0, 1, 0]),
  bF = new Float64Array(4),
  GF = new Float32Array(16),
  sF = new Float64Array(3),
  cF = new Float64Array(4);

function oF(NN, nN, eN) {
  NN.fov = nN.fov, NN.near = nN.near, NN.far = nN.far, NN.renderWidth = eN.renderWidth, NN.renderHeight = eN.renderHeight, (0, JF.v)(nN.holderRotation, 0, bF, 0), (0, JF.c)(wF, 0, bF, 0, nN.holderPosition, 0, GF);
  const tN = nN.MnN;
  sF[0] = tN[0], sF[1] = tN[1], sF[2] = tN[2] + 1;
  const ON = NN.viewMatrix;
  (0, JF.l)(tN, sF, ZF, ON), (0, JF.h)(ON, 0, ON), (0, JF.o)(ON, GF, 0, ON), (0, JF.h)(ON, 0, ON);
  const VN = NN.worldMatrix;
  (0, JF.h)(ON, 0, VN), NN.eye[0] = VN[12], NN.eye[1] = VN[13], NN.eye[2] = VN[14], cF[0] = NN.fov, cF[1] = NN.renderWidth / NN.renderHeight, cF[2] = NN.near, cF[3] = NN.far, (0, JF.s)(cF, NN.projectionMatrix), (0, JF.o)(ON, NN.projectionMatrix, 0, NN.viewProjectionMatrix), (0, iF.e)(NN.viewProjectionMatrix, NN.frustum)
}

function yF(NN, nN) {
  let eN = NN.frustumPlanes;
  eN || (eN = NN.frustumPlanes = Array.from({
    length: 6
  }, (() => new XF.e(0, 0, 0, 0))));
  for (let tN = 0; tN < 6; tN++) {
    const NN = eN[tN].normal;
    NN._x = nN[4 * tN], NN._y = nN[4 * tN + 1], NN._z = nN[4 * tN + 2], NN._isDirty = !0, eN[tN].d = nN[4 * tN + 3]
  }
}

function CF(NN, nN) {
  const eN = nN.clearColor;
  NN.clearColour[0] = eN.r, NN.clearColour[1] = eN.g, NN.clearColour[2] = eN.b, NN.clearColour[3] = eN.a;
  const tN = nN.ambientColor;
  NN.ambientColour[0] = tN.r, NN.ambientColour[1] = tN.g, NN.ambientColour[2] = tN.b, NN.animationRatio = nN.animationRatio, NN.frameId = nN.frameId, NN.version++
}

function MF(NN, nN) {
  (0, gF.K)(nN, NN.skyLightColour, 0, NN.ambientLightColour, 0), NN.bVN.set(nN.bVN)
}

function DF(NN) {
  const nN = NN.model.view;
  return nN.animTick = (0, YF.e)(), nN.timeMs = performance.now(), CF(nN, NN.VT), NN.Qd.cB && MF(nN, NN), NN.model.update(nN.frameId), nN
}

function pF(NN) {
  const nN = NN.VT,
    {
      view: eN,
      CnN: tN
    } = NN.model;
  return oF(eN, tN, nN.zB()), nN.onBeforeRenderObservable.notifyObservers(nN), yF(nN, eN.frustum), nN.onBeforeCameraRenderObservable.notifyObservers(nN.activeCamera), DF(NN)
}
var vF = eN(41640),
  IF = eN(42030);

function SF(NN) {
  var nN, eN;
  const tN = (0, ZN.lb)(NN);
  if (!tN || tN.diffuseTexture && (0, IF.k)(NN)) return null;
  const ON = null === (nN = (0, ZN.u)(tN, iN.g.name)) || void 0 === nN ? void 0 : nN.state,
    VN = null === (eN = (0, ZN.u)(tN, BH.c.name)) || void 0 === eN ? void 0 : eN.state,
    uN = new Float32Array(16);
  return function(NN, nN, eN, tN, ON) {
    var VN, uN;
    const KN = JO;
    ON.set(NN.diffuseColor, KN.diffuse), ON[KN.diffuse + 3] = NN.alpha, ON.set(NN.ambientColor, KN.ambientAndCutoff), ON[KN.ambientAndCutoff + 3] = NN.alphaCutOff, ON.set(NN.emissiveColor, KN.emissiveAndLevel), ON[KN.emissiveAndLevel + 3] = null !== (VN = null === (uN = NN.diffuseTexture) || void 0 === uN ? void 0 : uN.level) && void 0 !== VN ? VN : 1, ON[KN.anim + 3] = tN ? 1 : 0, null !== nN && void 0 !== nN && nN.animDataPerTex ? (ON[KN.anim + 1] = YF.d, ON[KN.anim + 2] = nN.animDataPerTex.length / 3 - 1) : eN && (ON[KN.anim + 1] = eN.numAnimStates, ON[KN.anim + 2] = eN.ticksPerAnimState)
  }(tN, ON, VN, (0, IF.q)(NN), uN), {
    model: tN,
    atlas: ON,
    texture: ON ? "atlas" : tN.diffuseTexture ? "single" : "none",
    animated: ON ? !!ON.animDataPerTex : !!VN,
    liquid: (0, IF.o)(NN),
    customRenderMat: (0, IF.k)(NN),
    uniformData: uN
  }
}
var kF = eN(5402);
class UF {
  constructor(NN) {
    this.units = NN, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var NN;
    this.buffer.destroy(), null === (NN = this.twin) || void 0 === NN || NN.destroy()
  }
}
class QF {
  constructor(NN, nN) {
    this.arena = NN, this.bT = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.bT = new KF(nN);
    const eN = new UF(nN);
    eN.buffer = this.createBuffer(eN, !1), this.backings.push(eN), this.refresh()
  }
  get capacity() {
    return this.bT.capacity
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
    let NN = 0;
    for (const nN of this.backings) NN += nN.units * (this.arena.unitBytes + (nN.twin ? this.arena.twinUnitBytes : 0));
    return NN
  }
  holds(NN) {
    return NN.start + NN.length <= this.usable
  }
  bindable(NN) {
    return !NN || !!this.twin
  }
  draws(NN, nN) {
    return this.holds(NN) && this.bindable(nN)
  }
  lost(NN) {
    return this.dropped || NN.start + NN.length > this.capacity
  }
  write(NN, nN) {
    const {
      device: eN,
      unitBytes: tN
    } = this.arena;
    for (const ON of this.backings) {
      const VN = (ON.units - NN.start) * tN;
      VN > 0 && eN.queue.writeBuffer(ON.buffer, NN.start * tN, nN, 0, Math.min(nN.byteLength, VN))
    }
  }
  writeLight(NN, nN) {
    const {
      device: eN,
      twinUnitBytes: tN,
      verticesPerUnit: ON
    } = this.arena, {
      light: VN,
      count: uN
    } = this.arena.twinLight(nN, Math.min(nN.length, NN.length * ON));
    for (const KN of this.backings) {
      KN.twin || (KN.twin = this.createBuffer(KN, !0));
      const nN = (KN.units - NN.start) * ON;
      nN > 0 && eN.queue.writeBuffer(KN.twin, NN.start * tN, VN, 0, Math.min(uN, nN))
    }
  }
  grow(NN) {
    this.arena.assertNotDrawing();
    const {
      device: nN,
      unitBytes: eN,
      label: tN
    } = this.arena, ON = this.backings[this.backings.length - 1], VN = new UF(NN), uN = nN.createCommandEncoder({
      label: `${tN}-grow`
    });
    VN.buffer = this.createBuffer(VN, !1), uN.copyBufferToBuffer(ON.buffer, 0, VN.buffer, 0, ON.units * eN), ON.twin && (VN.twin = this.createBuffer(VN, !0), uN.copyBufferToBuffer(ON.twin, 0, VN.twin, 0, ON.units * this.arena.twinUnitBytes)), nN.queue.submit([uN.finish()]), this.backings.push(VN), this.bT.grow(NN)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const NN of this.backings) NN.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(NN, nN) {
    const {
      device: eN,
      unitBytes: tN,
      twinUnitBytes: ON,
      usage: VN,
      label: uN
    } = this.arena;
    eN.pushErrorScope("out-of-memory");
    const KN = eN.createBuffer({
      label: nN ? `${uN}-light` : uN,
      size: NN.units * (nN ? ON : tN),
      usage: (nN ? this.arena.twinUsage : VN) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, eN.popErrorScope().then((eN => {
      this.arena.awaitingVerdict--, this.settle(NN, nN, !eN, !0)
    }), (eN => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${uN} buffer, taken as failed: ${String(eN)}`), this.settle(NN, nN, !1, !1)
    })), KN
  }
  settle(NN, nN, eN, tN) {
    const ON = this.backings.indexOf(NN);
    if (!(this.dropped || ON < 0)) {
      if (!eN) {
        if (tN && this.arena.ranOutOfMemory(NN.units, NN.units * (nN ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === ON) return void this.drop();
        for (const NN of this.backings.splice(ON)) NN.destroy();
        return this.bT.truncate(this.backings[ON - 1].units), this.growable = !1, void this.promote()
      }
      nN ? NN.twinReady = !0 : (NN.bufferReady = !0, this.arena.allocatedBuffer(NN.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: NN
    } = this;
    let nN = 0;
    for (; nN + 1 < NN.length && NN[nN].ready && NN[nN + 1].ready;) nN++;
    for (const eN of NN.splice(0, nN)) eN.destroy();
    this.refresh()
  }
  refresh() {
    const NN = this.backings[0];
    this.buffer = NN.buffer, this.twin = NN.twinReady ? NN.twin : null, this.usable = !this.dropped && NN.bufferReady ? NN.units : 0
  }
}
class lF {
  constructor(NN, nN, eN, tN) {
    let {
      verticesPerUnit: ON = 1,
      twinUsage: VN = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = NN, this.unitBytes = nN, this.usage = eN, this.label = tN, this.pages = [], this.Mr = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Mn.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), nN % 4 !== 0) throw new Error(`${tN}: ${nN}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = ON, this.twinUsage = VN, this.twinValueBytes = ON > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * ON
  }
  twinLight(NN, nN) {
    if (4 === this.twinValueBytes) return this.widened.length < nN && (this.widened = new Float32Array(Math.max(nN, 2 * this.widened.length))), this.widened.set(NN.subarray(0, nN)), {
      light: this.widened,
      count: nN
    };
    const eN = nN % this.verticesPerUnit;
    if (0 === eN) return {
      light: NN,
      count: nN
    };
    const tN = nN - eN + this.verticesPerUnit;
    return this.padded.length < tN && (this.padded = new Uint16Array(Math.max(tN, 2 * this.padded.length))), this.padded.set(NN.subarray(0, nN)), this.padded.fill(0, nN, tN), {
      light: this.padded,
      count: tN
    }
  }
  allocate(NN) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), NN > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const ON of this.pages) {
      const nN = ON.bT.allocate(NN);
      if (nN >= 0) return {
        page: ON,
        start: nN,
        length: NN
      }
    }
    const nN = this.pages[this.pages.length - 1];
    if (null !== nN && void 0 !== nN && nN.canGrow) {
      const eN = Math.min(this.ceiling, Math.max(2 * nN.capacity, nN.capacity + NN));
      if (eN - nN.capacity >= NN) return nN.grow(eN), {
        page: nN,
        start: nN.bT.allocate(NN),
        length: NN
      }
    }
    nN && nN !== this.pages[0] && 0 === nN.bT.used && nN.drop();
    const eN = Math.floor(1048576 / this.unitBytes),
      tN = new QF(this, Math.max(NN, Math.min(this.ceiling, eN)));
    return this.pages.push(tN), {
      page: tN,
      start: tN.bT.allocate(NN),
      length: NN
    }
  }
  free(NN) {
    this.assertNotDrawing(), NN.page.bT.free(NN.start, NN.length), this.dropIfEmpty(NN.page)
  }
  reallocate(NN, nN, eN) {
    if (this.assertNotDrawing(), !NN.page.draws(NN, eN)) {
      this.free(NN);
      const eN = this.allocate(nN);
      return eN && {
        range: eN,
        jr: !1
      }
    }
    if (NN.page.bT.free(NN.start, NN.length), nN <= this.limit)
      for (const ON of this.pages) {
        const tN = ON.bindable(eN) ? ON.bT.allocate(nN, ON.usable) : -1;
        if (tN >= 0) return this.dropIfEmpty(NN.page), {
          range: {
            page: ON,
            start: tN,
            length: nN
          },
          jr: !1
        }
      }
    NN.page.bT.take(NN.start, NN.length);
    const tN = this.allocate(nN);
    return !tN || tN.page.draws(tN, eN) ? (this.free(NN), tN && {
      range: tN,
      jr: !1
    }) : {
      range: tN,
      jr: !0
    }
  }
  dropIfEmpty(NN) {
    0 === NN.bT.used && NN !== this.pages[0] && NN !== this.pages[this.pages.length - 1] && NN.drop()
  }
  retire() {
    for (const NN of this.pages) NN.retire()
  }
  remove(NN) {
    const nN = this.pages.indexOf(NN);
    nN >= 0 && this.pages.splice(nN, 1)
  }
  ranOutOfMemory(NN, nN) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${nN}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, NN), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, NN) / 2));
    const eN = performance.now();
    eN >= this.shortageUntil && (this.forgetFailedAt = eN + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = eN + 1e3)
  }
  allocatedBuffer(NN) {
    NN >= this.failed && (this.failed = 1 / 0);
    const nN = Math.min(2 * NN, Math.floor((NN + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, nN))
  }
  stats() {
    let NN = 0,
      nN = 0,
      eN = 0,
      tN = 0;
    for (const ON of this.pages) NN += ON.capacity, nN += ON.bT.used, eN += ON.hasTwin ? ON.capacity * this.twinUnitBytes : 0, tN += ON.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: NN * this.unitBytes,
      usedBytes: nN * this.unitBytes,
      twinBytes: eN,
      allocatedBytes: tN
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: NN,
      maxStorageBufferBindingSize: nN
    } = this.device.limits;
    let eN = Math.floor(Math.min(67108864, NN) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (eN = Math.min(eN, Math.floor(nN / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (eN = Math.min(eN, Math.floor(nN / this.twinUnitBytes))), eN
  }
}
const xF = 16383;

function aF(NN, nN, eN, tN, ON) {
  let VN = 0;
  for (let uN = eN; uN < tN; uN += xF) NN.drawIndexed(6 * Math.min(xF, tN - uN), 1, 0, nN + 4 * uN, ON), VN++;
  return VN
}
class PF {
  constructor(NN, nN) {
    this.recordsGroup = nN, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const eN = ce.f.strideWithoutAtlas;
    this.vertexArena = new lF(NN, eN, GPUBufferUsage.VERTEX, `terrain-vertices-${eN}`), this.quadArena = new lF(NN, vF.e, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const tN = (0, oe.d)(new Uint16Array(98298), xF);
    this.quadPattern = NN.createBuffer({
      label: "terrain-quad-pattern",
      size: tN.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), NN.queue.writeBuffer(this.quadPattern, 0, tN)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(NN, nN, eN, tN, ON) {
    const VN = nN.packedVertices,
      uN = VN ? this.quadArena : this.vertexArena,
      KN = VN ? eN : tN,
      HN = NN.vertices;
    let FN;
    if (HN && HN.page.arena === uN) FN = uN.reallocate(HN, KN, ON);
    else {
      const NN = uN.allocate(KN),
        nN = !!NN && !!HN && HN.page.draws(HN, ON) && !NN.page.draws(NN, ON);
      !nN && HN && HN.page.arena.free(HN), FN = NN && {
        range: NN,
        jr: nN
      }
    }
    if (!FN) return NN.vertices = null, NN.lit = !1, "tooBig";
    const {
      range: fN
    } = FN, rN = VN ? new Uint8Array(VN.buffer, VN.byteOffset, VN.byteLength) : new Uint8Array(nN.vertices);
    return fN.page.write(fN, rN), FN.jr ? fN : (NN.vertices = fN, NN.lit = !1, "placed")
  }
  setLight(NN, nN) {
    const {
      vertices: eN
    } = NN;
    eN && 0 !== nN.length && eN.page.live && (nN.length < NN.vertexCount ? eN.page.arena.warnOnce("shortLight", `a part's ${nN.length} light values are fewer than its ${NN.vertexCount} vertices, so its light is left as it was`) : (eN.page.writeLight(eN, nN), NN.lit = !0))
  }
  lightFullSky(NN, nN) {
    this.fullSky.length < nN && (this.fullSky = new Uint16Array(Math.max(nN, 4096)).fill(kF.j));
    for (const eN of NN) {
      const NN = eN.vertices;
      NN.page.live && (NN.page.writeLight(NN, this.fullSky), eN.lit = !0)
    }
  }
  backed(NN) {
    const {
      vertices: nN
    } = NN;
    return !!nN && nN.page.holds(nN)
  }
  lost(NN) {
    const {
      vertices: nN
    } = NN;
    return !!nN && nN.page.lost(nN)
  }
  release(NN) {
    NN.vertices && NN.vertices.page.arena.free(NN.vertices), NN.vertices = null, NN.lit = !1
  }
  setDrawing(NN) {
    this.forgetBound()
  }
  draw(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nN.faceCount;
    const VN = nN.vertices,
      uN = VN.page,
      KN = eN ? uN.twin : null;
    if (!uN.holds(VN) || eN && !KN) return 0;
    const {
      verticesPerUnit: HN
    } = uN.arena;
    let FN = VN.start * HN;
    this.boundPattern || (NN.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const fN = tN + ON;
    if (HN > 1) return uN.buffer === this.boundRecords && KN === this.boundRecordsLight || (NN.setBindGroup(1, this.recordsGroup(uN.buffer, KN)), this.boundRecords = uN.buffer, this.boundRecordsLight = KN), aF(NN, FN, tN, fN, nN.slot);
    uN.buffer !== this.boundVertices && (NN.setVertexBuffer(0, uN.buffer), this.boundVertices = uN.buffer), KN && KN !== this.boundLight && (NN.setVertexBuffer(1, KN), this.boundLight = KN);
    const rN = nN.faceCount;
    return fN <= rN ? aF(NN, FN, tN, fN, nN.slot) : aF(NN, FN, tN, rN, nN.slot) + aF(NN, FN, Math.max(tN, rN) - rN, fN - rN, nN.slot)
  }
  get buffersAwaitingVerdict() {
    let NN = 0;
    for (const nN of this.arenas()) NN += nN.awaitingVerdict;
    return NN
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class EF {
  constructor(NN, nN, eN, tN) {
    this.device = NN, this.splitBefore = nN, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = NN.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const ON = NN.createShaderModule({
      label: "scene-depth-copy",
      code: (VN = eN._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${VN?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var VN;
    NN.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: ON,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: ON,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((NN => {
      this.pipeline = NN, this.building = !1
    }), (NN => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", NN)
    })), eN._executeWithTransmission = () => this.execute(eN, tN)
  }
  get compiling() {
    return this.building
  }
  setWanted(NN) {
    this.wanted = NN
  }
  setPlanes(NN, nN) {
    NN === this.near && nN === this.far || (this.near = NN, this.far = nN, this.unproject[0] = NN / (nN - NN), this.unproject[1] = nN * NN / (nN - NN), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var NN, nN;
    return null !== (NN = null === (nN = this.copy) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
  }
  execute(NN, nN) {
    var eN;
    null === (eN = this.retired) || void 0 === eN || eN.destroy(), this.retired = null;
    const tN = Jn(nN),
      ON = NN._transparentBindings,
      VN = this.wanted && this.pipeline ? this.splitIndex(ON) : -1,
      uN = NN._colorAttachment,
      KN = uN.resolveTarget;
    VN >= 0 && (uN.resolveTarget = void 0, RF(NN, !0));
    let HN = tN.beginRenderPass(NN._renderPassDescriptor);
    HN.setBindGroup(0, NN._sceneBG);
    let FN = this.drawList(HN, nN, NN._opaqueBindings, 0, NN._opaqueBindings.length);
    if (FN += this.drawList(HN, nN, NN._directBindings, 0, NN._directBindings.length), FN += this.drawList(HN, nN, ON, 0, VN >= 0 ? VN : ON.length), HN.end(), VN < 0) return FN;
    RF(NN);
    const fN = NN._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: rN,
        stencilLoadOp: dN
      } = fN,
      LN = uN.loadOp;
    uN.resolveTarget = KN;
    try {
      this.copyDepth(tN, NN), uN.loadOp = "load", fN.depthLoadOp = "load", dN && (fN.stencilLoadOp = "load"), HN = tN.beginRenderPass(NN._renderPassDescriptor), HN.setBindGroup(0, NN._sceneBG), FN += this.drawList(HN, nN, ON, VN, ON.length), HN.end()
    } finally {
      uN.loadOp = LN, fN.depthLoadOp = rN, fN.stencilLoadOp = dN
    }
    return FN
  }
  splitIndex(NN) {
    for (let nN = 0; nN < NN.length; nN++)
      if (NN[nN].renderable === this.splitBefore) return nN;
    return -1
  }
  drawList(NN, nN, eN, tN, ON) {
    let VN = null,
      uN = 0;
    for (let KN = tN; KN < ON; KN++) {
      const tN = eN[KN],
        ON = tN.renderable.mesh;
      ON && !1 === ON.visible || (tN.pipeline !== VN && (NN.setPipeline(tN.pipeline), VN = tN.pipeline), uN += tN.draw(NN, nN))
    }
    return uN
  }
  copyDepth(NN, nN) {
    var eN, tN;
    const ON = (null !== (eN = nN._config.depth) && void 0 !== eN ? eN : nN._config.rt)._depthTexture,
      VN = (null === (tN = this.copy) || void 0 === tN ? void 0 : tN.source) === ON ? this.copy : this.remakeCopy(ON),
      uN = NN.beginRenderPass(VN.pass);
    uN.setPipeline(this.pipeline), uN.setBindGroup(0, VN.bindGroup), uN.draw(3), uN.end()
  }
  remakeCopy(NN) {
    var nN, eN;
    this.retired = null !== (nN = null === (eN = this.copy) || void 0 === eN ? void 0 : eN.texture) && void 0 !== nN ? nN : null;
    const tN = this.device.createTexture({
        label: "scene-depth",
        size: [NN.width, NN.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      ON = tN.createView(),
      VN = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: NN.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      uN = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: ON,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: NN,
      texture: tN,
      view: ON,
      bindGroup: VN,
      pass: uN
    }, this.copy
  }
}
const mF = "rgba8unorm";

function WF(NN) {
  return NN ? 15 : 1
}
class zF {
  constructor(NN, nN, eN, tN) {
    this.device = NN, this.terrain = tN, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = nN._targetSignature._sampleCount > 1, this.cameraBuffer = NN.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = NN.createBindGroupLayout({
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
    const ON = NN.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = NN.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: ON,
      entries: []
    });
    const VN = NN.createShaderModule({
      label: "sun-shadow-mask",
      code: (uN = this.edge, `${(0,pn.H)()}${lt({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${uN?ct:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${WF(uN)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${uN?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var uN;
    NN.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: NN.createPipelineLayout({
        bindGroupLayouts: [this.layout, ON, ON, MK(NN, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: VN,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: VN,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((NN => {
      this.pipeline = NN, this.building = !1
    }), (NN => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", NN)
    }));
    const KN = nN._executeWithTransmission;
    nN._executeWithTransmission = NN => this.execute(nN, eN, (() => KN ? KN(NN) : function(NN, nN) {
      const eN = Jn(nN).beginRenderPass(NN._renderPassDescriptor);
      eN.setBindGroup(0, NN._sceneBG);
      let tN = qF(eN, nN, NN._opaqueBindings);
      return tN += qF(eN, nN, NN._directBindings), tN += qF(eN, nN, NN._transparentBindings), eN.end(), tN
    }(nN, eN)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var NN, nN;
    return null !== (NN = null === (nN = this.targets) || void 0 === nN ? void 0 : nN.maskView) && void 0 !== NN ? NN : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(NN) {
    ! function(NN, nN) {
      const eN = NN.worldMatrix,
        tN = NN.projectionMatrix,
        ON = 1 / tN[0],
        VN = 1 / tN[5],
        uN = NN.far * NN.near / (NN.far - NN.near);
      nN[0] = NN.eye[0], nN[1] = NN.eye[1], nN[2] = NN.eye[2], nN[3] = 2 ** -23 / uN, nN[4] = eN[0] * ON, nN[5] = eN[1] * ON, nN[6] = eN[2] * ON, nN[7] = uN, nN[8] = eN[4] * VN, nN[9] = eN[5] * VN, nN[10] = eN[6] * VN, nN[11] = NN.near / (NN.far - NN.near), nN[12] = eN[8], nN[13] = eN[9], nN[14] = eN[10], nN[15] = 0
    }(NN, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(NN, nN, eN) {
    if (this.retire(), !this.terrain.readsMask) return eN();
    const tN = this.targetsFor(NN),
      ON = Jn(nN),
      VN = NN._renderPassDescriptor.depthStencilAttachment;
    this.edge || (tN.prepass.depthStencilAttachment.view = VN.view);
    const uN = this.terrain.drawPrepass(ON, tN.prepass, NN._sceneBG);
    if (0 === uN) return eN();
    if (this.trace(ON, tN), this.edge) return uN + 1 + eN();
    const {
      depthLoadOp: KN,
      stencilLoadOp: HN
    } = VN;
    VN.depthLoadOp = "load", HN && (VN.stencilLoadOp = "load");
    try {
      return uN + 1 + eN()
    } finally {
      VN.depthLoadOp = KN, VN.stencilLoadOp = HN
    }
  }
  trace(NN, nN) {
    const eN = this.terrain.sunShadowGroup(),
      tN = NN.beginRenderPass(nN.trace);
    this.pipeline && eN && (tN.setPipeline(this.pipeline), tN.setBindGroup(0, nN.bindGroup), tN.setBindGroup(1, this.empty), tN.setBindGroup(2, this.empty), tN.setBindGroup(3, eN), tN.draw(3)), tN.end()
  }
  retire() {
    const NN = this.retired;
    var nN;
    NN && (NN.mask.destroy(), NN.normals.destroy(), null === (nN = NN.depth) || void 0 === nN || nN.destroy(), this.retired = null)
  }
  targetsFor(NN) {
    var nN, eN;
    const tN = (null !== (nN = NN._config.depth) && void 0 !== nN ? nN : NN._config.rt)._depthTexture;
    return (null === (eN = this.targets) || void 0 === eN ? void 0 : eN.source) === tN ? this.targets : this.remake(NN, tN)
  }
  remake(NN, nN) {
    var eN;
    this.retired = this.targets;
    const tN = [nN.width, nN.height],
      ON = this.device.createTexture({
        label: "sun-shadow-mask",
        size: tN,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      VN = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: tN,
        format: mF,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      uN = null !== (eN = NN._targetSignature._depthStencilFormat) && void 0 !== eN ? eN : nN.format,
      KN = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: tN,
        format: uN,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      HN = NN._renderPassDescriptor.depthStencilAttachment,
      FN = uN.includes("stencil"),
      fN = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: VN.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: KN ? KN.createView() : HN.view,
          depthClearValue: HN.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...FN ? {
            stencilClearValue: HN.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      rN = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== KN && void 0 !== KN ? KN : nN).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: VN.createView()
        }]
      }),
      dN = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: ON.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [WF(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: nN,
      mask: ON,
      maskView: ON.createView(),
      normals: VN,
      depth: KN,
      bindGroup: rN,
      prepass: fN,
      trace: dN
    }, this.targets
  }
}

function qF(NN, nN, eN) {
  let tN = null,
    ON = 0;
  for (const VN of eN) {
    const eN = VN.renderable.mesh;
    eN && !1 === eN.visible || (VN.pipeline !== tN && (NN.setPipeline(VN.pipeline), tN = VN.pipeline), ON += VN.draw(NN, nN))
  }
  return ON
}
const AF = 6e4,
  Nf = {
    status: "ok"
  },
  nf = {
    status: "skipped"
  };
async function ef(NN, nN) {
  const {
    isCancelled: eN
  } = NN;
  if (eN()) return {
    status: "HV"
  };
  const {
    target: tN
  } = nN;
  if (!tN) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const ON = [],
    VN = Promise.all(Array.from(new Set(NN.materials), (async eN => {
      ON.push(await async function(NN, nN, eN, tN) {
        const ON = {
          lighting: NN.lighting,
          dirLightCount: Math.min(NN.dirLightCount, 4),
          cB: NN.runtime
        };
        try {
          const VN = nN.material(tN);
          return VN && XO(nN.programKey(VN, !1, ON)) ? (await VN.ready, NN.isCancelled() ? Nf : VN.bindGroupLayout ? await async function(NN, nN, eN, tN) {
            const {
              device: ON
            } = NN;
            let VN, uN;
            ON.pushErrorScope("validation");
            try {
              VN = NN.pipelineBuild(nN, eN, tN)
            } finally {
              uN = ON.popErrorScope().catch((() => null))
            }
            const [KN, HN] = await Promise.all([uN, VN.built.then((() => null), (NN => null !== NN && void 0 !== NN ? NN : new Error("pipeline failed")))]);
            if (!KN && !HN) return Nf;
            const FN = await tf(VN.module),
              fN = FN.length > 0 ? FN.map((NN => `${VN.name} ${NN.lineNum}:${NN.linePos}: ${NN.message}`)).join("\n") : `${VN.name}: ${Of(null!==HN&&void 0!==HN?HN:KN)}`;
            return {
              status: "failed",
              material: nN.model.name,
              message: fN
            }
          }(nN, VN, nN.programKey(VN, "none" !== VN.texture, ON), eN): (console.warn(`Shader pack: skipped the compile check for "${tN.name}", whose textures failed to load`), nf)) : Nf
        } catch (VN) {
          return {
            status: "failed",
            material: tN.name,
            message: Of(VN)
          }
        }
      }(NN, nN, tN, eN))
    }))),
    uN = function(NN, nN) {
      let eN, tN, ON = !1;
      const VN = new Promise((VN => {
        var uN;
        eN = setTimeout((() => {
          VN("timeout")
        }), null !== (uN = nN.timeoutMs) && void 0 !== uN ? uN : AF), tN = setInterval((() => {
          nN.isCancelled() && VN("HV")
        }), 50), NN.lost.then((() => {
          ON = !0, VN("lost")
        }))
      }));
      return {
        signal: VN,
        lost: () => ON,
        dispose: () => {
          clearTimeout(eN), clearInterval(tN)
        }
      }
    }(nN.device, NN);
  let KN;
  try {
    KN = await Promise.race([VN.then((() => "done")), uN.signal])
  } finally {
    uN.dispose()
  }
  if ("HV" === KN || eN()) return {
    status: "HV"
  };
  const HN = ON.find((NN => "failed" === NN.status));
  return HN && "lost" !== KN && !uN.lost() && await new Promise((NN => {
    setTimeout(NN, 0)
  })), "lost" === KN || uN.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : HN ? {
    status: "failed",
    failure: {
      material: HN.material,
      message: HN.message
    }
  } : "timeout" === KN ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(FN=NN.timeoutMs)&&void 0!==FN?FN:AF)/1e3} s`), {
    status: "skipped"
  }) : ON.some((NN => "skipped" === NN.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var FN
}
async function tf(NN) {
  if (!NN) return [];
  try {
    return (await NN.getCompilationInfo()).messages.filter((NN => "error" === NN.type))
  } catch {
    return []
  }
}

function Of(NN) {
  var nN;
  return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.message) && void 0 !== nN ? nN : String(NN)
}

function Vf(NN, nN, eN, tN, ON) {
  XO(nN) ? tf(tN).then((nN => {
    const [tN] = nN;
    fn(NN, "terrain", eN, ON, tN ? `${tN.lineNum}:${tN.linePos} error: ${tN.message}` : null)
  })) : fn(NN, "terrain", eN, ON)
}
var uf = eN(41642),
  Kf = eN(41646),
  Hf = eN(41654),
  Ff = eN(5390);

function ff(NN, nN, eN, tN, ON) {
  const VN = Math.hypot(eN[0], eN[1], eN[2]);
  if (!(VN > 0)) return;
  const uN = [eN[0] / VN, eN[1] / VN, eN[2] / VN],
    KN = [Math.floor(nN[0]), Math.floor(nN[1]), Math.floor(nN[2])],
    HN = [0, 0, 0],
    FN = [1 / 0, 1 / 0, 1 / 0],
    fN = [1 / 0, 1 / 0, 1 / 0];
  for (let LN = 0; LN < 3; LN++) uN[LN] > 0 ? (HN[LN] = 1, FN[LN] = (KN[LN] + 1 - nN[LN]) / uN[LN], fN[LN] = 1 / uN[LN]) : uN[LN] < 0 && (HN[LN] = -1, FN[LN] = (KN[LN] - nN[LN]) / uN[LN], fN[LN] = -1 / uN[LN]);
  const {
    Gr: rN
  } = NN;
  let dN = NN.GNN(KN[0], KN[1], KN[2]);
  for (;;) {
    const nN = FN[0] < FN[1] ? FN[0] < FN[2] ? 0 : 2 : FN[1] < FN[2] ? 1 : 2;
    if (FN[nN] > tN) return;
    const eN = HN[nN] > 0 ? KN[nN] + 1 : KN[nN];
    KN[nN] += HN[nN], FN[nN] += fN[nN];
    const VN = NN.GNN(KN[0], KN[1], KN[2]),
      uN = VN !== dN && !(NN.opaque[dN] && NN.opaque[VN]);
    if (uN) {
      const tN = [KN[0], KN[1], KN[2]];
      tN[nN] = eN;
      const VN = Math.floor(tN[0] / rN),
        uN = Math.floor(tN[1] / rN),
        HN = Math.floor(tN[2] / rN);
      !NN.isDrawn(VN, uN, HN) && NN.hasParts(VN, uN, HN) && ON.add(`${VN},${uN},${HN}`)
    }
    if (uN && NN.occluders[VN]) return;
    dN = VN
  }
}

function rf(NN, nN) {
  return NN.group - nN.group || NN.nearest - nN.nearest
}
class df {
  constructor(NN, nN) {
    this.device = NN, this.ZY = nN, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var NN;
    const nN = null !== (NN = this.free.pop()) && void 0 !== NN ? NN : this.next++;
    if (8 * nN >= this.data.length) {
      const NN = new Float32Array(2 * this.data.length);
      NN.set(this.data), this.data = NN, this.words = new Uint32Array(NN.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.ZY()
    }
    return nN
  }
  release(NN) {
    this.free.push(NN)
  }
  set(NN, nN, eN, tN, ON) {
    const VN = 8 * NN + cO;
    this.data[VN] = nN, this.data[VN + 1] = eN, this.data[VN + 2] = tN, this.setVisibility(NN, ON)
  }
  setVisibility(NN, nN) {
    this.data[8 * NN + oO] = nN, this.markDirty(NN, NN)
  }
  setFaces(NN, nN, eN) {
    const tN = 8 * NN;
    this.words[tN + yO] = nN, this.words[tN + CO] = eN, this.markDirty(NN, NN)
  }
  markDirty(NN, nN) {
    this.dirtyMin = Math.min(this.dirtyMin, NN), this.dirtyMax = Math.max(this.dirtyMax, nN)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const Lf = sO,
  Bf = !0;
const jf = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: Lf.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  Tf = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class hf {
  constructor(NN) {
    this.device = NN, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(gO), this.dirLightUniforms = this.frameUniforms.subarray(YO.dirLights, YO.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Mn.b)(), this.faceGroups = !0, this.visibilityGraph = Bf, this.visCull = Bf, this.visCheck = !1, this.visCullMinDistance = Hf.g, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new gf, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.cB = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new PF(NN, ((NN, nN) => this.recordsGroup(NN, nN))), this.slots = new df(NN, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = wn(NN), this.frameLayout = NN.createBindGroupLayout({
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
    }), this.frameBuffer = NN.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = NN.createSampler({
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
      bind: (NN, nN) => this.createBinding(this.opaqueRenderable, nN, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (NN, nN) => this.createBinding(this.transparentRenderable, nN, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(NN, nN) {
    this.sceneDepth = new EF(this.device, this.transparentRenderable, NN, nN)
  }
  createFrameBindGroup() {
    let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== NN && void 0 !== NN ? NN : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== nN && void 0 !== nN ? nN : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(NN, nN) {
    const eN = null !== nN && void 0 !== nN ? nN : NN;
    let tN = this.recordsGroups.get(eN);
    return tN || (tN = this.createFrameBindGroup(NN, nN), this.recordsGroups.set(eN, tN)), tN
  }
  setChunkMesh(NN, nN, eN) {
    var tN;
    let ON = this.chunks.get(NN);
    ON ? (this.dropPending(ON), this.remeshOwed.delete(ON)) : (ON = {
      mesh: NN,
      slot: this.slots.allocate(),
      origin: [eN[0], eN[1], eN[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: NN.visibility,
      fL: 0,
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
    }, this.chunks.set(NN, ON), this.writeSlot(ON));
    const VN = (0, vF.g)(nN),
      uN = {
        material: NN.material ? this.materialFor(NN.material) : null,
        packed: !!nN.packedVertices,
        vertexCount: VN,
        faceCount: VN / 4,
        faceGroups: null !== (tN = nN.faceGroups) && void 0 !== tN ? tN : null
      };
    if (0 === uN.faceCount) return this.geometry.release(ON), void this.setShape(ON, uN);
    const KN = this.geometry.replace(ON, nN, uN.faceCount, VN, this.lighting);
    if ("tooBig" === KN) return this.setShape(ON, uN), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${ON.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === KN ? (ON.pendingLosses = 0, this.setShape(ON, uN), this.setFaces(ON)) : this.pending.set(ON, {
      ...uN,
      slot: ON.slot,
      vertices: KN,
      lit: !1
    }), nN.CB && this.setChunkMeshLight(NN, nN.CB)
  }
  setChunkMeshLight(NN, nN) {
    const eN = this.chunks.get(NN);
    var tN;
    eN && this.geometry.setLight(null !== (tN = this.pending.get(eN)) && void 0 !== tN ? tN : eN, nN)
  }
  setShape(NN, nN) {
    NN.material = nN.material, NN.packed = nN.packed, NN.vertexCount = nN.vertexCount, NN.faceCount = nN.faceCount;
    const {
      faceGroups: eN
    } = nN;
    if (NN.faceGroups = eN, eN) {
      const nN = uf.n;
      NN.planePX = eN[nN], NN.planeNX = eN[nN + 1], NN.planePY = eN[nN + 2], NN.planeNY = eN[nN + 3], NN.planePZ = eN[nN + 4], NN.planeNZ = eN[nN + 5]
    }
    this.drawWhole(NN)
  }
  setFaces(NN) {
    NN.packed && this.slots.setFaces(NN.slot, NN.vertices.start + NN.faceCount, NN.faceCount)
  }
  dropPending(NN) {
    const nN = this.pending.get(NN);
    nN && (this.geometry.release(nN), this.pending.delete(NN))
  }
  settlePending(NN, nN) {
    const eN = nN.vertices,
      {
        page: tN
      } = eN;
    tN.lost(eN) ? (this.dropPending(NN), this.remeshOwed.add(NN)) : tN.draws(eN, this.lighting) ? (NN.pendingLosses = 0, this.geometry.release(NN), this.pending.delete(NN), this.setShape(NN, nN), NN.vertices = eN, NN.lit = nN.lit, this.setFaces(NN)) : this.lighting && !nN.lit && this.geometry.lightFullSky([nN], nN.vertexCount)
  }
  drawStats() {
    let NN = this.transparent.length;
    for (const nN of this.opaqueBatches) NN += nN.meshes.length;
    return {
      drawn: NN,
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
  removeChunkMesh(NN) {
    const nN = this.chunks.get(NN);
    nN && (this.dropPending(nN), this.remeshOwed.delete(nN), this.geometry.release(nN), this.slots.release(nN.slot), this.chunks.delete(NN))
  }
  remeshLost(NN, nN) {
    this.geometry.release(nN), this.remesh(NN, nN, nN.lostRemeshes++)
  }
  remesh(NN, nN, eN) {
    nN.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** eN);
    const tN = NN.ar,
      [ON, VN, uN] = tN.wuN(nN.origin[0], nN.origin[1], nN.origin[2]),
      KN = tN.vj.Ij(ON, VN, uN);
    KN && (KN.Dj = !0, KN.kj = !0, tN.pj(KN, !1))
  }
  chooseFaceRanges(NN, nN, eN) {
    const tN = this.faceRanges;
    NN.faceMask = eN, NN.rangeCount = (0, Kf.o)(nN, eN, tN), NN.first0 = tN[0], NN.count0 = tN[1], NN.first1 = tN[2], NN.count1 = tN[3]
  }
  drawWhole(NN) {
    NN.faceMask = -1, NN.faceEpoch = -1, NN.rangeCount = 1, NN.first0 = 0, NN.count0 = NN.faceCount
  }
  writeSlot(NN) {
    const [nN, eN, tN] = this.originOffset;
    this.slots.set(NN.slot, NN.origin[0] - nN, NN.origin[1] - eN, NN.origin[2] - tN, NN.visibility)
  }
  materialFor(NN) {
    const nN = this.materials.get(NN);
    if (nN) return nN;
    const eN = SF(NN);
    if (!eN) return this.warnOnce(`material:${NN.name}`, `Lite terrain cannot draw material "${NN.name}"; its chunks are skipped.`), null;
    const {
      model: tN,
      atlas: ON,
      texture: VN,
      animated: uN,
      uniformData: KN
    } = eN, HN = {
      id: this.materials.size,
      model: tN,
      texture: VN,
      animated: uN,
      uniformData: KN,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${NN.name}`,
        size: KN.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: eN.liquid,
      customRenderMat: eN.customRenderMat,
      atlasCount: 0,
      teN: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(NN, HN), this.device.queue.writeBuffer(HN.uniformBuffer, 0, KN), HN.ready = this.createMaterialBindGroup(HN, ON).catch((nN => {
      console.error(`Lite terrain failed to load the textures of material "${NN.name}"`, nN)
    })), HN
  }
  materialLayout(NN) {
    const nN = function(NN) {
        const nN = ["uniforms"];
        if ("atlas" === NN.texture) {
          NN.animated && nN.push("animData"), nN.push("sampler");
          for (let eN = 0; eN < NN.atlasCount; eN++) nN.push("textureArray")
        } else "single" === NN.texture && nN.push("sampler", "texture");
        return nN
      }(NN),
      eN = nN.join(",");
    let tN = this.materialLayouts.get(eN);
    if (!tN) {
      const NN = GPUShaderStage.FRAGMENT;
      tN = this.device.createBindGroupLayout({
        label: `terrain-material-${eN}`,
        entries: nN.map(((nN, eN) => {
          switch (nN) {
            case "uniforms":
              return {
                binding: eN, visibility: GPUShaderStage.VERTEX | NN, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: eN, visibility: GPUShaderStage.VERTEX | NN, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: eN, visibility: NN, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: eN, visibility: NN, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: eN, visibility: NN, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(eN, tN)
    }
    return tN
  }
  async createMaterialBindGroup(NN, nN) {
    const eN = [{
      buffer: NN.uniformBuffer
    }];
    if (nN) {
      const tN = await nn(this.device, nN.sources);
      NN.atlasCount = tN.length, NN.teN = tN[0].layerWidth, NN.atlasLayers = tN[0].layers, nN.animDataPerTex && eN.push({
        buffer: EN(this.device, Float32Array.from(nN.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), eN.push(this.sampler);
      for (const NN of tN) eN.push(NN.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === NN.texture) {
      const {
        url: nN
      } = NN.model.diffuseTexture.source, {
        pixels: tN,
        width: ON,
        height: VN
      } = await Nn(nN);
      eN.push(this.sampler), eN.push(WN(this.device, tN, ON, VN, 1, `terrain-${nN}`).createView({
        dimension: "2d"
      }))
    }
    const tN = this.materialLayout(this.programKey(NN, !1));
    NN.bindGroupLayout = tN, NN.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${NN.model.name}`,
      layout: tN,
      entries: eN.map(((NN, nN) => ({
        binding: nN,
        resource: NN
      })))
    })
  }
  programKey(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const tN = eN ? eN.lighting : this.lighting,
      ON = eN ? eN.cB : this.cB,
      VN = {
        texture: NN.texture,
        atlasCount: NN.atlasCount,
        teN: NN.teN,
        atlasLayers: NN.atlasLayers,
        animated: NN.animated,
        alphaTest: NN.model.transparencyMode === ZN.q.alphaTest,
        lighting: tN,
        dirLightCount: eN ? eN.dirLightCount : this.dirLightCount,
        packed: nN
      };
    if (!ON) return VN;
    const uN = this.shaderPackFields(NN, ON),
      KN = "atlas" === NN.texture && NN.model.transparencyMode === ZN.q.opaque && LO(uN.packVariant);
    return {
      ...VN,
      ...uN,
      alphaTest: VN.alphaTest || KN
    }
  }
  shaderPackFields(NN, nN) {
    const eN = this.packVariant(NN, nN);
    return void 0 === eN ? rO : {
      packVariant: eN,
      liquid: NN.liquid
    }
  }
  packVariant(NN, nN) {
    return NN.customRenderMat ? void 0 : function(NN, nN) {
      const eN = NN ? NN.defineFor(nN ? "liquid" : "terrain") : 0;
      return 0 === eN ? void 0 : eN
    }(nN, NN.liquid)
  }
  isBlended(NN) {
    return NN.model.transparencyMode === ZN.q.alphaBlend
  }
  shaderModule(NN, nN) {
    let eN = this.modules.get(NN);
    return eN || (eN = this.device.createShaderModule({
      label: nN,
      code: NN
    }), this.modules.set(NN, eN)), eN
  }
  pipelineFor(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!NN.bindGroupLayout) return null;
    if (!tN) return this.pipelineOf(NN, nN, eN);
    const ON = this.pipelineIdNow(NN, nN, !0, eN),
      VN = this.pipelines.get(ON);
    if (VN) return VN;
    const uN = this.pipelineOf(NN, nN, eN);
    return uN && void 0 === VN && this.startPipeline(ON, NN, {
      ...this.programKey(NN, nN),
      resting: tN
    }, eN), uN
  }
  pipelineOf(NN, nN, eN) {
    const tN = this.pipelineIdNow(NN, nN, !1, eN),
      ON = this.pipelines.get(tN);
    return void 0 !== ON ? ON : (this.startPipeline(tN, NN, this.programKey(NN, nN), eN), null)
  }
  pipelineIdNow(NN, nN, eN, tN) {
    const {
      lighting: ON,
      dirLightCount: VN
    } = this, {
      transparencyMode: uN,
      backFaceCulling: KN
    } = NN.model, HN = this.packVariant(NN, this.cB), FN = (nN ? 2 : 0) + (eN ? 1 : 0), fN = NN.pipelineIds[FN];
    if (null !== fN && fN.lighting === ON && fN.dirLightCount === VN && fN.packVariant === HN && fN.transparencyMode === uN && fN.cull === KN && fN.atlasCount === NN.atlasCount && fN.teN === NN.teN && fN.atlasLayers === NN.atlasLayers && fN.colorFormat === tN._colorFormat && fN.depthStencilFormat === tN._depthStencilFormat && fN.sampleCount === tN._sampleCount) return fN.id;
    const rN = this.programKey(NN, nN),
      dN = this.pipelineId(NN, eN ? {
        ...rN,
        resting: eN
      } : rN, tN);
    return NN.pipelineIds[FN] = {
      id: dN,
      lighting: ON,
      dirLightCount: VN,
      packVariant: HN,
      transparencyMode: uN,
      cull: KN,
      atlasCount: NN.atlasCount,
      teN: NN.teN,
      atlasLayers: NN.atlasLayers,
      colorFormat: tN._colorFormat,
      depthStencilFormat: tN._depthStencilFormat,
      sampleCount: tN._sampleCount
    }, dN
  }
  pipelineId(NN, nN, eN) {
    return Rf(nN, this.isBlended(NN), NN.model.backFaceCulling, eN)
  }
  pipelineBuild(NN, nN, eN) {
    var tN;
    const ON = this.pipelineId(NN, nN, eN);
    return null !== (tN = this.builds.get(ON)) && void 0 !== tN ? tN : this.startPipeline(ON, NN, nN, eN)
  }
  startPipeline(NN, nN, eN, tN) {
    var ON;
    this.pipelines.set(NN, null);
    const VN = SO(eN),
      uN = this.isBlended(nN),
      KN = this.shadowMask && tN._depthStencilFormat ? function(NN, nN, eN, tN) {
        if (void 0 === NN.packVariant || NN.liquid || nN) return "none";
        const ON = (0, vn.h)(NN.packVariant);
        return null === ON || void 0 === ON || !ON.sunShadow || !Ut(ON, eN) || ON.discards || NN.alphaTest && LO(NN.packVariant) ? "none" : tN ? "edge" : "plain"
      }(eN, uN, !!this.sunShadow, tN._sampleCount > 1) : "none";
    let HN;
    try {
      HN = kO(eN, !!this.sunShadow, KN)
    } catch (TN) {
      if (!XO(eN)) throw TN;
      return this.failedPackBuild(NN, eN, VN, TN)
    }
    const FN = this.shaderModule(HN, VN),
      fN = [];
    eN.packed || (fN.push(function(NN, nN) {
      const eN = [{
        shaderLocation: Lf.position,
        offset: ce.f.Ze,
        format: "float32x3"
      }, {
        shaderLocation: Lf.normal,
        offset: ce.f.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: Lf.color,
        offset: ce.f.colorOffset,
        format: "unorm8x4"
      }];
      return NN && eN.push({
        shaderLocation: Lf.uv,
        offset: ce.f.uvOffset,
        format: "float32x2"
      }), nN && eN.push({
        shaderLocation: Lf.blockFlagWords,
        offset: ce.f.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: ce.f.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: eN
      }
    }("none" !== eN.texture, XO(eN))), eN.lighting && fN.push(jf));
    const rN = nN.model.backFaceCulling,
      dN = {
        label: VN,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, nN.bindGroupLayout, ...kK(this.device, eN, !!this.sunShadow, "none" !== KN)]
        }),
        vertex: {
          module: FN,
          entryPoint: "mainVertex",
          buffers: fN
        },
        fragment: Rn({
          module: FN,
          entryPoint: "mainFragment"
        }, tN, uN ? Tf : null),
        depthStencil: tN._depthStencilFormat ? {
          format: tN._depthStencilFormat,
          depthCompare: null !== (ON = tN._depthCompare) && void 0 !== ON ? ON : Zn,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: tN._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: rN ? "back" : "none"
        }
      },
      LN = eN.resting ? 0 : 1;
    this.compiling += LN;
    const BN = "none" === KN ? this.device.createRenderPipelineAsync(dN) : this.startMaskPipelines(FN, dN, "edge" === KN);
    BN.then((nN => {
      this.compiling -= LN, this.pipelines.set(NN, nN)
    }), (NN => {
      this.compiling -= LN, console.error(`Lite terrain pipeline ${VN} failed`, NN), Vf(this.device, eN, VN, FN, NN)
    }));
    const jN = {
      name: VN,
      module: FN,
      built: BN
    };
    return this.builds.set(NN, jN), jN
  }
  startMaskPipelines(NN, nN, eN) {
    const tN = nN.depthStencil,
      ON = this.device.createRenderPipelineAsync(eN ? nN : {
        ...nN,
        depthStencil: {
          ...tN,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      VN = this.device.createRenderPipelineAsync({
        ...nN,
        label: `${nN.label}-prepass`,
        fragment: {
          module: NN,
          entryPoint: "prepassFragment",
          targets: [{
            format: mF
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([ON, VN]).then((NN => {
      let [nN, eN] = NN;
      return this.prepassOf.set(nN, eN), this.maskPipelines++, nN
    }))
  }
  failedPackBuild(NN, nN, eN, tN) {
    console.error(`Lite terrain pipeline ${eN} failed`, tN), Vf(this.device, nN, eN, null, tN);
    const ON = Promise.reject(tN);
    ON.catch((() => {}));
    const VN = {
      name: eN,
      module: null,
      built: ON
    };
    return this.builds.set(NN, VN), VN
  }
  checkShaderPack(NN) {
    return ef(NN, {
      device: this.device,
      target: this.target,
      material: NN => this.materialFor(NN),
      programKey: (NN, nN, eN) => this.programKey(NN, nN, eN),
      pipelineBuild: (NN, nN, eN) => this.pipelineBuild(NN, nN, eN)
    })
  }
  createBinding(NN, nN, eN) {
    return this.target = nN, {
      renderable: NN,
      pipeline: cn(this.device, nN),
      draw: NN => {
        this.geometry.setDrawing(!0);
        try {
          return eN ? this.drawTransparent(NN, nN) : this.drawOpaque(NN, nN)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(NN, nN) {
    var eN, tN, ON, VN;
    const {
      Qd: uN
    } = NN;
    this.lighting = NN.NT;
    const KN = (0, gF.C)(nN);
    this.dirLightCount = Math.min(KN, 4), this.cB = null !== (eN = uN.cB) && void 0 !== eN ? eN : null, KN > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(NN, nN), this.animateMaterials(nN.animTick);
    const HN = uN.KL,
      FN = HN[0] !== this.originOffset[0] || HN[1] !== this.originOffset[1] || HN[2] !== this.originOffset[2];
    FN && (this.originOffset[0] = HN[0], this.originOffset[1] = HN[1], this.originOffset[2] = HN[2]);
    const fN = nN.eye;
    this.eye[0] = fN[0], this.eye[1] = fN[1], this.eye[2] = fN[2], this.writeShaderPackInputs();
    const rN = nN.projectionMatrix,
      dN = 0 === rN[15];
    let LN = 0;
    (FN || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: BN
    } = this;
    yn(this.transparentRenderable._worldCenter, nN, Gn), this.resetBatches(dN), this.transparent.length = 0, this.unlit.length = 0;
    const jN = uN.ar.sr,
      TN = jN / 2 * Math.sqrt(3);
    let hN = 0;
    const RN = !!this.cB && dO(this.cB.defineFor("liquid"));
    let XN = !1;
    const YN = null !== (tN = null === (ON = uN.lG) || void 0 === ON ? void 0 : ON.visibility) && void 0 !== tN ? tN : null,
      gN = this.visCull && dN && 0 === this.compiling && null !== YN && uN.ar.bFN[0] >= this.visCullMinDistance ? this.target : null,
      JN = this.visPassable,
      iN = this.visCandidates,
      wN = this.visCandidateBatches;
    JN.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let ZN = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let bN = 0;
    const GN = (NN, eN) => {
      if (!eN) return this.transparent.push(NN), void(bN += 2 * NN.faceCount);
      if (null !== NN.faceGroups && eN.faceCull) {
        if (0 === LN && (LN = (0, Kf.d)(rN, nN.renderWidth, nN.renderHeight), LN !== this.faceFocalPx && (this.faceFocalPx = LN, BN = ++this.faceEpoch)), NN.faceEpoch !== BN) {
          NN.faceEpoch = BN;
          const nN = Math.sqrt(NN.fL) + TN,
            eN = (0, Kf.h)(NN.planePX, NN.planeNX, NN.planePY, NN.planeNY, NN.planePZ, NN.planeNZ, this.eye[0] - (NN.origin[0] - this.originOffset[0]), this.eye[1] - (NN.origin[1] - this.originOffset[1]), this.eye[2] - (NN.origin[2] - this.originOffset[2]), (0, Kf.e)(nN, LN));
          eN !== NN.faceMask && this.chooseFaceRanges(NN, NN.faceGroups, eN)
        }
        if (0 === NN.rangeCount) return
      } else - 1 !== NN.faceMask && this.drawWhole(NN);
      eN.meshes.push(NN), bN += 2 * ((NN.rangeCount > 0 ? NN.count0 : 0) + (NN.rangeCount > 1 ? NN.count1 : 0))
    };
    for (const [cN, oN] of this.pending) this.settlePending(cN, oN);
    for (const cN of this.remeshOwed) performance.now() >= cN.lostRetryAt && (this.remeshOwed.delete(cN), this.remesh(uN, cN, cN.pendingLosses++));
    for (const cN of this.chunks.values()) {
      FN && this.writeSlot(cN);
      const NN = cN.mesh.visibility;
      NN !== cN.visibility && (cN.visibility = NN, this.slots.setVisibility(cN.slot, NN));
      const {
        material: eN
      } = cN;
      this.geometry.lost(cN) && performance.now() >= cN.lostRetryAt && this.remeshLost(uN, cN);
      const tN = !(null === eN || void 0 === eN || !eN.bindGroup) && this.geometry.backed(cN),
        ON = tN && this.lighting && !cN.vertices.page.twin;
      if (gN && (Number.isNaN(cN.key) && (cN.ci = Math.floor(cN.origin[0] / jN), cN.cj = Math.floor(cN.origin[1] / jN), cN.ck = Math.floor(cN.origin[2] / jN), cN.key = (0, Ff.f)(cN.ci, cN.cj, cN.ck)), (!tN || NN < 1 || ON || !this.batchDraws(eN, cN.packed, gN)) && this.visSeeThrough(cN, gN) && JN.add(cN.key)), !tN) continue;
      ON || (cN.lostRemeshes = 0);
      const VN = cN.origin[0] - this.originOffset[0],
        KN = cN.origin[1] - this.originOffset[1],
        HN = cN.origin[2] - this.originOffset[2];
      if (!(0, iF.d)(nN.frustum, VN, KN, HN, jN)) continue;
      const fN = VN + jN / 2 - this.eye[0],
        rN = KN + jN / 2 - this.eye[1],
        LN = HN + jN / 2 - this.eye[2];
      if (cN.fL = fN * fN + rN * rN + LN * LN, this.lighting && !cN.lit && (hN = Math.max(hN, cN.vertexCount), this.unlit.push(cN)), ON) continue;
      const BN = this.isBlended(eN) ? null : this.batchFor(eN, cN.packed, cN.vertices.page, 1 === NN, dN);
      gN ? (iN[ZN] = cN, wN[ZN++] = BN) : GN(cN, BN)
    }
    const sN = gN ? this.sweepVisibility(NN, nN, YN) : null;
    null === (VN = (0, VH.z)(uN)) || void 0 === VN || VN.update(nN.frustum, this.originOffset, jN, sN);
    for (let cN = 0; cN < ZN; cN++) {
      const NN = iN[cN];
      !sN || sN.isDrawn(NN.ci, NN.cj, NN.ck) ? GN(NN, wN[cN]) : (this.visCulledParts++, this.visCulledTriangles += 2 * NN.faceCount)
    }
    for (const cN of this.transparent) XN ||= RN && cN.material.liquid && !cN.material.customRenderMat;
    this.submittedTriangles = bN, sN && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(NN, nN, sN)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(XN) : XN && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && hN > 0 && this.geometry.lightFullSky(this.unlit, hN);
    for (const cN of this.opaqueBatches) this.chunkSorter.sort(cN.meshes, 1) || cN.meshes.sort(Xf);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Yf)
  }
  sweepVisibility(NN, nN, eN) {
    const {
      ar: tN
    } = NN.Qd, ON = tN.sr, VN = this.visPassable, uN = this.eye[0] + this.originOffset[0], KN = this.eye[1] + this.originOffset[1], HN = this.eye[2] + this.originOffset[2];
    if (!eN.eyeClear(uN, KN, HN, nN.near, nN.projectionMatrix, tN)) return null;
    const [FN, fN] = tN.bFN, rN = eN.update(uN, KN, HN, ON, FN, fN, VN);
    return this.visSweeps = eN.sweeps, rN ? eN : null
  }
  visSeeThrough(NN, nN) {
    const {
      material: eN
    } = NN;
    return (!eN || !this.isBlended(eN)) && (NN.mesh.visibility < 1 || !(null !== eN && void 0 !== eN && eN.bindGroup) || NN.faceCount > 0 && (!this.geometry.backed(NN) || this.lighting && !NN.vertices.page.twin) || !this.batchDraws(eN, NN.packed, nN))
  }
  batchDraws(NN, nN, eN) {
    var tN;
    const ON = nN ? 2 : 0;
    if (NN === this.visDrawsMaterial && function(NN, nN) {
        return 0 !== (NN & 1 << nN)
      }(this.visDrawsBits, ON)) return 0 !== (this.visDrawsBits & 2 << ON);
    let VN = null !== (tN = this.visBatchDraws.get(NN)) && void 0 !== tN ? tN : 0;
    if (!(VN & 1 << ON)) {
      VN |= 1 << ON | (!!NN.bindGroupLayout && this.canDraw(NN, nN) && !!this.pipelines.get(this.pipelineIdNow(NN, nN, !1, eN)) ? 2 << ON : 0), this.visBatchDraws.set(NN, VN)
    }
    return this.visDrawsMaterial = NN, this.visDrawsBits = VN, 0 !== (VN & 2 << ON)
  }
  runVisCheck(NN, nN, eN) {
    const {
      Qd: tN
    } = NN, {
      ar: ON
    } = tN, VN = ON.sr, uN = new Set;
    for (const LN of this.chunks.values()) uN.add(LN.key);
    const KN = pu.Matrix.FromArray(nN.viewProjectionMatrix).invert(),
      [HN, FN, fN] = this.originOffset,
      rN = new pu.AB,
      dN = function(NN, nN, eN, tN) {
        const ON = new Set;
        for (let VN = 0; VN < 27; VN++)
          for (let uN = 0; uN < 48; uN++) {
            const KN = eN((uN + .5) / 48 * 2 - 1, (VN + .5) / 27 * 2 - 1);
            ff(NN, nN, [KN[0] - nN[0], KN[1] - nN[1], KN[2] - nN[2]], tN, ON)
          }
        return ON
      }({
        GNN: (NN, nN, eN) => ON.GNN(NN, nN, eN),
        occluders: eN.occluders,
        opaque: eN.opaque,
        Gr: VN,
        isDrawn: (NN, nN, tN) => eN.isDrawn(NN, nN, tN),
        hasParts: (NN, nN, eN) => uN.has((0, Ff.f)(NN, nN, eN))
      }, [this.eye[0] + HN, this.eye[1] + FN, this.eye[2] + fN], ((NN, nN) => (pu.AB.TransformCoordinatesFromFloatsToRef(NN, nN, .5, KN, rN), [rN.x + HN, rN.y + FN, rN.z + fN])), (ON.bFN[0] + 1) * VN);
    this.visViolations = dN.size;
    for (const LN of dN) this.warnOnce(`vis:${LN}`, `Lite terrain cave culling skipped chunk ${LN}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const NN = this.cB;
    !NN || 0 === NN.defineFor("terrain") && 0 === NN.defineFor("liquid") || (this.shaderPackInputs ??= new UK(this.device, NN.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(NN, this.eye, this.lighting))
  }
  bindShaderPackInputs(NN, nN, eN) {
    var tN, ON, VN, uN;
    let KN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const HN = this.packVariant(nN, eN);
    if (void 0 === HN) return;
    this.shaderPackInputs || (this.shaderPackInputs = new UK(this.device, eN.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(eN, this.eye, this.lighting));
    const FN = dO(HN) ? null !== (tN = null === (ON = this.sceneDepth) || void 0 === ON ? void 0 : ON.view) && void 0 !== tN ? tN : this.standIn() : null,
      fN = KN ? null !== (VN = null === (uN = this.shadowMask) || void 0 === uN ? void 0 : uN.view) && void 0 !== VN ? VN : this.standIn() : null;
    this.shaderPackInputs.bind(NN, FN, pK(HN, !!this.sunShadow), fN, vK(HN), IK(HN), SK(HN))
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
    var NN, nN;
    return null !== (NN = null === (nN = this.shaderPackInputs) || void 0 === nN ? void 0 : nN.bindGroupFor(null, !0)) && void 0 !== NN ? NN : null
  }
  resetBatches(NN) {
    const nN = this.opaqueBatches;
    let eN = 0;
    for (const tN of nN) tN.meshes.length > 0 && (tN.meshes.length = 0, tN.faceCull = this.batchFaceCull(tN.material, NN), nN[eN++] = tN);
    nN.length = eN
  }
  orderBatches() {
    const NN = this.opaqueBatches;
    for (let nN = 0; nN < NN.length; nN++) {
      const eN = NN[nN];
      eN.group = nN;
      for (let tN = 0; tN < nN; tN++) {
        const nN = NN[tN];
        if (nN.material === eN.material && nN.packed === eN.packed) {
          eN.group = nN.group;
          break
        }
      }
      eN.nearest = eN.meshes.length > 0 ? eN.meshes[0].fL : 1 / 0
    }
    NN.sort(rf)
  }
  batchFor(NN, nN, eN, tN, ON) {
    for (const uN of this.opaqueBatches)
      if (uN.material === NN && uN.packed === nN && uN.page === eN && uN.resting === tN) return uN;
    const VN = {
      material: NN,
      packed: nN,
      page: eN,
      resting: tN,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(NN, ON)
    };
    return this.opaqueBatches.push(VN), VN
  }
  batchFaceCull(NN, nN) {
    return !(!nN || !(0, uf.t)(NN.model)) && (!this.cB || ! function(NN) {
      var nN;
      return !(null === (nN = (0, vn.h)(NN)) || void 0 === nN || !nN.movesVertices)
    }(this.packVariant(NN, this.cB)))
  }
  writeFrameUniforms(NN, nN) {
    const eN = this.frameUniforms,
      tN = YO;
    if ((0, gF.G)(NN, eN), eN[tN.fogInfos] = nN.fogEnabled ? nN.fogMode : 0, eN[tN.fogInfos + 1] = nN.fogStart, eN[tN.fogInfos + 2] = nN.fogEnd, eN[tN.fogInfos + 3] = nN.fogDensity, eN.set(nN.fogColour, tN.fogColour), eN[tN.outputHeight] = nN.renderHeight, eN.set(nN.ambientColour, tN.sceneAmbient), (0, gF.w)(nN, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const nN = (0, vF.k)(NN.Xj, NN.PB, NN.EB);
      for (let NN = 0; NN < 4; NN++) eN[tN.aoLevels + NN] = nN[NN] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, eN)
  }
  animateMaterials(NN) {
    const nN = JO.anim;
    for (const eN of this.materials.values()) eN.animated && (eN.uniformData[nN] = NN, this.device.queue.writeBuffer(eN.uniformBuffer, 4 * nN, eN.uniformData, nN, 1))
  }
  canDraw(NN, nN) {
    return !("atlas" === NN.texture && !nN) || (this.warnOnce(`stride:${NN.id}`, `Lite terrain: material "${NN.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(NN, nN) {
    let eN = 0;
    NN.setBindGroup(1, this.frameBindGroup);
    for (const tN of this.opaqueBatches) {
      if (!tN.meshes.length || !this.canDraw(tN.material, tN.packed)) continue;
      const ON = this.pipelineFor(tN.material, tN.packed, nN, tN.resting);
      ON && (NN.setPipeline(ON), NN.setBindGroup(2, tN.material.bindGroup), this.cB && this.bindShaderPackInputs(NN, tN.material, this.cB, this.prepassOf.has(ON)), eN += this.drawBatch(NN, tN))
    }
    return eN
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(NN, nN, eN) {
    const tN = this.target,
      ON = this.cB;
    if (!tN || !ON || 0 === this.maskPipelines) return 0;
    let VN = 0,
      uN = null;
    this.geometry.setDrawing(!0);
    try {
      for (const KN of this.opaqueBatches) {
        if (!KN.meshes.length || !this.canDraw(KN.material, KN.packed)) continue;
        const HN = this.pipelineFor(KN.material, KN.packed, tN, KN.resting),
          FN = HN && this.prepassOf.get(HN);
        FN && (uN || (uN = NN.beginRenderPass(nN), uN.setBindGroup(0, eN), uN.setBindGroup(1, this.frameBindGroup)), uN.setPipeline(FN), uN.setBindGroup(2, KN.material.bindGroup), this.bindShaderPackInputs(uN, KN.material, ON, !0), VN += this.drawBatch(uN, KN))
      }
    } finally {
      var KN;
      null === (KN = uN) || void 0 === KN || KN.end(), this.geometry.setDrawing(!1)
    }
    return VN
  }
  drawBatch(NN, nN) {
    let eN = 0;
    for (const tN of nN.meshes) {
      const {
        rangeCount: nN
      } = tN;
      nN > 0 && (eN += this.geometry.draw(NN, tN, this.lighting, tN.first0, tN.count0), nN > 1 && (eN += this.geometry.draw(NN, tN, this.lighting, tN.first1, tN.count1)))
    }
    return eN
  }
  drawTransparent(NN, nN) {
    let eN = 0,
      tN = null,
      ON = null;
    NN.setBindGroup(1, this.frameBindGroup);
    for (const VN of this.transparent) {
      const uN = VN.material;
      if (!this.canDraw(uN, VN.packed)) continue;
      const KN = this.pipelineFor(uN, VN.packed, nN);
      KN && (KN !== tN && (NN.setPipeline(KN), tN = KN, this.cB && this.bindShaderPackInputs(NN, uN, this.cB)), uN !== ON && (NN.setBindGroup(2, uN.bindGroup), ON = uN), eN += this.geometry.draw(NN, VN, this.lighting))
    }
    return eN
  }
}

function Rf(NN, nN, eN, tN) {
  return `${SO(NN)}|${NN.atlasLayers}|${NN.teN}|${nN}|${eN}|${tN._colorFormat}|${tN._depthStencilFormat}|${tN._sampleCount}`
}

function Xf(NN, nN) {
  return NN.fL - nN.fL
}

function Yf(NN, nN) {
  return nN.fL - NN.fL
}
class gf {
  constructor() {
    this.left = []
  }
  sort(NN, nN) {
    for (let eN = 0; eN < NN.length; eN++) {
      const nN = NN[eN].fL;
      if (nN - nN !== 0) return !1
    }
    return this.sortRange(NN, 0, NN.length, nN), !0
  }
  sortRange(NN, nN, eN, tN) {
    if (eN - nN <= 16) {
      for (let ON = nN + 1; ON < eN; ON++) {
        const eN = NN[ON],
          VN = tN * eN.fL;
        let uN = ON - 1;
        for (; uN >= nN && tN * NN[uN].fL > VN; uN--) NN[uN + 1] = NN[uN];
        NN[uN + 1] = eN
      }
      return
    }
    const ON = nN + eN >>> 1;
    if (this.sortRange(NN, nN, ON, tN), this.sortRange(NN, ON, eN, tN), tN * NN[ON - 1].fL <= tN * NN[ON].fL) return;
    const {
      left: VN
    } = this, uN = ON - nN;
    for (let fN = 0; fN < uN; fN++) VN[fN] = NN[nN + fN];
    let KN = 0,
      HN = ON,
      FN = nN;
    for (; KN < uN && HN < eN;) NN[FN++] = tN * NN[HN].fL < tN * VN[KN].fL ? NN[HN++] : VN[KN++];
    for (; KN < uN;) NN[FN++] = VN[KN++]
  }
}
const Jf = Math.ceil(102);

function wf(NN, nN, eN, tN) {
  let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nN;
  const VN = Math.min(nN, eN),
    uN = new Uint32Array(tt(tN));
  for (let KN = 0; KN < tN; KN++) {
    const nN = Math.floor(KN * VN / tN),
      eN = Math.max(nN + 1, Math.floor((KN + 1) * VN / tN));
    for (let HN = 0; HN < tN; HN++) {
      const FN = Math.floor(HN * VN / tN),
        fN = Math.max(FN + 1, Math.floor((HN + 1) * VN / tN));
      let rN = 0;
      for (let tN = nN; tN < eN; tN++)
        for (let nN = FN; nN < fN; nN++) NN[tN * ON + nN] >= Jf && rN++;
      if (2 * rN >= (eN - nN) * (fN - FN)) {
        const NN = HN + tN * KN;
        uN[NN >>> 5] |= 1 << (31 & NN)
      }
    }
  }
  return uN
}

function Zf(NN) {
  return Math.max(1, Math.min(16, NN))
}
class bf {
  constructor(NN, nN) {
    let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = NN, this.loadTexture = nN, this.warn = eN, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(NN, nN) {
    return (NN.E1 !== this.builtVersion || this.blockCaster.length !== nN) && (this.build(NN, nN), !0)
  }
  build(NN, nN) {
    this.builtVersion = NN.E1;
    const eN = new Uint16Array(nN),
      tN = new Map;
    for (let ON = 1; ON < nN; ON++) {
      const nN = this.classify(NN, ON, tN);
      if (null === nN || nN === qe) {
        eN[ON] = null === nN ? 0 : qe;
        continue
      }
      let VN = this.byKey.get(nN.key);
      void 0 === VN && (VN = this.allocate(nN), this.byKey.set(nN.key, VN)), eN[ON] = VN
    }
    this.blockCaster = eN, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(NN, nN) {
    const eN = NN.ReN[nN];
    if ("function" !== typeof eN) return eN;
    try {
      return eN()
    } catch (tN) {
      return this.warnOnce(`Sun shadows: no caster option for block ${nN}: ${tN instanceof Error?tN.message:String(tN)}`), null
    }
  }
  classify(NN, nN, eN) {
    const tN = this.option(NN, nN);
    if ("none" === tN) return null;
    if (tN && tN.planes.length > 0) {
      const NN = tN.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(NN)}`,
        planes: NN
      }
    }
    if (NN.lL[nN]) return null;
    const ON = NN.xL[nN] ? NN.nNN(nN) : null;
    if (ON && ON.length >= 6) {
      const NN = function(NN) {
        const nN = new Uint32Array(16);
        for (let eN = 0; eN + 6 <= NN.length; eN += 6) {
          const tN = [0, 1, 2].map((nN => Math.max(0, Math.ceil(8 * NN[eN + nN] - .5)))),
            ON = [0, 1, 2].map((nN => Math.min(7, Math.floor(8 * NN[eN + nN + 3] - .5))));
          for (let NN = tN[2]; NN <= ON[2]; NN++)
            for (let eN = tN[1]; eN <= ON[1]; eN++)
              for (let VN = tN[0]; VN <= ON[0]; VN++) {
                const tN = VN + 8 * (eN + 8 * NN);
                nN[tN >>> 5] |= 1 << (31 & tN)
              }
        }
        return nN
      }(ON);
      return function(NN) {
        return NN.every((NN => 4294967295 === NN))
      }(NN) ? qe : NN.every((NN => 0 === NN)) ? null : {
        kind: "shape",
        key: `shape:${NN.join(",")}`,
        mask: NN
      }
    }
    if (NN.bD[nN] || !NN.Yj[nN]) return null;
    const VN = [0, 1, 2, 3, 4, 5].map((tN => {
      const ON = NN.gj[6 * nN + tN];
      let VN = eN.get(ON);
      return void 0 === VN && (VN = function(NN) {
        if (!NN || NN.Cj) return null;
        const {
          eeN: nN,
          teN: eN,
          neN: tN
        } = NN;
        if (!nN || !eN || !(eN > 0) || void 0 === tN || !(tN >= 0)) return null;
        const ON = nN[0],
          VN = eN * eN * 4;
        if (!ON || ON.byteLength < VN) return null;
        const uN = Math.floor(ON.byteLength / VN),
          KN = nN[Math.floor(tN / uN)];
        if (!KN) return null;
        const HN = new Uint8Array(KN.buffer, KN.byteOffset, KN.byteLength),
          FN = tN % uN * VN;
        if (FN + VN > HN.length) return null;
        const fN = new Uint8Array(eN * eN);
        let rN = !1;
        for (let dN = 0; dN < fN.length; dN++) fN[dN] = HN[FN + 4 * dN + 3], rN ||= fN[dN] < Jf;
        return rN ? {
          alpha: fN,
          width: eN
        } : null
      }(NN.yj(ON)), eN.set(ON, VN)), VN
    }));
    if (VN.every((NN => null === NN))) return qe;
    const uN = Zf(Math.max(...VN.map((NN => {
        var nN;
        return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.width) && void 0 !== nN ? nN : 1
      })))),
      KN = new Uint32Array(tt(uN)).fill(4294967295),
      HN = VN.map((NN => null === NN ? KN : wf(NN.alpha, NN.width, NN.width, uN)));
    return {
      kind: "cutout",
      key: `cutout:${uN}:${HN.map((NN=>NN.join(","))).join("|")}`,
      size: uN,
      faces: HN
    }
  }
  allocate(NN) {
    if (this.nextCaster >= Ot) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const nN = this.nextCaster++;
    if (this.writeCaster(nN, Ae, 0, 0, 0), "shape" === NN.kind) {
      const eN = this.allocateMask(NN.mask.length);
      eN >= 0 && (this.sink(eN, NN.mask), this.writeCaster(nN, Nt, eN, 0, 8))
    } else if ("cutout" === NN.kind) {
      const eN = tt(NN.size),
        tN = this.allocateMask(6 * eN);
      if (tN >= 0) {
        const ON = new Uint32Array(6 * eN);
        NN.faces.forEach(((NN, nN) => {
          ON.set(NN, nN * eN)
        })), this.sink(tN, ON), this.writeCaster(nN, et, tN, 0, NN.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(nN, NN.planes).finally((() => {
      this.planesLoading--
    })));
    return nN
  }
  async loadPlanes(NN, nN) {
    const eN = await Promise.all(nN.map((NN => this.texture(NN.texture))));
    if (eN.some((NN => null === NN))) return;
    const tN = eN,
      ON = Zf(Math.max(...tN.map((NN => Math.min(NN.width, NN.height))))),
      VN = tt(ON),
      uN = this.allocateMask(nN.length * (4 + VN));
    if (uN < 0) return;
    const KN = new Uint32Array(nN.length * (4 + VN)),
      HN = 4 * nN.length;
    nN.forEach(((NN, nN) => {
      const eN = uN + HN + nN * VN;
      KN.set(function(NN, nN) {
        const [eN, tN] = NN.tangent, ON = Math.hypot(eN, tN) || 1, VN = eN / ON, uN = tN / ON, KN = NN.centre[0] * uN - NN.centre[1] * VN, HN = new Uint32Array(4);
        return new Float32Array(HN.buffer, 0, 3).set([VN, uN, KN]), HN[3] = nN, HN
      }(NN, eN), 4 * nN), KN.set(wf(tN[nN].alpha, tN[nN].width, tN[nN].height, ON), HN + nN * VN)
    })), this.sink(uN, KN), this.writeCaster(NN, nt, uN, nN.length, ON)
  }
  texture(NN) {
    let nN = this.textures.get(NN);
    return nN || (nN = this.loadTexture(NN).catch((nN => (this.warn(`Sun shadows: no mask for ${NN}: ${nN instanceof Error?nN.message:String(nN)}`), null))), this.textures.set(NN, nN)), nN
  }
  allocateMask(NN) {
    if (this.nextMaskWord + NN > Vt) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const nN = 32768 + this.nextMaskWord;
    return this.nextMaskWord += NN, nN
  }
  writeCaster(NN, nN, eN, tN, ON) {
    this.sink(0 + 4 * NN, Uint32Array.of(nN, eN, tN, ON))
  }
  warnOnce(NN) {
    this.warned.has(NN) || (this.warned.add(NN), this.warn(NN))
  }
}
var Gf = eN(5360);

function sf(NN) {
  return !NN.Dj && !NN.rM && !NN.fj
}

function of() {
  return {
    bricks: new Uint32Array(le),
    cells: new Uint16Array(32768),
    special: new Uint8Array(Ue)
  }
}
class yf {
  constructor(NN, nN, eN) {
    let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = NN, this.writeVoxels = nN, this.writePool = eN, this.warn = tN, this.eyeChunk = null, this.slotChunk = new Array(De).fill(null), this.slotVersion = new Float64Array(De).fill(-1), this.slotPool = new Array(De).fill(null), this.starved = new Uint8Array(De), this.queue = [], this.queued = new Uint8Array(De), this.queueSorted = !0, this.freePool = new Uint32Array(ut), this.freeCount = ut, this.casterTable = null, this.warnedPool = !1, this.scratch = of(), this.victimScratch = of(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * De), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let ON = 0; ON < ut; ON++) this.freePool[ON] = 65535 - ON
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return ut - this.freeCount
  }
  chunkAdded(NN) {
    if (null === this.eyeChunk || !this.inRadius(NN.i, NN.j, NN.k)) return;
    const nN = me(NN.i, NN.j, NN.k);
    this.slotChunk[nN] = NN, this.slotVersion[nN] = -1, this.enqueue(nN)
  }
  update(NN, nN, eN) {
    const tN = this.casters.blockCaster;
    if (tN !== this.casterTable) {
      this.casterTable = tN;
      for (let NN = 0; NN < De; NN++) this.slotVersion[NN] = -1, this.slotChunk[NN] && this.enqueue(NN)
    }
    const ON = Math.floor(NN[0] / 32),
      VN = Math.floor(NN[1] / 32),
      uN = Math.floor(NN[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== ON || this.eyeChunk[1] !== VN || this.eyeChunk[2] !== uN) && (this.eyeChunk = [ON, VN, uN], this.follow(nN), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let KN = 0; KN < De; KN++) {
      const NN = this.slotChunk[KN];
      NN && (NN.pC || NN.Bj !== this.slotVersion[KN]) && this.enqueue(KN)
    }
    this.drain(eN), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(NN, nN) {
    this.records.set(nN, 4 * NN), this.windowTopStale = !0, this.writeVoxels(4 * NN, nN)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const NN = this.records;
    let nN = -1 / 0;
    for (let tN = 0; tN < NN.length; tN += 4) {
      const eN = 255 & NN[tN + 3];
      eN !== Ie && eN !== Se || !this.inRadius(NN[tN], NN[tN + 1], NN[tN + 2]) || (nN = Math.max(nN, NN[tN + 1] * ye + (NN[tN + 3] >>> 8)))
    }
    const eN = nN === -1 / 0 ? 1 : nN + ae;
    eN !== this.windowTop[0] && (this.windowTop[0] = eN, this.writeVoxels(xe, this.windowTop))
  }
  follow(NN) {
    const nN = this.eyeChunk,
      [eN, tN, ON] = Ce;
    for (let uN = -ON; uN <= ON; uN++)
      for (let ON = -tN; ON <= tN; ON++)
        for (let tN = -eN; tN <= eN; tN++) {
          var VN;
          const eN = nN[0] + tN,
            KN = nN[1] + ON,
            HN = nN[2] + uN,
            FN = me(eN, KN, HN),
            fN = this.slotChunk[FN];
          if (fN && !fN.pC && fN.i === eN && fN.j === KN && fN.k === HN) continue;
          const rN = null !== (VN = NN(eN, KN, HN)) && void 0 !== VN ? VN : null;
          fN && (fN.i !== eN || fN.j !== KN || fN.k !== HN) && this.slotPool[FN] && (this.release(FN), this.record.fill(0), this.writeRecord(FN, this.record)), this.slotChunk[FN] = rN, this.slotVersion[FN] = -1, (rN || fN) && this.enqueue(FN)
        }
  }
  requeueStarved() {
    for (let NN = 0; NN < De; NN++) this.starved[NN] && this.slotChunk[NN] && this.enqueue(NN)
  }
  enqueue(NN) {
    this.queued[NN] || (this.queued[NN] = 1, this.queue.push(NN), this.queueSorted = !1)
  }
  drain(NN) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const NN = new Map;
      for (const nN of this.queue) NN.set(nN, this.slotDistance(nN));
      this.queue.sort(((nN, eN) => NN.get(eN) - NN.get(nN))), this.queueSorted = !0
    }
    const nN = performance.now();
    let eN = 0;
    const tN = [];
    for (; this.queue.length > 0 && (0 === eN || performance.now() - nN < NN);) {
      const NN = this.queue.pop(),
        nN = this.slotChunk[NN];
      !nN || nN.pC || sf(nN) ? (this.queued[NN] = 0, this.encodeSlot(NN), eN++) : tN.push(NN)
    }
    for (let ON = tN.length - 1; ON >= 0; ON--) this.queue.push(tN[ON])
  }
  slotDistance(NN) {
    const nN = this.slotChunk[NN],
      eN = this.eyeChunk;
    return nN ? Math.max(Math.abs(nN.i - eN[0]), Math.abs(nN.j - eN[1]), Math.abs(nN.k - eN[2])) : 0
  }
  inRadius(NN, nN, eN) {
    const tN = this.eyeChunk,
      [ON, VN, uN] = Ce;
    return Math.abs(NN - tN[0]) <= ON && Math.abs(nN - tN[1]) <= VN && Math.abs(eN - tN[2]) <= uN
  }
  release(NN) {
    const nN = this.slotPool[NN];
    if (nN) {
      for (let NN = nN.length - 1; NN >= 0; NN--) this.freePool[this.freeCount++] = nN[NN];
      this.slotPool[NN] = null
    }
  }
  encodeSlot(NN) {
    var nN, eN, tN, ON, VN;
    let uN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      KN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const HN = null !== (nN = null === (eN = this.slotPool[NN]) || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : 0;
    this.release(NN), this.starved[NN] = 0;
    const FN = this.slotChunk[NN],
      fN = this.record;
    if (!FN || FN.pC || !FN.dL) return this.slotChunk[NN] = null, this.slotVersion[NN] = -1, fN.fill(0), this.writeRecord(NN, fN), void(HN > 0 && this.requeueStarved());
    this.slotVersion[NN] = FN.Bj;
    const rN = this.encodeBricks(FN, NN, uN, KN);
    fN[0] = FN.i, fN[1] = FN.j, fN[2] = FN.k, fN[3] = rN, this.writeRecord(NN, fN), null === (tN = this.encoded) || void 0 === tN || tN.call(this, FN), KN && (null !== (ON = null === (VN = this.slotPool[NN]) || void 0 === VN ? void 0 : VN.length) && void 0 !== ON ? ON : 0) < HN && this.requeueStarved()
  }
  encodeBricks(NN, nN, eN, tN) {
    if (NN.pB) return ve;
    const ON = this.casters.blockCaster,
      {
        data: VN,
        stride: uN,
        offset: KN
      } = NN.dL,
      [HN, FN, fN] = uN,
      rN = ye,
      {
        bricks: dN,
        cells: LN,
        special: BN
      } = eN;
    dN.fill(0), BN.fill(0);
    let jN = 0,
      TN = 0,
      hN = 0;
    for (let RN = 0; RN < rN; RN++) {
      const nN = RN >> 2,
        eN = 3 & RN,
        tN = NN.HB[RN],
        uN = tN === Gf.g ? -1 : tN < ON.length ? ON[tN] : 0;
      if (0 !== uN)
        for (let NN = 0; NN < rN; NN++) {
          const tN = NN >> 2,
            XN = 3 & NN;
          let YN = KN + NN * HN + RN * FN;
          for (let NN = 0; NN < rN; NN++, YN += fN) {
            let KN = uN;
            if (KN < 0) {
              const NN = VN[YN];
              if (KN = NN < ON.length ? ON[NN] : 0, 0 === KN) continue
            }
            const HN = We(tN, nN, NN >> 2),
              FN = ze(XN, eN, 3 & NN);
            dN[3 * HN + (FN >>> 5)] |= 1 << (31 & FN), LN[HN * ke + FN] = KN, jN++, hN = RN, KN === qe ? TN++ : BN[HN] = 1
          }
        }
    }
    return 0 === jN ? ve : 32768 === TN ? Ie | hN << 8 : (this.writePoolEntries(nN, eN, tN), this.writeVoxels(Qe + nN * le, dN), Se | hN << 8)
  }
  writePoolEntries(NN, nN, eN) {
    const {
      bricks: tN,
      cells: ON,
      special: VN
    } = nN, uN = this.entry;
    let KN = 0;
    for (let fN = 0; fN < Ue; fN++) KN += VN[fN];
    if (0 === KN) return;
    eN && this.freeCount < KN && this.evictBeyond(NN, KN);
    const HN = new Uint32Array(eN ? Math.min(KN, this.freeCount) : 0);
    let FN = 0;
    for (let fN = 0; fN < Ue; fN++) {
      if (!VN[fN]) continue;
      const eN = 3 * fN;
      if (FN === HN.length) {
        this.dropSpecials(nN, fN), this.starved[NN] = 1;
        continue
      }
      const KN = this.freePool[--this.freeCount];
      HN[FN++] = KN;
      for (let NN = 0; NN < ke; NN++) {
        const nN = tN[eN + (NN >>> 5)] >>> (31 & NN) & 1 ? ON[fN * ke + NN] : 0;
        1 & NN ? uN[NN >> 1] |= nN << 16 : uN[NN >> 1] = nN
      }
      tN[eN + 2] = KN + 1, this.writePool(Kt + 32 * KN, uN)
    }
    HN.length > 0 && (this.slotPool[NN] = HN)
  }
  evictBeyond(NN, nN) {
    const eN = this.slotDistance(NN),
      tN = [];
    for (let ON = 0; ON < De; ON++) ON !== NN && this.slotPool[ON] && this.slotDistance(ON) > eN && tN.push(ON);
    tN.sort(((NN, nN) => this.slotDistance(nN) - this.slotDistance(NN)));
    for (const ON of tN) {
      if (this.freeCount >= nN) return;
      const NN = this.slotChunk[ON];
      NN && !NN.pC && NN.dL && (NN.Bj === this.slotVersion[ON] || sf(NN)) && this.encodeSlot(ON, this.victimScratch, !1)
    }
  }
  dropSpecials(NN, nN) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const eN = 3 * nN;
    for (let tN = 0; tN < ke; tN++) NN.cells[nN * ke + tN] !== qe && (NN.bricks[eN + (tN >>> 5)] &= ~(1 << (31 & tN)))
  }
}
class Cf {
  constructor(NN) {
    this.device = NN, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Rt, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.ar = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = NN.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = NN.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(NN, nN, eN) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: tN
    } = this;
    tN.cr(NN, nN), eN.forEachSunShadowCaster((NN => {
      this.add(NN)
    })), tN.finish();
    const ON = 0 === tN.parts;
    if (ON && this.uploadedEmpty) return;
    this.uploadedEmpty = ON;
    const {
      queue: VN
    } = this.device, {
      words: uN
    } = tN;
    VN.writeBuffer(this.frameBuffer, 0, uN, 0, 16385), tN.refs > 0 && VN.writeBuffer(this.frameBuffer, 65540, uN, rt, tN.refs), ON || VN.writeBuffer(this.frameBuffer, 327684, uN, dt, tN.parts * ft)
  }
  add(NN) {
    const nN = this.gridFor(NN);
    if (!nN) return;
    const {
      frame: eN
    } = this, {
      ar: tN,
      worldAt: ON,
      instances: VN,
      instanceCount: uN,
      thin: KN
    } = NN;
    if (VN)
      for (let HN = 0; HN < uN; HN++) KN ? (Yt(VN, 16 * HN, tN, ON, this.ar), eN.add(nN, this.ar)) : eN.add(nN, VN, 16 * HN);
    else eN.add(nN, tN, ON)
  }
  gridFor(NN) {
    let {
      geometry: nN,
      indexed: eN,
      first: tN,
      count: ON,
      skip: VN
    } = NN, uN = this.grids.get(nN);
    uN || (uN = new Map, this.grids.set(nN, uN));
    const KN = `${eN?tN:-1-tN}:${ON}:${null!==VN&&void 0!==VN?VN:""}`;
    let HN = uN.get(KN);
    if (void 0 !== HN || this.gridsFull) return HN;
    const FN = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = FN + 2;
    else if (FN > this.bakeDeadline) return;
    return HN = this.bake(nN, eN, tN, ON, VN), void 0 !== HN && uN.set(KN, HN), HN
  }
  bake(NN, nN, eN, tN, ON) {
    const VN = NN.vertexAttributes.find((NN => "position" === NN.kind)),
      uN = VN ? function(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const VN = NN => nN ? nN[eN + NN] : eN + NN,
          uN = NN => null !== ON && [0, 1, 2].some((nN => {
            const eN = VN(NN + nN);
            return eN >= ON[0] && eN < ON[1]
          })),
          KN = [1 / 0, 1 / 0, 1 / 0],
          HN = [-1 / 0, -1 / 0, -1 / 0];
        for (let RN = 0; RN + 2 < tN; RN += 3)
          if (!uN(RN))
            for (let nN = 0; nN < 3; nN++) {
              const eN = VN(RN + nN);
              for (let nN = 0; nN < 3; nN++) KN[nN] = Math.min(KN[nN], NN[3 * eN + nN]), HN[nN] = Math.max(HN[nN], NN[3 * eN + nN])
            }
        const FN = Math.max(HN[0] - KN[0], HN[1] - KN[1], HN[2] - KN[2]);
        if (!(FN > 0)) return null;
        const fN = FN / 64,
          rN = [0, 0, 0],
          dN = [0, 0, 0],
          LN = [0, 0, 0];
        for (let RN = 0; RN < 3; RN++) rN[RN] = Math.min(65, Math.ceil((HN[RN] - KN[RN]) / fN) + 1), dN[RN] = KN[RN] - fN / 2, LN[RN] = dN[RN] + rN[RN] * fN;
        const BN = new Uint32Array(Math.ceil(rN[0] * rN[1] * rN[2] / 32)),
          jN = new Float64Array(9),
          TN = [0, 0, 0],
          hN = [0, 0, 0];
        for (let RN = 0; RN + 2 < tN; RN += 3)
          if (!uN(RN)) {
            for (let nN = 0; nN < 3; nN++) {
              const eN = VN(RN + nN);
              for (let tN = 0; tN < 3; tN++) jN[3 * nN + tN] = NN[3 * eN + tN]
            }
            for (let NN = 0; NN < 3; NN++) {
              const nN = Math.min(jN[NN], jN[3 + NN], jN[6 + NN]),
                eN = Math.max(jN[NN], jN[3 + NN], jN[6 + NN]);
              TN[NN] = Math.max(0, Math.floor((nN - dN[NN]) / fN - 1e-6)), hN[NN] = Math.min(rN[NN] - 1, Math.floor((eN - dN[NN]) / fN + 1e-6))
            }
            for (let NN = TN[2]; NN <= hN[2]; NN++)
              for (let nN = TN[1]; nN <= hN[1]; nN++)
                for (let eN = TN[0]; eN <= hN[0]; eN++)
                  if (gt(jN, dN[0] + (eN + .5) * fN, dN[1] + (nN + .5) * fN, dN[2] + (NN + .5) * fN, fN / 2)) {
                    const tN = eN + rN[0] * (nN + rN[1] * NN);
                    BN[tN >>> 5] |= 1 << (31 & tN)
                  }
          } return {
          words: BN,
          lo: dN,
          hi: LN,
          cell: fN,
          dims: rN
        }
      }((0, tK.i)(VN, NN.vertexCount), nN ? NN.indexData : null, eN, tN, ON) : null;
    if (!uN) return null;
    const {
      words: KN,
      ...HN
    } = uN;
    if (this.gridTop + KN.length > Bt) return void(this.gridsFull = !0);
    const FN = this.gridTop;
    return this.gridTop += KN.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * FN, KN), {
      ...HN,
      at: FN
    }
  }
}
const Mf = Math.cos(1 * Math.PI / 180);

function Df(NN, nN) {
  return NN[0] * nN[0] + NN[1] * nN[1] + NN[2] * nN[2] < Mf
}
async function pf(NN) {
  const {
    pixels: nN,
    width: eN,
    height: tN
  } = await Nn(NN), ON = new Uint8Array(eN * tN);
  for (let VN = 0; VN < ON.length; VN++) ON[VN] = nN[4 * VN + 3];
  return {
    width: eN,
    height: tN,
    alpha: ON
  }
}
class vf {
  constructor(NN, nN) {
    this.device = NN, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(it.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = NN.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = NN.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Pe,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = NN.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [eN, tN, ON] = it.q;
    this.volume = NN.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: eN,
        height: tN,
        depthOrArrayLayers: ON
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = NN.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = NN.createBuffer({
      label: "sun-shadow-volume-work",
      size: it.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = nN ? new Cf(NN) : null, this.entityStandIn = nN ? null : NN.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var NN;
    null === (NN = this.stopWindow) || void 0 === NN || NN.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var NN, nN;
    const eN = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || eN.push("Lite sun shadow volume pipeline compiling");
    const tN = null !== (NN = null === (nN = this.casters) || void 0 === nN ? void 0 : nN.planesLoading) && void 0 !== NN ? NN : 0;
    return tN > 0 && eN.push(`${tN} Lite sun shadow plane casters loading their textures`), eN
  }
  entries() {
    var NN, nN, eN, tN;
    const ON = pn.w;
    return [{
      binding: ON.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: ON.dL,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: ON.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: ON.volume,
      resource: this.volumeView
    }, {
      binding: ON.sampler,
      resource: this.volumeSampler
    }, {
      binding: ON.entities,
      resource: {
        buffer: null !== (NN = null === (nN = this.entities) || void 0 === nN ? void 0 : nN.frameBuffer) && void 0 !== NN ? NN : this.entityStandIn
      }
    }, {
      binding: ON.entityGrids,
      resource: {
        buffer: null !== (eN = null === (tN = this.entities) || void 0 === tN ? void 0 : tN.gridBuffer) && void 0 !== eN ? eN : this.entityStandIn
      }
    }]
  }
  prepare(NN, nN, eN) {
    var tN;
    this.entitiesThisFrame = !1;
    const ON = null !== (tN = null === eN || void 0 === eN ? void 0 : eN.sunShadowReach()) && void 0 !== tN ? tN : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!eN || !ON.sunShadow && !ON.airShadow) return void(this.volumeHolds = null);
    if (NN.ar.sr !== ye) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${NN.ar.sr}; everything is lit.`)));
    const VN = this.start(NN);
    this.casters.update(NN.Jr, NN.Jr.xL.length);
    const uN = NN.KL;
    for (let dN = 0; dN < 3; dN++) this.eye[dN] = nN[dN] + uN[dN];
    const KN = (0, it.y)(this.eye);
    this.staleNear = KN;
    const HN = NN.ar.vj;
    VN.update(this.eye, ((NN, nN, eN) => HN.Ij(NN, nN, eN)), 1);
    const FN = (0, it.s)(eN.sunDirection()),
      fN = VN.eyeChunk,
      rN = this.uniformInts;
    for (let dN = 0; dN < 3; dN++) rN[dN] = fN[dN], rN[4 + dN] = KN[dN];
    this.entitiesThisFrame = null !== this.entities && ON.sunShadow, this.entitiesThisFrame && ht(this.uniformFloats, 8, nN, FN), null !== this.volumeHolds && (this.castersWritten || Df(FN, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(KN, FN, fN)
  }
  markStale(NN) {
    const nN = this.staleNear,
      eN = ye,
      tN = [NN.i * eN, NN.j * eN, NN.k * eN];
    for (let VN = 0; VN < 3; VN++)
      if (tN[VN] + eN <= nN[VN] - eN || tN[VN] >= nN[VN] + it.q[VN] + eN) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const ON = this.stale;
    for (let VN = 0; VN < ON.length; VN += 4)
      if (ON[VN] === NN.i && ON[VN + 1] === NN.j && ON[VN + 2] === NN.k) return void(ON[VN + 3] = this.swept);
    if (16 === ON.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    ON.push(NN.i, NN.j, NN.k, this.swept)
  }
  writeStale() {
    const NN = this.swept,
      nN = this.stale;
    this.staleAll && NN - this.staleAllSwept >= it.i && (this.staleAll = !1, nN.length = 0);
    let eN = 0;
    for (let ON = 0; ON < nN.length; ON += 4)
      if (NN - nN[ON + 3] < it.i) {
        for (let NN = 0; NN < 4; NN++) nN[eN + NN] = nN[ON + NN];
        eN += 4
      } nN.length = eN;
    const tN = this.uniformInts;
    tN[3] = this.staleAll ? 5 : eN / 4;
    for (let ON = 0; ON < 4; ON++)
      for (let NN = 0; NN < 3; NN++) tN[16 + 4 * ON + NN] = 4 * ON < eN ? nN[4 * ON + NN] * ye : 0
  }
  writeUniform() {
    const NN = this.uniformInts;
    let nN = this.uniformWritten;
    if (nN) {
      let eN = !0;
      for (let tN = 0; tN < NN.length && eN; tN++) eN = NN[tN] === nN[tN];
      if (eN) return
    }
    nN ??= this.uniformWritten = new Int32Array(NN.length), nN.set(NN), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(NN) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, NN)
  }
  computeVolume(NN, nN, eN) {
    const tN = this.buildVolumePass();
    if (!tN) return void(this.volumeHolds = null);
    const ON = (0, it.v)(this.volumeHolds, NN);
    this.volumeHolds = NN;
    const VN = 1 === ON.length && ON[0].size.every(((NN, nN) => NN === it.q[nN])),
      uN = this.sweptChunk,
      KN = this.sweptLight,
      HN = nN[0] !== KN[0] || nN[1] !== KN[1] || nN[2] !== KN[2],
      FN = eN[0] !== uN[0] || eN[1] !== uN[1] || eN[2] !== uN[2],
      fN = HN && Df(nN, KN);
    if ((VN || this.written || FN || fN) && (this.fastLeft = it.i), VN || this.written || HN || FN) {
      this.written = !1;
      for (let NN = 0; NN < 3; NN++) uN[NN] = eN[NN], KN[NN] = nN[NN];
      this.sweepLeft = VN ? 0 : it.i
    }
    if (VN ? this.swept += it.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, ON.push(...(0, it.C)(NN, this.slice)), this.slice = (this.slice + 1) % it.i, this.swept++), 0 === ON.length) return;
    const rN = (0, it.F)(this.workData, nN, ON);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const dN = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      LN = dN.beginComputePass({
        label: "sun-shadow-volume"
      });
    LN.setPipeline(tN.pipeline), LN.setBindGroup(bt.group, tN.bindGroup), LN.dispatchWorkgroups(Math.ceil(rN / it.l)), LN.end(), this.device.queue.submit([dN.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const NN = bt,
      nN = GPUShaderStage.COMPUTE,
      eN = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: NN.uniform,
          visibility: nN,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: NN.dL,
          visibility: nN,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: NN.special,
          visibility: nN,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: NN.work,
          visibility: nN,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: NN.volume,
          visibility: nN,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      tN = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: eN,
        entries: [{
          binding: NN.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: NN.dL,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: NN.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: NN.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: NN.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [eN]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: Gt()
        }),
        entryPoint: "main"
      }
    }).then((NN => {
      this.volumePass = {
        pipeline: NN,
        bindGroup: tN
      }
    }), (NN => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(NN)}`)
    })), null
  }
  start(NN) {
    if (this.window) return this.window;
    const nN = (NN, nN) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * NN, nN)
    };
    this.casters = new bf(((NN, eN) => {
      this.castersWritten = !0, nN(NN, eN)
    }), pf);
    const eN = new yf(this.casters, ((NN, nN) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * NN, nN)
    }), nN);
    eN.encoded = NN => {
      this.markStale(NN)
    };
    const tN = NN => {
      eN.chunkAdded(NN)
    };
    return NN.ar.on("chunkAdded", tN), this.stopWindow = () => {
      NN.ar.removeListener("chunkAdded", tN)
    }, this.window = eN, eN
  }
}
var If = eN(43019),
  Sf = eN(43026);
const kf = 0,
  Uf = 3,
  Qf = 4,
  lf = 5;

function xf(NN, nN, eN, tN) {
  NN.drawOffset(nN, tN + kf), nN[tN + Uf] = NN.drawTime(), eN[tN + Qf] = NN.ring.drawStart(), eN[tN + lf] = NN.ring.drawCount()
}
const af = `\n${ZO}\n\nconst MAX_STOPS = ${Sf.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Sf.b/4}>,\n\tcolor1: array<vec4f, ${Sf.b}>,\n\tcolor2: array<vec4f, ${Sf.b}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Sf.b}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Sf.b}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var Pf = eN(57842);
class Ef {
  constructor(NN, nN, eN, tN) {
    this.device = NN, this.system = nN, this.frameIndex = eN, this.bindings = tN, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Pf.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (NN, nN) => {
      this.device.queue.writeBuffer(this.ring, NN * Sf.f * 4, this.system.ring.records, NN * Sf.f, (nN - NN) * Sf.f)
    };
    const {
      name: ON
    } = nN;
    this.ring = NN.createBuffer({
      label: `particles-${ON}`,
      size: nN.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = NN.createBuffer({
      label: `particles-uniforms-${ON}`,
      size: 4 * Sf.n,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(NN) {
    const nN = (0, Pf.e)(this.system, this.uniformBits, NN);
    nN && (this.uniformBits = nN, this.device.queue.writeBuffer(this.uniforms, 0, nN))
  }
  bind() {
    const {
      system: NN
    } = this, nN = this.texture;
    (0, Pf.k)(NN, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${NN.name}`,
      size: [Sf.i, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * Sf.i
    }, [Sf.i, 1]));
    const eN = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === nN.view && this.boundSampler === nN.sampler && this.boundRamp === eN || (this.boundView = nN.view, this.boundSampler = nN.sampler, this.boundRamp = eN, this.bindGroup = this.device.createBindGroup({
      label: `particles-${NN.name}`,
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
        resource: nN.sampler
      }, {
        binding: 3,
        resource: nN.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: eN
      }]
    }))
  }
  destroy() {
    var NN;
    this.ring.destroy(), this.uniforms.destroy(), null === (NN = this.ramp) || void 0 === NN || NN.destroy()
  }
}
class mf {
  constructor(NN, nN) {
    this.device = NN, this.resources = nN, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Mn.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (NN, nN) => (this.bindTarget(nN), {
        renderable: this.renderable,
        pipeline: cn(this.device, nN),
        draw: NN => nN === this.preparedTarget ? this.draw(NN) : 0
      })
    }
  }
  rebind(NN) {
    this.device = NN, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [nN, eN] of this.systems) {
      const tN = new Ef(NN, nN, eN.frameIndex, this.bindings),
        ON = nN.ring.drawCount();
      ON > 0 && tN.upload(0, ON), this.systems.set(nN, tN)
    }
  }
  build() {
    const {
      device: NN
    } = this, nN = NN.createBindGroupLayout({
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
    this.frameLayout = NN.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = NN.createPipelineLayout({
      bindGroupLayouts: [wn(NN), nN, this.frameLayout]
    }), this.module = NN.createShaderModule({
      label: "particles",
      code: af
    });
    const eN = NN.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    NN.queue.writeTexture({
      texture: eN
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: nN,
      rampSampler: NN.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: eN.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get jfN() {
    return this.systems.size
  }
  reset() {
    for (const NN of this.systems.keys()) NN.reset()
  }
  describePendingWork() {
    return (0, If.i)(this.systems.keys(), "Lite")
  }
  e_(NN, nN) {
    const eN = new If.e(NN, nN, this);
    return this.systems.set(eN, new Ef(this.device, eN, this.allocateFrameIndex(), this.bindings)), eN
  }
  htN(NN, nN) {
    for (const eN of this.systems.keys()) eN.htN(NN, nN)
  }
  canDraw(NN) {
    const nN = this.systems.get(NN),
      eN = NN.texture ? this.resources.boundTexture(NN.texture) : null;
    if (!nN || !eN || !this.targetPipelines) return !1;
    if (nN.texture = eN, nN.pipelines.length = 0, !On(NN.blendMode)) return this.warnOnce(`blend:${NN.blendMode}`, `particle blend mode ${NN.blendMode} is not drawn (${NN.name})`), !0;
    const tN = (0, aN.j)(NN.blendMode);
    for (const ON of tN) {
      const NN = this.pipelineFor(ON);
      if (!1 === NN) return nN.pipelines.length = 0, !0;
      NN && nN.pipelines.push(NN)
    }
    return nN.pipelines.length === tN.length
  }
  disposeStopped(NN) {
    NN.dispose()
  }
  remove(NN) {
    const nN = this.systems.get(NN);
    nN && (this.systems.delete(NN), nN.destroy(), this.freeFrameIndices.push(nN.frameIndex))
  }
  prepare(NN) {
    const nN = NN.animationRatio || 1;
    yn(this.renderable._worldCenter, NN, bn), this.preparedTarget = this.target, this.draws.length = 0;
    let eN = 0;
    for (const tN of this.systems.values()) {
      const NN = tN.system;
      if (!NN.animateIfActive(nN)) continue;
      if (NN.ring.takeUploads(tN.upload), !NN.hasLiveParticles() || 0 === tN.pipelines.length) continue;
      tN.writeUniforms(this.warnOnce), tN.bind();
      const ON = 64 * tN.frameIndex;
      tN.count = NN.ring.drawCount(), xf(NN, this.frameData, this.frameBits, ON), eN = Math.max(eN, ON + 64), this.draws.push(tN)
    }
    eN > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, eN)
  }
  draw(NN) {
    let nN = 0,
      eN = null;
    for (const tN of this.draws) {
      NN.setBindGroup(1, tN.bindGroup), NN.setBindGroup(2, this.frameBindGroup, [256 * tN.frameIndex]);
      for (const ON of tN.pipelines) ON !== eN && (NN.setPipeline(ON), eN = ON), NN.draw(4, tN.count), nN++
    }
    return nN
  }
  bindTarget(NN) {
    this.target = NN;
    const nN = `${NN._colorFormat}|${NN._depthStencilFormat}|${NN._depthCompare}|${NN._sampleCount}`;
    let eN = this.pipelines.get(nN);
    eN || (eN = new Map, this.pipelines.set(nN, eN)), this.targetPipelines = eN
  }
  pipelineFor(NN) {
    var nN;
    const eN = this.targetPipelines,
      tN = eN.get(NN);
    if (void 0 !== tN) return tN;
    eN.set(NN, null);
    const ON = this.target,
      VN = NN === aN.c,
      uN = null !== (nN = ON._depthCompare) && void 0 !== nN ? nN : Zn,
      {
        device: KN
      } = this;
    return KN.createRenderPipelineAsync({
      label: `particles-${NN}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: Rn({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: VN ? 1 : 0
        }
      }, ON, Vn((0, aN.f)(NN))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: ON._depthStencilFormat ? {
        format: ON._depthStencilFormat,
        depthCompare: uN,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: ON._sampleCount
      }
    }).then((nN => {
      eN.set(NN, nN)
    }), (nN => {
      eN.set(NN, !1), console.error("Lite particle pipeline failed", nN), fn(KN, "particles", `blend-${NN}`, nN)
    })), null
  }
  allocateFrameIndex() {
    const NN = this.freeFrameIndices.pop();
    if (void 0 !== NN) return NN;
    const nN = this.nextFrameIndex++;
    if (64 * (nN + 1) > this.frameData.length) {
      const NN = new Float32Array(2 * this.frameData.length);
      NN.set(this.frameData), this.frameData = NN, this.frameBits = new Uint32Array(NN.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return nN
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
class Wf {
  constructor(NN, nN, eN, tN, ON) {
    this.lite = NN, this.canvas = nN, this.info = eN, this.resources = ON, this.PuN = !1, this.needPOTTextures = !1, this.JeN = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = nN.width, this.renderHeight = nN.height, this.caps = {
      maxTextureSize: tN.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: tN.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(NN) {
    this.lite = NN, (0, kN.m)(NN, this.renderWidth, this.renderHeight)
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
  setSize(NN, nN) {
    if (this.renderWidth === NN && this.renderHeight === nN) return !1;
    const eN = this.renderWidth,
      tN = this.renderHeight;
    this.renderWidth = NN, this.renderHeight = nN;
    const ON = this.lite;
    if (null === ON) return !0;
    try {
      (0, kN.m)(ON, NN, nN)
    } catch (VN) {
      if (VN instanceof DOMException && "InvalidStateError" === VN.name) {
        this.renderWidth = eN, this.renderHeight = tN;
        try {
          (0, kN.m)(ON, eN, tN)
        } catch {
          this.canvas.width = eN, this.canvas.height = tN
        }
        return console.warn("WebGPU could not allocate render targets for resize", NN, nN, VN.message), !1
      }
      throw VN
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
  QG() {
    const NN = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : NN - this.lastFrameTime, this.lastFrameTime = NN
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(NN, nN) {
    const eN = document.createElement("canvas");
    return eN.width = NN, eN.height = nN, eN
  }
  ZeN(NN, nN) {
    var eN;
    return null !== (eN = this.resources.ZeN.get(NN)) && void 0 !== eN ? eN : new dn(this.resources, NN, nN)
  }
  atlasArrays(NN) {
    return this.resources.atlasArrays(NN)
  }
}
class zf {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(NN) {
    this.fov = NN.fov, this.nearPlane = NN.near, this.farPlane = NN.far;
    const nN = NN.worldMatrix;
    for (let eN = 0; eN < 16; eN++)
      if (this.worldMatrix[eN] !== nN[eN]) return this.worldMatrix.set(nN), void this.worldMatrixVersion++
  }
}
class qf {
  constructor(NN, nN, eN, tN) {
    this.canvas = nN, this.options = eN, this.dVN = void 0, this.backendName = "WebGPU (Lite)", this.leN = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new zf, this.lastFrameTime = 0, this.engine = void 0, this.VT = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Ir = null, this.firstTerrain = null, this.trialFrames = 0, this.install(NN);
    const {
      resources: ON,
      meshes: VN
    } = NN;
    this.resources = ON, this.particles = NN.particles, this.dVN = new Wf(NN.engine, nN, tN, NN.device.limits, ON), (0, GN.z)({
      held: NN => {
        yN(NN) && ON.textureSlot(NN)
      },
      loaded: NN => yN(NN) ? ON.textureLoaded(NN) : null,
      canvasUpdated: (NN, nN, eN) => {
        yN(NN) && ON.canvasUpdated(NN, nN, eN)
      }
    }), this.leN = VN.leN, this.modelMeshes = VN.modelMeshes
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
  install(NN) {
    this.engine = NN.engine, this.VT = NN.VT, this.sceneTask = NN.sceneTask, this.device = NN.device, this.liteTerrain = NN.terrain, this.meshes = NN.meshes, this.sunShadow = NN.sunShadow, this.shaderPackSky = NN.shaderPackSky;
    const nN = new lN(NN.device.lost);
    this.refusals = nN, nN.deviceLost.then((() => {
      var nN;
      nN = NN.device, Hn.add(nN)
    })), NN.VT.camera = this.camera
  }
  async rebuild() {
    var NN, nN, eN, tN, ON;
    const VN = await er();
    this.halted = !0, this.liteTerrain.retire(), null === (NN = this.sunShadow) || void 0 === NN || NN.dispose(), this.dVN.detach();
    try {
      (0, UN.e)(this.engine)
    } catch (fN) {
      console.warn("Lite: disposing the lost device's engine threw", fN)
    }
    const uN = {
        width: this.dVN.renderWidth,
        height: this.dVN.renderHeight
      },
      KN = await tr(this.canvas, this.options, uN, VN),
      HN = Yn(KN),
      FN = Or(HN);
    try {
      this.resources.rebind(KN, HN), this.particles.rebind(HN), this.leN.dropSteady();
      const NN = {
          resources: this.resources,
          particles: this.particles,
          leN: this.leN,
          modelMeshes: this.modelMeshes
        },
        nN = await Vr(KN, HN, this.options, NN),
        eN = FN();
      if (null !== eN) throw new Error(`WebGPU device lost while Lite was rebuilding (${eN.reason}): ${eN.message}`);
      const {
        r: tN,
        g: ON,
        b: VN
      } = this.VT.clearColor;
      this.install(nN), this.setClearColour(tN, ON, VN), this.dVN.rebind(KN)
    } catch (fN) {
      throw HN.destroy(), fN
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (nN = this.Ir) || void 0 === nN || nN.resize(), null === (eN = this.Ir) || void 0 === eN || null === (tN = eN.Qd) || void 0 === tN || null === (ON = tN.lG) || void 0 === ON || ON.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((NN, nN) => {
      this.firstTerrain = {
        drawn: NN,
        failed: nN
      }
    }))
  }
  get castsEntitySunShadows() {
    var NN, nN;
    return null !== (NN = null === (nN = this.sunShadow) || void 0 === nN ? void 0 : nN.tracesEntities) && void 0 !== NN && NN
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(NN) {
    this.Ir = NN, this.modelMeshes.attach(NN.model, NN.sceneMirror);
    const nN = NN.VT;
    this.setClearColour(nN.clearColor.r, nN.clearColor.g, nN.clearColor.b), nN.draw = () => {
      this.drawFrame(NN, nN)
    }
  }
  get Mr() {
    return !this.refusals.lost && !this.halted
  }
  render(NN) {
    if (this.Mr) {
      try {
        this.dVN.QG(), NN.VT.render()
      } catch (nN) {
        throw this.refusals.frameFailed(nN), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(nN), this.firstTerrain = null), nN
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
    var NN, nN, eN, tN;
    const ON = [...this.particles.describePendingWork(), ...null !== (NN = null === (nN = this.sunShadow) || void 0 === nN ? void 0 : nN.describePendingWork()) && void 0 !== NN ? NN : []],
      VN = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (eN = this.terrain.sceneDepth) && void 0 !== eN && eN.compiling ? 1 : 0) + (null !== (tN = this.terrain.shadowMask) && void 0 !== tN && tN.compiling ? 1 : 0);
    VN > 0 && ON.push(`${VN} Lite pipelines compiling`);
    const uN = this.terrain.buffersAwaitingVerdict;
    uN > 0 && ON.push(`${uN} Lite terrain buffers awaiting their out-of-memory verdict`);
    const KN = this.resources.texturesLoading;
    return KN > 0 && ON.push(`${KN} Lite textures loading`), ON
  }
  prepareTexture(NN) {
    return null !== this.resources.boundTexture(NN) || this.resources.textureFailed(NN)
  }
  drawFrame(NN, nN) {
    var eN, tN, ON, VN, uN, KN, HN;
    const FN = pF(NN);
    this.camera.copyFromView(FN), this.setClearColour(FN.clearColour[0], FN.clearColour[1], FN.clearColour[2]), null === (eN = this.sunShadow) || void 0 === eN || eN.prepare(NN.Qd, FN.eye, null !== (tN = NN.Qd.cB) && void 0 !== tN ? tN : null), this.shaderPackSky.prepare(FN, NN.model.earthSky, NN.model.skyCube, null !== (ON = NN.Qd.cB) && void 0 !== ON ? ON : null), this.terrain.prepare(NN, FN), null === (VN = this.terrain.sceneDepth) || void 0 === VN || VN.setPlanes(FN.near, FN.far), null === (uN = this.terrain.shadowMask) || void 0 === uN || uN.prepare(FN), RF(this.sceneTask), this.meshes.prepare(nN, FN, NN.model.earthSky, null !== (KN = NN.Qd.cB) && void 0 !== KN ? KN : null), this.particles.prepare(FN);
    const fN = performance.now();
    this.resources.flushUploads(), null === (HN = this.sunShadow) || void 0 === HN || HN.traceEntities(this.meshes);
    try {
      (0, kN.l)(this.engine, this.lastFrameTime > 0 ? fN - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = fN, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(fN), this.firstTerrain = null)
  }
  setClearColour(NN, nN, eN) {
    const tN = this.VT.clearColor;
    tN.r = NN, tN.g = nN, tN.b = eN, tN.a = 1
  }
}

function Af(NN) {
  const nN = {};
  for (const eN in NN.limits) {
    const tN = NN.limits[eN];
    "number" === typeof tN && (nN[eN] = tN)
  }
  return nN
}
const Nr = "WebGPU device lost while Lite was starting";
async function nr(NN, nN) {
  const eN = await er(),
    tN = eN.info,
    ON = {
      vendor: (null === tN || void 0 === tN ? void 0 : tN.vendor) || "unknown vendor",
      renderer: (null === tN || void 0 === tN ? void 0 : tN.architecture) || "unknown renderer",
      version: (null === tN || void 0 === tN ? void 0 : tN.description) || "unknown version"
    };
  NN.style.background = "black";
  const VN = await tr(NN, nN, nN.bufferSize, eN),
    uN = Yn(VN),
    KN = Or(uN);
  try {
    const eN = new qf(await Vr(VN, uN, nN, null), NN, nN, ON),
      tN = KN();
    if (null !== tN) {
      const {
        reason: NN,
        message: nN
      } = tN;
      throw Object.assign(new Error(`${Nr} (${NN}): ${nN}`), {
        fallbackReason: Nr
      })
    }
    return eN
  } catch (HN) {
    throw uN.destroy(), null === KN() ? HN : (0, hF.f)(HN, "device")
  }
}
async function er() {
  const NN = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!NN) throw (0, hF.f)(new Error("No WebGPU adapter"), "no_adapter");
  return NN
}
async function tr(NN, nN, eN, tN) {
  let ON;
  try {
    ON = await (0, kN.f)(NN, {
      msaaSamples: nN.Rm ? 4 : 1,
      requiredLimits: Af(tN),
      alphaMode: "premultiplied"
    })
  } catch (uN) {
    throw (0, hF.f)(uN, "#47" === (null === (VN = uN) || void 0 === VN ? void 0 : VN.message) ? "no_adapter" : "device")
  }
  var VN;
  return null !== eN && (0, kN.m)(ON, eN.width, eN.height), ON
}

function Or(NN) {
  let nN = null;
  return NN.lost.then((NN => {
    nN = NN, console.error(`WebGPU device lost (${NN.reason}): ${NN.message}`)
  })), () => nN
}
async function Vr(NN, nN, eN, tN) {
  var ON, VN;
  let {
    sceneDepth: uN,
    sunShadow: KN
  } = eN;
  const HN = (0, QN.d)(NN),
    FN = null !== (ON = null === tN || void 0 === tN ? void 0 : tN.resources) && void 0 !== ON ? ON : new BF(NN, nN),
    fN = new hf(nN),
    rN = new zH(nN, FN, (NN => function(NN, nN) {
      for (const tN of gn(NN)) {
        var eN;
        if (tN._targetSignature === nN) return null !== (eN = tN._sceneBG) && void 0 !== eN ? eN : null
      }
      return null
    }(HN, NN)), null === tN || void 0 === tN ? void 0 : tN.leN, null === tN || void 0 === tN ? void 0 : tN.modelMeshes),
    dN = null !== (VN = null === tN || void 0 === tN ? void 0 : tN.particles) && void 0 !== VN ? VN : new mf(nN, FN);
  for (const TN of function(NN, nN, eN) {
      return [nN.opaqueRenderable, NN.opaqueRenderable, NN.skyLastRenderable, eN.renderable, nN.transparentRenderable, NN.transparentRenderable, NN.frontRenderable]
    }(rN, fN, dN)) Xn(HN, TN);
  ! function(NN, nN) {
    NN._prePasses.push({
      execute: NN => (nN(NN), 0)
    })
  }(HN, (NN => {
    rN.encodeEarthSkyLut(NN)
  }));
  const LN = function(NN) {
    for (const nN of gn(NN))
      if ("VT" === nN.name) return nN;
    throw new Error("Lite: the scene has no render task named scene")
  }(HN);
  uN && fN.installSceneDepth(LN, NN);
  const BN = KN ? new vf(nN, KN.entities) : null;
  fN.sunShadow = BN, BN && null !== KN && void 0 !== KN && KN.entities && (fN.shadowMask = new zF(nN, LN, NN, fN)), rN.sunShadow = BN;
  const jN = new gK(nN, FN);
  return fN.shaderPackSky = jN, rN.shaderPackSky = jN, await (0, QN.g)(HN), {
    engine: NN,
    VT: HN,
    sceneTask: LN,
    device: nN,
    terrain: fN,
    meshes: rN,
    sunShadow: BN,
    shaderPackSky: jN,
    resources: FN,
    particles: dN
  }
}
}, 40128: (NN, nN, eN) => {
  eN.d(nN, {
    A: () => HN,
    C: () => uN,
    F: () => XN,
    H: () => TN,
    I: () => hN,
    M: () => RN,
    e: () => ON,
    g: () => tN,
    k: () => jN,
    m: () => LN,
    o: () => YN,
    p: () => fN,
    q: () => rN,
    u: () => VN,
    v: () => FN,
    w: () => KN
  });
  const tN = 3,
    ON = 0,
    VN = 1,
    uN = 2,
    KN = {
      uniform: 3,
      dL: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    HN = 10,
    FN = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    fN = {
      texture: 14,
      sampler: 15
    },
    rN = 256,
    dN = "BloxdPackInputs",
    LN = "bloxdPackInputs",
    BN = [{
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
    jN = 80;

  function TN() {
    const NN = BN.map((NN => {
        let {
          name: nN,
          type: eN
        } = NN;
        return `    ${nN}: ${eN},\n`
      })).join(""),
      nN = `@group(${tN})`,
      eN = fN;
    return `struct ${dN} {\n${NN}}\n${nN} @binding(${ON}) var<uniform> ${LN}: ${dN};\n${nN} @binding(${eN.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${nN} @binding(${eN.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function hN() {
    const NN = new Uint8Array(rN * rN * 4);
    for (let nN = 0; nN < NN.length; nN++) {
      let eN = nN ^ nN >>> 16;
      eN = Math.imul(eN, 2146121005), eN ^= eN >>> 15, eN = Math.imul(eN, 2221713035), NN[nN] = (eN ^ eN >>> 16) >>> 24
    }
    return NN
  }

  function RN(NN, nN) {
    const eN = new DataView(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, jN),
      [tN, ON, VN, uN, KN, HN] = BN;
    eN.setFloat32(tN.offset, nN.seconds, !0), eN.setUint32(ON.offset, nN.lit ? 1 : 0, !0);
    for (let FN = 0; FN < 3; FN++) eN.setInt32(VN.offset + 4 * FN, nN.renderOffset[FN], !0), eN.setFloat32(uN.offset + 4 * FN, nN.sunDirection[FN], !0), eN.setFloat32(KN.offset + 4 * FN, nN.eyePosition[FN], !0), eN.setFloat32(HN.offset + 4 * FN, nN.shadowDirection[FN], !0)
  }

  function XN(NN) {
    const nN = new Uint32Array(Math.max(1, NN.length));
    return NN.forEach(((NN, eN) => {
      let {
        id: tN,
        rotation: ON
      } = NN;
      nN[eN] = 65535 & tN | (3 & ON) << 16
    })), nN
  }
  const YN = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);