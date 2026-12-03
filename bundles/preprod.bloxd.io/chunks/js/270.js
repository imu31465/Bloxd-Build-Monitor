export const id = 270;
export const ids = [270];
export const modules = {
  56501: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      g: () => gI,
      i: () => eI,
      k: () => OI
    });
    var WI = sI(40346),
      QI = sI(41938),
      TI = sI(41934);

    function eI(II, RI, sI, WI) {
      const QI = TI.s;
      RI.fill(0), II.gravity.toArray(RI, QI.gravity), II.colorDead.toArray(RI, QI.colorDead), sI[QI.ramp] = II.useRampGradients ? 1 : 0;
      const eI = II.getColorGradients(),
        gI = cI(II, eI, "colour", WI);
      sI[QI.colorCount] = gI;
      for (let TI = 0; TI < gI; TI++) {
        var MI;
        const II = eI[zI(eI, TI)];
        RI[QI.colorPositions + TI] = II.gradient, II.color1.toArray(RI, QI.color1 + 4 * TI), (null !== (MI = II.color2) && void 0 !== MI ? MI : II.color1).toArray(RI, QI.color2 + 4 * TI)
      }
      const OI = II.getVelocityGradients(),
        lI = cI(II, OI, "qX", WI);
      sI[QI.velocityCount] = lI;
      for (let TI = 0; TI < lI; TI++) EI(RI, QI.qX + 4 * TI, OI[zI(OI, TI)]);
      const AI = II.useRampGradients ? II.getColorRemapGradients() : null,
        JI = cI(II, AI, "colour remap", WI);
      sI[QI.remapCount] = JI;
      for (let TI = 0; TI < JI; TI++) EI(RI, QI.remap + 4 * TI, AI[zI(AI, TI)])
    }

    function gI() {
      return {
        key: [],
        texels: new Uint8Array(4 * TI.k)
      }
    }
    const MI = [];

    function OI(II, RI) {
      return lI(II, MI), !wI(MI, RI.key) && (RI.key.length = 0, RI.key.push(...MI), RI.key.length > 0 && function(II, RI) {
        for (let sI = 0; sI < TI.k; sI++) QI.k.GetCurrentGradient(sI / TI.k, II, ((II, RI, sI) => {
          WI.Color3.LerpToRef(II.color, RI.color, sI, AI)
        })), RI[4 * sI] = 255 * AI.r, RI[4 * sI + 1] = 255 * AI.g, RI[4 * sI + 2] = 255 * AI.b, RI[4 * sI + 3] = 255
      }(II.getRampGradients(), RI.texels), !0)
    }

    function lI(II, RI) {
      RI.length = 0;
      const sI = II.useRampGradients ? II.getRampGradients() : null;
      if (null !== sI && void 0 !== sI && sI.length) {
        RI.push(sI.length);
        for (const II of sI) RI.push(II.gradient, II.color.r, II.color.g, II.color.b)
      }
    }
    const AI = new WI.Color3;

    function cI(II, RI, sI, WI) {
      return RI ? RI.length > TI.c ? (WI(`particleStops:${sI}`, `GPU particles use the first 2 and last ${TI.c-2} of more than ${TI.c} ${sI} gradient stops (${II.name})`), TI.c) : RI.length : 0
    }

    function zI(II, RI) {
      return RI < 2 || II.length <= TI.c ? RI : II.length - TI.c + RI
    }
    const JI = new Float32Array(TI.o),
      qI = new Uint32Array(JI.buffer);

    function XI(II, RI, sI) {
      return eI(II, JI, qI, sI), RI && wI(qI, RI) ? null : qI.slice()
    }

    function wI(II, RI) {
      if (II.length !== RI.length) return !1;
      for (let sI = 0; sI < II.length; sI++)
        if (II[sI] !== RI[sI]) return !1;
      return !0
    }

    function EI(II, RI, sI) {
      var WI;
      II[RI] = sI.gradient, II[RI + 1] = sI.factor1, II[RI + 2] = null !== (WI = sI.factor2) && void 0 !== WI ? WI : sI.factor1
    }
  },
  44775: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = RI * RI * 4,
        QI = II[0].layers,
        TI = QI * (II.length - 1) + II[II.length - 1].layers,
        eI = new Uint8Array(TI * WI);
      II.forEach(((RI, sI) => {
        const TI = sI + 1 < II.length ? Math.min(RI.layers, QI) : RI.layers;
        eI.set(new Uint8Array(RI.pixels.buffer, RI.pixels.byteOffset, TI * WI), sI * QI * WI)
      }));
      const gI = Math.max(1, Math.min(TI, sI || TI));
      if (gI === TI) return [{
        pixels: eI,
        layers: TI
      }];
      const MI = [];
      for (let OI = 0; OI < TI; OI += gI) {
        const II = Math.min(TI, OI + gI);
        MI.push({
          pixels: eI.slice(OI * WI, II * WI),
          layers: II - OI
        })
      }
      return MI
    }
    sI.d(RI, {
      d: () => WI,
      h: () => TI
    });
    const QI = new WeakMap;

    function TI(II, RI, sI) {
      var WI, TI;
      const eI = null !== (WI = QI.get(II)) && void 0 !== WI ? WI : new Map;
      QI.set(II, eI);
      const gI = null !== (TI = eI.get(RI[0])) && void 0 !== TI ? TI : [];
      eI.set(RI[0], gI);
      const MI = gI.find((II => II.urls.length === RI.length && II.urls.every(((II, sI) => II === RI[sI]))));
      if (MI) return MI.built;
      const OI = {
        urls: [...RI],
        built: sI()
      };
      return gI.push(OI), OI.built.catch((() => {
        gI.splice(gI.indexOf(OI), 1)
      })), OI.built
    }
  },
  56492: (II, RI, sI) => {
    function WI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const RI = new Set;
      return (sI, WI) => {
        RI.has(sI) || (RI.add(sI), console.warn(II + WI))
      }
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  56547: (II, RI, sI) => {
    sI.d(RI, {
      createLiteRendererAsync: () => ul,
      liteBabylonBackend: () => DI,
      setPipelineFailureHook: () => gR
    });
    var WI = sI(40346),
      QI = sI(40673),
      TI = sI(41081),
      eI = sI(40422),
      gI = sI(41092);
    class MI extends gI.c {
      constructor() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        super(...RI), this.color = new WI.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: RI[0].rU().getUniqueId(),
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
          needAlphaBlendingForMesh: II => II.visibility < 1 || II.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const OI = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      lI = II => 1 << OI.indexOf(II),
      AI = lI("VERTEXCOLOR"),
      cI = lI("INSTANCES"),
      zI = lI("THIN_INSTANCES"),
      JI = lI("INSTANCESCOLOR"),
      qI = lI("FOG"),
      XI = lI("LITE_FRONT_LAYER");

    function wI(II, RI, sI, WI) {
      let QI = 0;
      return II.isVerticesDataPresent("color") && (QI |= AI), "none" !== RI && (QI |= cI), "thin" === RI && (QI |= zI, II.isVerticesDataPresent("instanceColor") && (QI |= JI)), WI.fogEnabled && II.applyFog && 0 !== WI.fogMode && (QI |= qI), sI >= 1 && (QI |= XI), QI
    }

    function EI(II, RI) {
      II.updateColor4("color", RI.color, RI.alpha)
    }
    var kI = sI(41011),
      bI = sI(40496);
    var xI = sI(40432),
      SI = sI(40378),
      HI = sI(40998),
      pI = sI(41008),
      vI = sI(40412),
      KI = sI(40415),
      rI = sI(40430);
    const dI = SI.d.GLSL;
    class jI {
      constructor(II, RI) {
        this.name = II, this.Uq = RI, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.aU = {
          addOnce: II => {
            this.disposers.push(II)
          }
        }, this.uniqueId = RI.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      rU() {
        return this.Uq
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
      needAlphaBlendingForMesh(II) {
        return (0, vI.Q)(this.model, II.visibility, II.hasVertexAlpha)
      }
      needAlphaTestingForMesh(II) {
        return (0, vI.T)(this.model, II.visibility, II.hasVertexAlpha)
      }
      dispose() {
        (0, bI.i)(this);
        for (const II of this.disposers.splice(0)) II()
      }
      get model() {
        return (0, vI.Y)(this)
      }
    }
    const nI = new WeakSet;

    function ZI(II) {
      return nI.has(II)
    }

    function LI(II) {
      nI.add(II)
    }
    const CI = {
      create: (II, RI) => ((0, xI.k)(II, new jI(II.name, RI)), KI.c.defines()),
      write: () => {},
      addFeature: (II, RI) => {
        const sI = II.mirror;
        RI.feature === pI.f && RI.state.dirLightCount > 0 && (II.disableLighting = !0, (0, vI.W)(II)), "BLOXD_LIGHTING" in RI.defines && (0, bI.f)(sI), RI.feature === HI.k && ((0, kI.n)(RI.state, dI), function(II, RI) {
          const sI = II.rU().iJ();
          setTimeout((() => {
            sI.atlasArrays(RI.sources).then((sI => {
              (0, kI.e)(II, RI, sI.map((II => ({
                atlas: II,
                layers: II.layers
              }))), sI[0].layerWidth, dI)
            })).catch((II => {
              console.error("Failed to build the atlas's texture arrays", II)
            }))
          }))
        }(sI, RI.state))
      },
      texture: (II, RI, sI) => {
        let {
          data: WI,
          sets: QI
        } = sI;
        var TI;
        (LI(II), WI) && (II.uvSet = null !== (TI = null === QI || void 0 === QI ? void 0 : QI.coordinatesIndex) && void 0 !== TI ? TI : 0, (0, xI.V)(II.matrix, null !== QI && void 0 !== QI ? QI : {}))
      },
      cube: LI,
      canvas: (II, RI, sI) => {
        let {
          width: WI,
          height: QI,
          mipmaps: TI,
          samplingMode: eI = rI.k.trilinear,
          hasAlpha: gI = !1,
          wrap: MI = rI.e.clamp
        } = sI;
        const OI = function(II) {
            return II.getContext("2d", {
              willReadFrequently: !0
            }), II
          }(II.iJ().createCanvas(WI, QI)),
          lI = new rI.l("2d", {
            kind: "canvas",
            width: WI,
            height: QI,
            canvas: OI
          }, {
            samplingMode: eI,
            wrapU: MI,
            wrapV: MI,
            noMipmap: !TI,
            invertY: !0
          });
        return lI.hasAlpha = gI, LI(lI), lI
      }
    };
    var FI = sI(40513),
      iI = sI(40266);
    class mI {
      constructor(II, RI, sI) {
        this.engine = II, this.clearColor = RI, this.ambientColor = sI, this.onBeforeRenderObservable = new iI.d, this.onBeforeCameraRenderObservable = new iI.d, this.onAfterRenderObservable = new iI.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.uZ = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      iJ() {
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
      addPendingData(II) {
        this.pending.push(II)
      }
      removePendingData(II) {
        const RI = this.pending.indexOf(II); - 1 !== RI && this.pending.splice(RI, 1)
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

    function VI() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const DI = {
      XTI: VI,
      pOI: (II, RI) => {
        const sI = new mI(II.engine, WI.e.FromArray(RI.clearColor), WI.Color3.FromArray(RI.ambientColor));
        (0, eI.b)(CI, sI), II.Uq = sI,
          function(II, RI) {
            const sI = Object.assign((0, FI.g)(II, "camera"), {
              layerMask: 268435455
            });
            II.model.nodes.setWorldSource(sI.row, II.model.view.worldMatrix), II.camera = RI.activeCamera = sI
          }(II, sI), (0, QI.i)(II, ((II, RI, sI) => (0, TI.h)(II, RI, sI, gI.c)))
      },
      bOI: () => {},
      setBabylonFog: () => {},
      KOI: VI,
      nOI: () => {},
      linesFromArrays: (II, RI, sI) => (0, TI.h)(II, RI, sI, MI),
      Gq: () => {},
      jOI: VI
    };
    var BI = sI(56600),
      tI = sI(56610),
      fI = sI(56620);
    class YI {
      constructor(II) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const RI = new Promise((II => {
          this.refused = II
        }));
        this.deviceLost = Promise.race([II, RI]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(II) {
        (function(II) {
          const {
            name: RI,
            message: sI
          } = null !== II && void 0 !== II ? II : {};
          return "InvalidStateError" === RI && "string" === typeof sI && sI.startsWith("GPUDevice.")
        })(II) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: II.message,
          framesRefused: !0
        }))
      }
    }
    var UI = sI(44775),
      GI = sI(41945);

    function uI(II) {
      return Math.max(4, 4 * Math.ceil(II / 4))
    }

    function NI(II, RI, sI, WI) {
      const QI = II.createBuffer({
        label: WI,
        size: uI(RI.byteLength),
        usage: sI,
        mappedAtCreation: !0
      });
      return new Uint8Array(QI.getMappedRange(), 0, RI.byteLength).set(new Uint8Array(RI.buffer, RI.byteOffset, RI.byteLength)), QI.unmap(), QI
    }

    function aI(II, RI) {
      return Math.floor(Math.log2(Math.max(II, RI))) + 1
    }

    function oI(II, RI, sI, WI, QI, TI) {
      const eI = II.createTexture({
          label: TI,
          size: {
            width: sI,
            height: WI,
            depthOrArrayLayers: QI
          },
          format: "rgba8unorm",
          mipLevelCount: aI(sI, WI),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        gI = (RI, sI, WI, TI) => {
          II.queue.writeTexture({
            texture: eI,
            mipLevel: sI
          }, RI, {
            bytesPerRow: 4 * WI,
            rowsPerImage: TI
          }, {
            width: WI,
            height: TI,
            depthOrArrayLayers: QI
          })
        };
      gI(RI, 0, sI, WI);
      let MI = 1;
      for (const OI of function*(II, RI, sI, WI) {
          let QI = II,
            TI = RI,
            eI = sI;
          for (; TI > 1 || eI > 1;) {
            const II = Math.max(1, TI >> 1),
              RI = Math.max(1, eI >> 1),
              sI = new Uint8Array(II * RI * WI * 4),
              gI = 4 * TI;
            let MI = 0;
            for (let OI = 0; OI < WI; OI++) {
              const WI = OI * gI * eI;
              for (let OI = 0; OI < RI; OI++) {
                const RI = WI + Math.min(2 * OI, eI - 1) * gI,
                  lI = WI + Math.min(2 * OI + 1, eI - 1) * gI;
                for (let WI = 0; WI < II; WI++) {
                  const II = 4 * Math.min(2 * WI, TI - 1),
                    eI = 4 * Math.min(2 * WI + 1, TI - 1);
                  for (let WI = 0; WI < 4; WI++) sI[MI++] = QI[RI + II + WI] + QI[RI + eI + WI] + QI[lI + II + WI] + QI[lI + eI + WI] + 2 >> 2
                }
              }
            }
            yield {
              data: sI,
              width: II,
              height: RI
            }, QI = sI, TI = II, eI = RI
          }
        }(RI, sI, WI, QI)) gI(OI.data, MI++, OI.width, OI.height);
      return eI
    }
    const PI = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function yI(II) {
      if (II.startsWith("data:")) {
        const RI = II.search(/[;,]/);
        return `data:${RI>5?II.slice(5,RI):""} URL of ${II.length} characters`
      }
      return II.length > 80 ? `${II.slice(0,80)}...` : II
    }
    async function hI(II) {
      const RI = await fetch(II);
      if (!RI.ok) throw new Error(`${yI(II)}: ${RI.status} ${RI.statusText}`);
      return createImageBitmap(await RI.blob(), PI)
    }
    async function IR(II) {
      const RI = await hI(II),
        sI = new OffscreenCanvas(RI.width, RI.height),
        WI = sI.getContext("2d", {
          willReadFrequently: !0
        });
      if (!WI) throw new Error("No 2D context to decode an image");
      WI.drawImage(RI, 0, 0);
      const {
        data: QI
      } = WI.getImageData(0, 0, RI.width, RI.height);
      return RI.close(), {
        pixels: new Uint8Array(QI.buffer, QI.byteOffset, QI.byteLength),
        width: sI.width,
        height: sI.height
      }
    }

    function RR(II, RI) {
      return (0, UI.h)(II, RI.urls, (async () => {
        const sI = await Promise.all(RI.urls.map((async (II, sI) => {
            var WI, QI, TI, eI, gI;
            return null !== (eI = null !== (QI = null === (TI = RI.pixels) || void 0 === TI ? void 0 : TI[sI]) && void 0 !== QI ? QI : null, gI = RI.layerWidth, WI = null !== eI && void 0 !== eI && eI.byteLength && gI && eI.byteLength % (gI * gI * 4) === 0 ? {
              pixels: eI,
              layerWidth: gI,
              layers: eI.byteLength / (gI * gI * 4)
            } : null) && void 0 !== WI ? WI : await async function(II) {
              const {
                pixels: RI,
                width: sI
              } = await IR(II);
              return {
                pixels: RI,
                layerWidth: sI,
                layers: RI.byteLength / (sI * sI * 4)
              }
            }(II)
          }))),
          WI = sI[0].layerWidth;
        return (0, UI.d)(sI, WI, II.limits.maxTextureArrayLayers).map(((sI, QI) => {
          let {
            pixels: TI,
            layers: eI
          } = sI;
          return {
            texture: oI(II, TI, WI, WI, eI, `atlas-${QI}-${yI(RI.urls[0])}`),
            layerWidth: WI,
            layers: eI
          }
        }))
      }))
    }
    const sR = new Map([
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
      WR = new Map([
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

    function QR(II) {
      for (const RI of (0, GI.j)(II))
        if (!WR.has((0, GI.f)(RI))) return !1;
      return !0
    }

    function TR(II) {
      const RI = WR.get(II);
      if (!RI) return null;
      const [sI, WI, QI] = RI;
      return {
        srcFactor: sR.get(sI),
        dstFactor: sR.get(WI),
        operation: QI
      }
    }
    let eR = null;

    function gR(II) {
      eR = II
    }
    const MR = new WeakSet;

    function OR(II) {
      return MR.has(II)
    }

    function lR(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var TI;
      OR(II) || (null === (TI = eR) || void 0 === TI || TI(RI, sI, WI, QI))
    }
    class AR {
      constructor(II) {
        this.resources = II, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let RI = 0; RI < 4; RI++) this.inputs[`world${RI}`] = new JR(this.matrixKey, 16 * RI, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(II, RI) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, II, !0), RI && this.resources.vertexBufferCreated(this.attributesKey, RI, !0)
      }
    }
    class cR extends AR {
      constructor(II, RI, sI) {
        super(II), this.mesh = RI, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const WI = this.inputs;
        let QI = 0;
        for (const {
            size: eI
          }
          of sI) QI += eI;
        for (const {
            name: eI,
            offset: gI,
            size: MI,
            type: OI
          }
          of sI) WI[eI] = new JR(this.attributesKey, 4 * gI, 4 * QI, MI, !0, OI);
        this.rowStride = QI, II.yRI.set(RI, this);
        const TI = RI.isVerticesDataPresent;
        RI.isVerticesDataPresent = (II, sI) => II in WI || TI.call(RI, II, sI)
      }
      attach(II, RI) {
        this.matrices = II, this.attributes = RI, this.bind(II, RI), this.mirror(II, II.length, II.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      ZsI(II) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, II ? 64 * II : void 0)
      }
      LsI() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(II, RI) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * II, 16 * RI)
      }
      attributeRows(II, RI) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, II * this.rowStride, RI * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(II, RI, sI) {
        const WI = this.mesh._thinInstanceDataStorage;
        WI.matrixData = II, WI.matrixBufferSize = RI, WI.worldMatrices = null, WI.instancesCount = sI
      }
    }
    class zR extends AR {
      constructor(II, RI, sI) {
        var WI, QI, TI, eI;
        super(II), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (WI = null === sI || void 0 === sI ? void 0 : sI.interleavedKinds) && void 0 !== WI ? WI : null, this.offsets = null !== (QI = null === sI || void 0 === sI ? void 0 : sI.interleavedOffsets) && void 0 !== QI ? QI : [], this.rowStride = null !== (TI = null === sI || void 0 === sI ? void 0 : sI.interleavedRowStride) && void 0 !== TI ? TI : 0, null === (eI = this.layout) || void 0 === eI || eI.forEach(((II, RI) => {
          this.inputs[II] = new JR(this.attributesKey, 4 * this.offsets[RI], 4 * this.rowStride, sI.strides[II])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), II.batchUploads.set(RI, this), RI.aU.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(II) {
        const RI = this.packedBatch;
        return RI.renderSelf ? 0 === II ? this.packedSource : RI.instances[II - 1] : RI.instances[II]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(II, RI, sI, WI) {
        const QI = (RI.renderSelf ? 1 : 0) + RI.rows.length;
        if (this.frame = WI, this.count = QI, this.packedSource = II, this.packedBatch = RI, 0 === QI) return;
        if (II.getWorldMatrix(), 16 * QI > this.matrices.length) {
          let II = this.matrices.length / 16;
          for (; II < QI;) II *= 2;
          this.matrices = new Float32Array(16 * II), this.attributes &&= new Float32Array(II * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let TI = 0;
        RI.renderSelf && this.packRow(TI++, II, RI.row, sI);
        for (let eI = 0; eI < RI.rows.length; eI++) this.packRow(TI++, RI.instances[eI], RI.rows[eI], sI);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * QI), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, QI * this.rowStride)
      }
      packRow(II, RI, sI, WI) {
        const QI = this.matrices;
        if (sI < 0) QI.set(RI.getWorldMatrix().m, 16 * II);
        else
          for (let OI = 0; OI < 16; OI++) QI[16 * II + OI] = WI[16 * sI + OI];
        const TI = this.attributes;
        if (!TI) return;
        const eI = RI.lN,
          gI = this.layout;
        for (let OI = 0; OI < gI.length; OI++) {
          var MI;
          const RI = null !== (MI = eI[gI[OI]]) && void 0 !== MI ? MI : 0,
            sI = II * this.rowStride + this.offsets[OI];
          RI.toArray ? RI.toArray(TI, sI) : RI.copyToArray ? RI.copyToArray(TI, sI) : TI[sI] = RI
        }
      }
    }
    class JR {
      constructor(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = II, this.byteOffset = RI, this.byteStride = sI, this.size = WI, this.instanced = QI, this.type = TI, this.normalized = eI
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
    const qR = "CANVAS_ALPHA_ONE",
      XR = `override ${qR}: bool = false;`,
      wR = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function ER(II, RI, sI) {
      var WI;
      let QI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wR;
      const eI = null !== (WI = RI._colorFormat) && void 0 !== WI ? WI : "bgra8unorm",
        gI = QI ? 15 : 0;
      return sI ? {
        ...II,
        targets: [{
          format: eI,
          blend: {
            color: sI,
            alpha: TI
          },
          writeMask: gI
        }]
      } : {
        ...II,
        constants: {
          ...II.constants,
          [qR]: 1
        },
        targets: [{
          format: eI,
          writeMask: gI
        }]
      }
    }

    function kR(II, RI) {
      II._renderables.push(RI)
    }

    function bR(II) {
      return II._device
    }

    function xR(II) {
      var RI, sI;
      return null !== (RI = null === (sI = II._frameGraph) || void 0 === sI ? void 0 : sI._tasks) && void 0 !== RI ? RI : []
    }

    function SR(II) {
      return II._currentEncoder
    }

    function HR(II) {
      return II.createBindGroupLayout({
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
    const pR = "greater-equal",
      vR = 2e5,
      KR = 1e5,
      rR = new WeakMap;

    function dR(II, RI) {
      let sI = rR.get(II);
      if (!sI) {
        sI = {
          module: II.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, rR.set(II, sI)
      }
      const WI = `${RI._colorFormat}|${RI._depthStencilFormat}|${RI._sampleCount}`;
      let QI = sI.pipelines.get(WI);
      if (!QI) {
        var TI;
        const {
          module: eI
        } = sI;
        QI = II.createRenderPipeline({
          label: `placeholder ${WI}`,
          layout: II.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: eI,
            entryPoint: "v"
          },
          fragment: {
            module: eI,
            entryPoint: "f",
            targets: [{
              format: null !== (TI = RI._colorFormat) && void 0 !== TI ? TI : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: RI._depthStencilFormat ? {
            format: RI._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: RI._sampleCount
          }
        }), sI.pipelines.set(WI, QI)
      }
      return QI
    }

    function jR(II, RI, sI) {
      const WI = RI.eye,
        QI = RI.viewMatrix;
      II[0] = WI[0] + QI[2] * sI, II[1] = WI[1] + QI[6] * sI, II[2] = WI[2] + QI[10] * sI
    }
    var nR = sI(41122),
      ZR = sI(56492),
      LR = sI(40394),
      CR = sI(39266),
      FR = sI(41976);
    const iR = Math.PI,
      mR = iR / 1.95,
      VR = [5e-4 / 94, 125e-7, 5e-4 / 18],
      DR = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((II => {
        let [RI, sI] = II;
        return .434 * iR * Math.pow(2 * iR / RI, 2) * sI
      }));

    function BR(II, RI, sI) {
      const {
        up: WI,
        mieDirectionalG: QI
      } = II, TI = 1 - YR(1 - Math.exp(RI[1] / 45e4), 0, 1), eI = II.rayleigh - (1 - TI), gI = Math.hypot(RI[0], RI[1], RI[2]), MI = gI > 0 ? 1 / gI : 0, OI = sI.sunDir;
      for (let zI = 0; zI < 3; zI++) OI[zI] = RI[zI] * MI;
      const lI = OI[0] * WI[0] + OI[1] * WI[1] + OI[2] * WI[2],
        AI = 1e3 * Math.max(0, 1 - Math.exp(-(mR - Math.acos(YR(lI, -1, 1))) / 1.5));
      sI.sunE = AI;
      const cI = .2 * II.turbidity * 1e-17 * II.mieCoefficient;
      for (let zI = 0; zI < 3; zI++) {
        const II = VR[zI] * eI,
          RI = DR[zI] * cI,
          WI = AI / (II + RI);
        sI.inScatterR[zI] = II * WI, sI.inScatterM[zI] = RI * WI, sI.extinctionBeta[zI] = 8400 * II + 1250 * RI
      }
      return sI.sunsetMix = YR(Math.pow(1 - lI, 5), 0, 1), sI.sunDiscE = 19e3 * AI, sI.mieScale = (1 - QI * QI) / (4 * iR), sI.mieBase = 1 + QI * QI, sI.mieSlope = 2 * QI, sI
    }
    const tR = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const fR = 1 / function(II) {
      const {
        A: RI,
        B: sI,
        C: WI,
        D: QI,
        E: TI,
        F: eI
      } = tR;
      return (II * (RI * II + WI * sI) + QI * TI) / (II * (RI * II + sI) + QI * eI) - TI / eI
    }(1e3);

    function YR(II, RI, sI) {
      return Math.min(Math.max(II, RI), sI)
    }
    const UR = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      GR = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${UR};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      uR = GR.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function NR(II, RI) {
      return RI ? `${RI}${II[0].toUpperCase()}${II.slice(1)}` : II
    }

    function aR(II) {
      return GR.replace(new RegExp(`\\b(${uR.join("|")})\\b`, "g"), (RI => NR(RI, II)))
    }

    function oR(II, RI, sI) {
      return {
        position: RI,
        exposure: `${II}.exposure`,
        turbidity: `${II}.turbidity`,
        rayleigh: `${II}.rayleigh`,
        zenithOffset: `${II}.zenithOffset`,
        tint: sI
      }
    }
    const PR = [128, 64],
      yR = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function hR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !WI;
      const TI = II => NR(II, WI),
        {
          position: eI,
          exposure: gI,
          turbidity: MI,
          rayleigh: OI,
          zenithOffset: lI,
          tint: AI
        } = RI,
        cI = `let radiance = ${TI("earthSkyRadiance")}(${TI("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${lI}), ${II}.sun, ${II}.up, ${MI}, ${OI}, ${II}.mieStrength, ${II}.mieFocus));`;
      if (!QI) return `\tlet toSky = ${eI} - ${II}.viewFrom;\n\t${cI}\n\t${sI} = ${TI("earthSkyColour")}(radiance, ${gI}) * ${AI};\n`;
      const [zI, JI] = PR, {
        texture: qI,
        sampler: XI
      } = !0 === QI ? yR : QI;
      return `\tlet toSky = ${eI} - ${II}.viewFrom;\n\tlet cosTheta = dot(toSky, ${II}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${lI};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${II}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${qI}, ${XI}, (uv * vec2f(${zI-1}.0, ${JI-1}.0) + 0.5) / vec2f(${zI}.0, ${JI}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${TI("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${cI}\n\t\tlutColour = ${TI("earthSkyColour")}(radiance, ${gI});\n\t}\n\t${sI} = lutColour * ${AI};\n`
    }

    function Is(II, RI) {
      return `fn ${II}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${RI}.y;\n\tlet fogEnd = ${RI}.z;\n\tlet fogDensity = ${RI}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${RI}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${RI}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${RI}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Rs = sI(8410);
    const ss = new Map([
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

    function Ws(II, RI) {
      const sI = new Map;
      let WI = 0;
      const QI = [],
        TI = [],
        eI = [];
      for (const OI of RI) {
        var gI, MI;
        const RI = null !== (gI = OI.type.trim().split(/\s+/).pop()) && void 0 !== gI ? gI : OI.type,
          lI = ss.get(RI);
        if (!lI) throw new Error(`Lite: no uniform layout for ${OI.name}: ${OI.type}`);
        const AI = null !== (MI = OI.arraySize) && void 0 !== MI ? MI : 0,
          cI = AI ? 4 : lI.align;
        WI = Math.ceil(WI / cI) * cI;
        const zI = AI ? 4 * Math.ceil(lI.floats / 4) : lI.floats;
        if (sI.set(OI.name, {
            offset: WI,
            floats: lI.floats,
            arraySize: AI,
            stride: zI
          }), AI && lI.floats <= 2) {
          const RI = `${II}_${eI.length}_strided`;
          TI.push(`struct ${RI} {\n\t@size(16) el: ${lI.wgsl},\n}`), eI.push(OI.name), QI.push(`\t@align(16) ${OI.name}: array<${RI}, ${AI}>,`)
        } else AI ? QI.push(`\t@align(16) ${OI.name}: array<${lI.wgsl}, ${AI}>,`) : QI.push(`\t${OI.name}: ${lI.wgsl},`);
        WI += AI ? zI * AI : lI.floats
      }
      return {
        slots: sI,
        floats: Math.max(4, 4 * Math.ceil(WI / 4)),
        wgsl: `${TI.join("\n")}\nstruct ${II} {\n${QI.join("\n")}\n}\n`,
        stridedArrays: eI
      }
    }
    const Qs = [{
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
      Ts = "BloxdSpSkyUniforms",
      es = [{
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
      }, ...Qs],
      gs = Ws(Ts, [...es, {
        name: "sunDir",
        type: "vec3"
      }]),
      Ms = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      Os = 0,
      ls = 1,
      As = 2,
      cs = "bloxdSpSky",
      zs = "bloxdSpScatter",
      qs = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function Xs(II, RI) {
      const sI = `${CR.j}.lit != 0u`,
        WI = {
          ...RI,
          luminance: `${II}.exposure`,
          turbidity: `${II}.turbidity`,
          rayleigh: `${II}.rayleigh`,
          yCameraOffset: `${II}.zenithOffset.y`,
          fogColour: `${II}.fogColour`,
          sunOpacity: `${II}.sunOpacity`,
          moonOpacity: `${II}.moonOpacity`,
          starOpacity: `${II}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${II}.skyLightColour, ${sI})`,
          ambientLightColour: `select(vec3f(1.0), ${II}.ambientLightColour, ${sI})`
        };
      return `BloxdSkyIn(${qs.map((II=>WI[II])).join(", ")})`
    }

    function ws(II, RI, sI) {
      const WI = function(II, RI) {
          return {
            position: `${II}.position`,
            exposure: `${II}.luminance`,
            turbidity: `${II}.turbidity`,
            rayleigh: `${II}.rayleigh`,
            zenithOffset: `vec3f(${RI}.zenithOffset.x, ${II}.yCameraOffset, ${RI}.zenithOffset.z)`,
            tint: `${II}.tint`
          }
        }("bloxdSpIn", II),
        QI = oR(II, WI.position, WI.tint),
        TI = Object.keys(WI).filter((II => WI[II] !== QI[II])).map((II => `all(vec3f(${WI[II]}) == vec3f(${QI[II]}))`)),
        eI = hR(II, QI, "let bloxdSpPlain", !0 === sI ? "" : RI, sI);
      return `fn ${Rs.f}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${TI.join(" && ")}) {\n${eI.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${hR(II,WI,"let bloxdSpColour",RI)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const Es = "bloxdSpSkyPixel";

    function ks(II, RI) {
      return II ? `\n\t${Es} = ${RI};\n` : ""
    }
    const bs = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${cs}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${cs}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${cs}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${cs}.cubeLevel;\n`;

    function xs(II, RI) {
      if (!II) return "";
      const sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!RI) return `fn ${Rs.f}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Rs.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${sI}`;
      const WI = CR.g,
        QI = CR.y,
        TI = cs;
      return `${gs.wgsl}@group(${WI}) @binding(${QI.lookup}) var ${Ms.texture}: texture_2d<f32>;\n@group(${WI}) @binding(${QI.lookupSampler}) var ${Ms.sampler}: sampler;\n@group(${WI}) @binding(${QI.uniform}) var<uniform> ${TI}: ${Ts};\n@group(${WI}) @binding(${QI.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${WI}) @binding(${QI.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${Es}: vec2f;\n${aR(zs)}${Is("bloxdSpSkyFog",`${TI}.fogInfos`)}\n${ws(cs,zs,Ms)}${sI}fn ${Rs.e}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${TI}.kind == ${ls}.0) {\n${function(II){return`\t\tlet bloxdSpFrom = ${cs}.viewFrom - ${cs}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${cs}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${cs}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${Xs(cs,{position:`${cs}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:Es,tint:`${cs}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${II}(bloxdSpIn).colour;\n`}(II)}\t}\n\tif (${TI}.kind == ${As}.0) {\n${bs}\t}\n\treturn ${TI}.clear;\n}\n`
    }
    const Ss = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Hs(II, RI) {
      const sI = new Map(RI),
        WI = [],
        QI = [],
        TI = () => 0 === QI.length || QI[QI.length - 1].active;
      let eI = null;
      const gI = () => {
        const II = [...sI].filter((II => {
            let [, RI] = II;
            return !0 !== RI
          })),
          RI = II.map((II => {
            let [RI] = II;
            return RI
          })).join("|");
        eI = II.length ? new RegExp(`\\b(${RI})\\b`, "g") : null
      };
      gI();
      for (const MI of II.split("\n")) {
        const II = Ss.exec(MI);
        if (!II) {
          TI() && WI.push(eI ? ps(MI, eI, sI) : MI);
          continue
        }
        const RI = II[1],
          OI = II[2].trim();
        if ("ifdef" === RI || "ifndef" === RI || "if" === RI) {
          const II = TI(),
            WI = "if" === RI ? vs(OI, sI) : sI.has(OI) === ("ifdef" === RI);
          QI.push({
            active: II && WI,
            parentActive: II,
            taken: WI
          })
        } else if ("elif" === RI || "else" === RI) {
          const II = QI[QI.length - 1];
          if (!II) throw new Error(`#${RI} without #if`);
          const WI = !II.taken && ("else" === RI || vs(OI, sI));
          II.active = II.parentActive && WI, II.taken = II.taken || WI
        } else if ("endif" === RI) {
          if (!QI.pop()) throw new Error("#endif without #if")
        } else if (TI()) {
          const [II, ...WI] = OI.split(/\s+/);
          "undef" === RI ? sI.delete(II) : sI.set(II, !WI.length || WI.join(" ")), gI()
        }
      }
      if (QI.length) throw new Error("Unterminated #if");
      return WI.join("\n")
    }

    function ps(II, RI, sI) {
      return II.replace(RI, (II => {
        const RI = sI.get(II);
        return "string" === typeof RI ? RI : II
      }))
    }

    function vs(II, RI) {
      var sI;
      const WI = null !== (sI = II.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== sI ? sI : [];
      let QI = 0;
      const TI = () => WI[QI],
        eI = () => WI[QI++],
        gI = II => {
          const sI = /^\d/.test(II) ? II : RI.get(II);
          return "string" === typeof sI ? parseInt(sI) : Number.NaN
        },
        MI = () => {
          const II = eI();
          if ("!" === II) return !MI();
          if ("(" === II) {
            const II = lI();
            return eI(), II
          }
          if ("defined" === II) {
            const II = "(" === TI();
            II && eI();
            const sI = eI();
            return II && eI(), RI.has(sI)
          }
          const sI = TI();
          if ("==" === sI || "!=" === sI || ">" === sI || "<" === sI || ">=" === sI || "<=" === sI) {
            eI();
            const RI = gI(II),
              WI = gI(eI());
            if (Number.isNaN(RI) || Number.isNaN(WI)) return !1;
            switch (sI) {
              case "==":
                return RI === WI;
              case "!=":
                return RI !== WI;
              case ">":
                return RI > WI;
              case "<":
                return RI < WI;
              case ">=":
                return RI >= WI;
              default:
                return RI <= WI
            }
          }
          return RI.has(II)
        },
        OI = () => {
          let II = MI();
          for (;
            "&&" === TI();) {
            eI();
            const RI = MI();
            II = II && RI
          }
          return II
        },
        lI = () => {
          let II = OI();
          for (;
            "||" === TI();) {
            eI();
            const RI = OI();
            II = II || RI
          }
          return II
        },
        AI = lI();
      if (QI !== WI.length) throw new Error(`Cannot evaluate #if ${II}`);
      return AI
    }
    var Ks = sI(40483),
      rs = sI(40586),
      ds = sI(40588);
    const ns = 32,
      Zs = [10, 3, 10],
      Ls = [21, 7, 21],
      Cs = Ls[0] * Ls[1] * Ls[2],
      Fs = 0,
      is = 1,
      ms = 2,
      Vs = 3,
      Ds = 64,
      Bs = 512,
      ts = 4 * Cs,
      fs = 1536,
      Ys = ts + Cs * fs,
      Us = 1073741824,
      Gs = Ys + 1;

    function us(II, RI) {
      const sI = II % RI;
      return sI < 0 ? sI + RI : sI
    }

    function Ns(II, RI, sI) {
      return WI = us(II, Ls[0]), QI = us(RI, Ls[1]), TI = us(sI, Ls[2]), WI + Ls[0] * (QI + Ls[1] * TI);
      var WI, QI, TI
    }

    function as(II, RI, sI) {
      return II + 8 * (RI + 8 * sI)
    }

    function os(II, RI, sI) {
      return II + 4 * (RI + 4 * sI)
    }
    const Ps = 65535,
      ys = 0,
      hs = 1,
      IW = 2,
      RW = 3;

    function sW(II) {
      return Math.ceil(II * II / 32)
    }
    const WW = 8192,
      QW = 1 << 18,
      TW = 65536,
      eW = 294912,
      gW = 128,
      MW = 4096,
      OW = 16,
      lW = 16385,
      AW = 81921,
      cW = 147457,
      zW = 4194304;
    const JW = [0, 0, 0],
      qW = [0, 0, 0];

    function XW(II, RI, sI, WI) {
      ! function(II, RI, sI) {
        const [WI, QI, TI] = [II[0], II[1], II[2]];
        let eI, gI, MI;
        Math.abs(QI) < .99 ? (eI = TI, gI = 0, MI = -WI) : (eI = -QI, gI = WI, MI = 0);
        const OI = Math.hypot(eI, gI, MI);
        RI[0] = eI / OI, RI[1] = gI / OI, RI[2] = MI / OI, sI[0] = QI * RI[2] - TI * RI[1], sI[1] = TI * RI[0] - WI * RI[2], sI[2] = WI * RI[1] - QI * RI[0]
      }(WI, JW, qW);
      const QI = 1 / 32;
      for (const [TI, eI] of [
          [0, JW],
          [4, qW]
        ]) {
        for (let sI = 0; sI < 3; sI++) II[RI + TI + sI] = eI[sI] * QI;
        II[RI + TI + 3] = -(eI[0] * sI[0] + eI[1] * sI[1] + eI[2] * sI[2]) * QI
      }
    }
    class wW {
      constructor() {
        this.words = new Uint32Array(cW), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      xA(II, RI) {
        this.parts = 0, this.refs = 0, this.view = II, this.viewAt = RI;
        const sI = II[RI + 1] * II[RI + 6] - II[RI + 2] * II[RI + 5],
          WI = II[RI + 2] * II[RI + 4] - II[RI] * II[RI + 6],
          QI = II[RI] * II[RI + 5] - II[RI + 1] * II[RI + 4],
          TI = Math.hypot(sI, WI, QI) || 1;
        this.light[0] = sI / TI, this.light[1] = WI / TI, this.light[2] = QI / TI
      }
      add(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= MW || ! function(II, RI, sI) {
            const WI = II[RI],
              QI = II[RI + 1],
              TI = II[RI + 2],
              eI = II[RI + 3],
              gI = II[RI + 4],
              MI = II[RI + 5],
              OI = II[RI + 6],
              lI = II[RI + 7],
              AI = II[RI + 8],
              cI = II[RI + 9],
              zI = II[RI + 10],
              JI = II[RI + 11],
              qI = II[RI + 12],
              XI = II[RI + 13],
              wI = II[RI + 14],
              EI = II[RI + 15],
              kI = WI * MI - QI * gI,
              bI = WI * OI - TI * gI,
              xI = WI * lI - eI * gI,
              SI = QI * OI - TI * MI,
              HI = QI * lI - eI * MI,
              pI = TI * lI - eI * OI,
              vI = AI * XI - cI * qI,
              KI = AI * wI - zI * qI,
              rI = AI * EI - JI * qI,
              dI = cI * wI - zI * XI,
              jI = cI * EI - JI * XI,
              nI = zI * EI - JI * wI,
              ZI = kI * nI - bI * jI + xI * dI + SI * rI - HI * KI + pI * vI;
            if (!(Math.abs(ZI) > 1e-12)) return !1;
            const LI = 1 / ZI;
            return sI[0] = (MI * nI - OI * jI + lI * dI) * LI, sI[1] = (TI * jI - QI * nI - eI * dI) * LI, sI[2] = (XI * pI - wI * HI + EI * SI) * LI, sI[3] = (zI * HI - cI * pI - JI * SI) * LI, sI[4] = (OI * rI - gI * nI - lI * KI) * LI, sI[5] = (WI * nI - TI * rI + eI * KI) * LI, sI[6] = (wI * xI - qI * pI - EI * bI) * LI, sI[7] = (AI * pI - zI * xI + JI * bI) * LI, sI[8] = (gI * jI - MI * rI + lI * vI) * LI, sI[9] = (QI * rI - WI * jI - eI * vI) * LI, sI[10] = (qI * HI - XI * xI + EI * kI) * LI, sI[11] = (cI * xI - AI * HI - JI * kI) * LI, sI[12] = (MI * KI - gI * dI - OI * vI) * LI, sI[13] = (WI * dI - QI * KI + TI * vI) * LI, sI[14] = (XI * bI - qI * SI - wI * kI) * LI, sI[15] = (AI * SI - cI * bI + zI * kI) * LI, !0
          }(RI, sI, this.inverse)) return;
        const {
          view: WI,
          viewAt: QI
        } = this, TI = sI;
        let eI = 1 / 0,
          gI = 1 / 0,
          MI = -1 / 0,
          OI = -1 / 0,
          lI = -1 / 0;
        const [AI, cI, zI] = this.light;
        for (let xI = 0; xI < 8; xI++) {
          const sI = 1 & xI ? II.hi[0] : II.lo[0],
            JI = 2 & xI ? II.hi[1] : II.lo[1],
            qI = 4 & xI ? II.hi[2] : II.lo[2],
            XI = sI * RI[TI] + JI * RI[TI + 4] + qI * RI[TI + 8] + RI[TI + 12],
            wI = sI * RI[TI + 1] + JI * RI[TI + 5] + qI * RI[TI + 9] + RI[TI + 13],
            EI = sI * RI[TI + 2] + JI * RI[TI + 6] + qI * RI[TI + 10] + RI[TI + 14],
            kI = WI[QI] * XI + WI[QI + 1] * wI + WI[QI + 2] * EI + WI[QI + 3],
            bI = WI[QI + 4] * XI + WI[QI + 5] * wI + WI[QI + 6] * EI + WI[QI + 7];
          eI = Math.min(eI, kI), gI = Math.min(gI, bI), MI = Math.max(MI, kI), OI = Math.max(OI, bI), lI = Math.max(lI, AI * XI + cI * wI + zI * EI)
        }
        if (MI < -1 || OI < -1 || eI >= 1 || gI >= 1) return;
        const JI = this.parts++,
          qI = this.rects;
        qI[4 * JI] = EW(eI), qI[4 * JI + 1] = EW(gI), qI[4 * JI + 2] = EW(MI), qI[4 * JI + 3] = EW(OI);
        const XI = this.inverse,
          {
            cell: wI,
            dims: EI,
            lo: kI
          } = II,
          bI = AW + JI * OW;
        for (let xI = 0; xI < 3; xI++) this.floats[bI + 4 * xI] = XI[xI] / wI, this.floats[bI + 4 * xI + 1] = XI[4 + xI] / wI, this.floats[bI + 4 * xI + 2] = XI[8 + xI] / wI, this.floats[bI + 4 * xI + 3] = (XI[12 + xI] - kI[xI]) / wI;
        this.words[bI + 12] = II.at, this.floats[bI + 13] = lI + .001 * (1 + Math.abs(lI)), this.words[bI + 14] = EI[0] | EI[1] << 8 | EI[2] << 16
      }
      finish() {
        const II = gW,
          {
            counts: RI,
            rects: sI,
            words: WI
          } = this;
        RI.fill(0);
        let QI = 0,
          TI = 0;
        for (; TI < this.parts; TI++) {
          const WI = 4 * TI,
            eI = (sI[WI + 2] - sI[WI] + 1) * (sI[WI + 3] - sI[WI + 1] + 1);
          if (QI + eI > 65536) break;
          QI += eI;
          for (let QI = sI[WI + 1]; QI <= sI[WI + 3]; QI++)
            for (let TI = sI[WI]; TI <= sI[WI + 2]; TI++) RI[QI * II + TI]++
        }
        let eI = 0;
        for (let MI = 0; MI < 16384; MI++) WI[MI] = eI, eI += RI[MI], RI[MI] = WI[MI];
        WI[16384] = eI;
        for (let MI = 0; MI < TI; MI++) {
          const QI = 4 * MI;
          for (let TI = sI[QI + 1]; TI <= sI[QI + 3]; TI++)
            for (let eI = sI[QI]; eI <= sI[QI + 2]; eI++) WI[lW + RI[TI * II + eI]++] = MI
        }
        const gI = this.floats;
        for (let MI = 0; MI < 16384; MI++) {
          const II = lW + WI[MI],
            RI = II + Math.min(WI[MI + 1] - WI[MI], 64);
          for (let sI = II + 1; sI < RI; sI++) {
            const RI = WI[sI],
              QI = gI[81934 + RI * OW];
            let TI = sI - 1;
            for (; TI >= II && gI[81934 + WI[TI] * OW] < QI; TI--) WI[TI + 1] = WI[TI];
            WI[TI + 1] = RI
          }
        }
        this.refs = QI
      }
    }

    function EW(II) {
      return Math.min(127, Math.max(0, Math.floor((.5 * II + .5) * gW)))
    }

    function kW(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 4; TI++)
        for (let eI = 0; eI < 4; eI++) QI[4 * TI + eI] = II[RI + 4 * TI] * sI[WI + eI] + II[RI + 4 * TI + 1] * sI[WI + 4 + eI] + II[RI + 4 * TI + 2] * sI[WI + 8 + eI] + II[RI + 4 * TI + 3] * sI[WI + 12 + eI]
    }

    function bW(II, RI, sI, WI, QI) {
      const TI = II[0] - RI,
        eI = II[1] - sI,
        gI = II[2] - WI,
        MI = II[3] - RI,
        OI = II[4] - sI,
        lI = II[5] - WI,
        AI = II[6] - RI,
        cI = II[7] - sI,
        zI = II[8] - WI;
      if (Math.min(TI, MI, AI) > QI || Math.max(TI, MI, AI) < -QI) return !1;
      if (Math.min(eI, OI, cI) > QI || Math.max(eI, OI, cI) < -QI) return !1;
      if (Math.min(gI, lI, zI) > QI || Math.max(gI, lI, zI) < -QI) return !1;
      const JI = MI - TI,
        qI = OI - eI,
        XI = lI - gI,
        wI = AI - MI,
        EI = cI - OI,
        kI = zI - lI,
        bI = qI * kI - XI * EI,
        xI = XI * wI - JI * kI,
        SI = JI * EI - qI * wI;
      if (Math.abs(bI * TI + xI * eI + SI * gI) > QI * (Math.abs(bI) + Math.abs(xI) + Math.abs(SI))) return !1;
      const HI = [JI, qI, XI, wI, EI, kI, TI - AI, eI - cI, gI - zI];
      for (let pI = 0; pI < 3; pI++) {
        const II = HI[3 * pI],
          RI = HI[3 * pI + 1],
          sI = HI[3 * pI + 2];
        for (let WI = 0; WI < 3; WI++) {
          const JI = 0 === WI ? 0 : 1 === WI ? sI : -RI,
            qI = 0 === WI ? -sI : 1 === WI ? 0 : II,
            XI = 0 === WI ? RI : 1 === WI ? -II : 0,
            wI = JI * TI + qI * eI + XI * gI,
            EI = JI * MI + qI * OI + XI * lI,
            kI = JI * AI + qI * cI + XI * zI,
            bI = QI * (Math.abs(JI) + Math.abs(qI) + Math.abs(XI));
          if (Math.min(wI, EI, kI) > bI || Math.max(wI, EI, kI) < -bI) return !1
        }
      }
      return !0
    }
    const xW = new Float32Array(1);
    new Uint32Array(xW.buffer);
    var SW = sI(41983);

    function HW(II) {
      const [RI, sI, WI] = SW.q;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${II.group}) @binding(${II.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${RI-1}, ${sI-1}, ${WI-1});\n}\n`
    }

    function pW(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [QI, TI, eI] = Ls, [gI, MI, OI] = Zs, lI = Math.log2(ns), AI = WI ? "var<private> bloxdSpCrossed: bool;\n" : "", cI = WI ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${II.group}) @binding(${II.Pc}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${II.group}) @binding(${II.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${sI?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${AI}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${hs}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${IW}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${sI?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${RW}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${QI}, ${TI}, ${eI});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${QI} * (s.y + ${TI} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${gI}, ${MI}, ${OI}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${lI}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Vs}u) {\n\t\treturn named && state == ${ms}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${ts}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Ys}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${RI?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${RI?`\t\tif (exits && step > 0 && step % ${rW} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${lI}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Fs}u || kind == ${is}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${ms}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${ts}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${cI}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const vW = {
      group: 0,
      uniform: 0,
      Pc: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function KW() {
      const II = vW;
      return `${HW(II)}${pW(II,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${SW.c}>,\n}\n@group(${II.group}) @binding(${II.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${II.group}) @binding(${II.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${SW.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${SW.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${SW.d}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const rW = 2;
    const dW = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function jW(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const WI = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${RI.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        QI = "trace" === sI || "lit" === sI,
        TI = "maskEdge" === sI ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        eI = QI ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${RI.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${RI.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===sI?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${TI};\n`,
        gI = II.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${QI?function(){const[II,RI,sI]=SW.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${II}.0, ${RI}.0, ${sI}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${eI}}\n` : "",
        MI = II.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${RI.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${RI.renderOffset});\n}\n${function(II){const[RI,sI,WI]=SW.q;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${RI}.0, ${sI}.0, ${WI}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${II.eyePosition} - vec3f(bloxdSpLo - ${II.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${II.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(RI)}` : "";
      return `${WI}${gI}${MI}`
    }
    const nW = "bloxdSpOwnTexture";

    function ZW(II) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${II.texture}) - 1u)))`
    }
    const LW = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((II => {
        const RI = (II, RI) => 0 === II ? `-bloxdSpStep.${RI}` : 1 === II ? "0.0" : `bloxdSpStep.${RI}`;
        return `vec2f(${RI(II%3,"x")}, ${RI(Math.floor(II/3),"y")})`
      })),
      CW = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const FW = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${nR.i.map((II=>{let[RI,sI]=II;return`\tbloxdSpOut.${RI} = (bloxdSpWord & ${sI}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function iW(II) {
      return `bloxdSpFlags(${II})`
    }
    const mW = `${CR.j}.eyePosition`;

    function VW(II, RI, sI, WI, QI) {
      const TI = II.indexOf(RI);
      if (TI < 0 || II.indexOf(RI, TI + 1) >= 0) throw new Error(`Lite's ${QI} program changed at the shader pack ${WI} hook: ${TI<0?"no":"more than one"} anchor (lite/${QI}ShaderPack.ts)`);
      return II.slice(0, TI) + sI + II.slice(TI + RI.length)
    }

    function DW(II) {
      return II.sunShadow || II.airShadow
    }

    function BW(II, RI) {
      return RI && DW(II)
    }
    const tW = {
      group: CR.g,
      ...CR.z
    };

    function fW(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!DW(II)) return "";
      if (RI) {
        const RI = tW,
          QI = "trace" === sI || "lit" === sI;
        let TI = "";
        II.sunShadow && (TI = QI ? `${pW(RI,!0,"lit"===sI)}${WI=RI,`@group(${WI.group}) @binding(${WI.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${WI.group}) @binding(${WI.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(II, RI, sI) {
          const WI = `@group(${II}) @binding(${RI}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return sI ? `${WI}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${dW}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((II=>`\t{\n\t\tlet o = vec2i(${II});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : WI
        }(RI.group, CR.A, "maskEdge" === sI));
        const eI = {
          shadowDirection: `${CR.j}.shadowDirection`,
          renderOffset: `${CR.j}.renderOffset`,
          eyePosition: `${CR.j}.eyePosition`
        };
        return `${HW(RI)}${TI}${function(II){const[RI,sI,WI]=SW.q;return`@group(${II.group}) @binding(${II.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${II.group}) @binding(${II.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${RI}.0, ${sI}.0, ${WI}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(RI)}${jW(II,eI,sI)}`
      }
      var WI;
      return `${II.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${II.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function YW(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!RI) return "";
      const TI = (eI = "fragmentInputs.vPositionW", gI = II.sunShadow ? {
        normal: sI,
        flags: WI
      } : null, `\n\tbloxdSpShadowPosition = ${eI};\n${gI?`\tbloxdSpShadowNormal = normalize(${gI.normal});\n\tbloxdSpShadowEmissive = (${gI.flags} & ${nR.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${gI.flags} & ${nR.j}u) != 0u;\n`:""}`);
      var eI, gI;
      return II.sunShadow && ("mask" === QI || "maskEdge" === QI) ? `${TI}${MI="fragmentInputs.position",OI="maskEdge"===QI,`\n\tbloxdSpShadowPixel = vec2i(${MI}.xy);\n${OI?`\tbloxdSpShadowZ = ${MI}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${MI}.z), dpdy(${MI}.z));\n`:""}`}` : TI;
      var MI, OI
    }
    const UW = "bloxdSpTextureRotation",
      GW = "bloxdSpTextureLayers",
      uW = "bloxdSpOwnLayer",
      NW = `@group(${CR.g}) @binding(${CR.E}) var<storage, read> ${GW}: array<u32>;\n`;

    function aW(II) {
      const RI = "vertexOutputs.vPackTexture";
      return `\t${RI} = ${GW}[min(u32(${II}), arrayLength(&${GW}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${RI} |= select(0u, 0x80000000u, (${RI} & 0xffffu) == u32(${II}) + 1u);\n`:""}`
    }

    function oW(II) {
      return void 0 !== II.uv
    }

    function PW(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const sI = function(II) {
        if (!II) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (oW(II)) return function(II) {
          const {
            texture: RI,
            cells: sI,
            layers: WI
          } = II, QI = `textureDimensions(${RI}, bloxdSpLevel)`, TI = sI ? `max(vec2u(vec2f(${QI}) / ${sI}), vec2u(1u))` : QI, eI = sI ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${TI};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${sI}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${sI}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${RI}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${QI} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${TI};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${RI}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let gI;
          if (sI)
            if (1 === WI.length) gI = `\treturn bloxdSpOwnTexel(${WI[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const II = WI.length - 1;
              gI = `\tvar bloxdSpColour = bloxdSpOwnTexel(${WI[II]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let RI = II - 1; RI >= 0; RI--) gI += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${WI[RI]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              gI += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else gI = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${II.id?`var<private> ${nW}: u32;\n`:""}${eI}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${ZW(II)};\n\treturn ${TI};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${II.id?nW:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${ZW(II)};\n${gI}}\n`
        }(II);
        const RI = II,
          sI = II => {
            const sI = II > 0 ? `bloxdSpLayer - ${RI.layers*II}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${II}, ${RI.sampler}, bloxdSpTurned, ${sI}, round(bloxdSpMipLevel));`
          };
        let WI = "";
        for (let TI = 0; TI < RI.count - 1; TI++) WI += `\tif (bloxdSpLayer < ${RI.layers*(TI+1)}u) {\n\t\t${sI(TI)}\n\t}\n`;
        const QI = RI.ownLayer ? `var<private> ${nW}: u32;\nvar<private> ${uW}: f32;\n` : "";
        return `var<private> ${UW}: u32;\n${QI}${NW}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${UW} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${UW} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${UW} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${yW(RI)}${WI}\t${sI(RI.count-1)}\n}\n`
      }(II);
      return RI.includes("bloxdTexelNeighbourhood") ? `${sI}${II&&!oW(II)?function(II,RI,sI){const WI=LW.map(((II,RI)=>`\tlet bloxdSpTurned${RI} = bloxdSpTurn(bloxdSpUv + ${II});\n`)),QI=(RI,sI)=>{const WI=RI>0?`bloxdSpLayer - ${II.layers*RI}u`:"bloxdSpLayer",QI=LW.map(((QI,TI)=>`${sI}\ttextureSampleLevel(textureAtlas${RI}, ${II.sampler}, bloxdSpTurned${TI}, ${WI}, bloxdSpLevel),\n`));return`${sI}return array<vec4f, 9>(\n${QI.join("")}${sI});\n`};let TI="";for(let eI=0;eI<II.count-1;eI++)TI+=`\
      tif(bloxdSpLayer < $ {
          II.layers * (eI + 1)
        }
        u) {
        \
        n$ {
          QI(eI, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          sI
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        CW
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        WI.join("")
      }
      $ {
        RI
      }
      $ {
        TI
      }
      $ {
        QI(II.count - 1, "\t")
      }
    }\
    n`}(II,yW(II),UW):function(){const II=LW.map((II=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      II
    }, bloxdSpMipLevel), \n`));return`
    $ {
      CW
    }\
    treturn array < vec4f, 9 > (\n$ {
        II.join("")
      }\
      t);\
    n
  }\
  n`}()}`: sI
}

function yW(II) {
  if (!II.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const RI = II.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return II.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${uW}));\n\tif (bloxdSpTextureId != ${nW}) {${RI.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${RI}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function hW(II, RI, sI) {
  return !!II.surface && "bloxdDefaultSurface" !== II.surface && function(II, RI) {
    return "liquid" === RI || !II
  }(RI, sI)
}

function IQ(II, RI) {
  return II.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${RI.vertexLocalPosition}, ${iW(RI.vertexFlags)});\n\t\tlet bloxdSpVertex = ${II.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function RQ(II, RI, sI, WI, QI) {
  if (!II.surface) return "";
  const TI = (II, RI) => `\n\tlet bloxdSpTexelUV = ${II};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${RI}) - 1u));`;
  let eI = "",
    gI = "0u, 0u, vec2f(0.0), 0.0";
  const MI = WI && oW(WI) ? WI : null,
    OI = WI && !oW(WI) ? WI : null;
  if (MI) {
    eI = `${MI.id?`\n\tlet bloxdSpTexture = ${MI.id};\n\t${nW} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${MI.uv};${TI(function(II,RI){var sI;return`${null!==(sI=II.levelUv)&&void 0!==sI?sI:II.cells?`${RI} / ${II.cells}`:RI} * vec2f(textureDimensions(${II.texture}))`}(MI,"bloxdSpUv"),MI.texture)}`, gI = (MI.id ? `${nW}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (OI) {
    eI = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${OI.ownLayer?`\n\t${UW} = (bloxdSpTexture >> 16u) & 3u;\n\t${nW} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${uW} = ${OI.ownLayer};`:`\n\t${UW} = bloxdSpTexture >> 16u;`}${TI(`fragmentInputs.vMainUV1 * ${(0,Ks.vb)(OI.width)}`,"textureAtlas0")}`, gI = `bloxdSpTexture & 0xffffu, ${UW}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const lI = QI.overlayColour,
    AI = lI ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    cI = "bloxdDefaultSurface" !== II.surface || lI ? `\n\tbaseColor = vec4f(${AI}, baseColor.a);` : "",
    zI = hW(II, RI, sI) ? `\n\t${QI.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${eI}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${QI.alpha}, ${QI.enchantTier}, ${QI.enchantColour}, ${QI.enchantSpeed}, ${null!==lI&&void 0!==lI?lI:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${QI.normal}, ${QI.localPosition}, ${iW(QI.flags)}, ${gI});\n\tlet bloxdSpSurface = ${II.surface}(bloxdSpSurfaceIn);${cI}${zI}\n`
}
const sQ = "bloxdSpLightIn";

function WQ(II, RI, sI, WI) {
  if (!II.light) return "";
  const {
    lambert: QI,
    diffuse: TI,
    emissive: eI,
    ambient: gI,
    fogColour: MI,
    fogAlpha: OI,
    normal: lI,
    glow: AI
  } = WI, cI = [`${Ks.j}.rgb`, `${Ks.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Ks.f], zI = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function JI(II, RI) {
    return null === AI ? II : `mix(${II}, ${RI}, ${AI})`
  }
  const qI = (RI ? cI.map(((II, RI) => JI(II, zI[RI]))) : zI).join(", "),
    XI = sI ? JI(QI, "0.0") : "0.0";
  return `\tvar ${sQ} = BloxdLightIn(vec3f(0.0), ${XI}, ${TI}, ${JI(eI,"vec3f(1.0)")}, ${gI}, ${qI}, ${MI}, ${OI}, fragmentInputs.vPositionW, ${lI}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${sQ}.litColour = bloxdLitColour(bloxdSpSurface, ${sQ});\n`
}

function QQ(II) {
  return II.light ? `\n\t{\n\t\tlet bloxdSpLight = ${II.light}(bloxdSpSurface, ${sQ});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const TQ = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  eQ = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  gQ = "\treturn color;\n}",
  MQ = {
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
const OQ = Object.freeze({});

function lQ(II) {
  var RI;
  return !(null === (RI = (0, FR.h)(II)) || void 0 === RI || !RI.sceneDepth)
}

function AQ(II) {
  const RI = (0, FR.h)(II);
  return !!RI && hW(RI.hooks, RI.strict, RI.program)
}

function cQ(II) {
  return II.animated && zQ(II).texel
}

function zQ(II) {
  return (0, FR.d)(II.packVariant, II.liquid ? "liquid" : "terrain")
}

function JQ(II, RI, sI, WI) {
  return VW(II, RI, sI, WI, "terrain")
}

function qQ(II, RI, sI) {
  let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const TI = zQ(II),
    {
      hooks: eI
    } = TI,
    gI = BW(TI, WI),
    MI = "edge" === QI ? "maskEdge" : "plain" === QI ? "mask" : "trace",
    OI = IQ(eI, MQ);
  OI && (RI = JQ(RI, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${OI}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const lI = "atlas" === II.texture ? {
      count: II.atlasCount,
      layers: II.atlasLayers,
      width: II.dRI,
      sampler: "atlasSampler",
      frame: II.animated ? sI : null,
      ownLayer: cQ(II) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    AI = `${ks(TI.sky,"fragmentInputs.position.xy")}${TI.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${YW(TI,gI,MQ.normal,MQ.flags,MI)}${RQ(eI,TI.strict,TI.program,lI,MQ)}`;
  AI && (RI = JQ(RI, TQ, `${TQ.slice(0,-1)}${AI}`, "surface"));
  const cI = QQ(eI);
  cI && (RI = JQ(RI, eQ, `${WQ(eI,II.lighting,II.dirLightCount>0,MQ)}${eQ}`, "light input"), RI = JQ(RI, gQ, `${cI.slice(1)}${gQ}`, "light"));
  const zI = `${TI.sceneDepth?`@group(${CR.g}) @binding(${CR.v}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${mW};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${fW(TI,gI,MI)}${xs(TI.sky,!0,TI.stars)}${PW(lI,TI.code)}`;
  return `${(0,CR.H)()}${zI}${FW}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${TI.code}${RI}`
}
const XQ = SI.d.WGSL;

function wQ(II) {
  return void 0 !== II.packVariant
}
const EQ = {
    ZOI: 0,
    LOI: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  kQ = EQ.aoLevels + 4,
  bQ = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  xQ = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  SQ = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  HQ = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  pQ = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  vQ = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  KQ = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  rQ = 0,
  dQ = 3,
  jQ = 4,
  nQ = 5,
  ZQ = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${rs.c}, ${rs.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${rs.c}, ${rs.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  LQ = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((II=>ds.b>>II&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const CQ = {
  nA: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: II => `animDataPerTex[${II}]`
};

function FQ(II, RI) {
  let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CQ;
  return `\n\tlet atlasIdxIn = ${II};\n\tlet animTick = ${sI.nA};\n\tlet animTickStride = ${sI.stride};\n\tlet numAnimTextures = ${sI.count};\n\t${(0,HI.h)(SI.d.WGSL,sI.perTexture)}\n\t${RI}animLayer;\n`
}

function iQ(II) {
  const RI = (RI, sI) => {
    const WI = RI > 0 ? `fragmentInputs.texAtlasIndex - ${II.atlasLayers.toFixed(1)} * ${RI.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${sI?"textureSampleLevel":"textureSample"}(textureAtlas${RI}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${WI}))${sI?", atlasLod":""})`
  };
  if (1 === II.atlasCount) return `baseColor = ${RI(0,!1)};`;
  let sI = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Ks.vb)(II.dRI)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let WI = 0; WI < II.atlasCount; WI++) {
    const QI = II.atlasLayers * (WI + 1) - .5;
    sI += `${WI>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Ks.vb)(QI)}) {\n\t\tbaseColor = ${RI(WI,!0)};\n\t}`
  }
  return sI
}

function mQ(II) {
  return `terrain-${II.texture}${"atlas"===II.texture?II.atlasCount:""}${II.animated?"-anim":""}${II.alphaTest?"-test":""}${II.lighting?"-lit":""}-dir${II.dirLightCount}${II.packed?"-packed":""}${wQ(II)?`-sp${II.packVariant}`:""}${II.liquid?"-liquid":""}${II.resting?"-rest":""}`
}

function VQ(II) {
  let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const WI = function(II) {
    let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const sI = "none" !== II.texture,
      WI = "atlas" === II.texture,
      QI = II.dirLightCount > 0,
      TI = wQ(II);
    if (II.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${II.dirLightCount}`);
    let eI = 1,
      gI = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (WI) {
      II.animated && (gI += `@group(2) @binding(${eI++}) var<storage, read> animDataPerTex: array<f32>;\n`), gI += `@group(2) @binding(${eI++}) var atlasSampler: sampler;\n`;
      for (let RI = 0; RI < II.atlasCount; RI++) gI += `@group(2) @binding(${eI++}) var textureAtlas${RI}: texture_2d_array<f32>;\n`
    } else "single" === II.texture && (gI += `@group(2) @binding(${eI++}) var diffuseSamplerSampler: sampler;\n`, gI += `@group(2) @binding(${eI++}) var diffuseSampler: texture_2d<f32>;\n`);
    const MI = function(II) {
        const RI = KQ,
          sI = "none" !== II.texture,
          WI = "atlas" === II.texture,
          QI = wQ(II),
          TI = II.dirLightCount > 0;
        return II.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${sI?"uv: vec2f,":""}\n\t${WI?"texAtlasIndices: f32,":""}\n\t${II.lighting?"aPackedLightLevels: f32,":""}\n\t${QI?"blockFlagWords: vec2u,":""}\n}\n${ZQ}\n${LQ}\n${"single"===II.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${sI?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===II.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${WI?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${II.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${QI?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${TI?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${RI.position}) position: vec3f,\n\t@location(${RI.normal}) normal: vec4f,\n\t@location(${RI.color}) color: vec4f,\n\t${sI?`@location(${RI.uv}) uv: vec2f,`:""}\n\t${II.lighting?`@location(${RI.packedLight}) aPackedLightLevels: f32,`:""}\n\t${QI?`@location(${RI.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: TI ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(II),
      OI = `\n${HQ}\n${xQ}\n${SQ}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${gI}\n${XR}\n${MI.declarations}\nstruct Varyings {\n\t${"none"===RI?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${II.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${QI?"@location(5) vTerrainLambert: f32,":""}\n\t${sI?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${WI?"@location(7) texAtlasIndex: f32,":""}\n\t${II.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${TI?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${TI&&WI?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${II.resting?"":(0,Ks.x)(XQ)}\n${vQ}\n\n@vertex\nfn mainVertex(${MI.parameter}) -> Varyings {\n\t${MI.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${TI?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${nR.e.placed}u;`:""}\n\t${TI&&WI?function(II){return aW("vertexInputs.texAtlasIndices",cQ(II)).trim()}(II):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${II.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${sI?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${WI?function(II){return II?FQ("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(II.animated):""}\n\t${"single"===II.texture&&II.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Ks.gb)(XQ)}\n\t${(0,Ks.M)(XQ,II.dirLightCount)}\n\t${QI?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${II.resting?"":pQ}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${WI?iQ(II):""}\n\t${"single"===II.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${sI?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${II.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${QI?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${qR}));\n\t${wQ(II)?(0,Ks.pb)(SI.d.WGSL):(0,Ks.X)(XQ)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      lI = new Set;
    II.lighting && lI.add("BLOXD_LIGHTING");
    QI && lI.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Hs(OI, new Map([...lI].map((II => [II, !0]))))
  }(II, sI);
  if (!wQ(II)) return WI;
  const QI = qQ(II, WI, FQ, RI, sI);
  return "none" === sI ? QI : `${QI}${function(II){const RI="none"!==II.texture&&II.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${II.resting?"":pQ}\n\t${II.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${RI&&"atlas"===II.texture?iQ(II):""}\n\t${RI&&"single"===II.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${RI?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${nR.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(II)}`
}
const DQ = [{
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
  BQ = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  tQ = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function fQ(II, RI) {
  return `#if defined(${II}) && ${II}DIRECTUV == 0\nvarying v${RI}UV: vec2f;\n#endif`
}

function YQ(II, RI, sI) {
  return `#if defined(${II}) && ${II}DIRECTUV == 0\nif (uniforms.v${RI}Infos.x==0.)\n{vertexOutputs.v${RI}UV= (uniforms.${sI}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${RI}UV= (uniforms.${sI}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function UQ(II, RI, sI) {
  return `#ifdef ${II}\n#if ${II}DIRECTUV == 1\n#define v${RI}UV vMainUV1\n#elif ${II}DIRECTUV == 2\n#define v${RI}UV vMainUV2\n#else\nvarying v${RI}UV: vec2f;\n#endif\nvar ${sI}SamplerSampler: sampler;\nvar ${sI}Sampler: texture_2d<f32>;\n#endif`
}
const GQ = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  uQ = 256,
  NQ = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  aQ = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  oQ = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  PQ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  yQ = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  hQ = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  IT = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  RT = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${aQ}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${fQ("OPACITY","Opacity")}\n${fQ("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${IT}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${oQ}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${YQ("OPACITY","Opacity","opacity")}\n${YQ("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${PQ}\n#define CUSTOM_VERTEX_MAIN_END\n${yQ}\n}\n`;
const sT = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${UQ("OPACITY","Opacity","opacity")}\n${UQ("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${IT}\n${hQ}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((II,RI)=>function(II){const RI=`
frame.lights[LITE_LIGHT$ {
    II
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  II
}\
nvar diffuse$ {
  II
}: vec4f = $ {
  RI
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  II
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  RI
}.vLightData, diffuse$ {
  II
}.rgb, $ {
  RI
}.vLightSpecular.rgb, diffuse$ {
  II
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(RI))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, WT = /^([gimus]+)!/, QT = new Set;

function TT(II) {
  QT.has(II) || (QT.add(II), console.warn(`Lite: no place for plugin code at ${II} in the standard shader: it is left out`))
}

function eT(II, RI) {
  let sI = II;
  const WI = new Map;
  for (const [TI, eI] of RI) {
    var QI;
    WI.set(TI, `${null!==(QI=WI.get(TI))&&void 0!==QI?QI:""}${eI}\n`)
  }
  for (const [TI, eI] of WI) {
    if (!TI.startsWith("!")) {
      const II = `#define ${TI}`;
      if (!sI.includes(II)) {
        TT(TI);
        continue
      }
      sI = sI.replace(II, (() => `\n${eI}\n${II}`));
      continue
    }
    let II = TI.substring(1),
      RI = "g";
    if (II.startsWith("!")) RI = "", II = II.substring(1);
    else {
      const sI = WT.exec(II);
      sI && (RI = sI[1], II = II.substring(RI.length + 1))
    }
    const WI = new RegExp(II, RI.includes("g") ? RI : `${RI}g`);
    let QI = WI.exec(sI);
    for (QI || TT(TI); QI;) {
      const II = QI,
        RI = eI.replace(/\$(\d+)/g, ((RI, sI) => Number(sI) < II.length ? II[Number(sI)] : ""));
      sI = sI.substring(0, II.index) + RI + sI.substring(II.index + II[0].length), WI.lastIndex = II.index + RI.length, QI = WI.exec(sI)
    }
  }
  return sI
}
const gT = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  MT = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  OT = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function lT(II) {
  const RI = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let sI = II.replace(gT, ((II, sI, WI, QI, TI, eI) => ("attribute" === sI ? RI.attributes.push({
    name: TI,
    type: eI
  }) : void 0 === sI ? RI.varyings.push({
    name: TI,
    type: eI,
    interpolation: cT(eI, WI, QI)
  }) : RI.uniforms.push({
    name: TI,
    type: AT(eI)
  }), "")));
  return sI = sI.replace(MT, ((II, sI) => (RI.samplers.add(sI), ""))), sI = sI.replace(OT, ((II, sI, WI) => (RI.textures.push({
    name: sI,
    type: WI
  }), ""))), RI.body = sI, RI
}

function AT(II) {
  const RI = II.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    sI = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(RI);
  if (!sI) throw new Error(`Lite: unsupported uniform type ${II}`);
  return sI
}

function cT(II, RI, sI) {
  return void 0 === RI && void 0 === sI ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(II.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === RI ? "@interpolate(flat) " : `@interpolate(${null!==RI&&void 0!==RI?RI:"perspective"}, ${null!==sI&&void 0!==sI?sI:"center"}) `
}

function zT(II) {
  return wT({
    defines: II.defines,
    vertex: eT(RT, II.vertexCode),
    fragment: eT(sT, II.fragmentCode),
    members: [...DQ, ...II.defines.has("OPACITY") ? BQ : [], ...II.defines.has("EMISSIVE") ? tQ : [], ...II.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function JT(II) {
  const RI = II.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (RI === II) throw new Error("Lite: fragment main has no return");
  return RI
}
const qT = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${aQ}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${oQ}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${PQ}\n${yQ}\n}\n`,
  XT = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${hQ}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function wT(II) {
  const RI = II.defines,
    sI = lT(Hs(II.vertex, RI)),
    WI = lT(Hs(II.fragment, RI)),
    QI = new Map;
  for (const kI of [...sI.varyings, ...WI.varyings]) QI.has(kI.name) || QI.set(kI.name, kI);
  const TI = [...QI.values()].map(((II, RI) => `\t@location(${RI}) ${II.interpolation}${II.name}: ${II.type},`)),
    eI = [...II.members];
  for (const kI of [...sI.uniforms, ...WI.uniforms]) eI.some((II => II.name === kI.name)) || eI.push(kI);
  const gI = Ws(II.structName, eI),
    MI = [],
    OI = [];
  let lI = 1;
  const AI = new Set;
  for (const kI of [...sI.textures, ...WI.textures]) {
    if (AI.has(kI.name)) continue;
    AI.add(kI.name);
    const II = `${kI.name}Sampler`,
      RI = lI++,
      sI = lI++,
      WI = kI.type.startsWith("texture_2d_array") ? "2d-array" : kI.type.startsWith("texture_cube") ? "cube" : "2d";
    MI.push({
      name: kI.name,
      binding: RI,
      samplerBinding: sI,
      dimension: WI
    }), OI.push(`@group(2) @binding(${RI}) var ${kI.name}: ${kI.type};`), OI.push(`@group(2) @binding(${sI}) var ${II}: sampler;`)
  }
  for (const kI of [...sI.samplers, ...WI.samplers])
    if (!AI.has(kI.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${kI} has no texture`);
  const cI = [HQ, NQ, gI.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${II.structName};`, ...OI].join("\n"),
    zI = sI.attributes,
    JI = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...sI.attributes.map(((II, RI) => `\t@location(${RI}) ${II.name}: ${II.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    qI = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...TI, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    XI = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...WI.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...TI, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", XR, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${qR}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    wI = II => {
      for (const RI of gI.stridedArrays) II = II.replace(new RegExp(`\\b${RI}\\s*\\[(.*?)\\]`, "g"), `${RI}[$1].el`);
      return II
    };
  return {
    vertex: `${cI}\n${JI}\n${qI}\n${wI(sI.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${cI}\n${XI}\n${JT((EI=wI(WI.body),EI.includes("fragmentInputs.position")?EI.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):EI))}`,
    attributes: zI,
    material: gI,
    textures: MI
  };
  var EI
}
const ET = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  kT = II => ({
    name: II,
    type: "vec3"
  }),
  bT = II => ({
    name: II,
    type: "float"
  }),
  xT = [kT("viewFrom"), bT("exposureScale"), kT("zenithOffset"), bT("fogOn"), kT("up"), bT("ditherOn"), kT("sun"), bT("turbidity"), kT("tint"), bT("rayleigh"), kT("sunDir"), bT("mieStrength"), kT("inScatterR"), bT("mieFocus"), kT("inScatterM"), bT("sunE"), kT("extinctionBeta"), bT("sunsetMix"), bT("mieScale"), bT("mieBase"), bT("mieSlope"), bT("sunDiscE"), bT("exposure")],
  ST = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  HT = Ws("EarthSkyUniforms", [...xT, bT("stars")]),
  pT = Ws("EarthSkyUniforms", [...xT, ...Qs]),
  vT = "starsCovered",
  KT = "EARTH_SKY_GATE_OPEN",
  rT = Ws("EarthSkyUniforms", [...xT, bT(vT), ...Qs]),
  dT = "cone",
  jT = {
    name: dT,
    type: "vec4",
    arraySize: 2
  },
  nT = Ws("EarthSkyUniforms", [...xT, bT(vT), ...Qs, jT]),
  ZT = Ws("EarthSkyUniforms", [...xT, bT("stars"), jT]),
  [LT, CT, FT, iT] = ["input.position.x", "input.position.y", `sky.${dT}[0]`, `sky.${dT}[1]`],
  mT = `dot(${iT}.yzw, vec3f(${LT}, ${CT}, 1.0))`,
  VT = `${mT} * abs(${mT}) > ${LT} * (${FT}.x * ${LT} + ${FT}.y * ${CT} + ${FT}.w) + ${CT} * (${FT}.z * ${CT} + ${iT}.x) + 1.0`;

function DT(II) {
  return `${HQ}\n${NQ}\n${II.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const BT = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${ET.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  tT = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  fT = Object.entries(tR).map((II => {
    let [RI, sI] = II;
    return `const TONE_${RI}: f32 = ${sI};`
  })).join(" "),
  YT = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  UT = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  GT = `@group(2) @binding(${UT.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${UT.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function uT(II, RI) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${UR};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${II};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${RI};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function NT() {
  const [II, RI] = PR;
  return `${HT.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${tT}\n${fT}\n${YT}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${uT("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${II-1}.0, ${RI-1}.0))) * ${fR}, 1.0);\n}\n`
}
const aT = `@group(2) @binding(${ST.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${ST.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  oT = `override ${KT}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function PT(II, RI) {
  let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${XR}\n${RI?aT:""}${tT}\n${GT}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${fT}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${YT}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${uT("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${fR};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${Is("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${II}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===RI?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${qR}) { colour.a = ${sI}; }\n\treturn colour;\n}\n`
}

function yT(II) {
  return `earthSky-sp${II}`
}

function hT(II) {
  let {
    stars: RI = !0,
    cover: sI = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === II) {
    const II = DT(HT),
      sI = hR("sky", oR("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      WI = [UT, ST];
    return {
      vertex: II + BT,
      fragment: II + PT(sI, RI ? "add" : "read"),
      attributes: [],
      material: HT,
      textures: WI
    }
  }
  const WI = (0, FR.d)(II, "sky"),
    QI = sI ? nT : WI.stars ? rT : pT,
    TI = DT(QI),
    eI = Xs("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    gI = `\tlet skyColour = ${WI.hooks.light}(${eI}).colour;\n`,
    {
      scattering: MI,
      defaultLight: OI
    } = {
      scattering: aR(zs),
      defaultLight: ws("sky", zs, !0)
    },
    lI = WI.stars ? oT : "",
    AI = `${KT} && sky.${vT} != 0.0`,
    cI = sI ? `(${AI}) || ${VT}` : AI,
    zI = WI.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${cI})` : "1.0";
  return {
    vertex: TI + BT,
    fragment: `${(0,CR.H)()}${MI}${OI}${lI}${WI.code}${TI}${PT(gI,null,zI)}`,
    attributes: [],
    material: QI,
    textures: [UT]
  }
}

function Ie() {
  let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const RI = II ? ZT : HT,
    sI = DT(RI);
  return {
    vertex: sI + BT,
    fragment: sI + `${aT}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${II?`select(1.0, 0.0, ${VT})`:"1.0"});\n}\n`,
    attributes: [],
    material: RI,
    textures: [ST]
  }
}
const Re = {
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
class se {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(II, RI, sI, WI, QI) {
    sI !== this.pipeline && (II.setPipeline(sI), this.pipeline = sI), II.setBindGroup(1, WI, [QI]);
    const TI = RI.material.bindGroup;
    TI !== this.materialGroup && (II.setBindGroup(2, TI), this.materialGroup = TI);
    const eI = RI.program.packGroup;
    eI && eI !== this.packGroup && (II.setBindGroup(CR.g, eI), this.packGroup = eI);
    const {
      vertexBuffers: gI,
      vertexOffsets: MI
    } = this;
    for (let OI = 0; OI < RI.vertexBuffers.length; OI++) gI[OI] === RI.vertexBuffers[OI] && MI[OI] === RI.vertexOffsets[OI] || (II.setVertexBuffer(OI, RI.vertexBuffers[OI], RI.vertexOffsets[OI]), gI[OI] = RI.vertexBuffers[OI], MI[OI] = RI.vertexOffsets[OI]);
    RI.indexBuffer && RI.indexBuffer !== this.indexBuffer && (II.setIndexBuffer(RI.indexBuffer, RI.indexFormat), this.indexBuffer = RI.indexBuffer)
  }
}
class We {
  constructor(II, RI, sI, WI) {
    this.modelMeshes = II, this.XsI = RI, this.maker = sI, this.warnOnce = WI, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (II, RI) => {
      (RI < -1 || RI > 1) && this.warnOnce(`group:${RI}`, `rendering group ${RI} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(II) {
    this.collectGroup(II, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(II, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(II, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.XsI.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(Qe), this.transparentDraws.sort(Te)
  }
  collectGroup(II, RI, sI, WI, QI) {
    const TI = this.modelMeshes.group(RI),
      eI = this.XsI.group(RI),
      gI = 0 === RI ? null === eI || void 0 === eI ? void 0 : eI.opaque : void 0;
    this.collectList(II, null === TI || void 0 === TI ? void 0 : TI.opaque, gI || null === eI || void 0 === eI ? void 0 : eI.opaque, RI, !1, sI, QI), gI && (this.XsI.drawn += this.maker.bundleDraws(II, gI, RI)), this.collectList(II, null === TI || void 0 === TI ? void 0 : TI.alphaTest, void 0, RI, !1, sI, QI), this.collectList(II, null === TI || void 0 === TI ? void 0 : TI.transparent, null === eI || void 0 === eI ? void 0 : eI.transparent, RI, !0, WI, QI)
  }
  collectList(II, RI, sI, WI, QI, TI, eI) {
    var gI;
    const MI = TI.length;
    RI && this.maker.pushDraws(II, RI.units, RI.units.length, WI, QI, TI, RI.rows), sI && (this.XsI.drawn += this.maker.pushDraws(II, sI, sI.length, WI, QI, TI));
    const OI = QI ? null === (gI = this.modelMeshes.group(WI)) || void 0 === gI ? void 0 : gI.text : void 0;
    OI && this.maker.pushDraws(II, OI.units, OI.units.length, WI, !0, TI, OI.rows), eI && ee(TI, MI)
  }
}

function Qe(II, RI) {
  return II.program.id - RI.program.id || II.material.owner.uniqueId - RI.material.owner.uniqueId
}

function Te(II, RI) {
  return II.material.owner.uniqueId - RI.material.owner.uniqueId
}

function ee(II, RI) {
  for (let sI = RI + 1; sI < II.length; sI++) {
    const WI = II[sI];
    let QI = sI - 1;
    for (; QI >= RI && Te(II[QI], WI) > 0; QI--) II[QI + 1] = II[QI];
    II[QI + 1] = WI
  }
}
const ge = {};

function Me(II) {
  return II.hasThinInstances ? "thin" : II.COI || II._userInstancedBuffersStorage ? "instanced" : "none"
}

function Oe(II, RI, sI) {
  return II ? (sI._needUVs = !0, II.optimizeUVAllocation && (0, rI.J)(II.matrix) ? (sI[`${RI}DIRECTUV`] = II.uvSet + 1, sI[`MAINUV${II.uvSet+1}`] = !0) : sI[`${RI}DIRECTUV`] = 0, !0) : (sI[`${RI}DIRECTUV`] = 0, !1)
}

function le(II) {
  const RI = new Map;
  for (const sI in II) {
    if (95 === sI.charCodeAt(0)) continue;
    const WI = II[sI],
      QI = typeof WI;
    "number" === QI || "string" === QI ? RI.set(sI, String(WI)) : WI && "function" !== QI && RI.set(sI, !0)
  }
  return RI
}

function Ae(II) {
  let RI = "";
  for (const [sI, WI] of II) RI += !0 === WI ? `${sI};` : `${sI}=${WI};`;
  return RI
}

function ce(II) {
  const RI = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: sI
    }
    of II.features)
    for (const II in sI) RI[II] = sI[II];
  return RI
}

function ze(II) {
  const RI = II.parts.geometry;
  return null !== RI && void 0 !== RI && RI.live ? RI : null
}

function Je(II) {
  var RI;
  return null !== (RI = ze(II)) && void 0 !== RI ? RI : ge
}
class qe {
  constructor(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = II, this.warnOnce = RI, this.programWithModel = sI, this.packFailed = WI, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(II, RI, sI, WI, QI) {
    const TI = RI.owner;
    let eI = this.drawStates.get(RI);
    if (!eI) {
      const II = RI.parts.materials[RI.range];
      if (!II) return this.warnOnce("model", `${sI.name} on ${TI.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      eI = {
        defines: ce(II),
        model: II,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: QI,
        groupId: WI,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(RI, eI)
    }
    if (this.programCurrent(eI, RI, QI, WI)) return eI.program;
    const {
      model: gI
    } = eI, MI = Je(RI), OI = this.instanceLayout(TI, QI), lI = this.definesBits(TI);
    if (!this.prepareModelDefines(II, TI, gI, eI.defines, WI, QI)) return null;
    eI.instancing = QI, eI.groupId = WI, eI.modelVersion = gI.version, eI.geometry = MI, eI.instanceLayout = OI, eI.definesBits = lI;
    const AI = Ae(le(eI.defines));
    return AI === eI.definesKey && eI.packVariant === this.modelPackVariant && eI.program && !this.packFailed(eI.program) || (eI.definesKey = AI, eI.packVariant = this.modelPackVariant, eI.program = this.programWithModel(gI, eI.defines, AI)), eI.program
  }
  programCurrent(II, RI, sI, WI) {
    return null !== II.program && !this.packFailed(II.program) && II.instancing === sI && II.groupId === WI && this.definesHold(II, RI, sI)
  }
  definesHold(II, RI, sI) {
    return II.modelVersion === II.model.version && II.geometry === Je(RI) && II.instanceLayout === this.instanceLayout(RI.owner, sI) && II.definesBits === this.definesBits(RI.owner) && II.packVariant === this.modelPackVariant
  }
  modelPackKind(II) {
    var RI;
    return 0 === this.modelPackVariant ? null : null !== (RI = (0, vI.r)(II, pI.f.name)) && void 0 !== RI && RI.active ? "placed" : II.item ? "item" : II.lifeform ? "lifeform" : II.box ? "box" : null
  }
  instanceLayout(II, RI) {
    var sI, WI, QI;
    return "thin" === RI ? null !== (QI = this.resources.yRI.get(II)) && void 0 !== QI ? QI : null : "instanced" === RI && null !== (sI = null === (WI = II._userInstancedBuffersStorage) || void 0 === WI ? void 0 : WI.interleavedKinds) && void 0 !== sI ? sI : null
  }
  definesBits(II) {
    const RI = this.view;
    return (II.visibility < 1 ? 1 : 0) | (II.hasVertexAlpha ? 2 : 0) | (II.applyFog ? 4 : 0) | (II.useVertexColors ? 8 : 0) | (II.nonUniformScaling ? 16 : 0) | (RI.fogEnabled && 0 !== RI.fogMode ? 32 : 0) | (RI.lightsEnabled ? 64 : 0) | RI.lightCount << 7
  }
  prepareLightDefines(II, RI, sI) {
    let WI = 0;
    if (this.view.lightsEnabled && !RI) {
      const RI = Math.min(sI, 4);
      for (; WI < this.view.lightCount && (II[`LIGHT${WI}`] = !0, II[`LITE_LIGHT${WI}_SLOT`] = WI, WI++, II._needNormals = !0, WI !== RI););
    }
    for (let QI = WI; QI < 4; QI++) II[`LIGHT${QI}`] = !1, II[`LITE_LIGHT${QI}_SLOT`] = void 0
  }
  prepareModelDefines(II, RI, sI, WI, QI, TI) {
    const {
      features: eI
    } = sI;
    WI._needNormals = !1, WI._needUVs = !1;
    const gI = this.view;
    this.prepareLightDefines(WI, sI.disableLighting, sI.maxSimultaneousLights), WI.MAINUV1 = !1, WI.MAINUV2 = !1;
    const MI = sI.diffuseTexture;
    MI ? (WI._needUVs = !0, WI.DIFFUSE = !0, MI.optimizeUVAllocation && (0, rI.J)(MI.matrix) ? (WI.DIFFUSEDIRECTUV = MI.uvSet + 1, WI[`MAINUV${MI.uvSet+1}`] = !0) : WI.DIFFUSEDIRECTUV = 0, MI.uvSet > 1 && this.warnOnce(`uvset:${sI.name}`, `${sI.name} samples UV set ${MI.uvSet+1}, which is not supported`)) : (WI.DIFFUSE = !1, WI.DIFFUSEDIRECTUV = 0);
    const OI = sI.opacityTexture,
      lI = sI.emissiveTexture;
    WI.OPACITY = Oe(OI, "OPACITY", WI), WI.OPACITYRGB = null !== OI && OI.getAlphaFromRGB, WI.EMISSIVE = Oe(lI, "EMISSIVE", WI), (OI && OI.uvSet > 1 || lI && lI.uvSet > 1) && this.warnOnce(`uvset:${sI.name}`, `${sI.name} samples a UV set past 2, which is not supported`);
    const AI = sI.reflectionTexture,
      cI = null !== AI;
    if (cI) {
      if (!this.resources.boundTexture(AI)) return !1;
      WI._needNormals = !0
    }
    WI.REFLECTION = cI, WI.REFLECTIONMAP_3D = cI, WI.REFLECTIONMAP_SKYBOX = cI, WI.REFLECTIONMAP_OPPOSITEZ = cI && (II.useRightHandedSystem ? !AI.invertZ : AI.invertZ), WI.ROUGHNESS = cI && sI.roughness > 0, WI.REFLECTIONOVERALPHA = cI && sI.useReflectionOverAlpha, WI.LITE_REFLECTION_LUMINANCE = cI && "cube" === AI.source.kind && AI.source.luminance, (RI.skeleton || RI.morphTargetManager) && this.warnOnce(`skin:${RI.name}`, `${RI.name} has bones or morph targets, which are not supported`), WI.FOG = sI.fogEnabled && RI.applyFog && gI.fogEnabled && 0 !== gI.fogMode, WI.NONUNIFORMSCALING = RI.nonUniformScaling;
    const {
      visibility: zI,
      hasVertexAlpha: JI
    } = RI;
    WI.ALPHATEST = (0, vI.T)(sI, zI, JI), WI.ALPHAFROMDIFFUSE = (0, vI.cb)(sI), WI.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== sI.transparencyMode, WI.ALPHABLEND = null === sI.transparencyMode || (0, vI.Q)(sI, zI, JI), WI.PREMULTIPLYALPHA = 7 === sI.alphaMode || 8 === sI.alphaMode, WI.EMISSIVEASILLUMINATION = sI.useEmissiveAsIllumination, WI.LINKEMISSIVEWITHDIFFUSE = sI.linkEmissiveWithDiffuse, WI.TWOSIDEDLIGHTING = !sI.backFaceCulling && sI.twoSidedLighting, WI.INSTANCES = "none" !== TI, WI.THIN_INSTANCES = "thin" === TI, WI.LITE_FRONT_LAYER = QI >= 1;
    for (const {
        feature: HI,
        state: pI,
        active: vI
      }
      of eI) {
      var qI, XI;
      if (vI) null === (qI = (XI = (0, LR.f)(HI)).prepareDefinesBeforeAttributes) || void 0 === qI || qI.call(XI, pI, WI, II, RI)
    }
    this.modelPackKind(sI) && (WI._needNormals = !0), WI.NORMAL = WI._needNormals && RI.isVerticesDataPresent("normal"), WI.UV1 = WI._needUVs && RI.isVerticesDataPresent("uv"), WI.UV2 = WI._needUVs && RI.isVerticesDataPresent("uv2");
    const wI = RI.useVertexColors && RI.isVerticesDataPresent("color");
    WI.VERTEXCOLOR = wI, WI.VERTEXALPHA = RI.hasVertexAlpha && wI, WI.INSTANCESCOLOR = "none" !== TI && RI.isVerticesDataPresent("instanceColor");
    for (const {
        feature: HI,
        state: pI,
        active: vI
      }
      of eI) {
      var EI, kI;
      if (vI) null === (EI = (kI = (0, LR.f)(HI)).prepareDefines) || void 0 === EI || EI.call(kI, pI, WI, II, RI, sI)
    }
    const bI = II.iJ();
    for (const {
        feature: HI,
        state: pI,
        active: vI
      }
      of eI) {
      var xI, SI;
      if (vI && !1 === (null === (xI = (SI = (0, LR.f)(HI)).isReadyForSubMesh) || void 0 === xI ? void 0 : xI.call(SI, pI, WI, II, bI))) return !1
    }
    return !0
  }
}

function Xe(II, RI, sI) {
  return II.codeVersion !== RI.version && function(II, RI) {
    const sI = [],
      WI = [];
    for (const {
        feature: cI,
        state: zI,
        active: JI
      }
      of RI.features) {
      var QI, TI, eI, gI;
      if (JI) we(null === (QI = (TI = (0, LR.f)(cI)).getCustomCode) || void 0 === QI ? void 0 : QI.call(TI, zI, "vertex", SI.d.WGSL), sI), we(null === (eI = (gI = (0, LR.f)(cI)).getCustomCode) || void 0 === eI ? void 0 : eI.call(gI, zI, "fragment", SI.d.WGSL), WI)
    }
    const MI = [];
    for (const {
        feature: cI,
        state: zI
      }
      of RI.features) {
      var OI, lI;
      const II = null === (OI = (lI = (0, LR.f)(cI)).getUniforms) || void 0 === OI ? void 0 : OI.call(lI, zI, SI.d.WGSL);
      for (const RI of null !== (AI = null === II || void 0 === II ? void 0 : II.ubo) && void 0 !== AI ? AI : []) {
        var AI;
        RI.size && RI.type && MI.push({
          name: RI.name,
          type: RI.type,
          arraySize: RI.arraySize
        })
      }
    }
    II.vertexCode = sI, II.fragmentCode = WI, II.pluginUniforms = MI, II.codeKey = JSON.stringify([sI, WI, MI]), II.codeVersion = RI.version
  }(II, RI), `${sI}#${II.codeKey}`
}

function we(II, RI) {
  if (II)
    for (const sI in II) II[sI] && RI.push([sI, II[sI]])
}
const Ee = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class ke {
  constructor(II) {
    this.warnOnce = II, this.states = new Map
  }
  renderState(II, RI, sI, WI) {
    var QI;
    let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      eI = null !== (QI = II.sideOrientation) && void 0 !== QI ? QI : RI.sideOrientation;
    RI._getWorldMatrixDeterminant() < 0 && (eI = 0 === eI ? 1 : 0);
    const gI = "triangle-list" === TI,
      MI = sI ? II.alphaMode : 0,
      OI = (!sI || (0 === MI || II.forceDepthWrite)) && !II.disableDepthWrite,
      lI = gI && II.backFaceCulling ? II.cullBackFaces ? "back" : "front" : "none",
      AI = gI && 0 !== eI ? "ccw" : "cw",
      cI = II.depthFunction,
      zI = gI ? II.zOffset : 0,
      JI = gI ? II.zOffsetUnits : 0,
      qI = !II.disableColorWrite;
    return WI && WI.alphaMode === MI && WI.depthWrite === OI && WI.depthFunction === cI && WI.cullMode === lI && WI.frontFace === AI && WI.zOffset === zI && WI.zOffsetUnits === JI && WI.colourWrite === qI && WI.topology === TI ? WI : this.stateFor(MI, OI, cI, lI, AI, zI, JI, qI, TI)
  }
  stateFor(II, RI, sI, WI, QI, TI, eI, gI, MI) {
    const OI = `${II}|${RI}|${sI}|${WI}|${QI}|${TI}|${eI}|${gI}|${MI}`;
    let lI = this.states.get(OI);
    if (!lI) {
      var AI;
      const cI = II ? TR(II) : null;
      II && !cI && this.warnOnce(`alpha:${II}`, `alpha mode ${II} is not supported`), lI = {
        key: OI,
        alphaMode: II,
        depthFunction: sI,
        zOffset: TI,
        zOffsetUnits: eI,
        topology: MI,
        blend: cI,
        depthWrite: RI,
        depthCompare: sI && null !== (AI = Ee.get(sI)) && void 0 !== AI ? AI : null,
        cullMode: WI,
        frontFace: QI,
        depthBias: -eI,
        depthBiasSlopeScale: -TI,
        colourWrite: gI
      }, this.states.set(OI, lI)
    }
    return lI
  }
}
var be = sI(40510);

function xe(II) {
  if (!II.frozen) return -1;
  let RI = II.version;
  for (const {
      feature: sI,
      state: WI,
      active: QI
    }
    of II.features) {
    if (!QI || !sI.bind) continue;
    const II = (0, LR.f)(sI).uniformsVersion;
    if (!II) return -1;
    RI += II(WI)
  }
  return RI
}
class Se {
  constructor(II, RI, sI) {
    this.slots = II, this.data = RI, this.textures = sI, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(II, RI) {
    this.write4(II, RI, 0, 0, 0, 1)
  }
  updateFloat2(II, RI, sI) {
    this.write4(II, RI, sI, 0, 0, 2)
  }
  updateFloat3(II, RI, sI, WI) {
    this.write4(II, RI, sI, WI, 0, 3)
  }
  updateFloat4(II, RI, sI, WI, QI) {
    this.write4(II, RI, sI, WI, QI, 4)
  }
  updateVector3(II, RI) {
    this.write4(II, RI.x, RI.y, RI.z, 0, 3)
  }
  updateVector4(II, RI) {
    this.write4(II, RI.x, RI.y, RI.z, RI.w, 4)
  }
  updateColor3(II, RI) {
    this.write4(II, RI.r, RI.g, RI.b, 0, 3)
  }
  updateColor4(II, RI, sI) {
    this.write4(II, RI.r, RI.g, RI.b, sI, 4)
  }
  updateFloatsFrom(II, RI, sI, WI) {
    const QI = this.slots.get(II);
    if (!QI) return;
    const TI = this.data,
      eI = QI.offset;
    for (let gI = 0; gI < WI; gI++) TI[eI + gI] = RI[sI + gI]
  }
  updateFloat3TimesFloats(II, RI, sI, WI) {
    const QI = this.slots.get(II);
    if (!QI) return;
    const TI = this.data,
      eI = QI.offset;
    TI[eI] = RI[sI] * WI[0], TI[eI + 1] = RI[sI + 1] * WI[1], TI[eI + 2] = RI[sI + 2] * WI[2]
  }
  nsI(II, RI) {
    const sI = this.slots.get(II);
    sI && this.data.set(RI.m, sI.offset)
  }
  updateMatrixFloats(II, RI) {
    const sI = this.slots.get(II);
    sI && this.data.set(RI, sI.offset)
  }
  updateFloatArray(II, RI) {
    const sI = this.slots.get(II);
    if (!sI) return;
    if (!sI.arraySize || sI.stride === sI.floats) return void this.data.set(RI, sI.offset);
    const WI = Math.min(RI.length, sI.floats * sI.arraySize);
    for (let QI = 0; QI < WI; QI++) this.data[sI.offset + Math.floor(QI / sI.floats) * sI.stride + QI % sI.floats] = RI[QI]
  }
  updateArray(II, RI) {
    this.updateFloatArray(II, RI)
  }
  setTexture(II, RI) {
    this.textures.set(II, RI), this.expected.delete(II)
  }
  expectTexture(II) {
    this.textures.set(II, null), this.expected.add(II)
  }
  write4(II, RI, sI, WI, QI, TI) {
    const eI = this.slots.get(II);
    if (!eI) return;
    const gI = this.data,
      MI = eI.offset;
    gI[MI] = RI, TI > 1 && (gI[MI + 1] = sI), TI > 2 && (gI[MI + 2] = WI), TI > 3 && (gI[MI + 3] = QI)
  }
}

function He(II, RI) {
  const sI = GQ,
    WI = be.i,
    QI = II.lights,
    TI = Math.min(II.lightCount, 8);
  for (let eI = 0; eI < TI; eI++) {
    const II = sI.lights + eI * sI.lightStride,
      TI = eI * be.d;
    RI[II] = QI[TI + WI.vector], RI[II + 1] = QI[TI + WI.vector + 1], RI[II + 2] = QI[TI + WI.vector + 2], RI[II + 3] = QI[TI + WI.kind] === be.e.directional ? 1 : 0, RI[II + 4] = QI[TI + WI.diffuse], RI[II + 5] = QI[TI + WI.diffuse + 1], RI[II + 6] = QI[TI + WI.diffuse + 2], RI[II + 7] = QI[TI + WI.range], RI[II + 8] = QI[TI + WI.specular], RI[II + 9] = QI[TI + WI.specular + 1], RI[II + 10] = QI[TI + WI.specular + 2], RI[II + 11] = QI[TI + WI.range]
  }
  RI[sI.fogInfos] = II.fogMode, RI[sI.fogInfos + 1] = II.fogStart, RI[sI.fogInfos + 2] = II.fogEnd, RI[sI.fogInfos + 3] = II.fogDensity, RI[sI.fogColour] = II.fogColour[0], RI[sI.fogColour + 1] = II.fogColour[1], RI[sI.fogColour + 2] = II.fogColour[2], RI[sI.outputHeight] = II.renderHeight, RI[sI.animTick] = II.animTick, RI[sI.timeMs] = II.timeMs
}
class pe {
  constructor(II) {
    this.instancesOf = II
  }
  refreshModelUniforms(II, RI, sI, WI) {
    const QI = xe(sI);
    if (QI >= 0 && QI === RI.heldVersion && RI.textures.get("diffuseSampler") === sI.diffuseTexture && RI.textures.get("reflectionCubeSampler") === sI.reflectionTexture && RI.textures.get("opacitySampler") === sI.opacityTexture && RI.textures.get("emissiveSampler") === sI.emissiveTexture) return !0;
    if (QI < 0)
      for (const TI of this.instancesOf(sI)) TI.heldVersion = -1;
    return this.writeModelUniforms(II, RI, sI, WI), RI.heldVersion = QI, !1
  }
  writeModelUniforms(II, RI, sI, WI) {
    const {
      ubo: QI
    } = RI, TI = sI.diffuseTexture, eI = sI.diffuseColor;
    QI.updateFloat4("vDiffuseColor", eI[0], eI[1], eI[2], sI.alpha), TI && (QI.updateFloat2("vDiffuseInfos", TI.uvSet, TI.level), QI.updateMatrixFloats("diffuseMatrix", TI.matrix)), QI.updateFloat("alphaCutOff", sI.alphaCutOff), QI.updateFloatsFrom("vEmissiveColor", sI.emissiveColor, 0, 3), QI.updateFloat3TimesFloats("vAmbientColor", WI.ambientColour, 0, sI.ambientColor);
    const gI = sI.specularColor;
    QI.updateFloat4("vSpecularColor", gI[0], gI[1], gI[2], sI.specularPower), QI.setTexture("diffuseSampler", TI);
    const MI = sI.opacityTexture;
    MI && (QI.updateFloat2("vOpacityInfos", MI.uvSet, MI.level), QI.updateMatrixFloats("opacityMatrix", MI.matrix)), QI.setTexture("opacitySampler", MI);
    const OI = sI.emissiveTexture;
    OI && (QI.updateFloat2("vEmissiveInfos", OI.uvSet, OI.level), QI.updateMatrixFloats("emissiveMatrix", OI.matrix)), QI.setTexture("emissiveSampler", OI);
    const lI = sI.reflectionTexture;
    lI && QI.updateMatrixFloats("reflectionMatrix", lI.matrix), QI.updateFloat2("vReflectionInfos", lI ? lI.level * II.iblIntensity : 0, sI.roughness), QI.setTexture("reflectionCubeSampler", lI);
    const AI = II.iJ();
    for (const {
        feature: JI,
        state: qI,
        active: XI
      }
      of sI.features) {
      var cI, zI;
      if (XI) null === (cI = (zI = (0, LR.f)(JI)).bind) || void 0 === cI || cI.call(zI, qI, QI, II, AI)
    }
  }
}

function ve(II) {
  const RI = II.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(RI) ? "u32" : /i32|^vec\di$/.test(RI) ? "i32" : "f32"
}

function Ke(II, RI) {
  const sI = II.getSize(),
    WI = ve(RI),
    QI = II => 4 === sI ? `${II}x4` : 2 === sI ? `${II}x2` : null;
  if ("f32" === WI) {
    if (5126 === II.type) return 1 === sI ? "float32" : sI >= 2 && sI <= 4 ? `float32x${sI}` : null;
    if (!II.normalized) return null;
    switch (II.type) {
      case 5121:
        return QI("unorm8");
      case 5120:
        return QI("snorm8");
      case 5123:
        return QI("unorm16");
      case 5122:
        return QI("snorm16")
    }
    return null
  }
  const TI = "u32" === WI ? "uint" : "sint";
  switch (II.type) {
    case 5125:
    case 5124:
      return 1 === sI ? `${TI}32` : sI <= 4 ? `${TI}32x${sI}` : null;
    case 5121:
    case 5120:
      return QI(`${TI}8`);
    case 5123:
    case 5122:
      return QI(`${TI}16`)
  }
  return null
}

function re(II) {
  var RI;
  const sI = /(8|16|32)(?:x(\d))?$/.exec(II);
  return sI ? Number(sI[1]) / 8 * Number(null !== (RI = sI[2]) && void 0 !== RI ? RI : 1) : 4
}
class de {
  constructor(II, RI, sI) {
    this.resources = II, this.limits = RI, this.warnOnce = sI, this.layouts = new Map
  }
  resolveInputs(II, RI, sI, WI) {
    const QI = [],
      TI = sI.program.attributes,
      eI = [];
    for (let lI = 0; lI < TI.length; lI++) {
      const sI = TI[lI],
        gI = sI.optional ? null : this.resources.vertexInput(II, sI.name, WI);
      if (!gI) {
        const II = ve(sI.type),
          RI = "u32" === II ? "uint32x4" : "i32" === II ? "sint32x4" : "float32x4";
        eI.push(null);
        const WI = QI.find((II => null === II.data));
        WI ? WI.attributes.push({
          shaderLocation: lI,
          offset: 0,
          format: RI
        }) : QI.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: lI,
            offset: 0,
            format: RI
          }]
        });
        continue
      }
      const MI = gI.getBuffer();
      eI.push(gI);
      const OI = Ke(gI, sI.type);
      if (!OI) return this.warnOnce(`format:${RI}:${sI.name}`, `${RI}'s ${sI.name} (type ${gI.type}, size ${gI.getSize()}) has no WebGPU vertex format`), null;
      const AI = gI.getIsInstanced() ? "instance" : "vertex",
        cI = gI.byteStride,
        zI = re(OI),
        JI = QI.find((II => II.data === MI && II.stride === cI && II.step === AI && gI.byteOffset >= II.base && gI.byteOffset - II.base + zI <= cI));
      JI ? JI.attributes.push({
        shaderLocation: lI,
        offset: gI.byteOffset - JI.base,
        format: OI
      }) : QI.push({
        data: MI,
        base: gI.byteOffset,
        stride: cI,
        step: AI,
        attributes: [{
          shaderLocation: lI,
          offset: 0,
          format: OI
        }]
      })
    }
    if (QI.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${RI}`, `${RI} needs ${QI.length} vertex buffers`), null;
    let gI = "";
    for (const lI of QI) {
      gI += `${lI.stride}${"instance"===lI.step?"i":"v"}`;
      for (const II of lI.attributes) gI += `,${II.shaderLocation}:${II.offset}:${II.format}`;
      gI += ";"
    }
    let MI = this.layouts.get(gI);
    MI || (MI = {
      key: gI,
      buffers: QI.map((II => ({
        arrayStride: II.stride,
        stepMode: II.step,
        attributes: II.attributes
      }))),
      instanceEnds: QI.map((II => {
        let RI = -1;
        if ("instance" === II.step)
          for (const sI of II.attributes) RI = Math.max(RI, sI.offset + re(sI.format));
        return RI
      }))
    }, this.layouts.set(gI, MI));
    const OI = QI.map((II => II.base));
    return {
      program: sI,
      sources: eI,
      layout: MI,
      slotData: QI.map((II => II.data)),
      ksI: OI,
      buffers: [],
      offsets: OI,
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

function je(II, RI, sI, WI) {
  const QI = RI.program.program.attributes;
  for (let TI = 0; TI < QI.length; TI++) {
    if ((QI[TI].optional ? null : sI.vertexInput(II, QI[TI].name, WI)) !== RI.sources[TI]) return !1
  }
  return !0
}
var ne = sI(40238);
const Ze = new ne.VJ,
  Le = new ne.VJ,
  Ce = new ne.Quaternion,
  Fe = new Float64Array(3),
  ie = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  me = new WeakMap,
  Ve = new Float64Array(16);

function De(II, RI, sI) {
  var WI;
  const QI = sI.worldMatrix;
  II.updateFloat3("viewFrom", QI[12], QI[13], QI[14]), II.updateFloatsFrom("zenithOffset", RI.cameraOffset, 0, 3), II.updateFloatsFrom("up", RI.up, 0, 3), RI.luminance > 0 && me.set(RI, RI.luminance);
  const TI = null !== (WI = me.get(RI)) && void 0 !== WI ? WI : 0;
  var eI;
  II.updateFloat("exposure", TI), II.updateFloat("exposureScale", TI > 0 ? (eI = TI, Math.log2(2 / Math.pow(eI, 4))) : 0), II.updateFloat("turbidity", RI.turbidity), II.updateFloat("rayleigh", RI.rayleigh), II.updateFloat("mieStrength", RI.mieCoefficient), II.updateFloat("mieFocus", RI.mieDirectionalG), II.updateFloatsFrom("tint", RI.tint, 0, 3), II.updateFloat("fogOn", RI.fog && sI.fogEnabled && 0 !== sI.fogMode ? 1 : 0), II.updateFloat("ditherOn", RI.dithering ? 1 : 0);
  const gI = RI.sunPosition;
  if (Ze.set(gI[0], gI[1], gI[2]), !RI.useSunPosition) {
    const II = Math.PI * (RI.inclination - .5),
      sI = 2 * Math.PI * (RI.azimuth - .5);
    Ze.set(RI.distance * Math.cos(sI) * Math.cos(II), RI.distance * Math.sin(-II), RI.distance * Math.sin(sI) * Math.cos(II)), ne.Quaternion.FromUnitVectorsToRef(ne.VJ.UpReadOnly, Le.set(RI.up[0], RI.up[1], RI.up[2]), Ce), Ze.rotateByQuaternionToRef(Ce, Ze)
  }
  II.updateVector3("sun", Ze), Fe[0] = Ze.x, Fe[1] = Ze.y, Fe[2] = Ze.z;
  const MI = BR(RI, Fe, ie);
  II.updateFloatsFrom("sunDir", MI.sunDir, 0, 3), II.updateFloat("sunE", MI.sunE), II.updateFloatsFrom("inScatterR", MI.inScatterR, 0, 3), II.updateFloatsFrom("inScatterM", MI.inScatterM, 0, 3), II.updateFloatsFrom("extinctionBeta", MI.extinctionBeta, 0, 3), II.updateFloat("sunsetMix", MI.sunsetMix), II.updateFloat("sunDiscE", MI.sunDiscE), II.updateFloat("mieScale", MI.mieScale), II.updateFloat("mieBase", MI.mieBase), II.updateFloat("mieSlope", MI.mieSlope)
}

function Be(II, RI) {
  const sI = RI.fogEnabled && 0 !== RI.fogMode ? 1 : 0,
    WI = RI.fogColour;
  II.updateFloat3("fogColour", WI[0] * sI, WI[1] * sI, WI[2] * sI), II.updateFloatsFrom("skyLightColour", RI.skyLightColour, 0, 3), II.updateFloatsFrom("ambientLightColour", RI.ambientLightColour, 0, 3);
  const QI = RI.aQI;
  II.updateFloat("sunOpacity", QI[0]), II.updateFloat("moonOpacity", QI[1]), II.updateFloat("starOpacity", QI[2])
}

function te(II, RI) {
  const sI = Ve;
  sI[0] = RI.far, sI[5] = RI.far, sI[10] = RI.far, sI[15] = 1;
  const WI = II.infiniteDistance;
  for (let QI = 0; QI < 3; QI++) sI[12 + QI] = II.position[QI] + (WI ? RI.worldMatrix[12 + QI] : 0);
  return Ve
}
var fe;
const Ye = "earth-sky-lut",
  Ue = new WeakMap;

function Ge(II) {
  let RI = Ue.get(II);
  if (!RI) {
    const sI = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    RI = {
      view: II.createTexture({
        label: Ye,
        size: [...PR],
        format: "rgba16float",
        usage: sI
      }).createView(),
      sampler: II.createSampler({
        label: Ye,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, Ue.set(II, RI)
  }
  return RI
}

function ue() {
  const {
    lookup: II,
    lookupSampler: RI
  } = CR.y, sI = GPUShaderStage.FRAGMENT;
  return [{
    binding: II,
    visibility: sI,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: RI,
    visibility: sI,
    sampler: {
      type: "filtering"
    }
  }]
}

function Ne(II) {
  const {
    view: RI,
    sampler: sI
  } = Ge(II), {
    lookup: WI,
    lookupSampler: QI
  } = CR.y;
  return [{
    binding: WI,
    resource: RI
  }, {
    binding: QI,
    resource: sI
  }]
}
const ae = [...new Set((null !== (fe = NT().match(/\bsky\.\w+/g)) && void 0 !== fe ? fe : []).map((II => II.slice(4))))].map((II => HT.slots.get(II)));
class oe {
  constructor(II, RI) {
    this.device = II, this.handle = {}, this.drawn = new Float32Array(HT.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const sI = Ge(II);
    this.target = sI.view, RI.bindEngineTexture(this.handle, sI), this.layout = II.createBindGroupLayout({
      label: Ye,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(II, RI) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: sI
    } = this;
    if (ae.every((RI => {
        let {
          offset: WI,
          floats: QI
        } = RI;
        for (let TI = WI; TI < WI + QI; TI++)
          if (II[TI] !== sI[TI]) return !1;
        return !0
      }))) return;
    let WI = this.groups.get(RI);
    WI || (WI = this.device.createBindGroup({
      label: Ye,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: RI
        }
      }]
    }), this.groups.set(RI, WI)), this.pending = {
      data: II,
      group: WI
    }
  }
  encode(II) {
    const {
      pending: RI,
      pipeline: sI
    } = this;
    if (!RI || !sI) return;
    this.pending = null, this.drawn.set(RI.data.subarray(0, this.drawn.length));
    const WI = II.beginRenderPass({
      label: Ye,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    WI.setPipeline(sI), WI.setBindGroup(0, RI.group), WI.draw(3), WI.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const II = this.device.createShaderModule({
      label: Ye,
      code: NT()
    });
    this.device.createRenderPipelineAsync({
      label: Ye,
      layout: this.device.createPipelineLayout({
        label: Ye,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: II,
        entryPoint: "vs"
      },
      fragment: {
        module: II,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((II => {
      this.pipeline = II
    }), (II => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", II), lR(this.device, "mesh", Ye, II)
    }))
  }
}
var Pe = sI(40678),
  ye = sI(40550);
const he = new Float64Array(9),
  Ig = new Float64Array(3),
  Rg = new Float64Array(4);

function sg(II, RI) {
  return he[3 * II] * he[3 * RI] + he[3 * II + 1] * he[3 * RI + 1] + he[3 * II + 2] * he[3 * RI + 2]
}

function Wg(II, RI, sI) {
  return Ig[II] * Ig[RI] - sg(II, RI) / sI
}

function Qg(II, RI, sI, WI, QI) {
  const TI = Math.sqrt(RI * RI - II * sI),
    eI = Math.floor((RI - TI) / sI) - 2,
    gI = Math.ceil((RI + TI) / sI) + 2,
    MI = sI > 0 && eI <= gI;
  Rg[QI] = MI ? Math.min(Math.max(eI, 0), WI) : 0, Rg[QI + 1] = MI ? Math.min(Math.max(gI, 0), WI) : WI
}

function Tg(II, RI, sI, WI, QI, TI) {
  II[4 * RI] = sI, II[4 * RI + 1] = WI, II[4 * RI + 2] = QI, II[4 * RI + 3] = TI
}

function eg(II, RI, sI, WI, QI) {
  const TI = RI;
  if (TI[1] || TI[3] || TI[4] || TI[7] || TI[12] || TI[13] || TI[15] || !(TI[0] && TI[5] && TI[11] && WI > 0 && QI > 0)) return !1;
  const eI = 1 / TI[11],
    gI = 2 / (TI[0] * WI),
    MI = -2 / (TI[5] * QI),
    OI = -(1 + TI[8] * eI) / TI[0],
    lI = (1 - TI[9] * eI) / TI[5];
  for (let qI = 0; qI < 3; qI++) he[qI] = sI[qI] * gI, he[3 + qI] = sI[4 + qI] * MI, he[6 + qI] = sI[qI] * OI + sI[4 + qI] * lI + sI[8 + qI] * eI;
  const AI = sg(2, 2),
    cI = Math.cos(II.angle) * Math.sqrt(AI);
  if (!(cI > 0)) return !1;
  const zI = II.uniform,
    JI = II.screen;
  JI[0] = sg(0, 0) / AI, JI[1] = 2 * sg(0, 1) / AI, JI[2] = sg(1, 1) / AI, JI[3] = 2 * sg(0, 2) / AI, JI[4] = 2 * sg(1, 2) / AI;
  for (let qI = 0; qI < 3; qI++) Ig[qI] = (he[3 * qI] * zI[0] + he[3 * qI + 1] * zI[1] + he[3 * qI + 2] * zI[2]) / cI, JI[5 + qI] = Ig[qI];
  return function(II, RI, sI, WI) {
    const QI = Wg(0, 0, II),
      TI = Wg(0, 1, II),
      eI = Wg(1, 1, II),
      gI = Wg(0, 2, II),
      MI = Wg(1, 2, II),
      OI = Wg(2, 2, II),
      lI = QI * eI - TI ** 2;
    Qg(eI * OI - MI ** 2, TI * MI - gI * eI, lI, RI, 0), Qg(QI * OI - gI ** 2, TI * gI - QI * MI, lI, sI, 2);
    const AI = Rg[0],
      cI = Rg[1],
      zI = Rg[2],
      JI = Rg[3];
    Tg(WI, 0, 0, 0, RI, zI), Tg(WI, 1, 0, JI, RI, sI - JI), Tg(WI, 2, 0, zI, AI, JI - zI), Tg(WI, 3, cI, zI, RI - cI, JI - zI), Tg(WI, 4, AI, zI, cI - AI, JI - zI)
  }(AI, WI, QI, II.cut), II.width = WI, II.height = QI, !0
}
class gg {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function Mg(II, RI, sI, WI, QI) {
  const TI = II[RI + 12] - sI[0],
    eI = II[RI + 13] - sI[1],
    gI = II[RI + 14] - sI[2],
    MI = Math.hypot(TI, eI, gI),
    OI = Math.hypot(II[RI], II[RI + 1], II[RI + 2]),
    lI = Math.hypot(II[RI + 4], II[RI + 5], II[RI + 6]);
  return MI > 0 && OI > 0 && lI > 0 && (QI.angle = Math.atan(Math.hypot(OI, lI) / (2 * MI)) + WI, QI.pad = WI, QI.ringTan = 1.6 * Math.min(OI, lI) / (2 * MI), QI.uniform[0] = TI / MI, QI.uniform[1] = eI / MI, QI.uniform[2] = gI / MI, QI.uniform[3] = Math.cos(QI.angle), !0)
}

function Og(II, RI, sI) {
  const WI = Math.min(Math.abs(II[0]) * RI, Math.abs(II[5]) * sI) / 2;
  return WI > 0 ? Math.atan(1 / WI) : Math.PI / 2
}

function lg(II, RI) {
  const sI = II.angle + RI;
  return RI <= II.pad && sI < Math.PI / 2 && Math.tan(sI) <= II.ringTan
}

function Ag(II, RI) {
  const sI = II.uniform,
    WI = -Math.sin(II.angle);
  for (let QI = 8; QI < 24; QI += 4)
    if (RI[QI] * sI[0] + RI[QI + 1] * sI[1] + RI[QI + 2] * sI[2] < WI) return !1;
  return !0
}
const cg = (II, RI) => ({
    srcFactor: II,
    dstFactor: RI,
    operation: "add"
  }),
  zg = new WeakMap,
  Jg = {
    color: Re.color,
    alpha: cg("one", "one-minus-src-alpha")
  };
class qg {
  constructor() {
    this.geometry = (0, ye.h)(function() {
      const II = (0, Pe.l)({
          width: 1,
          height: 1
        }),
        {
          positions: RI,
          normals: sI,
          uvs: WI,
          indices: QI
        } = II,
        TI = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const eI of [1, 1.6])
        for (let QI = 0; QI < 4; QI++) RI.push(II.positions[3 * QI] * eI, II.positions[3 * QI + 1] * eI, 0), sI.push(0, 0, -1), WI.push((II.uvs[2 * QI] - .5) * eI + .5, (II.uvs[2 * QI + 1] - .5) * eI + .5), TI.push(1, 1, 1, 0);
      for (let eI = 0; eI < 4; eI++) {
        const II = (eI + 1) % 4;
        QI.push(4 + eI, 8 + eI, 8 + II, 4 + eI, 8 + II, 4 + II)
      }
      return {
        positions: RI,
        normals: sI,
        uvs: WI,
        indices: QI,
        named: {
          color: TI
        }
      }
    }()), this.cone = new gg, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new gg, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  qz(II, RI, sI) {
    this.projection.set(sI.projectionMatrix);
    const WI = Og(sI.projectionMatrix, sI.renderWidth, sI.renderHeight),
      QI = this.eye;
    for (let eI = 0; eI < 3; eI++) QI[eI] = sI.worldMatrix[12 + eI];
    this.width = sI.renderWidth, this.height = sI.renderHeight, this.sighted = null;
    let TI = null;
    for (const eI of II) {
      const II = eI.material.model,
        gI = eI.slotOffset / 4,
        MI = this.spare;
      if (null !== II && void 0 !== II && II.skyBody && II.alpha * RI[gI + 16] > 0 && (this.sighted ??= eI, Mg(RI, gI, QI, WI, MI) && Ag(MI, sI.frustum) && lg(MI, WI))) {
        if (TI) return null;
        TI = eI, this.spare = this.cone, this.cone = MI, this.opaque = II.alpha * RI[gI + 16] >= 1
      }
    }
    return TI && eg(this.cone, sI.projectionMatrix, sI.worldMatrix, sI.renderWidth, sI.renderHeight) ? TI : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(II, RI, sI) {
    const WI = this.madeOf;
    return WI[0] === II && WI[1] === RI && WI[2] === sI.program && WI[3] === sI.state || (WI.splice(0, 4, II, RI, sI.program, sI.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(II, RI) {
    (this.building ? RI && this.complete : this.warmOn.has(II)) ? this.warmOn.add(II): (this.warmOn.delete(II), this.cold = !0)
  }
  secondKey(II) {
    let RI = this.secondKeys.get(II);
    return RI || (RI = {}, this.secondKeys.set(II, RI)), RI
  }
  warm(II) {
    for (const RI of II) this.warmDraw(RI)
  }
  warmDraw(II) {
    let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    II ? RI.push(II) : this.complete = !1
  }
  set(II, RI, sI, WI, QI, TI, eI) {
    for (const gI of II) gI === QI ? this.list.push(TI, eI) : this.list.push(gI === II[0] ? RI : gI === sI ? WI : gI);
    this.twins.set(RI, II[0]), this.needs.push(RI, II[0]), WI && (this.twins.set(WI, sI), this.needs.push(WI, sI)), this.needs.push(TI, eI)
  }
  setNight(II, RI, sI, WI) {
    this.list.push(II[0], WI, RI);
    for (const QI of II) QI !== II[0] && QI !== RI && QI !== sI && this.list.push(QI);
    this.needs.push(II[0], RI, WI)
  }
  draw(II, RI) {
    if (0 === this.twins.size) return RI(this.list);
    const {
      cut: sI,
      width: WI,
      height: QI
    } = this.cone, TI = this.one;
    let eI = 0;
    for (const gI of this.list) {
      const MI = this.twins.get(gI);
      if (TI[0] = gI, MI) {
        for (let WI = 0; WI < sI.length; WI += 4) sI[WI + 2] > 0 && sI[WI + 3] > 0 && (II.setScissorRect(sI[WI], sI[WI + 1], sI[WI + 2], sI[WI + 3]), TI[0] = WI < 16 ? MI : gI, eI += RI(TI));
        II.setScissorRect(0, 0, WI, QI)
      } else eI += RI(TI)
    }
    return eI
  }
  fits(II) {
    const {
      targetWidth: RI,
      targetHeight: sI
    } = II;
    return RI === this.cone.width && sI === this.cone.height && lg(this.cone, Og(this.projection, RI, sI))
  }
  aheadOn(II) {
    return this.ahead && II.targetWidth === this.width && II.targetHeight === this.height
  }
}
class Xg {
  constructor(II, RI) {
    this.device = II, this.resources = RI, this.version = 0, this.data = new Float32Array(gs.floats), this.ubo = new Se(gs.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(II, RI, sI, WI) {
    var QI;
    if (! function(II) {
        return !!II && Rs.b.some((RI => {
          var sI;
          return !(null === (sI = (0, FR.h)(II.defineFor(RI))) || void 0 === sI || !sI.sky)
        }))
      }(WI)) return;
    const TI = this.ubo;
    let eI = Os;
    RI && (De(TI, RI, II), Be(TI, II), TI.updateFloat4("fogInfos", II.fogMode, II.fogStart, II.fogEnd, II.fogDensity), TI.updateFloatsFrom("boxCentre", te(RI, II), 12, 3), TI.updateFloat("boxHalf", II.far / 2), eI = ls);
    let gI = null;
    !RI && sI && (gI = this.resources.boundTexture(sI), gI && (TI.updateMatrixFloats("cubeMatrix", sI.matrix), TI.updateFloat("cubeLevel", sI.level), TI.updateFloat("cubeOppositeZ", sI.invertZ ? 1 : 0), TI.updateFloat("cubeLuminance", "cube" === sI.source.kind && sI.source.luminance ? 1 : 0), eI = As)), TI.updateFloatsFrom("clear", II.clearColour, 0, 3), TI.updateFloat("kind", eI), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (QI = gI) && void 0 !== QI ? QI : this.standInCube())
  }
  entries() {
    var II;
    const RI = CR.y,
      sI = null !== (II = this.cube) && void 0 !== II ? II : this.standInCube();
    return [{
      binding: RI.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: RI.cube,
      resource: sI.view
    }, {
      binding: RI.sampler,
      resource: sI.sampler
    }, ...Ne(this.device)]
  }
  bindCube(II) {
    var RI;
    (null === (RI = this.cube) || void 0 === RI ? void 0 : RI.view) === II.view && this.cube.sampler === II.sampler || (this.cube = II, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * gs.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const II = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: II.createView({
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
var wg = sI(41979);
const Eg = new WeakMap,
  kg = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  bg = new WeakMap;

function xg(II) {
  let RI = bg.get(II);
  if (!RI) {
    const sI = CR.u,
      WI = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      QI = II.createTexture({
        label: "shader-pack-noise",
        size: [sI, sI],
        format: "rgba8unorm",
        usage: WI
      });
    II.queue.writeTexture({
      texture: QI
    }, (0, CR.L)(), {
      bytesPerRow: 4 * sI
    }, [sI, sI]);
    const TI = II.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    RI = {
      view: QI.createView(),
      sampler: TI
    }, bg.set(II, RI)
  }
  return RI
}
const Sg = {
  tile: new WeakMap,
  reach: new WeakMap
};

function Hg(II, RI) {
  let sI = Sg[RI].get(II);
  if (!sI) {
    const WI = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [QI, TI] = "tile" === RI ? ["sky-cells", "r32float"] : ["sky-cell-reach", wg.h.reach.format];
    sI = II.createTexture({
      label: QI,
      size: [wg.h.size, wg.h.size],
      format: TI,
      usage: WI
    }).createView(), Sg[RI].set(II, sI)
  }
  return sI
}

function pg(II) {
  return Hg(II, "tile")
}

function vg(II) {
  return Hg(II, "reach")
}

function Kg(II) {
  return `${II.depth?"-depth":""}${II.sunShadow?"-shadow":""}${II.shadowMask?"-mask":""}${II.sky?"-sky":""}${II.noise?"-noise":""}${II.cells?"-cells":""}${"reach"===II.cells?"-reach":""}`
}

function rg(II) {
  let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${II.depth||RI&&II.shadowMask?"terrain-":""}shader-pack-inputs${Kg(II)}`
}

function dg(II, RI) {
  let sI = Eg.get(II);
  sI || (sI = new Map, Eg.set(II, sI));
  const WI = Kg(RI);
  let QI = sI.get(WI);
  if (!QI) {
    const TI = [{
      binding: CR.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: CR.i
      }
    }, {
      binding: CR.E,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (RI.depth && TI.push({
        binding: CR.v,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), RI.sunShadow && TI.push(... function() {
        const II = GPUShaderStage.FRAGMENT,
          RI = CR.z;
        return [{
          binding: RI.uniform,
          visibility: II,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: RI.Pc,
          visibility: II,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: RI.special,
          visibility: II,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: RI.volume,
          visibility: II,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: RI.sampler,
          visibility: II,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: RI.entities,
          visibility: II,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: RI.entityGrids,
          visibility: II,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), RI.shadowMask && TI.push({
        binding: CR.A,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), RI.sky && TI.push(... function() {
        const II = GPUShaderStage.FRAGMENT,
          RI = CR.y;
        return [{
          binding: RI.uniform,
          visibility: II,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * gs.floats
          }
        }, {
          binding: RI.cube,
          visibility: II,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: RI.sampler,
          visibility: II,
          sampler: {
            type: "filtering"
          }
        }, ...ue()]
      }()), RI.noise && TI.push(... function() {
        const II = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: CR.r.texture,
          visibility: II,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: CR.r.sampler,
          visibility: II,
          sampler: {
            type: "filtering"
          }
        }]
      }()), RI.cells) {
      const II = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      TI.push({
        binding: wg.h.texture,
        visibility: II,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === RI.cells && TI.push({
        binding: wg.h.reach.texture,
        visibility: II,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    QI = II.createBindGroupLayout({
      label: rg(RI),
      entries: TI
    }), sI.set(WI, QI)
  }
  return QI
}

function jg(II) {
  return dg(II, kg)
}

function ng(II, RI) {
  if (!RI) return !1;
  const sI = (0, FR.h)(II);
  return !!sI && BW(sI, RI)
}

function Zg(II) {
  var RI;
  return !(null === (RI = (0, FR.h)(II)) || void 0 === RI || !RI.sky)
}

function Lg(II) {
  var RI;
  return !(null === (RI = (0, FR.h)(II)) || void 0 === RI || !RI.noise)
}

function Cg(II) {
  const RI = (0, FR.h)(II);
  return null !== RI && void 0 !== RI && RI.skyCellReach ? "reach" : !(null === RI || void 0 === RI || !RI.skyCells) && "tile"
}

function Fg(II, RI) {
  let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!wQ(RI)) return [];
  return [dg(II, {
    depth: lQ(RI.packVariant),
    sunShadow: ng(RI.packVariant, sI),
    shadowMask: WI,
    sky: Zg(RI.packVariant),
    noise: Lg(RI.packVariant),
    cells: Cg(RI.packVariant)
  })]
}
class ig {
  constructor(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = II, this.sunShadow = sI, this.sky = WI, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(CR.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = II.createBuffer({
      label: "shader-pack-inputs",
      size: CR.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const QI = (0, CR.F)(RI);
    this.textures = II.createBuffer({
      label: "shader-pack-textures",
      size: QI.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), II.queue.writeBuffer(this.textures, 0, QI), this.bindGroup = II.createBindGroup({
      label: "shader-pack-inputs",
      layout: jg(II),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: CR.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: CR.E,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(II, RI, sI) {
    (0, CR.O)(this.data, {
      seconds: II.seconds(),
      lit: sI,
      renderOffset: II.renderOffset(),
      sunDirection: II.sunDirection(),
      eyePosition: RI,
      shadowDirection: II.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(II, RI) {
    var sI;
    let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const gI = RI ? this.sunShadow : null;
    if ((RI || WI) && !gI) throw new Error("A shader pack program binds sun shadows on a page without them");
    const MI = QI ? this.sky : null;
    if (QI && !MI) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!II && !gI && !MI && !TI && !eI) return this.bindGroup;
    II && this.depthView !== II && (this.depthView = II, this.forgetGroups((II => II.depth))), WI && this.maskView !== WI && (this.maskView = WI, this.forgetGroups((II => !!II.shadowMask))), MI && this.skyVersion !== MI.version && (this.skyVersion = MI.version, this.forgetGroups((II => !!II.sky)));
    const OI = (II ? 1 : 0) | (gI ? 2 : 0) | (WI ? 4 : 0) | (MI ? 8 : 0) | (TI ? 16 : 0) | (eI ? 32 : 0) | ("reach" === eI ? 64 : 0);
    let lI = null === (sI = this.partsBindGroups[OI]) || void 0 === sI ? void 0 : sI.group;
    if (!lI) {
      const RI = {
          depth: !!II,
          sunShadow: !!gI,
          shadowMask: !!WI,
          sky: QI,
          noise: TI,
          cells: eI
        },
        sI = this.entries();
      if (II && sI.push({
          binding: CR.v,
          resource: II
        }), gI && sI.push(...gI.entries()), WI && sI.push({
          binding: CR.A,
          resource: WI
        }), MI && sI.push(...MI.entries()), TI) {
        const {
          view: II,
          sampler: RI
        } = xg(this.device);
        sI.push({
          binding: CR.r.texture,
          resource: II
        }, {
          binding: CR.r.sampler,
          resource: RI
        })
      }
      eI && sI.push({
        binding: wg.h.texture,
        resource: pg(this.device)
      }), "reach" === eI && sI.push({
        binding: wg.h.reach.texture,
        resource: vg(this.device)
      }), lI = this.device.createBindGroup({
        label: rg(RI, !0),
        layout: dg(this.device, RI),
        entries: sI
      }), this.partsBindGroups[OI] = {
        parts: RI,
        group: lI
      }
    }
    return lI
  }
  forgetGroups(II) {
    for (const [RI, sI] of this.partsBindGroups.entries()) sI && II(sI.parts) && (this.partsBindGroups[RI] = void 0)
  }
  bind(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    II.setBindGroup(CR.g, this.bindGroupFor(RI, sI, WI, QI, TI, eI))
  }
}
const mg = {
  name: "earthSky",
  uniqueId: -1
};
class Vg {
  constructor(II, RI, sI) {
    this.meshes = II, this.device = RI, this.resources = sI, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new qg, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const II = this.skyPackVariant,
      RI = yT(II),
      sI = this.meshes.programOnce(RI, RI, {
        ...kg,
        noise: Lg(II),
        cells: Cg(II)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => hT(II)));
    return sI && !sI.failed ? sI : this.plainEarthSky(!1)
  }
  plainEarthSky(II) {
    return II ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", hT(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", hT(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const II = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(yT(this.skyPackVariant));
    return II && !II.failed ? II.key : "earthSky"
  }
  pushEarthSky(II, RI) {
    this.earthSkyLut ??= new oe(this.device, this.resources);
    const sI = this.meshes.lists.skyDraws[0],
      WI = sI && function(II) {
        var RI;
        const sI = II.material.model,
          WI = null === sI || void 0 === sI ? void 0 : sI.reflectionTexture,
          QI = null === (RI = II.unit) || void 0 === RI ? void 0 : RI.owner;
        if (null === sI || void 0 === sI || !sI.stars || !WI || "cube" !== WI.source.kind || !WI.source.luminance || WI.invertZ || !QI) return !1;
        return function(II) {
          for (let RI = 0; RI < 16; RI++)
            if (II[RI] !== (RI % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(WI.matrix) && QI.infiniteDistance && function(II) {
          const RI = II[0];
          return RI > 0 && II[5] === RI && II[10] === RI && 0 === II[1] && 0 === II[2] && 0 === II[4] && 0 === II[6] && 0 === II[8] && 0 === II[9]
        }(QI.getWorldMatrix().m) && !(sI.fogEnabled && QI.applyFog)
      }(sI) ? sI : null;
    let QI = null;
    if (WI) {
      const II = WI.material.model.reflectionTexture;
      QI = this.starsAt ??= {
        cube: II,
        brightness: 0
      }, QI.cube = II, QI.brightness = function(II, RI) {
        var sI, WI;
        const QI = II.material.model;
        return QI.reflectionTexture.level * RI * QI.alpha * (null !== (sI = null === (WI = II.unit) || void 0 === WI ? void 0 : WI.owner.visibility) && void 0 !== sI ? sI : 1)
      }(WI, RI)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(II, WI, QI);
    const TI = !!QI && QI.brightness > 0,
      eI = this.earthSkyDraw(this.plainEarthSky(TI), II, QI);
    if (!eI) return;
    this.placeEarthSky(eI, II);
    const gI = this.meshes.compiling > 0 || !eI.inputs.pipeline;
    !TI && gI ? this.standIn(eI, this.plainEarthSky(!0), II, QI) : gI && this.earthSkyStarless && this.standIn(eI, this.earthSkyStarless, II, null), WI && this.meshes.lists.skyDraws.shift(), eI.warms = WI, this.meshes.lists.skyDraws.unshift(eI)
  }
  pushPackSky(II, RI, sI) {
    const WI = this.packSkyProgram(),
      QI = WI.program.material.slots.has(vT),
      TI = RI && sI.brightness > 0 && QI ? this.starsProgram(!1) : null,
      eI = TI && this.earthSkyDraw(TI, II, sI),
      gI = this.earthSkyDraw(WI, II, null);
    if (!gI) return;
    this.placeEarthSky(gI, II);
    const MI = eI && this.earthSkyDraw(WI, II, null, !0);
    MI && (MI.slotOffset = eI.slotOffset = gI.slotOffset, MI.whileCompiling = gI, MI.needs = eI, eI.whileCompiling = RI, eI.needs = MI, this.meshes.lists.skyDraws[0] = eI), this.meshes.lists.skyDraws.unshift(MI || gI), QI && this.pushSkyBodyCover(II, WI, MI ? eI : null, sI)
  }
  pushSkyBodyCover(II, RI, sI, WI) {
    const QI = this.skyBodyCover,
      TI = this.meshes.lists.skyDraws,
      eI = QI.qz(TI, this.meshes.meshSlots.data, this.meshes.view),
      gI = QI.sighted;
    if (!gI && !WI) return;
    if (this.coverProgram(RI), !eI) {
      if (gI && (QI.ahead = !0, QI.warming("ahead", RI, gI))) {
        if (QI.warmDraw(this.bodyCoverDraw(gI, gI.program, 2)), this.ringedProgram(gI)) {
          const TI = this.coverDraws(II, RI, sI, WI, gI);
          QI.warm(sI ? TI : [TI[0], TI[2], TI[3]]), this.warmCoverGate(II, RI, sI)
        }
        sI || this.warmDusk(II, RI)
      }
      return
    }
    const MI = null !== sI && QI.opaque,
      OI = QI.warming(MI ? "once" : sI ? "pass" : "day", RI, eI);
    if (MI) {
      const gI = this.bodyCoverDraw(eI, eI.program, 2);
      return void(gI && (gI.count = 6, QI.setNight(TI, sI, eI, gI), OI && this.ringedProgram(eI) && (QI.warm(this.coverDraws(II, RI, sI, WI, eI)), this.warmCoverGate(II, RI, sI))))
    }
    const lI = this.coverDraws(II, RI, sI, WI, eI),
      AI = lI[0],
      cI = lI[1],
      zI = lI[2],
      JI = lI[3];
    AI && zI && JI && (cI || !sI) && (AI.slotOffset = TI[0].slotOffset, cI && (cI.slotOffset = AI.slotOffset), QI.set(TI, AI, sI, cI, eI, zI, JI), OI && (QI.warmDraw(this.bodyCoverDraw(eI, eI.program, 2)), this.warmCoverGate(II, RI, sI))), OI && !sI && (QI.ahead ||= !this.ringedProgram(eI), this.warmDusk(II, RI))
  }
  warmCoverGate(II, RI, sI) {
    const WI = this.coverProgram(RI);
    this.skyBodyCover.warmDraw(WI && this.earthSkyDraw(WI, II, null, null === sI, this.skyBodyCover.cone.screen))
  }
  warmDusk(II, RI) {
    const sI = this.skyBodyCover;
    sI.warmDraw(this.earthSkyDraw(this.starsProgram(!1), II, null), sI.dusk), sI.warmDraw(this.earthSkyDraw(this.starsProgram(!0), II, null, !1, sI.cone.screen), sI.dusk), sI.warmDraw(this.earthSkyDraw(RI, II, null, !0), sI.dusk)
  }
  coverDraws(II, RI, sI, WI, QI) {
    const TI = this.coverProgram(RI),
      eI = this.skyBodyCover.cone.screen,
      gI = this.coverMade;
    gI[0] = TI && this.earthSkyDraw(TI, II, null, null !== sI, eI), gI[1] = sI && this.earthSkyDraw(this.starsProgram(!0), II, WI, !1, eI);
    const MI = this.ringedProgram(QI);
    return gI[2] = MI && this.bodyCoverDraw(QI, MI, 0), gI[3] = MI && gI[2] && this.bodyCoverDraw(QI, MI, 1), gI
  }
  coverProgram(II) {
    var RI;
    if ((null === (RI = this.covered) || void 0 === RI ? void 0 : RI[0]) !== II) {
      const RI = this.meshes.programOnce(`${II.key}-cover`, `${II.key}-cover`, II.packParts, "the sky's cover of the sun and moon", (() => hT(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [II, RI], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(II) {
    return II ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Ie(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Ie(), "earthSky")
  }
  ringedProgram(II) {
    const RI = this.ringedPrograms.get(II.program);
    if (void 0 !== RI) return RI;
    const sI = this.meshes.drawDefines.drawStates.get(II.unit);
    if (!sI) return null;
    const WI = sI.defines,
      QI = {
        ...WI,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      TI = WI.ALPHABLEND && !(WI.ALPHATEST || WI.VERTEXCOLOR || WI.INSTANCES || WI.PREMULTIPLYALPHA) ? this.meshes.programWithModel(sI.model, QI, Ae(le(QI))) : null;
    return this.ringedPrograms.set(II.program, TI), TI
  }
  bodyCoverDraw(II, RI, sI) {
    const WI = this.skyBodyCover.geometry,
      QI = II.material.model,
      TI = this.meshes.modelInstance(QI, RI),
      eI = TI.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(II.unit.owner.rU(), TI, QI, this.meshes.view),
      gI = 1 === sI ? this.skyBodyCover.secondKey(TI) : TI,
      MI = this.meshes.bindMaterial(TI, eI) && this.meshes.vertexInputs(gI, WI, "skyBodyCover", RI, WI),
      OI = this.resources.modelIndex(WI),
      lI = this.resources.gpuBuffer(OI);
    if (!MI || !lI) return null;
    const AI = this.meshes.makeDraw(RI, MI, function(II) {
      let RI = zg.get(II);
      if (!RI) {
        const sI = cg("dst-alpha", "one-minus-dst-alpha");
        RI = [{
          ...II,
          key: `${II.key}|cover-body1`,
          blend: cg("zero", "one"),
          blendAlpha: cg("zero", "src-alpha")
        }, {
          ...II,
          key: `${II.key}|cover-body2`,
          blend: sI,
          blendAlpha: cg("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...II,
          key: `${II.key}|cover-night`,
          blend: sI,
          blendAlpha: cg("zero", "zero"),
          canvasAlphaOne: !0
        }], zg.set(II, RI)
      }
      return RI
    }(II.state)[sI], TI, 1);
    return AI.indexBuffer = lI, AI.indexFormat = this.resources.indexFormat(OI), AI.count = 30, AI.slotOffset = II.slotOffset, AI
  }
  placeEarthSky(II, RI) {
    this.earthSkyLut.update(II.material.data, II.material.buffer);
    const sI = te(RI, this.meshes.view);
    II.slotOffset = this.meshes.writeMeshSlot(sI, 1), II.whileCompiling = null, II.warms = null
  }
  standIn(II, RI, sI, WI) {
    const QI = RI === II.program ? null : this.earthSkyDraw(RI, sI, WI);
    QI && (QI.slotOffset = II.slotOffset, QI.whileCompiling = QI.needs = QI.warms = null, II.whileCompiling = QI)
  }
  earthSkyDraw(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const TI = WI ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let eI = TI.get(II);
    eI || (eI = this.meshes.newMaterialInstance(mg, null, II), eI.ubo.setTexture(UT.name, this.earthSkyLut.handle), TI.set(II, eI)), De(eI.ubo, RI, this.meshes.view), QI && eI.ubo.updateFloatsFrom(dT, QI, 0, 8), "earthSky" === II.kind ? (eI.ubo.updateFloat("stars", sI ? sI.brightness : 0), eI.ubo.setTexture(ST.name, sI ? sI.cube : this.noStarsCube())) : (Be(eI.ubo, this.meshes.view), eI.ubo.updateFloat(vT, WI ? 1 : 0));
    const gI = this.meshes.vertexInputs(eI, mg, "earthSky", II, null);
    if (II.failed || !gI || !this.meshes.bindMaterial(eI, !1)) return null;
    let MI = gI.state;
    if (!MI)
      if (MI = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), II === this.earthSkyStarsOnly || II === this.earthSkyStarsCover) {
        const {
          color: RI,
          alpha: sI
        } = II === this.earthSkyStarsOnly ? Re : Jg;
        MI = {
          ...MI,
          key: `${MI.key}|stars`,
          blend: RI,
          blendAlpha: sI
        }
      } else WI && (MI = {
        ...MI,
        key: `${MI.key}|open`,
        gateOpen: !0
      });
    const OI = this.meshes.makeDraw(II, gI, MI, eI, 1);
    return OI.count = ET.length, OI
  }
  noStarsCube() {
    if (!this.noStars) {
      const II = "earth-sky-no-stars",
        RI = this.device.createTexture({
          label: II,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: RI.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: II
        })
      })
    }
    return this.noStars
  }
}
const Dg = "sky-cells",
  Bg = new WeakMap;

function tg(II, RI) {
  return II.createBindGroupLayout({
    label: Dg,
    entries: RI
  })
}
class fg {
  constructor(II) {
    this.device = II, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const RI = GPUShaderStage.COMPUTE,
      {
        out: sI
      } = wg.h.bindings,
      WI = tg(II, [{
        binding: sI,
        visibility: RI,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      QI = tg(II, [{
        binding: CR.c,
        visibility: RI,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: CR.r.texture,
        visibility: RI,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: CR.r.sampler,
        visibility: RI,
        sampler: {
          type: "filtering"
        }
      }]),
      TI = tg(II, []);
    this.layout = II.createPipelineLayout({
      label: Dg,
      bindGroupLayouts: [WI, TI, TI, QI]
    });
    const eI = II.createBuffer({
        label: Dg,
        size: CR.i,
        usage: GPUBufferUsage.UNIFORM
      }),
      gI = xg(II);
    this.groups = {
      own: II.createBindGroup({
        label: Dg,
        layout: WI,
        entries: [{
          binding: sI,
          resource: pg(II)
        }]
      }),
      empty: II.createBindGroup({
        label: Dg,
        layout: TI,
        entries: []
      }),
      pack: II.createBindGroup({
        label: Dg,
        layout: QI,
        entries: [{
          binding: CR.c,
          resource: {
            buffer: eI
          }
        }, {
          binding: CR.r.texture,
          resource: gI.view
        }, {
          binding: CR.r.sampler,
          resource: gI.sampler
        }]
      })
    }
  }
  update(II) {
    var RI, sI;
    const WI = null !== (RI = null === II || void 0 === II ? void 0 : II.skyCellsCodeId()) && void 0 !== RI ? RI : 0;
    this.readsReach = 0 !== WI && !0 === (null === II || void 0 === II ? void 0 : II.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), WI !== this.codeId && (this.codeId = WI, this.pipeline = null, this.failed = !1, 0 === WI || this.baked || this.build(WI));
    const QI = this.baked ? null : this.pipeline;
    (QI || (this.baked || this.failed) && this.reachDue && null !== (sI = this.reach) && void 0 !== sI && sI.pipeline) && this.submit(QI), Bg.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var II;
    return this.readsReach && this.reached !== this.tile && !(null !== (II = this.reach) && void 0 !== II && II.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(II) {
    var RI;
    const {
      own: sI,
      empty: WI,
      pack: QI
    } = this.groups, TI = this.device.createCommandEncoder({
      label: Dg
    }), eI = TI.beginComputePass({
      label: Dg
    });
    II && (eI.setPipeline(II), eI.setBindGroup(0, sI), eI.setBindGroup(1, WI), eI.setBindGroup(2, WI), eI.setBindGroup(CR.g, QI), eI.dispatchWorkgroups(wg.h.workgroups, wg.h.workgroups), this.tile = this.codeId);
    const gI = this.reachDue ? null === (RI = this.reach) || void 0 === RI ? void 0 : RI.pipeline : null;
    gI && (eI.setPipeline(gI), eI.setBindGroup(0, this.reach.group), eI.dispatchWorkgroups(wg.h.reach.workgroups, wg.h.reach.workgroups), this.reached = this.tile), eI.end(), this.device.queue.submit([TI.finish()])
  }
  build(II) {
    const RI = (0, FR.h)(II).code,
      sI = this.device.createShaderModule({
        label: Dg,
        code: (0, CR.H)() + RI + wg.b
      }),
      WI = wg.h.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Dg}-${WI}`,
      layout: this.layout,
      compute: {
        module: sI,
        entryPoint: WI
      }
    }).then((RI => {
      this.codeId === II && (this.pipeline = RI)
    }), (RI => {
      this.codeId === II && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", RI), lR(this.device, "mesh", Dg, RI))
    }))
  }
  buildReach() {
    const {
      bindings: II,
      entry: RI
    } = wg.h.reach, sI = GPUShaderStage.COMPUTE, WI = tg(this.device, [{
      binding: II.values,
      visibility: sI,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: II.out,
      visibility: sI,
      storageTexture: {
        access: "write-only",
        format: wg.h.reach.format
      }
    }]), QI = [{
      binding: II.values,
      resource: pg(this.device)
    }, {
      binding: II.out,
      resource: vg(this.device)
    }], TI = {
      group: this.device.createBindGroup({
        label: Dg,
        layout: WI,
        entries: QI
      }),
      pipeline: null,
      failed: !1
    }, eI = this.device.createShaderModule({
      label: `${Dg}-reach`,
      code: wg.f
    }), gI = this.device.createPipelineLayout({
      label: `${Dg}-reach`,
      bindGroupLayouts: [WI]
    });
    return this.device.createComputePipelineAsync({
      label: `${Dg}-${RI}`,
      layout: gI,
      compute: {
        module: eI,
        entryPoint: RI
      }
    }).then((II => {
      TI.pipeline = II
    }), (II => {
      TI.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", II), lR(this.device, "mesh", `${Dg}-reach`, II)
    })), TI
  }
}
const Yg = 64;
class Ug {
  constructor(II, RI, sI, WI) {
    this.device = II, this.layout = RI, this.frameBuffer = sI, this.label = WI, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(II) {
    if (II * Yg <= this.data.length) return !1;
    let RI = 2 * this.data.length;
    for (; II * Yg > RI;) RI *= 2;
    const sI = new Float32Array(RI);
    return sI.set(this.data), this.data = sI, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const QI = this.data,
      TI = II * Yg;
    let eI = QI[TI + 16] !== sI;
    for (let gI = 0; gI < 16 && !eI; gI++) eI = QI[TI + gI] !== RI[WI + gI];
    if (eI) {
      for (let II = 0; II < 16; II++) QI[TI + II] = RI[WI + II];
      QI[TI + 16] = sI
    }
    return eI
  }
  upload(II, RI) {
    this.device.queue.writeBuffer(this.buffer, II * uQ, this.data, II * Yg, (RI - II) * Yg)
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

function Gg(II) {
  return II.gpu[rI.g.lite] ??= II.materials.map(((RI, sI) => ({
    parts: II,
    range: sI,
    owner: II.owner
  })))
}

function ug(II) {
  var RI, sI, WI;
  return null !== (RI = null !== (sI = null === (WI = II.parts.materials[II.range]) || void 0 === WI ? void 0 : WI.mirror) && void 0 !== sI ? sI : II.owner.material) && void 0 !== RI ? RI : null
}
const Ng = ["opaque", "alphaTest", "transparent", "text"];

function ag(II) {
  for (const RI of Ng) II[RI].units.length = 0, II[RI].rows.length = 0
}
class og {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, ZR.d)("Lite: ")
  }
  attach(II, RI) {
    this.model = II, this.mirror = RI
  }
  get worlds() {
    return this.model.nodes.FA
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(II) {
    return this.groups.get(II)
  }
  forEachGroup(II) {
    this.groups.forEach(II)
  }
  forEachSelected(II) {
    for (const [RI, sI] of this.groups)
      for (const WI of Ng)
        for (const QI of sI[WI].units) II(QI.owner, "text" === WI ? "transparent" : WI, RI)
  }
  select(II, RI) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(ag);
    const {
      model: sI,
      mirror: WI
    } = this;
    if (!sI || !WI || !II) return;
    this.rows.length < sI.nodes.capacity && (this.rows = new Int32Array(sI.nodes.capacity));
    const QI = this.rows,
      TI = sI.meshes;
    for (let gI = 0; gI < TI.looseCount; gI++) {
      const II = TI.loose[gI],
        sI = WI.nodes[II];
      sI && !sI.isBlocked && sI.isEnabled() && !sI.KA.hasAZeroComponent && TI.selects(II, RI.frustum) && (this.activate(sI, II), this.selectedCount++)
    }
    const eI = TI.selectTextPlanes(RI.frustum, QI);
    for (let gI = 0; gI < eI; gI++) {
      const RI = QI[gI],
        TI = WI.nodes[RI],
        eI = sI.meshes.parts[RI];
      if (!TI.isVisible || !(TI.visibility > 0) || 0 === (TI.layerMask & II.layerMask) || !eI) continue;
      const MI = this.groupOf(sI.meshes.layer[RI]).text;
      for (const II of Gg(eI)) MI.units.push(II), MI.rows.push(RI);
      this.selectedCount++
    }
  }
  instanceBatch(II) {
    const RI = this.batchOf(II);
    return RI.dispatched || (RI.dispatched = RI.renderSelf = !0, RI.row = this.rowOf(II)), RI
  }
  rowOf(II) {
    return II.row
  }
  activate(II, RI) {
    if (!II.PU) {
      const sI = II;
      if (sI.COI) {
        const II = this.batchOf(sI);
        II.dispatched = !0, II.renderSelf = !0, II.row = RI
      }
      return void this.dispatch(sI, RI, RI)
    }
    const sI = II,
      WI = sI.FOI;
    if (WI._getWorldMatrixDeterminant() >= 0 !== sI._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${WI.name}`, `A mirrored InstancedMesh of ${WI.name} is not drawn yet`);
    const QI = this.batchOf(WI);
    QI.instances.push(sI), QI.rows.push(RI), QI.dispatched || (QI.dispatched = !0, this.dispatch(WI, RI, this.rowOf(WI)))
  }
  batchOf(II) {
    let RI = this.batches.get(II);
    return RI || (RI = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(II, RI)), RI.frame !== this.frame && (RI.frame = this.frame, RI.dispatched = !1, RI.renderSelf = !1, RI.instances.length = 0, RI.rows.length = 0), RI
  }
  dispatch(II, RI, sI) {
    const {
      layer: WI,
      parts: QI
    } = this.model.meshes;
    if (!QI[RI]) return;
    const TI = this.groupOf(WI[RI]),
      eI = II;
    for (const gI of Gg(QI[RI])) {
      const II = ug(gI);
      if (!II) continue;
      const RI = II.needAlphaBlendingForMesh(eI) ? TI.transparent : II.needAlphaTestingForMesh(eI) ? TI.alphaTest : TI.opaque;
      RI.units.push(gI), RI.rows.push(sI)
    }
  }
  groupOf(II) {
    let RI = this.groups.get(II);
    return RI || (RI = {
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
    }, this.groups.set(II, RI)), RI
  }
}

function Pg(II) {
  II.opaque.length = 0, II.transparent.length = 0
}
class yg {
  constructor() {
    this.GO = new Map, this.enabled = [], this.groups = new Map, this.gA = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(II) {
    if (this.GO.has(II)) return;
    const RI = {
      mesh: II,
      observer: II.onEffectiveEnabledStateChangedObservable.add((II => {
        this.lH(RI, II)
      })),
      index: -1,
      steady: null
    };
    this.GO.set(II, RI), this.lH(RI, II.isEnabled())
  }
  remove(II) {
    const RI = this.GO.get(II);
    RI && (RI.observer.remove(!0), this.lH(RI, !1), this.GO.delete(II))
  }
  dropSteady() {
    for (const II of this.GO.values()) II.steady = null
  }
  base(II) {
    return this.GO.get(II)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      GO: this.GO.size
    }
  }
  forEachSelected(II) {
    for (const [RI, sI] of this.groups) {
      for (const WI of sI.opaque) II(WI.owner, "opaque", RI);
      for (const WI of sI.transparent) II(WI.owner, "transparent", RI)
    }
    for (const RI of this.gA) II(RI.mesh, "opaque", 0)
  }
  group(II) {
    return this.groups.get(II)
  }
  forEachGroup(II) {
    this.groups.forEach(II)
  }
  select(II, RI) {
    if (this.drawn = 0, this.selected = 0, this.gA.length = 0, this.groups.forEach(Pg), !II) return;
    const sI = this.enabled;
    for (let WI = 0; WI < sI.length; WI++) {
      const QI = sI[WI];
      if (QI.steady && RI(QI, II)) {
        this.selected++, this.gA.push(QI);
        continue
      }
      const TI = QI.mesh;
      if (TI.isBlocked || TI.KA.hasAZeroComponent) continue;
      if (!TI.isVisible || TI.visibility <= 0 || 0 === (TI.layerMask & II.layerMask)) continue;
      if (TI.COI) {
        this.warned.has(TI.name) || (this.warned.add(TI.name), console.warn(`Lite: thin instance base ${TI.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: eI
      } = TI;
      if (!eI) continue;
      TI.computeWorldMatrix(), this.selected++;
      const gI = this.listsFor(TI.renderingGroupId);
      for (const II of Gg(eI)) {
        const RI = ug(II);
        RI && (RI.needAlphaBlendingForMesh(TI) ? gI.transparent.push(II) : gI.opaque.push(II))
      }
    }
  }
  lH(II, RI) {
    if (RI === II.index >= 0) return;
    II.steady = null;
    const sI = this.enabled;
    if (RI) II.index = sI.length, sI.push(II);
    else {
      const RI = sI.pop();
      RI !== II && (sI[II.index] = RI, RI.index = II.index), II.index = -1
    }
  }
  listsFor(II) {
    let RI = this.groups.get(II);
    return RI || (RI = {
      opaque: [],
      transparent: []
    }, this.groups.set(II, RI)), RI
  }
}
var hg = sI(42999);
class IM {
  constructor() {
    this.bundle = null, this.stale = !0, this.GO = new Set
  }
}
class RM {
  constructor(II, RI, sI) {
    this.device = II, this.slots = RI, this.host = sI, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new IM, this.zB = new IM, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new se, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = II => {
      II.seen !== this.frame && (II.draw && (II.draw = null, this.args[5 * II.slot + 1] = 0, this.argsDirty = !0, this.zB.stale ||= II.zB), this.frame - II.seen > 120 && (this.records.delete(II.unit), this.freeSlots.push(II.slot), II.recorded && (this.bundleOf(II).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(II) {
      var RI, sI;
      let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (RI = null === (sI = globalThis.navigator) || void 0 === sI ? void 0 : sI.userAgent) && void 0 !== RI ? RI : "";
      const QI = II.adapterInfo;
      return "intel" === (null === QI || void 0 === QI ? void 0 : QI.vendor) && "gen-12lp" === QI.architecture && WI.includes("Windows")
    }(II), (0, hg.F)(this.direct)
  }
  iK() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, hg.F)(this.directThisFrame)
  }
  add(II, RI, sI, WI) {
    let QI = this.records.get(II);
    return QI || (QI = this.createRecord(II), this.records.set(II, QI)), QI.recorded && WM(QI, RI) || (this.bundleOf(QI).stale = !0), this.place(QI, RI, sI, WI), QI
  }
  bundleOf(II) {
    return II.zB ? this.zB : this.main
  }
  addAgain(II, RI, sI, WI) {
    II.recorded || (this.bundleOf(II).stale = !0), this.place(II, RI, sI, WI)
  }
  place(II, RI, sI, WI) {
    II.seen = this.frame, II.zB && null === II.draw && (this.zB.stale = !0), II.draw = RI, this.drawn++, sI && this.slots.write(II.slot, sI, WI) && (this.slotsFrom = Math.min(this.slotsFrom, II.slot), this.slotsTo = Math.max(this.slotsTo, II.slot));
    const QI = this.args,
      TI = 5 * II.slot;
    QI[TI] === RI.count && QI[TI + 1] === RI.instances && QI[TI + 2] === RI.first || (QI[TI] = RI.count, QI[TI + 1] = RI.instances, QI[TI + 2] = RI.first, this.argsDirty = !0, this.zB.stale ||= II.zB)
  }
  vA() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(II) {
    for (const RI of this.records.values()) RI.draw && RI.seen === this.frame && !RI.zB && II(RI.draw, this.slots.data, RI.slot * uQ / 4)
  }
  resourceDestroyed(II) {
    this.main.stale ||= this.main.GO.has(II), this.zB.stale ||= this.zB.GO.has(II)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.zB.stale = !0
  }
  execute(II, RI, sI) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(II, RI, sI, "direct"), this.drawn;
    const WI = this.host.sceneGroup(RI);
    if (!WI) return this.main.bundle = null, this.zB.bundle = null, this.recordedSceneGroup = null, this.encode(II, RI, sI, "direct"), this.drawn;
    this.recordedTarget === sI && this.recordedSceneGroup === WI || (this.recordedTarget = sI, this.recordedSceneGroup = WI, this.main.stale = !0, this.zB.stale = !0);
    const QI = this.main,
      TI = this.zB;
    let eI = !1;
    !QI.stale && QI.bundle || (QI.bundle = this.record(RI, sI, WI, "indirect"), eI = !0);
    const gI = (0, hg.o)();
    return (TI.stale || this.rangedEpoch !== gI) && (this.rangedEpoch = gI, TI.bundle = this.drawsRanged() ? this.record(RI, sI, WI, "zB") : this.noRangedBundle(), eI = !0), eI && (this.bundles = TI.bundle ? [QI.bundle, TI.bundle] : [QI.bundle]), II.executeBundles(this.bundles), II.setBindGroup(0, WI), this.drawn
  }
  record(II, RI, sI, WI) {
    const QI = this.device.createRenderBundleEncoder({
      label: "zB" === WI ? "thin-bases-ranged" : "thin-bases",
      colorFormats: II._colorFormat ? [II._colorFormat] : [],
      depthStencilFormat: II._depthStencilFormat,
      sampleCount: II._sampleCount
    });
    return QI.setBindGroup(0, sI), this.encode(QI, II, RI, WI), QI.finish()
  }
  noRangedBundle() {
    for (const II of this.records.values()) II.zB && (II.recorded = !1);
    return this.zB.GO.clear(), this.zB.stale = !1, null
  }
  drawsRanged() {
    for (const II of this.records.values())
      if (II.zB && II.draw) return !0;
    return !1
  }
  encode(II, RI, sI, WI) {
    const QI = [];
    for (const MI of this.records.values()) "direct" !== WI && MI.zB !== ("zB" === WI) || (MI.recorded = !1, MI.draw && QI.push(MI));
    QI.sort(QM);
    const TI = "direct" === WI ? null : "zB" === WI ? this.zB : this.main;
    null === TI || void 0 === TI || TI.GO.clear(), this.binder.reset();
    let eI = !1;
    for (const MI of QI) {
      var gI;
      const QI = MI.draw,
        OI = this.host.pipelineFor(QI, RI, sI);
      if (!OI) {
        this.host.pipelineCompiling(QI, sI) ? eI = !0 : TI && this.keep(MI, QI, TI.GO);
        continue
      }
      let lI;
      if (MI.zB && "indirect" !== WI) {
        const II = MI.unit.owner;
        lI = "direct" === WI && (0, hg.x)(II) || (0, hg.r)(II) || void 0
      }
      if (TI && this.keep(MI, QI, TI.GO), 0 === (null === (gI = lI) || void 0 === gI ? void 0 : gI.count)) continue;
      this.binder.bind(II, QI, OI, this.slots.bindGroup, MI.slot * uQ);
      const AI = 5 * MI.slot;
      if ("indirect" === WI) {
        QI.indexBuffer ? II.drawIndexedIndirect(this.argsBuffer, 4 * AI) : II.drawIndirect(this.argsBuffer, 4 * AI);
        continue
      }
      const cI = this.args;
      lI ? sM(II, null !== QI.indexBuffer, cI, AI, lI) : QI.indexBuffer ? II.drawIndexed(cI[AI], cI[AI + 1], cI[AI + 2], 0, 0) : II.draw(cI[AI], cI[AI + 1], cI[AI + 2], 0)
    }
    TI && (TI.stale = eI)
  }
  keep(II, RI, sI) {
    II.recorded = !0, II.pipelineKey = RI.pipelineKey, II.materialGroup = RI.material.bindGroup, II.vertexBuffers.length = 0, II.vertexBuffers.push(...RI.vertexBuffers), II.vertexOffsets = RI.vertexOffsets, II.indexBuffer = RI.indexBuffer, II.indexFormat = RI.indexFormat;
    for (const WI of RI.vertexBuffers) sI.add(WI);
    RI.indexBuffer && sI.add(RI.indexBuffer), sI.add(RI.material.buffer);
    for (const WI of RI.material.bound) WI && sI.add(WI)
  }
  createRecord(II) {
    let RI = this.freeSlots.pop();
    return void 0 === RI && (RI = this.slotCount++, this.grow()), {
      unit: II,
      slot: RI,
      zB: void 0 !== (0, hg.r)(II.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.zB.stale = !0), 5 * this.slotCount > this.args.length) {
      const II = new Uint32Array(2 * this.args.length);
      II.set(this.args), this.args = II, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function sM(II, RI, sI, WI, QI) {
  const TI = sI[WI + 1],
    eI = QI.data;
  for (let gI = 0; gI < QI.count; gI++) {
    const QI = Math.min(eI[2 * gI], TI),
      MI = Math.min(eI[2 * gI + 1], TI - QI);
    0 !== MI && (RI ? II.drawIndexed(sI[WI], MI, sI[WI + 2], 0, QI) : II.draw(sI[WI], MI, sI[WI + 2], QI))
  }
}

function WM(II, RI) {
  if (II.pipelineKey !== RI.pipelineKey || II.materialGroup !== RI.material.bindGroup || II.indexBuffer !== RI.indexBuffer || II.indexFormat !== RI.indexFormat || II.vertexOffsets !== RI.vertexOffsets || II.vertexBuffers.length !== RI.vertexBuffers.length) return !1;
  for (let sI = 0; sI < II.vertexBuffers.length; sI++)
    if (II.vertexBuffers[sI] !== RI.vertexBuffers[sI]) return !1;
  return !0
}

function QM(II, RI) {
  return Qe(II.draw, RI.draw)
}

function TM(II, RI, sI) {
  if (II.gpuVersion === RI.gpuBuffersVersion) return !0;
  let WI;
  do {
    if (WI = RI.gpuBuffersVersion, !eM(II, RI, sI)) return !1
  } while (RI.gpuBuffersVersion !== WI);
  return II.gpuVersion = WI, II.fitInstances = 0, !0
}

function eM(II, RI, sI) {
  let WI = null;
  for (let TI = 0; TI < II.slotData.length; TI++) {
    var QI;
    const eI = II.slotData[TI],
      gI = eI ? RI.gpuBuffer(eI) : sI;
    if (!gI) return !1;
    eI && II.layout.instanceEnds[TI] < 0 && RI.cover(eI, Number.POSITIVE_INFINITY), II.buffers[TI] = gI;
    const MI = II.ksI[TI] + (eI ? RI.gpuOffset(eI) : 0);
    MI !== (null !== (QI = WI) && void 0 !== QI ? QI : II.offsets)[TI] && (WI ??= II.offsets.slice(), WI[TI] = MI), II.ends[TI] = eI ? RI.gpuEnd(eI) : gI.size
  }
  return WI && (II.offsets = WI), !0
}

function gM(II, RI, sI, WI) {
  if (RI <= II.fitInstances) return null;
  const {
    layout: QI,
    ends: TI,
    offsets: eI,
    slotData: gI,
    ksI: MI
  } = II;
  let OI = !1;
  for (let lI = 0; lI < QI.buffers.length; lI++) {
    const II = QI.instanceEnds[lI];
    if (II < 0) continue;
    const WI = (RI - 1) * QI.buffers[lI].arrayStride + II;
    if (TI[lI] - eI[lI] < WI) return {
      index: lI,
      needed: WI
    };
    const AI = gI[lI];
    AI && sI.cover(AI, MI[lI] + WI) && (OI = !0)
  }
  return OI && TM(II, sI, WI), II.fitInstances = RI, null
}
var MM = sI(40989),
  OM = sI(41020);
const lM = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  AM = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  cM = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  zM = "atlasIdxIn",
  JM = `((vertexInputs.aPackedLightLevels >> 16u) | ${nR.e.placed}u)`,
  qM = "u32(vertexInputs.aShaderPackItem.x)",
  XM = `${nR.e.lifeform}u`;

function wM(II) {
  return "item" === II.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const EM = "bloxdSpEnchant",
  kM = "floor(finalWorld[3].xyz)";

function bM(II, RI, sI) {
  return "placed" === RI.kind && II.reads[sI].includes("bloxdFragmentBlockPosition")
}

function xM(II, RI) {
  let [sI, WI] = II;
  return sI === RI.point && WI === RI.code
}

function SM(II, RI) {
  var sI;
  return null === (sI = II.find((II => II[RI]))) || void 0 === sI ? void 0 : sI[RI]
}

function HM(II, RI) {
  const sI = SM(II, "texture"),
    WI = SM(II, "enchantTier"),
    QI = SM(II, "glow"),
    TI = SM(II, "overlay"),
    eI = TI ? RI.filter((II => xM(II, TI))).length : 0;
  return TI && 1 === eI ? {
    texture: sI,
    overlay: TI,
    enchantTier: WI,
    glow: QI
  } : {
    texture: sI,
    enchantTier: WI,
    glow: QI
  }
}

function pM(II) {
  if ("item" === II.kind) {
    return {
      vertexFlags: `(${qM} & 0xffffu)`,
      varying: "vPackItem",
      value: qM,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return II.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: JM,
    varying: "vPackFlags",
    value: JM,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function vM(II) {
  return "lifeform" === II.kind ? XM : "0u"
}

function KM(II) {
  return !!II.BLOXD_PLUGIN_ENCHANTMENT
}

function rM(II, RI) {
  const {
    enchantTier: sI
  } = RI;
  return sI && KM(RI.defines) && "lifeform" === RI.kind && CM(II, "enchantTier") ? sI : null
}

function dM(II, RI) {
  return KM(RI.defines) && CM(II, "enchantSpeed")
}

function jM(II) {
  const {
    overlay: RI,
    defines: sI
  } = II;
  if (!RI || !sI.DIFFUSE) return null;
  const WI = sI.VERTEXCOLOR || sI.INSTANCESCOLOR && sI.INSTANCES;
  return `vec4f(${RI.colour}.rgb * uniforms.vDiffuseInfos.y${WI?" * fragmentInputs.vColor.rgb":""}, ${RI.colour}.a)`
}
const nM = "fragmentInputs.vPackTexture";

function ZM(II) {
  const {
    atlas: RI,
    defines: sI,
    texture: WI
  } = II;
  if (RI || !sI.DIFFUSE) return null;
  if (WI) return {
    texture: "diffuseSampler",
    ...WI
  };
  const QI = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===sI.DIFFUSEDIRECTUV?"vMainUV1":2===sI.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== II.kind) return QI;
  if (!sI.BLOXD_PLUGIN_ANIMATED) return {
    ...QI,
    id: nM
  };
  const TI = SI.d.WGSL,
    eI = (0, SI.Fb)(TI, "uAnimStatesNum"),
    gI = (0, SI.db)(TI, (0, MM.h)(TI), eI),
    MI = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${eI})`,
    layers: [gI],
    uv: `vec2f(${MI}.x, ${MI}.y * ${eI} - ${gI})`,
    levelUv: MI,
    id: nM
  }
}

function LM(II, RI) {
  return "box" === RI.kind && !!II.hooks.surface && null !== ZM(RI)
}

function CM(II, RI) {
  return II.reads.fragment.includes(RI)
}

function FM(II) {
  return !!II.BLOXD_LIGHTING && !II.BLOXD_UNLIT
}

function iM(II, RI, sI, WI) {
  const QI = II.filter((II => {
    let [sI, WI] = II;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === sI && WI === RI
  }));
  if (1 !== QI.length) throw new Error(`A model program for shader packs has ${0===QI.length?"no":"more than one"} ${WI} code before fog (lite/modelShaderPack.ts)`);
  return II.map((II => II === QI[0] ? [II[0], sI] : II))
}

function mM(II, RI, sI, WI) {
  const {
    hooks: QI
  } = II, {
    kind: TI,
    defines: eI
  } = RI, gI = [...sI];
  var MI;
  RI.atlas && QI.surface && gI.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", aW(zM)]), "item" === TI && gI.push(["CUSTOM_VERTEX_DEFINITIONS", (0, SI.f)(SI.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), LM(II, RI) && gI.push(["CUSTOM_VERTEX_DEFINITIONS", (0, SI.f)(SI.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (MI = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${GW}[min(u32(${MI}) - 1u, arrayLength(&${GW}) - 1u)], ${MI} > 0.5);\n`)]);
  const OI = pM(RI);
  OI && (QI.surface || QI.light) && gI.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${OI.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${OI.varying} = ${OI.value};`]);
  let lI = WI;
  if (bM(II, RI, "fragment") && (gI.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${kM});`]), lI = [...lI, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), CM(II, "localPosition") && gI.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${wM(RI)};`]), KM(eI) && QI.surface) {
    dM(II, RI) && gI.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const sI = rM(II, RI);
    sI && gI.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${sI});`]);
    const WI = (0, SI.pb)(SI.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    lI = [...iM(lI, (0, OM.l)(SI.d.WGSL), WI, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, OM.e)(EM)]]
  }
  const {
    overlay: AI
  } = RI;
  AI && jM(RI) && QI.surface && (lI = lI.filter((II => !xM(II, AI))));
  const cI = QI.light ? function(II) {
    return "placed" === II.kind ? {
      name: "terrain",
      engine: (0, Ks.X)(SI.d.WGSL),
      pack: (0, Ks.pb)(SI.d.WGSL)
    } : II.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Ks.P)(SI.d.WGSL),
      pack: (0, Ks.kb)(SI.d.WGSL)
    } : null
  }(RI) : null;
  if (cI && (lI = iM(lI, cI.engine, cI.pack, `${cI.name} light`), "placed" !== TI && FM(eI))) {
    const II = eI.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, SI.Fb)(SI.d.WGSL, "uEntityLightLevels") : (0, SI.Lb)(SI.d.WGSL, "aLightLevels");
    gI.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Ks.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Ks.mb)(SI.d.WGSL, II)])
  }
  return {
    vertexCode: gI,
    fragmentCode: lI
  }
}

function VM(II, RI, sI, WI) {
  return VW(II, RI, sI, WI, "model")
}
const DM = "\t@builtin(position) position: vec4f,\n";

function BM(II, RI) {
  const sI = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(II)[0];
  return `${sI}${RI}${II.slice(sI.length)}`
}

function tM(II, RI, sI) {
  let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: QI
  } = RI, TI = BW(RI, WI), {
    kind: eI,
    defines: gI
  } = sI, MI = function(II, RI) {
    var sI, WI, QI, TI;
    const {
      defines: eI
    } = RI, gI = pM(RI), MI = !!eI.FOG, OI = KM(eI), lI = null !== (sI = null === gI || void 0 === gI ? void 0 : gI.enchantTier) && void 0 !== sI ? sI : rM(II, RI) ? "fragmentInputs.vPackEnchantTier" : "0u", AI = "lifeform" === RI.kind && !eI.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (WI = null === gI || void 0 === gI ? void 0 : gI.vertexFlags) && void 0 !== WI ? WI : vM(RI),
      vertexLocalPosition: wM(RI),
      flags: null !== (QI = null === gI || void 0 === gI ? void 0 : gI.flags) && void 0 !== QI ? QI : vM(RI),
      normal: "normalW",
      alpha: AI ? "alpha * baseColor.a" : "alpha",
      alphaOut: AI ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: MI ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: MI ? "1.0 - fog" : "0.0",
      enchantTier: lI,
      enchantColour: OI ? `${EM}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: dM(II, RI) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: CM(II, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: jM(RI),
      glow: null !== (TI = RI.glow) && void 0 !== TI ? TI : null
    }
  }(RI, sI), OI = II.material.slots.has("uAnimDataPerTex"), lI = II.textures.filter((II => /^textureAtlas\d+$/.test(II.name))).length, AI = sI.atlas && lI > 0 ? {
    count: lI,
    layers: sI.atlas.layers,
    width: sI.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: OI ? (RI, sI) => FQ(RI, sI, function(II) {
      const RI = II.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        nA: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: II => `uniforms.uAnimDataPerTex[${II}]${RI}`
      }
    }(II)) : null,
    ownLayer: OI && RI.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, cI = "placed" === eI ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", zI = null !== AI && void 0 !== AI ? AI : ZM(sI), JI = function(II, sI, WI) {
    let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const TI = `${fW(RI,sI)}${xs(RI.sky,WI,RI.stars)}${QI}${PW(II,RI.code)}`;
    return `${(0,CR.H)()}${TI}${FW}${cI}${RI.code}`
  };
  let {
    vertex: qI,
    fragment: XI
  } = II;
  null !== AI && void 0 !== AI && AI.ownLayer && (qI = VM(qI, aW(zM).trim(), aW(zM, !0).trim(), "texture word"));
  const wI = IQ(QI, MI);
  if (wI) {
    const II = bM(RI, sI, "vertex") ? `\tbloxdSpCell = ${kM};\n` : "";
    qI = VM(qI, lM, `${II}${wI.slice(1)}${lM}`, "vertex")
  }
  const EI = `${ks(RI.sky,"input.position.xy")}${YW(RI,TI,function(II,RI){return RI.TWOSIDEDLIGHTING?II:`select(-(${II}), ${II}, fragmentInputs.frontFacing)`}(MI.normal,gI),MI.flags)}${RQ(QI,RI.strict,RI.program,zI,MI)}`;
  EI && (XI = VM(XI, AM, `${EI.slice(1)}${AM}`, "surface")), TI && RI.sunShadow && !gI.TWOSIDEDLIGHTING && (XI = VM(XI, DM, `${DM}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const kI = QQ(QI);
  if (kI) {
    const II = WQ(QI, FM(gI), !0, MI);
    XI = VM(XI, cM, `${II}${kI.slice(1)}${cM}`, "light")
  }
  const bI = LM(RI, sI) ? NW : "";
  return {
    ...II,
    vertex: BM(qI, JI(AI, !1, !1, bI)),
    fragment: BM(XI, JI(zI, TI, !0))
  }
}
class fM {
  constructor(II, RI) {
    this.resources = II, this.epoch = RI, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const II of this.instances.values()) II.released = !0, this.resources.destroyBuffer(II.buffer);
    this.instances.clear()
  }
}

function YM(II) {
  return II.failed && null !== II.packGroup
}
class UM {
  constructor(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new yg,
      QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new og;
    this.device = II, this.resources = RI, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.XsI = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new se, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new pe((II => this.modelSlot(II).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, ZR.d)("Lite: "), this.renderStates = new ke(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (II, RI) => this.keepSteady(II, RI), this.lists = void 0, this.slotCount = 0, this.XsI = WI, this.modelMeshes = QI, this.lists = new We(QI, WI, this, this.warnOnce), this.earthSkyDraws = new Vg(this, II, RI), this.drawDefines = new qe(RI, this.warnOnce, ((II, RI, sI) => this.programWithModel(II, RI, sI)), YM), this.vertexLayouts = new de(RI, II.limits, this.warnOnce), this.sceneLayout = HR(II), this.frameLayout = II.createBindGroupLayout({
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
    }), this.frameBuffer = II.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new Ug(II, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = II.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new RM(II, new Ug(II, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (II, RI, sI) => this.pipelineFor(II, RI, sI),
      pipelineCompiling: (II, RI) => !II.program.failed && !1 !== this.pipelines.get(`${II.pipelineKey}|${RI}`),
      sceneGroup: II => {
        const RI = sI(II);
        return RI || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), RI
      }
    }), RI.onDestroy = II => {
      this.thinBundle.resourceDestroyed(II)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const QI = {
      order: II,
      isTransparent: RI,
      _direct: !RI,
      bind: (II, RI) => this.createBinding(QI, RI, sI, WI)
    };
    return QI
  }
  get pipelinesCompiling() {
    var II;
    return this.compiling + (null !== (II = this.skyCells) && void 0 !== II && II.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(II) {
    var RI;
    null === (RI = this.earthSkyDraws.earthSkyLut) || void 0 === RI || RI.encode(II)
  }
  prepare(II, RI, sI) {
    var WI, QI, TI;
    let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = RI, this.drawDefines.view = RI, this.thinBundle.iK(), this.writeFrameUniforms();
    const gI = null !== (WI = null === eI || void 0 === eI ? void 0 : eI.defineFor("model")) && void 0 !== WI ? WI : 0;
    this.drawDefines.modelPackVariant = gI, this.earthSkyDraws.skyPackVariant = null !== (QI = null === eI || void 0 === eI ? void 0 : eI.defineFor("sky")) && void 0 !== QI ? QI : 0, !eI || 0 === gI && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new ig(this.device, eI.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(eI, RI.eye, eI.Dq()), this.refreshSkyPackGroups()), (0 !== (null !== (TI = null === eI || void 0 === eI ? void 0 : eI.skyCellsCodeId()) && void 0 !== TI ? TI : 0) || this.skyCells) && (this.skyCells ??= new fg(this.device), this.skyCells.update(eI)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const MI = II.activeCamera;
    this.XsI.select(MI, this.keepSteadyBase), this.modelMeshes.select(MI, RI), this.lists.collect(II), sI && this.earthSkyDraws.pushEarthSky(sI, II.iblIntensity), this.thinBundle.vA(), this.uploadMeshSlots()
  }
  pushDraws(II, RI, sI, WI, QI, TI) {
    let eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const gI = TI.length;
    for (let MI = 0; MI < sI; MI++) {
      const sI = RI[MI];
      let gI = this.retainedDraw(II, sI, WI, QI);
      if (void 0 === gI && (gI = this.drawFor(II, sI, WI, QI), this.retain(sI, gI)), gI) {
        const II = sI.owner,
          RI = eI ? eI[MI] : -1;
        gI.slotOffset = RI < 0 ? this.writeMeshSlot(II.getWorldMatrix().m, II.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[RI], 16 * RI), TI.push(gI)
      }
    }
    return TI.length - gI
  }
  bundleDraws(II, RI, sI) {
    let WI = 0;
    for (const QI of RI) {
      let RI = this.retainedDraw(II, QI, sI, !1);
      const TI = void 0 !== RI;
      if (void 0 === RI && (RI = this.drawFor(II, QI, sI, !1), this.retain(QI, RI)), RI) {
        const II = QI.owner,
          sI = this.thinBundle.add(QI, RI, II.getWorldMatrix().m, II.visibility);
        TI && this.steadyFrom(QI, RI, sI), WI++
      }
    }
    return WI
  }
  steadyFrom(II, RI, sI) {
    const WI = II.owner,
      QI = this.XsI.base(WI),
      TI = WI.material,
      {
        drawState: eI,
        instance: gI
      } = RI.inputs.retained;
    if (!QI || !TI || 1 !== II.parts.materials.length || ug(II) !== TI) return;
    const MI = QI.steady ??= {
      unit: II,
      material: TI,
      visibility: 1,
      draw: RI,
      record: sI,
      drawState: eI,
      instance: gI,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    MI.unit = II, MI.material = TI, MI.visibility = WI.visibility, MI.draw = RI, MI.record = sI, MI.drawState = eI, MI.instance = gI, MI.bindGroup = gI.bindGroup, MI.gpuVersion = this.resources.gpuBuffersVersion, MI.fitInstances = RI.inputs.fitInstances, MI.worldFlag = WI.getWorldMatrix().updateFlag, MI.handedFrame = this.frame
  }
  keepSteady(II, RI) {
    const sI = II.steady;
    if (sI.handedFrame !== this.frame - 1 || (this.frame + sI.phase) % 8 === 0) return !1;
    const WI = II.mesh,
      {
        unit: QI,
        draw: TI,
        instance: eI,
        drawState: gI
      } = sI,
      MI = WI.forcedInstanceCount || WI.SsI;
    if (!WI.isVisible || WI.COI || WI.visibility !== sI.visibility || 0 === (WI.layerMask & RI.layerMask) || WI.material !== sI.material || 0 !== WI.renderingGroupId || WI.hasVertexAlpha || !this.drawDefines.definesHold(gI, QI, gI.instancing) || sI.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(TI.inputs, QI, gI.instancing, TI.program) || TI.program.failed || eI.released || MI <= 0 || MI > sI.fitInstances) return !1;
    if (eI.frame !== this.frame && this.bindMaterial(eI, this.modelUniforms.refreshModelUniforms(WI.rU(), eI, eI.model, this.view)), !eI.bindable || eI.bindGroup !== sI.bindGroup) return !1;
    const OI = WI.computeWorldMatrix(),
      lI = OI.updateFlag !== sI.worldFlag;
    return sI.worldFlag = OI.updateFlag, TI.instances = MI, this.thinBundle.addAgain(sI.record, TI, lI ? OI.m : null, sI.visibility), sI.handedFrame = this.frame, this.XsI.drawn++, !0
  }
  retainedDraw(II, RI, sI, WI) {
    const QI = this.inputs.get(RI),
      TI = null === QI || void 0 === QI ? void 0 : QI.retained;
    if (!QI || !TI) return;
    const {
      drawState: eI,
      program: gI,
      instance: MI,
      instancing: OI
    } = TI, lI = RI.owner;
    if (Me(lI) !== OI) return;
    const AI = this.instanceCount(lI, OI);
    if (AI <= 0) return null;
    if (MI.released || gI.failed || eI.program !== gI || !this.drawDefines.programCurrent(eI, RI, OI, sI) || !this.inputsStamped(QI, RI, OI, gI) || lI.isUnIndexed !== TI.unIndexed || this.indexKey(RI) !== TI.indexData) return;
    if (TI.indexBuffer && TI.gpuVersion !== this.resources.gpuBuffersVersion) {
      const II = this.resources.gpuBuffer(TI.indexData);
      if (!II) return;
      TI.indexBuffer = II, TI.gpuVersion = this.resources.gpuBuffersVersion
    }
    let cI = !1;
    if (MI.frame !== this.frame && (cI = this.modelUniforms.refreshModelUniforms(II, MI, MI.model, this.view)), !this.bindMaterial(MI, cI) || !this.withGpuBuffers(QI) || !this.instanceBuffersFit(lI.name, QI, AI)) return null;
    const zI = this.makeDraw(gI, QI, this.renderStates.renderState(eI.model, lI, WI, QI.state), MI, AI);
    return this.setRange(zI, RI, TI.indexBuffer, TI.indexData), zI
  }
  retain(II, RI) {
    const sI = this.drawDefines.drawStates.get(II);
    if (!RI || !sI || sI.program !== RI.program) {
      const RI = this.inputs.get(II);
      return void(RI && (RI.retained = null))
    }
    const WI = II.owner,
      QI = sI.instancing,
      TI = this.indexKey(II),
      eI = RI.inputs.retained;
    eI ? (eI.drawState = sI, eI.instancing = QI, eI.program = RI.program, eI.instance = RI.material, eI.indexData = TI, eI.unIndexed = WI.isUnIndexed, eI.indexBuffer = RI.indexBuffer, eI.gpuVersion = this.resources.gpuBuffersVersion) : RI.inputs.retained = {
      drawState: sI,
      instancing: QI,
      program: RI.program,
      instance: RI.material,
      indexData: TI,
      unIndexed: WI.isUnIndexed,
      indexBuffer: RI.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(II, RI, sI, WI) {
    const QI = RI.owner,
      TI = ug(RI);
    if (!TI) return null;
    const eI = TI.getClassName();
    let gI = null;
    if (function(II) {
        return "LinesMesh" === II.getClassName()
      }(QI)) {
      if (! function(II) {
          return "ShaderMaterial" === II.getClassName() && "color" === II.shaderPath
        }(TI)) return this.warnOnce(`lines:${eI}`, `A LinesMesh with a ${eI} is not drawn yet (${TI.name})`), null;
      gI = QI
    } else if ("StandardMaterial" !== eI && "LiteMaterial" !== eI) return this.warnOnce(`class:${eI}`, `${eI} is not drawn yet (${TI.name})`), null;
    const MI = Me(QI),
      OI = this.instanceCount(QI, MI);
    if (OI <= 0) return null;
    const lI = gI ? this.lineProgramFor(QI, sI, MI) : this.drawDefines.programFor(II, RI, TI, sI, MI);
    if (!lI || lI.failed) return null;
    const AI = gI ? null : this.drawDefines.drawStates.get(RI).model,
      cI = AI ? this.modelInstance(AI, lI) : this.materialInstance(QI, lI);
    let zI = !1;
    if (cI.frame !== this.frame && (gI ? EI(cI.ubo, gI) : zI = this.modelUniforms.refreshModelUniforms(II, cI, cI.model, this.view)), !this.bindMaterial(cI, zI)) return null;
    const JI = this.meshInputs(RI, lI, MI);
    if (!JI || !this.instanceBuffersFit(QI.name, JI, OI)) return null;
    const qI = this.indexKey(RI);
    let XI = null;
    if (qI && !QI.isUnIndexed && (XI = this.resources.gpuBuffer(qI), !XI)) return null;
    const wI = this.renderStates.renderState(null !== AI && void 0 !== AI ? AI : TI, QI, WI, JI.state, gI ? "line-list" : "triangle-list"),
      kI = this.makeDraw(lI, JI, wI, cI, OI);
    return this.setRange(kI, RI, XI, qI), kI
  }
  indexKey(II) {
    const RI = ze(II);
    return RI ? this.resources.modelIndex(RI) : null
  }
  setRange(II, RI, sI, WI) {
    sI && (II.indexBuffer = sI, II.indexFormat = this.resources.indexFormat(WI));
    const QI = 4 * RI.range + (sI ? 0 : 2);
    II.unit = RI, II.first = RI.parts.AX[QI], II.count = RI.parts.AX[QI + 1]
  }
  makeDraw(II, RI, sI, WI, QI) {
    RI.state !== sI && (RI.state = sI, RI.pipelineKey = `${II.id}|${RI.layout.key}|${sI.key}`, RI.pipeline = null);
    const TI = RI.draw ??= {
      program: II,
      inputs: RI,
      pipelineKey: "",
      layout: RI.layout,
      state: sI,
      material: WI,
      slotOffset: 0,
      vertexBuffers: RI.buffers,
      vertexOffsets: RI.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: QI,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return TI.program = II, TI.pipelineKey = RI.pipelineKey, TI.state = sI, TI.material = WI, TI.vertexOffsets = RI.offsets, TI.indexBuffer = null, TI.instances = QI, TI
  }
  instanceCount(II, RI) {
    switch (RI) {
      case "thin":
        return II.forcedInstanceCount || II.SsI;
      case "instanced":
        return this.prepareInstances(II);
      case "none":
        return 1
    }
  }
  prepareInstances(II) {
    const RI = function(II, RI) {
      const sI = RI._userInstancedBuffersStorage,
        WI = II.batchUploads.get(RI);
      if (WI) {
        var QI;
        if (WI.layout === (null !== (QI = null === sI || void 0 === sI ? void 0 : sI.interleavedKinds) && void 0 !== QI ? QI : null)) return WI;
        WI.release()
      }
      return new zR(II, RI, sI)
    }(this.resources, II);
    return RI.frame !== this.frame && RI.pack(II, this.modelMeshes.instanceBatch(II), this.modelMeshes.worlds, this.frame), RI.count
  }
  programWithModel(II, RI, sI) {
    const WI = this.modelSlot(II),
      QI = Xe(WI, II, sI),
      TI = this.drawDefines.modelPackKind(II),
      eI = TI ? function(II, RI, sI, WI) {
        const QI = (0, vI.r)(II, HI.k.name),
          TI = [];
        for (const {
            feature: MI,
            state: OI,
            active: lI
          }
          of II.features) {
          var eI, gI;
          const II = lI ? null === (eI = (gI = (0, LR.f)(MI)).XJ) || void 0 === eI ? void 0 : eI.call(gI, OI) : void 0;
          II && TI.push(II)
        }
        return {
          kind: RI,
          atlas: null !== QI && void 0 !== QI && QI.active ? (0, HI.e)(QI.state) : null,
          defines: sI,
          ...HM(TI, WI)
        }
      }(II, TI, RI, WI.fragmentCode) : null;
    if (eI && function(II) {
        const RI = II.defines;
        return (null === II.atlas || !!RI.DIFFUSE && 1 === RI.DIFFUSEDIRECTUV) && !!RI.NORMAL && !RI.REFLECTION && !RI.EMISSIVEASILLUMINATION && !RI.LINKEMISSIVEWITHDIFFUSE
      }(eI)) {
      const sI = this.modelPackProgram(II, RI, `${QI}#${TI}#sp${this.drawDefines.modelPackVariant}`, WI, eI);
      if (sI && !sI.failed) return sI
    }
    return this.programOnce(QI, "standard", null, `a program for ${II.name}`, (() => zT({
      defines: le(RI),
      vertexCode: WI.vertexCode,
      fragmentCode: WI.fragmentCode,
      pluginUniforms: WI.pluginUniforms
    })))
  }
  programOnce(II, RI, sI, WI, QI) {
    const TI = this.programs.get(II);
    if (TI || this.unbuildable.has(II)) return null !== TI && void 0 !== TI ? TI : null;
    let eI;
    try {
      eI = QI()
    } catch (gI) {
      return this.unbuildable.add(II), this.warnOnce(`build:${II}`, `could not build ${WI}: ${String(gI)}`), null
    }
    return this.createProgram(II, eI, RI, sI)
  }
  refreshSkyPackGroups() {
    const II = this.shaderPackSky;
    if (!II || II.version === this.packSkyVersion) return;
    this.packSkyVersion = II.version;
    let RI = !1;
    for (const sI of this.programs.values()) {
      const II = sI.packParts;
      null !== II && void 0 !== II && II.sky && (sI.packGroup = this.packInputs.bindGroupFor(null, II.sunShadow, null, II.sky, II.noise, II.cells), RI = !0)
    }
    RI && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(II, RI, sI, WI, QI) {
    const TI = this.drawDefines.modelPackVariant,
      eI = {
        depth: !1,
        sunShadow: ng(TI, !!this.sunShadow),
        sky: Zg(TI),
        noise: Lg(TI),
        cells: Cg(TI)
      };
    return this.programOnce(sI, `standard-sp${TI}`, eI, `a shader pack program for ${II.name}, which draws without the pack`, (() => {
      const II = function(II) {
          return (0, FR.d)(II, "model")
        }(TI),
        sI = mM(II, QI, WI.vertexCode, WI.fragmentCode);
      return tM(zT({
        defines: le(RI),
        ...sI,
        pluginUniforms: WI.pluginUniforms
      }), II, QI, !!this.sunShadow)
    }))
  }
  lineProgramFor(II, RI, sI) {
    const WI = wI(II, sI, RI, this.view);
    let QI = this.linePrograms.get(WI);
    var TI;
    return QI || (QI = this.createProgram(`lines#${WI}`, (TI = function(II) {
      const RI = new Map;
      for (let sI = 0; sI < OI.length; sI++) II & 1 << sI && RI.set(OI[sI], !0);
      return RI
    }(WI), wT({
      defines: TI,
      vertex: qT,
      fragment: XT,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(WI, QI)), QI
  }
  createProgram(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const QI = this.nextProgramId++,
      TI = `${sI}-${QI}`,
      eI = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      gI = [{
        binding: 0,
        visibility: eI,
        buffer: {
          type: "uniform"
        }
      }];
    for (const lI of RI.textures) gI.push({
      binding: lI.binding,
      visibility: eI,
      texture: {
        viewDimension: lI.dimension
      }
    }), gI.push({
      binding: lI.samplerBinding,
      visibility: eI,
      sampler: {}
    });
    const MI = this.device.createBindGroupLayout({
        label: TI,
        entries: gI
      }),
      OI = {
        key: II,
        id: QI,
        kind: sI,
        program: RI,
        vertex: this.device.createShaderModule({
          label: `${TI}-vertex`,
          code: RI.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${TI}-fragment`,
          code: RI.fragment
        }),
        materialLayout: MI,
        pipelineLayout: this.device.createPipelineLayout({
          label: TI,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, MI, ...WI ? [dg(this.device, WI)] : []]
        }),
        packGroup: WI ? this.packInputs.bindGroupFor(null, WI.sunShadow, null, WI.sky, WI.noise, WI.cells) : null,
        packParts: WI,
        failed: !1
      };
    return this.programs.set(II, OI), OI
  }
  writeFrameUniforms() {
    const II = this.frameUniforms;
    He(this.view, II), this.device.queue.writeBuffer(this.frameBuffer, 0, II)
  }
  materialInstance(II, RI) {
    let sI = this.materials.get(II);
    if (!sI) {
      const RI = new Map;
      this.materials.set(II, RI);
      const {
        resources: WI,
        materials: QI
      } = this;
      II.aU.addOnce((() => {
        for (const II of RI.values()) II.released = !0, WI.destroyBuffer(II.buffer);
        QI.delete(II)
      })), sI = RI
    }
    let WI = sI.get(RI.key);
    return WI || (WI = this.newMaterialInstance(II, null, RI), sI.set(RI.key, WI)), WI
  }
  modelInstance(II, RI) {
    const sI = this.modelSlot(II);
    let WI = sI.instances.get(RI.key);
    return WI || (WI = this.newMaterialInstance(II, II, RI), sI.instances.set(RI.key, WI)), WI
  }
  modelSlot(II) {
    var RI;
    let sI = II.gpu[rI.g.lite];
    return (null === (RI = sI) || void 0 === RI ? void 0 : RI.epoch) !== this.resources.epoch && (sI = new fM(this.resources, this.resources.epoch), II.gpu[rI.g.lite] = sI), sI
  }
  newMaterialInstance(II, RI, sI) {
    const WI = sI.program.material.floats,
      QI = new Float32Array(WI),
      TI = new Map;
    return {
      owner: II,
      model: RI,
      program: sI,
      data: QI,
      uploaded: new Float32Array(WI).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${II.name}-uniforms`,
        size: Math.max(16, 4 * WI),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: TI,
      ubo: new Se(sI.program.material.slots, QI, TI),
      bindGroup: null,
      bound: new Array(2 * sI.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(II) {
    const {
      data: RI,
      uploaded: sI
    } = II;
    for (let WI = 0; WI < RI.length; WI++)
      if (RI[WI] !== sI[WI]) return sI.set(RI), void this.device.queue.writeBuffer(II.buffer, 0, RI)
  }
  bindMaterial(II, RI) {
    return II.frame !== this.frame && (II.frame = this.frame, RI || this.uploadIfChanged(II), II.bindable = this.bindTextures(II)), II.bindable
  }
  bindTextures(II) {
    const {
      program: RI,
      bound: sI
    } = II, WI = RI.program.textures;
    let QI = !II.bindGroup,
      TI = !0;
    for (let eI = 0; eI < WI.length; eI++) {
      const RI = II.textures.get(WI[eI].name),
        gI = RI ? this.resources.boundTexture(RI) : null;
      gI ? sI[2 * eI] === gI.view && sI[2 * eI + 1] === gI.sampler || (sI[2 * eI] = gI.view, sI[2 * eI + 1] = gI.sampler, QI = !0) : (RI || II.ubo.expected.has(WI[eI].name) || this.warnOnce(`texture:${II.owner.name}:${WI[eI].name}`, `${II.owner.name} has no ${WI[eI].name}`), TI = !1)
    }
    if (!TI) return QI && (II.bindGroup = null), !1;
    if (QI) {
      const QI = [{
        binding: 0,
        resource: {
          buffer: II.buffer
        }
      }];
      for (let II = 0; II < WI.length; II++) QI.push({
        binding: WI[II].binding,
        resource: sI[2 * II]
      }), QI.push({
        binding: WI[II].samplerBinding,
        resource: sI[2 * II + 1]
      });
      II.bindGroup = this.device.createBindGroup({
        label: `${II.owner.name}-material`,
        layout: RI.materialLayout,
        entries: QI
      })
    }
    return !0
  }
  writeMeshSlot(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, II, RI, sI), this.slotCount++ * uQ
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(II, RI, sI, WI, QI) {
    let TI = this.inputs.get(II);
    if (!TI || TI.program !== WI || !je(RI, TI, this.resources, QI)) {
      var eI;
      if (TI = null !== (eI = this.vertexLayouts.resolveInputs(RI, sI, WI, QI)) && void 0 !== eI ? eI : void 0, !TI) return null;
      this.inputs.set(II, TI)
    }
    return this.withGpuBuffers(TI)
  }
  meshInputs(II, RI, sI) {
    const WI = this.inputs.get(II);
    if (WI && this.inputsStamped(WI, II, sI, RI)) return this.withGpuBuffers(WI);
    const QI = II.owner,
      TI = ze(II),
      eI = this.vertexInputs(II, QI, QI.name, RI, TI);
    return eI && (eI.geometry = Je(II), eI.instanceLayout = this.drawDefines.instanceLayout(QI, sI)), eI
  }
  inputsStamped(II, RI, sI, WI) {
    return function(II, RI, sI, WI) {
      return II.program === sI && II.geometry === Je(RI) && II.instanceLayout === WI
    }(II, RI, WI, this.drawDefines.instanceLayout(RI.owner, sI))
  }
  withGpuBuffers(II) {
    return TM(II, this.resources, this.zeroBuffer) ? II : null
  }
  instanceBuffersFit(II, RI, sI) {
    const WI = gM(RI, sI, this.resources, this.zeroBuffer);
    if (WI) {
      const QI = RI.ends[WI.index] - RI.offsets[WI.index] + RI.ksI[WI.index];
      return this.warnOnce(`overrun:${II}`, `${II} draws ${sI} instances from a ${QI}-byte buffer (${WI.needed} needed)`), !1
    }
    return !0
  }
  createBinding(II, RI, sI, WI) {
    const QI = `${RI._colorFormat}|${RI._depthStencilFormat}|${RI._depthCompare}|${RI._sampleCount}`,
      TI = dR(this.device, RI);
    if (II === this.skyLastRenderable) {
      let sI = null;
      return {
        renderable: II,
        pipeline: TI,
        draw: II => sI ? this.drawSky(II, RI, QI, sI) : 0,
        update: II => {
          sI = II
        }
      }
    }
    return {
      renderable: II,
      pipeline: TI,
      draw: II => (WI ? WI.execute(II, RI, QI) : 0) + this.drawList(II, RI, QI, sI)
    }
  }
  drawSky(II, RI, sI, WI) {
    const QI = this.skyCovered(RI, sI, WI),
      TI = QI ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      eI = TI.length > 0;
    if (eI) {
      var gI;
      const sI = (null !== (gI = RI._depthCompare) && void 0 !== gI ? gI : pR).startsWith("greater") ? 0 : 1;
      II.setViewport(0, 0, WI.targetWidth, WI.targetHeight, sI, sI)
    }
    const MI = QI ? this.earthSkyDraws.skyBodyCover.draw(II, (WI => this.drawList(II, RI, sI, WI))) : this.drawList(II, RI, sI, TI);
    return eI && II.setViewport(0, 0, WI.targetWidth, WI.targetHeight, 0, 1), MI
  }
  skyCovered(II, RI, sI) {
    const WI = this.earthSkyDraws.skyBodyCover,
      QI = WI.needs.length > 0 && WI.fits(sI);
    if (!QI && !WI.aheadOn(sI)) return !1;
    for (const gI of this.lists.skyDraws) this.readyDraw(gI, II, RI);
    let TI = QI;
    for (const gI of WI.needs) TI = null !== this.pipelineFor(gI, II, RI) && TI;
    let eI = !0;
    for (const gI of WI.warms) eI = this.settledOn(gI, II, RI) && eI;
    for (const gI of WI.dusk) eI = this.settledOn(gI, II, RI) && eI;
    return WI.warmedOn(RI, eI), TI
  }
  settledOn(II, RI, sI) {
    return null !== this.pipelineFor(II, RI, sI) || II.program.failed || !1 === this.pipelines.get(`${II.pipelineKey}|${sI}`)
  }
  drawList(II, RI, sI, WI) {
    let QI = 0;
    const TI = this.binder;
    TI.reset();
    for (const eI of WI) {
      const WI = this.readyDraw(eI, RI, sI);
      WI && (TI.bind(II, WI, WI.inputs.pipeline, this.meshSlots.bindGroup, WI.slotOffset), WI.indexBuffer ? II.drawIndexed(WI.count, WI.instances, WI.first, 0, 0) : II.draw(WI.count, WI.instances, WI.first, 0), QI++)
    }
    return QI
  }
  awaitsCells(II) {
    var RI;
    return !(null === (RI = II.packParts) || void 0 === RI || !RI.cells) && ! function(II) {
      var RI;
      return null !== (RI = Bg.get(II)) && void 0 !== RI && RI
    }(this.device)
  }
  readyDraw(II, RI, sI) {
    const WI = II.whileCompiling && this.readyDraw(II.whileCompiling, RI, sI),
      QI = !!this.pipelineFor(II, RI, sI) && (!II.needs || !!this.pipelineFor(II.needs, RI, sI));
    return II.warms && this.pipelineFor(II.warms, RI, sI), QI ? II : WI
  }
  pipelineFor(II, RI, sI) {
    var WI, QI;
    if (II.program.failed) return null;
    const TI = this.awaitsCells(II.program),
      eI = II.inputs;
    if (eI.pipeline && eI.pipelineTarget === sI) return TI ? null : eI.pipeline;
    const gI = `${II.pipelineKey}|${sI}`,
      MI = this.pipelines.get(gI);
    if (void 0 !== MI) return MI && (eI.pipeline = MI, eI.pipelineTarget = sI), TI ? null : MI || null;
    this.pipelines.set(gI, null);
    const {
      program: OI,
      layout: lI,
      state: AI
    } = II;
    let cI;
    AI.canvasAlphaOne && (cI = {
      [qR]: 1
    }), AI.gateOpen && (cI = {
      ...cI,
      [KT]: 1
    });
    const zI = {
      label: `standard-${OI.id}`,
      layout: OI.pipelineLayout,
      vertex: {
        module: OI.vertex,
        entryPoint: "main",
        buffers: lI.buffers
      },
      fragment: ER({
        module: OI.fragment,
        entryPoint: "main",
        constants: cI
      }, RI, AI.blend, AI.colourWrite, AI.blendAlpha),
      depthStencil: RI._depthStencilFormat ? {
        format: RI._depthStencilFormat,
        depthCompare: null !== (WI = null !== (QI = AI.depthCompare) && void 0 !== QI ? QI : RI._depthCompare) && void 0 !== WI ? WI : pR,
        depthWriteEnabled: AI.depthWrite,
        depthBias: AI.depthBias,
        depthBiasSlopeScale: AI.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: RI._sampleCount
      },
      primitive: {
        topology: AI.topology,
        frontFace: AI.frontFace,
        cullMode: AI.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(zI).then((II => {
      this.compiling--, this.pipelines.set(gI, II)
    }), (II => {
      this.compiling--, this.reportFailure(OI, gI, II)
    })), null
  }
  forEachSunShadowCaster(II) {
    const RI = this.caster,
      sI = (sI, WI, QI) => {
        const TI = sI.unit && function(II) {
          const RI = II.material.model;
          return null !== RI && (RI.lifeform || RI.item) && RI.castsSunShadow && "triangle-list" === II.state.topology
        }(sI) ? ze(sI.unit) : null;
        if (!TI) return;
        const eI = sI.unit.owner;
        switch (RI.geometry = TI, RI.skip = eI.noSunShadowVertices, RI.indexed = null !== sI.indexBuffer, RI.first = sI.first, RI.count = sI.count, RI.FA = WI, RI.worldAt = QI, RI.instances = null, RI.instanceCount = 1, RI.thin = !1, Me(eI)) {
          case "thin": {
            const II = eI._thinInstanceDataStorage.matrixData;
            if (!II) return;
            RI.instances = II, RI.instanceCount = Math.min(sI.instances, II.length / 16), RI.thin = !0;
            break
          }
          case "instanced": {
            const II = this.resources.batchUploads.get(eI);
            if (!II || II.frame !== this.frame || !this.writeBatchCasters(II)) return;
            break
          }
        }
        II(RI)
      };
    for (const WI of this.lists.opaqueDraws) sI(WI, this.meshSlots.data, WI.slotOffset / 4);
    this.thinBundle.forEachDrawn(sI)
  }
  writeBatchCasters(II) {
    const {
      caster: RI
    } = this, sI = II.packedMatrices, WI = II.count;
    RI.instances = sI, RI.instanceCount = WI;
    let QI = -1;
    for (let TI = 0; TI < WI; TI++) {
      const RI = GM(II.packedRowMesh(TI));
      RI && QI < 0 ? (this.casterWorlds.length < 16 * WI && (this.casterWorlds = new Float32Array(sI.length)), this.casterWorlds.set(sI.subarray(0, 16 * TI)), QI = TI) : !RI && QI >= 0 && (this.casterWorlds.set(sI.subarray(16 * TI, 16 * TI + 16), 16 * QI), QI++)
    }
    return QI >= 0 && (RI.instances = this.casterWorlds, RI.instanceCount = QI), RI.instanceCount > 0
  }
  async reportFailure(II, RI, sI) {
    const WI = [];
    let QI = !0;
    for (const [TI, eI] of [
        ["vertex", II.vertex],
        ["fragment", II.fragment]
      ]) {
      const II = await eI.getCompilationInfo();
      for (const RI of II.messages) QI &&= "error" !== RI.type, WI.push(`${TI}:${RI.lineNum}:${RI.linePos} ${RI.type}: ${RI.message}`)
    }
    if (QI && !II.packGroup) return this.pipelines.set(RI, !1), console.error(`Lite: pipeline ${RI} failed`, sI), void lR(this.device, "mesh", II.kind, sI);
    II.failed || (II.failed = !0, console.error(`Lite: program ${II.id} failed`, sI, WI.join("\n"), {
      program: II.program,
      key: II.key
    }), lR(this.device, "mesh", II.kind, sI, QI ? null : WI[0]))
  }
}

function GM(II) {
  var RI, sI;
  const WI = null === (RI = II.lN) || void 0 === RI || null === (sI = RI.aShaderPackItem) || void 0 === sI ? void 0 : sI.x;
  return void 0 !== WI && 0 !== (WI & nR.j)
}
var uM = sI(56589),
  NM = sI(56591),
  aM = sI(56598),
  oM = sI(56556);
const PM = [0, 3, 1, 4, 2, 5];

function yM(II, RI, sI, WI, QI) {
  const TI = sI[0].width;
  try {
    return QI ? function(II, RI, sI) {
      const WI = (0, oM.e)(II, sI, sI, 6);
      for (let QI = 0; QI < 6; QI++)(0, oM.g)(II, WI, QI, RI[PM[QI]], {
        invertY: !1
      });
      return WI.texture
    }(II, sI, TI) : function(II, RI, sI, WI) {
      const QI = II.createTexture({
        label: "sink-cube",
        size: {
          width: sI,
          height: sI,
          depthOrArrayLayers: 6
        },
        format: WI,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let TI = 0; TI < 6; TI++) II.queue.copyExternalImageToTexture({
        source: RI[PM[TI]]
      }, {
        texture: QI,
        origin: {
          x: 0,
          y: 0,
          z: TI
        }
      }, {
        width: sI,
        height: sI
      });
      return QI
    }(RI, sI, TI, 1 === WI ? "r8unorm" : "rgba8unorm")
  } finally {
    hM(sI)
  }
}

function hM(II) {
  for (const RI of null !== II && void 0 !== II ? II : []) null === RI || void 0 === RI || RI.close()
}
async function IO(II) {
  const RI = [],
    sI = [];
  if (await Promise.all(II.map(((II, WI) => (RI[WI] = null, II.then((II => {
      RI[WI] = II
    }), (II => {
      sI.push(II)
    })))))), sI.length > 0) throw hM(RI), sI[0];
  return RI
}
class RO {
  constructor(II) {
    this.capacity = II, this.starts = [], this.lengths = [], this.used = 0, II > 0 && (this.starts.push(0), this.lengths.push(II))
  }
  allocate(II) {
    let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: sI,
      lengths: WI
    } = this;
    for (let QI = 0; QI < sI.length && sI[QI] + II <= RI; QI++) {
      if (WI[QI] < II) continue;
      const RI = sI[QI];
      return WI[QI] === II ? (sI.splice(QI, 1), WI.splice(QI, 1)) : (sI[QI] += II, WI[QI] -= II), this.used += II, RI
    }
    return -1
  }
  free(II, RI) {
    this.used -= RI;
    const sI = Math.min(II + RI, this.capacity);
    sI > II && this.release(II, sI - II)
  }
  take(II, RI) {
    const {
      starts: sI,
      lengths: WI
    } = this;
    let QI = sI.length - 1;
    for (; QI >= 0 && sI[QI] > II;) QI--;
    if (QI < 0 || II + RI > sI[QI] + WI[QI]) throw new Error(`RangeAllocator: [${II}, ${II+RI}) is not free`);
    const TI = sI[QI] + WI[QI];
    sI[QI] === II ? TI === II + RI ? (sI.splice(QI, 1), WI.splice(QI, 1)) : (sI[QI] = II + RI, WI[QI] = TI - II - RI) : (WI[QI] = II - sI[QI], TI > II + RI && (sI.splice(QI + 1, 0, II + RI), WI.splice(QI + 1, 0, TI - II - RI))), this.used += RI
  }
  grow(II) {
    const RI = this.capacity;
    this.capacity = II, this.release(RI, II - RI)
  }
  truncate(II) {
    const {
      starts: RI,
      lengths: sI
    } = this;
    for (let WI = RI.length - 1; WI >= 0 && RI[WI] + sI[WI] > II; WI--) RI[WI] >= II ? (RI.splice(WI, 1), sI.splice(WI, 1)) : sI[WI] = II - RI[WI];
    this.capacity = II
  }
  release(II, RI) {
    const {
      starts: sI,
      lengths: WI
    } = this;
    let QI = 0,
      TI = sI.length;
    for (; QI < TI;) {
      const RI = QI + TI >> 1;
      sI[RI] < II ? QI = RI + 1 : TI = RI
    }
    const eI = QI,
      gI = eI > 0 && sI[eI - 1] + WI[eI - 1] === II,
      MI = eI < sI.length && II + RI === sI[eI];
    gI && MI ? (WI[eI - 1] += RI + WI[eI], sI.splice(eI, 1), WI.splice(eI, 1)) : gI ? WI[eI - 1] += RI : MI ? (sI[eI] = II, WI[eI] += RI) : (sI.splice(eI, 0, II), WI.splice(eI, 0, RI))
  }
}
const sO = 256;
class WO {
  constructor(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = II, this.onReplaced = RI, this.mergeGap = sI, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.AX = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const QI = Math.max(sO, Math.ceil(WI / sO) * sO);
    this.bytes = new Uint8Array(QI), this.words = new Uint32Array(this.bytes.buffer), this.AX = new RO(QI / sO)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(II) {
    return Math.max(1, Math.ceil(II / sO)) * sO
  }
  allocate(II) {
    let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II;
    const WI = WO.slotBytes(II),
      QI = WI / sO;
    let TI = this.AX.allocate(QI);
    TI < 0 && (this.grow(this.AX.capacity + QI), TI = this.AX.allocate(QI));
    const eI = TI * sO;
    return this.growTo(eI + Math.max(sI, WI)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, eI, eI + WI), RI && this.bytes.set(new Uint8Array(RI.buffer, RI.byteOffset, Math.min(RI.byteLength, WI)), eI), this.markDirty(eI, eI + WI), eI
  }
  growTo(II) {
    const RI = Math.ceil(II / sO);
    RI > this.AX.capacity && this.grow(RI)
  }
  free(II, RI) {
    this.freed.push(II, RI)
  }
  write(II, RI, sI, WI) {
    let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (WI <= 0) return;
    WI <= 1024 && 0 === (3 & (II | sI | WI)) ? this.copyWords(II >> 2, RI.buffer, sI >> 2, WI >> 2) : this.bytes.set(new Uint8Array(RI.buffer, sI, WI), II);
    let TI = II + WI;
    if (QI) {
      const RI = II + 4 * Math.ceil(WI / 4);
      this.bytes.fill(0, TI, RI), TI = RI
    }
    this.markDirty(II, TI)
  }
  copyWords(II, RI, sI, WI) {
    let QI = this.sourceWords.get(RI);
    QI || (QI = new Uint32Array(RI, 0, RI.byteLength >> 2), this.sourceWords.set(RI, QI));
    const TI = this.words;
    for (let eI = 0; eI < WI; eI++) TI[II + eI] = QI[sI + eI]
  }
  move(II, RI, sI) {
    this.bytes.copyWithin(RI, II, II + sI), this.markDirty(RI, RI + sI)
  }
  flush() {
    for (const RI of this.retired) this.onReplaced(RI), RI.destroy();
    this.retired.length = 0;
    const II = this.dirtyStarts.length;
    if (II > 0) {
      const {
        dirtyStarts: RI,
        dirtyEnds: sI,
        order: WI
      } = this;
      WI.length = II;
      for (let gI = 0; gI < II; gI++) WI[gI] = gI;
      II > 1 && WI.sort(((II, sI) => RI[II] - RI[sI]));
      const QI = this.mergeGap;
      let TI = RI[WI[0]],
        eI = sI[WI[0]];
      for (let gI = 1; gI < II; gI++) {
        const II = WI[gI];
        RI[II] - eI <= QI ? eI = Math.max(eI, sI[II]) : (this.send(TI, eI), TI = RI[II], eI = sI[II])
      }
      this.send(TI, eI), RI.length = 0, sI.length = 0
    }
    this.holding = !1
  }
  vA() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const II = this.freed;
    for (let RI = 0; RI < II.length; RI += 2) this.AX.free(II[RI] / sO, II[RI + 1] / sO);
    II.length = 0
  }
  send(II, RI) {
    this.device.queue.writeBuffer(this.gpu, II, this.bytes.buffer, II, RI - II);
    for (const sI of this.replaced) {
      const WI = Math.min(RI, sI.size);
      WI > II && this.device.queue.writeBuffer(sI, II, this.bytes.buffer, II, WI - II)
    }
  }
  markDirty(II, RI) {
    II &= -4, RI = RI + 3 & -4, this.holding ? (this.dirtyStarts.push(II), this.dirtyEnds.push(RI)) : this.send(II, RI)
  }
  grow(II) {
    const RI = this.AX.capacity,
      sI = Math.max(2 * RI, II),
      WI = new Uint8Array(sI * sO);
    WI.set(this.bytes);
    const QI = this.gpu;
    this.gpu = this.createGpu(WI.byteLength), this.bytes = WI, this.words = new Uint32Array(WI.buffer), this.AX.grow(sI), QI && (this.replaced.push(QI), this.onReplaced(QI)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, RI * sO)
  }
  createGpu(II) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: II,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function QO(II) {
  return Array.isArray(II) ? new Float32Array(II) : II
}

function TO(II, RI, sI, WI, QI) {
  const TI = uI(QI),
    eI = Math.min(QI, WI.byteLength);
  if (TI === eI && WI.byteOffset % 4 === 0) return void II.queue.writeBuffer(RI, sI, WI.buffer, WI.byteOffset, TI);
  const gI = new Uint8Array(TI);
  gI.set(new Uint8Array(WI.buffer, WI.byteOffset, eI)), II.queue.writeBuffer(RI, sI, gI)
}

function eO(II, RI, sI) {
  const WI = "linear",
    QI = "nearest";
  let TI = QI,
    eI = QI,
    gI = "nearest",
    MI = !RI;
  switch (II) {
    case 11:
      TI = WI, eI = WI;
      break;
    case 3:
      TI = WI, eI = WI, gI = RI ? "linear" : "nearest";
      break;
    case 8:
      gI = RI ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      eI = WI;
      break;
    case 6:
      eI = WI, gI = RI ? "linear" : "nearest";
      break;
    case 7:
      eI = WI, MI = !0;
      break;
    case 9:
      TI = WI;
      break;
    case 10:
      TI = WI, gI = RI ? "linear" : "nearest";
      break;
    case 2:
      TI = WI, eI = WI, sI > 1 ? (gI = "linear", MI = !1) : MI = !0;
      break;
    case 12:
      TI = WI, MI = !0;
      break;
    default:
      MI = !0
  }
  return sI > 1 && !MI ? {
    magFilter: WI,
    minFilter: WI,
    mipmapFilter: "linear",
    maxAnisotropy: sI
  } : {
    magFilter: TI,
    minFilter: eI,
    mipmapFilter: gI,
    ...MI ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function gO(II) {
  return 0 === II ? "clamp-to-edge" : 2 === II ? "mirror-repeat" : "repeat"
}
class MO {
  constructor(II, RI) {
    let {
      vertexArena: sI = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = II, this.device = RI, this.buffers = new WeakMap, this.yRI = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = sI ? this.createArena() : null
  }
  createArena() {
    return new WO(this.device, (II => {
      var RI;
      null === (RI = this.onDestroy) || void 0 === RI || RI.call(this, II), this.gpuBuffersVersion++
    }))
  }
  rebind(II, RI) {
    this.engine = II, this.device = RI, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const sI of this.liveUploads) sI.rebind();
    for (const sI of this.rebindWaiters.splice(0)) sI()
  }
  flushUploads() {
    var II;
    null === (II = this.arena) || void 0 === II || II.flush()
  }
  endUploadFrame() {
    var II;
    null === (II = this.arena) || void 0 === II || II.vA()
  }
  vertexBufferCreated(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(II);
    const QI = QO(RI);
    II.capacity = QI.byteLength, this.buffers.set(II, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: sI && null !== this.arena,
      pending: QI,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: WI
    })
  }
  vertexBufferUpdated(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      WI = arguments.length > 3 ? arguments[3] : void 0;
    const QI = this.buffers.get(II);
    if (!QI) return;
    const TI = QO(RI),
      eI = void 0 === WI ? TI.byteLength : Math.min(WI, TI.byteLength);
    this.update(QI, TI, sI, eI)
  }
  vertexBufferFloatsUpdated(II, RI, sI, WI) {
    const QI = this.buffers.get(II);
    if (!QI) return;
    const TI = sI * Float32Array.BYTES_PER_ELEMENT,
      eI = (WI - sI) * Float32Array.BYTES_PER_ELEMENT;
    QI.slot >= 0 && eI > 0 && TI + eI <= QI.size ? this.writeSlot(QI, TI, RI, RI.byteOffset + TI, eI, !1) : QI.gpu && eI > 0 && TI + eI <= QI.gpu.size ? this.device.queue.writeBuffer(QI.gpu, TI, RI.buffer, RI.byteOffset + TI, eI) : this.update(QI, RI.subarray(sI, WI), TI, eI)
  }
  indexBufferCreated(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(II);
    const WI = function(II) {
      if (II instanceof Uint16Array || II instanceof Uint32Array) return II;
      for (let RI = 0; RI < II.length; RI++)
        if (II[RI] >= 65535) return new Uint32Array(II);
      return new Uint16Array(II)
    }(RI);
    II.is32Bits = 4 === WI.BYTES_PER_ELEMENT, II.capacity = WI.byteLength, this.buffers.set(II, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: WI,
      ownsPending: WI !== RI,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: sI
    })
  }
  bufferDeleted(II) {
    const RI = this.buffers.get(II);
    null !== RI && void 0 !== RI && RI.gpu ? (this.destroyBuffer(RI.gpu), this.gpuBuffersVersion++) : RI && RI.slot >= 0 && (this.arena.free(RI.slot, RI.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(II)
  }
  update(II, RI, sI, WI) {
    if (II.slot >= 0) this.updateSlot(II, RI, sI, WI);
    else if (II.gpu) {
      if (sI + uI(WI) > II.gpu.size) {
        const RI = this.device.createBuffer({
            label: II.label,
            size: uI(Math.max(2 * II.gpu.size, sI + WI)),
            usage: II.usage | GPUBufferUsage.COPY_SRC
          }),
          QI = this.device.createCommandEncoder();
        QI.copyBufferToBuffer(II.gpu, 0, RI, 0, II.gpu.size), this.device.queue.submit([QI.finish()]), this.destroyBuffer(II.gpu), this.gpuBuffersVersion++, II.gpu = RI
      }
      TO(this.device, II.gpu, sI, RI, WI)
    } else {
      const TI = new Uint8Array(RI.buffer, RI.byteOffset, WI),
        eI = II.pending;
      if (eI && II.ownsPending && sI + WI <= eI.byteLength) new Uint8Array(eI.buffer, eI.byteOffset, eI.byteLength).set(TI, sI);
      else if (eI && 0 === sI && WI === eI.byteLength && RI.byteLength === WI) II.pending = RI, II.ownsPending = !1;
      else {
        var QI;
        const RI = new Uint8Array(Math.max(null !== (QI = null === eI || void 0 === eI ? void 0 : eI.byteLength) && void 0 !== QI ? QI : 0, sI + WI));
        eI && RI.set(new Uint8Array(eI.buffer, eI.byteOffset, eI.byteLength)), RI.set(TI, sI), II.pending = RI, II.ownsPending = !0
      }
    }
  }
  updateSlot(II, RI, sI, WI) {
    const QI = this.arena;
    sI + uI(WI) > II.size && (II.size = uI(Math.max(2 * II.size, sI + WI)), QI.growTo(II.slot + II.size), this.gpuBuffersVersion++), 0 === WI ? this.writeSlot(II, sI, lO, 0, 4, !1) : this.writeSlot(II, sI, RI, RI.byteOffset, WI, !0)
  }
  writeSlot(II, RI, sI, WI, QI, TI) {
    const eI = RI + (TI ? uI(QI) : QI);
    eI > II.slotBytes && this.moveSlot(II, eI), this.arena.write(II.slot + RI, sI, WI, QI, TI)
  }
  moveSlot(II, RI) {
    const sI = this.arena,
      WI = WO.slotBytes(Math.max(RI, Math.min(2 * II.slotBytes, II.size))),
      QI = sI.allocate(WI, null, II.size);
    sI.move(II.slot, QI, II.slotBytes), sI.free(II.slot, II.slotBytes), II.slot = QI, II.slotBytes = WI, this.gpuBuffersVersion++
  }
  cover(II, RI) {
    const sI = this.buffers.get(II);
    if (!sI || sI.slot < 0) return !1;
    const WI = Math.min(RI, sI.size);
    return !(WI <= sI.slotBytes) && (this.moveSlot(sI, WI), !0)
  }
  destroyBuffer(II) {
    var RI;
    null === (RI = this.onDestroy) || void 0 === RI || RI.call(this, II), II.destroy()
  }
  gpuBuffer(II) {
    const RI = this.buffers.get(II);
    if (!RI) return null;
    if (RI.slot >= 0) return this.arena.buffer;
    if (RI.arena && RI.pending) {
      const II = RI.pending,
        sI = this.arena;
      return RI.size = uI(II.byteLength), RI.slotBytes = WO.slotBytes(function(II) {
        const RI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength);
        let sI = RI.length;
        if (II.byteOffset % 4 === 0) {
          for (; sI % 4 !== 0 && 0 === RI[sI - 1];) sI--;
          if (sI % 4 === 0) {
            const RI = new Uint32Array(II.buffer, II.byteOffset, sI / 4);
            let WI = RI.length;
            for (; WI > 0 && 0 === RI[WI - 1];) WI--;
            sI = 4 * WI
          }
        }
        for (; sI > 0 && 0 === RI[sI - 1];) sI--;
        return sI
      }(II)), RI.slot = sI.allocate(RI.slotBytes, II, RI.size), RI.pending = null, sI.buffer
    }
    if (!RI.gpu && RI.pending) {
      const II = RI.pending;
      RI.gpu = this.device.createBuffer({
        label: RI.label,
        size: uI(II.byteLength),
        usage: RI.usage
      }), TO(this.device, RI.gpu, 0, II, II.byteLength), RI.pending = null
    }
    return RI.gpu
  }
  gpuOffset(II) {
    var RI, sI;
    const WI = null !== (RI = null === (sI = this.buffers.get(II)) || void 0 === sI ? void 0 : sI.slot) && void 0 !== RI ? RI : -1;
    return WI < 0 ? 0 : WI
  }
  gpuEnd(II) {
    var RI, sI;
    const WI = this.buffers.get(II);
    return WI ? WI.slot >= 0 ? WI.slot + WI.size : null !== (RI = null === (sI = WI.gpu) || void 0 === sI ? void 0 : sI.size) && void 0 !== RI ? RI : 0 : 0
  }
  vertexInput(II, RI, sI) {
    var WI, QI, TI, eI;
    return null !== (WI = null !== (QI = sI && this.modelInput(sI, RI)) && void 0 !== QI ? QI : null === (TI = null !== (eI = this.yRI.get(II)) && void 0 !== eI ? eI : this.batchUploads.get(II)) || void 0 === TI ? void 0 : TI.inputs[RI]) && void 0 !== WI ? WI : null
  }
  modelInput(II, RI) {
    const sI = this.geometrySlot(II);
    let WI = sI.inputs.get(RI);
    if (void 0 === WI) {
      const QI = II.vertexAttributes.find((II => II.kind === RI));
      WI = QI ? new JR(this.modelKey(sI, QI.data, !1), QI.offset, QI.stride, QI.components, !1, QI.glType, QI.isNormalized) : null, sI.inputs.set(RI, WI)
    }
    return WI
  }
  modelIndex(II) {
    return II.indexData && this.modelKey(this.geometrySlot(II), II.indexData, !0)
  }
  geometrySlot(II) {
    var RI;
    let sI = II.gpu[rI.g.lite];
    if ((null === (RI = sI) || void 0 === RI ? void 0 : RI.epoch) !== this.epoch) {
      const RI = new Map,
        WI = () => {
          for (const II of RI.values()) this.bufferDeleted(II)
        },
        QI = II => {
          const sI = RI.get(II);
          sI && this.vertexBufferUpdated(sI, II)
        };
      sI = {
        keys: RI,
        inputs: new Map,
        release: WI,
        updated: QI,
        epoch: this.epoch
      }, II.gpu[rI.g.lite] = sI
    }
    return sI
  }
  modelKey(II, RI, sI) {
    let WI = II.keys.get(RI);
    if (!WI) {
      if (sI) {
        const II = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(II, RI, "model-indices"), WI = II
      } else WI = {
        capacity: 0
      }, this.vertexBufferCreated(WI, RI, !1, "model-vertices");
      II.keys.set(RI, WI)
    }
    return WI
  }
  indexFormat(II) {
    return II.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(II, RI) {
    --II.refs > 0 || (this.releaseTexture(II), hM(II.images), null !== RI && this.textures.delete(RI))
  }
  load(II, RI) {
    const {
      epoch: sI
    } = this, WI = RI.decoded = async function(II) {
      if ("cube" === II.kind) return async function(II) {
        if (6 !== II.length) throw new Error(`${II.length} files where six faces were expected`);
        const RI = await IO(II.map((II => hI(II)))),
          sI = RI[0].width;
        return IO(RI.map((async II => {
          if (II.width === sI && II.height === sI) return II;
          try {
            return await createImageBitmap(II, {
              ...PI,
              resizeWidth: sI,
              resizeHeight: sI
            })
          } finally {
            II.close()
          }
        })))
      }(II.files);
      if ("data" === II.kind && II.data) return [await createImageBitmap(new Blob([II.data]), PI)];
      return [await hI(OO(II))]
    }(II.source).then((II => {
      0 === RI.refs || sI !== this.epoch ? hM(II) : RI.images = II
    }));
    this.track(RI, OO(II.source), WI, (() => {
      RI.wanted && !RI.failed && RI.refs > 0 && this.upload(II, RI)
    }))
  }
  canvasUpdated(II, RI, sI) {
    const {
      state: WI
    } = this.textureSlot(II);
    WI.dynamicSource = {
      invertY: RI,
      premultiplied: sI
    }, WI.dynamic && this.pushDynamic(II.source, WI)
  }
  bindEngineTexture(II, RI) {
    this.handleBindings.set(II, RI)
  }
  async atlasArrays(II) {
    const {
      device: RI,
      epoch: sI
    } = this;
    let WI;
    try {
      WI = await RR(RI, II)
    } catch (TI) {
      if (sI === this.epoch) {
        if (!OR(RI)) throw TI;
        await new Promise((II => {
          this.rebindWaiters.push(II)
        }))
      }
      return this.atlasArrays(II)
    }
    if (WI.forEach(((RI, sI) => {
        this.atlasSources.has(RI) || this.atlasSources.set(RI, {
          sources: II,
          index: sI,
          stride: WI[0].layers
        })
      })), sI !== this.epoch) return WI;
    const QI = (0, uM.d)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const eI of WI) this.handleBindings.has(eI) || this.handleBindings.set(eI, {
      view: eI.texture.createView({
        dimension: "2d-array"
      }),
      sampler: QI
    });
    return WI
  }
  boundTexture(II) {
    const RI = this.handleBindings.get(II);
    if (RI) return RI;
    const sI = this.atlasSources.get(II);
    if (sI) return this.rebuildAtlas(II, sI), null;
    const WI = II;
    if (WI.released) return null;
    const QI = this.textureSlot(WI, !0),
      {
        state: TI
      } = QI;
    if (!TI.view && (TI.wanted = !0, TI.loading || TI.failed || this.upload(WI, TI), !TI.view)) return null;
    const eI = this.chosenSampler(WI, QI),
      gI = QI.bound;
    return gI && gI.view === TI.view && gI.sampler === eI ? gI : (QI.bound = {
      view: TI.view,
      sampler: eI
    }, QI.bound)
  }
  rebuildAtlas(II, RI) {
    let {
      sources: sI,
      index: WI,
      stride: QI
    } = RI;
    if (this.atlasRebuilds.has(II)) return;
    this.atlasRebuilds.add(II);
    const {
      epoch: TI
    } = this;
    this.atlasArrays(sI).then((RI => {
      RI[0].layers === QI && RI[WI] ? TI === this.epoch && this.handleBindings.set(II, this.handleBindings.get(RI[WI])) : console.error(`Lite: the new device splits the atlas ${yI(sI.urls[0])} into other arrays than its materials read`)
    }), (II => {
      console.error(`Lite: could not build the atlas ${yI(sI.urls[0])} again on a new device`, II)
    }))
  }
  textureLoaded(II) {
    var RI, sI;
    return null !== (RI = null === (sI = this.heldSlot(II)) || void 0 === sI ? void 0 : sI.state.decoded) && void 0 !== RI ? RI : null
  }
  textureFailed(II) {
    var RI;
    return !0 === (null === (RI = this.heldSlot(II)) || void 0 === RI ? void 0 : RI.state.failed)
  }
  heldSlot(II) {
    const RI = II.gpu[rI.g.lite];
    return (null === RI || void 0 === RI ? void 0 : RI.epoch) === this.epoch ? RI : void 0
  }
  chosenSampler(II, RI) {
    const {
      samplingMode: sI,
      wrapU: WI,
      wrapV: QI
    } = II.sampler, TI = RI.state.hasMips, eI = function(II, RI) {
      const {
        bilinear: sI,
        trilinear: WI
      } = rI.k;
      return !RI && II !== sI || 11 !== II && II !== WI && II !== sI ? 1 : 4
    }(sI, TI), gI = RI.sampler;
    if (gI && gI.samplingMode === sI && gI.hasMips === TI && gI.anisotropy === eI && gI.wrapU === WI && gI.wrapV === QI) return gI.sampler;
    const MI = this.samplerFor(sI, TI, eI, WI, QI);
    return RI.sampler = {
      samplingMode: sI,
      hasMips: TI,
      anisotropy: eI,
      wrapU: WI,
      wrapV: QI,
      sampler: MI
    }, MI
  }
  releaseTexture(II) {
    var RI, sI;
    II.view && (null === (sI = this.onDestroy) || void 0 === sI || sI.call(this, II.view));
    null === (RI = II.destroy) || void 0 === RI || RI.call(II)
  }
  textureSlot(II) {
    let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const sI = II.gpu[rI.g.lite];
    if ((null === sI || void 0 === sI ? void 0 : sI.epoch) === this.epoch) return sI;
    const WI = function(II) {
      let {
        source: RI,
        sampler: sI
      } = II;
      return "canvas" === RI.kind ? null : `${RI.kind}|${OO(RI)}|${sI.noMipmap}|${sI.samplingMode}|${sI.invertY}`
    }(II);
    let QI = null === WI ? void 0 : this.textures.get(WI);
    var TI;
    QI || (QI = {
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
      dynamicSource: null !== (TI = null === sI || void 0 === sI ? void 0 : sI.state.dynamicSource) && void 0 !== TI ? TI : null
    }, null !== WI && (this.textures.set(WI, QI), this.load(II, QI), RI && !sI && this.firstBindDecodes++));
    QI.refs++;
    const eI = QI,
      {
        epoch: gI
      } = this,
      MI = {
        state: QI,
        bound: null,
        sampler: null,
        release: () => {
          gI === this.epoch && this.releaseSlot(eI, WI)
        },
        epoch: gI
      };
    return II.gpu[rI.g.lite] = MI, MI
  }
  samplerFor(II, RI, sI, WI, QI) {
    const TI = `${II}|${RI}|${sI}|${WI}|${QI}`;
    let eI = this.samplers.get(TI);
    if (!eI) {
      const gI = {
        ...eO(II, RI, sI),
        addressModeU: gO(WI),
        addressModeV: gO(QI)
      };
      eI = (0, uM.d)(this.engine, gI), this.samplers.set(TI, eI)
    }
    return eI
  }
  upload(II, RI) {
    const {
      source: sI,
      sampler: WI
    } = II;
    RI.hasMips = !WI.noMipmap, "canvas" === sI.kind ? this.createDynamic(sI, RI) : "cube" === sI.kind ? this.uploadCube(RI, sI.luminance) : this.uploadImage(RI, !0 === WI.invertY, sI.url)
  }
  uploadImage(II, RI, sI) {
    const [WI] = II.images;
    II.images = null;
    const {
      epoch: QI
    } = this, TI = (0, NM.c)(this.engine, WI, {
      mipMaps: II.hasMips,
      invertY: RI,
      srgb: !1
    }).then((RI => {
      WI.close(), 0 !== II.refs && QI === this.epoch ? (II.view = RI.view, II.destroy = RI.texture.destroy.bind(RI.texture)) : RI.texture.destroy()
    }));
    this.track(II, sI, TI)
  }
  track(II, RI, sI, WI) {
    const {
      epoch: QI
    } = this;
    II.loading = !0, this.pending++, sI.catch((sI => {
      QI === this.epoch && (II.failed = !0, console.warn(`Lite: could not load texture ${yI(RI)}`, sI))
    })).finally((() => {
      QI === this.epoch && (II.loading = !1, this.pending--, null === WI || void 0 === WI || WI())
    }))
  }
  uploadCube(II, RI) {
    const sI = II.images;
    II.images = null;
    const WI = yM(this.engine, this.device, sI, (0, rI.y)(RI), II.hasMips);
    II.view = WI.createView({
      dimension: "cube"
    }), II.destroy = () => {
      WI.destroy()
    }
  }
  createDynamic(II, RI) {
    const {
      canvas: sI
    } = II, WI = (0, aM.d)(this.engine, Math.max(1, sI.width), Math.max(1, sI.height), {
      mipMaps: RI.hasMips,
      srgb: !1
    });
    RI.dynamic = WI, RI.view = WI.view, RI.destroy = () => {
      WI.texture.destroy()
    }, this.pushDynamic(II, RI)
  }
  pushDynamic(II, RI) {
    const sI = RI.dynamicSource,
      WI = RI.dynamic,
      {
        canvas: QI
      } = II;
    if (sI && WI && 0 !== QI.width && 0 !== QI.height) return QI.width !== WI.width || QI.height !== WI.height ? (this.releaseTexture(RI), RI.dynamic = null, RI.view = null, void this.createDynamic(II, RI)) : void(0, aM.h)(this.engine, WI, QI, {
      invertY: sI.invertY,
      premultiplyAlpha: sI.premultiplied
    })
  }
}

function OO(II) {
  return "cube" === II.kind ? II.rootUrl : "canvas" === II.kind ? "canvas" : II.url
}
const lO = new Uint8Array(4);
var AO = sI(41973);

function cO(II) {
  const RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  II._colorAttachment.storeOp = II._targetSignature._sampleCount > 1 ? RI : "store";
  const sI = II._renderPassDescriptor.depthStencilAttachment;
  sI && (sI.depthStoreOp = RI, sI.stencilStoreOp && (sI.stencilStoreOp = RI))
}
var zO = sI(40938),
  JO = sI(40463),
  qO = sI(40504),
  XO = sI(40539),
  wO = sI(43002);
const EO = new Float64Array([1, 1, 1]),
  kO = new Float64Array([0, 1, 0]),
  bO = new Float64Array(4),
  xO = new Float32Array(16),
  SO = new Float64Array(3),
  HO = new Float64Array(4);

function pO(II, RI, sI) {
  II.fov = RI.fov, II.near = RI.near, II.far = RI.far, II.renderWidth = sI.renderWidth, II.renderHeight = sI.renderHeight, (0, XO.q)(RI.holderRotation, 0, bO, 0), (0, XO.b)(EO, 0, bO, 0, RI.holderPosition, 0, xO);
  const WI = RI.eRI;
  SO[0] = WI[0], SO[1] = WI[1], SO[2] = WI[2] + 1;
  const QI = II.viewMatrix;
  (0, XO.h)(WI, SO, kO, QI), (0, XO.e)(QI, 0, QI), (0, XO.k)(QI, xO, 0, QI), (0, XO.e)(QI, 0, QI);
  const TI = II.worldMatrix;
  (0, XO.e)(QI, 0, TI), II.eye[0] = TI[12], II.eye[1] = TI[13], II.eye[2] = TI[14], HO[0] = II.fov, HO[1] = II.renderWidth / II.renderHeight, HO[2] = II.near, HO[3] = II.far, (0, XO.n)(HO, II.projectionMatrix), (0, XO.k)(QI, II.projectionMatrix, 0, II.viewProjectionMatrix), (0, wO.d)(II.viewProjectionMatrix, II.frustum)
}

function vO(II, RI) {
  let sI = II.frustumPlanes;
  sI || (sI = II.frustumPlanes = Array.from({
    length: 6
  }, (() => new zO.c(0, 0, 0, 0))));
  for (let WI = 0; WI < 6; WI++) {
    const II = sI[WI].normal;
    II._x = RI[4 * WI], II._y = RI[4 * WI + 1], II._z = RI[4 * WI + 2], II._isDirty = !0, sI[WI].d = RI[4 * WI + 3]
  }
}

function KO(II, RI) {
  const sI = RI.clearColor;
  II.clearColour[0] = sI.r, II.clearColour[1] = sI.g, II.clearColour[2] = sI.b, II.clearColour[3] = sI.a;
  const WI = RI.ambientColor;
  II.ambientColour[0] = WI.r, II.ambientColour[1] = WI.g, II.ambientColour[2] = WI.b, II.animationRatio = RI.animationRatio, II.frameId = RI.frameId, II.version++
}

function rO(II, RI) {
  (0, qO.D)(RI, II.skyLightColour, 0, II.ambientLightColour, 0), II.aQI.set(RI.aQI)
}

function dO(II) {
  const RI = II.model.view;
  return RI.animTick = (0, JO.h)(), RI.timeMs = performance.now(), KO(RI, II.Uq), II.dc.XJ && rO(RI, II), II.model.update(RI.frameId), RI
}

function jO(II) {
  const RI = II.Uq,
    {
      view: sI,
      TRI: WI
    } = II.model;
  return pO(sI, WI, RI.iJ()), RI.onBeforeRenderObservable.notifyObservers(RI), vO(RI, sI.frustum), RI.onBeforeCameraRenderObservable.notifyObservers(RI.activeCamera), dO(II)
}
var nO = sI(40606),
  ZO = sI(40982);

function LO(II) {
  var RI, sI;
  const WI = (0, vI.Y)(II);
  if (!WI || WI.diffuseTexture && (0, ZO.k)(II)) return null;
  const QI = null === (RI = (0, vI.r)(WI, HI.k.name)) || void 0 === RI ? void 0 : RI.state,
    TI = null === (sI = (0, vI.r)(WI, MM.d.name)) || void 0 === sI ? void 0 : sI.state,
    eI = new Float32Array(16);
  return function(II, RI, sI, WI, QI) {
    var TI, eI;
    const gI = bQ;
    QI.set(II.diffuseColor, gI.diffuse), QI[gI.diffuse + 3] = II.alpha, QI.set(II.ambientColor, gI.ambientAndCutoff), QI[gI.ambientAndCutoff + 3] = II.alphaCutOff, QI.set(II.emissiveColor, gI.emissiveAndLevel), QI[gI.emissiveAndLevel + 3] = null !== (TI = null === (eI = II.diffuseTexture) || void 0 === eI ? void 0 : eI.level) && void 0 !== TI ? TI : 1, QI[gI.anim + 3] = WI ? 1 : 0, null !== RI && void 0 !== RI && RI.animDataPerTex ? (QI[gI.anim + 1] = JO.e, QI[gI.anim + 2] = RI.animDataPerTex.length / 3 - 1) : sI && (QI[gI.anim + 1] = sI.numAnimStates, QI[gI.anim + 2] = sI.ticksPerAnimState)
  }(WI, QI, TI, (0, ZO.p)(II), eI), {
    model: WI,
    atlas: QI,
    texture: QI ? "atlas" : WI.diffuseTexture ? "single" : "none",
    animated: QI ? !!QI.animDataPerTex : !!TI,
    liquid: (0, ZO.n)(II),
    customRenderMat: (0, ZO.k)(II),
    uniformData: eI
  }
}
var CO = sI(4627);
class FO {
  constructor(II) {
    this.units = II, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var II;
    this.buffer.destroy(), null === (II = this.twin) || void 0 === II || II.destroy()
  }
}
class iO {
  constructor(II, RI) {
    this.arena = II, this.AX = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.AX = new RO(RI);
    const sI = new FO(RI);
    sI.buffer = this.createBuffer(sI, !1), this.backings.push(sI), this.refresh()
  }
  get capacity() {
    return this.AX.capacity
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
    let II = 0;
    for (const RI of this.backings) II += RI.units * (this.arena.unitBytes + (RI.twin ? this.arena.twinUnitBytes : 0));
    return II
  }
  holds(II) {
    return II.start + II.length <= this.usable
  }
  bindable(II) {
    return !II || !!this.twin
  }
  draws(II, RI) {
    return this.holds(II) && this.bindable(RI)
  }
  lost(II) {
    return this.dropped || II.start + II.length > this.capacity
  }
  write(II, RI) {
    const {
      device: sI,
      unitBytes: WI
    } = this.arena;
    for (const QI of this.backings) {
      const TI = (QI.units - II.start) * WI;
      TI > 0 && sI.queue.writeBuffer(QI.buffer, II.start * WI, RI, 0, Math.min(RI.byteLength, TI))
    }
  }
  writeLight(II, RI) {
    const {
      device: sI,
      twinUnitBytes: WI,
      verticesPerUnit: QI
    } = this.arena, {
      light: TI,
      count: eI
    } = this.arena.twinLight(RI, Math.min(RI.length, II.length * QI));
    for (const gI of this.backings) {
      gI.twin || (gI.twin = this.createBuffer(gI, !0));
      const RI = (gI.units - II.start) * QI;
      RI > 0 && sI.queue.writeBuffer(gI.twin, II.start * WI, TI, 0, Math.min(eI, RI))
    }
  }
  grow(II) {
    this.arena.assertNotDrawing();
    const {
      device: RI,
      unitBytes: sI,
      label: WI
    } = this.arena, QI = this.backings[this.backings.length - 1], TI = new FO(II), eI = RI.createCommandEncoder({
      label: `${WI}-grow`
    });
    TI.buffer = this.createBuffer(TI, !1), eI.copyBufferToBuffer(QI.buffer, 0, TI.buffer, 0, QI.units * sI), QI.twin && (TI.twin = this.createBuffer(TI, !0), eI.copyBufferToBuffer(QI.twin, 0, TI.twin, 0, QI.units * this.arena.twinUnitBytes)), RI.queue.submit([eI.finish()]), this.backings.push(TI), this.AX.grow(II)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const II of this.backings) II.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(II, RI) {
    const {
      device: sI,
      unitBytes: WI,
      twinUnitBytes: QI,
      usage: TI,
      label: eI
    } = this.arena;
    sI.pushErrorScope("out-of-memory");
    const gI = sI.createBuffer({
      label: RI ? `${eI}-light` : eI,
      size: II.units * (RI ? QI : WI),
      usage: (RI ? this.arena.twinUsage : TI) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, sI.popErrorScope().then((sI => {
      this.arena.awaitingVerdict--, this.settle(II, RI, !sI, !0)
    }), (sI => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${eI} buffer, taken as failed: ${String(sI)}`), this.settle(II, RI, !1, !1)
    })), gI
  }
  settle(II, RI, sI, WI) {
    const QI = this.backings.indexOf(II);
    if (!(this.dropped || QI < 0)) {
      if (!sI) {
        if (WI && this.arena.ranOutOfMemory(II.units, II.units * (RI ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === QI) return void this.drop();
        for (const II of this.backings.splice(QI)) II.destroy();
        return this.AX.truncate(this.backings[QI - 1].units), this.growable = !1, void this.promote()
      }
      RI ? II.twinReady = !0 : (II.bufferReady = !0, this.arena.allocatedBuffer(II.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: II
    } = this;
    let RI = 0;
    for (; RI + 1 < II.length && II[RI].ready && II[RI + 1].ready;) RI++;
    for (const sI of II.splice(0, RI)) sI.destroy();
    this.refresh()
  }
  refresh() {
    const II = this.backings[0];
    this.buffer = II.buffer, this.twin = II.twinReady ? II.twin : null, this.usable = !this.dropped && II.bufferReady ? II.units : 0
  }
}
class mO {
  constructor(II, RI, sI, WI) {
    let {
      verticesPerUnit: QI = 1,
      twinUsage: TI = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = II, this.unitBytes = RI, this.usage = sI, this.label = WI, this.pages = [], this.pA = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, ZR.d)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), RI % 4 !== 0) throw new Error(`${WI}: ${RI}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = QI, this.twinUsage = TI, this.twinValueBytes = QI > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * QI
  }
  twinLight(II, RI) {
    if (4 === this.twinValueBytes) return this.widened.length < RI && (this.widened = new Float32Array(Math.max(RI, 2 * this.widened.length))), this.widened.set(II.subarray(0, RI)), {
      light: this.widened,
      count: RI
    };
    const sI = RI % this.verticesPerUnit;
    if (0 === sI) return {
      light: II,
      count: RI
    };
    const WI = RI - sI + this.verticesPerUnit;
    return this.padded.length < WI && (this.padded = new Uint16Array(Math.max(WI, 2 * this.padded.length))), this.padded.set(II.subarray(0, RI)), this.padded.fill(0, RI, WI), {
      light: this.padded,
      count: WI
    }
  }
  allocate(II) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), II > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const QI of this.pages) {
      const RI = QI.AX.allocate(II);
      if (RI >= 0) return {
        page: QI,
        start: RI,
        length: II
      }
    }
    const RI = this.pages[this.pages.length - 1];
    if (null !== RI && void 0 !== RI && RI.canGrow) {
      const sI = Math.min(this.ceiling, Math.max(2 * RI.capacity, RI.capacity + II));
      if (sI - RI.capacity >= II) return RI.grow(sI), {
        page: RI,
        start: RI.AX.allocate(II),
        length: II
      }
    }
    RI && RI !== this.pages[0] && 0 === RI.AX.used && RI.drop();
    const sI = Math.floor(1048576 / this.unitBytes),
      WI = new iO(this, Math.max(II, Math.min(this.ceiling, sI)));
    return this.pages.push(WI), {
      page: WI,
      start: WI.AX.allocate(II),
      length: II
    }
  }
  free(II) {
    this.assertNotDrawing(), II.page.AX.free(II.start, II.length), this.dropIfEmpty(II.page)
  }
  reallocate(II, RI, sI) {
    if (this.assertNotDrawing(), !II.page.draws(II, sI)) {
      this.free(II);
      const sI = this.allocate(RI);
      return sI && {
        range: sI,
        gA: !1
      }
    }
    if (II.page.AX.free(II.start, II.length), RI <= this.limit)
      for (const QI of this.pages) {
        const WI = QI.bindable(sI) ? QI.AX.allocate(RI, QI.usable) : -1;
        if (WI >= 0) return this.dropIfEmpty(II.page), {
          range: {
            page: QI,
            start: WI,
            length: RI
          },
          gA: !1
        }
      }
    II.page.AX.take(II.start, II.length);
    const WI = this.allocate(RI);
    return !WI || WI.page.draws(WI, sI) ? (this.free(II), WI && {
      range: WI,
      gA: !1
    }) : {
      range: WI,
      gA: !0
    }
  }
  dropIfEmpty(II) {
    0 === II.AX.used && II !== this.pages[0] && II !== this.pages[this.pages.length - 1] && II.drop()
  }
  retire() {
    for (const II of this.pages) II.retire()
  }
  remove(II) {
    const RI = this.pages.indexOf(II);
    RI >= 0 && this.pages.splice(RI, 1)
  }
  ranOutOfMemory(II, RI) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${RI}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, II), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, II) / 2));
    const sI = performance.now();
    sI >= this.shortageUntil && (this.forgetFailedAt = sI + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = sI + 1e3)
  }
  allocatedBuffer(II) {
    II >= this.failed && (this.failed = 1 / 0);
    const RI = Math.min(2 * II, Math.floor((II + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, RI))
  }
  stats() {
    let II = 0,
      RI = 0,
      sI = 0,
      WI = 0;
    for (const QI of this.pages) II += QI.capacity, RI += QI.AX.used, sI += QI.hasTwin ? QI.capacity * this.twinUnitBytes : 0, WI += QI.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: II * this.unitBytes,
      usedBytes: RI * this.unitBytes,
      twinBytes: sI,
      allocatedBytes: WI
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: II,
      maxStorageBufferBindingSize: RI
    } = this.device.limits;
    let sI = Math.floor(Math.min(67108864, II) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (sI = Math.min(sI, Math.floor(RI / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (sI = Math.min(sI, Math.floor(RI / this.twinUnitBytes))), sI
  }
}
const VO = 16383;

function DO(II, RI, sI, WI, QI) {
  let TI = 0;
  for (let eI = sI; eI < WI; eI += VO) II.drawIndexed(6 * Math.min(VO, WI - eI), 1, 0, RI + 4 * eI, QI), TI++;
  return TI
}
class BO {
  constructor(II, RI) {
    this.recordsGroup = RI, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const sI = rs.e.strideWithoutAtlas;
    this.vertexArena = new mO(II, sI, GPUBufferUsage.VERTEX, `terrain-vertices-${sI}`), this.quadArena = new mO(II, nO.c, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const WI = (0, ds.e)(new Uint16Array(98298), VO);
    this.quadPattern = II.createBuffer({
      label: "terrain-quad-pattern",
      size: WI.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), II.queue.writeBuffer(this.quadPattern, 0, WI)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(II, RI, sI, WI, QI) {
    const TI = RI.packedVertices,
      eI = TI ? this.quadArena : this.vertexArena,
      gI = TI ? sI : WI,
      MI = II.vertices;
    let OI;
    if (MI && MI.page.arena === eI) OI = eI.reallocate(MI, gI, QI);
    else {
      const II = eI.allocate(gI),
        RI = !!II && !!MI && MI.page.draws(MI, QI) && !II.page.draws(II, QI);
      !RI && MI && MI.page.arena.free(MI), OI = II && {
        range: II,
        gA: RI
      }
    }
    if (!OI) return II.vertices = null, II.lit = !1, "tooBig";
    const {
      range: lI
    } = OI, AI = TI ? new Uint8Array(TI.buffer, TI.byteOffset, TI.byteLength) : new Uint8Array(RI.vertices);
    return lI.page.write(lI, AI), OI.gA ? lI : (II.vertices = lI, II.lit = !1, "placed")
  }
  setLight(II, RI) {
    const {
      vertices: sI
    } = II;
    sI && 0 !== RI.length && sI.page.live && (RI.length < II.vertexCount ? sI.page.arena.warnOnce("shortLight", `a part's ${RI.length} light values are fewer than its ${II.vertexCount} vertices, so its light is left as it was`) : (sI.page.writeLight(sI, RI), II.lit = !0))
  }
  lightFullSky(II, RI) {
    this.fullSky.length < RI && (this.fullSky = new Uint16Array(Math.max(RI, 4096)).fill(CO.i));
    for (const sI of II) {
      const II = sI.vertices;
      II.page.live && (II.page.writeLight(II, this.fullSky), sI.lit = !0)
    }
  }
  backed(II) {
    const {
      vertices: RI
    } = II;
    return !!RI && RI.page.holds(RI)
  }
  lost(II) {
    const {
      vertices: RI
    } = II;
    return !!RI && RI.page.lost(RI)
  }
  release(II) {
    II.vertices && II.vertices.page.arena.free(II.vertices), II.vertices = null, II.lit = !1
  }
  setDrawing(II) {
    this.forgetBound()
  }
  draw(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RI.faceCount;
    const TI = RI.vertices,
      eI = TI.page,
      gI = sI ? eI.twin : null;
    if (!eI.holds(TI) || sI && !gI) return 0;
    const {
      verticesPerUnit: MI
    } = eI.arena;
    let OI = TI.start * MI;
    this.boundPattern || (II.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const lI = WI + QI;
    if (MI > 1) return eI.buffer === this.boundRecords && gI === this.boundRecordsLight || (II.setBindGroup(1, this.recordsGroup(eI.buffer, gI)), this.boundRecords = eI.buffer, this.boundRecordsLight = gI), DO(II, OI, WI, lI, RI.slot);
    eI.buffer !== this.boundVertices && (II.setVertexBuffer(0, eI.buffer), this.boundVertices = eI.buffer), gI && gI !== this.boundLight && (II.setVertexBuffer(1, gI), this.boundLight = gI);
    const AI = RI.faceCount;
    return lI <= AI ? DO(II, OI, WI, lI, RI.slot) : DO(II, OI, WI, AI, RI.slot) + DO(II, OI, Math.max(WI, AI) - AI, lI - AI, RI.slot)
  }
  get buffersAwaitingVerdict() {
    let II = 0;
    for (const RI of this.arenas()) II += RI.awaitingVerdict;
    return II
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class tO {
  constructor(II, RI, sI, WI) {
    this.device = II, this.splitBefore = RI, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = II.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const QI = II.createShaderModule({
      label: "scene-depth-copy",
      code: (TI = sI._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${TI?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var TI;
    II.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: QI,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: QI,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((II => {
      this.pipeline = II, this.building = !1
    }), (II => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", II)
    })), sI._executeWithTransmission = () => this.execute(sI, WI)
  }
  get compiling() {
    return this.building
  }
  setWanted(II) {
    this.wanted = II
  }
  setPlanes(II, RI) {
    II === this.near && RI === this.far || (this.near = II, this.far = RI, this.unproject[0] = II / (RI - II), this.unproject[1] = RI * II / (RI - II), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var II, RI;
    return null !== (II = null === (RI = this.copy) || void 0 === RI ? void 0 : RI.view) && void 0 !== II ? II : null
  }
  execute(II, RI) {
    var sI;
    null === (sI = this.retired) || void 0 === sI || sI.destroy(), this.retired = null;
    const WI = SR(RI),
      QI = II._transparentBindings,
      TI = this.wanted && this.pipeline ? this.splitIndex(QI) : -1,
      eI = II._colorAttachment,
      gI = eI.resolveTarget;
    TI >= 0 && (eI.resolveTarget = void 0, cO(II, !0));
    let MI = WI.beginRenderPass(II._renderPassDescriptor);
    MI.setBindGroup(0, II._sceneBG);
    let OI = this.drawList(MI, RI, II._opaqueBindings, 0, II._opaqueBindings.length);
    if (OI += this.drawList(MI, RI, II._directBindings, 0, II._directBindings.length), OI += this.drawList(MI, RI, QI, 0, TI >= 0 ? TI : QI.length), MI.end(), TI < 0) return OI;
    cO(II);
    const lI = II._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: AI,
        stencilLoadOp: cI
      } = lI,
      zI = eI.loadOp;
    eI.resolveTarget = gI;
    try {
      this.copyDepth(WI, II), eI.loadOp = "load", lI.depthLoadOp = "load", cI && (lI.stencilLoadOp = "load"), MI = WI.beginRenderPass(II._renderPassDescriptor), MI.setBindGroup(0, II._sceneBG), OI += this.drawList(MI, RI, QI, TI, QI.length), MI.end()
    } finally {
      eI.loadOp = zI, lI.depthLoadOp = AI, lI.stencilLoadOp = cI
    }
    return OI
  }
  splitIndex(II) {
    for (let RI = 0; RI < II.length; RI++)
      if (II[RI].renderable === this.splitBefore) return RI;
    return -1
  }
  drawList(II, RI, sI, WI, QI) {
    let TI = null,
      eI = 0;
    for (let gI = WI; gI < QI; gI++) {
      const WI = sI[gI],
        QI = WI.renderable.mesh;
      QI && !1 === QI.visible || (WI.pipeline !== TI && (II.setPipeline(WI.pipeline), TI = WI.pipeline), eI += WI.draw(II, RI))
    }
    return eI
  }
  copyDepth(II, RI) {
    var sI, WI;
    const QI = (null !== (sI = RI._config.depth) && void 0 !== sI ? sI : RI._config.rt)._depthTexture,
      TI = (null === (WI = this.copy) || void 0 === WI ? void 0 : WI.source) === QI ? this.copy : this.remakeCopy(QI),
      eI = II.beginRenderPass(TI.pass);
    eI.setPipeline(this.pipeline), eI.setBindGroup(0, TI.bindGroup), eI.draw(3), eI.end()
  }
  remakeCopy(II) {
    var RI, sI;
    this.retired = null !== (RI = null === (sI = this.copy) || void 0 === sI ? void 0 : sI.texture) && void 0 !== RI ? RI : null;
    const WI = this.device.createTexture({
        label: "scene-depth",
        size: [II.width, II.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      QI = WI.createView(),
      TI = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: II.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      eI = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: QI,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: II,
      texture: WI,
      view: QI,
      bindGroup: TI,
      pass: eI
    }, this.copy
  }
}
const fO = "rgba8unorm";

function YO(II) {
  return II ? 15 : 1
}
class UO {
  constructor(II, RI, sI, WI) {
    this.device = II, this.terrain = WI, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = RI._targetSignature._sampleCount > 1, this.cameraBuffer = II.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = II.createBindGroupLayout({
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
    const QI = II.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = II.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: QI,
      entries: []
    });
    const TI = II.createShaderModule({
      label: "sun-shadow-mask",
      code: (eI = this.edge, `${(0,CR.H)()}${fW({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${eI?dW:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${YO(eI)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${eI?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var eI;
    II.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: II.createPipelineLayout({
        bindGroupLayouts: [this.layout, QI, QI, dg(II, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: TI,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: TI,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((II => {
      this.pipeline = II, this.building = !1
    }), (II => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", II)
    }));
    const gI = RI._executeWithTransmission;
    RI._executeWithTransmission = II => this.execute(RI, sI, (() => gI ? gI(II) : function(II, RI) {
      const sI = SR(RI).beginRenderPass(II._renderPassDescriptor);
      sI.setBindGroup(0, II._sceneBG);
      let WI = GO(sI, RI, II._opaqueBindings);
      return WI += GO(sI, RI, II._directBindings), WI += GO(sI, RI, II._transparentBindings), sI.end(), WI
    }(RI, sI)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var II, RI;
    return null !== (II = null === (RI = this.targets) || void 0 === RI ? void 0 : RI.maskView) && void 0 !== II ? II : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(II) {
    ! function(II, RI) {
      const sI = II.worldMatrix,
        WI = II.projectionMatrix,
        QI = 1 / WI[0],
        TI = 1 / WI[5],
        eI = II.far * II.near / (II.far - II.near);
      RI[0] = II.eye[0], RI[1] = II.eye[1], RI[2] = II.eye[2], RI[3] = 2 ** -23 / eI, RI[4] = sI[0] * QI, RI[5] = sI[1] * QI, RI[6] = sI[2] * QI, RI[7] = eI, RI[8] = sI[4] * TI, RI[9] = sI[5] * TI, RI[10] = sI[6] * TI, RI[11] = II.near / (II.far - II.near), RI[12] = sI[8], RI[13] = sI[9], RI[14] = sI[10], RI[15] = 0
    }(II, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(II, RI, sI) {
    if (this.retire(), !this.terrain.readsMask) return sI();
    const WI = this.targetsFor(II),
      QI = SR(RI),
      TI = II._renderPassDescriptor.depthStencilAttachment;
    this.edge || (WI.prepass.depthStencilAttachment.view = TI.view);
    const eI = this.terrain.drawPrepass(QI, WI.prepass, II._sceneBG);
    if (0 === eI) return sI();
    if (this.trace(QI, WI), this.edge) return eI + 1 + sI();
    const {
      depthLoadOp: gI,
      stencilLoadOp: MI
    } = TI;
    TI.depthLoadOp = "load", MI && (TI.stencilLoadOp = "load");
    try {
      return eI + 1 + sI()
    } finally {
      TI.depthLoadOp = gI, TI.stencilLoadOp = MI
    }
  }
  trace(II, RI) {
    const sI = this.terrain.sunShadowGroup(),
      WI = II.beginRenderPass(RI.trace);
    this.pipeline && sI && (WI.setPipeline(this.pipeline), WI.setBindGroup(0, RI.bindGroup), WI.setBindGroup(1, this.empty), WI.setBindGroup(2, this.empty), WI.setBindGroup(3, sI), WI.draw(3)), WI.end()
  }
  retire() {
    const II = this.retired;
    var RI;
    II && (II.mask.destroy(), II.normals.destroy(), null === (RI = II.depth) || void 0 === RI || RI.destroy(), this.retired = null)
  }
  targetsFor(II) {
    var RI, sI;
    const WI = (null !== (RI = II._config.depth) && void 0 !== RI ? RI : II._config.rt)._depthTexture;
    return (null === (sI = this.targets) || void 0 === sI ? void 0 : sI.source) === WI ? this.targets : this.remake(II, WI)
  }
  remake(II, RI) {
    var sI;
    this.retired = this.targets;
    const WI = [RI.width, RI.height],
      QI = this.device.createTexture({
        label: "sun-shadow-mask",
        size: WI,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      TI = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: WI,
        format: fO,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      eI = null !== (sI = II._targetSignature._depthStencilFormat) && void 0 !== sI ? sI : RI.format,
      gI = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: WI,
        format: eI,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      MI = II._renderPassDescriptor.depthStencilAttachment,
      OI = eI.includes("stencil"),
      lI = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: TI.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: gI ? gI.createView() : MI.view,
          depthClearValue: MI.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...OI ? {
            stencilClearValue: MI.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      AI = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== gI && void 0 !== gI ? gI : RI).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: TI.createView()
        }]
      }),
      cI = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: QI.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [YO(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: RI,
      mask: QI,
      maskView: QI.createView(),
      normals: TI,
      depth: gI,
      bindGroup: AI,
      prepass: lI,
      trace: cI
    }, this.targets
  }
}

function GO(II, RI, sI) {
  let WI = null,
    QI = 0;
  for (const TI of sI) {
    const sI = TI.renderable.mesh;
    sI && !1 === sI.visible || (TI.pipeline !== WI && (II.setPipeline(TI.pipeline), WI = TI.pipeline), QI += TI.draw(II, RI))
  }
  return QI
}
const uO = 6e4,
  NO = {
    status: "ok"
  },
  aO = {
    status: "skipped"
  };
async function oO(II, RI) {
  const {
    isCancelled: sI
  } = II;
  if (sI()) return {
    status: "AI"
  };
  const {
    target: WI
  } = RI;
  if (!WI) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const QI = [],
    TI = Promise.all(Array.from(new Set(II.materials), (async sI => {
      QI.push(await async function(II, RI, sI, WI) {
        const QI = {
          lighting: II.lighting,
          dirLightCount: Math.min(II.dirLightCount, 4),
          XJ: II.runtime
        };
        try {
          const TI = RI.material(WI);
          return TI && wQ(RI.programKey(TI, !1, QI)) ? (await TI.ready, II.isCancelled() ? NO : TI.bindGroupLayout ? await async function(II, RI, sI, WI) {
            const {
              device: QI
            } = II;
            let TI, eI;
            QI.pushErrorScope("validation");
            try {
              TI = II.pipelineBuild(RI, sI, WI)
            } finally {
              eI = QI.popErrorScope().catch((() => null))
            }
            const [gI, MI] = await Promise.all([eI, TI.built.then((() => null), (II => null !== II && void 0 !== II ? II : new Error("pipeline failed")))]);
            if (!gI && !MI) return NO;
            const OI = await PO(TI.module),
              lI = OI.length > 0 ? OI.map((II => `${TI.name} ${II.lineNum}:${II.linePos}: ${II.message}`)).join("\n") : `${TI.name}: ${yO(null!==MI&&void 0!==MI?MI:gI)}`;
            return {
              status: "failed",
              material: RI.model.name,
              message: lI
            }
          }(RI, TI, RI.programKey(TI, "none" !== TI.texture, QI), sI): (console.warn(`Shader pack: skipped the compile check for "${WI.name}", whose textures failed to load`), aO)) : NO
        } catch (TI) {
          return {
            status: "failed",
            material: WI.name,
            message: yO(TI)
          }
        }
      }(II, RI, WI, sI))
    }))),
    eI = function(II, RI) {
      let sI, WI, QI = !1;
      const TI = new Promise((TI => {
        var eI;
        sI = setTimeout((() => {
          TI("timeout")
        }), null !== (eI = RI.timeoutMs) && void 0 !== eI ? eI : uO), WI = setInterval((() => {
          RI.isCancelled() && TI("AI")
        }), 50), II.lost.then((() => {
          QI = !0, TI("lost")
        }))
      }));
      return {
        signal: TI,
        lost: () => QI,
        dispose: () => {
          clearTimeout(sI), clearInterval(WI)
        }
      }
    }(RI.device, II);
  let gI;
  try {
    gI = await Promise.race([TI.then((() => "done")), eI.signal])
  } finally {
    eI.dispose()
  }
  if ("AI" === gI || sI()) return {
    status: "AI"
  };
  const MI = QI.find((II => "failed" === II.status));
  return MI && "lost" !== gI && !eI.lost() && await new Promise((II => {
    setTimeout(II, 0)
  })), "lost" === gI || eI.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : MI ? {
    status: "failed",
    failure: {
      material: MI.material,
      message: MI.message
    }
  } : "timeout" === gI ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(OI=II.timeoutMs)&&void 0!==OI?OI:uO)/1e3} s`), {
    status: "skipped"
  }) : QI.some((II => "skipped" === II.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var OI
}
async function PO(II) {
  if (!II) return [];
  try {
    return (await II.getCompilationInfo()).messages.filter((II => "error" === II.type))
  } catch {
    return []
  }
}

function yO(II) {
  var RI;
  return null !== (RI = null === II || void 0 === II ? void 0 : II.message) && void 0 !== RI ? RI : String(II)
}

function hO(II, RI, sI, WI, QI) {
  wQ(RI) ? PO(WI).then((RI => {
    const [WI] = RI;
    lR(II, "terrain", sI, QI, WI ? `${WI.lineNum}:${WI.linePos} error: ${WI.message}` : null)
  })) : lR(II, "terrain", sI, QI)
}
var Il = sI(40614),
  Rl = sI(40621),
  sl = sI(40634),
  Wl = sI(4613);

function Ql(II, RI, sI, WI, QI) {
  const TI = Math.hypot(sI[0], sI[1], sI[2]);
  if (!(TI > 0)) return;
  const eI = [sI[0] / TI, sI[1] / TI, sI[2] / TI],
    gI = [Math.floor(RI[0]), Math.floor(RI[1]), Math.floor(RI[2])],
    MI = [0, 0, 0],
    OI = [1 / 0, 1 / 0, 1 / 0],
    lI = [1 / 0, 1 / 0, 1 / 0];
  for (let zI = 0; zI < 3; zI++) eI[zI] > 0 ? (MI[zI] = 1, OI[zI] = (gI[zI] + 1 - RI[zI]) / eI[zI], lI[zI] = 1 / eI[zI]) : eI[zI] < 0 && (MI[zI] = -1, OI[zI] = (gI[zI] - RI[zI]) / eI[zI], lI[zI] = -1 / eI[zI]);
  const {
    kA: AI
  } = II;
  let cI = II.RII(gI[0], gI[1], gI[2]);
  for (;;) {
    const RI = OI[0] < OI[1] ? OI[0] < OI[2] ? 0 : 2 : OI[1] < OI[2] ? 1 : 2;
    if (OI[RI] > WI) return;
    const sI = MI[RI] > 0 ? gI[RI] + 1 : gI[RI];
    gI[RI] += MI[RI], OI[RI] += lI[RI];
    const TI = II.RII(gI[0], gI[1], gI[2]),
      eI = TI !== cI && !(II.opaque[cI] && II.opaque[TI]);
    if (eI) {
      const WI = [gI[0], gI[1], gI[2]];
      WI[RI] = sI;
      const TI = Math.floor(WI[0] / AI),
        eI = Math.floor(WI[1] / AI),
        MI = Math.floor(WI[2] / AI);
      !II.isDrawn(TI, eI, MI) && II.hasParts(TI, eI, MI) && QI.add(`${TI},${eI},${MI}`)
    }
    if (eI && II.occluders[TI]) return;
    cI = TI
  }
}

function Tl(II, RI) {
  return II.group - RI.group || II.nearest - RI.nearest
}
class el {
  constructor(II, RI) {
    this.device = II, this.yE = RI, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var II;
    const RI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.next++;
    if (8 * RI >= this.data.length) {
      const II = new Float32Array(2 * this.data.length);
      II.set(this.data), this.data = II, this.words = new Uint32Array(II.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.yE()
    }
    return RI
  }
  release(II) {
    this.free.push(II)
  }
  set(II, RI, sI, WI, QI) {
    const TI = 8 * II + rQ;
    this.data[TI] = RI, this.data[TI + 1] = sI, this.data[TI + 2] = WI, this.setVisibility(II, QI)
  }
  setVisibility(II, RI) {
    this.data[8 * II + dQ] = RI, this.markDirty(II, II)
  }
  setFaces(II, RI, sI) {
    const WI = 8 * II;
    this.words[WI + jQ] = RI, this.words[WI + nQ] = sI, this.markDirty(II, II)
  }
  markDirty(II, RI) {
    this.dirtyMin = Math.min(this.dirtyMin, II), this.dirtyMax = Math.max(this.dirtyMax, RI)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const gl = KQ,
  Ml = !0;
const Ol = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: gl.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  ll = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class Al {
  constructor(II) {
    this.device = II, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(kQ), this.dirLightUniforms = this.frameUniforms.subarray(EQ.dirLights, EQ.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, ZR.d)(), this.faceGroups = !0, this.visibilityGraph = Ml, this.visCull = Ml, this.visCheck = !1, this.visCullMinDistance = sl.c, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new ql, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.XJ = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new BO(II, ((II, RI) => this.recordsGroup(II, RI))), this.slots = new el(II, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = HR(II), this.frameLayout = II.createBindGroupLayout({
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
    }), this.frameBuffer = II.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = II.createSampler({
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
      bind: (II, RI) => this.createBinding(this.opaqueRenderable, RI, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (II, RI) => this.createBinding(this.transparentRenderable, RI, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(II, RI) {
    this.sceneDepth = new tO(this.device, this.transparentRenderable, II, RI)
  }
  createFrameBindGroup() {
    let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== II && void 0 !== II ? II : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== RI && void 0 !== RI ? RI : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(II, RI) {
    const sI = null !== RI && void 0 !== RI ? RI : II;
    let WI = this.recordsGroups.get(sI);
    return WI || (WI = this.createFrameBindGroup(II, RI), this.recordsGroups.set(sI, WI)), WI
  }
  setChunkMesh(II, RI, sI) {
    var WI;
    let QI = this.chunks.get(II);
    QI ? (this.dropPending(QI), this.remeshOwed.delete(QI)) : (QI = {
      mesh: II,
      slot: this.slots.allocate(),
      origin: [sI[0], sI[1], sI[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: II.visibility,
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
    }, this.chunks.set(II, QI), this.writeSlot(QI));
    const TI = (0, nO.e)(RI),
      eI = {
        material: II.material ? this.materialFor(II.material) : null,
        packed: !!RI.packedVertices,
        vertexCount: TI,
        faceCount: TI / 4,
        faceGroups: null !== (WI = RI.faceGroups) && void 0 !== WI ? WI : null
      };
    if (0 === eI.faceCount) return this.geometry.release(QI), void this.setShape(QI, eI);
    const gI = this.geometry.replace(QI, RI, eI.faceCount, TI, this.lighting);
    if ("tooBig" === gI) return this.setShape(QI, eI), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${QI.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === gI ? (QI.pendingLosses = 0, this.setShape(QI, eI), this.setFaces(QI)) : this.pending.set(QI, {
      ...eI,
      slot: QI.slot,
      vertices: gI,
      lit: !1
    }), RI.kJ && this.setChunkMeshLight(II, RI.kJ)
  }
  setChunkMeshLight(II, RI) {
    const sI = this.chunks.get(II);
    var WI;
    sI && this.geometry.setLight(null !== (WI = this.pending.get(sI)) && void 0 !== WI ? WI : sI, RI)
  }
  setShape(II, RI) {
    II.material = RI.material, II.packed = RI.packed, II.vertexCount = RI.vertexCount, II.faceCount = RI.faceCount;
    const {
      faceGroups: sI
    } = RI;
    if (II.faceGroups = sI, sI) {
      const RI = Il.n;
      II.planePX = sI[RI], II.planeNX = sI[RI + 1], II.planePY = sI[RI + 2], II.planeNY = sI[RI + 3], II.planePZ = sI[RI + 4], II.planeNZ = sI[RI + 5]
    }
    this.drawWhole(II)
  }
  setFaces(II) {
    II.packed && this.slots.setFaces(II.slot, II.vertices.start + II.faceCount, II.faceCount)
  }
  dropPending(II) {
    const RI = this.pending.get(II);
    RI && (this.geometry.release(RI), this.pending.delete(II))
  }
  settlePending(II, RI) {
    const sI = RI.vertices,
      {
        page: WI
      } = sI;
    WI.lost(sI) ? (this.dropPending(II), this.remeshOwed.add(II)) : WI.draws(sI, this.lighting) ? (II.pendingLosses = 0, this.geometry.release(II), this.pending.delete(II), this.setShape(II, RI), II.vertices = sI, II.lit = RI.lit, this.setFaces(II)) : this.lighting && !RI.lit && this.geometry.lightFullSky([RI], RI.vertexCount)
  }
  drawStats() {
    let II = this.transparent.length;
    for (const RI of this.opaqueBatches) II += RI.meshes.length;
    return {
      drawn: II,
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
  removeChunkMesh(II) {
    const RI = this.chunks.get(II);
    RI && (this.dropPending(RI), this.remeshOwed.delete(RI), this.geometry.release(RI), this.slots.release(RI.slot), this.chunks.delete(II))
  }
  remeshLost(II, RI) {
    this.geometry.release(RI), this.remesh(II, RI, RI.lostRemeshes++)
  }
  remesh(II, RI, sI) {
    RI.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** sI);
    const WI = II.FA,
      [QI, TI, eI] = WI.YTI(RI.origin[0], RI.origin[1], RI.origin[2]),
      gI = WI.Sq.Hq(QI, TI, eI);
    gI && (gI.bq = !0, gI.vq = !0, WI.xq(gI, !1))
  }
  chooseFaceRanges(II, RI, sI) {
    const WI = this.faceRanges;
    II.faceMask = sI, II.rangeCount = (0, Rl.m)(RI, sI, WI), II.first0 = WI[0], II.count0 = WI[1], II.first1 = WI[2], II.count1 = WI[3]
  }
  drawWhole(II) {
    II.faceMask = -1, II.faceEpoch = -1, II.rangeCount = 1, II.first0 = 0, II.count0 = II.faceCount
  }
  writeSlot(II) {
    const [RI, sI, WI] = this.originOffset;
    this.slots.set(II.slot, II.origin[0] - RI, II.origin[1] - sI, II.origin[2] - WI, II.visibility)
  }
  materialFor(II) {
    const RI = this.materials.get(II);
    if (RI) return RI;
    const sI = LO(II);
    if (!sI) return this.warnOnce(`material:${II.name}`, `Lite terrain cannot draw material "${II.name}"; its chunks are skipped.`), null;
    const {
      model: WI,
      atlas: QI,
      texture: TI,
      animated: eI,
      uniformData: gI
    } = sI, MI = {
      id: this.materials.size,
      model: WI,
      texture: TI,
      animated: eI,
      uniformData: gI,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${II.name}`,
        size: gI.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: sI.liquid,
      customRenderMat: sI.customRenderMat,
      atlasCount: 0,
      dRI: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(II, MI), this.device.queue.writeBuffer(MI.uniformBuffer, 0, gI), MI.ready = this.createMaterialBindGroup(MI, QI).catch((RI => {
      console.error(`Lite terrain failed to load the textures of material "${II.name}"`, RI)
    })), MI
  }
  materialLayout(II) {
    const RI = function(II) {
        const RI = ["uniforms"];
        if ("atlas" === II.texture) {
          II.animated && RI.push("animData"), RI.push("sampler");
          for (let sI = 0; sI < II.atlasCount; sI++) RI.push("textureArray")
        } else "single" === II.texture && RI.push("sampler", "texture");
        return RI
      }(II),
      sI = RI.join(",");
    let WI = this.materialLayouts.get(sI);
    if (!WI) {
      const II = GPUShaderStage.FRAGMENT;
      WI = this.device.createBindGroupLayout({
        label: `terrain-material-${sI}`,
        entries: RI.map(((RI, sI) => {
          switch (RI) {
            case "uniforms":
              return {
                binding: sI, visibility: GPUShaderStage.VERTEX | II, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: sI, visibility: GPUShaderStage.VERTEX | II, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: sI, visibility: II, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: sI, visibility: II, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: sI, visibility: II, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(sI, WI)
    }
    return WI
  }
  async createMaterialBindGroup(II, RI) {
    const sI = [{
      buffer: II.uniformBuffer
    }];
    if (RI) {
      const WI = await RR(this.device, RI.sources);
      II.atlasCount = WI.length, II.dRI = WI[0].layerWidth, II.atlasLayers = WI[0].layers, RI.animDataPerTex && sI.push({
        buffer: NI(this.device, Float32Array.from(RI.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), sI.push(this.sampler);
      for (const II of WI) sI.push(II.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === II.texture) {
      const {
        url: RI
      } = II.model.diffuseTexture.source, {
        pixels: WI,
        width: QI,
        height: TI
      } = await IR(RI);
      sI.push(this.sampler), sI.push(oI(this.device, WI, QI, TI, 1, `terrain-${RI}`).createView({
        dimension: "2d"
      }))
    }
    const WI = this.materialLayout(this.programKey(II, !1));
    II.bindGroupLayout = WI, II.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${II.model.name}`,
      layout: WI,
      entries: sI.map(((II, RI) => ({
        binding: RI,
        resource: II
      })))
    })
  }
  programKey(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const WI = sI ? sI.lighting : this.lighting,
      QI = sI ? sI.XJ : this.XJ,
      TI = {
        texture: II.texture,
        atlasCount: II.atlasCount,
        dRI: II.dRI,
        atlasLayers: II.atlasLayers,
        animated: II.animated,
        alphaTest: II.model.transparencyMode === vI.l.alphaTest,
        lighting: WI,
        dirLightCount: sI ? sI.dirLightCount : this.dirLightCount,
        packed: RI
      };
    if (!QI) return TI;
    const eI = this.shaderPackFields(II, QI),
      gI = "atlas" === II.texture && II.model.transparencyMode === vI.l.opaque && AQ(eI.packVariant);
    return {
      ...TI,
      ...eI,
      alphaTest: TI.alphaTest || gI
    }
  }
  shaderPackFields(II, RI) {
    const sI = this.packVariant(II, RI);
    return void 0 === sI ? OQ : {
      packVariant: sI,
      liquid: II.liquid
    }
  }
  packVariant(II, RI) {
    return II.customRenderMat ? void 0 : function(II, RI) {
      const sI = II ? II.defineFor(RI ? "liquid" : "terrain") : 0;
      return 0 === sI ? void 0 : sI
    }(RI, II.liquid)
  }
  isBlended(II) {
    return II.model.transparencyMode === vI.l.alphaBlend
  }
  shaderModule(II, RI) {
    let sI = this.modules.get(II);
    return sI || (sI = this.device.createShaderModule({
      label: RI,
      code: II
    }), this.modules.set(II, sI)), sI
  }
  pipelineFor(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!II.bindGroupLayout) return null;
    if (!WI) return this.pipelineOf(II, RI, sI);
    const QI = this.pipelineIdNow(II, RI, !0, sI),
      TI = this.pipelines.get(QI);
    if (TI) return TI;
    const eI = this.pipelineOf(II, RI, sI);
    return eI && void 0 === TI && this.startPipeline(QI, II, {
      ...this.programKey(II, RI),
      resting: WI
    }, sI), eI
  }
  pipelineOf(II, RI, sI) {
    const WI = this.pipelineIdNow(II, RI, !1, sI),
      QI = this.pipelines.get(WI);
    return void 0 !== QI ? QI : (this.startPipeline(WI, II, this.programKey(II, RI), sI), null)
  }
  pipelineIdNow(II, RI, sI, WI) {
    const {
      lighting: QI,
      dirLightCount: TI
    } = this, {
      transparencyMode: eI,
      backFaceCulling: gI
    } = II.model, MI = this.packVariant(II, this.XJ), OI = (RI ? 2 : 0) + (sI ? 1 : 0), lI = II.pipelineIds[OI];
    if (null !== lI && lI.lighting === QI && lI.dirLightCount === TI && lI.packVariant === MI && lI.transparencyMode === eI && lI.cull === gI && lI.atlasCount === II.atlasCount && lI.dRI === II.dRI && lI.atlasLayers === II.atlasLayers && lI.colorFormat === WI._colorFormat && lI.depthStencilFormat === WI._depthStencilFormat && lI.sampleCount === WI._sampleCount) return lI.id;
    const AI = this.programKey(II, RI),
      cI = this.pipelineId(II, sI ? {
        ...AI,
        resting: sI
      } : AI, WI);
    return II.pipelineIds[OI] = {
      id: cI,
      lighting: QI,
      dirLightCount: TI,
      packVariant: MI,
      transparencyMode: eI,
      cull: gI,
      atlasCount: II.atlasCount,
      dRI: II.dRI,
      atlasLayers: II.atlasLayers,
      colorFormat: WI._colorFormat,
      depthStencilFormat: WI._depthStencilFormat,
      sampleCount: WI._sampleCount
    }, cI
  }
  pipelineId(II, RI, sI) {
    return cl(RI, this.isBlended(II), II.model.backFaceCulling, sI)
  }
  pipelineBuild(II, RI, sI) {
    var WI;
    const QI = this.pipelineId(II, RI, sI);
    return null !== (WI = this.builds.get(QI)) && void 0 !== WI ? WI : this.startPipeline(QI, II, RI, sI)
  }
  startPipeline(II, RI, sI, WI) {
    var QI;
    this.pipelines.set(II, null);
    const TI = mQ(sI),
      eI = this.isBlended(RI),
      gI = this.shadowMask && WI._depthStencilFormat ? function(II, RI, sI, WI) {
        if (void 0 === II.packVariant || II.liquid || RI) return "none";
        const QI = (0, FR.h)(II.packVariant);
        return null === QI || void 0 === QI || !QI.sunShadow || !BW(QI, sI) || QI.discards || II.alphaTest && AQ(II.packVariant) ? "none" : WI ? "edge" : "plain"
      }(sI, eI, !!this.sunShadow, WI._sampleCount > 1) : "none";
    let MI;
    try {
      MI = VQ(sI, !!this.sunShadow, gI)
    } catch (XI) {
      if (!wQ(sI)) throw XI;
      return this.failedPackBuild(II, sI, TI, XI)
    }
    const OI = this.shaderModule(MI, TI),
      lI = [];
    sI.packed || (lI.push(function(II, RI) {
      const sI = [{
        shaderLocation: gl.position,
        offset: rs.e.aI,
        format: "float32x3"
      }, {
        shaderLocation: gl.normal,
        offset: rs.e.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: gl.color,
        offset: rs.e.colorOffset,
        format: "unorm8x4"
      }];
      return II && sI.push({
        shaderLocation: gl.uv,
        offset: rs.e.uvOffset,
        format: "float32x2"
      }), RI && sI.push({
        shaderLocation: gl.blockFlagWords,
        offset: rs.e.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: rs.e.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: sI
      }
    }("none" !== sI.texture, wQ(sI))), sI.lighting && lI.push(Ol));
    const AI = RI.model.backFaceCulling,
      cI = {
        label: TI,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, RI.bindGroupLayout, ...Fg(this.device, sI, !!this.sunShadow, "none" !== gI)]
        }),
        vertex: {
          module: OI,
          entryPoint: "mainVertex",
          buffers: lI
        },
        fragment: ER({
          module: OI,
          entryPoint: "mainFragment"
        }, WI, eI ? ll : null),
        depthStencil: WI._depthStencilFormat ? {
          format: WI._depthStencilFormat,
          depthCompare: null !== (QI = WI._depthCompare) && void 0 !== QI ? QI : pR,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: WI._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: AI ? "back" : "none"
        }
      },
      zI = sI.resting ? 0 : 1;
    this.compiling += zI;
    const JI = "none" === gI ? this.device.createRenderPipelineAsync(cI) : this.startMaskPipelines(OI, cI, "edge" === gI);
    JI.then((RI => {
      this.compiling -= zI, this.pipelines.set(II, RI)
    }), (II => {
      this.compiling -= zI, console.error(`Lite terrain pipeline ${TI} failed`, II), hO(this.device, sI, TI, OI, II)
    }));
    const qI = {
      name: TI,
      module: OI,
      built: JI
    };
    return this.builds.set(II, qI), qI
  }
  startMaskPipelines(II, RI, sI) {
    const WI = RI.depthStencil,
      QI = this.device.createRenderPipelineAsync(sI ? RI : {
        ...RI,
        depthStencil: {
          ...WI,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      TI = this.device.createRenderPipelineAsync({
        ...RI,
        label: `${RI.label}-prepass`,
        fragment: {
          module: II,
          entryPoint: "prepassFragment",
          targets: [{
            format: fO
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([QI, TI]).then((II => {
      let [RI, sI] = II;
      return this.prepassOf.set(RI, sI), this.maskPipelines++, RI
    }))
  }
  failedPackBuild(II, RI, sI, WI) {
    console.error(`Lite terrain pipeline ${sI} failed`, WI), hO(this.device, RI, sI, null, WI);
    const QI = Promise.reject(WI);
    QI.catch((() => {}));
    const TI = {
      name: sI,
      module: null,
      built: QI
    };
    return this.builds.set(II, TI), TI
  }
  checkShaderPack(II) {
    return oO(II, {
      device: this.device,
      target: this.target,
      material: II => this.materialFor(II),
      programKey: (II, RI, sI) => this.programKey(II, RI, sI),
      pipelineBuild: (II, RI, sI) => this.pipelineBuild(II, RI, sI)
    })
  }
  createBinding(II, RI, sI) {
    return this.target = RI, {
      renderable: II,
      pipeline: dR(this.device, RI),
      draw: II => {
        this.geometry.setDrawing(!0);
        try {
          return sI ? this.drawTransparent(II, RI) : this.drawOpaque(II, RI)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(II, RI) {
    var sI, WI, QI, TI;
    const {
      dc: eI
    } = II;
    this.lighting = II.Dq;
    const gI = (0, qO.y)(RI);
    this.dirLightCount = Math.min(gI, 4), this.XJ = null !== (sI = eI.XJ) && void 0 !== sI ? sI : null, gI > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(II, RI), this.animateMaterials(RI.animTick);
    const MI = eI.uc,
      OI = MI[0] !== this.originOffset[0] || MI[1] !== this.originOffset[1] || MI[2] !== this.originOffset[2];
    OI && (this.originOffset[0] = MI[0], this.originOffset[1] = MI[1], this.originOffset[2] = MI[2]);
    const lI = RI.eye;
    this.eye[0] = lI[0], this.eye[1] = lI[1], this.eye[2] = lI[2], this.writeShaderPackInputs();
    const AI = RI.projectionMatrix,
      cI = 0 === AI[15];
    let zI = 0;
    (OI || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: JI
    } = this;
    jR(this.transparentRenderable._worldCenter, RI, KR), this.resetBatches(cI), this.transparent.length = 0, this.unlit.length = 0;
    const qI = eI.FA.bA,
      XI = qI / 2 * Math.sqrt(3);
    let wI = 0;
    const EI = !!this.XJ && lQ(this.XJ.defineFor("liquid"));
    let kI = !1;
    const bI = null !== (WI = null === (QI = eI.NK) || void 0 === QI ? void 0 : QI.visibility) && void 0 !== WI ? WI : null,
      xI = this.visCull && cI && 0 === this.compiling && null !== bI && eI.FA.oMI[0] >= this.visCullMinDistance ? this.target : null,
      SI = this.visPassable,
      HI = this.visCandidates,
      pI = this.visCandidateBatches;
    SI.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let vI = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let KI = 0;
    const rI = (II, sI) => {
      if (!sI) return this.transparent.push(II), void(KI += 2 * II.faceCount);
      if (null !== II.faceGroups && sI.faceCull) {
        if (0 === zI && (zI = (0, Rl.b)(AI, RI.renderWidth, RI.renderHeight), zI !== this.faceFocalPx && (this.faceFocalPx = zI, JI = ++this.faceEpoch)), II.faceEpoch !== JI) {
          II.faceEpoch = JI;
          const RI = Math.sqrt(II.distance) + XI,
            sI = (0, Rl.g)(II.planePX, II.planeNX, II.planePY, II.planeNY, II.planePZ, II.planeNZ, this.eye[0] - (II.origin[0] - this.originOffset[0]), this.eye[1] - (II.origin[1] - this.originOffset[1]), this.eye[2] - (II.origin[2] - this.originOffset[2]), (0, Rl.d)(RI, zI));
          sI !== II.faceMask && this.chooseFaceRanges(II, II.faceGroups, sI)
        }
        if (0 === II.rangeCount) return
      } else - 1 !== II.faceMask && this.drawWhole(II);
      sI.meshes.push(II), KI += 2 * ((II.rangeCount > 0 ? II.count0 : 0) + (II.rangeCount > 1 ? II.count1 : 0))
    };
    for (const [jI, nI] of this.pending) this.settlePending(jI, nI);
    for (const jI of this.remeshOwed) performance.now() >= jI.lostRetryAt && (this.remeshOwed.delete(jI), this.remesh(eI, jI, jI.pendingLosses++));
    for (const jI of this.chunks.values()) {
      OI && this.writeSlot(jI);
      const II = jI.mesh.visibility;
      II !== jI.visibility && (jI.visibility = II, this.slots.setVisibility(jI.slot, II));
      const {
        material: sI
      } = jI;
      this.geometry.lost(jI) && performance.now() >= jI.lostRetryAt && this.remeshLost(eI, jI);
      const WI = !(null === sI || void 0 === sI || !sI.bindGroup) && this.geometry.backed(jI),
        QI = WI && this.lighting && !jI.vertices.page.twin;
      if (xI && (Number.isNaN(jI.key) && (jI.ci = Math.floor(jI.origin[0] / qI), jI.cj = Math.floor(jI.origin[1] / qI), jI.ck = Math.floor(jI.origin[2] / qI), jI.key = (0, Wl.k)(jI.ci, jI.cj, jI.ck)), (!WI || II < 1 || QI || !this.batchDraws(sI, jI.packed, xI)) && this.visSeeThrough(jI, xI) && SI.add(jI.key)), !WI) continue;
      QI || (jI.lostRemeshes = 0);
      const TI = jI.origin[0] - this.originOffset[0],
        gI = jI.origin[1] - this.originOffset[1],
        MI = jI.origin[2] - this.originOffset[2];
      if (!(0, wO.c)(RI.frustum, TI, gI, MI, qI)) continue;
      const lI = TI + qI / 2 - this.eye[0],
        AI = gI + qI / 2 - this.eye[1],
        zI = MI + qI / 2 - this.eye[2];
      if (jI.distance = lI * lI + AI * AI + zI * zI, this.lighting && !jI.lit && (wI = Math.max(wI, jI.vertexCount), this.unlit.push(jI)), QI) continue;
      const JI = this.isBlended(sI) ? null : this.batchFor(sI, jI.packed, jI.vertices.page, 1 === II, cI);
      xI ? (HI[vI] = jI, pI[vI++] = JI) : rI(jI, JI)
    }
    const dI = xI ? this.sweepVisibility(II, RI, bI) : null;
    null === (TI = (0, hg.y)(eI)) || void 0 === TI || TI.update(RI.frustum, this.originOffset, qI, dI);
    for (let jI = 0; jI < vI; jI++) {
      const II = HI[jI];
      !dI || dI.isDrawn(II.ci, II.cj, II.ck) ? rI(II, pI[jI]) : (this.visCulledParts++, this.visCulledTriangles += 2 * II.faceCount)
    }
    for (const jI of this.transparent) kI ||= EI && jI.material.liquid && !jI.material.customRenderMat;
    this.submittedTriangles = KI, dI && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(II, RI, dI)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(kI) : kI && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && wI > 0 && this.geometry.lightFullSky(this.unlit, wI);
    for (const jI of this.opaqueBatches) this.chunkSorter.sort(jI.meshes, 1) || jI.meshes.sort(zl);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Jl)
  }
  sweepVisibility(II, RI, sI) {
    const {
      FA: WI
    } = II.dc, QI = WI.bA, TI = this.visPassable, eI = this.eye[0] + this.originOffset[0], gI = this.eye[1] + this.originOffset[1], MI = this.eye[2] + this.originOffset[2];
    if (!sI.eyeClear(eI, gI, MI, RI.near, RI.projectionMatrix, WI)) return null;
    const [OI, lI] = WI.oMI, AI = sI.update(eI, gI, MI, QI, OI, lI, TI);
    return this.visSweeps = sI.sweeps, AI ? sI : null
  }
  visSeeThrough(II, RI) {
    const {
      material: sI
    } = II;
    return (!sI || !this.isBlended(sI)) && (II.mesh.visibility < 1 || !(null !== sI && void 0 !== sI && sI.bindGroup) || II.faceCount > 0 && (!this.geometry.backed(II) || this.lighting && !II.vertices.page.twin) || !this.batchDraws(sI, II.packed, RI))
  }
  batchDraws(II, RI, sI) {
    var WI;
    const QI = RI ? 2 : 0;
    if (II === this.visDrawsMaterial && function(II, RI) {
        return 0 !== (II & 1 << RI)
      }(this.visDrawsBits, QI)) return 0 !== (this.visDrawsBits & 2 << QI);
    let TI = null !== (WI = this.visBatchDraws.get(II)) && void 0 !== WI ? WI : 0;
    if (!(TI & 1 << QI)) {
      TI |= 1 << QI | (!!II.bindGroupLayout && this.canDraw(II, RI) && !!this.pipelines.get(this.pipelineIdNow(II, RI, !1, sI)) ? 2 << QI : 0), this.visBatchDraws.set(II, TI)
    }
    return this.visDrawsMaterial = II, this.visDrawsBits = TI, 0 !== (TI & 2 << QI)
  }
  runVisCheck(II, RI, sI) {
    const {
      dc: WI
    } = II, {
      FA: QI
    } = WI, TI = QI.bA, eI = new Set;
    for (const zI of this.chunks.values()) eI.add(zI.key);
    const gI = ne.Matrix.FromArray(RI.viewProjectionMatrix).invert(),
      [MI, OI, lI] = this.originOffset,
      AI = new ne.VJ,
      cI = function(II, RI, sI, WI) {
        const QI = new Set;
        for (let TI = 0; TI < 27; TI++)
          for (let eI = 0; eI < 48; eI++) {
            const gI = sI((eI + .5) / 48 * 2 - 1, (TI + .5) / 27 * 2 - 1);
            Ql(II, RI, [gI[0] - RI[0], gI[1] - RI[1], gI[2] - RI[2]], WI, QI)
          }
        return QI
      }({
        RII: (II, RI, sI) => QI.RII(II, RI, sI),
        occluders: sI.occluders,
        opaque: sI.opaque,
        kA: TI,
        isDrawn: (II, RI, WI) => sI.isDrawn(II, RI, WI),
        hasParts: (II, RI, sI) => eI.has((0, Wl.k)(II, RI, sI))
      }, [this.eye[0] + MI, this.eye[1] + OI, this.eye[2] + lI], ((II, RI) => (ne.VJ.TransformCoordinatesFromFloatsToRef(II, RI, .5, gI, AI), [AI.x + MI, AI.y + OI, AI.z + lI])), (QI.oMI[0] + 1) * TI);
    this.visViolations = cI.size;
    for (const zI of cI) this.warnOnce(`vis:${zI}`, `Lite terrain cave culling skipped chunk ${zI}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const II = this.XJ;
    !II || 0 === II.defineFor("terrain") && 0 === II.defineFor("liquid") || (this.shaderPackInputs ??= new ig(this.device, II.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(II, this.eye, this.lighting))
  }
  bindShaderPackInputs(II, RI, sI) {
    var WI, QI, TI, eI;
    let gI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const MI = this.packVariant(RI, sI);
    if (void 0 === MI) return;
    this.shaderPackInputs || (this.shaderPackInputs = new ig(this.device, sI.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(sI, this.eye, this.lighting));
    const OI = lQ(MI) ? null !== (WI = null === (QI = this.sceneDepth) || void 0 === QI ? void 0 : QI.view) && void 0 !== WI ? WI : this.standIn() : null,
      lI = gI ? null !== (TI = null === (eI = this.shadowMask) || void 0 === eI ? void 0 : eI.view) && void 0 !== TI ? TI : this.standIn() : null;
    this.shaderPackInputs.bind(II, OI, ng(MI, !!this.sunShadow), lI, Zg(MI), Lg(MI), Cg(MI))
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
    var II, RI;
    return null !== (II = null === (RI = this.shaderPackInputs) || void 0 === RI ? void 0 : RI.bindGroupFor(null, !0)) && void 0 !== II ? II : null
  }
  resetBatches(II) {
    const RI = this.opaqueBatches;
    let sI = 0;
    for (const WI of RI) WI.meshes.length > 0 && (WI.meshes.length = 0, WI.faceCull = this.batchFaceCull(WI.material, II), RI[sI++] = WI);
    RI.length = sI
  }
  orderBatches() {
    const II = this.opaqueBatches;
    for (let RI = 0; RI < II.length; RI++) {
      const sI = II[RI];
      sI.group = RI;
      for (let WI = 0; WI < RI; WI++) {
        const RI = II[WI];
        if (RI.material === sI.material && RI.packed === sI.packed) {
          sI.group = RI.group;
          break
        }
      }
      sI.nearest = sI.meshes.length > 0 ? sI.meshes[0].distance : 1 / 0
    }
    II.sort(Tl)
  }
  batchFor(II, RI, sI, WI, QI) {
    for (const eI of this.opaqueBatches)
      if (eI.material === II && eI.packed === RI && eI.page === sI && eI.resting === WI) return eI;
    const TI = {
      material: II,
      packed: RI,
      page: sI,
      resting: WI,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(II, QI)
    };
    return this.opaqueBatches.push(TI), TI
  }
  batchFaceCull(II, RI) {
    return !(!RI || !(0, Il.s)(II.model)) && (!this.XJ || ! function(II) {
      var RI;
      return !(null === (RI = (0, FR.h)(II)) || void 0 === RI || !RI.movesVertices)
    }(this.packVariant(II, this.XJ)))
  }
  writeFrameUniforms(II, RI) {
    const sI = this.frameUniforms,
      WI = EQ;
    if ((0, qO.A)(II, sI), sI[WI.fogInfos] = RI.fogEnabled ? RI.fogMode : 0, sI[WI.fogInfos + 1] = RI.fogStart, sI[WI.fogInfos + 2] = RI.fogEnd, sI[WI.fogInfos + 3] = RI.fogDensity, sI.set(RI.fogColour, WI.fogColour), sI[WI.outputHeight] = RI.renderHeight, sI.set(RI.ambientColour, WI.sceneAmbient), (0, qO.w)(RI, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const RI = (0, nO.h)(II.Tq, II.ZJ, II.LJ);
      for (let II = 0; II < 4; II++) sI[WI.aoLevels + II] = RI[II] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, sI)
  }
  animateMaterials(II) {
    const RI = bQ.anim;
    for (const sI of this.materials.values()) sI.animated && (sI.uniformData[RI] = II, this.device.queue.writeBuffer(sI.uniformBuffer, 4 * RI, sI.uniformData, RI, 1))
  }
  canDraw(II, RI) {
    return !("atlas" === II.texture && !RI) || (this.warnOnce(`stride:${II.id}`, `Lite terrain: material "${II.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(II, RI) {
    let sI = 0;
    II.setBindGroup(1, this.frameBindGroup);
    for (const WI of this.opaqueBatches) {
      if (!WI.meshes.length || !this.canDraw(WI.material, WI.packed)) continue;
      const QI = this.pipelineFor(WI.material, WI.packed, RI, WI.resting);
      QI && (II.setPipeline(QI), II.setBindGroup(2, WI.material.bindGroup), this.XJ && this.bindShaderPackInputs(II, WI.material, this.XJ, this.prepassOf.has(QI)), sI += this.drawBatch(II, WI))
    }
    return sI
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(II, RI, sI) {
    const WI = this.target,
      QI = this.XJ;
    if (!WI || !QI || 0 === this.maskPipelines) return 0;
    let TI = 0,
      eI = null;
    this.geometry.setDrawing(!0);
    try {
      for (const gI of this.opaqueBatches) {
        if (!gI.meshes.length || !this.canDraw(gI.material, gI.packed)) continue;
        const MI = this.pipelineFor(gI.material, gI.packed, WI, gI.resting),
          OI = MI && this.prepassOf.get(MI);
        OI && (eI || (eI = II.beginRenderPass(RI), eI.setBindGroup(0, sI), eI.setBindGroup(1, this.frameBindGroup)), eI.setPipeline(OI), eI.setBindGroup(2, gI.material.bindGroup), this.bindShaderPackInputs(eI, gI.material, QI, !0), TI += this.drawBatch(eI, gI))
      }
    } finally {
      var gI;
      null === (gI = eI) || void 0 === gI || gI.end(), this.geometry.setDrawing(!1)
    }
    return TI
  }
  drawBatch(II, RI) {
    let sI = 0;
    for (const WI of RI.meshes) {
      const {
        rangeCount: RI
      } = WI;
      RI > 0 && (sI += this.geometry.draw(II, WI, this.lighting, WI.first0, WI.count0), RI > 1 && (sI += this.geometry.draw(II, WI, this.lighting, WI.first1, WI.count1)))
    }
    return sI
  }
  drawTransparent(II, RI) {
    let sI = 0,
      WI = null,
      QI = null;
    II.setBindGroup(1, this.frameBindGroup);
    for (const TI of this.transparent) {
      const eI = TI.material;
      if (!this.canDraw(eI, TI.packed)) continue;
      const gI = this.pipelineFor(eI, TI.packed, RI);
      gI && (gI !== WI && (II.setPipeline(gI), WI = gI, this.XJ && this.bindShaderPackInputs(II, eI, this.XJ)), eI !== QI && (II.setBindGroup(2, eI.bindGroup), QI = eI), sI += this.geometry.draw(II, TI, this.lighting))
    }
    return sI
  }
}

function cl(II, RI, sI, WI) {
  return `${mQ(II)}|${II.atlasLayers}|${II.dRI}|${RI}|${sI}|${WI._colorFormat}|${WI._depthStencilFormat}|${WI._sampleCount}`
}

function zl(II, RI) {
  return II.distance - RI.distance
}

function Jl(II, RI) {
  return RI.distance - II.distance
}
class ql {
  constructor() {
    this.left = []
  }
  sort(II, RI) {
    for (let sI = 0; sI < II.length; sI++) {
      const RI = II[sI].distance;
      if (RI - RI !== 0) return !1
    }
    return this.sortRange(II, 0, II.length, RI), !0
  }
  sortRange(II, RI, sI, WI) {
    if (sI - RI <= 16) {
      for (let QI = RI + 1; QI < sI; QI++) {
        const sI = II[QI],
          TI = WI * sI.distance;
        let eI = QI - 1;
        for (; eI >= RI && WI * II[eI].distance > TI; eI--) II[eI + 1] = II[eI];
        II[eI + 1] = sI
      }
      return
    }
    const QI = RI + sI >>> 1;
    if (this.sortRange(II, RI, QI, WI), this.sortRange(II, QI, sI, WI), WI * II[QI - 1].distance <= WI * II[QI].distance) return;
    const {
      left: TI
    } = this, eI = QI - RI;
    for (let lI = 0; lI < eI; lI++) TI[lI] = II[RI + lI];
    let gI = 0,
      MI = QI,
      OI = RI;
    for (; gI < eI && MI < sI;) II[OI++] = WI * II[MI].distance < WI * TI[gI].distance ? II[MI++] : TI[gI++];
    for (; gI < eI;) II[OI++] = TI[gI++]
  }
}
const Xl = Math.ceil(102);

function wl(II, RI, sI, WI) {
  let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RI;
  const TI = Math.min(RI, sI),
    eI = new Uint32Array(sW(WI));
  for (let gI = 0; gI < WI; gI++) {
    const RI = Math.floor(gI * TI / WI),
      sI = Math.max(RI + 1, Math.floor((gI + 1) * TI / WI));
    for (let MI = 0; MI < WI; MI++) {
      const OI = Math.floor(MI * TI / WI),
        lI = Math.max(OI + 1, Math.floor((MI + 1) * TI / WI));
      let AI = 0;
      for (let WI = RI; WI < sI; WI++)
        for (let RI = OI; RI < lI; RI++) II[WI * QI + RI] >= Xl && AI++;
      if (2 * AI >= (sI - RI) * (lI - OI)) {
        const II = MI + WI * gI;
        eI[II >>> 5] |= 1 << (31 & II)
      }
    }
  }
  return eI
}

function El(II) {
  return Math.max(1, Math.min(16, II))
}
class kl {
  constructor(II, RI) {
    let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = II, this.loadTexture = RI, this.warn = sI, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(II, RI) {
    return (II.o_ !== this.builtVersion || this.blockCaster.length !== RI) && (this.build(II, RI), !0)
  }
  build(II, RI) {
    this.builtVersion = II.o_;
    const sI = new Uint16Array(RI),
      WI = new Map;
    for (let QI = 1; QI < RI; QI++) {
      const RI = this.classify(II, QI, WI);
      if (null === RI || RI === Ps) {
        sI[QI] = null === RI ? 0 : Ps;
        continue
      }
      let TI = this.byKey.get(RI.key);
      void 0 === TI && (TI = this.allocate(RI), this.byKey.set(RI.key, TI)), sI[QI] = TI
    }
    this.blockCaster = sI, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(II, RI) {
    const sI = II.YRI[RI];
    if ("function" !== typeof sI) return sI;
    try {
      return sI()
    } catch (WI) {
      return this.warnOnce(`Sun shadows: no caster option for block ${RI}: ${WI instanceof Error?WI.message:String(WI)}`), null
    }
  }
  classify(II, RI, sI) {
    const WI = this.option(II, RI);
    if ("none" === WI) return null;
    if (WI && WI.planes.length > 0) {
      const II = WI.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(II)}`,
        planes: II
      }
    }
    if (II.dz[RI]) return null;
    const QI = II.jz[RI] ? II.h_(RI) : null;
    if (QI && QI.length >= 6) {
      const II = function(II) {
        const RI = new Uint32Array(16);
        for (let sI = 0; sI + 6 <= II.length; sI += 6) {
          const WI = [0, 1, 2].map((RI => Math.max(0, Math.ceil(8 * II[sI + RI] - .5)))),
            QI = [0, 1, 2].map((RI => Math.min(7, Math.floor(8 * II[sI + RI + 3] - .5))));
          for (let II = WI[2]; II <= QI[2]; II++)
            for (let sI = WI[1]; sI <= QI[1]; sI++)
              for (let TI = WI[0]; TI <= QI[0]; TI++) {
                const WI = TI + 8 * (sI + 8 * II);
                RI[WI >>> 5] |= 1 << (31 & WI)
              }
        }
        return RI
      }(QI);
      return function(II) {
        return II.every((II => 4294967295 === II))
      }(II) ? Ps : II.every((II => 0 === II)) ? null : {
        kind: "shape",
        key: `shape:${II.join(",")}`,
        mask: II
      }
    }
    if (II.kF[RI] || !II.eq[RI]) return null;
    const TI = [0, 1, 2, 3, 4, 5].map((WI => {
      const QI = II.Mq[6 * RI + WI];
      let TI = sI.get(QI);
      return void 0 === TI && (TI = function(II) {
        if (!II || II.Eq) return null;
        const {
          rRI: RI,
          dRI: sI,
          KRI: WI
        } = II;
        if (!RI || !sI || !(sI > 0) || void 0 === WI || !(WI >= 0)) return null;
        const QI = RI[0],
          TI = sI * sI * 4;
        if (!QI || QI.byteLength < TI) return null;
        const eI = Math.floor(QI.byteLength / TI),
          gI = RI[Math.floor(WI / eI)];
        if (!gI) return null;
        const MI = new Uint8Array(gI.buffer, gI.byteOffset, gI.byteLength),
          OI = WI % eI * TI;
        if (OI + TI > MI.length) return null;
        const lI = new Uint8Array(sI * sI);
        let AI = !1;
        for (let cI = 0; cI < lI.length; cI++) lI[cI] = MI[OI + 4 * cI + 3], AI ||= lI[cI] < Xl;
        return AI ? {
          alpha: lI,
          width: sI
        } : null
      }(II.wq(QI)), sI.set(QI, TI)), TI
    }));
    if (TI.every((II => null === II))) return Ps;
    const eI = El(Math.max(...TI.map((II => {
        var RI;
        return null !== (RI = null === II || void 0 === II ? void 0 : II.width) && void 0 !== RI ? RI : 1
      })))),
      gI = new Uint32Array(sW(eI)).fill(4294967295),
      MI = TI.map((II => null === II ? gI : wl(II.alpha, II.width, II.width, eI)));
    return {
      kind: "cutout",
      key: `cutout:${eI}:${MI.map((II=>II.join(","))).join("|")}`,
      size: eI,
      faces: MI
    }
  }
  allocate(II) {
    if (this.nextCaster >= WW) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const RI = this.nextCaster++;
    if (this.writeCaster(RI, ys, 0, 0, 0), "shape" === II.kind) {
      const sI = this.allocateMask(II.mask.length);
      sI >= 0 && (this.sink(sI, II.mask), this.writeCaster(RI, hs, sI, 0, 8))
    } else if ("cutout" === II.kind) {
      const sI = sW(II.size),
        WI = this.allocateMask(6 * sI);
      if (WI >= 0) {
        const QI = new Uint32Array(6 * sI);
        II.faces.forEach(((II, RI) => {
          QI.set(II, RI * sI)
        })), this.sink(WI, QI), this.writeCaster(RI, RW, WI, 0, II.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(RI, II.planes).finally((() => {
      this.planesLoading--
    })));
    return RI
  }
  async loadPlanes(II, RI) {
    const sI = await Promise.all(RI.map((II => this.texture(II.texture))));
    if (sI.some((II => null === II))) return;
    const WI = sI,
      QI = El(Math.max(...WI.map((II => Math.min(II.width, II.height))))),
      TI = sW(QI),
      eI = this.allocateMask(RI.length * (4 + TI));
    if (eI < 0) return;
    const gI = new Uint32Array(RI.length * (4 + TI)),
      MI = 4 * RI.length;
    RI.forEach(((II, RI) => {
      const sI = eI + MI + RI * TI;
      gI.set(function(II, RI) {
        const [sI, WI] = II.tangent, QI = Math.hypot(sI, WI) || 1, TI = sI / QI, eI = WI / QI, gI = II.centre[0] * eI - II.centre[1] * TI, MI = new Uint32Array(4);
        return new Float32Array(MI.buffer, 0, 3).set([TI, eI, gI]), MI[3] = RI, MI
      }(II, sI), 4 * RI), gI.set(wl(WI[RI].alpha, WI[RI].width, WI[RI].height, QI), MI + RI * TI)
    })), this.sink(eI, gI), this.writeCaster(II, IW, eI, RI.length, QI)
  }
  texture(II) {
    let RI = this.textures.get(II);
    return RI || (RI = this.loadTexture(II).catch((RI => (this.warn(`Sun shadows: no mask for ${II}: ${RI instanceof Error?RI.message:String(RI)}`), null))), this.textures.set(II, RI)), RI
  }
  allocateMask(II) {
    if (this.nextMaskWord + II > QW) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const RI = 32768 + this.nextMaskWord;
    return this.nextMaskWord += II, RI
  }
  writeCaster(II, RI, sI, WI, QI) {
    this.sink(0 + 4 * II, Uint32Array.of(RI, sI, WI, QI))
  }
  warnOnce(II) {
    this.warned.has(II) || (this.warned.add(II), this.warn(II))
  }
}
var bl = sI(4596);

function xl(II) {
  return !II.bq && !II.nC && !II.oJ
}

function Sl() {
  return {
    bricks: new Uint32Array(fs),
    cells: new Uint16Array(32768),
    special: new Uint8Array(Bs)
  }
}
class Hl {
  constructor(II, RI, sI) {
    let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = II, this.writeVoxels = RI, this.writePool = sI, this.warn = WI, this.eyeChunk = null, this.slotChunk = new Array(Cs).fill(null), this.slotVersion = new Float64Array(Cs).fill(-1), this.slotPool = new Array(Cs).fill(null), this.starved = new Uint8Array(Cs), this.queue = [], this.queued = new Uint8Array(Cs), this.queueSorted = !0, this.freePool = new Uint32Array(TW), this.freeCount = TW, this.casterTable = null, this.warnedPool = !1, this.scratch = Sl(), this.victimScratch = Sl(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Cs), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let QI = 0; QI < TW; QI++) this.freePool[QI] = 65535 - QI
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return TW - this.freeCount
  }
  chunkAdded(II) {
    if (null === this.eyeChunk || !this.inRadius(II.i, II.j, II.k)) return;
    const RI = Ns(II.i, II.j, II.k);
    this.slotChunk[RI] = II, this.slotVersion[RI] = -1, this.enqueue(RI)
  }
  update(II, RI, sI) {
    const WI = this.casters.blockCaster;
    if (WI !== this.casterTable) {
      this.casterTable = WI;
      for (let II = 0; II < Cs; II++) this.slotVersion[II] = -1, this.slotChunk[II] && this.enqueue(II)
    }
    const QI = Math.floor(II[0] / 32),
      TI = Math.floor(II[1] / 32),
      eI = Math.floor(II[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== QI || this.eyeChunk[1] !== TI || this.eyeChunk[2] !== eI) && (this.eyeChunk = [QI, TI, eI], this.follow(RI), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let gI = 0; gI < Cs; gI++) {
      const II = this.slotChunk[gI];
      II && (II.rC || II.hJ !== this.slotVersion[gI]) && this.enqueue(gI)
    }
    this.drain(sI), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(II, RI) {
    this.records.set(RI, 4 * II), this.windowTopStale = !0, this.writeVoxels(4 * II, RI)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const II = this.records;
    let RI = -1 / 0;
    for (let WI = 0; WI < II.length; WI += 4) {
      const sI = 255 & II[WI + 3];
      sI !== ms && sI !== Vs || !this.inRadius(II[WI], II[WI + 1], II[WI + 2]) || (RI = Math.max(RI, II[WI + 1] * ns + (II[WI + 3] >>> 8)))
    }
    const sI = RI === -1 / 0 ? 1 : RI + Us;
    sI !== this.windowTop[0] && (this.windowTop[0] = sI, this.writeVoxels(Ys, this.windowTop))
  }
  follow(II) {
    const RI = this.eyeChunk,
      [sI, WI, QI] = Zs;
    for (let eI = -QI; eI <= QI; eI++)
      for (let QI = -WI; QI <= WI; QI++)
        for (let WI = -sI; WI <= sI; WI++) {
          var TI;
          const sI = RI[0] + WI,
            gI = RI[1] + QI,
            MI = RI[2] + eI,
            OI = Ns(sI, gI, MI),
            lI = this.slotChunk[OI];
          if (lI && !lI.rC && lI.i === sI && lI.j === gI && lI.k === MI) continue;
          const AI = null !== (TI = II(sI, gI, MI)) && void 0 !== TI ? TI : null;
          lI && (lI.i !== sI || lI.j !== gI || lI.k !== MI) && this.slotPool[OI] && (this.release(OI), this.record.fill(0), this.writeRecord(OI, this.record)), this.slotChunk[OI] = AI, this.slotVersion[OI] = -1, (AI || lI) && this.enqueue(OI)
        }
  }
  requeueStarved() {
    for (let II = 0; II < Cs; II++) this.starved[II] && this.slotChunk[II] && this.enqueue(II)
  }
  enqueue(II) {
    this.queued[II] || (this.queued[II] = 1, this.queue.push(II), this.queueSorted = !1)
  }
  drain(II) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const II = new Map;
      for (const RI of this.queue) II.set(RI, this.slotDistance(RI));
      this.queue.sort(((RI, sI) => II.get(sI) - II.get(RI))), this.queueSorted = !0
    }
    const RI = performance.now();
    let sI = 0;
    const WI = [];
    for (; this.queue.length > 0 && (0 === sI || performance.now() - RI < II);) {
      const II = this.queue.pop(),
        RI = this.slotChunk[II];
      !RI || RI.rC || xl(RI) ? (this.queued[II] = 0, this.encodeSlot(II), sI++) : WI.push(II)
    }
    for (let QI = WI.length - 1; QI >= 0; QI--) this.queue.push(WI[QI])
  }
  slotDistance(II) {
    const RI = this.slotChunk[II],
      sI = this.eyeChunk;
    return RI ? Math.max(Math.abs(RI.i - sI[0]), Math.abs(RI.j - sI[1]), Math.abs(RI.k - sI[2])) : 0
  }
  inRadius(II, RI, sI) {
    const WI = this.eyeChunk,
      [QI, TI, eI] = Zs;
    return Math.abs(II - WI[0]) <= QI && Math.abs(RI - WI[1]) <= TI && Math.abs(sI - WI[2]) <= eI
  }
  release(II) {
    const RI = this.slotPool[II];
    if (RI) {
      for (let II = RI.length - 1; II >= 0; II--) this.freePool[this.freeCount++] = RI[II];
      this.slotPool[II] = null
    }
  }
  encodeSlot(II) {
    var RI, sI, WI, QI, TI;
    let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      gI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const MI = null !== (RI = null === (sI = this.slotPool[II]) || void 0 === sI ? void 0 : sI.length) && void 0 !== RI ? RI : 0;
    this.release(II), this.starved[II] = 0;
    const OI = this.slotChunk[II],
      lI = this.record;
    if (!OI || OI.rC || !OI.Pc) return this.slotChunk[II] = null, this.slotVersion[II] = -1, lI.fill(0), this.writeRecord(II, lI), void(MI > 0 && this.requeueStarved());
    this.slotVersion[II] = OI.hJ;
    const AI = this.encodeBricks(OI, II, eI, gI);
    lI[0] = OI.i, lI[1] = OI.j, lI[2] = OI.k, lI[3] = AI, this.writeRecord(II, lI), null === (WI = this.encoded) || void 0 === WI || WI.call(this, OI), gI && (null !== (QI = null === (TI = this.slotPool[II]) || void 0 === TI ? void 0 : TI.length) && void 0 !== QI ? QI : 0) < MI && this.requeueStarved()
  }
  encodeBricks(II, RI, sI, WI) {
    if (II.xJ) return is;
    const QI = this.casters.blockCaster,
      {
        data: TI,
        stride: eI,
        offset: gI
      } = II.Pc,
      [MI, OI, lI] = eI,
      AI = ns,
      {
        bricks: cI,
        cells: zI,
        special: JI
      } = sI;
    cI.fill(0), JI.fill(0);
    let qI = 0,
      XI = 0,
      wI = 0;
    for (let EI = 0; EI < AI; EI++) {
      const RI = EI >> 2,
        sI = 3 & EI,
        WI = II.Nz[EI],
        eI = WI === bl.i ? -1 : WI < QI.length ? QI[WI] : 0;
      if (0 !== eI)
        for (let II = 0; II < AI; II++) {
          const WI = II >> 2,
            kI = 3 & II;
          let bI = gI + II * MI + EI * OI;
          for (let II = 0; II < AI; II++, bI += lI) {
            let gI = eI;
            if (gI < 0) {
              const II = TI[bI];
              if (gI = II < QI.length ? QI[II] : 0, 0 === gI) continue
            }
            const MI = as(WI, RI, II >> 2),
              OI = os(kI, sI, 3 & II);
            cI[3 * MI + (OI >>> 5)] |= 1 << (31 & OI), zI[MI * Ds + OI] = gI, qI++, wI = EI, gI === Ps ? XI++ : JI[MI] = 1
          }
        }
    }
    return 0 === qI ? is : 32768 === XI ? ms | wI << 8 : (this.writePoolEntries(RI, sI, WI), this.writeVoxels(ts + RI * fs, cI), Vs | wI << 8)
  }
  writePoolEntries(II, RI, sI) {
    const {
      bricks: WI,
      cells: QI,
      special: TI
    } = RI, eI = this.entry;
    let gI = 0;
    for (let lI = 0; lI < Bs; lI++) gI += TI[lI];
    if (0 === gI) return;
    sI && this.freeCount < gI && this.evictBeyond(II, gI);
    const MI = new Uint32Array(sI ? Math.min(gI, this.freeCount) : 0);
    let OI = 0;
    for (let lI = 0; lI < Bs; lI++) {
      if (!TI[lI]) continue;
      const sI = 3 * lI;
      if (OI === MI.length) {
        this.dropSpecials(RI, lI), this.starved[II] = 1;
        continue
      }
      const gI = this.freePool[--this.freeCount];
      MI[OI++] = gI;
      for (let II = 0; II < Ds; II++) {
        const RI = WI[sI + (II >>> 5)] >>> (31 & II) & 1 ? QI[lI * Ds + II] : 0;
        1 & II ? eI[II >> 1] |= RI << 16 : eI[II >> 1] = RI
      }
      WI[sI + 2] = gI + 1, this.writePool(eW + 32 * gI, eI)
    }
    MI.length > 0 && (this.slotPool[II] = MI)
  }
  evictBeyond(II, RI) {
    const sI = this.slotDistance(II),
      WI = [];
    for (let QI = 0; QI < Cs; QI++) QI !== II && this.slotPool[QI] && this.slotDistance(QI) > sI && WI.push(QI);
    WI.sort(((II, RI) => this.slotDistance(RI) - this.slotDistance(II)));
    for (const QI of WI) {
      if (this.freeCount >= RI) return;
      const II = this.slotChunk[QI];
      II && !II.rC && II.Pc && (II.hJ === this.slotVersion[QI] || xl(II)) && this.encodeSlot(QI, this.victimScratch, !1)
    }
  }
  dropSpecials(II, RI) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const sI = 3 * RI;
    for (let WI = 0; WI < Ds; WI++) II.cells[RI * Ds + WI] !== Ps && (II.bricks[sI + (WI >>> 5)] &= ~(1 << (31 & WI)))
  }
}
class pl {
  constructor(II) {
    this.device = II, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new wW, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.FA = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = II.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = II.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(II, RI, sI) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: WI
    } = this;
    WI.xA(II, RI), sI.forEachSunShadowCaster((II => {
      this.add(II)
    })), WI.finish();
    const QI = 0 === WI.parts;
    if (QI && this.uploadedEmpty) return;
    this.uploadedEmpty = QI;
    const {
      queue: TI
    } = this.device, {
      words: eI
    } = WI;
    TI.writeBuffer(this.frameBuffer, 0, eI, 0, 16385), WI.refs > 0 && TI.writeBuffer(this.frameBuffer, 65540, eI, lW, WI.refs), QI || TI.writeBuffer(this.frameBuffer, 327684, eI, AW, WI.parts * OW)
  }
  add(II) {
    const RI = this.gridFor(II);
    if (!RI) return;
    const {
      frame: sI
    } = this, {
      FA: WI,
      worldAt: QI,
      instances: TI,
      instanceCount: eI,
      thin: gI
    } = II;
    if (TI)
      for (let MI = 0; MI < eI; MI++) gI ? (kW(TI, 16 * MI, WI, QI, this.FA), sI.add(RI, this.FA)) : sI.add(RI, TI, 16 * MI);
    else sI.add(RI, WI, QI)
  }
  gridFor(II) {
    let {
      geometry: RI,
      indexed: sI,
      first: WI,
      count: QI,
      skip: TI
    } = II, eI = this.grids.get(RI);
    eI || (eI = new Map, this.grids.set(RI, eI));
    const gI = `${sI?WI:-1-WI}:${QI}:${null!==TI&&void 0!==TI?TI:""}`;
    let MI = eI.get(gI);
    if (void 0 !== MI || this.gridsFull) return MI;
    const OI = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = OI + 2;
    else if (OI > this.bakeDeadline) return;
    return MI = this.bake(RI, sI, WI, QI, TI), void 0 !== MI && eI.set(gI, MI), MI
  }
  bake(II, RI, sI, WI, QI) {
    const TI = II.vertexAttributes.find((II => "position" === II.kind)),
      eI = TI ? function(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const TI = II => RI ? RI[sI + II] : sI + II,
          eI = II => null !== QI && [0, 1, 2].some((RI => {
            const sI = TI(II + RI);
            return sI >= QI[0] && sI < QI[1]
          })),
          gI = [1 / 0, 1 / 0, 1 / 0],
          MI = [-1 / 0, -1 / 0, -1 / 0];
        for (let EI = 0; EI + 2 < WI; EI += 3)
          if (!eI(EI))
            for (let RI = 0; RI < 3; RI++) {
              const sI = TI(EI + RI);
              for (let RI = 0; RI < 3; RI++) gI[RI] = Math.min(gI[RI], II[3 * sI + RI]), MI[RI] = Math.max(MI[RI], II[3 * sI + RI])
            }
        const OI = Math.max(MI[0] - gI[0], MI[1] - gI[1], MI[2] - gI[2]);
        if (!(OI > 0)) return null;
        const lI = OI / 64,
          AI = [0, 0, 0],
          cI = [0, 0, 0],
          zI = [0, 0, 0];
        for (let EI = 0; EI < 3; EI++) AI[EI] = Math.min(65, Math.ceil((MI[EI] - gI[EI]) / lI) + 1), cI[EI] = gI[EI] - lI / 2, zI[EI] = cI[EI] + AI[EI] * lI;
        const JI = new Uint32Array(Math.ceil(AI[0] * AI[1] * AI[2] / 32)),
          qI = new Float64Array(9),
          XI = [0, 0, 0],
          wI = [0, 0, 0];
        for (let EI = 0; EI + 2 < WI; EI += 3)
          if (!eI(EI)) {
            for (let RI = 0; RI < 3; RI++) {
              const sI = TI(EI + RI);
              for (let WI = 0; WI < 3; WI++) qI[3 * RI + WI] = II[3 * sI + WI]
            }
            for (let II = 0; II < 3; II++) {
              const RI = Math.min(qI[II], qI[3 + II], qI[6 + II]),
                sI = Math.max(qI[II], qI[3 + II], qI[6 + II]);
              XI[II] = Math.max(0, Math.floor((RI - cI[II]) / lI - 1e-6)), wI[II] = Math.min(AI[II] - 1, Math.floor((sI - cI[II]) / lI + 1e-6))
            }
            for (let II = XI[2]; II <= wI[2]; II++)
              for (let RI = XI[1]; RI <= wI[1]; RI++)
                for (let sI = XI[0]; sI <= wI[0]; sI++)
                  if (bW(qI, cI[0] + (sI + .5) * lI, cI[1] + (RI + .5) * lI, cI[2] + (II + .5) * lI, lI / 2)) {
                    const WI = sI + AI[0] * (RI + AI[1] * II);
                    JI[WI >>> 5] |= 1 << (31 & WI)
                  }
          } return {
          words: JI,
          lo: cI,
          hi: zI,
          cell: lI,
          dims: AI
        }
      }((0, ye.g)(TI, II.vertexCount), RI ? II.indexData : null, sI, WI, QI) : null;
    if (!eI) return null;
    const {
      words: gI,
      ...MI
    } = eI;
    if (this.gridTop + gI.length > zW) return void(this.gridsFull = !0);
    const OI = this.gridTop;
    return this.gridTop += gI.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * OI, gI), {
      ...MI,
      at: OI
    }
  }
}
const vl = Math.cos(1 * Math.PI / 180);

function Kl(II, RI) {
  return II[0] * RI[0] + II[1] * RI[1] + II[2] * RI[2] < vl
}
async function rl(II) {
  const {
    pixels: RI,
    width: sI,
    height: WI
  } = await IR(II), QI = new Uint8Array(sI * WI);
  for (let TI = 0; TI < QI.length; TI++) QI[TI] = RI[4 * TI + 3];
  return {
    width: sI,
    height: WI,
    alpha: QI
  }
}
class dl {
  constructor(II, RI) {
    this.device = II, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(SW.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = II.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = II.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Gs,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = II.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [sI, WI, QI] = SW.q;
    this.volume = II.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: sI,
        height: WI,
        depthOrArrayLayers: QI
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = II.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = II.createBuffer({
      label: "sun-shadow-volume-work",
      size: SW.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = RI ? new pl(II) : null, this.entityStandIn = RI ? null : II.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var II;
    null === (II = this.stopWindow) || void 0 === II || II.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var II, RI;
    const sI = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || sI.push("Lite sun shadow volume pipeline compiling");
    const WI = null !== (II = null === (RI = this.casters) || void 0 === RI ? void 0 : RI.planesLoading) && void 0 !== II ? II : 0;
    return WI > 0 && sI.push(`${WI} Lite sun shadow plane casters loading their textures`), sI
  }
  entries() {
    var II, RI, sI, WI;
    const QI = CR.z;
    return [{
      binding: QI.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: QI.Pc,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: QI.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: QI.volume,
      resource: this.volumeView
    }, {
      binding: QI.sampler,
      resource: this.volumeSampler
    }, {
      binding: QI.entities,
      resource: {
        buffer: null !== (II = null === (RI = this.entities) || void 0 === RI ? void 0 : RI.frameBuffer) && void 0 !== II ? II : this.entityStandIn
      }
    }, {
      binding: QI.entityGrids,
      resource: {
        buffer: null !== (sI = null === (WI = this.entities) || void 0 === WI ? void 0 : WI.gridBuffer) && void 0 !== sI ? sI : this.entityStandIn
      }
    }]
  }
  prepare(II, RI, sI) {
    var WI;
    this.entitiesThisFrame = !1;
    const QI = null !== (WI = null === sI || void 0 === sI ? void 0 : sI.sunShadowReach()) && void 0 !== WI ? WI : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!sI || !QI.sunShadow && !QI.airShadow) return void(this.volumeHolds = null);
    if (II.FA.bA !== ns) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${II.FA.bA}; everything is lit.`)));
    const TI = this.start(II);
    this.casters.update(II.JA, II.JA.jz.length);
    const eI = II.uc;
    for (let cI = 0; cI < 3; cI++) this.eye[cI] = RI[cI] + eI[cI];
    const gI = (0, SW.z)(this.eye);
    this.staleNear = gI;
    const MI = II.FA.Sq;
    TI.update(this.eye, ((II, RI, sI) => MI.Hq(II, RI, sI)), 1);
    const OI = (0, SW.t)(sI.sunDirection()),
      lI = TI.eyeChunk,
      AI = this.uniformInts;
    for (let cI = 0; cI < 3; cI++) AI[cI] = lI[cI], AI[4 + cI] = gI[cI];
    this.entitiesThisFrame = null !== this.entities && QI.sunShadow, this.entitiesThisFrame && XW(this.uniformFloats, 8, RI, OI), null !== this.volumeHolds && (this.castersWritten || Kl(OI, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(gI, OI, lI)
  }
  markStale(II) {
    const RI = this.staleNear,
      sI = ns,
      WI = [II.i * sI, II.j * sI, II.k * sI];
    for (let TI = 0; TI < 3; TI++)
      if (WI[TI] + sI <= RI[TI] - sI || WI[TI] >= RI[TI] + SW.q[TI] + sI) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const QI = this.stale;
    for (let TI = 0; TI < QI.length; TI += 4)
      if (QI[TI] === II.i && QI[TI + 1] === II.j && QI[TI + 2] === II.k) return void(QI[TI + 3] = this.swept);
    if (16 === QI.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    QI.push(II.i, II.j, II.k, this.swept)
  }
  writeStale() {
    const II = this.swept,
      RI = this.stale;
    this.staleAll && II - this.staleAllSwept >= SW.h && (this.staleAll = !1, RI.length = 0);
    let sI = 0;
    for (let QI = 0; QI < RI.length; QI += 4)
      if (II - RI[QI + 3] < SW.h) {
        for (let II = 0; II < 4; II++) RI[sI + II] = RI[QI + II];
        sI += 4
      } RI.length = sI;
    const WI = this.uniformInts;
    WI[3] = this.staleAll ? 5 : sI / 4;
    for (let QI = 0; QI < 4; QI++)
      for (let II = 0; II < 3; II++) WI[16 + 4 * QI + II] = 4 * QI < sI ? RI[4 * QI + II] * ns : 0
  }
  writeUniform() {
    const II = this.uniformInts;
    let RI = this.uniformWritten;
    if (RI) {
      let sI = !0;
      for (let WI = 0; WI < II.length && sI; WI++) sI = II[WI] === RI[WI];
      if (sI) return
    }
    RI ??= this.uniformWritten = new Int32Array(II.length), RI.set(II), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(II) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, II)
  }
  computeVolume(II, RI, sI) {
    const WI = this.buildVolumePass();
    if (!WI) return void(this.volumeHolds = null);
    const QI = (0, SW.x)(this.volumeHolds, II);
    this.volumeHolds = II;
    const TI = 1 === QI.length && QI[0].size.every(((II, RI) => II === SW.q[RI])),
      eI = this.sweptChunk,
      gI = this.sweptLight,
      MI = RI[0] !== gI[0] || RI[1] !== gI[1] || RI[2] !== gI[2],
      OI = sI[0] !== eI[0] || sI[1] !== eI[1] || sI[2] !== eI[2],
      lI = MI && Kl(RI, gI);
    if ((TI || this.written || OI || lI) && (this.fastLeft = SW.h), TI || this.written || MI || OI) {
      this.written = !1;
      for (let II = 0; II < 3; II++) eI[II] = sI[II], gI[II] = RI[II];
      this.sweepLeft = TI ? 0 : SW.h
    }
    if (TI ? this.swept += SW.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, QI.push(...(0, SW.C)(II, this.slice)), this.slice = (this.slice + 1) % SW.h, this.swept++), 0 === QI.length) return;
    const AI = (0, SW.D)(this.workData, RI, QI);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const cI = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      zI = cI.beginComputePass({
        label: "sun-shadow-volume"
      });
    zI.setPipeline(WI.pipeline), zI.setBindGroup(vW.group, WI.bindGroup), zI.dispatchWorkgroups(Math.ceil(AI / SW.k)), zI.end(), this.device.queue.submit([cI.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const II = vW,
      RI = GPUShaderStage.COMPUTE,
      sI = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: II.uniform,
          visibility: RI,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: II.Pc,
          visibility: RI,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: II.special,
          visibility: RI,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: II.work,
          visibility: RI,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: II.volume,
          visibility: RI,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      WI = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: sI,
        entries: [{
          binding: II.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: II.Pc,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: II.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: II.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: II.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [sI]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: KW()
        }),
        entryPoint: "main"
      }
    }).then((II => {
      this.volumePass = {
        pipeline: II,
        bindGroup: WI
      }
    }), (II => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(II)}`)
    })), null
  }
  start(II) {
    if (this.window) return this.window;
    const RI = (II, RI) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * II, RI)
    };
    this.casters = new kl(((II, sI) => {
      this.castersWritten = !0, RI(II, sI)
    }), rl);
    const sI = new Hl(this.casters, ((II, RI) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * II, RI)
    }), RI);
    sI.encoded = II => {
      this.markStale(II)
    };
    const WI = II => {
      sI.chunkAdded(II)
    };
    return II.FA.on("chunkAdded", WI), this.stopWindow = () => {
      II.FA.removeListener("chunkAdded", WI)
    }, this.window = sI, sI
  }
}
var jl = sI(41929),
  nl = sI(41934);
const Zl = 0,
  Ll = 3,
  Cl = 4,
  Fl = 5;

function il(II, RI, sI, WI) {
  II.drawOffset(RI, WI + Zl), RI[WI + Ll] = II.drawTime(), sI[WI + Cl] = II.ring.drawStart(), sI[WI + Fl] = II.ring.drawCount()
}
const ml = `\n${HQ}\n\nconst MAX_STOPS = ${nl.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${nl.c/4}>,\n\tcolor1: array<vec4f, ${nl.c}>,\n\tcolor2: array<vec4f, ${nl.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${nl.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${nl.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var Vl = sI(56501);
class Dl {
  constructor(II, RI, sI, WI) {
    this.device = II, this.system = RI, this.frameIndex = sI, this.bindings = WI, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Vl.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (II, RI) => {
      this.device.queue.writeBuffer(this.ring, II * nl.d * 4, this.system.ring.records, II * nl.d, (RI - II) * nl.d)
    };
    const {
      name: QI
    } = RI;
    this.ring = II.createBuffer({
      label: `particles-${QI}`,
      size: RI.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = II.createBuffer({
      label: `particles-uniforms-${QI}`,
      size: 4 * nl.o,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(II) {
    const RI = (0, Vl.e)(this.system, this.uniformBits, II);
    RI && (this.uniformBits = RI, this.device.queue.writeBuffer(this.uniforms, 0, RI))
  }
  bind() {
    const {
      system: II
    } = this, RI = this.texture;
    (0, Vl.k)(II, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${II.name}`,
      size: [nl.k, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * nl.k
    }, [nl.k, 1]));
    const sI = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === RI.view && this.boundSampler === RI.sampler && this.boundRamp === sI || (this.boundView = RI.view, this.boundSampler = RI.sampler, this.boundRamp = sI, this.bindGroup = this.device.createBindGroup({
      label: `particles-${II.name}`,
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
        resource: RI.sampler
      }, {
        binding: 3,
        resource: RI.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: sI
      }]
    }))
  }
  destroy() {
    var II;
    this.ring.destroy(), this.uniforms.destroy(), null === (II = this.ramp) || void 0 === II || II.destroy()
  }
}
class Bl {
  constructor(II, RI) {
    this.device = II, this.resources = RI, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, ZR.d)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (II, RI) => (this.bindTarget(RI), {
        renderable: this.renderable,
        pipeline: dR(this.device, RI),
        draw: II => RI === this.preparedTarget ? this.draw(II) : 0
      })
    }
  }
  rebind(II) {
    this.device = II, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [RI, sI] of this.systems) {
      const WI = new Dl(II, RI, sI.frameIndex, this.bindings),
        QI = RI.ring.drawCount();
      QI > 0 && WI.upload(0, QI), this.systems.set(RI, WI)
    }
  }
  build() {
    const {
      device: II
    } = this, RI = II.createBindGroupLayout({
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
    this.frameLayout = II.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = II.createPipelineLayout({
      bindGroupLayouts: [HR(II), RI, this.frameLayout]
    }), this.module = II.createShaderModule({
      label: "particles",
      code: ml
    });
    const sI = II.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    II.queue.writeTexture({
      texture: sI
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: RI,
      rampSampler: II.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: sI.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get mOI() {
    return this.systems.size
  }
  reset() {
    for (const II of this.systems.keys()) II.reset()
  }
  describePendingWork() {
    return (0, jl.e)(this.systems.keys(), "Lite")
  }
  iG(II, RI) {
    const sI = new jl.d(II, RI, this);
    return this.systems.set(sI, new Dl(this.device, sI, this.allocateFrameIndex(), this.bindings)), sI
  }
  UsI(II, RI) {
    for (const sI of this.systems.keys()) sI.UsI(II, RI)
  }
  canDraw(II) {
    const RI = this.systems.get(II),
      sI = II.texture ? this.resources.boundTexture(II.texture) : null;
    if (!RI || !sI || !this.targetPipelines) return !1;
    if (RI.texture = sI, RI.pipelines.length = 0, !QR(II.blendMode)) return this.warnOnce(`blend:${II.blendMode}`, `particle blend mode ${II.blendMode} is not drawn (${II.name})`), !0;
    const WI = (0, GI.j)(II.blendMode);
    for (const QI of WI) {
      const II = this.pipelineFor(QI);
      if (!1 === II) return RI.pipelines.length = 0, !0;
      II && RI.pipelines.push(II)
    }
    return RI.pipelines.length === WI.length
  }
  disposeStopped(II) {
    II.dispose()
  }
  remove(II) {
    const RI = this.systems.get(II);
    RI && (this.systems.delete(II), RI.destroy(), this.freeFrameIndices.push(RI.frameIndex))
  }
  prepare(II) {
    const RI = II.animationRatio || 1;
    jR(this.renderable._worldCenter, II, vR), this.preparedTarget = this.target, this.draws.length = 0;
    let sI = 0;
    for (const WI of this.systems.values()) {
      const II = WI.system;
      if (!II.animateIfActive(RI)) continue;
      if (II.ring.takeUploads(WI.upload), !II.hasLiveParticles() || 0 === WI.pipelines.length) continue;
      WI.writeUniforms(this.warnOnce), WI.bind();
      const QI = 64 * WI.frameIndex;
      WI.count = II.ring.drawCount(), il(II, this.frameData, this.frameBits, QI), sI = Math.max(sI, QI + 64), this.draws.push(WI)
    }
    sI > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, sI)
  }
  draw(II) {
    let RI = 0,
      sI = null;
    for (const WI of this.draws) {
      II.setBindGroup(1, WI.bindGroup), II.setBindGroup(2, this.frameBindGroup, [256 * WI.frameIndex]);
      for (const QI of WI.pipelines) QI !== sI && (II.setPipeline(QI), sI = QI), II.draw(4, WI.count), RI++
    }
    return RI
  }
  bindTarget(II) {
    this.target = II;
    const RI = `${II._colorFormat}|${II._depthStencilFormat}|${II._depthCompare}|${II._sampleCount}`;
    let sI = this.pipelines.get(RI);
    sI || (sI = new Map, this.pipelines.set(RI, sI)), this.targetPipelines = sI
  }
  pipelineFor(II) {
    var RI;
    const sI = this.targetPipelines,
      WI = sI.get(II);
    if (void 0 !== WI) return WI;
    sI.set(II, null);
    const QI = this.target,
      TI = II === GI.b,
      eI = null !== (RI = QI._depthCompare) && void 0 !== RI ? RI : pR,
      {
        device: gI
      } = this;
    return gI.createRenderPipelineAsync({
      label: `particles-${II}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: ER({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: TI ? 1 : 0
        }
      }, QI, TR((0, GI.f)(II))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: QI._depthStencilFormat ? {
        format: QI._depthStencilFormat,
        depthCompare: eI,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: QI._sampleCount
      }
    }).then((RI => {
      sI.set(II, RI)
    }), (RI => {
      sI.set(II, !1), console.error("Lite particle pipeline failed", RI), lR(gI, "particles", `blend-${II}`, RI)
    })), null
  }
  allocateFrameIndex() {
    const II = this.freeFrameIndices.pop();
    if (void 0 !== II) return II;
    const RI = this.nextFrameIndex++;
    if (64 * (RI + 1) > this.frameData.length) {
      const II = new Float32Array(2 * this.frameData.length);
      II.set(this.frameData), this.frameData = II, this.frameBits = new Uint32Array(II.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return RI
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
class tl {
  constructor(II, RI, sI, WI, QI) {
    this.lite = II, this.canvas = RI, this.info = sI, this.resources = QI, this.OeI = !1, this.needPOTTextures = !1, this.aRI = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = RI.width, this.renderHeight = RI.height, this.caps = {
      maxTextureSize: WI.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: WI.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(II) {
    this.lite = II, (0, BI.r)(II, this.renderWidth, this.renderHeight)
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
  setSize(II, RI) {
    if (this.renderWidth === II && this.renderHeight === RI) return !1;
    const sI = this.renderWidth,
      WI = this.renderHeight;
    this.renderWidth = II, this.renderHeight = RI;
    const QI = this.lite;
    if (null === QI) return !0;
    try {
      (0, BI.r)(QI, II, RI)
    } catch (TI) {
      if (TI instanceof DOMException && "InvalidStateError" === TI.name) {
        this.renderWidth = sI, this.renderHeight = WI;
        try {
          (0, BI.r)(QI, sI, WI)
        } catch {
          this.canvas.width = sI, this.canvas.height = WI
        }
        return console.warn("WebGPU could not allocate render targets for resize", II, RI, TI.message), !1
      }
      throw TI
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
  iK() {
    const II = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : II - this.lastFrameTime, this.lastFrameTime = II
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(II, RI) {
    const sI = document.createElement("canvas");
    return sI.width = II, sI.height = RI, sI
  }
  yRI(II, RI) {
    var sI;
    return null !== (sI = this.resources.yRI.get(II)) && void 0 !== sI ? sI : new cR(this.resources, II, RI)
  }
  atlasArrays(II) {
    return this.resources.atlasArrays(II)
  }
}
class fl {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(II) {
    this.fov = II.fov, this.nearPlane = II.near, this.farPlane = II.far;
    const RI = II.worldMatrix;
    for (let sI = 0; sI < 16; sI++)
      if (this.worldMatrix[sI] !== RI[sI]) return this.worldMatrix.set(RI), void this.worldMatrixVersion++
  }
}
class Yl {
  constructor(II, RI, sI, WI) {
    this.canvas = RI, this.options = sI, this.CQI = void 0, this.backendName = "WebGPU (Lite)", this.XsI = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new fl, this.lastFrameTime = 0, this.engine = void 0, this.Uq = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.dA = null, this.firstTerrain = null, this.trialFrames = 0, this.install(II);
    const {
      resources: QI,
      meshes: TI
    } = II;
    this.resources = QI, this.particles = II.particles, this.CQI = new tl(II.engine, RI, WI, II.device.limits, QI), (0, rI.G)({
      GO: II => {
        ZI(II) && QI.textureSlot(II)
      },
      loaded: II => ZI(II) ? QI.textureLoaded(II) : null,
      canvasUpdated: (II, RI, sI) => {
        ZI(II) && QI.canvasUpdated(II, RI, sI)
      }
    }), this.XsI = TI.XsI, this.modelMeshes = TI.modelMeshes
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
  install(II) {
    this.engine = II.engine, this.Uq = II.Uq, this.sceneTask = II.sceneTask, this.device = II.device, this.liteTerrain = II.terrain, this.meshes = II.meshes, this.sunShadow = II.sunShadow, this.shaderPackSky = II.shaderPackSky;
    const RI = new YI(II.device.lost);
    this.refusals = RI, RI.deviceLost.then((() => {
      var RI;
      RI = II.device, MR.add(RI)
    })), II.Uq.camera = this.camera
  }
  async rebuild() {
    var II, RI, sI, WI, QI;
    const TI = await Nl();
    this.halted = !0, this.liteTerrain.retire(), null === (II = this.sunShadow) || void 0 === II || II.dispose(), this.CQI.detach();
    try {
      (0, tI.e)(this.engine)
    } catch (lI) {
      console.warn("Lite: disposing the lost device's engine threw", lI)
    }
    const eI = {
        width: this.CQI.renderWidth,
        height: this.CQI.renderHeight
      },
      gI = await al(this.canvas, this.options, eI, TI),
      MI = bR(gI),
      OI = ol(MI);
    try {
      this.resources.rebind(gI, MI), this.particles.rebind(MI), this.XsI.dropSteady();
      const II = {
          resources: this.resources,
          particles: this.particles,
          XsI: this.XsI,
          modelMeshes: this.modelMeshes
        },
        RI = await Pl(gI, MI, this.options, II),
        sI = OI();
      if (null !== sI) throw new Error(`WebGPU device lost while Lite was rebuilding (${sI.reason}): ${sI.message}`);
      const {
        r: WI,
        g: QI,
        b: TI
      } = this.Uq.clearColor;
      this.install(RI), this.setClearColour(WI, QI, TI), this.CQI.rebind(gI)
    } catch (lI) {
      throw MI.destroy(), lI
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (RI = this.dA) || void 0 === RI || RI.resize(), null === (sI = this.dA) || void 0 === sI || null === (WI = sI.dc) || void 0 === WI || null === (QI = WI.NK) || void 0 === QI || QI.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((II, RI) => {
      this.firstTerrain = {
        drawn: II,
        failed: RI
      }
    }))
  }
  get castsEntitySunShadows() {
    var II, RI;
    return null !== (II = null === (RI = this.sunShadow) || void 0 === RI ? void 0 : RI.tracesEntities) && void 0 !== II && II
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(II) {
    this.dA = II, this.modelMeshes.attach(II.model, II.sceneMirror);
    const RI = II.Uq;
    this.setClearColour(RI.clearColor.r, RI.clearColor.g, RI.clearColor.b), RI.draw = () => {
      this.drawFrame(II, RI)
    }
  }
  get pA() {
    return !this.refusals.lost && !this.halted
  }
  render(II) {
    if (this.pA) {
      try {
        this.CQI.iK(), II.Uq.render()
      } catch (RI) {
        throw this.refusals.frameFailed(RI), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(RI), this.firstTerrain = null), RI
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
    var II, RI, sI, WI;
    const QI = [...this.particles.describePendingWork(), ...null !== (II = null === (RI = this.sunShadow) || void 0 === RI ? void 0 : RI.describePendingWork()) && void 0 !== II ? II : []],
      TI = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (sI = this.terrain.sceneDepth) && void 0 !== sI && sI.compiling ? 1 : 0) + (null !== (WI = this.terrain.shadowMask) && void 0 !== WI && WI.compiling ? 1 : 0);
    TI > 0 && QI.push(`${TI} Lite pipelines compiling`);
    const eI = this.terrain.buffersAwaitingVerdict;
    eI > 0 && QI.push(`${eI} Lite terrain buffers awaiting their out-of-memory verdict`);
    const gI = this.resources.texturesLoading;
    return gI > 0 && QI.push(`${gI} Lite textures loading`), QI
  }
  prepareTexture(II) {
    return null !== this.resources.boundTexture(II) || this.resources.textureFailed(II)
  }
  drawFrame(II, RI) {
    var sI, WI, QI, TI, eI, gI, MI;
    const OI = jO(II);
    this.camera.copyFromView(OI), this.setClearColour(OI.clearColour[0], OI.clearColour[1], OI.clearColour[2]), null === (sI = this.sunShadow) || void 0 === sI || sI.prepare(II.dc, OI.eye, null !== (WI = II.dc.XJ) && void 0 !== WI ? WI : null), this.shaderPackSky.prepare(OI, II.model.earthSky, II.model.skyCube, null !== (QI = II.dc.XJ) && void 0 !== QI ? QI : null), this.terrain.prepare(II, OI), null === (TI = this.terrain.sceneDepth) || void 0 === TI || TI.setPlanes(OI.near, OI.far), null === (eI = this.terrain.shadowMask) || void 0 === eI || eI.prepare(OI), cO(this.sceneTask), this.meshes.prepare(RI, OI, II.model.earthSky, null !== (gI = II.dc.XJ) && void 0 !== gI ? gI : null), this.particles.prepare(OI);
    const lI = performance.now();
    this.resources.flushUploads(), null === (MI = this.sunShadow) || void 0 === MI || MI.traceEntities(this.meshes);
    try {
      (0, BI.n)(this.engine, this.lastFrameTime > 0 ? lI - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = lI, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(lI), this.firstTerrain = null)
  }
  setClearColour(II, RI, sI) {
    const WI = this.Uq.clearColor;
    WI.r = II, WI.g = RI, WI.b = sI, WI.a = 1
  }
}

function Ul(II) {
  const RI = {};
  for (const sI in II.limits) {
    const WI = II.limits[sI];
    "number" === typeof WI && (RI[sI] = WI)
  }
  return RI
}
const Gl = "WebGPU device lost while Lite was starting";
async function ul(II, RI) {
  const sI = await Nl(),
    WI = sI.info,
    QI = {
      vendor: (null === WI || void 0 === WI ? void 0 : WI.vendor) || "unknown vendor",
      renderer: (null === WI || void 0 === WI ? void 0 : WI.architecture) || "unknown renderer",
      version: (null === WI || void 0 === WI ? void 0 : WI.description) || "unknown version"
    };
  II.style.background = "black";
  const TI = await al(II, RI, RI.bufferSize, sI),
    eI = bR(TI),
    gI = ol(eI);
  try {
    const sI = new Yl(await Pl(TI, eI, RI, null), II, RI, QI),
      WI = gI();
    if (null !== WI) {
      const {
        reason: II,
        message: RI
      } = WI;
      throw Object.assign(new Error(`${Gl} (${II}): ${RI}`), {
        fallbackReason: Gl
      })
    }
    return sI
  } catch (MI) {
    throw eI.destroy(), null === gI() ? MI : (0, AO.g)(MI, "device")
  }
}
async function Nl() {
  const II = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!II) throw (0, AO.g)(new Error("No WebGPU adapter"), "no_adapter");
  return II
}
async function al(II, RI, sI, WI) {
  let QI;
  try {
    QI = await (0, BI.g)(II, {
      msaaSamples: RI.xY ? 4 : 1,
      requiredLimits: Ul(WI),
      alphaMode: "premultiplied"
    })
  } catch (eI) {
    throw (0, AO.g)(eI, "#47" === (null === (TI = eI) || void 0 === TI ? void 0 : TI.message) ? "no_adapter" : "device")
  }
  var TI;
  return null !== sI && (0, BI.r)(QI, sI.width, sI.height), QI
}

function ol(II) {
  let RI = null;
  return II.lost.then((II => {
    RI = II, console.error(`WebGPU device lost (${II.reason}): ${II.message}`)
  })), () => RI
}
async function Pl(II, RI, sI, WI) {
  var QI, TI;
  let {
    sceneDepth: eI,
    sunShadow: gI
  } = sI;
  const MI = (0, fI.d)(II),
    OI = null !== (QI = null === WI || void 0 === WI ? void 0 : WI.resources) && void 0 !== QI ? QI : new MO(II, RI),
    lI = new Al(RI),
    AI = new UM(RI, OI, (II => function(II, RI) {
      for (const WI of xR(II)) {
        var sI;
        if (WI._targetSignature === RI) return null !== (sI = WI._sceneBG) && void 0 !== sI ? sI : null
      }
      return null
    }(MI, II)), null === WI || void 0 === WI ? void 0 : WI.XsI, null === WI || void 0 === WI ? void 0 : WI.modelMeshes),
    cI = null !== (TI = null === WI || void 0 === WI ? void 0 : WI.particles) && void 0 !== TI ? TI : new Bl(RI, OI);
  for (const XI of function(II, RI, sI) {
      return [RI.opaqueRenderable, II.opaqueRenderable, II.skyLastRenderable, sI.renderable, RI.transparentRenderable, II.transparentRenderable, II.frontRenderable]
    }(AI, lI, cI)) kR(MI, XI);
  ! function(II, RI) {
    II._prePasses.push({
      execute: II => (RI(II), 0)
    })
  }(MI, (II => {
    AI.encodeEarthSkyLut(II)
  }));
  const zI = function(II) {
    for (const RI of xR(II))
      if ("Uq" === RI.name) return RI;
    throw new Error("Lite: the scene has no render task named scene")
  }(MI);
  eI && lI.installSceneDepth(zI, II);
  const JI = gI ? new dl(RI, gI.entities) : null;
  lI.sunShadow = JI, JI && null !== gI && void 0 !== gI && gI.entities && (lI.shadowMask = new UO(RI, zI, II, lI)), AI.sunShadow = JI;
  const qI = new Xg(RI, OI);
  return lI.shaderPackSky = qI, AI.shaderPackSky = qI, await (0, fI.e)(MI), {
    engine: II,
    Uq: MI,
    sceneTask: zI,
    device: RI,
    terrain: lI,
    meshes: AI,
    sunShadow: JI,
    shaderPackSky: qI,
    resources: OI,
    particles: cI
  }
}
}, 39266: (II, RI, sI) => {
  sI.d(RI, {
    A: () => MI,
    E: () => eI,
    F: () => kI,
    H: () => XI,
    L: () => wI,
    O: () => EI,
    c: () => QI,
    g: () => WI,
    i: () => qI,
    j: () => zI,
    n: () => bI,
    r: () => lI,
    u: () => AI,
    v: () => TI,
    y: () => OI,
    z: () => gI
  });
  const WI = 3,
    QI = 0,
    TI = 1,
    eI = 2,
    gI = {
      uniform: 3,
      Pc: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    MI = 10,
    OI = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    lI = {
      texture: 14,
      sampler: 15
    },
    AI = 256,
    cI = "BloxdPackInputs",
    zI = "bloxdPackInputs",
    JI = [{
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
    qI = 80;

  function XI() {
    const II = JI.map((II => {
        let {
          name: RI,
          type: sI
        } = II;
        return `    ${RI}: ${sI},\n`
      })).join(""),
      RI = `@group(${WI})`,
      sI = lI;
    return `struct ${cI} {\n${II}}\n${RI} @binding(${QI}) var<uniform> ${zI}: ${cI};\n${RI} @binding(${sI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${RI} @binding(${sI.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function wI() {
    const II = new Uint8Array(AI * AI * 4);
    for (let RI = 0; RI < II.length; RI++) {
      let sI = RI ^ RI >>> 16;
      sI = Math.imul(sI, 2146121005), sI ^= sI >>> 15, sI = Math.imul(sI, 2221713035), II[RI] = (sI ^ sI >>> 16) >>> 24
    }
    return II
  }

  function EI(II, RI) {
    const sI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, qI),
      [WI, QI, TI, eI, gI, MI] = JI;
    sI.setFloat32(WI.offset, RI.seconds, !0), sI.setUint32(QI.offset, RI.lit ? 1 : 0, !0);
    for (let OI = 0; OI < 3; OI++) sI.setInt32(TI.offset + 4 * OI, RI.renderOffset[OI], !0), sI.setFloat32(eI.offset + 4 * OI, RI.sunDirection[OI], !0), sI.setFloat32(gI.offset + 4 * OI, RI.eyePosition[OI], !0), sI.setFloat32(MI.offset + 4 * OI, RI.shadowDirection[OI], !0)
  }

  function kI(II) {
    const RI = new Uint32Array(Math.max(1, II.length));
    return II.forEach(((II, sI) => {
      let {
        id: WI,
        rotation: QI
      } = II;
      RI[sI] = 65535 & WI | (3 & QI) << 16
    })), RI
  }
  const bI = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);